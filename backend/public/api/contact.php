<?php

declare(strict_types=1);

use Portfolio\Contact\ContactValidator;
use Portfolio\Contact\JsonResponse;
use Portfolio\Contact\MailService;
use Portfolio\Contact\RateLimiter;
use Portfolio\Contact\TurnstileVerifier;

ini_set('display_errors', '0');
ini_set('log_errors', '1');

$locale = 'en';

// Resolve the private backend directory
$basePath = dirname(__DIR__, 2);

$backendPath = is_file($basePath . '/bootstrap.php')
    ? $basePath
    : $basePath . '/portfolio-backend';

// Load the JSON response class before initialization
require_once $backendPath . '/src/JsonResponse.php';

try {
    require_once $backendPath . '/bootstrap.php';

    $config = require $backendPath . '/config/mail.php';

    // Validate the application environment    
    $environment = $config['app']['environment'] ?? '';

if (!in_array($environment, ['development', 'production'], true)) {
    throw new RuntimeException(
        'Invalid application environment.'
    );
}

    // Configure allowed origins
    $allowedOrigin = $config['app']['allowed_origin'];

    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

    $method = $_SERVER['REQUEST_METHOD'] ?? '';

    if ($allowedOrigin === '') {
        throw new RuntimeException(
            'Allowed origin is not configured.'
        );
    }

    header('Vary: Origin');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');

    if ($origin === $allowedOrigin) {
        header(
            'Access-Control-Allow-Origin: ' . $allowedOrigin
        );

        header(
            'Access-Control-Allow-Methods: POST, OPTIONS'
        );

        header(
            'Access-Control-Allow-Headers: Content-Type, Accept'
        );

        header('Access-Control-Max-Age: 600');
    }

    if ($origin !== '' && $origin !== $allowedOrigin) {
        JsonResponse::error(
            'Origin not allowed.',
            403
        );
    }

    // Handle CORS preflight requests
    if ($method === 'OPTIONS') {
        if ($origin !== $allowedOrigin) {
            JsonResponse::error(
                'Origin not allowed.',
                403
            );
        }

        JsonResponse::noContent();
    }

    // Accept POST requests only
    if ($method !== 'POST') {
        JsonResponse::methodNotAllowed();
    }

    // Require the configured origin for submissions
    if ($origin !== $allowedOrigin) {
        JsonResponse::error(
            'Origin not allowed.',
            403
        );
    }

    // Validate the request content type
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';

    $mediaType = strtolower(
        trim(explode(';', $contentType, 2)[0])
    );

    if ($mediaType !== 'application/json') {
        JsonResponse::unsupportedMediaType();
    }

    // Validate the declared request size
    $maxRequestSize = (int) (
        $config['app']['max_request_size'] ?? 16384
    );

    $contentLength = $_SERVER['CONTENT_LENGTH'] ?? '';

    if (
        $contentLength !== ''
        && (int) $contentLength > $maxRequestSize
    ) {
        JsonResponse::payloadTooLarge();
    }

    // Resolve the client IP from the server
    $clientIp = $_SERVER['REMOTE_ADDR'] ?? '';

    if (
        filter_var(
            $clientIp,
            FILTER_VALIDATE_IP
        ) === false
    ) {
        JsonResponse::error(
            'Invalid client address.',
            400
        );
    }

    // Normalize the IP address
    $packedIp = inet_pton($clientIp);

    if ($packedIp === false) {
        JsonResponse::error(
            'Invalid client address.',
            400
        );
    }

    $clientIp = inet_ntop($packedIp);

    if ($clientIp === false) {
        JsonResponse::error(
            'Invalid client address.',
            400
        );
    }

    // Apply rate limiting
    $rateLimiter = new RateLimiter($config);

    $rateLimit = $rateLimiter->attempt($clientIp);

    header(
        'X-RateLimit-Limit: ' . $rateLimit['limit']
    );

    header(
        'X-RateLimit-Remaining: ' . $rateLimit['remaining']
    );

    if (!$rateLimit['allowed']) {
        JsonResponse::tooManyRequests(
            $rateLimit['retry_after'],
            $locale
        );
    }

    // Read the request body with a size limit
    $body = file_get_contents(
        'php://input',
        false,
        null,
        0,
        $maxRequestSize + 1
    );

    if ($body === false || trim($body) === '') {
        JsonResponse::error(
            'Request body is empty.',
            400
        );
    }

    if (strlen($body) > $maxRequestSize) {
        JsonResponse::payloadTooLarge();
    }

    // Decode the JSON payload
    try {
        $decoded = json_decode(
            $body,
            false,
            32,
            JSON_THROW_ON_ERROR
        );
    } catch (JsonException) {
        JsonResponse::error(
            'Invalid JSON payload.',
            400
        );
    }

    if (!$decoded instanceof stdClass) {
        JsonResponse::error(
            'Invalid request payload.',
            400
        );
    }

    $input = (array) $decoded;

    // Validate the contact submission
    $validator = new ContactValidator();

    $data = $validator->normalize($input);

    $locale = $data['locale'];

    $errors = $validator->validate($input);

    // Reject populated honeypots
    if (isset($errors['website'])) {
        JsonResponse::error(
            $locale === 'es'
                ? 'No se pudo validar la solicitud.'
                : 'The submission could not be validated.',
            403
        );
    }

    if ($errors !== []) {
        JsonResponse::validationError(
            $errors,
            $locale
        );
    }

    // Require a Turnstile token
    if ($data['turnstileToken'] === '') {
        JsonResponse::error(
            $locale === 'es'
                ? 'Completa la verificación de seguridad.'
                : 'Complete the security verification.',
            403
        );
    }

    // Verify the Turnstile token
    $turnstile = new TurnstileVerifier($config);

    $verified = $turnstile->verify(
        $data['turnstileToken'],
        $clientIp
    );

    if (!$verified) {
        JsonResponse::error(
            $locale === 'es'
                ? 'La verificación de seguridad ha fallado.'
                : 'Security verification failed.',
            403
        );
    }

    // Prevent duplicate token submissions outside development
    if ($environment !== 'development') {
        $tokenRateLimiter = new RateLimiter([
            'rate_limit' => [
                'max_attempts' => 1,
                'window_seconds' => 600,
                'storage_path' => $config['rate_limit']['storage_path'],
            ],
        ]);

        $tokenRateLimit = $tokenRateLimiter->attempt(
            'contact:token:' . hash(
                'sha256',
                $data['turnstileToken']
            )
        );

        if (!$tokenRateLimit['allowed']) {
            JsonResponse::error(
                $locale === 'es'
                    ? 'Debes completar nuevamente la verificación de seguridad.'
                    : 'Please complete the security verification again.',
                403
            );

            return;
        }
    }

    // Apply a global email delivery limit
    $globalRateLimiter = new RateLimiter([
        'rate_limit' => [
            'max_attempts' => 50,
            'window_seconds' => 86400,
            'storage_path' => $config['rate_limit']['storage_path'],
        ],
    ]);

    $globalRateLimit = $globalRateLimiter->attempt(
        'contact:global:mail'
    );

    if (!$globalRateLimit['allowed']) {
        JsonResponse::tooManyRequests(
            $globalRateLimit['retry_after'],
            $locale
        );

        return;
    }

    // Send the validated contact message
    $mailService = new MailService($config);

    $sent = $mailService->send($data);

    if (!$sent) {
        throw new RuntimeException(
            'Mail delivery failed.'
        );
    }

    // Return a successful response
    JsonResponse::success(
        $locale === 'es'
            ? 'Tu mensaje se ha enviado correctamente.'
            : 'Your message has been submitted successfully.'
    );
} catch (Throwable $exception) {
    // Log internal errors without exposing sensitive data
    error_log(
        '[Portfolio Contact API] '
        . get_class($exception)
        . ' | '
        . basename($exception->getFile())
        . ':'
        . $exception->getLine()
    );

    JsonResponse::serverError($locale);
}

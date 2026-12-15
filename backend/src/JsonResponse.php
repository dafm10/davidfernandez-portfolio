<?php

declare(strict_types=1);

namespace Portfolio\Contact;

final class JsonResponse
{
    // Send a JSON response
    public static function send(
        array $payload,
        int $statusCode = 200
    ): never {
        http_response_code($statusCode);

        header('Content-Type: application/json; charset=utf-8');

        header('Cache-Control: no-store');

        header('X-Content-Type-Options: nosniff');

        $json = json_encode(
            $payload,
            JSON_UNESCAPED_UNICODE
            | JSON_UNESCAPED_SLASHES
            | JSON_INVALID_UTF8_SUBSTITUTE
        );

        if ($json === false) {
            http_response_code(500);

            echo '{"success":false,"message":"Internal server error."}';

            exit;
        }

        echo $json;

        exit;
    }

    // Send a successful response
    public static function success(
        string $message,
        int $statusCode = 200
    ): never {
        self::send(
            [
                'success' => true,
                'message' => $message,
            ],
            $statusCode
        );
    }

    // Send an error response
    public static function error(
        string $message,
        int $statusCode = 400,
        array $errors = []
    ): never {
        $payload = [
            'success' => false,
            'message' => $message,
        ];

        if ($errors !== []) {
            $payload['errors'] = $errors;
        }

        self::send($payload, $statusCode);
    }

    // Send validation errors
    public static function validationError(
        array $errors,
        string $locale = 'en'
    ): never {
        $message = $locale === 'es'
            ? 'Revisa los campos del formulario.'
            : 'Please review the form fields.';

        self::error(
            $message,
            422,
            $errors
        );
    }

    // Reject unsupported HTTP methods
    public static function methodNotAllowed(): never
    {
        header('Allow: POST, OPTIONS');

        self::error(
            'Method not allowed.',
            405
        );
    }

    // Reject oversized requests
    public static function payloadTooLarge(): never
    {
        self::error(
            'Request payload is too large.',
            413
        );
    }

    // Reject unsupported content types
    public static function unsupportedMediaType(): never
    {
        self::error(
            'Unsupported media type.',
            415
        );
    }

    // Reject excessive requests
    public static function tooManyRequests(
        int $retryAfter = 900,
        string $locale = 'en'
    ): never {
        header(
            'Retry-After: ' . max(1, $retryAfter)
        );

        $message = $locale === 'es'
            ? 'Demasiadas solicitudes. Inténtalo más tarde.'
            : 'Too many requests. Please try again later.';

        self::error(
            $message,
            429
        );
    }

    // Send a generic internal error
    public static function serverError(
        string $locale = 'en'
    ): never {
        $message = $locale === 'es'
            ? 'No se pudo procesar tu solicitud.'
            : 'Your request could not be processed.';

        self::error(
            $message,
            500
        );
    }

    // Respond to a CORS preflight request
    public static function noContent(): never
    {
        http_response_code(204);

        header('Cache-Control: no-store');

        exit;
    }
}

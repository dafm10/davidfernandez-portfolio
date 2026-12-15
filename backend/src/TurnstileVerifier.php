<?php

declare(strict_types=1);

namespace Portfolio\Contact;

use RuntimeException;

final class TurnstileVerifier
{
    private const VERIFY_URL =
        'https://challenges.cloudflare.com/turnstile/v0/siteverify';

    private const MAX_TOKEN_LENGTH = 2048;

    private const TEST_SECRET_KEYS = [
        '1x0000000000000000000000000000000AA',
        '2x0000000000000000000000000000000AA',
        '3x0000000000000000000000000000000AA',
    ];

    public function __construct(
        private readonly array $config
    ) {
    }

    // Verify a Turnstile token
    public function verify(
        string $token,
        ?string $remoteIp = null
    ): bool {
        $token = trim($token);

        if (
            $token === ''
            || strlen($token) > self::MAX_TOKEN_LENGTH
        ) {
            return false;
        }

        $secret = $this->config['turnstile']['secret_key'] ?? '';

        if ($secret === '') {
            throw new RuntimeException(
                'Turnstile secret key is not configured.'
            );
        }

        $environment =
            $this->config['app']['environment'] ?? '';

        $isTestKey = in_array(
            $secret,
            self::TEST_SECRET_KEYS,
            true
        );

        // Reject test credentials outside development
        if (
            $isTestKey
            && $environment !== 'development'
        ) {
            throw new RuntimeException(
                'Turnstile test keys are not allowed in this environment.'
            );
        }

        $payload = [
            'secret' => $secret,
            'response' => $token,
        ];

        // Include only a valid client IP
        if (
            $remoteIp !== null
            && filter_var(
                $remoteIp,
                FILTER_VALIDATE_IP
            ) !== false
        ) {
            $payload['remoteip'] = $remoteIp;
        }

        $response = $this->sendRequest($payload);

        if (($response['success'] ?? false) !== true) {
            return false;
        }

        // Cloudflare test responses use simulated metadata
        if ($isTestKey) {
            return true;
        }

        return $this->validateMetadata($response);
    }

    // Validate hostname and action
    private function validateMetadata(array $response): bool
    {
        $expectedHostname =
            $this->config['turnstile']['expected_hostname'] ?? '';

        $expectedAction =
            $this->config['turnstile']['expected_action'] ?? '';

        if (
            $expectedHostname === ''
            || $expectedAction === ''
        ) {
            throw new RuntimeException(
                'Turnstile metadata configuration is incomplete.'
            );
        }

        $hostname = $response['hostname'] ?? '';

        $action = $response['action'] ?? '';

        if (
            !is_string($hostname)
            || !is_string($action)
        ) {
            return false;
        }

        if (
            strtolower($hostname)
            !== strtolower($expectedHostname)
        ) {
            return false;
        }

        if ($action !== $expectedAction) {
            return false;
        }

        return true;
    }

    // Send a secure request to Cloudflare
    private function sendRequest(array $payload): array
    {
        $timeout = max(
            1,
            (int) ($this->config['turnstile']['timeout'] ?? 5)
        );

        $curl = curl_init(self::VERIFY_URL);

        if ($curl === false) {
            throw new RuntimeException(
                'Could not initialize Turnstile verification.'
            );
        }

        try {
            curl_setopt_array($curl, [
                CURLOPT_POST => true,

                CURLOPT_POSTFIELDS => http_build_query(
                    $payload,
                    '',
                    '&',
                    PHP_QUERY_RFC3986
                ),

                CURLOPT_RETURNTRANSFER => true,

                CURLOPT_CONNECTTIMEOUT => $timeout,

                CURLOPT_TIMEOUT => $timeout,

                CURLOPT_FOLLOWLOCATION => false,

                CURLOPT_SSL_VERIFYPEER => true,

                CURLOPT_SSL_VERIFYHOST => 2,

                CURLOPT_HTTPHEADER => [
                    'Content-Type: application/x-www-form-urlencoded',
                    'Accept: application/json',
                ],
            ]);

            $body = curl_exec($curl);

            if ($body === false) {
                throw new RuntimeException(
                    'Turnstile verification request failed.'
                );
            }

            $statusCode = (int) curl_getinfo(
                $curl,
                CURLINFO_HTTP_CODE
            );

            if ($statusCode !== 200) {
                throw new RuntimeException(
                    'Turnstile returned an unexpected HTTP status.'
                );
            }

            $response = json_decode(
                $body,
                true,
                512,
                JSON_THROW_ON_ERROR
            );

            if (
                !is_array($response)
                || !isset($response['success'])
                || !is_bool($response['success'])
            ) {
                throw new RuntimeException(
                    'Invalid Turnstile verification response.'
                );
            }

            return $response;
        } finally {
            unset($curl);
        }
    }
}

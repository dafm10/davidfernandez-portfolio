<?php

declare(strict_types=1);

return [
    // Application configuration
    'app' => [
        'environment' => $_ENV['APP_ENV'] ?? 'development',
        'allowed_origin' => $_ENV['APP_ALLOWED_ORIGIN'] ?? '',
        'max_request_size' => 16384,
    ],

    // SMTP configuration
    'smtp' => [
        'host' => $_ENV['SMTP_HOST'],
        'port' => (int) $_ENV['SMTP_PORT'],
        'encryption' => $_ENV['SMTP_ENCRYPTION'],
        'username' => $_ENV['SMTP_USERNAME'],
        'password' => $_ENV['SMTP_PASSWORD'],
        'timeout' => (int) ($_ENV['SMTP_TIMEOUT'] ?? 10),
    ],

    // Email configuration
    'mail' => [
        'from_email' => $_ENV['MAIL_FROM_EMAIL'],
        'from_name' => $_ENV['MAIL_FROM_NAME'] ?? 'Portfolio',
        'to_email' => $_ENV['MAIL_TO_EMAIL'],
        'to_name' => $_ENV['MAIL_TO_NAME'] ?? 'David Fernández',
        'subject_prefix' => $_ENV['MAIL_SUBJECT_PREFIX'] ?? '[Portfolio]',
    ],

    // Turnstile configuration
    'turnstile' => [
        'secret_key' => $_ENV['TURNSTILE_SECRET_KEY'] ?? '',
        'expected_hostname' => $_ENV['TURNSTILE_EXPECTED_HOSTNAME'] ?? '',
        'expected_action' => $_ENV['TURNSTILE_EXPECTED_ACTION'] ?? 'contact',
        'timeout' => (int) ($_ENV['TURNSTILE_TIMEOUT'] ?? 5),
    ],

    // Rate limiting configuration
    'rate_limit' => [
        'max_attempts' => (int) ($_ENV['RATE_LIMIT_MAX_ATTEMPTS'] ?? 5),
        'window_seconds' => (int) ($_ENV['RATE_LIMIT_WINDOW_SECONDS'] ?? 900),
        'storage_path' => __DIR__ . '/../storage',
    ],
];
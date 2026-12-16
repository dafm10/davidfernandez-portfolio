<?php

declare(strict_types=1);

use Dotenv\Dotenv;

require_once __DIR__ . '/vendor/autoload.php';

// Load environment variables
$dotenv = Dotenv::createImmutable(__DIR__);

$dotenv->safeLoad();

// Validate required application variables
$dotenv->required([
    'APP_ENV',
    'APP_ALLOWED_ORIGIN',
])->notEmpty();

$dotenv->required('APP_ENV')->allowedValues([
    'development',
    'production',
]);

// Validate required SMTP variables
$dotenv->required([
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_ENCRYPTION',
    'SMTP_USERNAME',
    'SMTP_PASSWORD',
    'MAIL_FROM_EMAIL',
    'MAIL_TO_EMAIL',
])->notEmpty();

$dotenv->required('SMTP_PORT')->isInteger();

$dotenv->required('SMTP_ENCRYPTION')->allowedValues([
    'ssl',
    'tls',
]);

// Validate required Turnstile variables
$dotenv->required([
    'TURNSTILE_SECRET_KEY',
    'TURNSTILE_EXPECTED_ACTION',
])->notEmpty();

// Require strict hostname validation in production
if ($_ENV['APP_ENV'] === 'production') {
    $dotenv->required(
        'TURNSTILE_EXPECTED_HOSTNAME'
    )->notEmpty();
}
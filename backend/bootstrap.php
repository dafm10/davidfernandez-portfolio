<?php

declare(strict_types=1);

use Dotenv\Dotenv;

require_once __DIR__ . '/vendor/autoload.php';

// Load environment variables
$dotenv = Dotenv::createImmutable(__DIR__);

$dotenv->safeLoad();

// Validate required variables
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
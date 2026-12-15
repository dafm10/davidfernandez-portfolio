<?php

declare(strict_types=1);

use Portfolio\Contact\MailService;

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit;
}

try {
    require_once __DIR__ . '/../bootstrap.php';

    $config = require __DIR__ . '/../config/mail.php';

    $mailService = new MailService($config);

    // Test contact submission
    $data = [
        'name' => 'David Fernández - SMTP Test',
        'email' => $config['mail']['to_email'],
        'company' => 'Portfolio Development',
        'subject' => 'job-opportunity',
        'message' => 'This is a test message from my professional portfolio. The purpose is to verify the SMTP integration using PHPMailer and Hostinger.',
        'locale' => 'en',
        'website' => '',
        'turnstileToken' => '',
    ];

    echo 'Starting SMTP test...' . PHP_EOL;
    echo 'SMTP host: ' . $config['smtp']['host'] . PHP_EOL;
    echo 'SMTP port: ' . $config['smtp']['port'] . PHP_EOL;

    $sent = $mailService->send($data);

    if (!$sent) {
        throw new RuntimeException(
            'The message could not be sent.'
        );
    }

    echo PHP_EOL;
    echo '[OK] Message accepted by SMTP server.' . PHP_EOL;
    echo '[OK] Check your professional mailbox.' . PHP_EOL;

    exit(0);
} catch (Throwable $exception) {
    fwrite(
        STDERR,
        '[FAIL] ' . $exception->getMessage() . PHP_EOL
    );

    exit(1);
}

<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

$config = require __DIR__ . '/../config/mail.php';

// Validate configuration without exposing credentials
$checks = [
    'Environment loaded' => isset($_ENV['APP_ENV']),
    'SMTP host configured' => !empty($config['smtp']['host']),
    'SMTP port configured' => $config['smtp']['port'] > 0,
    'SMTP username configured' => !empty($config['smtp']['username']),
    'SMTP password configured' => !empty($config['smtp']['password']),
    'Sender email configured' => !empty($config['mail']['from_email']),
    'Recipient email configured' => !empty($config['mail']['to_email']),
];

$failed = false;

foreach ($checks as $label => $passed) {
    echo ($passed ? '[OK] ' : '[FAIL] ') . $label . PHP_EOL;

    if (!$passed) {
        $failed = true;
    }
}

exit($failed ? 1 : 0);
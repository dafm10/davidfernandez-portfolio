<?php

declare(strict_types=1);

use Portfolio\Contact\TurnstileVerifier;

require_once __DIR__ . '/../vendor/autoload.php';

$passed = 0;
$failed = 0;

$testToken = 'XXXX.DUMMY.TOKEN.XXXX';

// Base test configuration
$config = [
    'app' => [
        'environment' => 'development',
    ],
    'turnstile' => [
        'secret_key' =>
            '1x0000000000000000000000000000000AA',

        'expected_hostname' => 'localhost',

        'expected_action' => 'contact',

        'timeout' => 10,
    ],
];

// Run an individual test
function runTest(
    string $name,
    callable $test,
    int &$passed,
    int &$failed
): void {
    try {
        if ($test() === true) {
            echo '[PASS] ' . $name . PHP_EOL;

            $passed++;

            return;
        }

        echo '[FAIL] ' . $name . PHP_EOL;

        $failed++;
    } catch (Throwable $exception) {
        echo '[FAIL] ' . $name . PHP_EOL;

        echo '       ' . $exception->getMessage() . PHP_EOL;

        $failed++;
    }
}

$verifier = new TurnstileVerifier($config);

// Reject empty token
runTest(
    'Reject empty token',
    fn () => $verifier->verify('') === false,
    $passed,
    $failed
);

// Reject oversized token
runTest(
    'Reject oversized token',
    fn () => $verifier->verify(
        str_repeat('a', 2049)
    ) === false,
    $passed,
    $failed
);

// Accept valid test token
runTest(
    'Accept valid test token',
    fn () => $verifier->verify($testToken),
    $passed,
    $failed
);

// Reject failed challenge
$failureConfig = $config;

$failureConfig['turnstile']['secret_key'] =
    '2x0000000000000000000000000000000AA';

runTest(
    'Reject failed challenge',
    fn () => (
        new TurnstileVerifier($failureConfig)
    )->verify($testToken) === false,
    $passed,
    $failed
);

// Reject duplicate token
$duplicateConfig = $config;

$duplicateConfig['turnstile']['secret_key'] =
    '3x0000000000000000000000000000000AA';

runTest(
    'Reject duplicate token',
    fn () => (
        new TurnstileVerifier($duplicateConfig)
    )->verify($testToken) === false,
    $passed,
    $failed
);

// Reject missing secret key
$missingSecretConfig = $config;

$missingSecretConfig['turnstile']['secret_key'] = '';

runTest(
    'Reject missing secret key',
    function () use (
        $missingSecretConfig,
        $testToken
    ): bool {
        try {
            $verifier = new TurnstileVerifier(
                $missingSecretConfig
            );

            $verifier->verify($testToken);
        } catch (RuntimeException $exception) {
            return $exception->getMessage() ===
                'Turnstile secret key is not configured.';
        }

        return false;
    },
    $passed,
    $failed
);

// Reject test keys in production
$productionConfig = $config;

$productionConfig['app']['environment'] = 'production';

runTest(
    'Reject test keys in production',
    function () use (
        $productionConfig,
        $testToken
    ): bool {
        try {
            $verifier = new TurnstileVerifier(
                $productionConfig
            );

            $verifier->verify($testToken);
        } catch (RuntimeException $exception) {
            return $exception->getMessage() ===
                'Turnstile test keys are not allowed in this environment.';
        }

        return false;
    },
    $passed,
    $failed
);

echo PHP_EOL;

echo 'Tests passed: ' . $passed . PHP_EOL;

echo 'Tests failed: ' . $failed . PHP_EOL;

exit($failed > 0 ? 1 : 0);

<?php

declare(strict_types=1);

use Portfolio\Contact\RateLimiter;

require_once __DIR__ . '/../vendor/autoload.php';

$passed = 0;
$failed = 0;

// Create isolated test storage
$storagePath = sys_get_temp_dir()
    . DIRECTORY_SEPARATOR
    . 'portfolio-rate-limit-'
    . bin2hex(random_bytes(8));

$config = [
    'rate_limit' => [
        'max_attempts' => 5,
        'window_seconds' => 900,
        'storage_path' => $storagePath,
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

try {
    $limiter = new RateLimiter($config);

    $identifier = '192.0.2.10';

    // Allow the first request
    runTest(
        'Allow first request',
        function () use ($limiter, $identifier): bool {
            $result = $limiter->attempt($identifier);

            return $result['allowed'] === true
                && $result['remaining'] === 4;
        },
        $passed,
        $failed
    );

    // Allow requests within the configured limit
    runTest(
        'Allow requests within limit',
        function () use ($limiter, $identifier): bool {
            for ($i = 0; $i < 4; $i++) {
                $result = $limiter->attempt($identifier);

                if (!$result['allowed']) {
                    return false;
                }
            }

            return $result['remaining'] === 0;
        },
        $passed,
        $failed
    );

    // Reject requests exceeding the limit
    runTest(
        'Reject sixth request',
        function () use ($limiter, $identifier): bool {
            $result = $limiter->attempt($identifier);

            return $result['allowed'] === false
                && $result['remaining'] === 0;
        },
        $passed,
        $failed
    );

    // Return a valid retry interval
    runTest(
        'Return retry interval',
        function () use ($limiter, $identifier): bool {
            $result = $limiter->attempt($identifier);

            return $result['retry_after'] > 0
                && $result['retry_after'] <= 900;
        },
        $passed,
        $failed
    );

    // Keep different identifiers independent
    runTest(
        'Keep identifiers independent',
        function () use ($limiter): bool {
            $result = $limiter->attempt('192.0.2.20');

            return $result['allowed'] === true
                && $result['remaining'] === 4;
        },
        $passed,
        $failed
    );

    // Preserve state between instances
    runTest(
        'Persist request state',
        function () use ($config, $identifier): bool {
            $newLimiter = new RateLimiter($config);

            return $newLimiter
                ->attempt($identifier)['allowed'] === false;
        },
        $passed,
        $failed
    );

    // Reject empty identifiers
    runTest(
        'Reject empty identifier',
        function () use ($limiter): bool {
            try {
                $limiter->attempt('');
            } catch (RuntimeException) {
                return true;
            }

            return false;
        },
        $passed,
        $failed
    );

    // Allow requests after the window expires
    runTest(
        'Allow requests after expiration',
        function () use ($config): bool {
            $shortConfig = $config;

            $shortConfig['rate_limit']['max_attempts'] = 1;
            $shortConfig['rate_limit']['window_seconds'] = 1;

            $shortLimiter = new RateLimiter($shortConfig);

            $testIdentifier = 'expiration-test';

            $first = $shortLimiter->attempt($testIdentifier);

            sleep(2);

            $second = $shortLimiter->attempt($testIdentifier);

            return $first['allowed'] === true
                && $second['allowed'] === true;
        },
        $passed,
        $failed
    );

    // Reject invalid configuration
    runTest(
        'Reject invalid configuration',
        function () use ($config): bool {
            $invalidConfig = $config;

            $invalidConfig['rate_limit']['max_attempts'] = 0;

            try {
                new RateLimiter($invalidConfig);
            } catch (RuntimeException) {
                return true;
            }

            return false;
        },
        $passed,
        $failed
    );
} finally {
    // Remove isolated test storage
    foreach (glob($storagePath . '/*.json') ?: [] as $file) {
        if (is_file($file)) {
            unlink($file);
        }
    }

    if (is_dir($storagePath)) {
        rmdir($storagePath);
    }
}

echo PHP_EOL;
echo 'Tests passed: ' . $passed . PHP_EOL;
echo 'Tests failed: ' . $failed . PHP_EOL;

exit($failed > 0 ? 1 : 0);
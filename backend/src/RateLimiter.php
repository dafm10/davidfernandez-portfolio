<?php

declare(strict_types=1);

namespace Portfolio\Contact;

use RuntimeException;

final class RateLimiter
{
    private readonly int $maxAttempts;
    private readonly int $windowSeconds;
    private readonly string $storagePath;

    public function __construct(array $config)
    {
        $settings = $config['rate_limit'] ?? [];

        $this->maxAttempts = (int) (
            $settings['max_attempts'] ?? 5
        );

        $this->windowSeconds = (int) (
            $settings['window_seconds'] ?? 900
        );

        $this->storagePath = rtrim(
            $settings['storage_path'] ?? '',
            DIRECTORY_SEPARATOR
        );

        if (
            $this->maxAttempts < 1
            || $this->windowSeconds < 1
            || $this->storagePath === ''
        ) {
            throw new RuntimeException(
                'Invalid rate limiter configuration.'
            );
        }

        $this->initializeStorage();
    }

    // Check and register a request atomically
    public function attempt(string $identifier): array
    {
        $this->validateIdentifier($identifier);

        $filePath = $this->getFilePath($identifier);

        $handle = fopen($filePath, 'c+');

        if ($handle === false) {
            throw new RuntimeException(
                'Could not open rate limit storage.'
            );
        }

        try {
            if (!flock($handle, LOCK_EX)) {
                throw new RuntimeException(
                    'Could not lock rate limit storage.'
                );
            }

            $now = time();

            $attempts = $this->readAttempts($handle);

            $attempts = $this->removeExpiredAttempts(
                $attempts,
                $now
            );

            sort($attempts, SORT_NUMERIC);

            // Reject requests exceeding the limit
            if (count($attempts) >= $this->maxAttempts) {
                $retryAfter = max(
                    1,
                    $attempts[0]
                    + $this->windowSeconds
                    - $now
                );

                return [
                    'allowed' => false,
                    'remaining' => 0,
                    'retry_after' => $retryAfter,
                    'limit' => $this->maxAttempts,
                ];
            }

            // Register the current request
            $attempts[] = $now;

            $this->writeAttempts($handle, $attempts);

            return [
                'allowed' => true,
                'remaining' => max(
                    0,
                    $this->maxAttempts - count($attempts)
                ),
                'retry_after' => 0,
                'limit' => $this->maxAttempts,
            ];
        } finally {
            flock($handle, LOCK_UN);
            fclose($handle);
        }
    }

    // Initialize private storage
    private function initializeStorage(): void
    {
        if (
            !is_dir($this->storagePath)
            && !mkdir($this->storagePath, 0700, true)
            && !is_dir($this->storagePath)
        ) {
            throw new RuntimeException(
                'Could not initialize rate limit storage.'
            );
        }

        if (!is_writable($this->storagePath)) {
            throw new RuntimeException(
                'Rate limit storage is not writable.'
            );
        }
    }

    // Validate the request identifier
    private function validateIdentifier(
        string $identifier
    ): void {
        if (
            trim($identifier) === ''
            || strlen($identifier) > 255
        ) {
            throw new RuntimeException(
                'Invalid rate limit identifier.'
            );
        }
    }

    // Generate a safe storage filename
    private function getFilePath(
        string $identifier
    ): string {
        $hash = hash('sha256', $identifier);

        return $this->storagePath
            . DIRECTORY_SEPARATOR
            . 'rate-limit-'
            . $hash
            . '.json';
    }

    // Read stored request timestamps
    private function readAttempts($handle): array
    {
        if (!rewind($handle)) {
            throw new RuntimeException(
                'Could not read rate limit storage.'
            );
        }

        $content = stream_get_contents($handle);

        if ($content === false) {
            throw new RuntimeException(
                'Could not read rate limit data.'
            );
        }

        if (trim($content) === '') {
            return [];
        }

        $attempts = json_decode(
            $content,
            true,
            512,
            JSON_THROW_ON_ERROR
        );

        if (!is_array($attempts) || !array_is_list($attempts)) {
            throw new RuntimeException(
                'Invalid rate limit data.'
            );
        }

        foreach ($attempts as $timestamp) {
            if (!is_int($timestamp) || $timestamp < 1) {
                throw new RuntimeException(
                    'Invalid rate limit timestamp.'
                );
            }
        }

        return $attempts;
    }

    // Remove timestamps outside the sliding window
    private function removeExpiredAttempts(
        array $attempts,
        int $now
    ): array {
        $threshold = $now - $this->windowSeconds;

        return array_values(
            array_filter(
                $attempts,
                static fn (int $timestamp): bool =>
                    $timestamp > $threshold
            )
        );
    }

    // Persist updated request timestamps
    private function writeAttempts(
        $handle,
        array $attempts
    ): void {
        $content = json_encode(
            array_values($attempts),
            JSON_THROW_ON_ERROR
        );

        if (!rewind($handle)) {
            throw new RuntimeException(
                'Could not rewind rate limit storage.'
            );
        }

        if (!ftruncate($handle, 0)) {
            throw new RuntimeException(
                'Could not truncate rate limit storage.'
            );
        }

        $written = fwrite($handle, $content);

        if (
            $written === false
            || $written !== strlen($content)
        ) {
            throw new RuntimeException(
                'Could not write rate limit data.'
            );
        }

        if (!fflush($handle)) {
            throw new RuntimeException(
                'Could not flush rate limit data.'
            );
        }
    }
}
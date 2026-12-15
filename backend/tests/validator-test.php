<?php

declare(strict_types=1);

use Portfolio\Contact\ContactValidator;

require_once __DIR__ . '/../vendor/autoload.php';

$validator = new ContactValidator();

$passed = 0;
$failed = 0;

// Base valid submission
$validData = [
    'name' => 'John Smith',
    'email' => 'john@example.com',
    'company' => 'Example Company',
    'subject' => 'job-opportunity',
    'message' => 'We are interested in discussing a remote development opportunity with you.',
    'locale' => 'en',
    'website' => '',
    'turnstileToken' => '',
];

// Run an individual test
function runTest(
    string $name,
    bool $condition,
    int &$passed,
    int &$failed
): void {
    if ($condition) {
        echo '[PASS] ' . $name . PHP_EOL;

        $passed++;

        return;
    }

    echo '[FAIL] ' . $name . PHP_EOL;

    $failed++;
}

// Valid submission
runTest(
    'Accept valid submission',
    $validator->isValid($validData),
    $passed,
    $failed
);

// Required name
$data = array_replace($validData, [
    'name' => '',
]);

runTest(
    'Reject empty name',
    isset($validator->validate($data)['name']),
    $passed,
    $failed
);

// Invalid email
$data = array_replace($validData, [
    'email' => 'invalid-email',
]);

runTest(
    'Reject invalid email',
    isset($validator->validate($data)['email']),
    $passed,
    $failed
);

// Optional company
$data = array_replace($validData, [
    'company' => '',
]);

runTest(
    'Accept empty company',
    $validator->isValid($data),
    $passed,
    $failed
);

// Invalid subject
$data = array_replace($validData, [
    'subject' => 'invalid-subject',
]);

runTest(
    'Reject invalid subject',
    isset($validator->validate($data)['subject']),
    $passed,
    $failed
);

// Short message
$data = array_replace($validData, [
    'message' => 'Hello',
]);

runTest(
    'Reject short message',
    isset($validator->validate($data)['message']),
    $passed,
    $failed
);

// Long message
$data = array_replace($validData, [
    'message' => str_repeat('a', 3001),
]);

runTest(
    'Reject oversized message',
    isset($validator->validate($data)['message']),
    $passed,
    $failed
);

// Honeypot submission
$data = array_replace($validData, [
    'website' => 'https://example.com',
]);

runTest(
    'Reject populated honeypot',
    isset($validator->validate($data)['website']),
    $passed,
    $failed
);

// Invalid input type
$data = array_replace($validData, [
    'email' => ['john@example.com'],
]);

runTest(
    'Reject array instead of email string',
    isset($validator->validate($data)['email']),
    $passed,
    $failed
);

// Header injection attempt
$data = array_replace($validData, [
    'name' => "John\r\nBcc: test@example.com",
]);

runTest(
    'Reject header injection characters',
    isset($validator->validate($data)['name']),
    $passed,
    $failed
);

// Spanish validation message
$data = array_replace($validData, [
    'email' => 'invalid-email',
    'locale' => 'es',
]);

$errors = $validator->validate($data);

runTest(
    'Return Spanish validation message',
    ($errors['email'] ?? '') ===
        'Introduce un correo electrónico válido.',
    $passed,
    $failed
);

// Unicode input
$data = array_replace($validData, [
    'name' => 'José Fernández',
]);

runTest(
    'Accept Unicode characters',
    $validator->isValid($data),
    $passed,
    $failed
);

// Oversized Turnstile token
$data = array_replace($validData, [
    'turnstileToken' => str_repeat('a', 2049),
]);

runTest(
    'Reject oversized Turnstile token',
    isset($validator->validate($data)['turnstileToken']),
    $passed,
    $failed
);

// Multiline message
$data = array_replace($validData, [
    'message' => "Hello David,\nWe would like to discuss a professional opportunity.",
]);

runTest(
    'Accept multiline messages',
    $validator->isValid($data),
    $passed,
    $failed
);

// Normalize whitespace
$data = array_replace($validData, [
    'name' => '  John Smith  ',
    'email' => '  john@example.com  ',
]);

$normalized = $validator->normalize($data);

runTest(
    'Normalize leading and trailing whitespace',
    $normalized['name'] === 'John Smith'
        && $normalized['email'] === 'john@example.com',
    $passed,
    $failed
);

echo PHP_EOL;
echo 'Tests passed: ' . $passed . PHP_EOL;
echo 'Tests failed: ' . $failed . PHP_EOL;

exit($failed > 0 ? 1 : 0);

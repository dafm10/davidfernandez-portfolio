<?php

declare(strict_types=1);

namespace Portfolio\Contact;

final class ContactValidator
{
    public const NAME_MIN = 2;
    public const NAME_MAX = 100;

    public const EMAIL_MAX = 254;

    public const COMPANY_MAX = 150;

    public const MESSAGE_MIN = 20;
    public const MESSAGE_MAX = 3000;

    public const TOKEN_MAX = 2048;

    private const ALLOWED_SUBJECTS = [
        'job-opportunity',
        'freelance-project',
        'professional-collaboration',
        'technology-consulting',
        'other',
    ];

    private const ALLOWED_LOCALES = [
        'en',
        'es',
    ];

    // Normalize incoming values
    public function normalize(array $input): array
    {
        $locale = $this->readString($input, 'locale');

        return [
            'name' => $this->readString($input, 'name'),
            'email' => $this->readString($input, 'email'),
            'company' => $this->readString($input, 'company'),
            'subject' => $this->readString($input, 'subject'),
            'message' => $this->readString($input, 'message'),
            'locale' => in_array(
                $locale,
                self::ALLOWED_LOCALES,
                true
            ) ? $locale : 'en',
            'website' => $this->readString($input, 'website'),
            'turnstileToken' => $this->readString(
                $input,
                'turnstileToken'
            ),
        ];
    }

    // Validate incoming data
    public function validate(array $input): array
    {
        $data = $this->normalize($input);

        $locale = $data['locale'];

        $messages = $this->getMessages($locale);

        $errors = [];

        // Reject unexpected field types
        foreach (
            [
                'name',
                'email',
                'company',
                'subject',
                'message',
                'locale',
                'website',
                'turnstileToken',
            ] as $field
        ) {
            if (
                array_key_exists($field, $input)
                && !is_string($input[$field])
            ) {
                $errors[$field] = $messages['invalidType'];
            }
        }

        // Validate name
        if ($data['name'] === '') {
            $errors['name'] = $messages['required'];
        } elseif (
            mb_strlen($data['name'], 'UTF-8') < self::NAME_MIN
        ) {
            $errors['name'] = $messages['nameTooShort'];
        } elseif (
            mb_strlen($data['name'], 'UTF-8') > self::NAME_MAX
        ) {
            $errors['name'] = $messages['tooLong'];
        } elseif (
            $this->containsControlCharacters($data['name'])
        ) {
            $errors['name'] = $messages['invalidCharacters'];
        }

        // Validate email
        if ($data['email'] === '') {
            $errors['email'] = $messages['required'];
        } elseif (
            strlen($data['email']) > self::EMAIL_MAX
            || filter_var(
                $data['email'],
                FILTER_VALIDATE_EMAIL
            ) === false
            || $this->containsControlCharacters($data['email'])
        ) {
            $errors['email'] = $messages['invalidEmail'];
        }

        // Validate optional company
        if (
            mb_strlen($data['company'], 'UTF-8')
            > self::COMPANY_MAX
        ) {
            $errors['company'] = $messages['tooLong'];
        } elseif (
            $this->containsControlCharacters($data['company'])
        ) {
            $errors['company'] = $messages['invalidCharacters'];
        }

        // Validate subject
        if ($data['subject'] === '') {
            $errors['subject'] = $messages['required'];
        } elseif (
            !in_array(
                $data['subject'],
                self::ALLOWED_SUBJECTS,
                true
            )
        ) {
            $errors['subject'] = $messages['invalidSubject'];
        }

        // Validate message
        if ($data['message'] === '') {
            $errors['message'] = $messages['required'];
        } elseif (
            mb_strlen($data['message'], 'UTF-8')
            < self::MESSAGE_MIN
        ) {
            $errors['message'] = $messages['messageTooShort'];
        } elseif (
            mb_strlen($data['message'], 'UTF-8')
            > self::MESSAGE_MAX
        ) {
            $errors['message'] = $messages['messageTooLong'];
        } elseif (
            preg_match(
                '/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/',
                $data['message']
            ) === 1
        ) {
            $errors['message'] = $messages['invalidCharacters'];
        }

        // Validate honeypot
        if ($data['website'] !== '') {
            $errors['website'] = $messages['invalidSubmission'];
        }

        // Validate Turnstile token length
        if (strlen($data['turnstileToken']) > self::TOKEN_MAX) {
            $errors['turnstileToken'] = $messages['invalidSubmission'];
        }

        return $errors;
    }

    // Check whether the submission is valid
    public function isValid(array $input): bool
    {
        return $this->validate($input) === [];
    }

    // Detect characters unsuitable for email headers
    private function containsControlCharacters(
        string $value
    ): bool {
        return preg_match(
            '/[\x00-\x1F\x7F]/',
            $value
        ) === 1;
    }

    // Safely read a string value
    private function readString(
        array $input,
        string $key
    ): string {
        $value = $input[$key] ?? '';

        return is_string($value)
            ? trim($value)
            : '';
    }

    // Localized validation messages
    private function getMessages(string $locale): array
    {
        if ($locale === 'es') {
            return [
                'required' =>
                    'Este campo es obligatorio.',

                'invalidType' =>
                    'El formato del campo no es válido.',

                'invalidEmail' =>
                    'Introduce un correo electrónico válido.',

                'invalidSubject' =>
                    'Selecciona un asunto válido.',

                'nameTooShort' =>
                    'Introduce al menos 2 caracteres.',

                'messageTooShort' =>
                    'Introduce al menos 20 caracteres.',

                'messageTooLong' =>
                    'Tu mensaje no puede superar los 3000 caracteres.',

                'tooLong' =>
                    'El contenido supera la longitud permitida.',

                'invalidCharacters' =>
                    'El contenido contiene caracteres no permitidos.',

                'invalidSubmission' =>
                    'No se pudo validar la solicitud.',
            ];
        }

        return [
            'required' =>
                'This field is required.',

            'invalidType' =>
                'The field format is invalid.',

            'invalidEmail' =>
                'Please enter a valid email address.',

            'invalidSubject' =>
                'Please select a valid subject.',

            'nameTooShort' =>
                'Please enter at least 2 characters.',

            'messageTooShort' =>
                'Please enter at least 20 characters.',

            'messageTooLong' =>
                'Your message cannot exceed 3000 characters.',

            'tooLong' =>
                'The content exceeds the allowed length.',

            'invalidCharacters' =>
                'The content contains unsupported characters.',

            'invalidSubmission' =>
                'The submission could not be validated.',
        ];
    }
}

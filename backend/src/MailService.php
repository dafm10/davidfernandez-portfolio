<?php

declare(strict_types=1);

namespace Portfolio\Contact;

use PHPMailer\PHPMailer\PHPMailer;
use RuntimeException;

final class MailService
{
    private const SUBJECTS = [
        'en' => [
            'job-opportunity' => 'Job opportunity',
            'freelance-project' => 'Freelance project',
            'professional-collaboration' => 'Professional collaboration',
            'technology-consulting' => 'Technology consulting',
            'other' => 'Other inquiry',
        ],
        'es' => [
            'job-opportunity' => 'Oportunidad laboral',
            'freelance-project' => 'Proyecto freelance',
            'professional-collaboration' => 'Colaboración profesional',
            'technology-consulting' => 'Consultoría tecnológica',
            'other' => 'Otras consultas',
        ],
    ];

    public function __construct(
        private readonly array $config
    ) {
    }

    // Send a validated contact message
    public function send(array $input): bool
    {
        $validator = new ContactValidator();

        if (!$validator->isValid($input)) {
            throw new RuntimeException(
                'Invalid contact submission.'
            );
        }

        $data = $validator->normalize($input);

        $locale = $data['locale'];

        $subject = self::SUBJECTS[$locale][$data['subject']];

        $mailer = $this->createMailer();

        // Configure sender and recipient
        $mailer->setFrom(
            $this->config['mail']['from_email'],
            $this->config['mail']['from_name']
        );

        $mailer->addAddress(
            $this->config['mail']['to_email'],
            $this->config['mail']['to_name']
        );

        // Allow direct replies to the visitor
        $mailer->addReplyTo(
            $data['email'],
            $data['name']
        );

        $mailer->Subject =
            $this->config['mail']['subject_prefix']
            . ' '
            . $subject;

        $mailer->isHTML(true);

        $mailer->Body = $this->buildHtmlBody(
            $data,
            $subject
        );

        $mailer->AltBody = $this->buildTextBody(
            $data,
            $subject
        );

        return $mailer->send();
    }

    // Configure authenticated SMTP
    private function createMailer(): PHPMailer
    {
        $smtp = $this->config['smtp'];

        $mailer = new PHPMailer(true);

        $mailer->Hostname = 'davidfernandez.si';

        $mailer->isSMTP();

        $mailer->Host = $smtp['host'];

        $mailer->Port = $smtp['port'];

        $mailer->SMTPAuth = true;

        $mailer->Username = $smtp['username'];

        $mailer->Password = $smtp['password'];

        $mailer->SMTPSecure = match ($smtp['encryption']) {
            'ssl' => PHPMailer::ENCRYPTION_SMTPS,
            'tls' => PHPMailer::ENCRYPTION_STARTTLS,
            default => throw new RuntimeException(
                'Unsupported SMTP encryption.'
            ),
        };

        $mailer->Timeout = $smtp['timeout'];

        $mailer->CharSet = PHPMailer::CHARSET_UTF8;

        $mailer->Encoding = PHPMailer::ENCODING_QUOTED_PRINTABLE;

        $mailer->SMTPDebug = 0;

        $mailer->SMTPKeepAlive = false;

        return $mailer;
    }

    // Build the HTML email
    private function buildHtmlBody(
        array $data,
        string $subject
    ): string {
        $name = $this->escape($data['name']);

        $email = $this->escape($data['email']);

        $company = $this->escape(
            $data['company'] !== ''
                ? $data['company']
                : 'Not provided'
        );

        $subjectLabel = $this->escape($subject);

        $message = nl2br(
            $this->escape($data['message'])
        );

        $language = $data['locale'] === 'es'
            ? 'Spanish'
            : 'English';

        $replyUrl = $this->escape(
            'mailto:' . rawurlencode($data['email'])
        );

        $date = $this->escape(
            gmdate('Y-m-d H:i:s') . ' UTC'
        );

        return <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New portfolio inquiry</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#18181b;">

<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f4f5;">
<tr>
<td align="center" style="padding:24px 12px;">

<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#ffffff;border:1px solid #e4e4e7;border-radius:16px;">

<tr>
<td style="padding:32px;background:#09090b;border-radius:16px 16px 0 0;">

<p style="margin:0 0 20px;font-size:30px;font-weight:bold;color:#fafafa;">
    df<span style="color:#3b82f6;">.</span>
</p>

<p style="margin:0 0 12px;font-size:12px;font-weight:bold;letter-spacing:2px;color:#60a5fa;">
    PORTFOLIO CONTACT
</p>

<h1 style="margin:0 0 12px;font-size:26px;line-height:1.3;color:#fafafa;">
    New professional inquiry
</h1>

<p style="margin:0;font-size:14px;line-height:1.6;color:#a1a1aa;">
    You have received a new message from your professional portfolio.
</p>

</td>
</tr>

<tr>
<td style="padding:32px;">

<table role="presentation" width="100%" cellspacing="0" cellpadding="0">

<tr>
<td style="padding:0 0 16px;border-bottom:1px solid #e4e4e7;">
    <p style="margin:0 0 5px;font-size:12px;color:#71717a;">
        Full name
    </p>
    <p style="margin:0;font-size:16px;font-weight:bold;">
        {$name}
    </p>
</td>
</tr>

<tr>
<td style="padding:16px 0;border-bottom:1px solid #e4e4e7;">
    <p style="margin:0 0 5px;font-size:12px;color:#71717a;">
        Email address
    </p>
    <p style="margin:0;font-size:15px;overflow-wrap:anywhere;">
        {$email}
    </p>
</td>
</tr>

<tr>
<td style="padding:16px 0;border-bottom:1px solid #e4e4e7;">
    <p style="margin:0 0 5px;font-size:12px;color:#71717a;">
        Company
    </p>
    <p style="margin:0;font-size:15px;">
        {$company}
    </p>
</td>
</tr>

<tr>
<td style="padding:16px 0;border-bottom:1px solid #e4e4e7;">
    <p style="margin:0 0 5px;font-size:12px;color:#71717a;">
        Subject
    </p>
    <p style="margin:0;font-size:15px;font-weight:bold;color:#2563eb;">
        {$subjectLabel}
    </p>
</td>
</tr>

<tr>
<td style="padding:16px 0;border-bottom:1px solid #e4e4e7;">
    <p style="margin:0 0 5px;font-size:12px;color:#71717a;">
        Form language
    </p>
    <p style="margin:0;font-size:15px;">
        {$language}
    </p>
</td>
</tr>

<tr>
<td style="padding:24px 0;">

<p style="margin:0 0 12px;font-size:13px;font-weight:bold;color:#52525b;">
    Message
</p>

<div style="padding:20px;background:#f4f4f5;border:1px solid #e4e4e7;border-radius:8px;font-size:15px;line-height:1.8;overflow-wrap:anywhere;">
    {$message}
</div>

</td>
</tr>

</table>

<table role="presentation" width="100%" cellspacing="0" cellpadding="0">
<tr>
<td align="center" style="background:#2563eb;border-radius:8px;">
    <a href="{$replyUrl}" style="display:block;padding:16px 24px;color:#ffffff;text-decoration:none;font-size:14px;font-weight:bold;">
        Reply to sender
    </a>
</td>
</tr>
</table>

<p style="margin:24px 0 0;font-size:12px;line-height:1.6;color:#71717a;">
    Received: {$date}
</p>

</td>
</tr>

<tr>
<td align="center" style="padding:24px;background:#fafafa;border-top:1px solid #e4e4e7;border-radius:0 0 16px 16px;">

<p style="margin:0 0 8px;font-size:13px;font-weight:bold;color:#27272a;">
    David Fernández
</p>

<a href="https://davidfernandez.si" style="font-size:12px;color:#2563eb;text-decoration:none;">
    davidfernandez.si
</a>

<p style="margin:12px 0 0;font-size:11px;color:#71717a;">
    Portfolio Contact System
</p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
HTML;
    }

    // Build the plain-text email
    private function buildTextBody(
        array $data,
        string $subject
    ): string {
        $company = $data['company'] !== ''
            ? $data['company']
            : 'Not provided';

        $language = $data['locale'] === 'es'
            ? 'Spanish'
            : 'English';

        $date = gmdate('Y-m-d H:i:s') . ' UTC';

        return implode(PHP_EOL, [
            'NEW PROFESSIONAL INQUIRY',
            '',
            'Name: ' . $data['name'],
            'Email: ' . $data['email'],
            'Company: ' . $company,
            'Subject: ' . $subject,
            'Language: ' . $language,
            'Received: ' . $date,
            '',
            'Message:',
            '',
            $data['message'],
            '',
            'Sent from davidfernandez.si',
            'Portfolio Contact System',
        ]);
    }

    // Escape untrusted HTML content
    private function escape(string $value): string
    {
        return htmlspecialchars(
            $value,
            ENT_QUOTES | ENT_SUBSTITUTE,
            'UTF-8'
        );
    }
}

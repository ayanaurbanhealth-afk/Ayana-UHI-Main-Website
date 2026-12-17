<?php
// Enquiry form handler for the contact page (/contact/). Runs on the host (WhoGoHost), not in the
// Astro build: Astro copies this file into dist/ as is.
//
// It applies the same rules as src/lib/enquiry.ts, then emails the enquiry to Ayana's inbox with
// PHP's mail(). The browser script posts with fetch and asks for JSON; without JavaScript the
// form posts normally and gets a short page back.
//
// Keep TOPICS, the messages and MESSAGE_MIN_LENGTH in step with src/data/contact.ts and
// src/lib/enquiry.ts.

declare(strict_types=1);

// The phone number and the address enquiries are sent to come from Site settings
// (content/settings.yml): the website build writes them to contact-settings.php, next to this file.
$contactSettings = require __DIR__ . '/contact-settings.php';
define('TO_ADDRESS', $contactSettings['email']);
// Sent from a mailbox on Ayana's own domain so the host's mail server accepts it.
// The visitor's address goes in Reply-To, so "Reply" answers the visitor.
const FROM_ADDRESS = 'info@ayanaurbanhealth.com';
const FROM_NAME = 'Ayana UHI website';
define('PHONE', $contactSettings['phone']);

const MESSAGE_MIN_LENGTH = 20;
const MAX_LENGTHS = ['name' => 200, 'organisation' => 200, 'email' => 254, 'phone' => 50, 'message' => 5000];
// At most this many enquiries from one address per hour (stops a script flooding the inbox).
const RATE_LIMIT = 5;

const TOPICS = [
    'partnership' => 'Partnership and Collaboration',
    'programme' => 'Programme Design and Implementation',
    'research' => 'Research, Evidence and Knowledge Generation',
    'evaluation' => 'Monitoring, Evaluation and Learning (MEL)',
    'capacity' => 'Technical Assistance and Capacity Strengthening',
    'proposal' => 'Funding and Proposal Development',
    'other' => 'Other Enquiries',
];

define('MESSAGES', [
    'sent' => 'Thank you. Your enquiry has been sent, and we will reply by email.',
    'failed' => 'Your enquiry could not be sent. Please try again, or call ' . PHONE . '.',
]);

function wants_json(): bool
{
    return strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;
}

function respond(int $status, bool $ok, array $errors = []): void
{
    http_response_code($status);
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex');
    if (wants_json()) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'errors' => (object) $errors]);
        exit;
    }
    header('Content-Type: text/html; charset=utf-8');
    $text = htmlspecialchars($ok ? MESSAGES['sent'] : MESSAGES['failed'], ENT_QUOTES, 'UTF-8');
    echo '<!doctype html><html lang="en-GB"><head><meta charset="utf-8">'
        . '<meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta name="robots" content="noindex"><title>Contact | Ayana Urban Health Initiative</title></head>'
        . '<body style="font-family:sans-serif;max-width:40rem;margin:3rem auto;padding:0 1.25rem;color:#121C3B">'
        . "<p>{$text}</p><p><a href=\"/contact/\">Contact</a></p></body></html>";
    exit;
}

/** Text from the form: trimmed, valid UTF-8, no control characters except line breaks in the message. */
function field(string $name, bool $multiline = false): string
{
    $value = $_POST[$name] ?? '';
    if (!is_string($value)) {
        return '';
    }
    $value = mb_convert_encoding($value, 'UTF-8', 'UTF-8');
    $value = str_replace("\r\n", "\n", $value);
    $value = $multiline
        ? preg_replace('/[^\P{C}\n\t]/u', '', $value)
        : preg_replace('/\p{C}+/u', ' ', $value);
    return trim((string) $value);
}

/** True when this visitor has sent fewer than RATE_LIMIT enquiries in the last hour. Records this one. */
function within_rate_limit(): bool
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $file = sys_get_temp_dir() . '/ayana-enquiry-' . hash('sha256', $ip);
    $now = time();
    $times = [];
    if (is_readable($file)) {
        $times = array_filter(
            array_map('intval', explode("\n", (string) file_get_contents($file))),
            fn(int $t) => $t > $now - 3600,
        );
    }
    if (count($times) >= RATE_LIMIT) {
        return false;
    }
    $times[] = $now;
    @file_put_contents($file, implode("\n", $times), LOCK_EX);
    return true;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false);
}

// Spam trap: people never see the "website" field, bots fill it in. Pretend it worked.
if (field('website') !== '') {
    respond(200, true);
}

$enquiry = [
    'name' => field('name'),
    'organisation' => field('organisation'),
    'email' => field('email'),
    'phone' => field('phone'),
    'topic' => field('topic'),
    'message' => field('message', true),
];

// Same checks and words as src/lib/enquiry.ts.
$errors = [];
if ($enquiry['name'] === '') {
    $errors['name'] = 'Enter your name.';
}
if ($enquiry['email'] === '') {
    $errors['email'] = 'Enter your email address.';
} elseif (!preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/u', $enquiry['email'])) {
    $errors['email'] = 'Enter an email address like name@organisation.org.';
}
if ($enquiry['message'] === '') {
    $errors['message'] = 'Tell us briefly what you need.';
} elseif (mb_strlen($enquiry['message']) < MESSAGE_MIN_LENGTH) {
    $errors['message'] = 'Add a little more detail (at least ' . MESSAGE_MIN_LENGTH . ' characters).';
}
foreach (MAX_LENGTHS as $name => $max) {
    if (mb_strlen($enquiry[$name]) > $max) {
        $errors[$name] ??= 'Too long.';
    }
}
if ($errors) {
    respond(422, false, $errors);
}

if (!within_rate_limit()) {
    respond(429, false);
}

$topic = TOPICS[$enquiry['topic']] ?? '';
$lines = [
    'Name: ' . $enquiry['name'],
    'Organisation: ' . ($enquiry['organisation'] ?: '-'),
    'Email: ' . $enquiry['email'],
    'Phone: ' . ($enquiry['phone'] ?: '-'),
    'Topic: ' . ($topic ?: '-'),
    '',
    $enquiry['message'],
    '',
    '-- ',
    'Sent from the contact form on ayanaurbanhealth.com, ' . gmdate('j M Y, H:i') . ' UTC.',
];
$body = str_replace("\n", "\r\n", implode("\n", $lines));

$subject = 'Website enquiry from ' . $enquiry['name'] . ($topic ? " ({$topic})" : '');
$encode = fn(string $text) => '=?UTF-8?B?' . base64_encode($text) . '?=';

// Field values never reach a header unencoded, so they cannot add headers of their own.
$headers = [
    'From' => $encode(FROM_NAME) . ' <' . FROM_ADDRESS . '>',
    'Reply-To' => $encode($enquiry['name']) . ' <' . $enquiry['email'] . '>',
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => '8bit',
];
if (!filter_var($enquiry['email'], FILTER_VALIDATE_EMAIL)) {
    // Unusual addresses the browser check allows but mail headers can't carry: leave Reply-To off,
    // the address is still in the message.
    unset($headers['Reply-To']);
}

$sent = mail(TO_ADDRESS, $encode($subject), $body, $headers, '-f' . FROM_ADDRESS);

respond($sent ? 200 : 500, $sent);

<?php
/**
 * Contact form endpoint (FR-08). Accepts a JSON POST from /contact, checks it
 * again on the server and appends it to private/messages.jsonl, which the web
 * server never serves (private/.htaccess). No e-mail is sent: InfinityFree's
 * free plan does not allow mail().
 *
 * Limits must match src/lib/validation.ts (CONTACT_LIMITS).
 * Responses: 200 {"ok":true} · 400 {"ok":false,"errors":{...}} · 403 · 405 · 413 · 429 · 500
 */

declare(strict_types=1);

// Never print PHP warnings into the JSON answer: they would reveal server paths (review R-5).
ini_set('display_errors', '0');
error_reporting(E_ALL);

const NAME_MAX = 60;
const REPLY_MAX = 80;
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 1000;
const BODY_MAX_BYTES = 8192;
const RATE_WINDOW_SECONDS = 600; // 10 minutes
const RATE_MAX_MESSAGES = 3;     // per visitor per window
const LANGS = ['kk', 'ru', 'en'];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function reply(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Server-side secret for the visitor code. Created once with an exclusive create, so
 * two first requests cannot race; anything but 64 hex characters is refused (review R-3).
 */
function load_secret(string $file): string
{
    $fh = @fopen($file, 'x');
    if ($fh !== false) {
        $ok = fwrite($fh, bin2hex(random_bytes(32))) === 64;
        fclose($fh);
        if (!$ok) {
            @unlink($file);
            reply(500, ['ok' => false, 'error' => 'storage']);
        }
    }
    $secret = trim((string) @file_get_contents($file));
    if (!preg_match('/^[0-9a-f]{64}$/', $secret)) {
        reply(500, ['ok' => false, 'error' => 'storage']);
    }
    return $secret;
}

/**
 * Rate-limit counters of the current 10-minute window only; older windows are
 * dropped on every POST, valid or not (review R-1). With $visitor, counts one
 * message and returns false when the visitor already reached the limit.
 */
function rate_step(string $file, int $window, ?string $visitor): bool
{
    $fh = @fopen($file, 'c+');
    if ($fh === false || !flock($fh, LOCK_EX)) {
        reply(500, ['ok' => false, 'error' => 'storage']);
    }
    $data = json_decode((string) stream_get_contents($fh), true);
    $counts = is_array($data) && ($data['window'] ?? null) === $window && is_array($data['counts'] ?? null)
        ? $data['counts'] : [];
    $allowed = true;
    if ($visitor !== null) {
        $count = (int) ($counts[$visitor] ?? 0);
        if ($count >= RATE_MAX_MESSAGES) {
            $allowed = false;
        } else {
            $counts[$visitor] = $count + 1;
        }
    }
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, (string) json_encode(['window' => $window, 'counts' => (object) $counts]));
    flock($fh, LOCK_UN);
    fclose($fh);
    return $allowed;
}

function char_length(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : (int) preg_match_all('/./us', $value);
}

/** Trim and drop control characters except line breaks and tabs. */
function clean(mixed $value): string
{
    if (!is_string($value)) {
        return '';
    }
    $value = preg_replace('/[^\P{C}\n\t]/u', '', $value) ?? '';
    return trim($value);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false, 'error' => 'method']);
}

// Only this site may post: a browser on another origin sends a different Origin header.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== preg_replace('/:\d+$/', '', $host)) {
    reply(403, ['ok' => false, 'error' => 'origin']);
}

$dir = __DIR__ . '/private';
if (!is_dir($dir) && !@mkdir($dir, 0700, true)) {
    reply(500, ['ok' => false, 'error' => 'storage']);
}
$secret = load_secret($dir . '/salt.txt');
$rateFile = $dir . '/rate.json';
$now = time();
$window = intdiv($now, RATE_WINDOW_SECONDS);
rate_step($rateFile, $window, null); // drop codes of earlier windows on every request

$raw = file_get_contents('php://input', false, null, 0, BODY_MAX_BYTES + 1);
if ($raw === false || strlen($raw) > BODY_MAX_BYTES) {
    reply(413, ['ok' => false, 'error' => 'too_large']);
}

$data = json_decode($raw, true);
if (!is_array($data)) {
    reply(400, ['ok' => false, 'error' => 'invalid_json']);
}

// Honeypot filled in: answer like a success so the bot does not retry, store nothing.
if (clean($data['website'] ?? '') !== '') {
    reply(200, ['ok' => true]);
}

$name = clean($data['name'] ?? '');
$replyTo = clean($data['reply'] ?? '');
$message = clean($data['message'] ?? '');
$lang = in_array($data['lang'] ?? '', LANGS, true) ? $data['lang'] : 'en';

$errors = [];
if ($name === '') {
    $errors['name'] = 'nameRequired';
} elseif (char_length($name) > NAME_MAX) {
    $errors['name'] = 'nameTooLong';
}
if (char_length($replyTo) > REPLY_MAX) {
    $errors['reply'] = 'replyTooLong';
}
if (char_length($message) < MESSAGE_MIN) {
    $errors['message'] = 'messageTooShort';
} elseif (char_length($message) > MESSAGE_MAX) {
    $errors['message'] = 'messageTooLong';
}
if ($errors) {
    reply(400, ['ok' => false, 'errors' => $errors]);
}

// Rate limit by a code of the IP address: HMAC with a server secret and the number
// of the current 10-minute window, so a code cannot be linked to a visitor after
// its window ends. The address itself is never written.
$visitor = hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown', $secret . ':' . $window);
if (!rate_step($rateFile, $window, $visitor)) {
    reply(429, ['ok' => false, 'error' => 'rate']);
}

$record = json_encode([
    'time' => gmdate('c', $now),
    'lang' => $lang,
    'name' => $name,
    'reply' => $replyTo,
    'message' => $message,
], JSON_UNESCAPED_UNICODE);

if ($record === false || file_put_contents($dir . '/messages.jsonl', $record . "\n", FILE_APPEND | LOCK_EX) === false) {
    reply(500, ['ok' => false, 'error' => 'storage']);
}

reply(200, ['ok' => true]);

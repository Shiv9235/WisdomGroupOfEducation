<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

function load_env_file(string $path): array {
    $env = [];
    if (!is_file($path) || !is_readable($path)) {
        return $env;
    }
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return $env;
    }
    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || str_starts_with($trimmed, '#')) {
            continue;
        }
        $pos = strpos($trimmed, '=');
        if ($pos === false) {
            continue;
        }
        $key = trim(substr($trimmed, 0, $pos));
        $val = trim(substr($trimmed, $pos + 1));
        $val = trim($val, "\"'");
        $env[$key] = $val;
    }
    return $env;
}

function normalize_indian_mobile(string $raw): ?string {
    $digits = preg_replace('/\D+/', '', $raw) ?? '';
    if (strlen($digits) === 12 && str_starts_with($digits, '91')) {
        $digits = substr($digits, 2);
    } elseif (strlen($digits) === 11 && str_starts_with($digits, '0')) {
        $digits = substr($digits, 1);
    }
    if (preg_match('/^[6-9]\d{9}$/', $digits) === 1) {
        return $digits;
    }
    return null;
}

function esc_html(string $value): string {
    return htmlspecialchars($value, ENT_NOQUOTES | ENT_HTML5, 'UTF-8');
}

$rawInput = file_get_contents('php://input');
$body = json_decode($rawInput ?: '', true);
if (!is_array($body)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid request payload.']);
    exit;
}

// Silent honeypot rejection
if (!empty($body['company_website']) && trim((string) $body['company_website']) !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

$validLeadTypes = ['counseling', 'scholarship', 'referral'];
$leadTypeRaw = isset($body['lead_type']) ? trim((string) $body['lead_type']) : 'counseling';
$leadType = in_array($leadTypeRaw, $validLeadTypes, true) ? $leadTypeRaw : 'counseling';

$fullName = trim((string) ($body['full_name'] ?? ''));
$rawPhone = trim((string) ($body['phone_number'] ?? ''));
$courseInterest = trim((string) ($body['course_interest'] ?? ''));
$cityArea = trim((string) ($body['city_area'] ?? ''));
$referrerName = trim((string) ($body['referrer_name'] ?? ''));
$rawReferrerPhone = trim((string) ($body['referrer_phone'] ?? ''));
$sourceSection = trim((string) ($body['source_section'] ?? 'unknown')) ?: 'unknown';
$noteMessage = trim((string) ($body['message'] ?? ''));

$cleanStudentPhone = normalize_indian_mobile($rawPhone);

if ($leadType === 'referral') {
    $cleanReferrerPhone = normalize_indian_mobile($rawReferrerPhone);
    if (mb_strlen($referrerName) < 2) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Please enter your name (min 2 characters).']);
        exit;
    }
    if ($cleanReferrerPhone === null) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Please enter a valid 10-digit Indian mobile number for the referrer.']);
        exit;
    }
    if (mb_strlen($fullName) < 2) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => "Please enter the student's full name (min 2 characters)."]);
        exit;
    }
    if ($cleanStudentPhone === null) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Please enter a valid 10-digit Indian mobile number for the student.']);
        exit;
    }
} else {
    if (mb_strlen($fullName) < 2) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Please enter your full name (min 2 characters).']);
        exit;
    }
    if ($cleanStudentPhone === null) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Please enter a valid 10-digit Indian WhatsApp / mobile number.']);
        exit;
    }
}

$env = load_env_file(dirname(__DIR__, 2) . '/.env.local');
$botToken = $env['TELEGRAM_BOT_TOKEN'] ?? getenv('TELEGRAM_BOT_TOKEN') ?: '';
$chatId = $env['TELEGRAM_CHAT_ID'] ?? getenv('TELEGRAM_CHAT_ID') ?: '';
$botToken = trim($botToken, " \t\n\r\0\x0B\"'");
$chatId = trim($chatId, " \t\n\r\0\x0B\"'");

if ($botToken === '' || $chatId === '') {
    error_log('Telegram API error: Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured on the server.']);
    exit;
}

$dt = new DateTime('now', new DateTimeZone('Asia/Kolkata'));
$istTime = $dt->format('d M Y, h:i A') . ' IST';
$leadLabel = strtoupper($leadType);

$studentWaText = rawurlencode(
    "Hello {$fullName}, thank you for contacting Wisdom Group of Education (WGE), Jagatpura, Jaipur regarding " .
    ($courseInterest !== '' ? $courseInterest : 'regular college admission') .
    '. How can we help you today?'
);

$lines = [
    "<b>🎓 NEW WGE LEAD — " . esc_html($leadLabel) . "</b>",
    "",
    "<b>Student Name:</b> " . esc_html($fullName),
    "<b>Student Phone:</b> <code>+91 {$cleanStudentPhone}</code>",
    "<b>Course Interest:</b> " . esc_html($courseInterest !== '' ? $courseInterest : 'Not specified'),
    "<b>City / Area:</b> " . esc_html($cityArea !== '' ? $cityArea : 'Not specified'),
    "<b>Source Section:</b> " . esc_html($sourceSection),
    "<b>Time:</b> " . esc_html($istTime),
];

if ($noteMessage !== '') {
    $lines[] = "<b>Note / Marks:</b> " . esc_html($noteMessage);
}

$utmParts = [];
foreach (['utm_source' => 'source', 'utm_medium' => 'medium', 'utm_campaign' => 'campaign'] as $k => $label) {
    $v = trim((string) ($body[$k] ?? ''));
    if ($v !== '') {
        $utmParts[] = "{$label}={$v}";
    }
}
if ($utmParts !== []) {
    $lines[] = "<b>UTM:</b> " . esc_html(implode(' | ', $utmParts));
}

if ($leadType === 'referral') {
    $cleanReferrerPhone = normalize_indian_mobile($rawReferrerPhone) ?? '';
    $refWaText = rawurlencode("Hello {$referrerName}, thank you for referring {$fullName} to Wisdom Group of Education (WGE), Jagatpura, Jaipur.");
    $lines[] = "";
    $lines[] = "<b>🤝 Referrer Details</b>";
    $lines[] = "<b>Referrer Name:</b> " . esc_html($referrerName);
    $lines[] = "<b>Referrer Phone:</b> <code>+91 {$cleanReferrerPhone}</code>";
    $lines[] = "📲 <a href=\"https://wa.me/91{$cleanReferrerPhone}?text={$refWaText}\">Message Referrer on WhatsApp</a>";
}

$lines[] = "";
$lines[] = "👉 <a href=\"https://wa.me/91{$cleanStudentPhone}?text={$studentWaText}\">Chat with Student on WhatsApp</a>";

$payload = json_encode([
    'chat_id' => $chatId,
    'text' => implode("\n", $lines),
    'parse_mode' => 'HTML',
    'disable_web_page_preview' => true,
]);

$ch = curl_init("https://api.telegram.org/bot{$botToken}/sendMessage");
if ($ch === false) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Failed to initialize Telegram request.']);
    exit;
}

curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_POSTFIELDS => $payload,
    CURLOPT_TIMEOUT => 10,
    CURLOPT_IPRESOLVE => CURL_IPRESOLVE_V4,
]);

$response = curl_exec($ch);
$curlErr = curl_error($ch);
$httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($response === false || $httpCode < 200 || $httpCode >= 300) {
    error_log("Telegram API error ({$httpCode}): " . ($curlErr ?: (string) $response));
    http_response_code(502);
    echo json_encode([
        'ok' => false,
        'error' => $curlErr !== '' ? $curlErr : "Telegram API returned {$httpCode}",
    ]);
    exit;
}

echo json_encode(['ok' => true]);

<?php
// Contact form handler. Runs on GoDaddy Web Hosting (cPanel).

// PUT THE SHOP'S GMAIL ADDRESS HERE:
$to = '';

// Must be an address on the site's own domain, or mail is likely to be blocked.
$from = 'website@pupsncuts.com';

header('Content-Type: application/json');

function finish(int $code, bool $ok): void {
    http_response_code($code);
    echo json_encode(['ok' => $ok]);
    exit;
}

// One line only, so nobody can inject extra email headers.
function field(string $name, int $max = 200): string {
    $v = $_POST[$name] ?? '';
    if (!is_string($v)) return '';
    return substr(trim(preg_replace('/[\r\n\0]+/', ' ', $v)), 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') finish(405, false);
if (field('website') !== '') finish(200, true); // spam bots fill in the hidden box

$first = field('firstName');
$last  = field('lastName');
$email = filter_var(field('email'), FILTER_VALIDATE_EMAIL);
$raw   = $_POST['message'] ?? '';
$message = is_string($raw) ? substr(trim($raw), 0, 5000) : '';

if ($first === '' || $last === '' || !$email || $message === '') finish(422, false);
if ($to === '') finish(500, false);

$body = "New message from the website\n\n"
      . "Name: $first $last\n"
      . "Email: $email\n"
      . 'Phone: ' . field('phone') . "\n"
      . 'Pet: ' . field('petName') . "\n"
      . 'Service: ' . field('service') . "\n\n"
      . $message . "\n";

$sent = mail($to, 'Website message from the contact form', $body, [
    'From' => "Pups N Cuts Website <$from>",
    'Reply-To' => $email,
    'Content-Type' => 'text/plain; charset=UTF-8',
]);
finish($sent ? 200 : 500, $sent);

<?php
/**
 * Google recaptcha server side check
 */

$secretKey = 'YOUR_SECRET_KEY'; // Change this to your secret key

function reply($status, $msg)
{
    exit(json_encode(['status' => $status, 'msg' => $msg]));
}

$captcha = $_POST['g-recaptcha-response'] ?? '';

if (!is_string($captcha) || $captcha === '') {
    reply('error', 'Please check the captcha form.');
}

// Sent as a POST, so your secret key is in no address that a log could keep
$googleResponse = @file_get_contents('https://www.google.com/recaptcha/api/siteverify', false, stream_context_create(['http' => [
    'method'  => 'POST',
    'header'  => 'Content-Type: application/x-www-form-urlencoded',
    'content' => http_build_query(['secret' => $secretKey, 'response' => $captcha]),
    'timeout' => 10,
]]));

if ($googleResponse === false) {
    reply('error', "We couldn't check the captcha, please try again later.");
}

if ((json_decode($googleResponse, true)['success'] ?? false) !== true) {
    reply('spam', 'You look like a spam.');
}

// Google said yes: check and save your form fields here, in this same file. They are all in $_POST.
// Don't send them from the browser to another file after this one, somebody could call that file directly.

reply('success', "You're good to go.");

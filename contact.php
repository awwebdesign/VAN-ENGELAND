<?php
/**
 * Plantenkwekerij Van Engeland: contactformulier
 * -------------------------------------------------------------
 * Ontvangt de POST van het contactformulier en stuurt een mail.
 * - Met JavaScript: antwoordt met JSON, de site toont de melding onder het formulier.
 * - Zonder JavaScript: stuurt door naar de bedankpagina, of toont bij een fout een eenvoudige
 *   pagina met de melding en een link terug naar het formulier.
 *
 * INSTELLEN (2 regels hieronder):
 *   $NAAR : waar de aanvragen toekomen.
 *   $VAN  : een adres op het EIGEN domein van de site. Combell mag dan namens
 *           dat domein verzenden (SPF/DKIM), anders belandt de mail mogelijk in spam.
 *
 * Werkt mail() onbetrouwbaar? Stap dan over op SMTP (PHPMailer met de Combell-mailbox).
 */

/* ---------------- instellingen ---------------- */
$NAAR     = 'info@vanengelandbvba.be';
$VAN      = 'no-reply@vanengelandbv.be';
$VAN_NAAM = 'Website Van Engeland';
/* ---------------------------------------------- */

$TEKST = [
    'nl' => [
        'goed'     => 'Bedankt. Uw bericht is verstuurd, we nemen zo snel mogelijk contact met u op.',
        'velden'   => 'Vul uw naam, een geldig e-mailadres en uw bericht in, en vink de toestemming aan.',
        'versturen'=> 'Het versturen is niet gelukt. Bel ons op 015 76 03 28 of mail naar info@vanengelandbvba.be.',
        'bedankt'  => '/bedankt.html',
        'contact'  => '/contact.html',
        'terug'    => 'Terug naar het formulier',
        'lang'     => 'nl-BE',
    ],
    'fr' => [
        'goed'     => 'Merci. Votre message a été envoyé, nous vous recontactons dès que possible.',
        'velden'   => 'Indiquez votre nom, une adresse e-mail valable et votre message, et cochez la case d’accord.',
        'versturen'=> 'L’envoi n’a pas abouti. Appelez-nous au +32 15 76 03 28 ou écrivez à info@vanengelandbvba.be.',
        'bedankt'  => '/fr/merci.html',
        'contact'  => '/fr/contact.html',
        'terug'    => 'Retour au formulaire',
        'lang'     => 'fr-BE',
    ],
    'en' => [
        'goed'     => 'Thank you. Your message has been sent and we will get back to you as soon as possible.',
        'velden'   => 'Please enter your name, a valid e-mail address and your message, and tick the consent box.',
        'versturen'=> 'Your message could not be sent. Call us on +32 15 76 03 28 or e-mail info@vanengelandbvba.be.',
        'bedankt'  => '/en/thank-you.html',
        'contact'  => '/en/contact.html',
        'terug'    => 'Back to the form',
        'lang'     => 'en',
    ],
    'de' => [
        'goed'     => 'Vielen Dank. Ihre Nachricht wurde gesendet, wir melden uns so schnell wie möglich.',
        'velden'   => 'Bitte geben Sie Ihren Namen, eine gültige E-Mail-Adresse und Ihre Nachricht an und stimmen Sie der Verwendung Ihrer Daten zu.',
        'versturen'=> 'Die Nachricht konnte nicht gesendet werden. Rufen Sie uns an unter +32 15 76 03 28 oder schreiben Sie an info@vanengelandbvba.be.',
        'bedankt'  => '/de/danke.html',
        'contact'  => '/de/kontakt.html',
        'terug'    => 'Zurück zum Formular',
        'lang'     => 'de',
    ],
];

$taal = $_POST['taal'] ?? 'nl';
if (!is_string($taal) || !isset($TEKST[$taal])) { $taal = 'nl'; }
$T = $TEKST[$taal];

// Het script van de site vraagt JSON; een gewoon formulier (zonder JavaScript) niet.
$wilJson = strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function klaar($goed, $soort, $code = 200) {
    global $T, $wilJson;
    if ($wilJson) {
        http_response_code($code);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['success' => $goed, 'message' => $T[$soort]], JSON_UNESCAPED_UNICODE);
        exit;
    }
    if ($goed) {
        header('Location: ' . $T['bedankt'], true, 303);
        exit;
    }
    http_response_code($code);
    header('Content-Type: text/html; charset=utf-8');
    $melding = htmlspecialchars($T[$soort], ENT_QUOTES, 'UTF-8');
    $terug   = htmlspecialchars($T['terug'], ENT_QUOTES, 'UTF-8');
    echo '<!DOCTYPE html><html lang="' . $T['lang'] . '"><head><meta charset="utf-8">'
       . '<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">'
       . '<title>Plantenkwekerij Van Engeland</title><link rel="stylesheet" href="/style.css"></head><body>'
       . '<main class="intro" style="min-height:100vh"><p class="titel">' . $melding . '</p>'
       . '<p style="margin-top:2rem"><a class="link-pijl" href="' . $T['contact'] . '#aanvraag"><span>' . $terug . '</span></a></p>'
       . '</main></body></html>';
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    klaar(false, 'velden', 405);
}

// Honeypot: bots vullen het verborgen veld "website" in. Ze krijgen een schijnbaar geslaagd antwoord.
if (!empty($_POST['website'])) {
    klaar(true, 'goed');
}

// Alleen gewone tekstvelden aanvaarden (geen lijsten).
$veld = function ($naam) { $v = $_POST[$naam] ?? ''; return is_string($v) ? trim($v) : ''; };
$naam     = $veld('naam');
$bedrijf  = $veld('bedrijf');
$email    = $veld('email');
$telefoon = $veld('telefoon');
$bericht  = $veld('bericht');
$akkoord  = (($_POST['toestemming'] ?? '') === 'ja');

if ($naam === '' || $bericht === '' || !$akkoord || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    klaar(false, 'velden', 422);
}
if (strlen($naam) > 200 || strlen($bedrijf) > 200 || strlen($telefoon) > 60 || strlen($email) > 254 || strlen($bericht) > 6000) {
    klaar(false, 'velden', 422);
}

// Geen regeleinden in velden die in de kop of het onderwerp van de mail komen.
$schoon = function ($s) { return trim(str_replace(["\r", "\n", "\0"], ' ', $s)); };
$naam     = $schoon($naam);
$bedrijf  = $schoon($bedrijf);
$email    = $schoon($email);
$telefoon = $schoon($telefoon);

$onderwerp = 'Aanvraag via de website: ' . $naam . ($bedrijf !== '' ? ' (' . $bedrijf . ')' : '');
$inhoud =
    "Nieuwe aanvraag via vanengelandbv.be\n\n" .
    "Naam:      {$naam}\n" .
    "Bedrijf:   " . ($bedrijf !== '' ? $bedrijf : '-') . "\n" .
    "E-mail:    {$email}\n" .
    "Telefoon:  " . ($telefoon !== '' ? $telefoon : '-') . "\n" .
    "Taal:      {$taal}\n\n" .
    "Bericht:\n{$bericht}\n";

$kop  = "From: {$VAN_NAAM} <{$VAN}>\r\n";
$kop .= "Reply-To: {$email}\r\n";
$kop .= "Content-Type: text/plain; charset=UTF-8\r\n";
$kop .= "MIME-Version: 1.0\r\n";
$kop .= "X-Mailer: PHP/" . phpversion();

$onderwerpCode = '=?UTF-8?B?' . base64_encode($onderwerp) . '?=';

if (@mail($NAAR, $onderwerpCode, $inhoud, $kop)) {
    klaar(true, 'goed');
}

klaar(false, 'versturen', 500);

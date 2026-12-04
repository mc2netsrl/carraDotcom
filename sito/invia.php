<?php
/**
 * Studio Carra – invio del modulo contatti.
 * Riceve i dati in POST da index.html e li inoltra per email.
 * Da verificare con l'hosting: mittente autorizzato (SPF/DKIM) e funzione mail() attiva.
 */
declare(strict_types=1);

const DESTINATARIO = 'info@carradotcom.it';
const MITTENTE     = 'noreply@carradotcom.it';   // da confermare con l'hosting
const OGGETTO      = 'Nuovo messaggio dal sito Studio Carra';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function risposta(bool $ok, string $messaggio, int $codice = 200): void {
    http_response_code($codice);
    echo json_encode(['ok' => $ok, 'messaggio' => $messaggio], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    risposta(false, 'Metodo non consentito.', 405);
}

// Campo esca contro lo spam: se è compilato, fingiamo che l'invio sia andato bene.
if (!empty($_POST['sito'])) {
    risposta(true, 'Grazie, ti risponderemo al più presto.');
}

function pulisci(string $chiave, int $max): string {
    $v = trim((string)($_POST[$chiave] ?? ''));
    $v = str_replace(["\r", "\0"], '', $v);
    return mb_substr($v, 0, $max);
}

$nome      = pulisci('nome', 120);
$email     = pulisci('email', 160);
$telefono  = pulisci('telefono', 40);
$messaggio = pulisci('messaggio', 4000);
$privacy   = isset($_POST['privacy']);

if ($nome === '' || $messaggio === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || !$privacy) {
    risposta(false, 'Controlla i campi obbligatori e il consenso alla privacy.', 422);
}
// Nessun a capo nei campi che finiscono nelle intestazioni dell'email.
if (preg_match('/[\n]/', $nome . $email)) {
    risposta(false, 'Dati non validi.', 422);
}

$corpo  = "Nuovo messaggio dal modulo contatti del sito\n\n";
$corpo .= "Nome: {$nome}\nEmail: {$email}\nTelefono: " . ($telefono !== '' ? $telefono : '-') . "\n\n";
$corpo .= "Messaggio:\n{$messaggio}\n\n";
$corpo .= 'Consenso privacy: sì · ' . date('d/m/Y H:i') . ' · IP ' . ($_SERVER['REMOTE_ADDR'] ?? '-') . "\n";

$intestazioni = [
    'From: Sito Studio Carra <' . MITTENTE . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];

$inviato = @mail(DESTINATARIO, '=?UTF-8?B?' . base64_encode(OGGETTO) . '?=', $corpo, implode("\r\n", $intestazioni), '-f' . MITTENTE);

if ($inviato) {
    risposta(true, 'Grazie, ti risponderemo al più presto.');
}
risposta(false, 'Invio non riuscito. Puoi scriverci a info@carradotcom.it o chiamare lo 0376 326293.', 500);

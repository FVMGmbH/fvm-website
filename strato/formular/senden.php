<?php
// Nimmt Kontakt- und Schadenformular entgegen und schickt sie per E-Mail. Es wird nichts gespeichert.
declare(strict_types=1);
$konfig = require __DIR__ . '/config.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function ende(int $status, array $antwort): never {
    http_response_code($status);
    echo json_encode($antwort, JSON_UNESCAPED_UNICODE);
    exit;
}
function zeile(string $s): string {
    return trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $s) ?? '');
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') ende(405, ['ok' => false, 'fehler' => 'Nicht erlaubt.']);
if (($_POST['website'] ?? '') !== '') ende(200, ['ok' => true]); // Spam-Falle

$titel = ['1' => 'Kontaktanfrage', '2' => 'Schadenmeldung'][(string)($_POST['formular'] ?? '')] ?? null;
$angaben = json_decode((string)($_POST['angaben'] ?? ''), true);
if ($titel === null || !is_array($angaben) || !$angaben || count($angaben) > 150) {
    ende(400, ['ok' => false, 'fehler' => 'Die Angaben sind unvollständig oder die Dateien zu groß.']);
}

$text = $titel . " über die Website fvm-versicherung.de\n";
$name = [];
foreach ($angaben as $a) {
    if (!is_array($a)) continue;
    if (isset($a['section']) && is_string($a['section'])) {
        $text .= "\n== " . mb_substr(zeile($a['section']), 0, 200) . " ==\n";
    } elseif (isset($a['label'], $a['value']) && is_string($a['label']) && is_string($a['value'])) {
        $label = mb_substr(zeile($a['label']), 0, 200);
        $wert = mb_substr(str_replace("\r", '', $a['value']), 0, 10000);
        $text .= $label . ': ' . $wert . "\n";
        if (in_array($label, ['Vorname', 'Nachname'], true) && !isset($name[$label])) $name[$label] = mb_substr(zeile($wert), 0, 60);
    }
}

$erlaubt = ['png', 'jpg', 'jpeg', 'tif', 'tiff', 'bmp', 'zip', 'pdf', 'doc', 'docx'];
$anhaenge = [];
$summe = 0;
foreach ((array)($_FILES['dateien']['error'] ?? []) as $i => $fehler) {
    $datei = zeile(basename((string)$_FILES['dateien']['name'][$i]));
    $datei = str_replace(['"', '\\'], '_', $datei);
    $pfad = (string)$_FILES['dateien']['tmp_name'][$i];
    if ($fehler !== UPLOAD_ERR_OK || !is_uploaded_file($pfad)) ende(400, ['ok' => false, 'fehler' => "Die Datei $datei konnte nicht übertragen werden."]);
    if (!in_array(strtolower(pathinfo($datei, PATHINFO_EXTENSION)), $erlaubt, true)) ende(400, ['ok' => false, 'fehler' => "Der Dateityp von $datei ist nicht erlaubt."]);
    $summe += filesize($pfad);
    if ($summe > 15 * 1024 * 1024 || count($anhaenge) >= 40) ende(400, ['ok' => false, 'fehler' => 'Die Dateien sind zusammen zu groß (höchstens 15 MB).']);
    $anhaenge[] = [$datei, $pfad];
}

$antwortAn = trim((string)($_POST['antwort_an'] ?? ''));
$grenze = 'fvm' . bin2hex(random_bytes(16));
$kopf = ['From: FVM Website <' . $konfig['absender'] . '>', 'MIME-Version: 1.0', "Content-Type: multipart/mixed; boundary=\"$grenze\""];
if (filter_var($antwortAn, FILTER_VALIDATE_EMAIL)) $kopf[] = 'Reply-To: ' . $antwortAn;

$body = "--$grenze\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text));
foreach ($anhaenge as [$datei, $pfad]) {
    $body .= "--$grenze\r\nContent-Type: application/octet-stream\r\nContent-Transfer-Encoding: base64\r\n"
        . "Content-Disposition: attachment; filename*=UTF-8''" . rawurlencode($datei) . "\r\n\r\n"
        . chunk_split(base64_encode((string)file_get_contents($pfad)));
}
$body .= "--$grenze--\r\n";

$betreff = $titel . ($name ? ': ' . implode(' ', $name) : '');
$betreff = '=?UTF-8?B?' . base64_encode($betreff) . '?=';
if (!mail($konfig['empfaenger'], $betreff, $body, implode("\r\n", $kopf), '-f' . $konfig['absender'])) {
    error_log('Formularversand fehlgeschlagen');
    ende(500, ['ok' => false, 'fehler' => 'Das Formular konnte nicht gesendet werden.']);
}
ende(200, ['ok' => true]);

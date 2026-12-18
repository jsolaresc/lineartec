<?php
/**
 * Formulario de contacto — Lineartec
 * Hosting: Donweb (Linux, PHP). Envía por SMTP autenticado con una casilla del dominio
 * (recomendado en hosting compartido) y, si no está configurado, usa mail() de PHP.
 * La configuración va en contacto-config.php (copiar desde contacto-config.example.php).
 */
header('Content-Type: application/json; charset=utf-8');

$cfg = [
  'destino'    => 'info@lineartec.com.ar',
  'remitente'  => 'web@lineartec.com.ar',
  'nombre_rem' => 'Lineartec Web',
  'smtp_host'  => '',   // ej: mail.lineartec.com.ar (lo indica Donweb en los datos de la casilla)
  'smtp_port'  => 465,  // 465 = SSL/TLS
  'smtp_user'  => '',   // casilla completa, ej: web@lineartec.com.ar
  'smtp_pass'  => '',
];
if (is_file(__DIR__ . '/contacto-config.php')) $cfg = array_merge($cfg, require __DIR__ . '/contacto-config.php');

function out($ok, $code = 200, $err = null) { http_response_code($code); echo json_encode(['ok' => $ok, 'error' => $err]); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, 405);
if (!empty($_POST['website'])) out(true); // honeypot anti-spam

$line = fn($k) => trim(str_replace(["\r", "\n"], ' ', strip_tags($_POST[$k] ?? '')));
$nombre   = mb_substr($line('nombre'), 0, 120);
$email    = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
$telefono = mb_substr($line('telefono'), 0, 60);
$empresa  = mb_substr($line('empresa'), 0, 120);
$mensaje  = mb_substr(trim(strip_tags($_POST['mensaje'] ?? '')), 0, 5000);
if ($nombre === '' || !$email || $mensaje === '') out(false, 422, 'Faltan datos obligatorios');

$asunto = "Consulta web — $nombre";
$cuerpo = "Nombre: $nombre\nE-mail: $email\nTeléfono: " . ($telefono ?: '-') . "\nEmpresa: " . ($empresa ?: '-') . "\n\nMensaje:\n$mensaje\n";
$enc = fn($s) => '=?UTF-8?B?' . base64_encode($s) . '?=';

$headers = [
  'From: ' . $enc($cfg['nombre_rem']) . " <{$cfg['remitente']}>",
  'Reply-To: ' . $enc($nombre) . " <$email>",
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
];

function smtp_send($cfg, $to, $subject, $body, $headers) {
  $fp = @stream_socket_client('ssl://' . $cfg['smtp_host'] . ':' . $cfg['smtp_port'], $errno, $errstr, 20);
  if (!$fp) return false;
  $read = function () use ($fp) { $r = ''; while (($l = fgets($fp, 515)) !== false) { $r .= $l; if (isset($l[3]) && $l[3] === ' ') break; } return $r; };
  $cmd = function ($c, $expect) use ($fp, $read) { if ($c !== null) fwrite($fp, $c . "\r\n"); $r = $read(); return strpos($r, (string)$expect) === 0; };
  $ok = $cmd(null, 220)
    && $cmd('EHLO ' . ($_SERVER['SERVER_NAME'] ?? 'localhost'), 250)
    && $cmd('AUTH LOGIN', 334)
    && $cmd(base64_encode($cfg['smtp_user']), 334)
    && $cmd(base64_encode($cfg['smtp_pass']), 235)
    && $cmd("MAIL FROM:<{$cfg['remitente']}>", 250)
    && $cmd("RCPT TO:<$to>", 250)
    && $cmd('DATA', 354);
  if ($ok) {
    $msg = "To: <$to>\r\nSubject: $subject\r\nDate: " . date('r') . "\r\n" . implode("\r\n", $headers) . "\r\n\r\n"
         . preg_replace('/^\./m', '..', str_replace("\n", "\r\n", $body));
    $ok = $cmd($msg . "\r\n.", 250);
  }
  $cmd('QUIT', 221);
  fclose($fp);
  return $ok;
}

if ($cfg['smtp_host'] && $cfg['smtp_user'] && $cfg['smtp_pass']) {
  $ok = smtp_send($cfg, $cfg['destino'], $enc($asunto), $cuerpo, $headers);
} else {
  $ok = @mail($cfg['destino'], $enc($asunto), $cuerpo, implode("\r\n", $headers), '-f' . $cfg['remitente']);
}
$ok ? out(true) : out(false, 500, 'No se pudo enviar');

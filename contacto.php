<?php
/**
 * Formulario de contacto — Lineartec
 * Funciona en el hosting con PHP (cPanel). En GitHub Pages el sitio usa mailto como alternativa.
 */
header('Content-Type: application/json; charset=utf-8');

$DESTINO = 'info@lineartec.com.ar';
$REMITENTE = 'web@lineartec.com.ar'; // usar una casilla del mismo dominio para evitar spam

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['ok' => false]); exit; }
if (!empty($_POST['website'])) { echo json_encode(['ok' => true]); exit; } // honeypot

$clean = fn($k) => trim(str_replace(["\r", "\n"], ' ', strip_tags($_POST[$k] ?? '')));
$nombre = $clean('nombre');
$email = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
$telefono = $clean('telefono');
$empresa = $clean('empresa');
$mensaje = trim(strip_tags($_POST['mensaje'] ?? ''));

if ($nombre === '' || !$email || $mensaje === '') {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Faltan datos obligatorios']);
  exit;
}

$asunto = '=?UTF-8?B?' . base64_encode("Consulta web — $nombre") . '?=';
$cuerpo = "Nombre: $nombre\nE-mail: $email\nTeléfono: " . ($telefono ?: '-') . "\nEmpresa: " . ($empresa ?: '-') . "\n\nMensaje:\n$mensaje\n";
$headers = [
  "From: Lineartec Web <$REMITENTE>",
  "Reply-To: $nombre <$email>",
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
];

$ok = @mail($DESTINO, $asunto, $cuerpo, implode("\r\n", $headers));
if (!$ok) http_response_code(500);
echo json_encode(['ok' => $ok]);

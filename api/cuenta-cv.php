<?php
/** Download of a CV for the team: only through the long random link written in the private «Cuentas» sheet / team e-mail. */
declare(strict_types=1);
$k = (string)($_GET['k'] ?? '');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
if (!preg_match('/^[A-Za-z0-9_-]{40,60}$/', $k)) { http_response_code(404); exit; }
$dir = dirname(rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? __DIR__ . '/..'), '/')) . '/cuenta-data/cv';
$files = glob($dir . '/' . $k . '.*') ?: [];
if (!$files) { http_response_code(404); exit; }
$f = $files[0];
$ext = pathinfo($f, PATHINFO_EXTENSION);
$types = ['pdf' => 'application/pdf', 'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'doc' => 'application/msword'];
header('Content-Type: ' . ($types[$ext] ?? 'application/octet-stream'));
header('Content-Disposition: attachment; filename="CV-Inicia.' . $ext . '"');
header('Content-Length: ' . filesize($f));
readfile($f);

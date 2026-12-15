<?php
/**
 * Pull endpoint for the organisation's Google Apps Script («INICIA WEB»). Each queued item (e-mail, copy to the internal
 * sheet, CV) has a random 44-character id that is only ever sent by this server to Apps Script, so only Apps Script can fetch it.
 * GET ?id=…        → the item, once (claimed for 10 minutes)
 * GET ?id=…&done=1 → mark it done and erase its content
 */
declare(strict_types=1);
require __DIR__ . '/cuenta-lib.php';

$id = (string)($_GET['id'] ?? '');
if (!preg_match('/^[A-Za-z0-9_-]{40,60}$/', $id)) out(['ok' => false], 400);
$db = db();
$st = $db->prepare('SELECT * FROM outbox WHERE id = ?');
$st->execute([$id]);
$item = $st->fetch();
if (!$item || $item['done_at']) out(['ok' => false, 'error' => 'gone'], 404);

if (isset($_GET['error'])) {
  $db->prepare('UPDATE outbox SET claimed_at = NULL, last_error = ? WHERE id = ?')->execute([mb_substr((string)$_GET['error'], 0, 300), $id]);
  out(['ok' => true]);
}
if (($_GET['done'] ?? '') === '1') {
  $db->prepare('UPDATE outbox SET done_at = ?, payload = NULL WHERE id = ?')->execute([time(), $id]);
  if ($item['kind'] === 'cv') {
    $p = json_decode((string)$item['payload'], true) ?: [];
    if (isset($p['user_id'])) $db->prepare('UPDATE users SET cv_status = ? WHERE id = ?')->execute(['recibido', $p['user_id']]);
  }
  out(['ok' => true]);
}
if ($item['claimed_at'] && $item['claimed_at'] > time() - 600) out(['ok' => false, 'error' => 'busy'], 409);
$db->prepare('UPDATE outbox SET claimed_at = ? WHERE id = ?')->execute([time(), $id]);
out(['ok' => true, 'kind' => $item['kind'], 'payload' => json_decode((string)$item['payload'], true)]);

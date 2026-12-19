<?php
/**
 * Pull endpoint for the organisation's Google Apps Script («INICIA WEB»). Each queued item (e-mail, copy to the internal
 * sheet, CV) has a random 44-character id that is only ever sent by this server to Apps Script, so only Apps Script can fetch it.
 * GET ?id=…        → the item, once (claimed for 10 minutes)
 * GET ?id=…&done=1 → mark it done and erase its content
 * POST ?id=…&result=1 (JSON body) → answer to a «status» item (the person's requests, donations and hours as the sheet has them)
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
if (($_GET['result'] ?? '') === '1' && $item['kind'] === 'status') {
  $p = json_decode((string)$item['payload'], true) ?: [];
  $res = json_decode((string)file_get_contents('php://input', false, null, 0, 400000), true);
  if (!is_array($res) || !isset($p['user_id'])) out(['ok' => false, 'error' => 'result'], 400);
  $clean = ['requests' => array_slice(array_values(array_filter((array)($res['requests'] ?? []), 'is_array')), 0, 200), 'hours' => array_slice(array_values(array_filter((array)($res['hours'] ?? []), 'is_array')), 0, 500)];
  $db->prepare('UPDATE users SET status_json = ?, status_at = ? WHERE id = ?')->execute([json_encode($clean, JSON_UNESCAPED_UNICODE), time(), $p['user_id']]);
  // Hours: the sheet is the reference (the team validates there).
  foreach ($clean['hours'] as $h) if (isset($h['id'], $h['estado'])) $db->prepare('UPDATE hours SET status = ? WHERE id = ? AND user_id = ?')->execute([mb_substr(strtolower((string)$h['estado']), 0, 20), (int)$h['id'], $p['user_id']]);
  $db->prepare('UPDATE outbox SET done_at = ?, payload = NULL WHERE id = ?')->execute([time(), $id]);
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

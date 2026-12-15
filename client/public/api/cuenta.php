<?php
/**
 * Cuenta Inicia v1 — one account for the Inicia ecosystem (iniciafoundation.org first; Inicia World / Joven later).
 * Runs on the organisation's own hosting (Raiola). Data stay on that server in a SQLite file OUTSIDE the web root;
 * e-mails, the copy to the internal sheet and CVs go through the organisation's Google Apps Script, which PULLS each
 * item from cuenta-outbox.php using a one-time random id (no shared secret is ever stored in the public repo).
 * Sign-in: one-time link by e-mail (no passwords to leak). Adults (18+) only in v1.
 */
declare(strict_types=1);
require __DIR__ . '/cuenta-lib.php';

$action = $_GET['a'] ?? '';
try {
  if ($_SERVER['REQUEST_METHOD'] === 'POST') require_same_origin();
  switch ($action) {
    case 'health':  action_health(); break;
    case 'link':    action_link(); break;
    case 'verify':  action_verify(); break;
    case 'me':      out(['ok' => true, 'user' => public_user(current_user())]);
    case 'save':    action_save(); break;
    case 'consent': action_consent(); break;
    case 'cv':      action_cv(); break;
    case 'export':  action_export(); break;
    case 'delete':  action_delete(); break;
    case 'logout':  action_logout(); break;
    default:        out(['ok' => false, 'error' => 'unknown_action'], 404);
  }
} catch (Throwable $e) {
  error_log('cuenta: ' . $e->getMessage());
  out(['ok' => false, 'error' => 'server'], 500);
}

function action_link(): void {
  $in = body();
  $email = strtolower(trim((string)($in['email'] ?? '')));
  $lang = lang($in['lang'] ?? 'es');
  $next = preg_match('#^/[a-z0-9/_\-?=&.]{0,120}$#i', (string)($in['next'] ?? '')) ? (string)$in['next'] : '';
  if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 190) out(['ok' => false, 'error' => 'email'], 400);
  if (!rate_ok('link_ip_' . client_ip(), 10, 3600) || !rate_ok('link_em_' . $email, 3, 900)) out(['ok' => false, 'error' => 'rate'], 429);
  $token = rand_token();
  db()->prepare('INSERT INTO login_tokens (hash, email, next, expires_at, created_at, ip) VALUES (?,?,?,?,?,?)')
     ->execute([hash('sha256', $token), $email, $next, time() + 1800, time(), client_ip()]);
  $link = SITE . '/cuenta?t=' . $token;
  queue_mail($email, login_mail($lang, $link));
  out(['ok' => true]); // same answer whether or not the address already has an account
}

function action_verify(): void {
  $in = body();
  $token = (string)($in['token'] ?? '');
  if (!preg_match('/^[A-Za-z0-9_-]{40,60}$/', $token)) out(['ok' => false, 'error' => 'token'], 400);
  if (!rate_ok('verify_ip_' . client_ip(), 30, 3600)) out(['ok' => false, 'error' => 'rate'], 429);
  $db = db();
  $st = $db->prepare('SELECT * FROM login_tokens WHERE hash = ?');
  $st->execute([hash('sha256', $token)]);
  $row = $st->fetch();
  if (!$row || $row['used_at'] || $row['expires_at'] < time()) out(['ok' => false, 'error' => 'expired'], 400);
  $db->prepare('UPDATE login_tokens SET used_at = ? WHERE hash = ?')->execute([time(), $row['hash']]);
  $st = $db->prepare('SELECT * FROM users WHERE email = ?');
  $st->execute([$row['email']]);
  $user = $st->fetch();
  $new = false;
  if (!$user) {
    $db->prepare('INSERT INTO users (email, created_at, updated_at) VALUES (?,?,?)')->execute([$row['email'], time(), time()]);
    $id = (int)$db->lastInsertId();
    $new = true;
  } else {
    $id = (int)$user['id'];
    if ($user['deleted_at']) $db->prepare('UPDATE users SET deleted_at = NULL, updated_at = ? WHERE id = ?')->execute([time(), $id]); // signing in within 30 days cancels a deletion
  }
  start_session($id);
  audit($id, 'login', $new ? 'new' : '');
  out(['ok' => true, 'next' => $row['next'] ?: '', 'user' => public_user(load_user($id))]);
}

function action_save(): void {
  $u = current_user();
  $in = body();
  $first = !$u['adult_confirmed_at'];
  if ($first) {
    if (empty($in['adult'])) out(['ok' => false, 'error' => 'adult'], 400);
    if (empty($in['terms'])) out(['ok' => false, 'error' => 'terms'], 400);
  }
  $set = [];
  foreach (TEXT_FIELDS as $f => $max) if (array_key_exists($f, $in)) $set[$f] = mb_substr(trim(strip_tags((string)$in[$f])), 0, $max);
  foreach (LIST_FIELDS as $f => $allowed) if (array_key_exists($f, $in) && is_array($in[$f])) $set[$f] = implode(',', array_values(array_intersect($allowed, $in[$f])));
  if (isset($in['birth_year'])) { $y = (int)$in['birth_year']; $set['birth_year'] = ($y >= 1900 && $y <= (int)date('Y') - 18) ? $y : null; }
  if (isset($in['lang'])) $set['lang'] = lang($in['lang']);
  if (($set['display_name'] ?? $u['display_name']) === '') out(['ok' => false, 'error' => 'name'], 400);
  if ($first) { $set['adult_confirmed_at'] = time(); $set['member_no'] = next_member_no(); }
  $set['updated_at'] = time();
  $cols = implode(', ', array_map(fn($k) => "$k = ?", array_keys($set)));
  db()->prepare("UPDATE users SET $cols WHERE id = ?")->execute([...array_values($set), $u['id']]);
  if ($first) {
    record_consent((int)$u['id'], 'terms', true);
    record_consent((int)$u['id'], 'privacy', true);
    record_consent((int)$u['id'], 'adult_18', true);
  }
  foreach (['newsletter', 'photo_publish', 'share_with_partners', 'map_point'] as $c) if (array_key_exists('c_' . $c, $in)) record_consent((int)$u['id'], $c, (bool)$in['c_' . $c]);
  $user = load_user((int)$u['id']);
  audit((int)$u['id'], $first ? 'register' : 'update', '');
  queue_sync($user, $first ? 'alta' : 'actualizada');
  if ($first) queue_mail($user['email'], welcome_mail($user['lang'] ?: 'es', $user));
  out(['ok' => true, 'user' => public_user($user)]);
}

function action_consent(): void {
  $u = current_user();
  $in = body();
  $type = (string)($in['type'] ?? '');
  if (!in_array($type, ['newsletter', 'photo_publish', 'share_with_partners', 'map_point'], true)) out(['ok' => false, 'error' => 'type'], 400);
  record_consent((int)$u['id'], $type, !empty($in['granted']));
  queue_sync(load_user((int)$u['id']), 'consentimiento');
  out(['ok' => true, 'user' => public_user(load_user((int)$u['id']))]);
}

function action_cv(): void {
  $u = current_user();
  if (!rate_ok('cv_' . $u['id'], 10, 3600)) out(['ok' => false, 'error' => 'rate'], 429);
  $f = $_FILES['cv'] ?? null;
  if (!$f || $f['error'] !== UPLOAD_ERR_OK) out(['ok' => false, 'error' => 'upload'], 400);
  if ($f['size'] > 5 * 1024 * 1024) out(['ok' => false, 'error' => 'size'], 400);
  $head = file_get_contents($f['tmp_name'], false, null, 0, 8);
  $ext = str_starts_with($head, '%PDF') ? 'pdf' : (str_starts_with($head, "PK\x03\x04") ? 'docx' : (str_starts_with($head, "\xD0\xCF\x11\xE0") ? 'doc' : ''));
  if (!$ext) out(['ok' => false, 'error' => 'type'], 400);
  $name = 'CV — ' . ($u['display_name'] ?: $u['email']) . ' — ' . $u['email'] . ' — ' . date('Y-m-d') . '.' . $ext;
  // Kept on our own server, outside the web folder; the team opens it through a long random link that only appears in the private sheet and e-mail.
  $dir = data_dir() . '/cv';
  if (!is_dir($dir)) mkdir($dir, 0700, true);
  if ($u['cv_key']) foreach (glob($dir . '/' . $u['cv_key'] . '.*') ?: [] as $old) @unlink($old);
  $key = rand_token();
  if (!move_uploaded_file($f['tmp_name'], "$dir/$key.$ext")) out(['ok' => false, 'error' => 'upload'], 500);
  $url = SITE . '/api/cuenta-cv.php?k=' . $key;
  $mime = $ext === 'pdf' ? 'application/pdf' : ($ext === 'docx' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'application/msword');
  $id = queue_item('cv', ['user_id' => (int)$u['id'], 'email' => $u['email'], 'display_name' => $u['display_name'], 'roles' => $u['roles'], 'name' => $name, 'mime' => $mime, 'url' => $url,
    'data' => base64_encode((string)file_get_contents("$dir/$key.$ext"))]);
  db()->prepare('UPDATE users SET cv_key = ?, cv_url = ? WHERE id = ?')->execute([$key, $url, $u['id']]);
  db()->prepare('UPDATE users SET cv_name = ?, cv_status = ?, updated_at = ? WHERE id = ?')->execute([$name, 'enviando', time(), $u['id']]);
  audit((int)$u['id'], 'cv', $name);
  ping($id);
  out(['ok' => true, 'user' => public_user(load_user((int)$u['id']))]);
}

function action_export(): void {
  $u = current_user();
  $st = db()->prepare('SELECT type, granted, text_version, at FROM consents WHERE user_id = ? ORDER BY at');
  $st->execute([$u['id']]);
  audit((int)$u['id'], 'export', '');
  header('Content-Disposition: attachment; filename="mi-cuenta-inicia.json"');
  out(['cuenta' => public_user($u), 'consentimientos' => $st->fetchAll(), 'exportado' => date('c'),
       'nota' => 'Datos guardados por Inicia Foundation (info@iniciafoundation.org). El CV, si lo enviaste, se guarda en el archivo interno de la entidad.']);
}

function action_delete(): void {
  $u = current_user();
  db()->prepare('UPDATE users SET deleted_at = ?, updated_at = ? WHERE id = ?')->execute([time(), time(), $u['id']]);
  db()->prepare('DELETE FROM sessions WHERE user_id = ?')->execute([$u['id']]);
  audit((int)$u['id'], 'delete_request', '');
  queue_sync(load_user((int)$u['id']), 'baja solicitada (se borra en 30 días)');
  clear_cookie();
  out(['ok' => true]);
}

function action_logout(): void {
  $sid = $_COOKIE[COOKIE] ?? '';
  if ($sid) db()->prepare('DELETE FROM sessions WHERE hash = ?')->execute([hash('sha256', $sid)]);
  clear_cookie();
  out(['ok' => true]);
}

/** Public status for monitoring: no personal data (addresses in error texts are masked). */
function action_health(): void {
  $db = db();
  $pending = (int)$db->query('SELECT COUNT(*) FROM outbox WHERE done_at IS NULL')->fetchColumn();
  $errs = $db->query("SELECT kind, last_error, tries FROM outbox WHERE done_at IS NULL AND last_error IS NOT NULL ORDER BY created_at DESC LIMIT 3")->fetchAll();
  foreach ($errs as &$e) $e['last_error'] = preg_replace('/[^\s@]+@[^\s@]+/', '***', (string)$e['last_error']);
  out(['ok' => true, 'php' => PHP_VERSION, 'pending' => $pending, 'errors' => $errs,
    'finish_request' => function_exists('litespeed_finish_request') || function_exists('fastcgi_finish_request'), 'curl' => function_exists('curl_init')]);
}

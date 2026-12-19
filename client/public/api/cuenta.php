<?php
/**
 * Cuenta Inicia v1 — one account for the Inicia ecosystem (iniciafoundation.org first; Inicia World / Joven later).
 * Runs on the organisation's own hosting (Raiola). Data stay on that server in a SQLite file OUTSIDE the web root;
 * e-mails, the copy to the internal sheet and CVs go through the organisation's Google Apps Script, which PULLS each
 * item from cuenta-outbox.php using a one-time random id (no shared secret is ever stored in the public repo).
 * Sign-in: e-mail + password (password stored only as a bcrypt/argon hash and activated after confirming the e-mail), one-time link by e-mail, or Google.
 */
declare(strict_types=1);
require __DIR__ . '/cuenta-lib.php';

$action = $_GET['a'] ?? '';
try {
  if ($_SERVER['REQUEST_METHOD'] === 'POST') require_same_origin();
  switch ($action) {
    case 'health':  action_health(); break;
    case 'link':    action_link(); break;
    case 'login':   action_login(); break;
    case 'setpw':   action_setpw(); break;
    case 'verify':  action_verify(); break;
    case 'me':      out(['ok' => true, 'user' => public_user(current_user())]);
    case 'save':    action_save(); break;
    case 'consent': action_consent(); break;
    case 'cv':      action_cv(); break;
    case 'export':  action_export(); break;
    case 'delete':  action_delete(); break;
    case 'logout':  action_logout(); break;
    case 'config':  out(['ok' => true, 'google_client_id' => GOOGLE_CLIENT_ID]);
    case 'google':  action_google(); break;
    case 'dashboard': action_dashboard(); break;
    case 'hours_add': action_hours_add(); break;
    case 'hours_del': action_hours_del(); break;
    case 'certificate': action_certificate(); break;
    case 'receipt': action_receipt(); break;
    case 'sso':     action_sso(); break;
    case 'sso_exchange': action_sso_exchange(); break;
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
  $next = preg_match('#^/cuenta\?[A-Za-z0-9_\-=&.%]{0,400}$#', (string)($in['next'] ?? '')) ? (string)$in['next'] : '';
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
  if (!empty($row['pw'])) { // the address is confirmed → the password chosen in the form becomes active; other open sessions are closed
    $db->prepare('UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?')->execute([$row['pw'], time(), $id]);
    $db->prepare('DELETE FROM sessions WHERE user_id = ?')->execute([$id]);
  }
  start_session($id);
  audit($id, 'login', ($new ? 'new' : '') . (!empty($row['pw']) ? ' password_set' : ''));
  out(['ok' => true, 'next' => $row['next'] ?: '', 'user' => public_user(load_user($id))]);
}

/** E-mail + password. Same answer for «no such account» and «wrong password» (nobody can find out who is registered). */
function action_login(): void {
  $in = body();
  $email = strtolower(trim((string)($in['email'] ?? '')));
  $pw = (string)($in['password'] ?? '');
  if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $pw === '' || strlen($pw) > 200) out(['ok' => false, 'error' => 'credentials'], 400);
  if (!rate_ok('login_ip_' . client_ip(), 30, 3600) || !rate_ok('login_em_' . $email, 8, 900)) out(['ok' => false, 'error' => 'rate'], 429);
  $st = db()->prepare('SELECT * FROM users WHERE email = ?');
  $st->execute([$email]);
  $u = $st->fetch();
  if (!$u || !$u['password_hash'] || !password_verify($pw, $u['password_hash'])) { password_verify($pw, '$2y$10$8ANW9VM0IZ/vYpWH/vI9/eSV6Xpiq8q5lRn1VsILMT3jiKcbX8CK6'); out(['ok' => false, 'error' => 'credentials'], 400); }
  $id = (int)$u['id'];
  if (password_needs_rehash($u['password_hash'], PASSWORD_DEFAULT)) db()->prepare('UPDATE users SET password_hash = ? WHERE id = ?')->execute([password_hash($pw, PASSWORD_DEFAULT), $id]);
  if ($u['deleted_at']) db()->prepare('UPDATE users SET deleted_at = NULL, updated_at = ? WHERE id = ?')->execute([time(), $id]);
  start_session($id);
  audit($id, 'login', 'password');
  out(['ok' => true, 'user' => public_user(load_user($id))]);
}

/** Create an account with a password, or choose a new one («¿Has olvidado tu contraseña?»): we e-mail a confirmation link;
 *  the password is stored (hashed) with that link and only becomes active when the owner of the address presses it. */
function action_setpw(): void {
  $in = body();
  $email = strtolower(trim((string)($in['email'] ?? '')));
  $pw = (string)($in['password'] ?? '');
  $lang = lang($in['lang'] ?? 'es');
  $next = preg_match('#^/cuenta\?[A-Za-z0-9_\-=&.%]{0,400}$#', (string)($in['next'] ?? '')) ? (string)$in['next'] : '';
  if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 190) out(['ok' => false, 'error' => 'email'], 400);
  if (mb_strlen($pw) < 8 || strlen($pw) > 200) out(['ok' => false, 'error' => 'weak'], 400);
  if (!rate_ok('link_ip_' . client_ip(), 10, 3600) || !rate_ok('link_em_' . $email, 3, 900)) out(['ok' => false, 'error' => 'rate'], 429);
  $token = rand_token();
  db()->prepare('INSERT INTO login_tokens (hash, email, next, expires_at, created_at, ip, pw) VALUES (?,?,?,?,?,?,?)')
     ->execute([hash('sha256', $token), $email, $next, time() + 1800, time(), client_ip(), password_hash($pw, PASSWORD_DEFAULT)]);
  queue_mail($email, password_mail($lang, SITE . '/cuenta?t=' . $token));
  out(['ok' => true]); // same answer whether or not the address already has an account
}

function action_save(): void {
  $u = current_user();
  $in = body();
  $first = !$u['adult_confirmed_at'];
  // Age: 18+ or 14–17. In Spain people aged 14+ may consent to their own data (art. 7 LOPDGDD); under 14 needs the family → not offered here.
  $band = $u['adult_confirmed_at'] ? $u['age_band'] : (($in['age'] ?? (!empty($in['adult']) ? '18plus' : '')) ?: '');
  if ($first) {
    if (!in_array($band, ['18plus', '14_17'], true)) out(['ok' => false, 'error' => 'adult'], 400);
    if (empty($in['terms'])) out(['ok' => false, 'error' => 'terms'], 400);
  }
  $minor = $band === '14_17';
  $set = [];
  foreach (TEXT_FIELDS as $f => $max) if (array_key_exists($f, $in)) $set[$f] = mb_substr(trim(strip_tags((string)$in[$f])), 0, $max);
  foreach (LIST_FIELDS as $f => $allowed) if (array_key_exists($f, $in) && is_array($in[$f])) $set[$f] = implode(',', array_values(array_intersect($allowed, $in[$f])));
  if (isset($in['birth_year'])) {
    $y = (int)$in['birth_year']; $now = (int)date('Y');
    $set['birth_year'] = $minor ? (($y >= $now - 18 && $y <= $now - 14) ? $y : null) : (($y >= 1900 && $y <= $now - 18) ? $y : null);
  }
  if (isset($in['lang'])) $set['lang'] = lang($in['lang']);
  if (($set['display_name'] ?? $u['display_name']) === '') out(['ok' => false, 'error' => 'name'], 400);
  if ($first) {
    $set['adult_confirmed_at'] = time(); $set['member_no'] = next_member_no(); $set['age_band'] = $band;
    // «Invite a friend»: who brought this person (code from the link /cuenta?ref=CODE); never oneself.
    $ref = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', (string)($in['ref'] ?? '')));
    if ($ref !== '') { $st = db()->prepare('SELECT id FROM users WHERE ref_code = ? AND id <> ?'); $st->execute([$ref, $u['id']]); $by = $st->fetchColumn(); if ($by) $set['referred_by'] = (int)$by; }
  }
  $set['updated_at'] = time();
  $cols = implode(', ', array_map(fn($k) => "$k = ?", array_keys($set)));
  db()->prepare("UPDATE users SET $cols WHERE id = ?")->execute([...array_values($set), $u['id']]);
  if ($first) {
    record_consent((int)$u['id'], 'terms', true);
    record_consent((int)$u['id'], 'privacy', true);
    record_consent((int)$u['id'], $minor ? 'age_14_17' : 'adult_18', true);
  }
  // Minors: no photos, no sharing with partners, no map point (protection by default).
  foreach (['newsletter', 'photo_publish', 'share_with_partners', 'map_point', 'opportunity_alerts'] as $c) if (array_key_exists('c_' . $c, $in)) record_consent((int)$u['id'], $c, $minor && $c !== 'newsletter' ? false : (bool)$in['c_' . $c]);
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
  if (!in_array($type, ['newsletter', 'photo_publish', 'share_with_partners', 'map_point', 'opportunity_alerts'], true)) out(['ok' => false, 'error' => 'type'], 400);
  if ($u['age_band'] === '14_17' && $type !== 'newsletter' && !empty($in['granted'])) out(['ok' => false, 'error' => 'minor'], 400);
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
  $id = queue_item('cv', ['user_id' => (int)$u['id'], 'email' => $u['email'], 'display_name' => $u['display_name'], 'roles' => $u['roles'], 'name' => $name, 'mime' => $mime, 'url' => $url]);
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
  $h = db()->prepare('SELECT day, hours, activity, status FROM hours WHERE user_id = ? ORDER BY day');
  $h->execute([$u['id']]);
  out(['cuenta' => public_user($u), 'consentimientos' => $st->fetchAll(), 'horas_voluntariado' => $h->fetchAll(), 'solicitudes' => json_decode((string)($u['status_json'] ?? ''), true), 'exportado' => date('c'),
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

/* ---------- «Mi espacio»: requests, opportunities, volunteer hours, certificate, badges, donations ---------- */

/** Everything the personal area shows. The status of requests and donations lives in the organisation's sheet:
 *  when it is older than 5 minutes we ask Apps Script for a fresh copy (answer arrives in a few seconds). */
function action_dashboard(): void {
  $u = current_user();
  $refresh = false;
  if ((int)($u['status_at'] ?? 0) < time() - 300 && rate_ok('status_' . $u['id'], 6, 3600)) {
    ping(queue_item('status', ['user_id' => (int)$u['id'], 'email' => $u['email']]));
    $refresh = true;
  }
  $h = db()->prepare('SELECT id, day, hours, activity, status FROM hours WHERE user_id = ? ORDER BY day DESC, id DESC LIMIT 300');
  $h->execute([$u['id']]);
  $refs = db()->prepare('SELECT COUNT(*) FROM users WHERE referred_by = ? AND adult_confirmed_at IS NOT NULL AND deleted_at IS NULL');
  $refs->execute([$u['id']]);
  $status = json_decode((string)($u['status_json'] ?? ''), true) ?: ['requests' => [], 'hours' => []];
  out(['ok' => true, 'requests' => $status['requests'] ?? [], 'status_at' => $u['status_at'] ? date('c', (int)$u['status_at']) : null, 'refreshing' => $refresh,
    'hours' => $h->fetchAll(), 'referrals' => (int)$refs->fetchColumn(), 'ref_code' => ref_code($u)]);
}

function action_hours_add(): void {
  $u = current_user();
  if (!$u['adult_confirmed_at']) out(['ok' => false, 'error' => 'incomplete'], 400);
  if (!rate_ok('hours_' . $u['id'], 30, 86400)) out(['ok' => false, 'error' => 'rate'], 429);
  $in = body();
  $day = (string)($in['day'] ?? '');
  $hours = round((float)($in['hours'] ?? 0) * 2) / 2;
  $activity = mb_substr(trim(strip_tags((string)($in['activity'] ?? ''))), 0, 300);
  $d = DateTime::createFromFormat('Y-m-d', $day);
  if (!$d || $d->format('Y-m-d') !== $day || $day > date('Y-m-d') || $day < date('Y-m-d', strtotime('-1 year'))) out(['ok' => false, 'error' => 'day'], 400);
  if ($hours < 0.5 || $hours > 12 || mb_strlen($activity) < 3) out(['ok' => false, 'error' => 'hours'], 400);
  db()->prepare('INSERT INTO hours (user_id, day, hours, activity, status, created_at) VALUES (?,?,?,?,?,?)')->execute([$u['id'], $day, $hours, $activity, 'pendiente', time()]);
  $hid = (int)db()->lastInsertId();
  ping(queue_item('hours', ['id' => $hid, 'user_id' => (int)$u['id'], 'member_no' => $u['member_no'], 'name' => $u['display_name'], 'email' => $u['email'], 'day' => $day, 'hours' => $hours, 'activity' => $activity]));
  audit((int)$u['id'], 'hours', "$day $hours");
  action_dashboard();
}

function action_hours_del(): void {
  $u = current_user();
  $id = (int)(body()['id'] ?? 0);
  // Only entries the team has not validated yet can be removed by the person.
  db()->prepare("DELETE FROM hours WHERE id = ? AND user_id = ? AND status = 'pendiente'")->execute([$id, $u['id']]);
  ping(queue_item('hours', ['id' => $id, 'user_id' => (int)$u['id'], 'delete' => true]));
  action_dashboard();
}

/** Volunteer certificate (PDF): built by Apps Script only from the hours the team has VALIDATED in the sheet, e-mailed to the person. */
function action_certificate(): void {
  $u = current_user();
  if (!rate_ok('cert_' . $u['id'], 3, 86400)) out(['ok' => false, 'error' => 'rate'], 429);
  $lang = lang(body()['lang'] ?? ($u['lang'] ?: 'es'));
  ping(queue_item('certificado', ['user_id' => (int)$u['id'], 'member_no' => $u['member_no'], 'name' => $u['display_name'], 'email' => $u['email'], 'lang' => $lang]));
  audit((int)$u['id'], 'certificate', '');
  out(['ok' => true]);
}

/** Donation receipt: request to the team (they check the payment and send it). Nothing is generated automatically. */
function action_receipt(): void {
  $u = current_user();
  if (!rate_ok('receipt_' . $u['id'], 5, 86400)) out(['ok' => false, 'error' => 'rate'], 429);
  $in = body();
  $ref = mb_substr(preg_replace('/[^A-Za-z0-9_\-]/', '', (string)($in['ref'] ?? '')), 0, 40);
  $note = mb_substr(trim(strip_tags((string)($in['note'] ?? ''))), 0, 500);
  ping(queue_item('receipt', ['user_id' => (int)$u['id'], 'name' => $u['display_name'], 'email' => $u['email'], 'ref' => $ref, 'note' => $note]));
  out(['ok' => true]);
}

/** «Entrar con Google»: the browser gets a Google ID token; we check it with Google and open (or create) the account of that verified e-mail. */
function action_google(): void {
  if (GOOGLE_CLIENT_ID === '') out(['ok' => false, 'error' => 'google_off'], 400);
  if (!rate_ok('google_ip_' . client_ip(), 30, 3600)) out(['ok' => false, 'error' => 'rate'], 429);
  $cred = (string)(body()['credential'] ?? '');
  if (strlen($cred) < 100 || strlen($cred) > 5000) out(['ok' => false, 'error' => 'token'], 400);
  $ch = curl_init('https://oauth2.googleapis.com/tokeninfo?id_token=' . rawurlencode($cred));
  curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10]);
  $info = json_decode((string)curl_exec($ch), true) ?: [];
  curl_close($ch);
  $ok = ($info['aud'] ?? '') === GOOGLE_CLIENT_ID && in_array($info['iss'] ?? '', ['accounts.google.com', 'https://accounts.google.com'], true)
    && ($info['email_verified'] ?? '') === 'true' && (int)($info['exp'] ?? 0) > time() && !empty($info['sub']) && filter_var($info['email'] ?? '', FILTER_VALIDATE_EMAIL);
  if (!$ok) out(['ok' => false, 'error' => 'token'], 400);
  $email = strtolower((string)$info['email']);
  $db = db();
  $st = $db->prepare('SELECT * FROM users WHERE google_sub = ? OR email = ? ORDER BY google_sub IS NULL LIMIT 1');
  $st->execute([$info['sub'], $email]);
  $user = $st->fetch();
  if (!$user) {
    $db->prepare('INSERT INTO users (email, display_name, google_sub, created_at, updated_at) VALUES (?,?,?,?,?)')
       ->execute([$email, mb_substr((string)($info['name'] ?? ''), 0, 80), $info['sub'], time(), time()]);
    $id = (int)$db->lastInsertId();
  } else {
    $id = (int)$user['id'];
    $db->prepare('UPDATE users SET google_sub = ?, deleted_at = NULL, updated_at = ? WHERE id = ?')->execute([$info['sub'], time(), $id]);
  }
  start_session($id);
  audit($id, 'login', 'google');
  out(['ok' => true, 'user' => public_user(load_user($id))]);
}

/** «Entrar con Inicia» for the organisation's own sites only. The site sends the person to /cuenta?sso=<site>&return=<url>;
 *  once signed in, we send them back with a one-time code (2 minutes) that the site exchanges server-to-server for basic data. */
function action_sso(): void {
  $u = current_user();
  if (!$u['adult_confirmed_at']) out(['ok' => false, 'error' => 'incomplete'], 400);
  $return = (string)(body()['return'] ?? '');
  $host = strtolower((string)parse_url($return, PHP_URL_HOST));
  if (parse_url($return, PHP_URL_SCHEME) !== 'https' || !in_array($host, SSO_SITES, true)) out(['ok' => false, 'error' => 'site'], 400);
  $code = rand_token();
  db()->prepare('INSERT INTO login_tokens (hash, email, next, expires_at, created_at, ip) VALUES (?,?,?,?,?,?)')
     ->execute([hash('sha256', 'sso:' . $code), $u['email'], $host, time() + 120, time(), client_ip()]);
  audit((int)$u['id'], 'sso', $host);
  out(['ok' => true, 'redirect' => $return . (str_contains($return, '?') ? '&' : '?') . 'inicia_code=' . $code]);
}
function action_sso_exchange(): void {
  // Our own sites may exchange the code straight from the browser (see /inicia-login.js).
  $origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
  if ($origin && in_array(strtolower((string)parse_url($origin, PHP_URL_HOST)), SSO_SITES, true)) { header('Access-Control-Allow-Origin: ' . $origin); header('Vary: Origin'); }
  $code = (string)($_GET['code'] ?? '');
  if (!preg_match('/^[A-Za-z0-9_-]{40,60}$/', $code)) out(['ok' => false], 400);
  $db = db();
  $st = $db->prepare('SELECT * FROM login_tokens WHERE hash = ?');
  $st->execute([hash('sha256', 'sso:' . $code)]);
  $t = $st->fetch();
  if (!$t || $t['used_at'] || $t['expires_at'] < time()) out(['ok' => false, 'error' => 'expired'], 400);
  $db->prepare('UPDATE login_tokens SET used_at = ? WHERE hash = ?')->execute([time(), $t['hash']]);
  $st = $db->prepare('SELECT * FROM users WHERE email = ? AND deleted_at IS NULL');
  $st->execute([$t['email']]);
  $u = $st->fetch();
  if (!$u) out(['ok' => false, 'error' => 'gone'], 404);
  // Only what a partner site of ours needs: no phone, CV, motivations or other profile data.
  $user = ['id' => 'inicia-' . $u['id'], 'email' => $u['email'], 'name' => $u['display_name'], 'member_no' => $u['member_no'],
    'age_band' => $u['age_band'], 'lang' => $u['lang'], 'map_point' => !empty(consents_of((int)$u['id'])['map_point'])];
  // «Espacio Inicia» (donations, points, time bank, draws) turns the volunteer hours the team has validated into points.
  if ($t['next'] === 'inicia-bank.onrender.com') {
    $h = $db->prepare("SELECT COALESCE(SUM(hours), 0) FROM hours WHERE user_id = ? AND status = 'validada'");
    $h->execute([$u['id']]);
    $user['hours_validated'] = (float)$h->fetchColumn();
  }
  out(['ok' => true, 'site' => $t['next'], 'user' => $user]);
}

<?php
/** Shared code for the Cuenta Inicia API. Not an endpoint (direct requests are refused by .htaccess). */
declare(strict_types=1);

const SITE = 'https://iniciafoundation.org';
const COOKIE = 'inicia_s';
const SESSION_DAYS = 90;
const TEXT_VERSION = '2026-12-15';
/** Profile fields: text (max length) and closed lists. */
const TEXT_FIELDS = ['display_name' => 80, 'phone' => 30, 'city' => 80, 'country' => 60, 'languages' => 200, 'skills' => 600,
  'interests' => 600, 'availability' => 300, 'experience' => 1500, 'motivation' => 1500, 'links' => 400, 'bio' => 1500, 'social_handle' => 80];
const LIST_FIELDS = ['roles' => ['voluntariado', 'socio', 'donante', 'organizacion', 'participante', 'profesional', 'prensa'],
  'areas' => ['inclusion', 'juventud', 'empleo', 'rural', 'digital', 'derechos', 'cooperacion', 'lab', 'comunicacion', 'traduccion', 'transporte', 'eventos', 'otro'],
  'networks' => ['telegram', 'whatsapp', 'instagram', 'facebook', 'linkedin', 'youtube', 'tiktok', 'x', 'threads', 'bluesky', 'newsletter']];

/** Public OAuth client id of the free Google Cloud project «INICIA Cuenta» (empty = Google button hidden). Not a secret. */
const GOOGLE_CLIENT_ID = '675704426061-od0guaoud4t4ovm8q76c753ktd22v9i6.apps.googleusercontent.com';
/** Own sites allowed to use «Entrar con Inicia». */
const SSO_SITES = ['iniciaworld.com', 'www.iniciaworld.com', 'iniciajoven.org', 'www.iniciajoven.org', 'inicia-bank.onrender.com',
  'market.iniciafoundation.org'];

const MAIL_ENDPOINT = 'https://script.google.com/macros/s/AKfycby8-zwlvbK6Zv56Bqh-oWsL9DFCNMc0xCVoHJBG8oTBzjs1Q5FBLBc0N5Bv5JjbLWls/exec';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function data_dir(): string {
  // Outside the published folder: /home/<user>/cuenta-data (never reachable from the web, never touched by the deploy).
  $dir = dirname(rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? __DIR__ . '/..'), '/')) . '/cuenta-data';
  if (!is_dir($dir)) { mkdir($dir, 0700, true); file_put_contents($dir . '/.htaccess', "Require all denied\n"); }
  return $dir;
}

function db(): PDO {
  static $pdo = null;
  if ($pdo) return $pdo;
  $pdo = new PDO('sqlite:' . data_dir() . '/cuenta.sqlite', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
  $pdo->exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');
  $pdo->exec("CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL, display_name TEXT DEFAULT '', lang TEXT DEFAULT 'es',
    phone TEXT DEFAULT '', city TEXT DEFAULT '', country TEXT DEFAULT '', birth_year INTEGER, languages TEXT DEFAULT '',
    roles TEXT DEFAULT '', areas TEXT DEFAULT '', skills TEXT DEFAULT '', interests TEXT DEFAULT '', availability TEXT DEFAULT '',
    experience TEXT DEFAULT '', motivation TEXT DEFAULT '', links TEXT DEFAULT '', bio TEXT DEFAULT '', networks TEXT DEFAULT '',
    social_handle TEXT DEFAULT '', cv_name TEXT DEFAULT '', cv_status TEXT DEFAULT '', cv_url TEXT DEFAULT '',
    age_band TEXT DEFAULT '18plus', visibility TEXT DEFAULT 'private', member_no INTEGER, adult_confirmed_at INTEGER,
    cv_key TEXT, google_sub TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, deleted_at INTEGER)");
  $pdo->exec('CREATE TABLE IF NOT EXISTS login_tokens (hash TEXT PRIMARY KEY, email TEXT NOT NULL, next TEXT, expires_at INTEGER NOT NULL, used_at INTEGER, created_at INTEGER NOT NULL, ip TEXT)');
  $pdo->exec('CREATE TABLE IF NOT EXISTS sessions (hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL, ua TEXT)');
  $pdo->exec('CREATE TABLE IF NOT EXISTS consents (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, type TEXT NOT NULL, granted INTEGER NOT NULL, text_version TEXT, at INTEGER NOT NULL, source TEXT)');
  $pdo->exec('CREATE TABLE IF NOT EXISTS outbox (id TEXT PRIMARY KEY, kind TEXT NOT NULL, payload TEXT, created_at INTEGER NOT NULL, claimed_at INTEGER, done_at INTEGER, tries INTEGER DEFAULT 0, last_error TEXT)');
  $pdo->exec('CREATE TABLE IF NOT EXISTS rate (k TEXT NOT NULL, at INTEGER NOT NULL)');
  $pdo->exec('CREATE TABLE IF NOT EXISTS audit_log (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, action TEXT, detail TEXT, at INTEGER, ip TEXT)');
  $cols = array_column($pdo->query('PRAGMA table_info(users)')->fetchAll(), 'name');
  $ocols = array_column($pdo->query('PRAGMA table_info(outbox)')->fetchAll(), 'name');
  if (!in_array('last_error', $ocols, true)) $pdo->exec('ALTER TABLE outbox ADD COLUMN last_error TEXT');
  if (!in_array('cv_key', $cols, true)) $pdo->exec('ALTER TABLE users ADD COLUMN cv_key TEXT'); // v1 databases created before the CV links
  if (!in_array('password_hash', $cols, true)) $pdo->exec('ALTER TABLE users ADD COLUMN password_hash TEXT'); // e-mail + password sign-in (v2)
  // v3 «Mi espacio»: requests/donations status (cached from the organisation's sheet), referral code, who invited whom.
  foreach (['status_json' => 'TEXT', 'status_at' => 'INTEGER', 'ref_code' => 'TEXT', 'referred_by' => 'INTEGER'] as $c => $type)
    if (!in_array($c, $cols, true)) $pdo->exec("ALTER TABLE users ADD COLUMN $c $type");
  $pdo->exec('CREATE TABLE IF NOT EXISTS hours (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, day TEXT NOT NULL, hours REAL NOT NULL, activity TEXT NOT NULL, status TEXT NOT NULL DEFAULT \'pendiente\', created_at INTEGER NOT NULL)');
  $tcols = array_column($pdo->query('PRAGMA table_info(login_tokens)')->fetchAll(), 'name');
  if (!in_array('pw', $tcols, true)) $pdo->exec('ALTER TABLE login_tokens ADD COLUMN pw TEXT'); // new password, applied only after the e-mail is confirmed
  housekeeping($pdo);
  return $pdo;
}

/** Retries on every request; cleaning on ~2 % of requests: expired tokens/sessions, sent payloads, accounts deleted > 30 days ago. Retries unsent items. */
function housekeeping(PDO $pdo): void {
  $now = time();
  // Retries run on every request (cheap): anything not delivered after a minute is offered to Apps Script again (max 5 tries).
  $retry = $pdo->prepare('SELECT id FROM outbox WHERE done_at IS NULL AND tries < 5 AND created_at < ? AND (claimed_at IS NULL OR claimed_at < ?) LIMIT 3');
  $retry->execute([$now - 60, $now - 600]);
  foreach ($retry->fetchAll() as $r) ping($r['id']);
  if (random_int(1, 50) !== 1) return;
  $pdo->prepare('DELETE FROM login_tokens WHERE expires_at < ?')->execute([$now - 86400]);
  $pdo->prepare('DELETE FROM sessions WHERE expires_at < ?')->execute([$now]);
  $pdo->prepare('DELETE FROM rate WHERE at < ?')->execute([$now - 86400]);
  $pdo->prepare('DELETE FROM outbox WHERE (done_at IS NOT NULL AND done_at < ?) OR created_at < ?')->execute([$now - 7 * 86400, $now - 14 * 86400]);
  $old = $pdo->prepare('SELECT id, email, cv_key FROM users WHERE deleted_at IS NOT NULL AND deleted_at < ?');
  $old->execute([$now - 30 * 86400]);
  foreach ($old->fetchAll() as $u) {
    if ($u['cv_key']) foreach (glob(data_dir() . '/cv/' . $u['cv_key'] . '.*') ?: [] as $f) @unlink($f);
    $pdo->prepare('DELETE FROM users WHERE id = ?')->execute([$u['id']]);
    queue_item('sync', ['estado' => 'borrada definitivamente', 'id' => (int)$u['id'], 'email' => $u['email'], 'purge' => true]);
  }
}

/** Send the answer, close the connection, THEN ping Apps Script — the person never waits for Google. */
function out(array $data, int $code = 200): never {
  http_response_code($code);
  echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  if (!empty($GLOBALS['INICIA_PINGS'])) {
    if (function_exists('litespeed_finish_request')) litespeed_finish_request();
    elseif (function_exists('fastcgi_finish_request')) fastcgi_finish_request();
    ignore_user_abort(true);
    foreach (array_unique($GLOBALS['INICIA_PINGS']) as $id) ping_now($id);
  }
  exit;
}
function body(): array { $raw = file_get_contents('php://input', false, null, 0, 200000); $d = json_decode((string)$raw, true); return is_array($d) ? $d : []; }
function rand_token(): string { return rtrim(strtr(base64_encode(random_bytes(33)), '+/', '-_'), '='); }
function client_ip(): string { return substr((string)($_SERVER['REMOTE_ADDR'] ?? ''), 0, 45); }
function lang($l): string { return in_array($l, ['es', 'en', 'ru', 'uk', 'ast'], true) ? ($l === 'ast' ? 'es' : $l) : 'es'; }

/** Requests that change data must come from our own pages (blocks cross-site forms). */
function require_same_origin(): void {
  $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
  if ($origin !== '' && $origin !== SITE) out(['ok' => false, 'error' => 'origin'], 403);
  if (($_SERVER['HTTP_X_INICIA'] ?? '') !== '1') out(['ok' => false, 'error' => 'header'], 403);
}

function rate_ok(string $key, int $max, int $window): bool {
  $db = db();
  $st = $db->prepare('SELECT COUNT(*) FROM rate WHERE k = ? AND at > ?');
  $st->execute([$key, time() - $window]);
  if ((int)$st->fetchColumn() >= $max) return false;
  $db->prepare('INSERT INTO rate (k, at) VALUES (?, ?)')->execute([$key, time()]);
  return true;
}

function start_session(int $userId): void {
  $sid = rand_token();
  db()->prepare('INSERT INTO sessions (hash, user_id, expires_at, created_at, ua) VALUES (?,?,?,?,?)')
     ->execute([hash('sha256', $sid), $userId, time() + SESSION_DAYS * 86400, time(), substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 200)]);
  setcookie(COOKIE, $sid, ['expires' => time() + SESSION_DAYS * 86400, 'path' => '/api/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
}
function clear_cookie(): void { setcookie(COOKIE, '', ['expires' => time() - 3600, 'path' => '/api/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']); }

function current_user(): array {
  $sid = $_COOKIE[COOKIE] ?? '';
  if (!$sid) out(['ok' => false, 'error' => 'auth'], 401);
  $st = db()->prepare('SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.hash = ? AND s.expires_at > ? AND u.deleted_at IS NULL');
  $st->execute([hash('sha256', $sid), time()]);
  $u = $st->fetch();
  if (!$u) { clear_cookie(); out(['ok' => false, 'error' => 'auth'], 401); }
  return $u;
}
function load_user(int $id): array { $st = db()->prepare('SELECT * FROM users WHERE id = ?'); $st->execute([$id]); return $st->fetch() ?: []; }

function consents_of(int $id): array {
  $st = db()->prepare('SELECT type, granted FROM consents WHERE user_id = ? ORDER BY at, id');
  $st->execute([$id]);
  $c = [];
  foreach ($st->fetchAll() as $r) $c[$r['type']] = (bool)$r['granted'];
  return $c;
}
function record_consent(int $id, string $type, bool $granted): void {
  $now = consents_of($id);
  if (array_key_exists($type, $now) && $now[$type] === $granted) return;
  if (!array_key_exists($type, $now) && !$granted) return;
  db()->prepare('INSERT INTO consents (user_id, type, granted, text_version, at, source) VALUES (?,?,?,?,?,?)')->execute([$id, $type, $granted ? 1 : 0, TEXT_VERSION, time(), 'web']);
}

function public_user(array $u): array {
  $split = fn($v) => $v === '' || $v === null ? [] : explode(',', (string)$v);
  return ['email' => $u['email'], 'display_name' => $u['display_name'], 'lang' => $u['lang'], 'phone' => $u['phone'], 'city' => $u['city'],
    'country' => $u['country'], 'birth_year' => $u['birth_year'], 'languages' => $u['languages'], 'roles' => $split($u['roles']), 'areas' => $split($u['areas']),
    'skills' => $u['skills'], 'interests' => $u['interests'], 'availability' => $u['availability'], 'experience' => $u['experience'],
    'motivation' => $u['motivation'], 'links' => $u['links'], 'bio' => $u['bio'], 'networks' => $split($u['networks']), 'social_handle' => $u['social_handle'],
    'cv_name' => $u['cv_name'], 'cv_status' => $u['cv_status'], 'member_no' => $u['member_no'], 'registered' => (bool)$u['adult_confirmed_at'], 'has_password' => !empty($u['password_hash']), 'age_band' => $u['age_band'],
    'created_at' => date('c', (int)$u['created_at']), 'consents' => consents_of((int)$u['id']), 'ref_code' => ref_code($u)];
}

/** Short personal code for the «invite a friend» link (/cuenta?modo=crear&ref=CODE). Created the first time it is needed. */
function ref_code(array $u): string {
  if (!empty($u['ref_code'])) return (string)$u['ref_code'];
  if (empty($u['id'])) return '';
  $code = strtoupper(substr(strtr(base64_encode(random_bytes(6)), '+/=', 'XYZ'), 0, 7));
  db()->prepare('UPDATE users SET ref_code = ? WHERE id = ? AND ref_code IS NULL')->execute([$code, $u['id']]);
  return (string)(db()->query('SELECT ref_code FROM users WHERE id = ' . (int)$u['id'])->fetchColumn() ?: $code);
}

function next_member_no(): int { return (int)db()->query('SELECT COALESCE(MAX(member_no), 0) + 1 FROM users')->fetchColumn(); }
function audit(?int $id, string $action, string $detail): void { db()->prepare('INSERT INTO audit_log (user_id, action, detail, at, ip) VALUES (?,?,?,?,?)')->execute([$id, $action, mb_substr($detail, 0, 300), time(), client_ip()]); }

/* ---------- Outbox: the organisation's Apps Script pulls each item once, by its random id ---------- */
function queue_item(string $kind, array $payload): string {
  $id = rand_token();
  db()->prepare('INSERT INTO outbox (id, kind, payload, created_at) VALUES (?,?,?,?)')->execute([$id, $kind, json_encode($payload, JSON_UNESCAPED_UNICODE), time()]);
  return $id;
}
function queue_mail(string $to, array $mail): void { ping(queue_item('mail', ['to' => $to, 'subject' => $mail[0], 'text' => $mail[1], 'html' => $mail[2]])); }
function queue_sync(array $u, string $estado): void {
  $c = consents_of((int)$u['id']);
  $row = public_user($u);
  unset($row['consents']);
  $row['id'] = (int)$u['id'];
  $row['estado'] = $estado;
  $row['newsletter'] = !empty($c['newsletter']);
  $row['fotos'] = !empty($c['photo_publish']);
  $row['compartir_socios'] = !empty($c['share_with_partners']);
  $row['avisos'] = !empty($c['opportunity_alerts']);
  ping(queue_item('sync', $row));
}
/** Ask Apps Script to pull an item now. Never blocks the user for long; a missed ping is retried by housekeeping(). */
function ping(string $id): void { $GLOBALS['INICIA_PINGS'][] = $id; }
function ping_now(string $id): void {
  db()->prepare('UPDATE outbox SET tries = tries + 1 WHERE id = ?')->execute([$id]);
  if (!function_exists('curl_init')) return;
  $ch = curl_init(MAIL_ENDPOINT . '?action=cuentaPull&id=' . rawurlencode($id));
  curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => true, CURLOPT_TIMEOUT => 12, CURLOPT_CONNECTTIMEOUT => 4]);
  curl_exec($ch);
  curl_close($ch);
}

/* ---------- E-mails (es / en / ru / uk) ---------- */
function mail_html(string $title, string $intro, string $button, string $link, string $foot): string {
  $e = fn($s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
  return '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#1b2430"><h2 style="color:#0B3A60">' . $e($title) . '</h2><p style="line-height:1.6">' . $e($intro) . '</p>'
    . ($link ? '<p style="margin:28px 0"><a href="' . $e($link) . '" style="background:#CFA449;color:#120D05;padding:14px 22px;border-radius:999px;text-decoration:none;font-weight:bold">' . $e($button) . '</a></p><p style="font-size:12px;color:#667">' . $e($link) . '</p>' : '')
    . '<p style="font-size:12px;color:#667;line-height:1.5">' . $e($foot) . '</p><p style="font-size:12px;color:#667">Inicia Foundation · Gijón (Asturias) · <a href="' . SITE . '">iniciafoundation.org</a></p></div>';
}
function login_mail(string $l, string $link): array {
  $t = [
    'es' => ['Tu enlace para entrar en tu cuenta Inicia', 'Pulsa el botón para entrar o crear tu cuenta en Inicia Foundation. El enlace sirve una sola vez y caduca en 30 minutos.', 'Entrar en mi cuenta', 'Si no lo has pedido tú, ignora este correo: sin pulsar el enlace no se crea ni se abre ninguna cuenta.'],
    'en' => ['Your link to sign in to your Inicia account', 'Press the button to sign in or create your Inicia Foundation account. The link works once and expires in 30 minutes.', 'Sign in to my account', 'If you did not ask for it, ignore this e-mail: without the link no account is created or opened.'],
    'ru' => ['Ваша ссылка для входа в аккаунт Inicia', 'Нажмите кнопку, чтобы войти или создать аккаунт Inicia Foundation. Ссылка одноразовая и действует 30 минут.', 'Войти в аккаунт', 'Если вы этого не запрашивали, просто проигнорируйте письмо: без ссылки аккаунт не создаётся и не открывается.'],
    'uk' => ['Ваше посилання для входу в акаунт Inicia', 'Натисніть кнопку, щоб увійти або створити акаунт Inicia Foundation. Посилання одноразове й діє 30 хвилин.', 'Увійти в акаунт', 'Якщо ви цього не запитували, просто проігноруйте лист: без посилання акаунт не створюється й не відкривається.'],
  ][$l] ?? null;
  if (!$t) return login_mail('es', $link);
  return [$t[0], $t[1] . "\n\n" . $link . "\n\n" . $t[3], mail_html($t[0], $t[1], $t[2], $link, $t[3])];
}
/** Confirmation of a new account with password, or of a new password: it only takes effect after pressing the link (the address is really yours). */
function password_mail(string $l, string $link): array {
  $t = [
    'es' => ['Confirma tu correo para tu cuenta Inicia', 'Pulsa el botón para confirmar tu correo y activar tu contraseña en tu cuenta de Inicia Foundation. El enlace sirve una sola vez y caduca en 30 minutos. Después podrás entrar siempre con tu correo y tu contraseña.', 'Confirmar y entrar', 'Si no lo has pedido tú, ignora este correo: sin pulsar el enlace no se crea la cuenta ni se cambia ninguna contraseña.'],
    'en' => ['Confirm your e-mail for your Inicia account', 'Press the button to confirm your e-mail and activate your password for your Inicia Foundation account. The link works once and expires in 30 minutes. After that you can always sign in with your e-mail and password.', 'Confirm and sign in', 'If you did not ask for it, ignore this e-mail: without pressing the link no account is created and no password is changed.'],
    'ru' => ['Подтвердите почту для аккаунта Inicia', 'Нажмите кнопку, чтобы подтвердить почту и включить пароль в аккаунте Inicia Foundation. Ссылка одноразовая и действует 30 минут. После этого вы всегда сможете входить по почте и паролю.', 'Подтвердить и войти', 'Если вы этого не запрашивали, просто проигнорируйте письмо: без нажатия на ссылку аккаунт не создаётся и пароль не меняется.'],
    'uk' => ['Підтвердьте пошту для акаунта Inicia', 'Натисніть кнопку, щоб підтвердити пошту й увімкнути пароль в акаунті Inicia Foundation. Посилання одноразове й діє 30 хвилин. Після цього ви завжди зможете входити за поштою та паролем.', 'Підтвердити й увійти', 'Якщо ви цього не запитували, просто проігноруйте лист: без натискання на посилання акаунт не створюється і пароль не змінюється.'],
  ][$l] ?? null;
  if (!$t) return password_mail('es', $link);
  return [$t[0], $t[1] . "\n\n" . $link . "\n\n" . $t[3], mail_html($t[0], $t[1], $t[2], $link, $t[3])];
}
function welcome_mail(string $l, array $u): array {
  $n = $u['display_name'];
  $t = [
    'es' => ['Te damos la bienvenida a la comunidad Inicia', "Hola, $n: tu cuenta Inicia ya está creada. Desde ella puedes completar tu perfil, enviar tu CV, elegir cómo quieres colaborar y gestionar tus datos y consentimientos cuando quieras.", 'Abrir mi cuenta', 'Puedes descargar o borrar tus datos desde tu cuenta en cualquier momento. Dudas sobre datos: info@iniciafoundation.org.'],
    'en' => ['Welcome to the Inicia community', "Hi $n, your Inicia account is ready. There you can complete your profile, send your CV, choose how you want to help and manage your data and consents at any time.", 'Open my account', 'You can download or delete your data from your account at any time. Data questions: info@iniciafoundation.org.'],
    'ru' => ['Добро пожаловать в сообщество Inicia', "Здравствуйте, $n! Ваш аккаунт Inicia создан. В нём можно дополнить профиль, отправить резюме, выбрать, как вы хотите помогать, и в любой момент управлять своими данными и согласиями.", 'Открыть аккаунт', 'Скачать или удалить свои данные можно в аккаунте в любой момент. Вопросы о данных: info@iniciafoundation.org.'],
    'uk' => ['Ласкаво просимо до спільноти Inicia', "Вітаємо, $n! Ваш акаунт Inicia створено. У ньому можна доповнити профіль, надіслати резюме, обрати, як ви хочете допомагати, і будь-коли керувати своїми даними та згодами.", 'Відкрити акаунт', 'Завантажити або видалити свої дані можна в акаунті будь-коли. Питання щодо даних: info@iniciafoundation.org.'],
  ][$l] ?? null;
  if (!$t) return welcome_mail('es', $u);
  $link = SITE . '/cuenta';
  $tg = ['es' => 'Comunidad Inicia en Telegram', 'en' => 'Inicia Community on Telegram', 'ru' => 'Сообщество Inicia в Telegram', 'uk' => 'Спільнота Inicia в Telegram'][$l] . ': https://t.me/+8r0zJ2WUicBiN2Q0';
  return [$t[0], $t[1] . "\n\n" . $link . "\n\n" . $tg . "\n\n" . $t[3], mail_html($t[0], $t[1], $t[2], $link, $tg . ' · ' . $t[3])];
}

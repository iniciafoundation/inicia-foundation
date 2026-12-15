/**
 * INICIA — Autodespliegue desde GitHub (proyecto aparte, propietario direccion@).
 * Cada 15 minutos compara apps-script/*.gs de la rama main del repositorio público (raw.githubusercontent, sin límite de API)
 * iniciafoundation/inicia-foundation. Si cambió:
 *   1) descarga los archivos y comprueba que compilan;
 *   2) verifica que el código en Google sigue siendo el último que llegó de GitHub
 *      (si alguien lo editó a mano, NO pisa nada y avisa);
 *   3) sube los archivos al proyecto «INICIA WEB» (los demás archivos del proyecto se conservan);
 *   4) crea una versión nueva y la pone en la implementación de la web (misma URL);
 *   5) comprueba que la web responde (?action=content). Si falla, vuelve a la versión anterior y avisa.
 * Todo queda en el registro (propiedad LOG) y se avisa por correo a direccion@.
 * Instalación: ejecutar setup() una vez y autorizar. Requiere «Google Apps Script API» activada en
 * https://script.google.com/home/usersettings (cuenta direccion@).
 */
const AD = {
  REPO: 'iniciafoundation/inicia-foundation',
  BRANCH: 'main',
  DIR: 'apps-script',
  FILES: ['Code', 'Social', 'Telegram'],
  TARGET_SCRIPT_ID: '1UfG5BamrvYprvrVS5pTd5GPH92AgwAIwwvc_bRVRLAs_scmQ7p3G9v_0',
  DEPLOYMENT_ID: 'AKfycby8-zwlvbK6Zv56Bqh-oWsL9DFCNMc0xCVoHJBG8oTBzjs1Q5FBLBc0N5Bv5JjbLWls',
  NOTIFY: 'direccion@iniciafoundation.org',
};

function setup() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'autodeploy').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('autodeploy').timeBased().everyMinutes(15).create();
  return autodeploy();
}

function api_(method, path, body) {
  const res = UrlFetchApp.fetch('https://script.googleapis.com/v1/' + path, {
    method: method, contentType: 'application/json', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    payload: body ? JSON.stringify(body) : undefined,
  });
  const code = res.getResponseCode();
  if (code >= 300) throw new Error('Apps Script API ' + method + ' ' + path + ' → ' + code + ': ' + res.getContentText().slice(0, 300));
  return JSON.parse(res.getContentText() || '{}');
}

function gh_(url) {
  const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true, headers: { 'User-Agent': 'inicia-autodeploy' } });
  if (res.getResponseCode() !== 200) throw new Error('GitHub ' + res.getResponseCode() + ' ' + url);
  return res.getContentText();
}

function log_(msg) {
  const p = PropertiesService.getScriptProperties();
  const line = Utilities.formatDate(new Date(), 'Europe/Madrid', 'yyyy-MM-dd HH:mm') + ' ' + msg;
  const old = (p.getProperty('LOG') || '').split('\n').slice(0, 60).join('\n');
  p.setProperty('LOG', line + '\n' + old);
  console.log(line);
}

function notify_(subject, body) {
  MailApp.sendEmail({ to: AD.NOTIFY, subject: '[Autodespliegue web] ' + subject, body: body, name: 'INICIA autodespliegue' });
}

const norm_ = s => String(s).replace(/\r\n/g, '\n').replace(/\n+$/, '');

const hash_ = s => Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, norm_(s), Utilities.Charset.UTF_8));

function autodeploy() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return 'ocupado';
  const props = PropertiesService.getScriptProperties();
  try {
    // 1) Download from raw.githubusercontent.com (no API rate limit) and compile-check.
    const incoming = {};
    AD.FILES.forEach(name => {
      const src = gh_('https://raw.githubusercontent.com/' + AD.REPO + '/' + AD.BRANCH + '/' + AD.DIR + '/' + name + '.gs?t=' + Date.now());
      try { new Function(src); } catch (e) { throw new Error(name + '.gs no compila: ' + e.message); }
      incoming[name] = src;
    });
    const deployed = JSON.parse(props.getProperty('DEPLOYED_HASHES') || '{}');
    const changedInGithub = AD.FILES.filter(n => deployed[n] !== hash_(incoming[n]));
    if (Object.keys(deployed).length && !changedInGithub.length) { props.deleteProperty('LAST_ERROR'); return 'sin cambios'; }

    // 2) Live code must still be what we deployed last time (nobody edited it by hand in Google).
    const content = api_('get', 'projects/' + AD.TARGET_SCRIPT_ID + '/content');
    const live = {};
    content.files.forEach(f => { live[f.name] = f.source; });
    if (Object.keys(deployed).length) {
      const drift = AD.FILES.filter(n => live[n] !== undefined && hash_(live[n]) !== deployed[n]);
      if (drift.length) {
        if (props.getProperty('LAST_ERROR') !== 'drift:' + drift.join(',')) {
          notify_('PARADO — código editado a mano', 'Los archivos ' + drift.join(', ') + ' del proyecto INICIA WEB no coinciden con lo último desplegado desde GitHub. No se ha cambiado nada. Copia esos cambios a GitHub (apps-script/) o descártalos; después se reanuda solo.');
          props.setProperty('LAST_ERROR', 'drift:' + drift.join(','));
        }
        log_('PARADO: editado a mano en Google: ' + drift.join(', '));
        return 'parado';
      }
    }
    // Never add a file that is missing in Google: a renamed copy (e.g. «Код» instead of «Code») would duplicate every function.
    const missing = AD.FILES.filter(n => live[n] === undefined);
    if (missing.length) {
      if (props.getProperty('LAST_ERROR') !== 'missing:' + missing.join(',')) {
        notify_('PARADO — faltan archivos', 'En el proyecto INICIA WEB no existen los archivos ' + missing.join(', ') + ' (¿renombrados?). No se ha cambiado nada. Deben llamarse igual que en GitHub: ' + AD.FILES.join(', ') + '.');
        props.setProperty('LAST_ERROR', 'missing:' + missing.join(','));
      }
      log_('PARADO: faltan ' + missing.join(', '));
      return 'parado';
    }
    const changed = AD.FILES.filter(n => norm_(live[n] || '') !== norm_(incoming[n]));
    if (!changed.length) {
      const h = {}; AD.FILES.forEach(n => { h[n] = hash_(incoming[n]); });
      props.setProperty('DEPLOYED_HASHES', JSON.stringify(h)); props.deleteProperty('LAST_ERROR');
      log_('Al día con GitHub'); return 'al día';
    }

    // 3) Upload (keep every other file of the project, e.g. appsscript.json).
    const files = content.files.map(f => AD.FILES.indexOf(f.name) !== -1 ? { name: f.name, type: f.type, source: incoming[f.name] } : f);
    api_('put', 'projects/' + AD.TARGET_SCRIPT_ID + '/content', { files: files });

    // 4) New version → web app deployment (same URL).
    const dep = api_('get', 'projects/' + AD.TARGET_SCRIPT_ID + '/deployments/' + AD.DEPLOYMENT_ID);
    const prevVersion = dep.deploymentConfig.versionNumber;
    const stamp = Utilities.formatDate(new Date(), 'Europe/Madrid', 'yyyy-MM-dd HH:mm');
    const ver = api_('post', 'projects/' + AD.TARGET_SCRIPT_ID + '/versions', { description: 'GitHub ' + stamp + ' (' + changed.join(', ') + ')' });
    const cfg = Object.assign({}, dep.deploymentConfig, { versionNumber: ver.versionNumber, description: 'GitHub ' + stamp });
    api_('put', 'projects/' + AD.TARGET_SCRIPT_ID + '/deployments/' + AD.DEPLOYMENT_ID, { deploymentConfig: cfg });

    // 5) Health check; roll back on failure.
    Utilities.sleep(3000);
    const res = UrlFetchApp.fetch('https://script.google.com/macros/s/' + AD.DEPLOYMENT_ID + '/exec?action=content', { muteHttpExceptions: true, followRedirects: true });
    let healthy = res.getResponseCode() === 200;
    try { healthy = healthy && Array.isArray(JSON.parse(res.getContentText()).news); } catch (e) { healthy = false; }
    if (!healthy) {
      api_('put', 'projects/' + AD.TARGET_SCRIPT_ID + '/deployments/' + AD.DEPLOYMENT_ID, { deploymentConfig: Object.assign({}, cfg, { versionNumber: prevVersion }) });
      log_('FALLO → vuelta a versión ' + prevVersion);
      notify_('FALLO — vuelta atrás', 'La web no respondió bien con la versión ' + ver.versionNumber + '. Se ha vuelto a la versión ' + prevVersion + '. Formularios sin interrupción. Revisar el código en GitHub.');
      return 'fallo';
    }
    const h = {}; AD.FILES.forEach(n => { h[n] = hash_(incoming[n]); });
    props.setProperty('DEPLOYED_HASHES', JSON.stringify(h)); props.deleteProperty('LAST_ERROR');
    log_('Desplegado (' + changed.join(', ') + ') → versión ' + ver.versionNumber);
    notify_('OK — versión ' + ver.versionNumber, 'Desplegado desde GitHub: ' + changed.join(', ') + '. La web responde correctamente.');
    return 'desplegado ' + ver.versionNumber;
  } catch (e) {
    log_('ERROR ' + e.message);
    // One e-mail per distinct error, not every 15 minutes.
    if (props.getProperty('LAST_ERROR') !== e.message) {
      notify_('ERROR', e.message + '\nNo se cambió la implementación salvo que el mensaje diga lo contrario. Solo se avisa una vez por error.');
      props.setProperty('LAST_ERROR', e.message);
    }
    return 'error';
  } finally {
    lock.releaseLock();
  }
}

/** Shows the last log lines (run from the editor). */
function verRegistro() { return PropertiesService.getScriptProperties().getProperty('LOG'); }

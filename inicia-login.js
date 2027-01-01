/*! «Entrar con Inicia» — one line for any site of the Inicia ecosystem (iniciaworld.com, iniciajoven.org):
 *    <script src="https://iniciafoundation.org/inicia-login.js" defer></script>
 *    <div data-inicia-login></div>   ← the button appears here (optional)
 *  When the person comes back signed in, the page receives the event «inicia:login» with { id, email, name, member_no, age_band, lang }
 *  and window.IniciaUser is set (kept in sessionStorage for the visit). IniciaLogin.logout() forgets it. */
(function () {
  var API = "https://iniciafoundation.org/api/cuenta.php";
  var KEY = "inicia_user";
  var texts = { es: "Entrar con Inicia", en: "Sign in with Inicia", ru: "Войти через Inicia", uk: "Увійти через Inicia" };
  var lang = (document.documentElement.lang || navigator.language || "es").slice(0, 2);
  function emit(user) { window.IniciaUser = user; try { document.dispatchEvent(new CustomEvent("inicia:login", { detail: user })); } catch (e) {} }
  function login() {
    var back = location.href.replace(/([?&])inicia_code=[^&#]*&?/, "$1").replace(/[?&]$/, "");
    location.href = "https://iniciafoundation.org/cuenta?sso=1&return=" + encodeURIComponent(back);
  }
  function logout() { try { sessionStorage.removeItem(KEY); } catch (e) {} window.IniciaUser = null; document.dispatchEvent(new CustomEvent("inicia:logout")); }
  window.IniciaLogin = { login: login, logout: logout };
  function button(el) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = texts[lang] || texts.es;
    b.style.cssText = "background:#D6B25E;color:#120D05;border:0;border-radius:999px;padding:12px 22px;font:700 15px/1 system-ui,sans-serif;cursor:pointer";
    b.onclick = login; el.innerHTML = ""; el.appendChild(b);
  }
  function init() {
    var params = new URLSearchParams(location.search);
    var code = params.get("inicia_code");
    if (code) {
      params.delete("inicia_code");
      history.replaceState(null, "", location.pathname + (params.toString() ? "?" + params : "") + location.hash);
      fetch(API + "?a=sso_exchange&code=" + encodeURIComponent(code)).then(function (r) { return r.json(); }).then(function (d) {
        if (d && d.ok && d.user) { try { sessionStorage.setItem(KEY, JSON.stringify(d.user)); } catch (e) {} emit(d.user); }
      });
    } else {
      try { var saved = sessionStorage.getItem(KEY); if (saved) emit(JSON.parse(saved)); } catch (e) {}
    }
    var slots = document.querySelectorAll("[data-inicia-login]");
    for (var i = 0; i < slots.length; i++) button(slots[i]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

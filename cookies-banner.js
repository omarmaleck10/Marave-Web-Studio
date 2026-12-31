/* ═══════════════════════════════════════════
   MARAVE WEB STUDIO — Aviso de cookies
   Barra inferior que no bloquea la página ni tapa el contenido principal.
   Lleva sus propios estilos, así funciona igual en todas las páginas.
═══════════════════════════════════════════ */
(function () {
  var KEY = 'marave_cookie_consent';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var CSS = '' +
    '#cookie-banner{position:fixed;left:1rem;right:1rem;bottom:1rem;z-index:9999;max-width:760px;margin:0 auto;' +
    'background:#111;border:1px solid rgba(111,180,172,.3);border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.55);' +
    'padding:1rem 1.2rem;font-family:Poppins,Arial,sans-serif;color:#c8c4be;transform:translateY(130%);transition:transform .35s ease;}' +
    '#cookie-banner.visible{transform:translateY(0);}' +
    '#cookie-banner p{margin:0;font-size:.8rem;line-height:1.6;}' +
    '#cookie-banner a{color:#6fb4ac;text-decoration:underline;text-underline-offset:2px;}' +
    '#cookie-banner .cb-row{display:flex;align-items:center;gap:1rem;}' +
    '#cookie-banner .cb-actions{display:flex;gap:.5rem;flex-shrink:0;}' +
    '#cookie-banner button{font:600 .68rem Poppins,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;border-radius:5px;padding:.6rem .9rem;cursor:pointer;border:1px solid rgba(255,255,255,.16);background:transparent;color:#f0ede8;}' +
    '#cookie-banner button.cb-accept{background:#6fb4ac;border-color:#6fb4ac;color:#000;}' +
    '#cookie-banner button:focus-visible{outline:2px solid #6fb4ac;outline-offset:2px;}' +
    '#cookie-banner .cb-prefs{display:none;margin-top:.9rem;padding-top:.9rem;border-top:1px solid rgba(255,255,255,.08);}' +
    '#cookie-banner.show-prefs .cb-prefs{display:block;}' +
    '#cookie-banner label{display:flex;gap:.6rem;align-items:flex-start;font-size:.76rem;margin:.45rem 0;color:#c8c4be;}' +
    '#cookie-banner label input{margin-top:.2rem;accent-color:#6fb4ac;}' +
    '@media(max-width:900px){#cookie-banner{left:.6rem;right:.6rem;bottom:84px;padding:.85rem 1rem;}' +
    '#cookie-banner .cb-row{flex-direction:column;align-items:stretch;gap:.7rem;}' +
    '#cookie-banner .cb-actions{justify-content:stretch;}#cookie-banner .cb-actions button{flex:1;}}';

  function hide() {
    var b = document.getElementById('cookie-banner');
    if (!b) return;
    b.classList.remove('visible');
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 400);
  }

  window.cbAcceptAll = function () { set('all'); hide(); };
  window.cbRejectAll = function () { set('essential'); hide(); };
  window.cbShowPrefs = function () {
    var b = document.getElementById('cookie-banner');
    if (b) b.classList.toggle('show-prefs');
  };
  window.cbSavePrefs = function () {
    var a = document.getElementById('cb-analytics'), m = document.getElementById('cb-marketing');
    var va = a && a.checked, vm = m && m.checked;
    set(va && vm ? 'all' : (!va && !vm ? 'essential' : 'partial'));
    hide();
  };

  function build() {
    if (document.getElementById('cookie-banner')) return;
    var st = document.createElement('style');
    st.id = 'cookie-banner-css';
    st.textContent = CSS;
    document.head.appendChild(st);

    var b = document.createElement('div');
    b.id = 'cookie-banner';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Aviso de cookies');
    b.innerHTML =
      '<div class="cb-row">' +
        '<p>Usamos solo cookies técnicas propias para que la web funcione. No usamos cookies de publicidad. ' +
        '<a href="/cookies/">Política de cookies</a> · <a href="/privacidad/">Privacidad</a></p>' +
        '<div class="cb-actions">' +
          '<button type="button" onclick="cbShowPrefs()">Personalizar</button>' +
          '<button type="button" onclick="cbRejectAll()">Solo esenciales</button>' +
          '<button type="button" class="cb-accept" onclick="cbAcceptAll()">Aceptar</button>' +
        '</div>' +
      '</div>' +
      '<div class="cb-prefs">' +
        '<label><input type="checkbox" checked disabled> Cookies esenciales: necesarias para que la web funcione. Siempre activas.</label>' +
        '<label><input type="checkbox" id="cb-analytics"> Cookies analíticas: nos ayudan a entender cómo se usa la web.</label>' +
        '<label><input type="checkbox" id="cb-marketing"> Cookies de marketing: permiten mostrar publicidad relevante en otras plataformas.</label>' +
        '<div class="cb-actions" style="margin-top:.6rem"><button type="button" class="cb-accept" onclick="cbSavePrefs()">Guardar preferencias</button></div>' +
      '</div>';
    document.body.appendChild(b);
    setTimeout(function () { b.classList.add('visible'); }, 400);
  }

  function init() { if (!get()) build(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

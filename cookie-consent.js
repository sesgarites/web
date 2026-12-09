/*
 * cookie-consent.js — Ses Garites
 * Simple cookie banner, no dependencies or external accounts.
 * Google Analytics ONLY loads if the visitor clicks "Accept".
 *
 * Installation:
 *   1. Delete the current Google tag snippet (gtag.js) from ALL pages:
 *        <script async src="https://www.googletagmanager.com/gtag/js?id=G-2Y84TF9HT3"></script>
 *        <script> window.dataLayer ... gtag('config', 'G-2Y84TF9HT3'); </script>
 *   2. Upload this file to the site root.
 *   3. Add before </body> on all pages:
 *        <script src="/cookie-consent.js"></script>
 */
(function () {
  var KEY = 'sg_cookie_consent_v1';
  var GA_ID = 'G-2Y84TF9HT3';
  var es = /index-es|\/es(\/|$)/.test(location.pathname) ||
           (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;

  var t = es ? {
    msg: 'Usamos cookies propias y de terceros (Google Analytics) para analizar el uso de la web y mejorarla. Solo se activarán si las aceptas.',
    accept: 'Aceptar', reject: 'Rechazar', more: 'Política de cookies',
    policy: '/politica-de-cookies.html'
  } : {
    msg: 'We use our own and third-party cookies (Google Analytics) to analyse how the site is used and to improve it. They will only load if you accept them.',
    accept: 'Accept', reject: 'Reject', more: 'Cookie policy',
    policy: '/cookie-policy.html'
  };

  function loadAnalytics() {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = window.gtag || gtag;
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }

  function showBanner() {
    if (document.getElementById('sg-cookie-banner')) return;
    var d = document.createElement('div');
    d.id = 'sg-cookie-banner';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-live', 'polite');
    d.style.cssText =
      'position:fixed;left:0;right:0;bottom:0;z-index:99999;' +
      'background:#1c1a17;color:#f5f1e8;padding:16px 20px;' +
      'font-family:Georgia,serif;font-size:15px;line-height:1.5;' +
      'display:flex;flex-wrap:wrap;align-items:center;gap:12px;' +
      'box-shadow:0 -2px 12px rgba(0,0,0,.35);';

    var txt = document.createElement('span');
    txt.style.cssText = 'flex:1 1 320px;';
    txt.textContent = t.msg + ' ';

    var link = document.createElement('a');
    link.href = t.policy;
    link.textContent = t.more;
    link.style.cssText = 'color:#d9c58f;text-decoration:underline;';
    txt.appendChild(link);

    var btnBase = 'border:1px solid #d9c58f;padding:8px 22px;cursor:pointer;' +
      'font-family:inherit;font-size:14px;background:transparent;color:#f5f1e8;';

    var no = document.createElement('button');
    no.type = 'button';
    no.textContent = t.reject;
    no.style.cssText = btnBase;
    no.onclick = function () {
      try { localStorage.setItem(KEY, 'rejected'); } catch (e) {}
      d.remove();
    };

    var yes = document.createElement('button');
    yes.type = 'button';
    yes.textContent = t.accept;
    yes.style.cssText = btnBase + 'background:#d9c58f;color:#1c1a17;';
    yes.onclick = function () {
      try { localStorage.setItem(KEY, 'accepted'); } catch (e) {}
      loadAnalytics();
      d.remove();
    };

    d.appendChild(txt);
    d.appendChild(no);
    d.appendChild(yes);
    document.body.appendChild(d);
  }

  // Enlace "Configurar cookies" (poner en el pie: <a href="#" onclick="return openCookieSettings()">Cookies</a>)
  window.openCookieSettings = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    showBanner();
    return false;
  };

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'accepted') {
    loadAnalytics();
  } else if (saved !== 'rejected') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', showBanner);
    } else {
      showBanner();
    }
  }
})();

// Demo copy: there is no server behind it, so anything that would save only shows a note.
(function () {
  var realFetch = window.fetch;
  var note;
  function tell() {
    if (!note) {
      note = document.createElement('div');
      note.setAttribute('role', 'status');
      note.style.cssText =
        'position:fixed;inset:auto 1rem 6rem;z-index:99;margin:auto;width:fit-content;max-width:90vw;padding:.75rem 1.25rem;border-radius:1rem;background:#13232a;color:#fff;font-weight:700;box-shadow:0 8px 30px #0006;text-align:center';
      document.body.append(note);
    }
    note.textContent = { ar: 'نسخة للعرض: لا يُحفظ أي تغيير', fr: 'Version de démonstration : rien n’est enregistré' }[document.documentElement.lang] || 'Demo: nothing is saved';
    note.hidden = false;
    clearTimeout(note.timer);
    note.timer = setTimeout(function () { note.hidden = true; }, 3000);
  }
  window.fetch = function (input, init) {
    var url = String((input && input.url) || input);
    var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    if (method !== 'GET') {
      tell();
      return new Promise(function () {});
    }
    // Next asks for page data; a static host has none, so it falls back to a normal page load.
    if (url.indexOf('_rsc=') >= 0) return Promise.resolve(new Response('', { status: 404 }));
    return realFetch.apply(this, arguments);
  };
  // Ordinary page loads for every link: an action that never answers would hold up Next's own.
  addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download') || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (a.origin !== location.origin || (a.hash && a.pathname === location.pathname)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    location.href = a.href;
  }, true);
  navigator.sendBeacon = function () { return true; };
})();

/* Opens a folded sources list when a link or the address points inside it, and before printing. */
(function () {
  function openTo(hash) {
    if (!hash || hash.length < 2) return;
    var el;
    try { el = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { return; }
    if (!el) return;
    var changed = false;
    var inner = el.matches && el.matches('details.sources-fold') ? el : (el.querySelector && el.querySelector('details.sources-fold'));
    if (inner && !inner.open) { inner.open = true; changed = true; }
    var d = el.closest && el.closest('details');
    while (d) {
      if (!d.open) { d.open = true; changed = true; }
      d = d.parentElement && d.parentElement.closest('details');
    }
    if (changed) el.scrollIntoView();
  }
  openTo(location.hash);
  window.addEventListener('hashchange', function () { openTo(location.hash); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a) setTimeout(function () { openTo(a.getAttribute('href')); }, 0);
  });
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details.sources-fold').forEach(function (d) { d.open = true; });
  });
})();

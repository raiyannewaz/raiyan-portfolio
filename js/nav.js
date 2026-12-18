/* Mobile navigation drawer */
(function () {
  var btn = document.getElementById('mobile-menu-toggle');
  var nav = document.getElementById('mobile-nav-drawer');
  if (!btn || !nav) return;
  function setOpen(open) {
    btn.setAttribute('aria-expanded', String(open));
    nav.hidden = !open;
  }
  btn.addEventListener('click', function () {
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });
  nav.querySelectorAll('.mobile-nav-link').forEach(function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !nav.hidden) { setOpen(false); btn.focus(); }
  });
})();

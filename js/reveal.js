/* Fade sections in as they scroll into view (content stays visible without JS) */
(function () {
  var sections = document.querySelectorAll('.reveal-section');
  if (!sections.length || !('IntersectionObserver' in window) ||
      (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.remove('is-pending'); io.unobserve(en.target); }
    });
  }, { threshold: 0.05 });
  sections.forEach(function (s) {
    var r = s.getBoundingClientRect();
    if (r.top > window.innerHeight * 0.9) { s.classList.add('is-pending'); io.observe(s); }
  });
})();

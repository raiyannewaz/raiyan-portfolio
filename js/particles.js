/* Hero pixel particles */
(function () {
  var canvas = document.getElementById('hero-particles');
  if (!canvas || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var ctx = canvas.getContext('2d');
  var particles = [], raf = 0;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (var i = 0; i < 32; i++) {
    particles.push({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      size: Math.random() > 0.45 ? 4 : 6, vy: -0.45 - Math.random() * 0.45,
      color: Math.random() > 0.45 ? 'rgba(0, 229, 255, 0.42)' : 'rgba(57, 255, 136, 0.36)'
    });
  }
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(function (p) {
      p.y += p.vy;
      if (p.y < -4) { p.y = canvas.height + 4; p.x = Math.random() * canvas.width; }
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    });
    raf = requestAnimationFrame(tick);
  }
  tick();
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelAnimationFrame(raf); else tick();
  });
})();

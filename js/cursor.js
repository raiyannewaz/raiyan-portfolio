/* Retro pixel cursor.
   Fixes vs. the mock: the hand's fingertip (not its top-left corner) is the click point,
   movement is rAF-driven (no CSS transform lag), the cursor hides when the mouse leaves
   the window, and the native cursor is hidden everywhere so there is never a double cursor. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(pointer: fine)').matches;
  var el = document.getElementById('pixel-cursor');
  if (!el || !fine) return;
  document.body.classList.add('has-pixel-cursor');

  // Hotspots in px (24px icon from a 16px grid): arrow tip, hand fingertip.
  var ARROW = { x: 2, y: 2 }, HAND = { x: 10, y: 2 };
  var x = -100, y = -100, hot = ARROW, queued = false, lastTrail = 0;

  function paint() {
    queued = false;
    el.style.transform = 'translate3d(' + Math.round(x - hot.x) + 'px,' + Math.round(y - hot.y) + 'px,0)';
  }
  function setMode(target) {
    var term = target && target.closest && target.closest('.terminal-zone');
    var inter = target && target.closest && target.closest('a, button, input, textarea, select, label, [role="button"]');
    var pointer = Boolean(inter && !term);
    el.classList.toggle('is-terminal', Boolean(term));
    el.classList.toggle('is-interactive', pointer);
    hot = pointer ? HAND : ARROW;
  }

  document.addEventListener('mousemove', function (e) {
    x = e.clientX; y = e.clientY;
    el.classList.add('is-visible');
    setMode(e.target);
    if (!queued) { queued = true; requestAnimationFrame(paint); }

    if (reduce) return;
    var now = performance.now();
    if (now - lastTrail > 55) {
      lastTrail = now;
      var d = document.createElement('span');
      d.className = 'pixel-trail-dot';
      d.style.left = x + 'px'; d.style.top = y + 'px';
      if (el.classList.contains('is-terminal')) d.style.backgroundColor = '#39FF88';
      document.body.appendChild(d);
      requestAnimationFrame(function () { d.style.opacity = '0'; d.style.transform = 'scale(0.4)'; });
      setTimeout(function () { d.remove(); }, 300);
    }
  }, { passive: true });

  document.addEventListener('mouseleave', function () { el.classList.remove('is-visible'); });
  document.addEventListener('mouseenter', function () { el.classList.add('is-visible'); });
  window.addEventListener('blur', function () { el.classList.remove('is-visible'); });

  document.addEventListener('mousedown', function (e) {
    el.classList.add('is-down');
    if (reduce) return;
    [[-8, -8], [8, -8], [-8, 8], [8, 8]].forEach(function (o) {
      var s = document.createElement('span');
      s.className = 'pixel-click-spark';
      s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
      document.body.appendChild(s);
      requestAnimationFrame(function () { s.style.transform = 'translate3d(' + o[0] + 'px,' + o[1] + 'px,0)'; s.style.opacity = '0'; });
      setTimeout(function () { s.remove(); }, 340);
    });
  });
  document.addEventListener('mouseup', function () { el.classList.remove('is-down'); });
})();

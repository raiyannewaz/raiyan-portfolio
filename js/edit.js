/* Hidden editor mode. Type the secret command in the hero terminal -> PIN window -> edit mode.
   NOTE: this is a static site, so the check is client-side convenience protection only.
   Edits are saved in YOUR browser (draft). Use "Export" and commit content.json to publish for everyone. */
(function () {
  // SHA-256 (compact, sync) so the code / PIN are not stored as plain text
  function sha256(s) {
    var K = [], H = [], i, j, p = 2, w = [];
    function fr(x) { return ((x - Math.floor(x)) * 4294967296) | 0; }
    for (i = 0; K.length < 64; p++) { var pr = true; for (j = 2; j * j <= p; j++) if (p % j === 0) { pr = false; break; } if (pr) { if (H.length < 8) H.push(fr(Math.pow(p, .5))); K.push(fr(Math.pow(p, 1 / 3))); } }
    var b = unescape(encodeURIComponent(s)), l = b.length, m = [];
    for (i = 0; i < l; i++) m[i >> 2] |= b.charCodeAt(i) << (24 - (i % 4) * 8);
    m[l >> 2] |= 0x80 << (24 - (l % 4) * 8); m[(((l + 8) >> 6) + 1) * 16 - 1] = l * 8;
    var h = H.slice(0, 8);
    for (var o = 0; o < m.length; o += 16) {
      var a = h.slice(0);
      for (i = 0; i < 64; i++) {
        if (i < 16) w[i] = m[o + i] | 0; else {
          var x = w[i - 15], y = w[i - 2];
          w[i] = (w[i - 16] + (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3)) + w[i - 7] + (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10))) | 0;
        }
        var e = a[4], t1 = (a[7] + (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) + ((e & a[5]) ^ (~e & a[6])) + K[i] + w[i]) | 0;
        var q = a[0], t2 = ((((q >>> 2) | (q << 30)) ^ ((q >>> 13) | (q << 19)) ^ ((q >>> 22) | (q << 10))) + ((q & a[1]) ^ (q & a[2]) ^ (a[1] & a[2]))) | 0;
        a = [(t1 + t2) | 0, a[0], a[1], a[2], (a[3] + t1) | 0, a[4], a[5], a[6]];
      }
      for (i = 0; i < 8; i++) h[i] = (h[i] + a[i]) | 0;
    }
    return h.map(function (v) { return ('00000000' + (v >>> 0).toString(16)).slice(-8); }).join('');
  }
  var SALT = 'raiyan.dev::';
  var CODE_HASH = sha256(SALT + 'raiyan05858'), PIN_HASH = sha256(SALT + '58580');
  var LS = 'rp_draft', SS = 'rp_edit';
  var body = document.body;
  var data = { text: {}, links: {}, imgs: {}, projects: [], socials: [] };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeUrl(u) { u = String(u || '').trim(); if (!u) return ''; if (/^\s*(javascript|data|vbscript):/i.test(u)) return ''; return u; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function save() { try { localStorage.setItem(LS, JSON.stringify(data)); } catch (e) {} }
  function editing() { return body.classList.contains('ed-on'); }

  /* ---------- stable keys for static content ---------- */
  var textEls = [], linkEls = [], imgEls = [];
  function skip(n) { return n.closest('#ed-root,#terminal-output,form,script,style,.ed-dyn'); }
  function assignKeys() {
    document.querySelectorAll('header *, main *, footer *').forEach(function (n) {
      if (skip(n) || n.classList.contains('material-symbols-outlined')) return;
      if (n.tagName === 'A' && n.hasAttribute('href')) linkEls.push(n);
      if (n.tagName === 'IMG') imgEls.push(n);
      if (n.children.length) return;
      if (!n.textContent.trim()) return;
      textEls.push(n);
    });
  }
  function applyData() {
    textEls.forEach(function (n, i) { if (data.text['t' + i] != null) n.textContent = data.text['t' + i]; });
    linkEls.forEach(function (n, i) { var v = data.links['a' + i]; if (v) n.setAttribute('href', v); });
    imgEls.forEach(function (n, i) { var v = data.imgs['i' + i]; if (v) n.setAttribute('src', v); });
  }

  /* ---------- dynamic projects & socials ---------- */
  var CHIP = 'px-gutter-sm py-gutter-xs rounded-sm bg-surface-container-lowest border border-outline-variant font-mono text-mono-sm text-on-surface-variant';
  var LNK = 'relative z-20 font-mono text-mono-sm text-on-surface-variant hover:text-primary transition-colors duration-state-change';
  function projectCard(p, i) {
    var main = safeUrl(p.demo) || safeUrl(p.github) || '#';
    var tags = String(p.tags || '').split(',').map(function (t) { return t.trim(); }).filter(Boolean).map(function (t) { return '<span class="' + CHIP + '">' + esc(t) + '</span>'; }).join('');
    var img = safeUrl(p.image) ? '<div class="relative overflow-hidden bg-surface-container-lowest border-b border-outline-variant aspect-video"><img src="' + esc(safeUrl(p.image)) + '" alt="' + esc(p.name) + '" class="w-full h-full object-cover">' + (p.badge ? '<span class="absolute top-2 right-2 px-gutter-sm py-gutter-xs rounded-sm bg-primary-container text-on-primary-container border border-primary font-mono text-mono-sm">' + esc(p.badge) + '</span>' : '') + '</div>' : '';
    var a = el('article', 'ed-dyn group relative project-card-glow bg-surface-container border border-outline rounded-md overflow-hidden flex flex-col justify-between h-full transition-colors duration-state-change hover:border-primary');
    a.innerHTML = '<a href="' + esc(main) + '" target="_blank" rel="noopener noreferrer" class="absolute inset-0 z-10 rounded-md" aria-label="Open ' + esc(p.name) + '"></a><div>' + img +
      '<div class="p-gutter-lg flex flex-col gap-gutter-sm"><span class="font-mono text-mono-sm text-primary">PROJECT_' + String(i + 4).padStart(3, '0') + '</span><h3 class="font-headline text-headline-md text-on-surface">' + esc(p.name) + '</h3><p class="font-body text-body-md text-on-surface-variant">' + esc(p.desc) + '</p><div class="flex flex-wrap gap-gutter-xs pt-gutter-xs">' + tags + '</div></div></div>' +
      '<footer class="px-gutter-lg py-gutter-md border-t border-outline-variant bg-surface-container-high flex items-center gap-gutter-md">' +
      (safeUrl(p.github) ? '<a class="' + LNK + '" target="_blank" rel="noopener noreferrer" href="' + esc(safeUrl(p.github)) + '">GitHub</a>' : '') +
      (safeUrl(p.demo) ? '<a class="' + LNK + '" target="_blank" rel="noopener noreferrer" href="' + esc(safeUrl(p.demo)) + '">Live Demo</a>' : '') + '</footer>';
    return a;
  }
  function socialCard(s) {
    var a = el('a', 'ed-dyn bg-surface-container border border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-xs transition-colors duration-state-change hover:border-primary relative');
    a.href = safeUrl(s.url) || '#'; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.innerHTML = '<header class="flex items-center justify-between gap-gutter-sm"><h3 class="font-title text-title-md text-on-surface">' + esc(s.label) + '</h3><span class="material-symbols-outlined text-primary" aria-hidden="true">' + esc(s.icon || 'link') + '</span></header><p class="font-mono text-mono-sm text-on-surface-variant">' + esc(s.sub || String(s.url || '').replace(/^https?:\/\//, '')) + '</p>';
    return a;
  }
  function tools(kind, i) {
    var t = el('div', 'ed-ui ed-card-tools');
    t.innerHTML = '<button type="button" data-a="edit" title="Edit">✎</button><button type="button" data-a="del" title="Delete">✕</button>';
    t.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; e.preventDefault(); e.stopPropagation();
      if (b.dataset.a === 'del') { if (confirm('Delete this item?')) { data[kind].splice(i, 1); save(); renderDyn(); } }
      else (kind === 'projects' ? projectForm : socialForm)(i);
    });
    return t;
  }
  function renderDyn() {
    document.querySelectorAll('.ed-dyn').forEach(function (n) { n.remove(); });
    var pg = document.querySelector('#projects .grid'), sg = document.querySelector('#contact .grid');
    if (pg) data.projects.forEach(function (p, i) { var c = projectCard(p, i); if (editing()) c.appendChild(tools('projects', i)); pg.appendChild(c); });
    if (sg) data.socials.forEach(function (s, i) { var c = socialCard(s); if (editing()) c.appendChild(tools('socials', i)); sg.appendChild(c); });
  }

  /* ---------- modal helper ---------- */
  function modal(title, fields, onOk, okLabel) {
    var w = el('div', 'ed-ui ed-modal-bg'), m = el('form', 'ed-modal');
    m.innerHTML = '<div class="ed-bar"><span class="ed-dot r"></span><span class="ed-dot y"></span><span class="ed-dot g"></span><b>' + esc(title) + '</b></div>' +
      fields.map(function (f, i) { return '<label>' + esc(f.label) + (f.big ? '<textarea name="f' + i + '" rows="3">' + esc(f.value || '') + '</textarea>' : '<input name="f' + i + '" type="' + (f.type || 'text') + '" value="' + esc(f.value || '') + '" autocomplete="off">') + '</label>'; }).join('') +
      '<p class="ed-err" hidden></p><div class="ed-row"><button type="button" class="ed-x">Cancel</button><button type="submit" class="ed-ok">' + esc(okLabel || 'Save') + '</button></div>';
    w.appendChild(m); document.getElementById('ed-root').appendChild(w);
    var first = m.querySelector('input,textarea'); if (first) first.focus();
    function close() { w.remove(); }
    m.querySelector('.ed-x').onclick = close;
    w.addEventListener('mousedown', function (e) { if (e.target === w) close(); });
    m.addEventListener('submit', function (e) {
      e.preventDefault();
      var vals = fields.map(function (f, i) { return m.elements['f' + i].value; });
      var err = onOk(vals);
      if (err) { var p = m.querySelector('.ed-err'); p.textContent = err; p.hidden = false; } else close();
    });
    return m;
  }

  function projectForm(i) {
    var p = i == null ? {} : data.projects[i];
    modal(i == null ? '> add_project' : '> edit_project', [
      { label: 'Name', value: p.name }, { label: 'Description', value: p.desc, big: true }, { label: 'Tags (comma separated)', value: p.tags },
      { label: 'Badge (e.g. ACADEMIC)', value: p.badge }, { label: 'Image URL', value: p.image }, { label: 'GitHub URL', value: p.github }, { label: 'Live demo URL', value: p.demo }
    ], function (v) {
      if (!v[0].trim()) return 'Name is required.';
      var o = { name: v[0].trim(), desc: v[1].trim(), tags: v[2], badge: v[3].trim(), image: safeUrl(v[4]), github: safeUrl(v[5]), demo: safeUrl(v[6]) };
      if (i == null) data.projects.push(o); else data.projects[i] = o;
      save(); renderDyn();
    });
  }
  function socialForm(i) {
    var s = i == null ? {} : data.socials[i];
    modal(i == null ? '> add_link' : '> edit_link', [
      { label: 'Label (e.g. Twitter)', value: s.label }, { label: 'URL', value: s.url }, { label: 'Icon name (Material Symbols, e.g. link, mail, code)', value: s.icon || 'link' }, { label: 'Small text (optional)', value: s.sub }
    ], function (v) {
      if (!v[0].trim() || !safeUrl(v[1])) return 'Label and a valid URL are required.';
      var o = { label: v[0].trim(), url: safeUrl(v[1]), icon: v[2].trim() || 'link', sub: v[3].trim() };
      if (i == null) data.socials.push(o); else data.socials[i] = o;
      save(); renderDyn();
    });
  }

  /* ---------- edit mode on/off ---------- */
  var bar;
  function enter() {
    if (editing()) return;
    sessionStorage.setItem(SS, '1'); body.classList.add('ed-on');
    textEls.forEach(function (n) { n.contentEditable = 'true'; n.spellcheck = false; });
    bar = el('div', 'ed-ui ed-toolbar');
    bar.innerHTML = '<b>● EDIT MODE</b><span class="ed-hint">Click text to edit · Alt+click a link/image to change its URL</span>' +
      '<button data-a="proj">+ Project</button><button data-a="soc">+ Social link</button><button data-a="exp">Export</button><button data-a="rst">Reset draft</button><button data-a="out">Exit</button>';
    bar.addEventListener('click', function (e) {
      var a = e.target.dataset && e.target.dataset.a;
      if (a === 'proj') projectForm(); else if (a === 'soc') socialForm(); else if (a === 'exp') exportData();
      else if (a === 'rst') { if (confirm('Discard ALL local edits and reload?')) { localStorage.removeItem(LS); location.reload(); } }
      else if (a === 'out') exit();
    });
    document.getElementById('ed-root').appendChild(bar);
    renderDyn();
  }
  function exit() { sessionStorage.removeItem(SS); location.reload(); }
  function exportData() {
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'content.json'; a.click();
    alert('Saved content.json.\nTo publish for everyone: put it in the site root next to index.html and deploy.');
  }

  document.addEventListener('input', function (e) {
    var i = textEls.indexOf(e.target); if (i > -1 && editing()) { data.text['t' + i] = e.target.textContent; save(); }
  });
  document.addEventListener('click', function (e) {
    if (!editing() || e.target.closest('.ed-ui')) return;
    var a = e.target.closest('a[href]'), im = e.target.closest('img');
    if (e.altKey && (a || im)) {
      e.preventDefault(); e.stopPropagation();
      if (im && imgEls.indexOf(im) > -1) { var ix = imgEls.indexOf(im), v = prompt('Image URL:', im.getAttribute('src')); if (v != null && safeUrl(v)) { data.imgs['i' + ix] = safeUrl(v); im.src = safeUrl(v); save(); } return; }
      var k = linkEls.indexOf(a);
      if (k > -1) { var u = prompt('Link URL:', a.getAttribute('href')); if (u != null && safeUrl(u)) { data.links['a' + k] = safeUrl(u); a.setAttribute('href', safeUrl(u)); save(); } }
      return;
    }
    if (a) e.preventDefault(); // don't navigate away while editing
  }, true);

  /* ---------- PIN window ---------- */
  var fails = 0, lockUntil = 0;
  function pinWindow() {
    if (editing()) return;
    modal('raiyan.dev — restricted access', [{ label: 'Enter PIN', type: 'password' }], function (v) {
      if (Date.now() < lockUntil) return 'Too many attempts. Wait ' + Math.ceil((lockUntil - Date.now()) / 1000) + 's.';
      if (sha256(SALT + v[0].trim()) === PIN_HASH) { fails = 0; enter(); return; }
      if (++fails >= 3) { lockUntil = Date.now() + 30000; fails = 0; }
      return 'ACCESS DENIED';
    }, 'Unlock').classList.add('ed-pin');
  }
  window.RPEdit = { tryCode: function (s) { if (sha256(SALT + s.trim().toLowerCase()) === CODE_HASH) { pinWindow(); return true; } return false; } };

  /* ---------- boot ---------- */
  var root = el('div'); root.id = 'ed-root'; body.appendChild(root);
  assignKeys();
  function boot(base) {
    var draft = null; try { draft = JSON.parse(localStorage.getItem(LS)); } catch (e) {}
    var d = draft || base || {};
    data = { text: d.text || {}, links: d.links || {}, imgs: d.imgs || {}, projects: d.projects || [], socials: d.socials || [] };
    applyData(); renderDyn();
    if (sessionStorage.getItem(SS) === '1') enter();
  }
  fetch('content.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(boot);
})();

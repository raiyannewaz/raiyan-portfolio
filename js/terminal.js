/* Hero terminal CLI */
(function () {
  var form = document.getElementById('terminal-cli-form');
  var input = document.getElementById('terminal-cli-input');
  var out = document.getElementById('terminal-output');
  if (!form || !input || !out) return;
  var routes = { about: '#about', academics: '#academics', project: '#projects', projects: '#projects', research: '#research', contact: '#contact' };

  function line(cls, text) {
    var p = document.createElement('p');
    p.className = cls;
    p.textContent = text;
    out.appendChild(p);
    return p;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var raw = input.value.trim();
    if (!raw) return;
    if (window.RPEdit && window.RPEdit.tryCode(raw)) { input.value = ''; return; }
    var cmd = raw.toLowerCase().replace(/^cd\s+/, '').trim();

    if (cmd === 'clear') {
      out.innerHTML = '';
      out.classList.add('hidden');
      out.classList.remove('flex');
      input.value = '';
      return;
    }
    out.classList.remove('hidden');
    out.classList.add('flex');
    line('text-secondary', 'guest@raiyan.dev:~$ ' + raw);

    if (cmd === 'help') {
      line('pl-4 text-on-surface-variant', 'Commands: cd About | Academics | Project | Research | Contact | clear');
    } else if (routes[cmd]) {
      line('pl-4 text-primary', 'Navigating to ' + routes[cmd] + '...');
      var t = document.querySelector(routes[cmd]);
      if (t) t.scrollIntoView({ behavior: 'smooth' });
    } else {
      var p = line('pl-4 text-tertiary flex items-center gap-gutter-xs', '');
      var h = document.createElement('span');
      h.className = 'inline-flex items-center justify-center w-4 h-4 rounded-sm bg-tertiary-container border border-tertiary text-tertiary font-bold shrink-0';
      h.setAttribute('aria-hidden', 'true');
      h.textContent = '!';
      var m = document.createElement('span');
      m.textContent = 'Command not found: "' + raw + '". Try: help | About | Academics | Project | Research | Contact';
      p.appendChild(h); p.appendChild(m);
    }
    input.value = '';
    out.scrollTop = out.scrollHeight;
  });
})();

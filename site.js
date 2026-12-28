(function () {
  var root = document.documentElement;
  var all = function (s) { return document.querySelectorAll(s); };
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var store = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };

  // The address is stored as character codes, so the served HTML has nothing
  // for a regex harvester to lift.
  var addr = String.fromCharCode(115,104,97,115,104,97,110,107,98,104,97,116,111,116,105,97,64,
                                 103,109,97,105,108,46,99,111,109);
  all('.mailto').forEach(function (el) {
    el.href = 'mailto:' + addr;
    if (el.hasAttribute('data-show')) el.textContent = addr;
    el.classList.add('ready');
  });

  all('.theme').forEach(function (b) {
    b.addEventListener('click', function () {
      var dark = root.dataset.theme ? root.dataset.theme === 'dark'
                                    : matchMedia('(prefers-color-scheme: dark)').matches;
      root.dataset.theme = dark ? 'light' : 'dark';
      store('theme', root.dataset.theme);
    });
  });

  function copies(b, text) {
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(text).then(function () { b.textContent = 'Copied'; },
                                               function () { b.textContent = 'Copy failed'; });
      setTimeout(function () { b.textContent = 'Copy'; }, 1600);
    });
  }
  all('[data-copy]').forEach(function (b) { copies(b, b.dataset.copy); });
  all('.copy-mail').forEach(function (b) { b.setAttribute('aria-label', 'Copy email address'); copies(b, addr); });

  // The crash only happened while you were leaving. So:
  var title = document.title;
  document.addEventListener('visibilitychange', function () {
    document.title = document.hidden ? 'You left. Nothing crashed.' : title;
  });

  // Human / Agent switch
  var doc = document.querySelector('.agent pre');
  var loaded = false;
  function setMode(mode) {
    root.dataset.mode = mode;
    all('[data-view]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.view === mode));
    });
    if (mode !== 'agent' || !doc || loaded) return;
    loaded = true;
    fetch(doc.dataset.md).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (t) { doc.textContent = t; }).catch(function () {
      loaded = false;
      doc.textContent = 'The markdown file did not load. Open ' + doc.dataset.md + ' directly.';
    });
  }
  all('[data-view]').forEach(function (b) {
    b.addEventListener('click', function () {
      if ((root.dataset.mode || 'human') === b.dataset.view) return;
      var go = function () { setMode(b.dataset.view); scrollTo({ top: 0, behavior: 'instant' }); };
      if (still || !document.startViewTransition) return go();
      root.classList.add('swap');
      document.startViewTransition(go).finished.finally(function () { root.classList.remove('swap'); });
    });
  });
  // A link to a section has no target while the agent view hides the page.
  addEventListener('hashchange', function () {
    if (root.dataset.mode !== 'agent') return;
    setMode('human');
    var t = document.getElementById(location.hash.slice(1));
    if (t) t.scrollIntoView();
  });

  // Props tree. An update visits each prop and skips the dropped ones.
  var props = Array.from(all('.prop'));
  var msg = document.querySelector('.tree__msg');
  var ticks = [];
  function update() {
    ticks.forEach(clearTimeout);
    props.forEach(function (p) { p.classList.remove('hit', 'skip'); });
    if (still) return;
    ticks = props.map(function (p, i) {
      return setTimeout(function () {
        var c = p.getAttribute('aria-pressed') === 'true' ? 'skip' : 'hit';
        p.classList.add(c);
        setTimeout(function () { p.classList.remove(c); }, 220);
      }, 110 * i);
    });
  }
  props.forEach(function (p) {
    p.addEventListener('click', function () {
      p.setAttribute('aria-pressed', String(p.getAttribute('aria-pressed') !== 'true'));
      var gone = props.filter(function (q) { return q.getAttribute('aria-pressed') === 'true'; });
      msg.textContent = !gone.length ? 'All props are back.'
        : gone.length === props.length ? 'You dropped every prop. Still no crash.'
        : 'Skipped ' + gone.map(function (q) { return q.dataset.prop; }).join(', ') + '. No crash.';
      update();
    });
  });
  if (props.length) setTimeout(update, 700);

  // Console
  var irb = document.querySelector('.irb');
  if (irb) {
    var log = irb.querySelector('.irb__log');
    var input = irb.querySelector('input');
    var past = [], at = 0;
    var METHODS = {
      help: ['Methods: role, work, stack, fix, resume, contact, clear'],
      role: ['=> "Full-stack product engineer at BigBinary"'],
      work: ['=> ["Aligned Showings", "Lovewick", "Neeto"]', ['/work.html', 'work.html']],
      stack: ['=> ["Ruby on Rails", "React Native", "PostgreSQL", "PostGIS", "Sidekiq", "Redis", "OpenSearch"]'],
      fix: ['=> "node == null, so continue"', ['/posts/teardown-race.html', 'posts/teardown-race.html']],
      resume: [['/shashank-bhatotia-resume.pdf', 'shashank-bhatotia-resume.pdf']],
      contact: [['mailto:' + addr, addr]],
      'nil?': ['=> false'],
      exit: ['You can just close the tab. It is safe now.']
    };
    var print = function (x, cls) {
      var p = document.createElement('p');
      if (cls) p.className = cls;
      if (Array.isArray(x)) {
        var a = document.createElement('a');
        a.href = x[0]; a.textContent = x[1]; p.append(a);
      } else p.textContent = x;
      log.append(p);
    };
    var run = function (raw) {
      var line = raw.trim().slice(0, 200);
      if (!line) return;
      past.push(line); at = past.length;
      var name = line.replace(/^shashank&?\./, '').replace(/\(\)$/, '');
      if (name === 'clear') { log.textContent = ''; return; }
      print(line, 'irb__in');
      if (Object.hasOwn(METHODS, name)) METHODS[name].forEach(function (x) { print(x); });
      else print("NoMethodError: undefined method '" + name + "' for shashank. Try help.", 'err');
      log.scrollTop = log.scrollHeight;
    };
    irb.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault(); run(input.value); input.value = '';
    });
    irb.querySelectorAll('.irb__try button').forEach(function (b) {
      b.addEventListener('click', function () { run(b.textContent); });
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp' && at > 0) { e.preventDefault(); input.value = past[--at]; }
      else if (e.key === 'ArrowDown' && at < past.length) { e.preventDefault(); input.value = past[++at] || ''; }
      else if (e.key === 'Tab' && !e.shiftKey && input.value) {
        var hit = Object.keys(METHODS).find(function (m) { return m.startsWith(input.value) && m !== input.value; });
        if (hit) { e.preventDefault(); input.value = hit; }
      }
    });
  }

  // Replay of the teardown race
  var race = document.querySelector('.race');
  if (!race) return;
  var OUT = {
    before: 'IllegalArgumentException: Mapped property node does not exist. The app crashes.',
    after: 'node == null, so continue. The frame completes and the app stays open.'
  };
  var timers = [];
  function play(fix) {
    timers.forEach(clearTimeout);
    race.dataset.fix = fix;
    race.querySelector('.race__out').textContent = OUT[fix];
    race.querySelectorAll('[data-run]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.run === fix));
    });
    if (still) { race.dataset.step = 3; return; }
    race.dataset.step = 0;
    timers = [1, 2, 3].map(function (n) {
      return setTimeout(function () { race.dataset.step = n; }, 250 + (n - 1) * 1100);
    });
  }
  race.querySelectorAll('[data-run]').forEach(function (b) {
    b.addEventListener('click', function () { play(b.dataset.run); });
  });
  if (!still) new IntersectionObserver(function (es, io) {
    if (es[0].isIntersecting) { io.disconnect(); play('before'); }
  }, { threshold: 0.6 }).observe(race);
})();

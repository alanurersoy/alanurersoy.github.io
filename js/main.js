(function () {
  'use strict';

  /* ---------- Settings ---------- */

  var WINDOWS = [
    { title: 'root@alanur',   body: '$ sudo rm -rf /system' },
    { title: 'BREACH',        body: 'port 22 open — unauthorized access' },
    { title: 'transfer.log',  body: 'downloading portfolio.zip ████░░ 68%' },
    { title: 'trace',         body: '192.168.1.1 → 78.***.***.12' },
    { title: 'decrypt',       body: 'cv.pdf → key: ************' },
    { title: 'ACCESS',        body: 'GRANTED. welcome back, alanur.' },
    { title: 'alert',         body: 'terminal cannot be closed :)' }
  ];

  var LIFETIME = 3200;   // lifetime of each window in ms
  var FADE = 320;        // fade out duration of each window in ms

  /* ---------- Last login time ---------- */

  function setLastLogin() {
    var el = document.getElementById('last-login');
    if (!el) return;

    var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    var d = new Date();
    var pad = function (n) { return String(n).padStart(2, '0'); };

    var stamp = days[d.getDay()] + ' ' +
                months[d.getMonth()] + ' ' +
                String(d.getDate()).padStart(2, ' ') + ' ' +
                pad(d.getHours()) + ':' +
                pad(d.getMinutes()) + ':' +
                pad(d.getSeconds());

    el.textContent = 'Last login: ' + stamp + ' on ttys000';
  }

  /* ---------- Hack animation ---------- */

  function spawn(data, i) {
    var win = document.createElement('div');
    win.className = 'hack-window';

    var bar = document.createElement('div');
    bar.className = 'hack-window__bar';
    bar.textContent = data.title;

    var body = document.createElement('div');
    body.className = 'hack-window__body';
    body.textContent = data.body;

    win.appendChild(bar);
    win.appendChild(body);

    win.style.top = (8 + Math.random() * 66) + '%';
    win.style.left = (4 + Math.random() * 62) + '%';
    win.style.animationDelay = (i * 110) + 'ms';

    document.body.appendChild(win);
    return win;
  }

  function initHack() {
    var button = document.getElementById('hack-btn');
    if (!button) return;

    var running = false;

    button.addEventListener('click', function () {
      if (running) return;
      running = true;

      var spawned = WINDOWS.map(function (data, i) {
        return spawn(data, i);
      });

      setTimeout(function () {
        spawned.forEach(function (el) { el.classList.add('is-leaving'); });

        setTimeout(function () {
          spawned.forEach(function (el) { el.remove(); });
          running = false;
        }, FADE);
      }, LIFETIME);
    });
  }

  function initTimeline() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.tl-tab'));
    if (!tabs.length) return;

    function activate(tab) {
        tabs.forEach(function (t) {
        var selected = (t === tab);
        t.setAttribute('aria-selected', String(selected));
        t.tabIndex = selected ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
        });
        tab.focus();
    }

    tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () { activate(tab); });

        tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowUp'   || e.key === 'ArrowLeft')  next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (!next) return;
        e.preventDefault();
        activate(next);
        });
    });
  }

  function initGallery() {
    var track = document.getElementById('gallery-track');
    if (!track) return;

    var btns = Array.prototype.slice.call(document.querySelectorAll('.gallery__btn'));

    function step() {
        var card = track.querySelector('.pcard');
        return card ? card.getBoundingClientRect().width + 16 : 300;   // 16 = gap
    }

    function sync() {
        var max = track.scrollWidth - track.clientWidth;
        btns.forEach(function (b) {
        var dir = Number(b.dataset.dir);
        b.disabled = dir < 0 ? track.scrollLeft <= 1 : track.scrollLeft >= max - 1;
        });
    }

    btns.forEach(function (b) {
        b.addEventListener('click', function () {
        track.scrollBy({ left: step() * Number(b.dataset.dir), behavior: 'smooth' });
        });
    });

    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  }

  function initCopy() {
    var btn = document.querySelector('.contact__copy');
    if (!btn || !navigator.clipboard) return;

    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(btn.dataset.copy).then(function () {
        btn.textContent = 'copied';
        btn.classList.add('is-done');

        setTimeout(function () {
          btn.textContent = 'copy';
          btn.classList.remove('is-done');
        }, 1600);
      });
    });
  }


  /* ---------- Start ---------- */

  setLastLogin();
  initHack();
  initTimeline();
  initGallery();
})();
/* Duaneinsane site logic. Content is in content.js. No build step, no dependencies. */
(function () {
  'use strict';
  var D = window.DUANE;
  var $ = function (s) { return document.querySelector(s); };
  var stage = $('#stage'), ui = $('#ui'), foot = $('#foot'), sheet = $('#sheet');
  var frame = $('#frame'), fm = $('#frameMedia'), slash = $('#slash'), music = $('#music');
  var np = $('#np'), npTitle = $('#npTitle'), soundBtn = $('#soundBtn'), gate = $('#gate');
  var coarse = window.matchMedia('(hover: none)').matches;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ROUTES = { '/': 'home', '/live': 'live', '/mixes': 'mixes', '/dates': 'dates', '/worked-with': 'with', '/story': 'story', '/press-kit': 'kit', '/book': 'book' };
  var PATHS = {}; Object.keys(ROUTES).forEach(function (p) { PATHS[ROUTES[p]] = p; });
  var TITLES = { home: 'Duaneinsane | DJ, Music Producer, Sound Engineer, Music Curator', live: 'Live | Duaneinsane', mixes: 'Mixes & Edits | Duaneinsane', dates: 'Dates | Duaneinsane', with: 'Worked With | Duaneinsane', story: 'Story | Duaneinsane', kit: 'Press Kit 2026 | Duaneinsane', book: 'Book Duaneinsane' };

  var S = {
    entered: false, snd: true, view: ROUTES[location.pathname.replace(/\/+$/, '') || '/'] || 'home',
    photo: 'home', track: Math.floor(Math.random() * D.edits.length), active: -1, firstMenu: true,
    flow: null, b: {}, cm: 0, err: '', sending: false
  };
  try { if (localStorage.getItem('duane-sound') === 'off') S.snd = false; } catch (e) {}
  var items = [];

  /* ---------- layout ---------- */
  function isM() { return window.innerWidth <= 820 || (window.innerHeight > window.innerWidth && window.innerWidth <= 1024); }
  function fit() {
    var m = isM();
    document.body.classList.toggle('m', m);
    stage.style.transform = m ? '' : 'scale(' + Math.min(window.innerWidth / 1440, window.innerHeight / 810) + ')';
  }
  function photoSrc(k) { return '/media/photos/' + k + (isM() ? '-sm' : '') + '.jpg'; }
  function loadPhotos(all) {
    document.querySelectorAll('.ph').forEach(function (im) {
      var k = im.getAttribute('data-k');
      if ((all || k === 'home') && !im.getAttribute('src')) im.src = photoSrc(k);
    });
  }

  /* ---------- sound effects (generated, no files) ---------- */
  var ac = null, out = null;
  function audio() {
    try {
      if (!ac) {
        var AC = window.AudioContext || window.webkitAudioContext; ac = new AC();
        var c = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 6; c.attack.value = 0.002; c.release.value = 0.12;
        var mg = ac.createGain(); mg.gain.value = 1; c.connect(mg); mg.connect(ac.destination); out = c;
      }
      if (ac.state === 'suspended') ac.resume();
      return ac;
    } catch (e) { return null; }
  }
  function whoosh() {
    if (!S.snd || !S.entered) return; var a = audio(); if (!a) return;
    try {
      var t = a.currentTime, len = Math.floor(a.sampleRate * 0.5), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0), i;
      for (i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      var src = a.createBufferSource(); src.buffer = buf;
      var lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.7;
      lp.frequency.setValueAtTime(140, t); lp.frequency.exponentialRampToValueAtTime(1100, t + 0.18); lp.frequency.exponentialRampToValueAtTime(160, t + 0.48);
      var g = a.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.16); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.48);
      src.connect(lp); lp.connect(g); g.connect(out); src.start(t); src.stop(t + 0.5);
      var o = a.createOscillator(), og = a.createGain(), sh = a.createWaveShaper(), cv = new Float32Array(256);
      for (i = 0; i < 256; i++) { var x = i / 128 - 1; cv[i] = Math.tanh(2.2 * x); }
      sh.curve = cv; o.type = 'sine';
      o.frequency.setValueAtTime(110, t + 0.14); o.frequency.exponentialRampToValueAtTime(44, t + 0.3); o.frequency.exponentialRampToValueAtTime(36, t + 0.9);
      og.gain.setValueAtTime(0.0001, t + 0.14); og.gain.exponentialRampToValueAtTime(0.9, t + 0.16); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
      o.connect(sh); sh.connect(og); og.connect(out); o.start(t + 0.14); o.stop(t + 1);
    } catch (e) {}
  }
  function tick(soft) {
    if (!S.snd || !S.entered) return; var a = audio(); if (!a) return;
    try {
      var t = a.currentTime, o = a.createOscillator(), g = a.createGain(), v = soft ? 0.22 : 0.5; o.type = 'sine';
      o.frequency.setValueAtTime(soft ? 80 : 105, t); o.frequency.exponentialRampToValueAtTime(soft ? 45 : 52, t + 0.09);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.15);
    } catch (e) {}
  }

  /* ---------- music ---------- */
  var MUSIC_VOL = 0.55, DUCK_VOL = 0.1, ducked = false;
  function playTrack(k) {
    S.track = k; npTitle.textContent = S.snd ? D.edits[k].title : 'Music off';
    if (!S.snd || !S.entered) return;
    try {
      music.src = '/media/edits/' + D.edits[k].file + '.mp3'; music.volume = ducked ? DUCK_VOL : MUSIC_VOL;
      var p = music.play(); if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }
  function nextTrack() { var k = S.track; while (k === S.track && D.edits.length > 1) k = Math.floor(Math.random() * D.edits.length); playTrack(k); }
  function duck(on) { ducked = on; try { music.volume = on ? DUCK_VOL : MUSIC_VOL; } catch (e) {} }
  function setSound(on) {
    S.snd = on; try { localStorage.setItem('duane-sound', on ? 'on' : 'off'); } catch (e) {}
    soundBtn.textContent = on ? 'Sound on' : 'Sound off'; np.classList.toggle('off', !on);
    var v = fm.querySelector('video'); if (v) v.muted = !on;
    if (on) { audio(); playTrack(S.track); } else { try { music.pause(); } catch (e) {} npTitle.textContent = 'Music off'; }
  }
  music.addEventListener('ended', nextTrack);

  /* ---------- photo and frame layers ---------- */
  function restart(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function slashGo() { if (!reduce) restart(slash, 'go'); }
  // Each page's photo arrives its own way
  var ANIM = { home: 'wipe', live: 'wipe', mixes: 'wipe-r', dates: 'streak', with: 'split', story: 'expose' };
  function show(k) {
    if (k === S.photo) return;
    document.querySelectorAll('.ph').forEach(function (im) {
      var key = im.getAttribute('data-k');
      im.classList.remove('prev', 'on', 'wipe', 'wipe-r', 'streak', 'split', 'expose');
      if (key === S.photo) im.classList.add('prev');
      if (key === k) { if (!im.getAttribute('src')) im.src = photoSrc(k); im.classList.add('on'); restart(im, ANIM[k] || 'wipe'); }
    });
    S.photo = k; slashGo(); whoosh();
  }
  var frameKey = '';
  function frameShow(geo, key, node) {
    if (frameKey === key) return;
    frameKey = key; fm.innerHTML = ''; fm.appendChild(node);
    frame.className = 'frame on g-' + geo; restart(frame, 'wipe'); slashGo(); whoosh();
  }
  function frameHide() { if (!frameKey) return; frameKey = ''; frame.className = 'frame'; fm.innerHTML = ''; duck(false); }
  function img(src, alt) { var i = new Image(); i.src = src; i.alt = alt || ''; return i; }
  function reel(r) {
    var v = document.createElement('video');
    v.src = '/media/reels/' + r.file + '.mp4'; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.muted = !S.snd; v.volume = 0.9; v.autoplay = true;
    v.setAttribute('aria-label', r.title + ' live clip');
    v.addEventListener('loadeddata', function () { var p = v.play(); if (p && p.catch) p.catch(function () { v.muted = true; var q = v.play(); if (q && q.catch) q.catch(function () {}); }); });
    return v;
  }

  /* ---------- small DOM helpers ---------- */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function link(text, href, cls) { var a = el('a', cls || 'small', text); a.href = href; if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } return a; }
  function topBar(label, backTo) {
    var t = el('div', 'top'), b = el('button', 'chip', 'Back'); b.type = 'button';
    b.addEventListener('click', function () { tick(true); nav(backTo || 'home'); });
    t.appendChild(b); t.appendChild(el('span', 'small amber', label)); return t;
  }
  function cta(text, fn) { var b = el('button', 'cta', text); b.type = 'button'; b.addEventListener('click', function () { tick(false); fn(); }); return b; }

  function activate(i) {
    if (S.active === i) return;
    S.active = i;
    items.forEach(function (it, k) { it.node.classList.toggle('on', k === i); });
    if (i < 0) return;
    tick(false);
    if (items[i].onActive) items[i].onActive();
  }
  function addItem(list, def) {
    var b = el(def.href ? 'a' : 'button', 'item'); if (def.href) { b.href = def.href; } else b.type = 'button';
    b.appendChild(el('span', 'lbl', def.label));
    if (def.sub) b.appendChild(el('span', 'sub', def.sub));
    var idx = items.length; def.node = b; items.push(def);
    b.addEventListener('mouseenter', function () { if (!coarse) activate(idx); });
    b.addEventListener('focus', function () { activate(idx); });
    b.addEventListener('click', function (ev) {
      if (def.href) ev.preventDefault();
      if (coarse && S.active !== idx && def.onActive && def.onPick) { activate(idx); return; }
      activate(idx);
      if (def.onPick) { tick(false); def.onPick(); }
    });
    list.appendChild(b); return b;
  }
  function rowsList(col, groups) {
    var list = el('div', 'list');
    groups.forEach(function (g) {
      if (g.head) list.appendChild(el('div', 'head small amber', g.head));
      g.rows.forEach(function (r) { addItem(list, r); });
    });
    col.appendChild(list);
  }

  /* ---------- views ---------- */
  function render() {
    document.title = TITLES[S.view] || TITLES.home;
    items = []; S.active = -1; ui.innerHTML = ''; foot.innerHTML = ''; sheet.hidden = true; sheet.innerHTML = '';
    frameHide();
    var col = el('div', 'col'); ui.className = 'ui';
    var V = VIEWS[S.view] || VIEWS.home; V(col);
    ui.appendChild(col);
  }

  var VIEWS = {
    home: function (col) {
      ui.classList.add('s-home'); show('home');
      var list = el('nav', 'list'); list.setAttribute('aria-label', 'Main menu');
      var defs = [
        { label: 'Live', v: 'live', onActive: function () { frameHide(); show('live'); } },
        { label: 'Mixes & Edits', v: 'mixes', onActive: function () { frameHide(); show('mixes'); } },
        { label: 'Dates', v: 'dates', onActive: function () { frameHide(); show('dates'); } },
        { label: 'Worked With', v: 'with', onActive: function () { frameHide(); show('with'); } },
        { label: 'Story', v: 'story', onActive: function () { frameHide(); show('story'); } },
        { label: 'Book me', v: 'book', onActive: function () { frameShow('book', 'book', img('/media/photos/book.jpg', 'Duaneinsane, studio portrait')); } }
      ];
      defs.forEach(function (d, k) {
        d.href = PATHS[d.v]; d.onPick = function () { nav(d.v); };
        var n = addItem(list, d); n.style.animationDelay = (S.firstMenu ? 380 + k * 75 : k * 40) + 'ms';
      });
      if (S.firstMenu && S.entered) { for (var k = 0; k < 6; k++) setTimeout(function () { tick(true); }, 380 + k * 75); S.firstMenu = false; }
      list.addEventListener('mouseleave', function () { if (coarse) return; S.active = -1; items.forEach(function (it) { it.node.classList.remove('on'); }); frameHide(); show('home'); });
      col.appendChild(list);
    },

    live: function (col) {
      ui.classList.add('s-live'); show('live');
      col.appendChild(topBar('DJ / Live blends'));
      var list = el('nav', 'list'); list.setAttribute('aria-label', 'Live blends');
      D.reels.forEach(function (r) { addItem(list, { label: r.title, onActive: function () { duck(true); frameShow('reel', 'reel-' + r.file, reel(r)); } }); });
      col.appendChild(list);
      col.appendChild(cta('Want this at yours?', function () { nav('book'); }));
      var th = el('div', 'thumbs');
      ['live', 'home', 'mixes'].forEach(function (k) {
        var b = el('button', 'thumb'); b.type = 'button'; b.setAttribute('aria-label', 'Gig photo'); b.appendChild(img('/media/photos/' + k + '-sm.jpg', ''));
        b.addEventListener('click', function () { tick(false); S.active = -1; items.forEach(function (it) { it.node.classList.remove('on'); }); frameHide(); show(k); th.querySelectorAll('.thumb').forEach(function (t) { t.classList.toggle('on', t === b); }); });
        th.appendChild(b);
      });
      foot.appendChild(th);
      if (!coarse && S.entered) activate(0);
    },

    mixes: function (col) {
      ui.classList.add('s-mixes'); show('mixes');
      col.appendChild(topBar('Music Producer / Edits'));
      var list = el('nav', 'list'); list.setAttribute('aria-label', 'Edits');
      D.edits.forEach(function (e, k) {
        addItem(list, { label: e.title, onActive: function () { frameShow('cover', 'cover-' + e.file, img('/media/edits/' + e.file + '.jpg', e.title + ' cover art')); if (S.track !== k || music.paused) playTrack(k); } });
      });
      col.appendChild(list);
      col.appendChild(el('div', 'head small amber', 'Music Curator / Full sets on YouTube'));
      var sl = el('div', 'setlinks'); D.sets.forEach(function (s) { sl.appendChild(link(s.title + ' / ' + s.tags, s.url, 'set')); }); col.appendChild(sl);
      foot.appendChild(link('Full track on SoundCloud', D.soundcloud));
      foot.appendChild(link('Free download', D.soundcloud));
      foot.appendChild(link('Sound Engineer / Studio work on Spotify', D.spotify));
      if (!coarse && S.entered) activate(S.track);
    },

    dates: function (col) {
      ui.classList.add('s-rows'); show('dates');
      col.appendChild(topBar('Dates / Where he plays'));
      rowsList(col, [
        { head: 'Coming up', rows: D.upcoming.map(function (u) { return { label: u.when, sub: u.where, onActive: frameHide }; }) },
        { head: 'Played', rows: D.played.map(posterRow) }
      ]);
      col.appendChild(cta('Book an open date', function () { nav('book'); }));
    },

    with: function (col) {
      ui.classList.add('s-rows'); show('with');
      col.appendChild(topBar('Worked with / Brands and artists'));
      rowsList(col, [{ head: 'Brands', rows: D.brands.map(posterRow) }, { head: 'In the studio', rows: D.studio.map(posterRow) }]);
    },

    story: function (col) {
      ui.classList.add('s-rows'); show('story');
      col.appendChild(topBar('Story / Who he is'));
      rowsList(col, [
        { head: 'Timeline', rows: D.timeline.map(function (t) { return { label: t.title, sub: t.sub, onActive: function () { frameShow('press', 'press-' + t.title, img('/media/press/press-' + t.press + '.jpg', 'Duaneinsane portrait')); } }; }) },
        { head: 'Daily Insanity', rows: [{ label: 'The vlog', sub: 'Episodes 01 to 08', onActive: function () { frameShow('press', 'press-vlog', img('/media/press/press-9767.jpg', 'Duaneinsane portrait')); } }] }
      ]);
      col.appendChild(el('div', 'note small grey', D.reach));
      col.appendChild(cta('Open the press kit', function () { nav('kit'); }));
      if (!coarse && S.entered) activate(0);
    },

    kit: function (col) {
      ui.classList.add('s-rows'); show('story');
      col.appendChild(topBar('Story / Press kit 2026', 'story'));
      rowsList(col, [{ rows: D.kitPages.map(function (p, k) {
        var n = (k < 9 ? '0' : '') + (k + 1);
        return { label: p, sub: n + ' / ' + D.kitPages.length, onActive: function () { frameShow('kit', 'kit-' + n, img('/media/kit/kit-' + n + '.jpg', 'Press kit page ' + (k + 1) + ': ' + p)); } };
      }) }]);
      if (S.entered) activate(0);
    },

    book: function (col) {
      ui.classList.add('s-flow'); show('home');
      frameShow('book', 'book', img('/media/photos/book.jpg', 'Duaneinsane, studio portrait'));
      if (!S.flow) { S.flow = 'need'; S.b = {}; S.cm = 0; S.err = ''; }
      flow(col);
    }
  };
  function posterRow(r) {
    return { label: r.title, sub: r.sub || '', onActive: r.poster ? function () { frameShow('poster', 'poster-' + r.poster, img('/media/posters/poster-' + r.poster + '.jpg', r.title + ' poster')); } : frameHide };
  }

  /* ---------- booking flow ---------- */
  var Q = {
    need: { q: 'What do you need?', key: 'service', opts: ['DJ set', 'Production', 'Recording', 'Mixing'] },
    type: { q: "What's the night?", key: 'night', opts: ['Club night', 'Private event', 'Wedding', 'Brand event', 'Festival'] },
    city: { q: 'Where?', key: 'city', opts: ['Manila', 'Outside Manila', 'Fly him out'] },
    len: { q: 'How long?', key: 'set-length', opts: ['1 hour', '2 hours', '3 hours or more'] }
  };
  function path() { return S.b.service && S.b.service !== 'DJ set' ? ['need', 'note', 'form'] : ['need', 'type', 'date', 'city', 'len', 'form']; }
  function step(to) { S.flow = to; S.err = ''; tick(false); render(); }
  function leaveBook() { S.flow = null; S.b = {}; nav('home'); }
  function flow(col) {
    col.classList.add('flow');
    var P = path(), f = S.flow, fi = P.indexOf(f), done = f === 'done';
    var t = el('div', 'top'), b = el('button', 'chip', fi <= 0 || done ? 'Close' : 'Back'); b.type = 'button';
    b.addEventListener('click', function () { tick(true); if (fi <= 0 || done) leaveBook(); else step(P[fi - 1]); });
    t.appendChild(b); t.appendChild(el('span', 'small amber', done ? 'Done' : 'Step 0' + (fi + 1) + ' / 0' + P.length)); col.appendChild(t);
    col.appendChild(el('h2', '', Q[f] ? Q[f].q : f === 'date' ? 'When?' : f === 'note' ? 'The project' : f === 'form' ? "Who's asking?" : 'Offer sent'));

    if (Q[f]) {
      var list = el('div', 'list');
      Q[f].opts.forEach(function (o) {
        addItem(list, { label: o, onPick: function () { S.b[Q[f].key] = o; var NP = path(); step(f === 'need' ? NP[1] : NP[NP.indexOf(f) + 1]); } });
      });
      col.appendChild(list);
    } else if (f === 'date') { col.appendChild(calendar()); }
    else if (f === 'note') {
      var fl = el('div', 'fields'), lb = el('label', 'small', 'What are you working on?'), ta = el('textarea'); ta.rows = 4; ta.placeholder = 'Track, artist, deadline'; ta.value = S.b.project || '';
      ta.addEventListener('input', function () { S.b.project = ta.value; sheetRender(); }); lb.appendChild(ta); fl.appendChild(lb);
      fl.appendChild(cta('Next', function () { step('form'); })); fl.lastChild.style.margin = '0'; fl.lastChild.style.alignSelf = 'flex-start'; col.appendChild(fl);
    } else if (f === 'form') {
      var ff = el('div', 'fields');
      [['name', 'Your name', 'Name or company'], ['contact', 'Email or WhatsApp', "Where Duane's team replies"]].forEach(function (d) {
        var l = el('label', 'small', d[1]), inp = el('input'); inp.placeholder = d[2]; inp.value = S.b[d[0]] || ''; inp.autocomplete = d[0] === 'name' ? 'name' : 'email';
        inp.addEventListener('input', function () { S.b[d[0]] = inp.value; sheetRender(); }); l.appendChild(inp); ff.appendChild(l);
      });
      if (S.err) ff.appendChild(el('span', 'err', S.err));
      var sb = cta(S.sending ? 'Sending' : 'Send offer', send); sb.style.margin = '0'; sb.style.alignSelf = 'flex-start'; sb.disabled = S.sending; ff.appendChild(sb); col.appendChild(ff);
    } else {
      var dn = el('div', 'done');
      dn.appendChild(el('p', '', "Your offer is with Duane's team. They will reply to the contact you gave."));
      dn.appendChild(link('Message on WhatsApp', D.contact.whatsapp));
      if (D.contact.callLink) dn.appendChild(link('Book a call', D.contact.callLink));
      var bm = el('button', 'chip', 'Back to menu'); bm.type = 'button'; bm.addEventListener('click', function () { tick(true); leaveBook(); }); dn.appendChild(bm);
      col.appendChild(dn);
    }
    sheetRender();
  }
  function calendar() {
    var cs = D.calendarStart, d0 = new Date(cs.year, cs.month - 1 + S.cm, 1), yr = d0.getFullYear(), mo = d0.getMonth(), nd = new Date(yr, mo + 1, 0).getDate();
    var MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var c = el('div', 'cal'), top = el('div', 'cal-top');
    function arrow(dir, label) {
      var b = el('button', 'sq'); b.type = 'button'; b.setAttribute('aria-label', label);
      b.innerHTML = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="' + (dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>';
      b.addEventListener('click', function () { var n = S.cm + dir; if (n >= 0 && n < cs.months) { S.cm = n; tick(true); render(); } }); return b;
    }
    top.appendChild(arrow(-1, 'Previous month')); top.appendChild(el('strong', '', MN[mo] + ' ' + yr)); top.appendChild(arrow(1, 'Next month')); c.appendChild(top);
    var wk = el('div', 'grid7 small grey'); ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].forEach(function (w) { wk.appendChild(el('span', '', w)); }); c.appendChild(wk);
    var g = el('div', 'grid7'), k;
    for (k = 0; k < d0.getDay(); k++) { var bl = el('button', 'day blank', ''); bl.type = 'button'; bl.tabIndex = -1; bl.setAttribute('aria-hidden', 'true'); g.appendChild(bl); }
    for (k = 1; k <= nd; k++) (function (d) {
      var iso = yr + '-' + ('0' + (mo + 1)).slice(-2) + '-' + ('0' + d).slice(-2), lab = MN[mo].slice(0, 3) + ' ' + d + ', ' + yr;
      var past = new Date(yr, mo, d) < today, taken = D.bookedDates.indexOf(iso) >= 0;
      var b = el('button', 'day' + (past ? ' off' : taken ? ' taken' : '') + (S.b.date === lab ? ' sel' : ''), String(d)); b.type = 'button';
      b.setAttribute('aria-label', lab + (taken ? ', booked' : past ? ', past' : ', open'));
      if (past || taken) b.setAttribute('aria-disabled', 'true');
      b.addEventListener('click', function () { if (past || taken) { tick(true); return; } S.b.date = lab; step('city'); });
      g.appendChild(b);
    })(k);
    c.appendChild(g);
    var lg = el('div', 'small grey'); lg.style.fontSize = '11px'; lg.textContent = 'Lit: open. Struck through: booked.'; c.appendChild(lg);
    return c;
  }
  function sheetRender() {
    if (S.view !== 'book') return;
    var b = S.b, studio = b.service && b.service !== 'DJ set';
    var rows = studio ? [['Service', b.service], ['Project', (b.project || '').trim().slice(0, 26)], ['From', (b.name || '').trim()]]
      : [['Service', b.service], ['Night', b.night], ['Date', b.date], ['City', b.city], ['Set', b['set-length']], ['From', (b.name || '').trim()]];
    sheet.innerHTML = ''; sheet.hidden = false;
    sheet.appendChild(el('div', 'small amber', 'Offer sheet')); sheet.appendChild(el('h3', '', 'Duaneinsane'));
    rows.forEach(function (r) { var d = el('div', 'row'); d.appendChild(el('span', 'small grey', r[0])); d.appendChild(el('b', r[1] ? '' : 'empty', r[1] || '...')); sheet.appendChild(d); });
    if (S.flow === 'done') sheet.appendChild(el('div', 'stamp', 'Offer sent'));
  }
  function send() {
    var b = S.b;
    if (!(b.name || '').trim() || !(b.contact || '').trim()) { S.err = 'Add your name and a way to reach you.'; render(); return; }
    if (S.sending) return; S.sending = true; S.err = ''; render();
    var data = { 'form-name': 'booking', service: b.service || '', night: b.night || '', date: b.date || '', city: b.city || '', 'set-length': b['set-length'] || '', project: b.project || '', name: b.name, contact: b.contact };
    var body = Object.keys(data).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(data[k]); }).join('&');
    var opt = { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body };
    // Two copies: the booking sheet (main) and the Netlify form (backup). The offer counts as sent if either lands.
    var jobs = [fetch('/', opt).then(function (r) { return r.ok; }, function () { return false; })];
    if (D.sheetApi) jobs.push(fetch(D.sheetApi, { method: 'POST', body: new URLSearchParams(data) })
      .then(function (r) { return r.json(); }).then(function (j) { return !!(j && j.ok); }, function () { return false; }));
    Promise.all(jobs).then(function (ok) {
      S.sending = false;
      if (ok.indexOf(true) >= 0) { S.flow = 'done'; whoosh(); }
      else S.err = 'That did not send. Message him on WhatsApp or email ' + D.contact.email + '.';
      render();
    });
  }

  /* ---------- live dates from the booking sheet ---------- */
  function syncSheet() {
    if (!D.sheetApi) return;
    fetch(D.sheetApi).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) return;
      if (Array.isArray(j.booked)) D.bookedDates = j.booked;
      if (Array.isArray(j.upcoming)) {
        // Back to back nights at the same venue show as one line: "Dec 23 to 26"
        var out = [];
        j.upcoming.forEach(function (u) {
          var p = out[out.length - 1], day = 864e5;
          if (p && p.where === u.where && (new Date(u.date) - new Date(p.last)) === day) { p.last = u.date; p.when = p.first + ' to ' + (u.when.slice(0, 3) === p.first.slice(0, 3) ? u.when.slice(4) : u.when); }
          else out.push({ when: u.when, first: u.when, last: u.date, where: u.where });
        });
        D.upcoming = out;
      }
      if (S.entered && !S.sending && (S.view === 'dates' || S.view === 'book')) {
        var a = document.activeElement, t = a && (a.tagName || '').toLowerCase();
        if (t !== 'input' && t !== 'textarea') render();
      }
    }).catch(function () {});
  }

  /* ---------- routing ---------- */
  function nav(view, replace) {
    if (view !== 'book') S.flow = null;
    S.view = view; duck(false);
    try { history[replace ? 'replaceState' : 'pushState']({ v: view }, '', PATHS[view] || '/'); } catch (e) {}
    slashGo(); render();
  }
  window.addEventListener('popstate', function () { S.view = ROUTES[location.pathname.replace(/\/+$/, '') || '/'] || 'home'; if (S.view !== 'book') S.flow = null; render(); });
  $('.logo').addEventListener('click', function (e) { e.preventDefault(); tick(true); nav('home'); });

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase(); if (tag === 'input' || tag === 'textarea') return;
    if (!S.entered) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!items.length) return; e.preventDefault();
      var n = S.active + (e.key === 'ArrowDown' ? 1 : -1); if (n < 0) n = items.length - 1; if (n >= items.length) n = 0;
      items[n].node.focus();
    } else if (e.key === 'Escape') {
      if (S.view === 'kit') nav('story'); else if (S.view !== 'home') { S.flow = null; nav('home'); }
    }
  });

  /* ---------- entry ---------- */
  soundBtn.addEventListener('click', function () { setSound(!S.snd); tick(false); });
  gate.addEventListener('click', function () {
    if (S.entered) return; S.entered = true; stage.classList.add('in'); gate.setAttribute('aria-hidden', 'true'); gate.tabIndex = -1;
    audio(); setSound(S.snd); whoosh(); slashGo(); loadPhotos(true); render();
  });
  window.addEventListener('resize', fit);
  fit(); loadPhotos(false); soundBtn.textContent = S.snd ? 'Sound on' : 'Sound off'; np.classList.toggle('off', !S.snd);
  render(); syncSheet();
})();

// VECTOR Cinema — zero dependencies.
// <section class="vc" data-assets="assets/"></section> becomes the seat picker of Rook Cinema for one showing:
// October Signal · Sun, Dec 13 · 19:40 · Hall 2. View from seat opens the screen as seen from the chosen seat:
// the hall is built in CSS 3D from one set of numbers (walls, sconces, stage, screen, rows), the camera sits
// at the seat's eye height, and only the camera moves between seats. A3 is the front row by the left aisle:
// the screen leans away and its near corner leaves the frame. E7 sits mid-hall: the whole screen fits.
// Review E7 & E8 → Hold seats keeps the pair for 5 minutes; Back to seats ends the demo and drops the hold.
// Every number on the screens is computed from the lists and the hall below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    seat: '<path d="M6 11V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v5"/><path d="M4 11h3v5h10v-5h3v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M7 19v2M17 19v2"/>',
    ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
    snack: '<path d="M6 8h12l-1.5 13h-9z"/><path d="M8 8a2 2 0 0 1 2-3 2 2 0 0 1 4 0 2 2 0 0 1 2 3"/><path d="M10 8l.6 13M14 8l-.6 13"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    left: '<path d="m15 6-6 6 6 6"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    sound: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
    angle: '<path d="M4 20h16M4 20 16 6"/><path d="M10 20a6 6 0 0 0-1.6-4.1"/>',
    ruler: '<path d="M3 16 16 3l5 5L8 21z"/><path d="m7 12 2 2M10 9l2 2M13 6l2 2"/>',
    frame: '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M8 21h8M12 17v4"/>',
    door: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18"/><circle cx="14.5" cy="12" r=".8"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>',
    back: '<path d="M9 7 4 12l5 5"/><path d="M4 12h11a5 5 0 0 1 0 10h-2"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 8 4s0 4 4 4 6.5-2.5 4-4-4 4-4 4"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
  };
  const NAV = [['home', 'Home', 'home'], ['films', 'Films', 'film'], ['times', 'Showtimes', 'clock'], ['seats', 'Seats', 'seat'], ['tickets', 'My tickets', 'ticket'], ['snacks', 'Snacks', 'snack']];
  const PEOPLE = { nora: { name: 'Nora Lind', pic: 'nora.jpg' }, theo: { name: 'Theo Lind', pic: 'theo.jpg' } };

  // ——— the showing ———
  const FILM = { title: 'October Signal', len: '2h 06m', genre: 'Sci-fi drama', rate: '12A', score: '8.1', cast: 'Mara Venn, Idris Hale' };
  const SHOW = { day: 'Sun, Dec 13', time: '19:40', hall: 'Hall 2', cinema: 'Rook Cinema', site: 'Riverside', fmt: 'Laser 4K · Dolby Atmos', doors: '19:20', ends: '21:46' };
  const TIMES = [['16:50', 'Laser 4K'], ['19:40', 'Laser 4K'], ['22:10', 'Laser 4K']];
  const PRICE = 12, HOLD_MIN = 5;
  // Hall 2: rows A–H, 14 places a row, place 1 by the left aisle; row A starts at A3 — the first two places are the entry
  const ROWS = 'ABCDEFGH'.split(''), PER_ROW = 14;
  const TAKEN = { A: [9, 10], B: [5, 6, 9, 10, 11], C: [4, 5, 6, 7, 8, 9, 10, 11], D: [3, 4, 5, 6, 9, 10, 11, 12], E: [1, 2, 4, 5, 6, 9, 10, 11, 12, 13], F: [5, 6, 7, 8, 9, 10], G: [6, 7, 8, 11, 12], H: [1, 2, 13, 14] };
  const exists = (r, n) => !(r === 'A' && n < 3);
  const SEATS = ROWS.flatMap(r => Array.from({ length: PER_ROW }, (_, i) => i + 1).filter(n => exists(r, n)).map(n => ({ id: r + n, r, n, k: ROWS.indexOf(r), taken: TAKEN[r].includes(n) })));
  const SEAT = Object.fromEntries(SEATS.map(s => [s.id, s]));
  const FREE = SEATS.filter(s => !s.taken).length;
  const BEST = { rows: ['D', 'E', 'F'], from: 5, to: 10 };   // the zone marked Best view: centre rows, centre places
  const inBest = s => BEST.rows.includes(s.r) && s.n >= BEST.from && s.n <= BEST.to;
  const BEST_FREE = SEATS.filter(s => inBest(s) && !s.taken).length;
  const pairOf = id => { const s = SEAT[id], m = SEAT[s.r + (s.n + 1)]; return m && !m.taken ? m.id : null; };
  const rowFree = r => SEATS.filter(s => s.r === r && !s.taken).length, rowAll = r => SEATS.filter(s => s.r === r).length;
  const START = 'A3', BETTER = 'E7';

  // ——— the hall in centimetres: x across (0 = centre line), y down (0 = floor of row A), z from the screen into the hall ———
  const HW = 640, CEIL = -900, BASE = 60;           // side walls at ±6.4 m, ceiling 9 m above row A
  const SCR = { w: 980, h: 410, top: -580 };        // 2.39:1 screen, its bottom 1.7 m above row A
  const STAGE = { z: 140, y: -60 };                 // a 60 cm stage, 1.4 m deep
  const ROWZ = k => 350 + 104 * k, ROWY = k => -30 * k;   // rows 1.04 m apart, each 30 cm higher
  const AISLE = -540, PITCH = 77;                   // the aisle runs from the left wall to x = −540, 77 cm a place
  const seatX = n => AISLE + (n - .5) * PITCH;
  const SCONCES = [150, 560];                       // two brass sconces on each side wall
  const EYE = 116, HFOV = 92;                       // one eye height and one angle of view for every seat
  const SC = { x: 0, y: SCR.top + SCR.h / 2 };      // the centre of the screen
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  // the camera of a seat: at the eye, turned part of the way towards the centre of the screen
  const cam = id => {
    const s = SEAT[id], x = seatX(s.n), y = ROWY(s.k) - EYE, z = ROWZ(s.k);
    const yaw = deg(Math.atan2(SC.x - x, z)) * .85;
    const pitch = deg(Math.atan2(y - SC.y, Math.hypot(SC.x - x, z))) * .5;
    return { x, y, z, yaw, pitch };
  };
  // where a hall point lands in a w × h frame seen from camera c (null: behind the eye)
  const project = (c, p, w) => {
    const dx = p[0] - c.x, dy = p[1] - c.y, dz = p[2] - c.z, a = rad(c.yaw), b = rad(c.pitch);
    const x1 = dx * Math.cos(a) + dz * Math.sin(a), z1 = -dx * Math.sin(a) + dz * Math.cos(a);
    const y2 = dy * Math.cos(b) - z1 * Math.sin(b), z2 = dy * Math.sin(b) + z1 * Math.cos(b);
    if (z2 > -1) return null;
    const f = (w / 2) / Math.tan(rad(HFOV / 2));
    return [f * x1 / -z2, f * y2 / -z2];
  };
  const VIEW_W = 780, VIEW_H = 439;   // the Seat view frame; facts are measured in it
  // share of the screen inside the frame, its visible span across, the angle to its centre line, the distance
  const facts = c => {
    let inside = 0, n = 0, lo = Infinity, hi = -Infinity;
    for (let i = 0; i <= 54; i++) for (let j = 0; j <= 22; j++) {
      const p = [-SCR.w / 2 + SCR.w * i / 54, SCR.top + SCR.h * j / 22, 0], q = project(c, p, VIEW_W); n++;
      if (q && Math.abs(q[0]) <= VIEW_W / 2 && Math.abs(q[1]) <= VIEW_H / 2) { inside++; lo = Math.min(lo, p[0]); hi = Math.max(hi, p[0]); }
    }
    return { share: Math.round(100 * inside / n), lo, hi, angle: Math.round(Math.abs(deg(Math.atan2(c.x - SC.x, c.z)))), dist: Math.hypot(c.x - SC.x, c.z) / 100 };
  };
  const FACTS = { [START]: facts(cam(START)), [BETTER]: facts(cam(BETTER)) };
  // more free pairs to compare: the left seat of each pair, measured with the same camera rules
  const PAIRS = ['D7', 'G9', 'B7'].filter(id => !SEAT[id].taken && pairOf(id)).map(id => [id, facts(cam(id))]);
  const sound = f => (f.angle <= 15 && f.dist >= 5 ? 'In the sweet spot' : 'Off-axis');
  const seatLine = id => { const s = SEAT[id]; return `Row ${s.r} · seat ${s.n}`; };
  const seatNote = id => { const s = SEAT[id]; return s.k === 0 ? (s.n <= 4 ? 'Front row · by the left aisle' : 'Front row') : inBest(s) ? 'Centre of the hall · best view' : s.n <= 3 ? 'By the left aisle' : `Row ${s.r}`; };

  const clamp = v => Math.max(0, Math.min(1, v));
  const ease = v => v * v * (3 - 2 * v);
  const eo = v => 1 - Math.pow(1 - v, 3);
  const lerp = (a, b, k) => a + (b - a) * k;
  const F = f => f * 1000 / 60;   // timings in frames of 60 fps after the click
  const OPEN = [0, 30], MOVE = [0, 34];   // the camera settles into a seat as the section opens; the move to another seat
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let A = 'assets/';
  const img = (cls, f, alt = '') => `<img class="${cls}" src="${esc(f)}" alt="${esc(alt)}" draggable="false">`;
  const pic = id => img('vc-ava', A + PEOPLE[id].pic, PEOPLE[id].name);
  const usd = v => `$${v}`;

  // ——— shell ———
  const side = () => `<aside class="vc-side">
    <div class="vc-brand"><span class="vc-logo">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Cinema</i></span></div>
    <nav class="vc-nav" aria-label="Sections">${NAV.map(([id, l, i]) => `<button class="vc-nav-b"${id === 'seats' ? ' aria-current="page"' : ''}>${svg(P[i], { s: 19 })}<span>${l}</span>${id === 'tickets' ? '<em>1</em>' : ''}</button>`).join('')}</nav>
    <div class="vc-side-show">
      <span class="vc-side-h">Tonight</span>
      ${img('vc-side-poster', A + 'poster.jpg', FILM.title)}
      <b>${FILM.title}</b><i>${SHOW.time} · ${SHOW.hall} · ${FILM.len}</i>
    </div>
    <div class="vc-side-foot">
      <div class="vc-member">${svg(P.gift, { s: 16 })}<span><b>Gold member</b><i>2 free upgrades</i></span></div>
      <div class="vc-site">${svg(P.pin, { s: 15 })}<span>${SHOW.cinema} · ${SHOW.site}</span></div>
    </div>
  </aside>`;
  const STEPS = [['seats', 'Seats'], ['view', 'View'], ['review', 'Review'], ['booking', 'Hold']];
  const top = () => `<header class="vc-top">
    <div class="vc-show">${img('vc-show-p', A + 'poster.jpg', '')}<span><b>${FILM.title} · ${SHOW.time} · ${SHOW.hall}</b><i>${SHOW.cinema} ${SHOW.site} · ${SHOW.day} · ${SHOW.fmt}</i></span></div>
    <ol class="vc-steps" aria-label="Booking steps">${STEPS.map(([v, l], i) => `<li data-step="${v}"><i>${i + 1}</i>${l}</li>`).join('')}</ol>
    <label class="vc-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search films" aria-label="Search films"></label>
    <button class="vc-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vc-me">${pic('nora')}<span><b>Nora Lind</b><i>Gold</i></span></span>
  </header>`;
  const crumbs = (...path) => `<nav class="vc-crumbs" aria-label="Breadcrumbs">${path.map(([go, l], i) => i < path.length - 1 ? `<button data-crumb="${go}">${l}</button><span aria-hidden="true">/</span>` : `<b aria-current="page">${l}</b>`).join('')}</nav>`;

  // ——— the seat map: one plan for Seats and Booking, sized by its pitch ———
  const plan = (o) => {
    const p = o.pitch, size = Math.round(p * .84), aisle = Math.round(p * 1.45), lab = Math.round(p * .6), top = Math.round(p * 1.9);
    const W = lab * 2 + aisle + PER_ROW * p, H = top + ROWS.length * p + 6;
    const sx = n => lab + aisle + (n - 1) * p + (p - size) / 2, sy = k => top + k * p + (p - size) / 2;
    const best = `<i class="vc-best" style="left:${sx(BEST.from) - 6}px;top:${sy(3) - 6}px;width:${(BEST.to - BEST.from) * p + size + 12}px;height:${2 * p + size + 12}px"><em>Best view</em></i>`;
    const seats = SEATS.map(s => `<button class="vc-seat${s.taken ? ' is-taken' : ''}" data-seat="${s.id}" style="left:${sx(s.n)}px;top:${sy(s.k)}px;width:${size}px;height:${size}px"${s.taken ? ' disabled' : ''} aria-label="${s.id}${s.taken ? ', taken' : ', free'}"><i>${s.n}</i></button>`).join('');
    const rows = ROWS.map((r, k) => `<b class="vc-rl" style="top:${sy(k)}px;height:${size}px;left:0;width:${lab}px">${r}</b><b class="vc-rl" style="top:${sy(k)}px;height:${size}px;right:0;width:${lab}px">${r}</b>`).join('');
    const steps = ROWS.map((r, k) => `<i class="vc-step" style="left:${lab + 8}px;top:${sy(k) + size / 2}px;width:${aisle - 16}px"></i>`).join('');
    return `<div class="vc-plan${o.cls ? ' ' + o.cls : ''}" style="width:${W}px;height:${H}px;--p:${p}px">
      <svg class="vc-screen-arc" width="${PER_ROW * p}" height="${top - 10}" style="left:${lab + aisle}px" viewBox="0 0 ${PER_ROW * p} ${top - 10}" aria-hidden="true"><path d="M4 ${top * .5} Q ${PER_ROW * p / 2} 2 ${PER_ROW * p - 4} ${top * .5}" /></svg>
      <span class="vc-screen-l" style="left:${lab + aisle}px;width:${PER_ROW * p}px;top:${top * .5}px">Screen</span>
      <span class="vc-aisle" style="left:${lab}px;top:${top - 4}px;width:${aisle}px;height:${H - top + 2}px"></span>
      ${steps}<span class="vc-entry" style="left:${lab + 4}px;top:${sy(0) - 2}px;width:${aisle + 2 * p - 8}px">${svg(P.door, { s: 13 })}Entry</span>
      ${best}${rows}${seats}
    </div>`;
  };

  // ——— the hall in 3D: planes placed in centimetres; the camera moves the world ———
  const pl = (cls, x, y, z, w, h, rot = '', extra = '') => `<i class="vc-pl ${cls}" style="width:${w}px;height:${h}px;transform:translate3d(${x}px,${y}px,${z}px)${rot}"${extra}></i>`;
  const hall = (cls = '') => {
    const parts = [
      pl('vc-front', -HW, CEIL, -3, 2 * HW, BASE - CEIL),
      pl('vc-ceil', -HW, CEIL, 0, 2 * HW, 1400, ' rotateX(90deg)', ' data-depth'),
      pl('vc-mask', -SCR.w / 2 - 34, SCR.top - 30, -1, SCR.w + 68, SCR.h + 60),
      `<div class="vc-pl vc-scr" style="width:${SCR.w}px;height:${SCR.h}px;transform:translate3d(${-SCR.w / 2}px,${SCR.top}px,0px)">${img('vc-scr-img', A + 'still.jpg', '')}<i></i></div>`,
      pl('vc-stage-top', -HW, STAGE.y, 0, 2 * HW, STAGE.z, ' rotateX(90deg)'),
      pl('vc-stage-front', -HW, STAGE.y, STAGE.z, 2 * HW, -STAGE.y),
      pl('vc-wall is-l', -HW, CEIL, 0, 1400, BASE - CEIL, ' rotateY(-90deg)', ' data-depth'),
      pl('vc-wall is-r', HW, CEIL, 0, 1400, BASE - CEIL, ' rotateY(-90deg)', ' data-depth'),
      pl('vc-tread', -HW, 0, STAGE.z, 2 * HW, ROWZ(0) - 54 - STAGE.z, ' rotateX(90deg)', ` data-z0="${STAGE.z}" data-z1="${ROWZ(0) - 54}"`),
    ];
    ROWS.forEach((r, k) => {
      const z0 = ROWZ(k) - 54, z1 = ROWZ(k) + 54;
      parts.push(pl('vc-tread', -HW, ROWY(k), z0, 2 * HW, z1 - z0, ' rotateX(90deg)', ` data-z0="${z0}" data-z1="${z1}"`));
      if (k) {
        parts.push(pl('vc-riser', -HW, ROWY(k), z0, 2 * HW, 30, '', ` data-z0="${z0}"`));
        parts.push(pl('vc-steplight', -HW + 12, ROWY(k), z0 - .5, AISLE + HW - 24, 3, '', ` data-z0="${z0}"`));
      }
    });
    SCONCES.forEach(z => [-1, 1].forEach(s => {
      parts.push(pl('vc-glow', s * (HW - 2), -760, z - 170, 340, 420, ' rotateY(-90deg)'));
      parts.push(pl('vc-sconce', s * (HW - 7), -585, z - 11, 22, 64, ' rotateY(-90deg)'));
    }));
    SEATS.forEach(s => parts.push(pl('vc-sb', seatX(s.n) - 33, ROWY(s.k) - 106, ROWZ(s.k) + 40, 66, 106, '', ` data-z0="${ROWZ(s.k) + 40}"`)));
    return `<div class="vc-hall ${cls}"><div class="vc-world">${parts.join('')}</div><i class="vc-hall-fx"></i></div>`;
  };
  // put camera c into a hall element: perspective from its width, depth-limited planes stop before the eye
  const shoot = (el, c) => {
    const w = el.clientWidth || VIEW_W, f = (w / 2) / Math.tan(rad(HFOV / 2));
    el.style.perspective = f.toFixed(2) + 'px';
    const world = el.firstElementChild;
    world.style.transform = `translateZ(${f.toFixed(2)}px) rotateX(${c.pitch.toFixed(3)}deg) rotateY(${c.yaw.toFixed(3)}deg) translate3d(${(-c.x).toFixed(2)}px,${(-c.y).toFixed(2)}px,${(-c.z).toFixed(2)}px)`;
    const near = c.z - 26;
    world.querySelectorAll('[data-depth]').forEach(e => { e.style.height = e.classList.contains('vc-ceil') ? Math.max(0, near) + 'px' : ''; if (!e.classList.contains('vc-ceil')) e.style.width = Math.max(0, near) + 'px'; });
    world.querySelectorAll('.vc-tread').forEach(e => { const z0 = +e.dataset.z0, z1 = Math.min(+e.dataset.z1, near); e.style.display = z1 > z0 ? '' : 'none'; e.style.height = Math.max(0, z1 - z0) + 'px'; });
    world.querySelectorAll('.vc-riser, .vc-steplight').forEach(e => { e.style.display = +e.dataset.z0 < near ? '' : 'none'; });
    world.querySelectorAll('.vc-sb').forEach(e => { const k = clamp((near - 6 - +e.dataset.z0) / 60); e.style.display = k > 0 ? '' : 'none'; e.style.opacity = k < 1 ? k.toFixed(3) : ''; });
  };

  // the hall seen from above, the seat and what it sees of the screen — the same numbers as the 3D view
  const MP = { w: 200, h: 176, x: x => 100 + x * 96 / HW, z: z => 18 + z * .126 };
  const miniPlan = (cls = '') => `<svg class="vc-mini ${cls}" viewBox="0 0 ${MP.w} ${MP.h}" width="${MP.w}" height="${MP.h}" aria-hidden="true">
      <rect x="1" y="1" width="${MP.w - 2}" height="${MP.h - 2}" rx="10" class="vc-mini-hall"/>
      <rect x="${MP.x(-HW) + 2}" y="${MP.z(ROWZ(0) - 54)}" width="${MP.x(AISLE) - MP.x(-HW) - 2}" height="${MP.z(ROWZ(7) + 54) - MP.z(ROWZ(0) - 54)}" class="vc-mini-aisle"/>
      <line x1="${MP.x(-SCR.w / 2)}" x2="${MP.x(SCR.w / 2)}" y1="${MP.z(0)}" y2="${MP.z(0)}" class="vc-mini-scr"/>
      <polygon class="vc-mini-cone" data-cone points=""/>
      <line class="vc-mini-seen" data-seen x1="0" x2="0" y1="${MP.z(0)}" y2="${MP.z(0)}"/>
      ${SEATS.map(s => `<rect class="vc-mini-s${s.taken ? ' is-taken' : ''}" data-ms="${s.id}" x="${(MP.x(seatX(s.n)) - 4.6).toFixed(1)}" y="${(MP.z(ROWZ(s.k)) - 3.8).toFixed(1)}" width="9.2" height="7.6" rx="1.8"/>`).join('')}
      <rect class="vc-mini-pair" data-mpair x="0" y="0" width="0" height="11" rx="3"/>
      <circle class="vc-mini-me" data-me r="6.5" cx="0" cy="0"/>
    </svg>`;

  // ——— Seats ———
  const seats = () => `<section class="vc-view" data-v="seats" aria-label="Seats">
    <div class="vc-vh">
      <div><h1>Choose your seats</h1><p>${FILM.title} · ${SHOW.day} · ${SHOW.hall} · ${SEATS.length} seats · ${FREE} free</p></div>
      <div class="vc-times" role="group" aria-label="Showtimes">${TIMES.map(([t, f]) => `<button class="vc-time${t === SHOW.time ? ' is-on' : ''}"><b>${t}</b><i>${f}</i></button>`).join('')}</div>
    </div>
    <div class="vc-card vc-mapcard">
      <div class="vc-ch">
        <div><h2>${SHOW.hall} · seat map</h2><p>Rows ${ROWS[0]}–${ROWS[ROWS.length - 1]} · ${FREE} of ${SEATS.length} free · ${PRICE === 12 ? 'Standard ' + usd(PRICE) : ''}</p></div>
        <span class="vc-mode" role="group" aria-label="Map mode"><button data-mode="pick">${svg(P.seat, { s: 15 })}Pick seats</button><button data-mode="view" class="is-on">${svg(P.eye, { s: 15 })}View from seat</button></span>
      </div>
      <div class="vc-mapwrap">${plan({ pitch: 44, cls: 'is-big' })}</div>
      <div class="vc-legend"><span><i class="lg-free"></i>Free</span><span><i class="lg-taken"></i>Taken</span><span><i class="lg-sel"></i>Your seats</span><span><i class="lg-best"></i>Best view · ${BEST_FREE} free</span><span class="vc-legend-hint">${svg(P.eye, { s: 14 })}Tap a seat to see the screen from it</span></div>
    </div>
    <div class="vc-col">
      <div class="vc-card vc-filmcard">${img('vc-film-p', A + 'poster.jpg', FILM.title)}<div>
        <span class="vc-tag">${FILM.rate}</span><h2>${FILM.title}</h2><p>${FILM.genre} · ${FILM.len}</p>
        <p class="vc-score">${svg(P.star, { s: 14 })}<b>${FILM.score}</b> · Rook members</p><p class="vc-cast">${FILM.cast}</p></div></div>
      <div class="vc-card vc-hallcard">${img('vc-hall-photo', A + 'hall.jpg', 'Hall 2 from the back row')}
        <div class="vc-hall-cap"><b>${SHOW.hall}</b><i>${SEATS.length} seats · ${SHOW.fmt}</i></div>
        <button class="vc-hall-vfs" data-mode="view">${svg(P.eye, { s: 14 })}View from seat</button></div>
      <div class="vc-card vc-pickcard">
        <div class="vc-ch"><div><h2>Your seats</h2><p>2 guests · ${usd(PRICE)} each</p></div><span class="vc-party">${pic('nora')}${pic('theo')}</span></div>
        <p class="vc-empty">${svg(P.seat, { s: 16 })}No seats yet — pick 2 on the map</p>
        <button class="vc-btn is-dim" disabled>Continue · ${usd(0)}</button>
      </div>
    </div>
  </section>`;

  // ——— Seat view ———
  const view = () => `<section class="vc-view" data-v="view" aria-label="View from seat">
    <div class="vc-vh">
      <div>${crumbs(['seats', 'Seats'], ['view', 'View from seat'])}<h1>View from <span data-sid>${START}</span></h1><p data-sline>${seatLine(START)} · ${seatNote(START)}</p></div>
      <span class="vc-chip">${svg(P.film, { s: 15 })}${FILM.title} · ${SHOW.time} · ${SHOW.hall}</span>
    </div>
    <div class="vc-card vc-pv">
      ${hall('is-main')}
      <div class="vc-pv-tl"><b class="vc-pv-seat" data-sid>${START}</b><span><b data-sline2>${seatLine(START)}</b><i data-snote>${seatNote(START)}</i></span></div>
      <div class="vc-pv-tr"><span>Seat</span><span class="vc-sw" role="group" aria-label="Compare seats">${[START, BETTER].map(id => `<button data-pick="${id}"${id === START ? ' class="is-on"' : ''}>${id}</button>`).join('')}</span></div>
      <div class="vc-pv-inset">${miniPlan('is-inset')}<span class="vc-inset-l">${svg(P.eye, { s: 12 })}<b data-sid>${START}</b> sees <b data-share>${FACTS[START].share}%</b></span></div>
      <div class="vc-pv-bl"><span class="vc-share-l">Screen in view</span><b data-share>${FACTS[START].share}%</b><span class="vc-share-bar"><i data-sharebar style="width:${FACTS[START].share}%"></i></span></div>
    </div>
    <div class="vc-facts">
      <div class="vc-card"><span>${svg(P.frame, { s: 15 })}Screen in view</span><b data-share>${FACTS[START].share}%</b><i data-sharenote>${FACTS[START].share < 100 ? 'Near corner cut off' : 'Whole frame'}</i></div>
      <div class="vc-card"><span>${svg(P.angle, { s: 15 })}Viewing angle</span><b data-angle>${FACTS[START].angle}°</b><i>to the centre line</i></div>
      <div class="vc-card"><span>${svg(P.ruler, { s: 15 })}To the screen</span><b data-dist>${FACTS[START].dist.toFixed(1)} m</b><i>${SCR.w / 100} m wide screen</i></div>
      <div class="vc-card"><span>${svg(P.sound, { s: 15 })}Dolby Atmos</span><b class="is-txt" data-sound>${sound(FACTS[START])}</b><i>${SHOW.hall} mix</i></div>
    </div>
    <div class="vc-col vc-vcol">
      <div class="vc-card vc-cmp">
        <div class="vc-ch"><div><h2>Compare seats</h2><p>Same showing · same price</p></div></div>
        <table><thead><tr><th></th>${[START, BETTER].map(id => `<th data-col="${id}">${id}</th>`).join('')}</tr></thead><tbody>
          <tr><td>Screen in view</td>${[START, BETTER].map(id => `<td data-col="${id}">${FACTS[id].share}%</td>`).join('')}</tr>
          <tr><td>Viewing angle</td>${[START, BETTER].map(id => `<td data-col="${id}">${FACTS[id].angle}°</td>`).join('')}</tr>
          <tr><td>To the screen</td>${[START, BETTER].map(id => `<td data-col="${id}">${FACTS[id].dist.toFixed(1)} m</td>`).join('')}</tr>
          <tr><td>Pair free</td>${[START, BETTER].map(id => `<td data-col="${id}">${id}–${pairOf(id).replace(/\D/g, '')}</td>`).join('')}</tr>
          <tr><td>Price</td>${[START, BETTER].map(id => `<td data-col="${id}">${usd(PRICE)}</td>`).join('')}</tr>
        </tbody></table>
      </div>
      <div class="vc-card vc-avail">
        <div class="vc-ch"><div><h2>Free next to <span data-sid>${START}</span></h2><p data-rowfree>Row ${SEAT[START].r} · ${rowFree(SEAT[START].r)} of ${rowAll(SEAT[START].r)} free</p></div></div>
        <div class="vc-rowstrip" data-rowstrip></div>
        <p class="vc-avail-best">${svg(P.star, { s: 14 })}Best view zone · rows ${BEST.rows[0]}–${BEST.rows[BEST.rows.length - 1]} · ${BEST_FREE} free</p>
      </div>
      <div class="vc-card vc-pairs">
        <div class="vc-ch"><div><h2>Other free pairs</h2><p>Share of the screen from the left seat</p></div></div>
        <ul>${PAIRS.map(([id, f]) => `<li><b>${id}–${pairOf(id).replace(/\D/g, '')}</b><span class="vc-pairbar"><i style="width:${f.share}%"></i></span><em>${f.share}%</em></li>`).join('')}</ul>
      </div>
      <button class="vc-btn vc-review" data-review>${svg(P.users, { s: 16 })}<span data-revl>Review ${START} &amp; ${pairOf(START)}</span></button>
    </div>
  </section>`;

  // ——— Review ———
  const rowE = (r, picked) => `<div class="vc-rowfrag"><b>${r}</b>${SEATS.filter(s => s.r === r).map(s => `<i class="${s.taken ? 'is-taken' : picked.includes(s.id) ? 'is-sel' : ''}">${s.n}</i>`).join('')}<b>${r}</b></div>`;
  // the seats picked on Seat view: the seat on view and its free neighbour on the right (when there is one)
  const party = id => { const ids = [id, pairOf(id)].filter(Boolean), s = SEAT[id], f = facts(cam(id));
    return { ids, n: ids.length, r: s.r, who: ['nora', 'theo'].slice(0, ids.length), join: ids.join(' + '), code: `RK2-1940-${s.r}${ids.map(x => SEAT[x].n).join('')}`, f,
      seen: f.share >= 100 ? 'whole screen' : `${f.share}% of the screen`, note: `Row ${s.r} · ${seatNote(id).toLowerCase()}` }; };
  const seatsWord = n => (n === 1 ? '1 seat' : `${n} seats`);
  const review = (id = BETTER, q = party(id)) => `<section class="vc-view" data-v="review" aria-label="Review">
    <div class="vc-vh">
      <div>${crumbs(['seats', 'Seats'], ['view', 'View from seat'], ['review', 'Review'])}<h1>Review your seats</h1><p>Nothing is charged yet · seats are held for ${HOLD_MIN} min after you hold them</p></div>
    </div>
    <div class="vc-card vc-rposter">${img('vc-rp-img', A + 'poster.jpg', FILM.title)}<div class="vc-rp-cap"><span class="vc-tag">${FILM.rate}</span><b>${FILM.title}</b><i>${FILM.genre} · ${FILM.len}</i></div></div>
    <div class="vc-col vc-rcol">
      <div class="vc-card vc-session">
        <div class="vc-ch"><div><h2>Showing</h2><p>${SHOW.cinema} ${SHOW.site}</p></div><span class="vc-chip">${svg(P.film, { s: 14 })}${SHOW.fmt}</span></div>
        <dl class="vc-sess"><div><dt>${svg(P.cal, { s: 14 })}Date</dt><dd>${SHOW.day}</dd></div><div><dt>${svg(P.clock, { s: 14 })}Time</dt><dd class="is-big">${SHOW.time}</dd></div><div><dt>${svg(P.seat, { s: 14 })}Hall</dt><dd>${SHOW.hall}</dd></div><div><dt>${svg(P.door, { s: 14 })}Doors</dt><dd>${SHOW.doors} · ends ${SHOW.ends}</dd></div></dl>
      </div>
      <div class="vc-card vc-picked">
        <div class="vc-ch"><div><h2>${q.n === 2 ? '2 seats side by side' : seatsWord(q.n)}</h2><p>${q.note}</p></div></div>
        <ul class="vc-plist">${q.ids.map((id, i) => [id, q.who[i]]).map(([id, who]) => `<li>${pic(who)}<b class="vc-pid">${id}</b><span><b>${seatLine(id)}</b><i>Standard · ${PEOPLE[who].name}</i></span><em>${usd(PRICE)}</em></li>`).join('')}</ul>
        ${rowE(q.r, q.ids)}
      </div>
      <div class="vc-card vc-rview">${hall('is-thumb')}<span class="vc-rview-l">${svg(P.eye, { s: 13 })}View from ${id} · ${q.f.share}% of the screen</span></div>
    </div>
    <div class="vc-col vc-scol">
      <div class="vc-card vc-sum">
        <div class="vc-ch"><div><h2>Order</h2><p>${FILM.title} · ${SHOW.time}</p></div></div>
        <dl class="vc-lines"><div><dt>Tickets</dt><dd>${q.n} × ${usd(PRICE)}</dd></div><div><dt>Booking fee</dt><dd>${usd(0)} · Gold</dd></div></dl>
        <p class="vc-total"><span>${q.n} × ${usd(PRICE)} =</span><b>${usd(q.n * PRICE)}</b></p>
        <button class="vc-btn vc-holdbtn" data-hold>${svg(P.lock, { s: 16 })}Hold seats</button>
        <p class="vc-sum-note">${svg(P.clock, { s: 13 })}Held for ${HOLD_MIN} min · pay later</p>
      </div>
      <div class="vc-card vc-snack">
        <div class="vc-ch"><div><h2>Add snacks</h2><p>Pick up at the bar · not in this order</p></div></div>
        <ul class="vc-snacks"><li>${svg(P.snack, { s: 18 })}<span><b>Popcorn for two</b><i>Salted · large</i></span><em>$9</em></li><li>${svg(P.snack, { s: 18 })}<span><b>Hot chocolate</b><i>Oat milk</i></span><em>$4</em></li></ul>
      </div>
    </div>
  </section>`;

  // ——— Booking ———
  const booking = (id = BETTER, q = party(id)) => `<section class="vc-view" data-v="booking" aria-label="Booking">
    <div class="vc-vh">
      <div>${crumbs(['seats', 'Seats'], ['booking', 'Hold'])}<h1>Seats on hold</h1><p>${FILM.title} · ${SHOW.day} · ${SHOW.time} · ${SHOW.hall}</p></div>
      <button class="vc-ghost vc-backbtn" data-back>${svg(P.back, { s: 15 })}Back to seats</button>
    </div>
    <div class="vc-card vc-held">
      <div class="vc-held-top">
        <span class="vc-held-ok">${svg(P.check, { s: 26, w: 2.4 })}</span>
        <div class="vc-held-main"><p class="vc-held-st"><b>${seatsWord(q.n)} held</b><i>Hold ${q.code}</i></p><p class="vc-held-ids">${q.join}</p><p class="vc-held-sub">${SHOW.time} · ${SHOW.hall} · ${SHOW.day}</p></div>
        <div class="vc-timer"><svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="27" class="vc-tr-bg"/><circle cx="32" cy="32" r="27" class="vc-tr" data-ring pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><span><b data-left>${HOLD_MIN}:00</b><i>left</i></span></div>
      </div>
      <p class="vc-held-for">${svg(P.clock, { s: 14 })}Held for ${HOLD_MIN} min · ${usd(q.n * PRICE)} due when you pay</p>
      <div class="vc-mapwrap is-held">${plan({ pitch: 30, cls: 'is-held' })}</div>
      <ol class="vc-next"><li>${svg(P.card, { s: 15 })}<span><b>Pay within ${HOLD_MIN} min</b><i>or the seats go back on sale</i></span></li><li>${svg(P.ticket, { s: 15 })}<span><b>Tickets in My tickets</b><i>${q.n === 2 ? 'one QR code for both seats' : 'one QR code'}</i></span></li><li>${svg(P.door, { s: 15 })}<span><b>Doors ${SHOW.doors}</b><i>${SHOW.hall} · entry by the left aisle</i></span></li></ol>
    </div>
    <div class="vc-col vc-bcol">
      <div class="vc-card vc-bview">${hall('is-thumb')}<span class="vc-rview-l">${svg(P.eye, { s: 13 })}Your view from ${id} · ${q.seen}</span></div>
      <div class="vc-card vc-btick">
        <div class="vc-ch"><div><h2>Your hold</h2><p>${SHOW.cinema} ${SHOW.site}</p></div><span class="vc-party">${q.who.map(pic).join('')}</span></div>
        <dl class="vc-lines"><div><dt>Seats</dt><dd>${q.join}</dd></div><div><dt>Showing</dt><dd>${SHOW.time} · ${SHOW.hall}</dd></div><div><dt>Total</dt><dd>${usd(q.n * PRICE)}</dd></div></dl>
        <button class="vc-btn is-dim" disabled>${svg(P.card, { s: 16 })}Pay ${usd(q.n * PRICE)}</button>
        <div class="vc-bacts"><button class="vc-ghost">${svg(P.cal, { s: 14 })}Calendar</button><button class="vc-ghost">${svg(P.share, { s: 14 })}Send to Theo</button></div>
      </div>
    </div>
  </section>`;

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vc-bg', A + 'hall.jpg')}<div class="vc-tint"></div><div class="vc-shell">${side()}<main class="vc-main">${top()}<div class="vc-views">${seats()}${view()}${review()}${booking()}</div></main></div>`;
    // seat: the seat on view; from: the camera the move starts at; openAt / moveAt / heldAt: clock times of the clicks
    const st = { view: 'seats', mode: 'view', seat: START, from: null, openAt: -1e9, moveAt: -1e9, heldAt: null, picked: [] };
    const put = (sel, v) => root.querySelectorAll(sel).forEach(e => { if (e.textContent !== v) e.textContent = v; });
    let timers = [];
    const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
    const main = root.querySelector('.vc-hall.is-main');
    const mini = root.querySelector('.vc-mini.is-inset'), strip = root.querySelector('[data-rowstrip]');

    const lerpCam = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: lerp(a.z, b.z, k), yaw: lerp(a.yaw, b.yaw, k), pitch: lerp(a.pitch, b.pitch, k) });
    // the camera on the clock: it settles into the seat as the section opens, then moves to a new seat on a pick
    const camAt = now => {
      const to = cam(st.seat);
      const m = clamp(((now - st.moveAt) / F(1) - MOVE[0]) / (MOVE[1] - MOVE[0]));
      if (st.from && m < 1) return lerpCam(st.from, to, ease(m));
      const o = clamp(((now - st.openAt) / F(1) - OPEN[0]) / (OPEN[1] - OPEN[0]));
      if (o < 1) { const k = eo(o); return { ...to, z: to.z + 150 * (1 - k), y: to.y - 70 * (1 - k), pitch: to.pitch - 6 * (1 - k) }; }
      return to;
    };
    const miniAt = c => {
      const f = facts(c), me = mini.querySelector('[data-me]');
      me.setAttribute('cx', MP.x(c.x).toFixed(1)); me.setAttribute('cy', MP.z(c.z).toFixed(1));
      const lo = Math.max(f.lo, -SCR.w / 2), hi = Math.min(f.hi, SCR.w / 2);
      mini.querySelector('[data-cone]').setAttribute('points', `${MP.x(c.x).toFixed(1)},${MP.z(c.z).toFixed(1)} ${MP.x(lo).toFixed(1)},${MP.z(0)} ${MP.x(hi).toFixed(1)},${MP.z(0)}`);
      const seen = mini.querySelector('[data-seen]'); seen.setAttribute('x1', MP.x(lo).toFixed(1)); seen.setAttribute('x2', MP.x(hi).toFixed(1));
      return f;
    };
    const markSeat = id => {
      const s = SEAT[id], m = pairOf(id), pr = mini.querySelector('[data-mpair]');
      mini.querySelectorAll('[data-ms]').forEach(e => { e.classList.toggle('is-me', e.dataset.ms === id); e.classList.toggle('is-pair', id === BETTER && e.dataset.ms === m); });
      if (m) { pr.setAttribute('x', (MP.x(seatX(s.n)) - 7).toFixed(1)); pr.setAttribute('y', (MP.z(ROWZ(s.k)) - 5.5).toFixed(1)); pr.setAttribute('width', (MP.x(seatX(s.n + 1)) - MP.x(seatX(s.n)) + 14).toFixed(1)); pr.style.opacity = id === BETTER ? '1' : '0'; }
      put('[data-sid]', id); put('[data-sline]', `${seatLine(id)} · ${seatNote(id)}`); put('[data-sline2]', seatLine(id)); put('[data-snote]', seatNote(id));
      put('[data-rowfree]', `Row ${s.r} · ${rowFree(s.r)} of ${rowAll(s.r)} free`);
      strip.innerHTML = `<b>${s.r}</b>${SEATS.filter(x => x.r === s.r).map(x => `<i class="${x.taken ? 'is-taken' : x.id === id || x.id === m ? 'is-sel' : ''}">${x.n}</i>`).join('')}${m ? `<span class="vc-bracket" style="--a:${s.n - SEATS.find(x => x.r === s.r).n};"><em>${id}–${m.replace(/\D/g, '')} · 2 together</em></span>` : ''}`;
      put('[data-revl]', m ? `Review ${id} & ${m}` : `Review ${id}`);
      root.querySelectorAll('[data-pick]').forEach(b => b.classList.toggle('is-on', b.dataset.pick === id));
      root.querySelectorAll('[data-col]').forEach(c => c.classList.toggle('is-on', c.dataset.col === id));
      root.dataset.seat = id;
    };
    const frame = (now) => {
      if (st.view === 'view') {
        const c = camAt(now); shoot(main, c);
        const f = miniAt(c);
        put('[data-share]', f.share + '%'); put('[data-angle]', f.angle + '°'); put('[data-dist]', f.dist.toFixed(1) + ' m');
        put('[data-sound]', sound(f)); put('[data-sharenote]', f.share < 100 ? 'Near corner cut off' : 'Whole frame');
        const bar = root.querySelector('[data-sharebar]'), w = f.share + '%'; if (bar.style.width !== w) bar.style.width = w;
        root.dataset.full = f.share >= 100 ? 'yes' : 'no';
        // the film on the screen keeps playing: a slow drift of the still
        main.querySelector('.vc-scr-img').style.transform = `scale(1.1) translateX(${(-3.6 * Math.sin(now / 1500)).toFixed(3)}%)`;
      }
      if (st.view === 'booking' && st.heldAt !== null) {
        const left = Math.max(0, HOLD_MIN * 60 - (now - st.heldAt) / 1000), sec = Math.ceil(left - 1e-6);
        put('[data-left]', `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`);
        const ring = root.querySelector('[data-ring]'), off = (100 * (1 - left / (HOLD_MIN * 60))).toFixed(2);
        if (ring.getAttribute('stroke-dashoffset') !== off) ring.setAttribute('stroke-dashoffset', off);
      }
    };
    let raf = 0;
    const tick = () => { frame(performance.now()); raf = requestAnimationFrame(tick); };

    // Review and Booking are built for the seat on view and its pair each time they open
    const build = v => {
      const old = root.querySelector(`.vc-view[data-v="${v}"]`), t = document.createElement('div');
      t.innerHTML = (v === 'review' ? review : booking)(st.seat);
      const sec = t.firstElementChild; [...sec.children].forEach((c, k) => c.style.setProperty('--k', k));
      if (old.classList.contains('is-on')) sec.classList.add('is-on');
      old.replaceWith(sec);
    };
    const go = (v, enter = true) => {
      if ((v === 'review' || v === 'booking') && root.querySelector(`.vc-view[data-v="${v}"]`).dataset.for !== st.seat) { build(v); root.querySelector(`.vc-view[data-v="${v}"]`).dataset.for = st.seat; }
      if (v === 'booking') paintHeld();
      const prev = root.querySelector('.vc-view.is-on'), next = root.querySelector(`.vc-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.vc-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 120);
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 700);
      }
      const at = STEPS.findIndex(([s]) => s === v);
      root.querySelectorAll('[data-step]').forEach((li, i) => { li.classList.toggle('is-on', i === at); li.classList.toggle('is-done', i < at); if (!li.classList.length) li.removeAttribute('class'); });
      if (v !== 'view') root.querySelectorAll('.vc-hall.is-thumb').forEach(t => shoot(t, cam(st.seat)));
      frame(performance.now());
    };
    // a seat on the map in View from seat: its view opens and the camera settles in
    const open = (id, ms = 0) => { st.seat = id; st.from = null; st.openAt = performance.now() - ms; st.moveAt = -1e9; markSeat(id); go('view'); };
    // another seat from the switch: the same hall, the camera moves from where it is now
    const pick = (id, ms = 0) => {
      if (id === st.seat) return;
      const now = performance.now();
      st.from = camAt(now); st.seat = id; st.moveAt = now - ms; markSeat(id); frame(now);
    };
    const hold = () => { st.heldAt = performance.now(); st.picked = [st.seat, pairOf(st.seat)].filter(Boolean); paintHeld(); go('booking'); };
    const paintHeld = () => root.querySelectorAll('.vc-plan.is-held .vc-seat').forEach(b => b.classList.toggle('is-sel', st.picked.includes(b.dataset.seat)));
    const back = () => { delete root.dataset.full; st.heldAt = null; st.picked = []; st.seat = START; st.from = null; paintHeld(); markSeat(START); go('seats'); };
    const mode = m => { st.mode = m; root.dataset.map = m; root.querySelectorAll('.vc-mode [data-mode]').forEach(b => { b.classList.toggle('is-on', b.dataset.mode === m); if (!b.classList.length) b.removeAttribute('class'); }); };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.querySelectorAll('.vc-view.is-out, .is-enter').forEach(e => e.classList.remove('is-out', 'is-enter'));
      root.querySelectorAll('.vc-view').forEach(v => { v.inert = false; });
      root.querySelectorAll('.vc-plan.is-big .vc-seat.is-sel').forEach(b => b.classList.remove('is-sel'));
      delete root.dataset.full; st.heldAt = null; st.picked = []; st.seat = START; st.from = null; st.openAt = -1e9; st.moveAt = -1e9;
      paintHeld(); markSeat(START); mode('view'); go('seats', false);
    };

    root.addEventListener('click', e => {
      const s = e.target.closest('.vc-plan.is-big [data-seat]');
      if (s && !s.disabled) { if (st.mode === 'view') return open(s.dataset.seat); return s.classList.toggle('is-sel'); }
      const m = e.target.closest('[data-mode]'); if (m) return mode(m.dataset.mode);
      const p = e.target.closest('[data-pick]'); if (p) return pick(p.dataset.pick);
      if (e.target.closest('[data-review]')) return go('review');
      if (e.target.closest('[data-hold]')) return hold();
      if (e.target.closest('[data-back]')) return back();
      const c = e.target.closest('[data-crumb]'); if (c) return c.dataset.crumb === 'seats' ? back() : go(c.dataset.crumb);
    });

    root.querySelectorAll('.vc-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    raf = requestAnimationFrame(tick);
    root.vc = { go, open, pick, hold, back, reset, frame, mode, cam, facts: FACTS, state: st, timing: { OPEN, MOVE } };
  };

  document.querySelectorAll('.vc').forEach(mount);
})();

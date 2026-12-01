// ---------- scenes ----------
let MAP, CUES, T, EN, VO_END, TOTAL;
function initData(map, cues) {
  MAP = map; CUES = cues;
  T = i => MAP[i].ns; EN = i => MAP[i].ne;
  VO_END = MAP[MAP.length - 1].ne; TOTAL = VO_END + 9;
}
const CY = 450; // content centre

function title(s, y, t, t0, o = {}) {
  const a = E(t, t0, .45), dy = (1 - a) * 40;
  txt(s, o.x ?? W / 2, y + dy, Object.assign({ size: 72, alpha: a * (o.alpha == null ? 1 : o.alpha) }, o));
}
function chapter(t, n, head, sub, colr, i0) {
  const t0 = T(i0) - .2;
  const p = E(t, t0, .7);
  // big ring + number
  G(W / 2, CY - 90, B(t, t0, .7), 1, () => {
    circle(0, 0, 150, colr + '22');
    ring(0, 0, 130, colr, 16, -Math.PI / 2, E(t, t0, 1.1));
    txt(String(n), 0, 14, { size: 190, weight: 800, color: colr });
  });
  title(head, CY + 130, t, t0 + .25, { size: 84, weight: 800 });
  if (sub) title(sub, CY + 230, t, t0 + .55, { size: 52, color: C.muted, font: BF, weight: 600 });
  // sweeping lines
  for (let k = 0; k < 2; k++) { const w = 620 * p; fillRR(k ? W / 2 + 230 : W / 2 - 230 - w, CY - 92, w, 6, 3, colr + '88'); }
}

const S = [];
// 0 HOOK ----------------------------------------------------------
S.push({ from: 0, draw(t) {
  const shift = E(t, T(4) - .1, .7);
  const px = lerp(W / 2, 620, shift), py = CY + 10;
  // sunrise behind phone
  G(px + 170, lerp(CY + 220, CY - 160, E(t, 0, 1.6)), 1, win(t, 0, T(4)), () => iSun(70));
  G(px, py, lerp(.9, 1, B(t, 0, .7)) * 1.12, E(t, 0, .4), () => iPhone({ content: (w, h) => {
    // lock screen -> reels -> news
    const sc = [T(1), T(2), T(3), T(10), 1e9];
    const items = [
      () => { const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#2A3E6B'); g.addColorStop(1, '#F29B5B'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h); txt('7:00', 0, -150, { size: 96, weight: 800 }); txt('सुबह', 0, -80, { size: 34, font: BF, weight: 600, color: '#FFE3C4' }); },
      () => iReel(w, h, '#FF7AB6', '#8B7CF6', 'रील'),
      () => iReel(w, h, '#2EC4B6', '#2A64C9', 'रील'),
      () => iNews(w, h),
      () => { iReel(w, h, '#FF6B6B', '#8B1E3F', ''); G(0, -20, .9, 1, () => iFace(70, 'angry', '#FFD0C2')); }
    ];
    let idx = 0; for (let k = 0; k < 4; k++) if (t >= sc[k] - .15) idx = k + 1;
    const p = E(t, sc[idx - 1] - .15, .45);
    const curY = idx > 0 ? (1 - p) * h : 0;
    if (idx > 0) { G(0, curY - h, 1, 1, items[idx - 1]); G(0, curY, 1, 1, items[idx]); } else items[0]();
  } }));
  // finger swipe hint
  if (t > T(1) - .3 && t < T(4)) { const k = ((t - T(1) + .3) % 1.1) / 1.1; G(px + 60, py + 200 - 260 * eio(k), 1, Math.sin(Math.PI * k) * .8, () => circle(0, 0, 26, 'rgba(255,255,255,.55)')); }

  const RX = 1290;
  // 10 minutes timer
  G(RX, CY - 20, B(t, T(4)), win(t, T(4), T(5) + .2), () => {
    iClock(150, E(t, T(4), 1.4));
    txt('10', 0, -18, { size: 120, weight: 800 }); txt('मिनट', 0, 70, { size: 48, color: C.muted, font: BF });
  });
  // choice cards
  const cA = win(t, T(5), T(10)), cB = win(t, T(9), T(10));
  G(RX, CY - 120, lerp(.85, 1, E(t, T(5), .5)), cA, () => {
    card(0, 0, 700, 180, { border: t > T(8) ? C.teal : null });
    txt('क्या देखना है?', -40, -28, { size: 58, weight: 800 });
    txt('आपने तय किया था?', -40, 42, { size: 40, color: C.muted, font: BF, weight: 600, alpha: E(t, T(8), .4) });
    G(270, 0, B(t, T(8)), 1, () => { circle(0, 0, 44, C.teal); check(0, 0, 50, '#0B1322', E(t, T(8) + .2, .4), 9); });
  });
  G(RX, CY + 110, lerp(.85, 1, E(t, T(9), .5)), cB, () => {
    card(0, 0, 700, 180, { border: C.amber });
    txt('या बस देखते चले गए?', -30, 0, { size: 52, weight: 800, color: C.amber });
    for (let k = 0; k < 3; k++) { const yy = ((t * 120 + k * 40) % 120) - 60; G(300, yy, .5, 1 - Math.abs(yy) / 60, () => arrow(0, -20, 0, 20, C.amber, 8)); }
  });
  // anger
  G(RX - 170, CY - 40, B(t, T(10)), win(t, T(10), T(12)), () => {
    const sh = Math.sin(t * 40) * 4 * (1 - E(t, T(10) + .5, .5));
    G(sh, 0, 1, 1, () => iFace(120, 'angry'));
    txt('गुस्सा', 0, 190, { size: 56, weight: 800, color: C.coral });
  });
  // comparison
  G(RX + 210, CY - 40, B(t, T(11)), win(t, T(11), T(12)), () => {
    const tilt = Math.sin(E(t, T(11) + .3, 1) * .5) * .25;
    G(0, -30, 1, 1, () => {
      line(0, -40, 0, 120, '#5A6A88', 10);
      ctx.save(); ctx.rotate(tilt);
      line(-150, -40, 150, -40, '#C9D3E3', 10);
      G(-130, -110, .7, 1, () => iPerson(1, C.sky)); G(130, -110, .7, 1, () => iPerson(1, C.amber));
      ctx.restore();
    });
    txt('तुलना', 0, 190, { size: 56, weight: 800, color: C.amber });
  });
  // thoughts loop
  G(RX, CY - 30, B(t, T(12)), win(t, T(12), T(13)), () => {
    iBrain(.85, C.pink, 12);
    for (let k = 0; k < 6; k++) { const a = t * 2.2 + k * 1.047; circle(Math.cos(a) * 240, Math.sin(a) * 160, 14 - k, k % 2 ? C.coral : C.amber); }
    txt('दिमाग़ में चलती रहीं', 0, 230, { size: 50, weight: 700, color: C.muted, font: BF });
  });
  // time pass?
  G(RX, CY - 20, B(t, T(13)), win(t, T(13), null), () => {
    txt('बस', 0, -150, { size: 60, color: C.muted, weight: 700, alpha: E(t, T(13), .4) });
    txt('Time Pass', 0, -20, { size: 150, weight: 800, color: C.amber, font: HF, alpha: E(t, T(14) + .8, .5) });
    G(0, 140, B(t, T(14) + 1.6, .6), 1, () => txt('?', 0, 0, { size: 170, weight: 800, color: C.coral }), Math.sin(t * 3) * .12);
  });
} });

// 1 INTRO --------------------------------------------------------
S.push({ from: 15, draw(t) {
  const y = CY - 60, sh = E(t, T(17) - .2, .7);
  G(W / 2 - 420, lerp(y, y - 150, sh), lerp(1, .72, sh) * B(t, T(15)), 1, () => { iEye(1.2, C.teal); txt('देखना + सुनना', 0, 150, { size: 52, font: BF, weight: 700, color: C.muted }); });
  arrow(W / 2 - 170, lerp(y, y - 150, sh), W / 2 + 160, lerp(y, y - 150, sh), C.amber, 12, E(t, T(15) + 1.4, .8));
  G(W / 2 + 420, lerp(y, y - 150, sh), lerp(1, .72, sh) * B(t, T(16)), 1, () => { iBrain(.62, C.pink, 12); txt('आपकी सोच', 0, 160, { size: 52, font: BF, weight: 700, color: C.muted }); });
  const labels = ['तरीका 1', 'तरीका 2', 'तरीका 3'], cols = [C.teal, C.violet, C.amber];
  for (let k = 0; k < 3; k++) {
    const t0 = T(17) + .5 + k * .45, hl = k === 2 ? E(t, T(18), .5) : 0;
    G(W / 2 - 440 + k * 440, CY + 210, B(t, t0) * (1 + hl * .12), E(t, t0, .3) * (1 - .55 * E(t, T(18), .5) * (k < 2)), () => {
      card(0, 0, 360, 170, { border: cols[k], lw: 5 });
      txt(labels[k], 0, k === 2 ? lerp(0, -28, hl) : 0, { size: 64, weight: 800, color: cols[k] });
      if (k === 2) txt('सिर्फ़ 1 सवाल', 0, 42, { size: 40, font: BF, weight: 700, alpha: hl });
    });
  }
  G(W / 2 + 700, CY + 210, B(t, T(19) + .3), win(t, T(19) + .3, null), () => G(0, 0, .3, 1, () => iPhone({ content: (w, h) => { ctx.fillStyle = '#20304F'; ctx.fillRect(-w / 2, -h / 2, w, h); txt('?', 0, 0, { size: 260, weight: 800, color: C.amber }); } })));
} });

// 2 LUXURY FEED ---------------------------------------------------
S.push({ from: 20, draw(t) {
  const out = E(t, T(23) - .2, .6);
  G(W / 2 - 110, 115, B(t, T(20)), 1 - out, () => { iMoon(48); txt('हर रात', 150, 6, { size: 52, align: 'center', font: BF, weight: 700, color: C.muted }); });
  const items = [[() => iCar(1.4, C.coral), 'महँगी गाड़ियाँ', T(20) + 2.6], [() => iHouse(1.3, C.amber), 'शानदार घर', T(20) + 4.4], [() => iPlane(1.2), 'विदेश की छुट्टियाँ', T(20) + 6.0]];
  const many = E(t, T(22) + .6, 1.2);
  items.forEach(([fn, lab, t0], k) => {
    const x = W / 2 - 480 + k * 480;
    G(x, lerp(CY - 10, CY - 60, many), B(t, t0) * lerp(1, .78, many), 1 - out, () => {
      card(0, 0, 400, 400, { bg: C.card });
      G(0, -40, 1, 1, fn); txt(lab, 0, 130, { size: 44, weight: 700 });
    });
  });
  // day counter + stacking
  if (t > T(22)) {
    const d = Math.min(30, 1 + Math.floor(P(t, T(22) + .4, 4) * 29));
    G(W / 2, CY + 220, B(t, T(22)), 1 - out, () => pill(`दिन ${d}`, 0, 0, { size: 50, bg: C.card2, border: C.amber, color: C.amber }));
    for (let k = 0; k < 14; k++) { const t0 = T(22) + .5 + k * .25; G(140 + (k % 7) * 270, k < 7 ? 90 : 830, .38 * B(t, t0), .45 * (1 - out), () => iThumb(300, 180, [C.coral, C.amber, C.sky][k % 3])); }
  }
  // feel behind bars
  const a2 = win(t, T(23) - .1, null);
  G(W / 2, CY, 1, a2, () => {
    const bx = -620;
    txt('आपकी ज़िंदगी', bx, -120, { size: 46, align: 'left', font: BF, weight: 700, color: C.muted });
    fillRR(bx, -80, 1240, 70, 35, '#1A2A47'); fillRR(bx, -80, 560 * E(t, T(23), .8), 70, 35, C.teal);
    txt('कुछ नहीं बदला', bx + 600, -44, { size: 40, align: 'left', font: BF, weight: 600, alpha: E(t, T(23) + 1, .5) });
    txt('फ़ीड वाली ज़िंदगी', bx, 70, { size: 46, align: 'left', font: BF, weight: 700, color: C.muted });
    fillRR(bx, 110, 1240, 70, 35, '#1A2A47'); fillRR(bx, 110, lerp(560, 1240, E(t, T(24), 1.8)) * E(t, T(23) + .3, .8), 70, 35, C.coral);
    G(0, 290, B(t, T(25)), 1, () => txt('“मैं पीछे हूँ?”', 0, 0, { size: 84, weight: 800, color: C.coral }));
  });
} });

// 3 MEADOW --------------------------------------------------------
S.push({ from: 26, draw(t) {
  const r = rng(7);
  // sky + ground
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16325A'); g.addColorStop(.42, '#2E5D7A'); g.addColorStop(.43, '#2F7D4F'); g.addColorStop(1, '#1D5536');
  ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  G(1580, 210, 1, 1, () => iSun(60, '#FFD27A'));
  // hills
  ctx.fillStyle = '#2A6B47'; ctx.beginPath(); ctx.moveTo(0, 470); ctx.quadraticCurveTo(500, 360, 1000, 465); ctx.quadraticCurveTo(1500, 380, 1920, 460); ctx.lineTo(1920, 520); ctx.lineTo(0, 520); ctx.fill();
  // path along bezier
  const pathP = E(t, T(28), 1.5) * .35 + E(t, T(29), 1.8) * .65;
  const bez = u => { const p0 = [960, 1100], p1 = [700, 820], p2 = [1250, 640], p3 = [980, 470]; const m = 1 - u; return [m * m * m * p0[0] + 3 * m * m * u * p1[0] + 3 * m * u * u * p2[0] + u * u * u * p3[0], m * m * m * p0[1] + 3 * m * m * u * p1[1] + 3 * m * u * u * p2[1] + u * u * u * p3[1]]; };
  if (pathP > 0) {
    ctx.beginPath(); for (let k = 0; k <= 60; k++) { const [x, y] = bez(k / 60); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = `rgba(196,160,104,${.9 * pathP})`; ctx.lineWidth = 30 + 90 * pathP; ctx.lineCap = 'round'; ctx.stroke();
  }
  // grass blades
  for (let k = 0; k < 340; k++) {
    const x = r() * W, y = 500 + Math.pow(r(), .8) * 560, h = 14 + (y - 480) * .06, sway = Math.sin(t * 2 + x * .01) * 4;
    let onPath = false; for (let q = 0; q <= 20; q++) { const [bx, by] = bez(q / 20); if (Math.hypot(bx - x, by - y) < (20 + 45 * pathP) * (by / 900)) { onPath = true; break; } }
    if (onPath && r() < pathP + .1) continue;
    line(x, y, x + sway, y - h, r() < .5 ? '#4FAE6A' : '#3E9659', 4);
  }
  // footprints / walkers
  const nW = t < T(28) ? 1 : t < T(29) ? 2 : t < T(30) ? 4 : 6;
  for (let k = 0; k < nW; k++) {
    const u = ((t - T(27)) * .16 + k / nW) % 1, [x, y] = bez(1 - u), s = .35 + (1 - u) * .35;
    if (t > T(27)) G(x, y - 50 * s, s, cl((t - T(27)) * 2) * Math.min(1, u * 6, (1 - u) * 6), () => iPerson(1, k === nW - 1 && t > T(30) ? C.amber : '#F5F1E8'));
  }
  // labels
  G(420, 680, B(t, T(28)), win(t, T(28), T(29)), () => pill('हल्का-सा निशान', 0, 0, { size: 46, bg: 'rgba(11,19,34,.75)' }));
  G(420, 680, B(t, T(29)), win(t, T(29), T(30)), () => pill('पगडंडी बन गई', 0, 0, { size: 46, bg: 'rgba(11,19,34,.75)', color: C.amber }));
  G(1440, 760, B(t, T(30) + 1), win(t, T(30) + 1, null), () => pill('इसी रास्ते पर चलना आसान', 0, 0, { size: 46, bg: 'rgba(11,19,34,.8)', border: C.amber }));
} });

// 4 BRAIN ---------------------------------------------------------
S.push({ from: 31, draw(t) {
  const r = rng(3), N = [];
  for (let k = 0; k < 26; k++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()); N.push([Math.cos(a) * d * 170, Math.sin(a) * d * 110 - 10]); }
  const bx = W / 2 - 330, by = CY;
  G(bx, by, B(t, T(31)), 1, () => {
    iBrain(1.25, '#FF7AB655', 12);
    const pc = E(t, T(32), 2.2);
    const pairs = []; for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) { const d = Math.hypot(N[i][0] - N[j][0], N[i][1] - N[j][1]); if (d < 95) pairs.push([i, j]); }
    pairs.forEach(([i, j], k) => { const q = cl(pc * pairs.length - k); if (q > 0) line(N[i][0] * 1.25, N[i][1] * 1.25, lerp(N[i][0], N[j][0], q) * 1.25, lerp(N[i][1], N[j][1], q) * 1.25, 'rgba(90,169,255,.55)', 3); });
    // strong path
    const hot = [2, 7, 11, 19]; const sp = E(t, T(34), .8);
    if (sp > 0) {
      for (let k = 0; k < hot.length - 1; k++) line(N[hot[k]][0] * 1.25, N[hot[k]][1] * 1.25, N[hot[k + 1]][0] * 1.25, N[hot[k + 1]][1] * 1.25, C.amber, 4 + 10 * sp + 3 * Math.sin(t * 8));
      const u = (t * .9) % 1, seg = Math.floor(u * 3), f = u * 3 - seg;
      circle(lerp(N[hot[seg]][0], N[hot[seg + 1]][0], f) * 1.25, lerp(N[hot[seg]][1], N[hot[seg + 1]][1], f) * 1.25, 14 * sp, '#fff');
    }
    N.forEach(([x, y], k) => circle(x * 1.25, y * 1.25, 9 * E(t, T(31) + k * .04, .3), C.sky));
  });
  const RX = W / 2 + 420;
  G(RX, CY - 200, B(t, T(32)), win(t, T(32), null), () => { pill('अनुभव', -150, 0, { size: 48, border: C.sky }); txt('+', 0, 0, { size: 60 }); pill('अभ्यास', 150, 0, { size: 48, border: C.sky }); });
  G(RX, CY - 30, 1, E(t, T(33), .4), () => {
    txt(typed('Neuroplasticity', P(t, T(33) + .2, 1.0)), 0, 0, { size: 92, weight: 800, color: C.amber, font: '"Baloo 2", sans-serif' });
    txt('न्यूरोप्लास्टिसिटी', 0, 80, { size: 52, font: BF, weight: 700, color: C.muted, alpha: E(t, T(33) + 1, .4) });
  });
  G(RX, CY + 170, B(t, T(34)), win(t, T(34), null), () => pill('बार-बार ध्यान = मज़बूत रास्ता', 0, 0, { size: 44, bg: C.card2, border: C.amber, color: C.amber }));
  G(RX, CY + 280, B(t, T(35) + .4), win(t, T(35) + .4, null), () => pill('अगली बार नोटिस करना आसान', 0, 0, { size: 40, font: BF }));
} });

// 5 BIG QUESTION --------------------------------------------------
S.push({ from: 36, draw(t) {
  G(W / 2, CY - 210, B(t, T(36)), 1, () => { circle(0, 0, 90, C.amber); txt('?', 0, 10, { size: 140, weight: 800, color: '#0B1322' }); }, Math.sin(t * 2.5) * .08);
  G(W / 2, CY + 40, 1, 1, () => {
    title('आप रोज़ जिस पर ध्यान दे रहे हैं…', -30, t, T(37), { x: 0, size: 68, weight: 700 });
    title('क्या वही सीखना चाहते हैं?', 90, t, T(38), { x: 0, size: 86, weight: 800, color: C.amber });
    const u = E(t, T(38) + .6, .6); fillRR(-420, 160, 840 * u, 10, 5, C.amber);
  });
} });

// 6 SEARCH --------------------------------------------------------
S.push({ from: 39, draw(t) {
  G(W / 2, 170, E(t, T(39), .4), 1, () => iSearch(900, 'कोई भी विषय…', P(t, T(39) + .2, 1.2)));
  const cols = [C.coral, C.violet, C.sky, C.teal, C.amber];
  for (let k = 0; k < 10; k++) {
    const x = W / 2 - 720 + (k % 5) * 360, y = CY - 20 + Math.floor(k / 5) * 250, t0 = T(39) + 1.2 + k * .12;
    const hi = k === 7, dim = E(t, T(40) + .8, .5);
    G(x, y, B(t, t0) * (hi ? 1 + .12 * dim : 1), hi ? 1 : 1 - dim * .75, () => { iThumb(320, 200, cols[k % 5], hi && dim > .2); });
  }
  G(W / 2 - 720 + 2 * 360, CY + 230 + 160, B(t, T(40) + 1.2), win(t, T(40) + 1.2, null), () => pill('अभी के काम का ✓', 0, 0, { size: 44, bg: C.amber, color: '#0B1322' }));
  G(W / 2 + 620, 170, B(t, T(40) + .2), win(t, T(40) + .2, null), () => pill('10 वीडियो', 0, 0, { size: 44, border: C.muted }));
} });

// 7 SCHOOL -> MAP -------------------------------------------------
S.push({ from: 41, draw(t) {
  const sw = E(t, T(42) - .2, .6);
  G(lerp(W / 2, W / 2 - 900, sw), CY - 20, B(t, T(41)), 1 - sw, () => {
    iBag(1.4, C.sky);
    for (let k = 0; k < 3; k++) G(-260 + k * 260, -300 + Math.sin(t * 2 + k) * 8, .55, .8, () => iBook(1, [C.violet, C.coral, C.green][k]));
    txt('“शायद आगे कभी काम आए”', 0, 230, { size: 56, weight: 700, color: C.muted, alpha: E(t, T(41) + 1.5, .5) });
  });
  G(lerp(W / 2 + 900, W / 2, sw), CY, 1, sw, () => {
    const ax = -620, ay = 170, bx = 620, by = -170;
    // dotted route
    const rp = E(t, T(43) + .6, 1.5);
    ctx.setLineDash([2, 34]); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.bezierCurveTo(-200, 300, 100, -300, bx, by); ctx.strokeStyle = '#5A6A88'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.stroke(); ctx.setLineDash([]);
    if (rp > 0) {
      ctx.beginPath(); const pts = []; for (let k = 0; k <= 50; k++) { const u = k / 50 * rp, m = 1 - u; pts.push([m * m * m * ax + 3 * m * m * u * -200 + 3 * m * u * u * 100 + u * u * u * bx, m * m * m * ay + 3 * m * m * u * 300 + 3 * m * u * u * -300 + u * u * u * by]); }
      pts.forEach(([x, y], k) => k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.strokeStyle = C.teal; ctx.lineWidth = 14; ctx.stroke();
    }
    G(ax, ay - 10, B(t, T(42) + .2), 1, () => { iPin(1.3, C.teal); txt('आप अभी', 0, 70, { size: 44, font: BF, weight: 700 }); });
    G(bx + 20, by, B(t, T(43)), 1, () => { iFlag(1.2, C.coral); txt('मंज़िल', 0, 140, { size: 48, weight: 800, color: C.coral }); });
    const steps = ['सीखना', 'करना', 'सुधारना'];
    steps.forEach((s, k) => { const t0 = T(44) + .6 + k * .5; const u = .25 + k * .25, m = 1 - u; const x = m * m * m * ax + 3 * m * m * u * -200 + 3 * m * u * u * 100 + u * u * u * bx, y = m * m * m * ay + 3 * m * m * u * 300 + 3 * m * u * u * -300 + u * u * u * by; G(x, y - 70, B(t, t0), E(t, t0, .3), () => pill(s, 0, 0, { size: 36, bg: C.card2, border: C.teal })); });
  });
} });

// 8 CHAPTER 1 -----------------------------------------------------
S.push({ from: 45, draw(t) {
  const up = E(t, T(46) - .1, .6);
  G(0, -up * 170, 1, 1, () => chapter(t, 1, 'पहला तरीका', null, C.teal, 45));
  G(W / 2, CY + 260, 1, up, () => {
    G(-330, 0, B(t, T(46) + .6), 1, () => { card(0, 0, 520, 150, { border: C.teal }); txt('बनना क्या है?', 0, 4, { size: 64, weight: 800, color: C.teal }); });
    arrow(-50, 0, 50, 0, C.muted, 10, E(t, T(47), .5));
    G(330, 0, B(t, T(48)), 1, () => { card(0, 0, 520, 150, { border: C.amber }); txt('सीखना क्या है?', 0, 4, { size: 64, weight: 800, color: C.amber }); });
  });
} });

// 9 THREE YEARS ---------------------------------------------------
S.push({ from: 49, draw(t) {
  G(330, CY - 10, B(t, T(49)), 1, () => { iCalendar(1.5, '+3', C.teal); txt('साल', 0, 190, { size: 56, weight: 800, color: C.teal }); });
  title('ख़ुद से पूछिए', 200, t, T(49), { x: 1150, size: 70, color: C.muted, weight: 700 });
  const Q = [['तीन साल बाद मैं', 'कैसा इंसान बनना चाहता हूँ?', T(50), C.teal], ['किस काम को आज से', 'बेहतर कर पाना चाहता हूँ?', T(51), C.amber]];
  Q.forEach(([a, b, t0, col], k) => G(1150, CY - 20 + k * 230, B(t, t0), E(t, t0, .3), () => {
    card(0, 0, 1060, 190, { border: col }); circle(-460, 0, 42, col); txt(String(k + 1), -460, 6, { size: 52, weight: 800, color: '#0B1322' });
    txt(a, -390, -34, { size: 46, align: 'left', font: BF, weight: 600, color: C.muted }); txt(b, -390, 32, { size: 56, align: 'left', weight: 800 });
  }));
} });

// 10 BUSINESS -----------------------------------------------------
S.push({ from: 52, draw(t) {
  G(420, CY - 30, B(t, T(52)), 1, () => { iStore(1.5, C.teal); txt('अपना बिज़नेस', 0, 230, { size: 58, weight: 800 }); });
  title('साफ़ सवाल', 170, t, T(53), { x: 1230, size: 72, color: C.amber, weight: 800 });
  const items = [[() => iChat(.45, C.teal), 'ग्राहक से पहली बार बात कैसे करूँ?', T(54)], [() => iTag(.45, C.amber), 'सर्विस की कीमत कैसे बताऊँ?', T(55)], [() => iLedger(.38, C.green), 'कमाई-ख़र्च का हिसाब कैसे रखूँ?', T(56)]];
  items.forEach(([ic, s, t0], k) => G(1230, CY - 50 + k * 175, 1, E(t, t0 - .1, .35), () => {
    const dx = (1 - E(t, t0 - .1, .5)) * 80;
    G(dx, 0, 1, 1, () => { card(0, 0, 1000, 145, {}); G(-420, 0, 1, 1, ic); txt(s, -330, 4, { size: 48, align: 'left', font: BF, weight: 700 });
      G(430, 0, 1, 1, () => { circle(0, 0, 30, C.green); check(0, 0, 32, '#0B1322', E(t, t0 + .9, .35), 7); }); });
  }));
} });

// 11 CALM ---------------------------------------------------------
S.push({ from: 57, draw(t) {
  const br = .5 + .5 * Math.sin((t - T(57)) * 1.6);
  G(W / 2, CY - 70, B(t, T(57)) * (1 - .35 * E(t, T(59), .6)), 1, () => {
    circle(0, 0, 170 + 40 * br, 'rgba(46,196,182,.12)'); circle(0, 0, 130 + 30 * br, 'rgba(46,196,182,.2)');
    iFace(110, 'calm', C.teal);
  });
  G(W / 2, CY + 120, 1, win(t, T(57) + .8, T(59)), () => txt('मुश्किल हालात में… शांत', 0, 0, { size: 60, weight: 700, color: C.teal }));
  const F = [['गुस्सा', C.coral], ['रुकिए ⏸', C.amber], ['फिर जवाब', C.teal]];
  F.forEach(([s, col], k) => { const t0 = T(59) + .3 + k * 1.1; G(W / 2 - 520 + k * 520, CY + 220, B(t, t0), E(t, t0, .3), () => pill(s, 0, 0, { size: 56, bg: col, color: '#0B1322' })); if (k) arrow(W / 2 - 520 + (k - 1) * 520 + 150, CY + 220, W / 2 - 520 + k * 520 - 150, CY + 220, C.muted, 8, E(t, t0 - .3, .4)); });
  G(W / 2, CY + 220 - 110, 1, E(t, T(59) + 1.6, .4), () => { const p = P(t, T(59) + 1.6, 1.4); ring(0, 0, 40, C.amber, 8, -Math.PI / 2, p); });
} });

// 12 BIKES (frequency illusion) ----------------------------------
S.push({ from: 60, draw(t) {
  // road
  fillRR(-20, CY + 120, W + 40, 260, 0, '#1E2A40'); for (let k = 0; k < 12; k++) fillRR(((k * 200 - t * 300) % (W + 200) + W + 200) % (W + 200) - 100, CY + 245, 100, 10, 5, '#5A6A88');
  G(W / 2, 92, 1, E(t, T(60), .4), () => txt('कभी नोटिस किया है?', 0, 0, { size: 70, weight: 800 }));
  // dream bike card
  G(W / 2, CY - 60, B(t, T(61)), win(t, T(61), T(62) + .3), () => { card(0, 0, 520, 280, { border: C.teal }); iBike(1.3, C.teal); pill('यही लेनी है!', 0, -185, { size: 40, bg: C.teal, color: '#0B1322' }); });
  // traffic
  const hl = E(t, T(62), .6);
  for (let k = 0; k < 9; k++) {
    const sp = 260 + (k % 3) * 60, x = ((k * 330 - (t - T(60)) * sp) % 2900 + 2900) % 2900 - 400, y = CY + 165 + (k % 2) * 110;
    const isT = k % 3 === 0 || (k % 4 === 1);
    const col = isT ? C.teal : ['#8590A8', '#6E7FA0', '#9AA4B8'][k % 3];
    G(x, y, .8, 1, () => { if (isT && hl > 0) { circle(0, -10, 130 * hl, `rgba(46,196,182,${.2 * hl})`); ring(0, -10, 120, C.teal, 5 * hl); } iBike(1, isT ? col : col, -t * 8); });
  }
  G(W / 2, CY - 70, B(t, T(63)), win(t, T(63), T(64)), () => pill('पहले भी वहीं थी…', 0, 0, { size: 56, bg: C.card2 }));
  G(W / 2, CY - 30, B(t, T(64)), win(t, T(64), null), () => { iEye(.9, C.teal); txt('अब ध्यान जल्दी जाता है', 0, -125, { size: 52, weight: 800, color: C.teal }); });
} });

// 13 FILTER -------------------------------------------------------
S.push({ from: 65, draw(t) {
  title('सीखने में भी यही बात', 150, t, T(65), { size: 66, weight: 800 });
  const src = [[() => iBook(.8, C.violet), 'किताब', T(66) + 3.6], [() => iMic(.7, C.amber), 'पॉडकास्ट', T(66) + 4.2], [() => iChat(.65, C.teal), 'बातचीत', T(66) + 4.8]];
  src.forEach(([fn, s, t0], k) => G(330, CY - 150 + k * 210, B(t, t0 - 2.4), 1, () => { fn(); txt(s, 160, 0, { size: 44, align: 'left', font: BF, weight: 700 }); }));
  // funnel
  G(1060, CY + 30, B(t, T(66)), 1, () => {
    ctx.beginPath(); ctx.moveTo(-170, -200); ctx.lineTo(170, -200); ctx.lineTo(40, 40); ctx.lineTo(40, 170); ctx.lineTo(-40, 170); ctx.lineTo(-40, 40); ctx.closePath();
    ctx.fillStyle = 'rgba(255,181,71,.15)'; ctx.fill(); ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.stroke();
    txt('आपका लक्ष्य', 0, -110, { size: 40, weight: 800, color: C.amber });
  });
  // particles
  const rr2 = rng(11);
  for (let k = 0; k < 40; k++) {
    const ph = rr2(), sy = CY - 150 + Math.floor(rr2() * 3) * 210, good = rr2() < .3;
    const u = ((t - T(66) + ph * 3) % 3) / 3; if (t < T(66) + 1) continue;
    let x, y; if (u < .5) { x = lerp(470, 1060, u * 2); y = lerp(sy, CY - 170, u * 2); } else { if (!good) continue; x = lerp(1060, 1600, (u - .5) * 2); y = lerp(CY + 200, CY + 30, (u - .5) * 2); }
    circle(x, y, good ? 12 : 8, good ? C.amber : 'rgba(157,176,204,.5)');
  }
  G(1600, CY + 30, B(t, T(66) + 6), 1, () => { iBulb(.9); txt('काम की बात', 0, 150, { size: 50, weight: 800, color: C.amber }); });
} });

// 14 CHAPTER 2 ----------------------------------------------------
S.push({ from: 67, draw(t) {
  const up = E(t, T(68) - .1, .6);
  G(0, -up * 170, 1, 1, () => chapter(t, 2, 'दूसरा तरीका', null, C.violet, 67));
  G(W / 2, CY + 260, 1, up, () => {
    G(-300, 0, B(t, T(68)), 1, () => { iCalendar(.8, '1', C.violet); txt('साल', 0, 120, { size: 40, font: BF, weight: 700 }); });
    txt('=', 0, 0, { size: 90, alpha: E(t, T(69), .3) });
    G(300, 0, B(t, T(69) + .3), 1, () => { iTrophyStar(1, C.amber); txt('1 स्किल', 0, 130, { size: 48, weight: 800, color: C.amber }); });
  });
} });

// 15 CALENDAR CHAOS -----------------------------------------------
S.push({ from: 70, draw(t) {
  title('एक साथ बहुत कुछ…', 140, t, T(70), { size: 70, weight: 800 });
  const days = ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र'];
  days.forEach((d, k) => G(W / 2 - 680 + k * 340, CY - 70, B(t, T(70) + .3 + k * .08), 1, () => { fillRR(-150, -70, 300, 500, 24, C.card); txt(d, 0, -20, { size: 48, weight: 800, color: C.muted }); }));
  const chips = [['कोडिंग', 0, T(71), C.sky], ['वीडियो एडिटिंग', 1, T(71) + 1.4, C.coral], ['इंग्लिश', 2, T(72) + .9, C.green], ['ट्रेडिंग', 3, T(72) + 2.4, C.amber], ['कोडिंग', 4, T(72) + 3.0, C.sky], ['इंग्लिश', 1, T(72) + 3.2, C.green], ['ट्रेडिंग', 0, T(72) + 3.4, C.amber]];
  chips.forEach(([s, d, t0, col], k) => { const row = chips.slice(0, k).filter(c => c[1] === d).length; G(W / 2 - 680 + d * 340 + Math.sin(t * 6 + k) * 3 * (k > 3), CY + 60 + row * 110, B(t, t0), 1, () => pill(s, 0, 0, { size: s.length > 8 ? 30 : 38, bg: col, color: '#0B1322', pad: 18 })); });
} });

// 16 COURSES ------------------------------------------------------
S.push({ from: 73, draw(t) {
  G(W / 2, 140, B(t, T(73)), 1, () => pill('3 महीने बाद', 0, 0, { size: 52, bg: C.card2, border: C.violet }));
  const cs = [['कोडिंग', C.sky, .28], ['वीडियो एडिटिंग', C.coral, .35], ['इंग्लिश', C.green, .2], ['ट्रेडिंग', C.amber, .15]];
  const drain = E(t, T(75) + .8, 1);
  cs.forEach(([s, col, v], k) => G(W / 2 - 660 + k * 440, CY - 30, B(t, T(73) + .4 + k * .2), 1, () => {
    card(0, 0, 380, 340, {}); fillRR(-190, -170, 380, 90, 28, col); ctx.fillStyle = col; ctx.fillRect(-190, -110, 380, 30);
    txt('कोर्स', 0, -125, { size: 40, weight: 800, color: '#0B1322' }); txt(s, 0, -20, { size: s.length > 8 ? 42 : 52, weight: 800 });
    fillRR(-150, 60, 300, 26, 13, '#0E1830'); fillRR(-150, 60, 300 * v * E(t, T(73) + 1, 1) * (1 - drain * .6), 26, 13, col);
    txt(Math.round(v * 100 * (1 - drain * .6)) + '%', 0, 120, { size: 40, font: BF, color: C.muted });
    if (t > T(76)) G(130, -120, B(t, T(76) + k * .15), 1, () => { circle(0, 0, 34, C.coral); cross(0, 0, 28, '#0B1322', E(t, T(76) + .2 + k * .15, .3), 7); });
  }));
  G(W / 2, CY + 270, B(t, T(74)), win(t, T(74), null), () => { card(0, 0, 1100, 130, { border: C.amber }); txt('इनमें से कौन-सा काम आप ख़ुद कर सकते हैं?', 0, 4, { size: 50, weight: 800, color: C.amber }); });
} });

// 17 SKILL LIST ---------------------------------------------------
S.push({ from: 77, draw(t) {
  const pw = 760, ph = 760, px = 560, py = CY;
  const slide = E(t, T(79) - .2, .6);
  G(px, py + (1 - E(t, T(77), .6)) * 600, 1, 1, () => {
    iPaper(pw, ph);
    txt('मेरी स्किल्स', -pw / 2 + 120, -ph / 2 + 60, { size: 54, weight: 800, color: '#1B2235', align: 'left' });
    const L = ['कोडिंग', 'वीडियो एडिटिंग', 'इंग्लिश', 'ट्रेडिंग', 'डिज़ाइन', 'पब्लिक स्पीकिंग'];
    const pick = 1, moved = E(t, T(83) + .3, 1.0);
    L.forEach((s, k) => {
      const t0 = T(78) + .2 + k * .45, y = -ph / 2 + 145 + k * 70 + 35 - 6;
      const isP = k === pick;
      let dx = 0, dy = 0, a = 1;
      if (!isP && moved > 0) { dx = moved * (1250 - px + 0) ; dy = moved * (CY + 200 - py - y + (k > 1 ? k - 1 : k) * 28 - 60); a = 1 - moved * .25; }
      G(dx, dy, 1 - moved * .4 * !isP, a, () => {
        txt(typed(s, P(t, t0, .4)), -pw / 2 + 120, y, { size: 46, align: 'left', color: isP && t > T(82) ? '#0B1322' : '#2A3650', font: BF, weight: 700 });
        if (isP && t > T(82)) { const w = tw(s, 46, 700, BF); ctx.save(); ctx.beginPath(); ctx.ellipse(-pw / 2 + 120 + w / 2, y, w / 2 + 40, 44, -.03, 0, Math.PI * 2 * E(t, T(82), .6)); ctx.strokeStyle = C.coral; ctx.lineWidth = 7; ctx.stroke(); ctx.restore(); }
      });
    });
    if (t > T(82)) G(pw / 2 - 90, -ph / 2 + 145 + pick * 70 + 29, B(t, T(82) + .4), 1, () => iTrophyStar(.5, C.amber));
  });
  // question card
  G(1380, CY - 120, B(t, T(79)), win(t, T(79), T(82) + .2), () => {
    card(0, 0, 820, 420, { border: C.amber });
    txt('अगले 12 महीने', 0, -120, { size: 56, weight: 800, color: C.amber });
    txt('सिर्फ़ 1 स्किल', 0, -30, { size: 72, weight: 800, alpha: E(t, T(80) + 1, .4) });
    txt('सबसे बड़ा फ़र्क किससे?', 0, 90, { size: 54, font: BF, weight: 700, color: C.teal, alpha: E(t, T(81), .4) });
  });
  // later box
  G(1380, CY + 150, B(t, T(83)), win(t, T(83), null), () => {
    fillRR(-260, -40, 520, 260, 24, '#6B4A2B'); fillRR(-280, -70, 560, 60, 14, '#8A6238');
    txt('बाद में', 0, 110, { size: 60, weight: 800, color: '#F7E7B4' });
  });
  G(1380, CY - 120, B(t, T(84)), win(t, T(84), null), () => pill('संभालकर रखिए ✓', 0, 0, { size: 50, bg: C.green, color: '#0B1322' }));
} });

// 18 CHAPTER 3 ----------------------------------------------------
S.push({ from: 85, draw(t) {
  G(0, 0, 1, 1, () => chapter(t, 3, 'तीसरा तरीका', 'सिर्फ़ एक सवाल', C.amber, 85));
} });

// 19 MECHANIC -----------------------------------------------------
S.push({ from: 87, draw(t) {
  title('एक मैकेनिक की तरह सोचिए', 140, t, T(87), { size: 66, weight: 800 });
  const bx = 600, by = CY + 40;
  G(bx, by, B(t, T(88)), 1, () => {
    const sh = t < T(88) + 3 ? Math.sin(t * 50) * 3 * (t > T(88) + 1.5) : 0;
    G(sh, 0, 1, 1, () => iBike(2.2, C.coral, 0));
    if (t > T(88) + 1.6 && t < T(88) + 3.4) for (let k = 0; k < 3; k++) { const u = ((t * 1.3 + k * .33) % 1); circle(-260 - u * 120, 40 - u * 80, 14 + u * 20, `rgba(160,170,190,${.5 * (1 - u)})`); }
    G(0, -230, B(t, T(88) + 1.5), win(t, T(88) + 1.5, T(89)), () => pill('स्टार्ट नहीं हो रही', 0, 0, { size: 44, bg: C.coral, color: '#0B1322' }));
  });
  G(bx - 20 + Math.sin(t * 2) * 30, by + 10, B(t, T(88) + 4.5), win(t, T(88) + 4.5, T(89) + .5), () => { iMagnifier(1.3, C.amber); txt('दिक्कत कहाँ है?', 0, -130, { size: 48, weight: 800, color: C.amber }); });
  G(bx + 360, by - 210, B(t, T(88) + 4), 1, () => iWrench(.8));
  G(1400, CY + 20, B(t, T(89)), 1, () => {
    const op = E(t, T(89) + .6, .8);
    iBook(1.8, C.violet, op);
    if (op > .9) { const pp = .5 + .5 * Math.sin(t * 5); strokeRR(10, -150, 240, 110, 12, C.amber, 6 + 3 * pp); fillRR(10, -150, 240, 110, 12, 'rgba(255,181,71,.18)'); }
    txt('मैनुअल', 0, -220, { size: 56, weight: 800 });
    G(0, 230, 1, E(t, T(89) + 2, .4), () => pill('सिर्फ़ ज़रूरी हिस्सा', 0, 0, { size: 46, bg: C.amber, color: '#0B1322' }));
  });
} });

// 20 THE QUESTION -------------------------------------------------
S.push({ from: 90, draw(t) {
  const ic = [[() => iThumb(260, 160, C.sky), 'ट्यूटोरियल', T(90) + 1.6], [() => iMic(.75, C.amber), 'पॉडकास्ट', T(90) + 2.4], [() => G(0, 0, .3, 1, () => iPhone({ content: (w, h) => iReel(w, h, '#FF7AB6', '#8B7CF6', '') })), 'रील', T(90) + 3.0]];
  const up = E(t, T(91) - .1, .6);
  ic.forEach(([fn, s, t0], k) => G(W / 2 - 500 + k * 500, lerp(CY - 40, 200, up), B(t, t0) * lerp(1, .65, up), 1, () => { fn(); txt(s, 0, 140, { size: 48, font: BF, weight: 700 }); }));
  G(W / 2, CY + 150, B(t, T(91)), up, () => {
    ctx.save(); ctx.shadowColor = C.amber; ctx.shadowBlur = 40 + 20 * Math.sin(t * 3); fillRR(-760, -150, 1520, 300, 40, '#1E2D4F'); ctx.restore();
    strokeRR(-760, -150, 1520, 300, 40, C.amber, 6);
    txt('खोलने से पहले पूछिए', 0, -70, { size: 46, font: BF, weight: 700, color: C.muted });
    txt('“इससे मेरी कौन-सी समस्या हल होगी?”', 0, 30, { size: 74, weight: 800, color: C.amber, alpha: E(t, T(92), .4) });
  });
} });

// 21 EDITING EXAMPLE ----------------------------------------------
S.push({ from: 93, draw(t) {
  const fix = E(t, T(98) + .4, 1.2);
  // editor window
  G(W / 2 - 200, CY - 20, B(t, T(93)), 1, () => {
    card(0, 0, 1180, 560, { bg: '#121C30', r: 24 }); fillRR(-590, -280, 1180, 60, 24, '#1C2A45'); ctx.fillStyle = '#1C2A45'; ctx.fillRect(-590, -240, 1180, 20);
    [C.coral, C.amber, C.green].forEach((c, k) => circle(-550 + k * 34, -250, 10, c));
    txt('मेरी रिकॉर्डिंग', 0, -248, { size: 32, font: BF, weight: 700, color: C.muted });
    fillRR(-560, -190, 1120, 300, 16, '#0C1424');
    G(0, -40, 1, 1, () => iWave(1060, 250, t, (t > T(94) ? 1 : 0) * (1 - fix * .9), C.teal, 1));
    // playhead
    const ph = ((t - T(93)) * .12) % 1; line(-530 + ph * 1060, -180, -530 + ph * 1060, 100, C.amber, 4);
    fillRR(-560, 140, 1120, 40, 12, '#1C2A45'); fillRR(-560, 140, 380, 40, 12, C.violet); fillRR(-170, 140, 300, 40, 12, C.sky);
    if (fix > .5) G(480, -230, B(t, T(98) + 1), 1, () => pill('आवाज़ साफ़ ✓', 0, 0, { size: 34, bg: C.green, color: '#0B1322' }));
  });
  G(1580, CY - 170, B(t, T(94)), win(t, T(94), null), () => { iFan(1, t * (12 - 11 * fix)); txt('पंखे की आवाज़', 0, 140, { size: 42, font: BF, weight: 700, color: fix > .5 ? C.muted : C.coral }); if (fix > .3) cross(80, -80, 50, C.coral, E(t, T(98) + .6, .4), 9); });
  // full course vs one video
  G(1580, CY + 200, B(t, T(95)), win(t, T(95), T(96) + .3), () => { card(0, 0, 400, 180, {}); txt('पूरा कोर्स', 0, -30, { size: 46, weight: 800 }); txt('40 लेसन', 0, 30, { size: 36, font: BF, color: C.muted }); if (t > T(95) + 1.5) cross(0, 0, 120, C.coral, E(t, T(95) + 1.5, .4), 10); });
  G(1580, CY + 200, B(t, T(96)), win(t, T(96), null), () => { card(0, 0, 440, 180, { border: C.amber }); txt('1 वीडियो', 0, -30, { size: 50, weight: 800, color: C.amber }); txt('आवाज़ कम कैसे करें', 0, 32, { size: 36, font: BF, weight: 600 }); });
} });

// 22 RELAX --------------------------------------------------------
S.push({ from: 99, draw(t) {
  const on = E(t, T(102) + .3, .5);
  G(W / 2 - 380, CY + 40, B(t, T(100)), 1, () => { iCouch(1.3); G(0, -150, .7, 1, () => iFace(80, 'calm', C.amber)); });
  G(W / 2 + 380, CY - 140, B(t, T(99)), 1, () => {
    txt('सीखना', -190, 0, { size: 52, weight: 800, color: on < .5 ? C.teal : C.muted, align: 'right' });
    iToggle(on, 0, 0, 1);
    txt('आराम', 190, 0, { size: 52, weight: 800, color: on > .5 ? C.violet : C.muted, align: 'left' });
  });
  G(W / 2 + 380, CY + 30, B(t, T(101)), win(t, T(101), T(102) + .2), () => pill('वो भी ठीक है ✓', 0, 0, { size: 56, bg: C.green, color: '#0B1322' }));
  G(W / 2 + 380, CY + 40, B(t, T(102) + .6), win(t, T(102) + .6, null), () => { card(0, 0, 640, 140, { border: C.violet }); txt('“अभी मैं आराम कर रहा हूँ”', 0, 4, { size: 48, weight: 700, color: C.violet }); });
  G(W / 2 + 380, CY + 230, B(t, T(103)), win(t, T(103), null), () => { G(-230, 0, .4, 1, () => iClock(100, E(t, T(103), 1.5), C.violet)); txt('आधे घंटे बाद: कोई पछतावा नहीं', 30, 4, { size: 40, font: BF, weight: 700, align: 'left' }); });
} });

// 23 THREE LINES --------------------------------------------------
S.push({ from: 104, draw(t) {
  const pw = 1300, ph = 700;
  G(W / 2, CY + 30 + (1 - E(t, T(104) + .2, .7)) * 700, 1, 1, () => {
    iPaper(pw, ph);
    txt('3 लाइनें', 0, -ph / 2 + 58, { size: 58, weight: 800, color: '#1B2235' });
    const L = [['1', '3 साल बाद मैं कैसा इंसान बनना चाहता हूँ?', T(108), C.teal], ['2', 'अगले 12 महीनों की सबसे ज़रूरी स्किल कौन-सी है?', T(110), C.violet], ['3', 'इसी हफ़्ते उस स्किल से कौन-सी समस्या हल करूँगा?', T(113), C.amber]];
    L.forEach(([n, s, t0], k) => {
      const y = -ph / 2 + 185 + k * 175;
      G(-pw / 2 + 150, y, B(t, T([107, 109, 112][k])), 1, () => { circle(0, 0, 40, n === '1' ? C.teal : n === '2' ? C.violet : C.amber); txt(n, 0, 5, { size: 50, weight: 800, color: '#0B1322' }); });
      const dur = k === 2 ? EN(114) - T(113) : EN(k ? 111 : 108) - t0;
      txt(typed(s, P(t, t0, Math.max(1, dur * .85))), -pw / 2 + 220, y + 4, { size: 48, align: 'left', color: '#1B2235', font: BF, weight: 700 });
      if (t > T(115) + .3 + k * .3) check(pw / 2 - 80, y, 50, C.green, E(t, T(115) + .3 + k * .3, .35), 10);
    });
  });
  G(W / 2, 75, 1, E(t, T(115), .4), () => {
    pill('इस हफ़्ते: क्या सीखना है', -310, 0, { size: 40, bg: C.teal, color: '#0B1322' });
    pill('+ सीखकर क्या करना है', 310, 0, { size: 40, bg: C.amber, color: '#0B1322', alpha: 1 });
  });
} });

// 24 TOMORROW -----------------------------------------------------
S.push({ from: 117, draw(t) {
  G(W / 2 + 260, lerp(CY + 220, CY - 200, E(t, T(117), 1.6)), 1, win(t, T(117), null) * .9, () => iSun(70));
  G(W / 2, CY + 20, B(t, T(117)) * 1.1, 1, () => iPhone({ content: (w, h) => {
    const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#2A3E6B'); g.addColorStop(1, '#F29B5B'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
    txt('कल', 0, -170, { size: 44, font: BF, weight: 700, color: '#FFE3C4' }); txt('7:00', 0, -100, { size: 96, weight: 800 });
    const blur = E(t, T(118) + .3, .6);
    G(0, 80, 1, blur, () => { for (let k = 0; k < 3; k++) fillRR(-110, -40 + k * 70, 220, 54, 14, 'rgba(255,255,255,.25)'); });
  } }));
  G(W / 2 + 430, CY - 180, B(t, T(119) + .3), win(t, T(119) + .3, null), () => {
    fillRR(-260, -90, 520, 180, 40, C.amber); ctx.beginPath(); ctx.moveTo(-200, 80); ctx.lineTo(-260, 150); ctx.lineTo(-130, 85); ctx.fillStyle = C.amber; ctx.fill();
    txt('मेरा सवाल पहले', 0, 6, { size: 56, weight: 800, color: '#0B1322' });
  });
  G(W / 2 - 470, CY - 40, B(t, T(119) + 1.2), win(t, T(119) + 1.2, null), () => { circle(0, 0, 90, 'rgba(46,196,182,.18)'); txt('?', 0, 10, { size: 140, weight: 800, color: C.teal }); });
} });

// 25 COMMENT ------------------------------------------------------
S.push({ from: 120, draw(t) {
  title('कमेंट में लिखिए', 170, t, T(120), { size: 74, weight: 800 });
  G(W / 2, CY + 40, B(t, T(120) + .2), 1, () => {
    card(0, 0, 1200, 260, { bg: '#F5F1E8', r: 30 });
    circle(-500, -40, 50, C.teal); G(-500, -30, .55, 1, () => iPerson(1, '#0B1322'));
    txt('आप', -420, -70, { size: 38, align: 'left', color: '#5A6A88', font: BF, weight: 700 });
    const s = 'मेरी एक स्किल: वीडियो एडिटिंग', p = P(t, T(120) + 1, 2.2);
    txt(typed(s, p) + (Math.floor(t * 2.2) % 2 ? '|' : ''), -420, 0, { size: 52, align: 'left', color: '#1B2235', font: BF, weight: 700 });
    fillRR(-420, 60, 960, 3, 2, '#C9D3E3');
    G(420, 95, B(t, T(121) + .5), 1, () => pill('कमेंट करें', 0, 0, { size: 36, bg: C.sky, color: '#0B1322' }));
  });
} });

// 26 NEXT VIDEO + END CARD ---------------------------------------
S.push({ from: 122, draw(t) {
  const end = E(t, VO_END + .2, .8);
  G(W / 2, CY, 1, 1 - end, () => {
    pill('अगली वीडियो में', 0, -330, { size: 46, bg: C.violet, color: '#0B1322' });
    G(0, 0, 1, 1, () => {
      line(-600, 230, 600, 230, '#5A6A88', 6); line(-600, 230, -600, -230, '#5A6A88', 6);
      txt('याद', -650, -200, { size: 38, font: BF, color: C.muted, align: 'right' }); txt('समय →', 600, 280, { size: 38, font: BF, color: C.muted, align: 'right' });
      G(0, 0, 1, 1, () => iCurve(1200, 440, E(t, T(123) - .3, 1.6), C.coral, 'forget'));
      G(0, 0, 1, 1, () => iCurve(1200, 440, E(t, T(124) + .3, 2.2), C.green, 'keep'));
      G(300, -40, B(t, T(123) + .6), win(t, T(123) + .6, null), () => pill('याद क्यों नहीं रहता?', 0, 0, { size: 40, bg: C.coral, color: '#0B1322' }));
      G(330, -260, B(t, T(124) + 1.5), 1, () => pill('लंबे समय तक याद', 0, 0, { size: 40, bg: C.green, color: '#0B1322' }));
    });
  });
  // end card: leaves the right side free for YouTube end-screen elements
  G(560, CY - 20, 1, end, () => {
    txt('देखने के लिए शुक्रिया', 0, -110, { size: 76, weight: 800 });
    txt('आज की 3 लाइनें ज़रूर लिखिए', 0, 0, { size: 48, font: BF, weight: 700, color: C.amber });
    G(0, 120, 1, 1, () => { pill('1 बनना क्या है', -0, 0, { size: 34, bg: C.card2, border: C.teal }); });
    G(0, 200, 1, 1, () => { pill('2 एक स्किल', 0, 0, { size: 34, bg: C.card2, border: C.violet }); });
    G(0, 280, 1, 1, () => { pill('3 एक सवाल', 0, 0, { size: 34, bg: C.card2, border: C.amber }); });
  });
} });

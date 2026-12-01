// ---------- compositor ----------
let grid;
function makeGrid() {
  grid = document.createElement('canvas'); grid.width = W; grid.height = H;
  const g = grid.getContext('2d'); g.fillStyle = 'rgba(157,176,204,.07)';
  for (let y = 20; y < H; y += 48) for (let x = 20; x < W; x += 48) { g.beginPath(); g.arc(x, y, 2, 0, Math.PI * 2); g.fill(); }
}
function background(t) {
  const g = ctx.createRadialGradient(W * .5, H * .38, 80, W * .5, H * .5, W * .75);
  g.addColorStop(0, C.bg2); g.addColorStop(1, C.bg1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const blobs = [[C.violet, .13, 0], [C.teal, .1, 2], [C.amber, .07, 4]];
  blobs.forEach(([col, a, ph]) => {
    const x = W * (.5 + .38 * Math.sin(t * .05 + ph)), y = H * (.5 + .3 * Math.cos(t * .043 + ph * 1.3));
    const rg = ctx.createRadialGradient(x, y, 0, x, y, 520); rg.addColorStop(0, col + Math.round(a * 255).toString(16).padStart(2, '0')); rg.addColorStop(1, col + '00');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  });
  ctx.drawImage(grid, ((t * 6) % 48) - 48, 0);
}
function sceneStart(k) { return k === 0 ? 0 : T(S[k].from) - .3; }
function hud(t) {
  let lab = null, col = C.teal, from = 0;
  const ci = MAP.findIndex((m, i) => i === MAP.length - 1 || MAP[i + 1].ns - .3 > t);
  if (ci >= 46 && ci < 67) { lab = 'तरीका 1 · बनना क्या है'; col = C.teal; from = T(46); }
  else if (ci >= 68 && ci < 85) { lab = 'तरीका 2 · एक स्किल'; col = C.violet; from = T(68); }
  else if (ci >= 87 && ci < 104) { lab = 'तरीका 3 · एक सवाल'; col = C.amber; from = T(87); }
  if (!lab) return;
  const a = E(t, from, .5);
  G(70, 62, 1, a * .95, () => {
    const w = tw(lab, 30, 700, HF) + 64;
    fillRR(0, -26, w, 52, 26, 'rgba(11,19,34,.7)'); strokeRR(0, -26, w, 52, 26, col, 2.5);
    circle(26, 0, 8, col); txt(lab, 44, 3, { size: 30, align: 'left', color: C.text, weight: 700 });
  });
}
function captions(t) {
  const c = CUES.find(c => t >= c.s - .05 && t < c.e + .12);
  if (!c) return;
  const a = Math.min(E(t, c.s - .05, .12), 1 - E(t, c.e, .12));
  const size = 46, w = tw(c.t, size, 600, BF) + 70, y = 992;
  G(W / 2, y, 1, a, () => {
    fillRR(-w / 2, -40, w, 80, 22, 'rgba(6,10,20,.78)');
    txt(c.t, 0, 3, { size, font: BF, weight: 600, color: '#FFFFFF' });
  });
}
function renderFrame(t) {
  ctx.save(); ctx.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0);
  background(t);
  let k = 0; for (let i = 0; i < S.length; i++) if (t >= sceneStart(i)) k = i;
  const st = sceneStart(k), p = k > 0 ? eio(P(t, st, .5)) : 1;
  if (p < 1 && k > 0) { ctx.save(); ctx.globalAlpha = 1 - p; S[k - 1].draw(t); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = p; const s = lerp(1.04, 1, p); ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.translate(-W / 2, -H / 2); S[k].draw(t); ctx.restore();
  // vignette
  const v = ctx.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, H * 1.05); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.35)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  hud(t); captions(t);
  // global fade in/out
  const fo = Math.max(1 - P(t, 0, .35), P(t, TOTAL - 1.2, 1.2));
  if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}

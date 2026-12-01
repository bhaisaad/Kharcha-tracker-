// ---------- vertical Shorts compositor (1080x1920) ----------
const VW = 1080, VH = 1920, SP = 1.08;
let LAND, lctx, VC, vctx, WORDS, CFG;
const PANEL_Y = 900, CROP_W = 1350, PANEL_H = Math.round(1080 * VW / CROP_W);

function landFrame(t, lockK = -1) {
  setCtx(lctx); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  background(t);
  let k = 0; for (let i = 0; i < S.length; i++) if (t >= sceneStart(i)) k = i;
  let p = k > 0 ? eio(P(t, sceneStart(k), .45)) : 1;
  if (lockK >= 0 && k < lockK) { k = lockK; p = 1; } else if (lockK >= 0 && k === lockK) p = 1;
  if (p < 1 && k > 0) { ctx.save(); ctx.globalAlpha = 1 - p; S[k - 1].draw(t); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = p; S[k].draw(t); ctx.restore();
  ctx.restore();
}
function vtxt(s, x, y, size, col, o = {}) {
  txt(s, x, y, Object.assign({ size, weight: 800, color: col, stroke: o.stroke ?? Math.round(size * .17), strokeCol: '#04060C', font: '"Baloo 2", "Mukta", sans-serif' }, o));
}
function renderShort(tt) {
  const c = CFG, dur = (c.e - c.s) / SP, t = c.s + tt * SP;
  let lk = 0; for (let i = 0; i < S.length; i++) if (S[i].from <= c.a) lk = i;
  landFrame(t, t < T(c.a) + .5 ? lk : -1);
  setCtx(vctx); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  // background
  const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#0B1322'); g.addColorStop(.5, '#14223C'); g.addColorStop(1, '#0B1322');
  ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  const gl = ctx.createRadialGradient(VW / 2, PANEL_Y, 100, VW / 2, PANEL_Y, 900); gl.addColorStop(0, 'rgba(139,124,246,.22)'); gl.addColorStop(1, 'rgba(139,124,246,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, VW, VH);
  // scene panel with punch-in zoom on every new line + slow drift
  let punch = 0; for (const s0 of c.starts) if (t >= s0) punch = Math.max(punch, .045 * Math.exp(-(t - s0) / .3));
  const zoom = 1 + .025 * Math.sin(tt * .5) + punch + .04;
  const sw = CROP_W / zoom, sh = 1080 / zoom, sx = 960 - sw / 2 + Math.sin(tt * .35) * 18, sy = 540 - sh / 2;
  ctx.drawImage(LAND, sx, sy, sw, sh, 0, PANEL_Y - PANEL_H / 2, VW, PANEL_H);
  for (const [y0, y1] of [[PANEL_Y - PANEL_H / 2, PANEL_Y - PANEL_H / 2 + 90], [PANEL_Y + PANEL_H / 2, PANEL_Y + PANEL_H / 2 - 90]]) {
    const fg = ctx.createLinearGradient(0, y0, 0, y1); fg.addColorStop(0, '#13213A'); fg.addColorStop(1, 'rgba(19,33,58,0)'); ctx.fillStyle = fg; ctx.fillRect(0, Math.min(y0, y1), VW, 90);
  }
  // progress bar
  fillRR(0, 0, VW, 14, 0, 'rgba(255,255,255,.12)'); fillRR(0, 0, VW * cl(tt / dur), 14, 0, C.amber);
  // hook (visible from frame 0) -> title chip -> CTA
  const hookEnd = 2.6, ctaStart = dur - 3.2;
  if (tt < hookEnd + .3) {
    const a = 1 - E(tt, hookEnd, .3), s = lerp(.88, 1, back(cl((tt + .12) / .3)));
    G(VW / 2, 330, s, a, () => { vtxt(c.hook[0], 0, -70, 96, '#FFFFFF'); vtxt(c.hook[1], 0, 60, 104, C.amber); }, Math.sin(tt * 12) * .012 * (1 - cl(tt / .6)));
  } else if (tt < ctaStart) {
    G(VW / 2, 330, B(tt, hookEnd, .4), E(tt, hookEnd, .3), () => {
      const w = tw(c.title, 64, 800) + 90;
      fillRR(-w / 2, -55, w, 110, 55, 'rgba(255,181,71,.16)'); strokeRR(-w / 2, -55, w, 110, 55, C.amber, 4);
      vtxt(c.title, 0, 6, 64, '#FFFFFF', { stroke: 0 });
    });
  } else {
    G(VW / 2, 330, B(tt, ctaStart, .45), 1, () => {
      fillRR(-400, -70, 800, 140, 70, C.amber);
      txt('पूरी वीडियो देखें', -40, 6, { size: 62, weight: 800, color: '#0B1322' }); G(270, 4 + Math.sin(tt * 8) * 8, 1, 1, () => arrow(0, -30, 0, 30, '#0B1322', 12));
    }, Math.sin(tt * 6) * .02);
  }
  // word-highlight captions
  const cur = WORDS.find(w => t >= w.s && t < w.e) || WORDS.filter(w => w.s <= t && w.s >= c.s).pop();
  if (cur && t <= c.e - .2) {
    const grp = WORDS.filter(w => w.g === cur.g), size = 84;
    const gs = grp[0].s, sc = lerp(.82, 1, back(cl((t - gs) / .2)));
    // line wrap
    const lines = [[]]; let lw = 0; const space = tw(' ', size, 800);
    for (const w of grp) { const ww = tw(w.w, size, 800); if (lw + ww > 820 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(w); lw += ww + space; }
    G(520, 1500, sc, 1, () => {
      lines.forEach((ln, li) => {
        const total = ln.reduce((a, w) => a + tw(w.w, size, 800), 0) + space * (ln.length - 1);
        let x = -total / 2; const y = (li - (lines.length - 1) / 2) * 105;
        for (const w of ln) {
          const ww = tw(w.w, size, 800), act = w === cur || (t >= w.s && t < w.e);
          vtxt(w.w, x + ww / 2, y, size, act ? C.amber : '#FFFFFF', { glow: act ? 'rgba(255,181,71,.6)' : null, glowB: 25 });
          x += ww + space;
        }
      });
    });
  }
  ctx.restore();
}

// ---------- core helpers ----------
const W = 1920, H = 1080;
const C = {
  bg1: '#0B1322', bg2: '#13213A', card: '#1A2A47', card2: '#22365A', line: '#2C4570',
  text: '#F5F1E8', muted: '#9DB0CC', amber: '#FFB547', teal: '#2EC4B6', coral: '#FF6B6B',
  violet: '#8B7CF6', green: '#5BD68A', sky: '#5AA9FF', pink: '#FF7AB6'
};
const HF = '"Baloo 2", "Mukta", sans-serif';
const BF = '"Mukta", sans-serif';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const eo = x => 1 - Math.pow(1 - cl(x), 3);
const eio = x => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const back = x => { x = cl(x); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const P = (t, s, d = .5) => cl((t - s) / d);
const E = (t, s, d = .5) => eo(P(t, s, d));
const B = (t, s, d = .55) => back(P(t, s, d));
// visibility window: fade in at a, fade out at b
const win = (t, a, b, fi = .35, fo = .3) => Math.min(eo(P(t, a, fi)), b == null ? 1 : 1 - eo(P(t, b - fo, fo)));
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

let ctx;
function setCtx(c) { ctx = c; }
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function fillRR(x, y, w, h, r, col) { rr(x, y, w, h, r); ctx.fillStyle = col; ctx.fill(); }
function strokeRR(x, y, w, h, r, col, lw) { rr(x, y, w, h, r); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); }
function circle(x, y, r, col) { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); }
function ring(x, y, r, col, lw, a0 = -Math.PI / 2, frac = 1) { ctx.beginPath(); ctx.arc(x, y, r, a0, a0 + Math.PI * 2 * frac); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.stroke(); }
function line(x1, y1, x2, y2, col, lw, cap = 'round') { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = cap; ctx.stroke(); }
function txt(s, x, y, o = {}) {
  const size = o.size || 48, weight = o.weight || 700, fam = o.font || HF;
  ctx.font = `${weight} ${size}px ${fam}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle';
  ctx.globalAlpha *= (o.alpha == null ? 1 : o.alpha);
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = o.glowB || 30; }
  if (o.stroke) { ctx.lineWidth = o.stroke; ctx.strokeStyle = o.strokeCol || '#000'; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); }
  ctx.fillStyle = o.color || C.text; ctx.fillText(s, x, y);
  ctx.shadowBlur = 0;
}
function tw(s, size, weight = 700, fam = HF) { ctx.font = `${weight} ${size}px ${fam}`; return ctx.measureText(s).width; }
// draw group with transform + alpha
function G(x, y, s, a, fn, rot = 0) {
  if (a <= 0.001 || s <= 0.001) return;
  ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= cl(a); fn(); ctx.restore();
}
// typed text reveal (by grapheme clusters)
const seg = new Intl.Segmenter('hi', { granularity: 'grapheme' });
function typed(s, p) { const g = [...seg.segment(s)].map(x => x.segment); return g.slice(0, Math.round(g.length * cl(p))).join(''); }

// pill label
function pill(s, x, y, o = {}) {
  const size = o.size || 40, pad = o.pad || 28, h = size * 1.55;
  const w = tw(s, size, o.weight || 700, o.font || HF) + pad * 2 + (o.icon ? h * .75 : 0);
  fillRR(x - w / 2, y - h / 2, w, h, h / 2, o.bg || C.card);
  if (o.border) strokeRR(x - w / 2, y - h / 2, w, h, h / 2, o.border, 3);
  let tx = x;
  if (o.icon) { o.icon(x - w / 2 + pad + h * .3, y, h * .32); tx += h * .37; }
  txt(s, tx, y + size * .06, { size, color: o.color || C.text, weight: o.weight || 700, font: o.font });
  return w;
}
function card(x, y, w, h, o = {}) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
  fillRR(x - w / 2, y - h / 2, w, h, o.r || 28, o.bg || C.card);
  ctx.restore();
  if (o.border) strokeRR(x - w / 2, y - h / 2, w, h, o.r || 28, o.border, o.lw || 3);
}
function arrow(x1, y1, x2, y2, col, lw = 8, p = 1) {
  const x = lerp(x1, x2, p), y = lerp(y1, y2, p);
  line(x1, y1, x, y, col, lw);
  if (p > .15) { const a = Math.atan2(y2 - y1, x2 - x1), hs = lw * 2.6; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * hs * .4, y + Math.sin(a) * hs * .4); ctx.lineTo(x - Math.cos(a - .55) * hs, y - Math.sin(a - .55) * hs); ctx.lineTo(x - Math.cos(a + .55) * hs, y - Math.sin(a + .55) * hs); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
}
function check(x, y, s, col, p = 1, lw = 10) {
  ctx.beginPath(); const pts = [[-.5, 0], [-.15, .35], [.55, -.4]];
  const L1 = Math.hypot(.35, .35), L2 = Math.hypot(.7, .75), tot = L1 + L2, d = p * tot;
  ctx.moveTo(x + pts[0][0] * s, y + pts[0][1] * s);
  if (d <= L1) { const f = d / L1; ctx.lineTo(x + lerp(pts[0][0], pts[1][0], f) * s, y + lerp(pts[0][1], pts[1][1], f) * s); }
  else { ctx.lineTo(x + pts[1][0] * s, y + pts[1][1] * s); const f = (d - L1) / L2; ctx.lineTo(x + lerp(pts[1][0], pts[2][0], f) * s, y + lerp(pts[1][1], pts[2][1], f) * s); }
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}
function cross(x, y, s, col, p = 1, lw = 10) {
  const a = cl(p * 2), b = cl(p * 2 - 1);
  line(x - s / 2, y - s / 2, x - s / 2 + s * a, y - s / 2 + s * a, col, lw);
  if (b > 0) line(x + s / 2, y - s / 2, x + s / 2 - s * b, y - s / 2 + s * b, col, lw);
}

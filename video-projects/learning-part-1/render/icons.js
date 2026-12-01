// ---------- original vector illustrations (all drawn in code) ----------
// Each icon draws centred at (0,0) in a ~200px box unless noted; use G() to place/scale.

function iPhone(o = {}) { // 300x600 phone, screen content callback
  const w = 300, h = 600;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20;
  fillRR(-w / 2, -h / 2, w, h, 46, '#0A0F1A'); ctx.restore();
  strokeRR(-w / 2, -h / 2, w, h, 46, '#3A4F75', 5);
  ctx.save(); rr(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 34); ctx.clip();
  ctx.fillStyle = o.screen || '#101B2E'; ctx.fillRect(-w / 2, -h / 2, w, h);
  if (o.content) o.content(w - 28, h - 28);
  ctx.restore();
  fillRR(-40, -h / 2 + 24, 80, 18, 9, '#0A0F1A');
}
function iSun(r = 80, col = C.amber) {
  for (let k = 0; k < 3; k++) circle(0, 0, r * (1.9 - k * .3), `rgba(255,181,71,${.05 + k * .04})`);
  circle(0, 0, r, col);
}
function iMoon(r = 60) {
  ctx.save(); ctx.beginPath(); ctx.rect(-r * 3, -r * 3, r * 6, r * 6); ctx.arc(r * .45, -r * .3, r * .85, 0, Math.PI * 2); ctx.clip('evenodd');
  circle(0, 0, r * 1.6, 'rgba(247,231,180,.08)'); circle(0, 0, r, '#F7E7B4'); ctx.restore();
}
function iPlay(s = 40, col = '#fff') { ctx.beginPath(); ctx.moveTo(-s * .4, -s * .5); ctx.lineTo(s * .55, 0); ctx.lineTo(-s * .4, s * .5); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
function iReel(w, h, c1, c2, label) { // a reel card inside phone
  const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  circle(0, -20, 46, 'rgba(255,255,255,.22)'); G(4, -20, 1, 1, () => iPlay(40));
  fillRR(-w / 2 + 22, h / 2 - 120, 150, 16, 8, 'rgba(255,255,255,.75)');
  fillRR(-w / 2 + 22, h / 2 - 92, 110, 14, 7, 'rgba(255,255,255,.45)');
  if (label) pill(label, -w / 2 + 70, -h / 2 + 60, { size: 24, pad: 14, bg: 'rgba(0,0,0,.35)' });
  // side icons
  for (let k = 0; k < 3; k++) circle(w / 2 - 34, h / 2 - 200 + k * 56, 16, 'rgba(255,255,255,.6)');
}
function iNews(w, h) {
  ctx.fillStyle = '#F2EEE6'; ctx.fillRect(-w / 2, -h / 2, w, h);
  fillRR(-w / 2 + 20, -h / 2 + 50, 90, 30, 6, C.coral); txt('ख़बर', -w / 2 + 65, -h / 2 + 66, { size: 22, color: '#fff' });
  fillRR(-w / 2 + 20, -h / 2 + 100, w - 40, 22, 6, '#24324D'); fillRR(-w / 2 + 20, -h / 2 + 132, w - 90, 22, 6, '#24324D');
  fillRR(-w / 2 + 20, -h / 2 + 180, w - 40, 170, 12, '#C8D3E6');
  for (let k = 0; k < 5; k++) fillRR(-w / 2 + 20, -h / 2 + 375 + k * 26, w - 40 - (k % 2) * 60, 12, 6, '#9AA8BF');
}
function iClock(r = 90, p = 0, col = C.amber) {
  circle(0, 0, r, C.card); ring(0, 0, r - 8, '#2E4672', 14); ring(0, 0, r - 8, col, 14, -Math.PI / 2, p);
}
function iFace(r = 90, mood = 'angry', col = C.coral) {
  circle(0, 0, r, col);
  const ey = -r * .15;
  circle(-r * .35, ey, r * .1, '#1B1B2B'); circle(r * .35, ey, r * .1, '#1B1B2B');
  if (mood === 'angry') {
    line(-r * .55, ey - r * .35, -r * .18, ey - r * .18, '#1B1B2B', r * .09); line(r * .55, ey - r * .35, r * .18, ey - r * .18, '#1B1B2B', r * .09);
    ctx.beginPath(); ctx.arc(0, r * .55, r * .35, Math.PI * 1.15, Math.PI * 1.85); ctx.strokeStyle = '#1B1B2B'; ctx.lineWidth = r * .09; ctx.stroke();
  } else if (mood === 'calm') {
    ctx.beginPath(); ctx.arc(0, r * .1, r * .4, Math.PI * .2, Math.PI * .8); ctx.strokeStyle = '#1B1B2B'; ctx.lineWidth = r * .08; ctx.stroke();
  } else if (mood === 'sad') {
    ctx.beginPath(); ctx.arc(0, r * .6, r * .32, Math.PI * 1.2, Math.PI * 1.8); ctx.strokeStyle = '#1B1B2B'; ctx.lineWidth = r * .08; ctx.stroke();
  }
}
function iPerson(s = 1, col = C.sky) { // ~ 120 tall
  circle(0, -45 * s, 24 * s, col);
  ctx.beginPath(); ctx.moveTo(-40 * s, 55 * s); ctx.quadraticCurveTo(-40 * s, -12 * s, 0, -12 * s); ctx.quadraticCurveTo(40 * s, -12 * s, 40 * s, 55 * s); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
}
function iBrain(s = 1, col = C.pink, lw = 10) {
  ctx.save(); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -150); ctx.bezierCurveTo(-60, -190, -150, -170, -170, -100); ctx.bezierCurveTo(-240, -80, -240, 20, -190, 50);
  ctx.bezierCurveTo(-210, 120, -130, 170, -70, 140); ctx.bezierCurveTo(-40, 180, 0, 170, 0, 140);
  ctx.moveTo(0, -150); ctx.bezierCurveTo(60, -190, 150, -170, 170, -100); ctx.bezierCurveTo(240, -80, 240, 20, 190, 50);
  ctx.bezierCurveTo(210, 120, 130, 170, 70, 140); ctx.bezierCurveTo(40, 180, 0, 170, 0, 140);
  ctx.moveTo(0, -150); ctx.lineTo(0, 140);
  ctx.moveTo(-170, -100); ctx.bezierCurveTo(-120, -90, -100, -50, -110, -10);
  ctx.moveTo(170, -100); ctx.bezierCurveTo(120, -90, 100, -50, 110, -10);
  ctx.moveTo(-190, 50); ctx.bezierCurveTo(-140, 40, -110, 70, -100, 100);
  ctx.moveTo(190, 50); ctx.bezierCurveTo(140, 40, 110, 70, 100, 100);
  ctx.stroke(); ctx.restore();
}
function iEye(s = 1, col = C.teal, p = 1) {
  ctx.save(); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-100, 0); ctx.quadraticCurveTo(0, -80 * p, 100, 0); ctx.quadraticCurveTo(0, 80 * p, -100, 0); ctx.closePath();
  ctx.fillStyle = '#F5F1E8'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke();
  ctx.save(); ctx.clip(); circle(0, 0, 34, col); circle(0, 0, 16, '#0B1322'); circle(10, -10, 7, '#fff'); ctx.restore();
  ctx.restore();
}
function iCar(s = 1, col = C.coral) {
  ctx.save(); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-110, 20); ctx.lineTo(-100, -10); ctx.lineTo(-55, -18); ctx.lineTo(-30, -50); ctx.lineTo(45, -50); ctx.lineTo(75, -16); ctx.lineTo(108, -6); ctx.lineTo(112, 20); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-22, -42); ctx.lineTo(8, -42); ctx.lineTo(8, -18); ctx.lineTo(-44, -18); ctx.closePath(); ctx.fillStyle = '#BFE3FF'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(18, -42); ctx.lineTo(42, -42); ctx.lineTo(62, -18); ctx.lineTo(18, -18); ctx.closePath(); ctx.fill();
  for (const x of [-60, 62]) { circle(x, 22, 24, '#1B2235'); circle(x, 22, 10, '#AEB9CC'); }
  ctx.restore();
}
function iHouse(s = 1, col = C.amber) {
  ctx.save(); ctx.scale(s, s);
  fillRR(-85, -20, 170, 110, 6, '#F5F1E8');
  ctx.beginPath(); ctx.moveTo(-110, -10); ctx.lineTo(0, -95); ctx.lineTo(110, -10); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  fillRR(-20, 25, 40, 65, 4, '#6B4A2B'); fillRR(-68, 5, 34, 30, 4, '#7CC7FF'); fillRR(34, 5, 34, 30, 4, '#7CC7FF');
  fillRR(-130, 88, 260, 10, 5, '#5BD68A');
  ctx.restore();
}
function iPlane(s = 1, col = '#F5F1E8') {
  ctx.save(); ctx.scale(s, s); ctx.rotate(-.35); ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(0, 0, 110, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(25, -80); ctx.lineTo(45, -80); ctx.lineTo(30, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(25, 80); ctx.lineTo(45, 80); ctx.lineTo(30, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-105, -40); ctx.lineTo(-90, -40); ctx.lineTo(-70, 0); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function iBike(s = 1, col = C.teal, spin = 0) {
  ctx.save(); ctx.scale(s, s);
  for (const x of [-80, 85]) {
    ring(x, 30, 42, '#1B2235', 14); circle(x, 30, 10, '#AEB9CC');
    for (let k = 0; k < 3; k++) { const a = spin + k * 2.09; line(x, 30, x + Math.cos(a) * 34, 30 + Math.sin(a) * 34, '#AEB9CC', 3); }
  }
  ctx.beginPath(); ctx.moveTo(-80, 30); ctx.lineTo(-30, -20); ctx.lineTo(40, -20); ctx.lineTo(85, 30); ctx.strokeStyle = '#38425A'; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-50, -20); ctx.quadraticCurveTo(-40, -62, 10, -60); ctx.lineTo(40, -40); ctx.lineTo(40, -14); ctx.lineTo(-40, -10); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  fillRR(-70, -62, 60, 14, 7, '#20283B');
  line(55, -40, 70, -70, '#38425A', 9); line(62, -72, 88, -72, '#38425A', 9);
  circle(-5, 8, 20, '#596583');
  ctx.restore();
}
function iBook(s = 1, col = C.violet, open = 0) {
  ctx.save(); ctx.scale(s, s);
  if (open <= 0.01) {
    fillRR(-70, -90, 140, 180, 10, col); fillRR(-58, -90, 10, 180, 0, 'rgba(0,0,0,.2)');
    fillRR(-30, -50, 80, 12, 6, 'rgba(255,255,255,.7)'); fillRR(-30, -28, 60, 10, 5, 'rgba(255,255,255,.5)');
  } else {
    const a = open;
    fillRR(-150 * a - 5, -95, 150 * a, 190, 10, col); fillRR(5, -95, 150 * a, 190, 10, col);
    fillRR(-145 * a, -85, 145 * a - 6, 170, 6, '#F5F1E8'); fillRR(6, -85, 145 * a - 6, 170, 6, '#F5F1E8');
    for (let k = 0; k < 6; k++) { fillRR(-130 * a, -65 + k * 24, 110 * a, 8, 4, '#B8C2D4'); fillRR(22, -65 + k * 24, 110 * a, 8, 4, '#B8C2D4'); }
  }
  ctx.restore();
}
function iMic(s = 1, col = C.amber) {
  ctx.save(); ctx.scale(s, s);
  fillRR(-36, -100, 72, 120, 36, col);
  for (let k = 0; k < 3; k++) line(-20, -70 + k * 22, 20, -70 + k * 22, 'rgba(0,0,0,.25)', 5);
  ctx.beginPath(); ctx.arc(0, -10, 62, 0.1, Math.PI - .1); ctx.strokeStyle = '#AEB9CC'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.stroke();
  line(0, 52, 0, 85, '#AEB9CC', 10); line(-35, 88, 35, 88, '#AEB9CC', 10);
  ctx.restore();
}
function iChat(s = 1, col = C.teal) {
  ctx.save(); ctx.scale(s, s);
  fillRR(-100, -70, 200, 120, 30, col);
  ctx.beginPath(); ctx.moveTo(-50, 45); ctx.lineTo(-70, 85); ctx.lineTo(-10, 45); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  for (let k = 0; k < 3; k++) circle(-45 + k * 45, -10, 12, 'rgba(255,255,255,.85)');
  ctx.restore();
}
function iWrench(s = 1, col = '#C9D3E3') {
  ctx.save(); ctx.scale(s, s); ctx.rotate(-.7);
  fillRR(-14, -20, 28, 150, 12, col);
  circle(0, -40, 42, col); ctx.save(); ctx.globalCompositeOperation = 'destination-out'; fillRR(-14, -95, 28, 60, 4, '#000'); ctx.restore();
  ctx.restore();
}
function iFlag(s = 1, col = C.coral) {
  ctx.save(); ctx.scale(s, s);
  line(-40, -90, -40, 90, '#C9D3E3', 10);
  ctx.beginPath(); ctx.moveTo(-36, -88); ctx.quadraticCurveTo(10, -110, 60, -80); ctx.lineTo(60, -20); ctx.quadraticCurveTo(10, -50, -36, -28); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  ctx.beginPath(); ctx.ellipse(-40, 92, 40, 10, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill();
  ctx.restore();
}
function iPin(s = 1, col = C.teal) {
  ctx.save(); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, -40, 42, Math.PI * .85, Math.PI * 2.15); ctx.lineTo(0, 40); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  circle(0, -40, 16, '#0B1322');
  ctx.restore();
}
function iBag(s = 1, col = C.sky) {
  ctx.save(); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, -70, 34, Math.PI, 0); ctx.strokeStyle = '#6E7FA0'; ctx.lineWidth = 12; ctx.stroke();
  fillRR(-85, -75, 170, 175, 34, col); fillRR(-55, 15, 110, 65, 16, 'rgba(0,0,0,.18)'); fillRR(-20, 10, 40, 14, 7, '#F5F1E8');
  ctx.restore();
}
function iStore(s = 1, col = C.teal) {
  ctx.save(); ctx.scale(s, s);
  fillRR(-120, -20, 240, 130, 8, '#F5F1E8');
  for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-120 + k * 40, -70); ctx.lineTo(-80 + k * 40, -70); ctx.lineTo(-80 + k * 40, -20); ctx.arc(-100 + k * 40, -20, 20, 0, Math.PI); ctx.closePath(); ctx.fillStyle = k % 2 ? '#F5F1E8' : col; ctx.fill(); }
  fillRR(-130, -88, 260, 22, 8, col);
  fillRR(-90, 20, 70, 90, 6, '#6B4A2B'); fillRR(10, 20, 90, 55, 6, '#7CC7FF');
  ctx.restore();
}
function iTag(s = 1, col = C.amber) {
  ctx.save(); ctx.scale(s, s); ctx.rotate(-.3);
  ctx.beginPath(); ctx.moveTo(-90, -45); ctx.lineTo(50, -45); ctx.lineTo(95, 0); ctx.lineTo(50, 45); ctx.lineTo(-90, 45); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  circle(52, 0, 12, '#0B1322'); txt('₹', -25, 4, { size: 70, color: '#0B1322', font: BF, weight: 800 });
  ctx.restore();
}
function iLedger(s = 1, col = C.green) {
  ctx.save(); ctx.scale(s, s);
  fillRR(-80, -100, 160, 200, 14, '#F5F1E8'); fillRR(-80, -100, 160, 40, 14, col);
  for (let k = 0; k < 5; k++) { fillRR(-60, -40 + k * 28, 60, 10, 5, '#9AA8BF'); fillRR(20, -40 + k * 28, 40, 10, 5, k % 2 ? C.coral : C.green); }
  ctx.restore();
}
function iPaper(w, h, col = '#F7F3EA') {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16; fillRR(-w / 2, -h / 2, w, h, 16, col); ctx.restore();
  ctx.save(); rr(-w / 2, -h / 2, w, h, 16); ctx.clip();
  for (let y = -h / 2 + 110; y < h / 2 - 20; y += 70) line(-w / 2, y, w / 2, y, 'rgba(90,169,255,.25)', 2);
  line(-w / 2 + 90, -h / 2, -w / 2 + 90, h / 2, 'rgba(255,107,107,.45)', 3);
  ctx.restore();
}
function iFan(s = 1, a = 0, col = '#C9D3E3') {
  ctx.save(); ctx.scale(s, s);
  ring(0, 0, 90, '#3A4F75', 8);
  ctx.save(); ctx.rotate(a);
  for (let k = 0; k < 3; k++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); ctx.ellipse(0, -45, 22, 42, 0, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); }
  ctx.restore(); circle(0, 0, 16, '#596583');
  ctx.restore();
}
function iCouch(s = 1, col = C.violet) {
  ctx.save(); ctx.scale(s, s);
  fillRR(-150, -60, 300, 90, 30, col); fillRR(-180, -20, 60, 100, 26, col); fillRR(120, -20, 60, 100, 26, col);
  fillRR(-130, 10, 260, 60, 20, '#A99CFF'); fillRR(-160, 75, 20, 30, 6, '#3A2E70'); fillRR(140, 75, 20, 30, 6, '#3A2E70');
  ctx.restore();
}
function iMagnifier(s = 1, col = C.amber) {
  ctx.save(); ctx.scale(s, s);
  circle(0, 0, 60, 'rgba(255,255,255,.12)'); ring(0, 0, 60, col, 14);
  line(44, 44, 110, 110, col, 22);
  ctx.restore();
}
function iSearch(w, txtS, p) {
  fillRR(-w / 2, -40, w, 80, 40, '#F5F1E8');
  G(-w / 2 + 50, 0, .32, 1, () => iMagnifier(1, '#5A6A88'));
  txt(typed(txtS, p) + ((p < 1 && (Math.floor(p * 30) % 2 === 0)) ? '|' : ''), -w / 2 + 100, 4, { size: 36, align: 'left', color: '#1B2235', font: BF, weight: 600 });
}
function iThumb(w, h, col, hi = false) {
  fillRR(-w / 2, -h / 2, w, h, 14, col);
  circle(0, 0, h * .2, 'rgba(255,255,255,.25)'); G(3, 0, 1, 1, () => iPlay(h * .2));
  fillRR(-w / 2 + 12, h / 2 - 22, w * .5, 9, 4, 'rgba(255,255,255,.6)');
  if (hi) strokeRR(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, 18, C.amber, 6);
}
function iCalendar(s = 1, label = '', col = C.coral) {
  ctx.save(); ctx.scale(s, s);
  fillRR(-100, -90, 200, 190, 22, '#F5F1E8'); fillRR(-100, -90, 200, 56, 22, col); ctx.fillStyle = col; ctx.fillRect(-100, -50, 200, 16);
  fillRR(-60, -110, 16, 40, 8, '#5A6A88'); fillRR(44, -110, 16, 40, 8, '#5A6A88');
  if (label) txt(label, 0, 34, { size: 72, color: '#1B2235', weight: 800 });
  ctx.restore();
}
function iWave(w, h, t, noise = 1, col = C.teal, voice = 1) {
  const n = 90;
  for (let k = 0; k < n; k++) {
    const x = -w / 2 + k * (w / n) + w / n / 2;
    const env = voice * (Math.abs(Math.sin(k * .21 + 1.3)) * .7 + Math.abs(Math.sin(k * .53)) * .3) * ((Math.floor(k / 9) % 3 === 2) ? .15 : 1);
    const nz = noise * (.12 + .06 * Math.sin(k * 2.7 + t * 9));
    const v = Math.max(nz, env) * h / 2;
    fillRR(x - 3, -v, 6, Math.max(6, v * 2), 3, env > nz ? col : 'rgba(255,107,107,.9)');
  }
}
function iToggle(on, x, y, s = 1, colOn = C.violet, colOff = C.teal) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-90, -45, 180, 90, 45, lerp(0, 1, on) > .5 ? colOn : colOff);
  circle(lerp(-45, 45, on), 0, 36, '#F5F1E8');
  ctx.restore();
}
function iCurve(w, h, p, col, kind = 'forget') { // memory curve
  ctx.beginPath(); const n = 80;
  for (let k = 0; k <= n * p; k++) {
    const u = k / n, x = -w / 2 + u * w;
    let v;
    if (kind === 'forget') v = Math.exp(-u * 4);
    else { const seg = Math.floor(u * 4), f = u * 4 - seg; v = 1 - (1 - Math.exp(-f * (3 - seg * .6))) * (.55 - seg * .12); }
    const y = h / 2 - v * h;
    k === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
}
function iBulb(s = 1, col = C.amber, glow = 1) {
  ctx.save(); ctx.scale(s, s);
  if (glow > 0) circle(0, -20, 110, `rgba(255,181,71,${.15 * glow})`);
  circle(0, -25, 62, col); fillRR(-32, 20, 64, 50, 10, col); fillRR(-28, 70, 56, 14, 6, '#AEB9CC'); fillRR(-22, 88, 44, 12, 6, '#AEB9CC');
  ctx.restore();
}
function iTrophyStar(s = 1, col = C.amber) {
  ctx.save(); ctx.scale(s, s); ctx.beginPath();
  for (let k = 0; k < 10; k++) { const r = k % 2 ? 40 : 95, a = -Math.PI / 2 + k * Math.PI / 5; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore();
}

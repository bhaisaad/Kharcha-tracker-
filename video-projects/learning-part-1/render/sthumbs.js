// Shorts covers 1080x1920: black bg, bold white/yellow text, one glowing focal graphic
const TW = 1080, TH = 1920, YEL = '#FFD23F';
function base(col) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  ctx.fillStyle = '#05070D'; ctx.fillRect(0, 0, TW, TH);
  const g = ctx.createRadialGradient(TW / 2, 1200, 50, TW / 2, 1200, 900); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, TW, TH);
  const v = ctx.createLinearGradient(0, 0, 0, TH); v.addColorStop(0, 'rgba(0,0,0,.55)'); v.addColorStop(.3, 'rgba(0,0,0,0)'); v.addColorStop(.8, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.7)'); ctx.fillStyle = v; ctx.fillRect(0, 0, TW, TH);
}
function head(l1, l2, s1 = 130, s2 = 165) {
  txt(l1, TW / 2, 430, { size: s1, weight: 800, color: '#FFFFFF', stroke: 22, strokeCol: '#000', font: '"Baloo 2", sans-serif' });
  txt(l2, TW / 2, 600, { size: s2, weight: 800, color: YEL, stroke: 26, strokeCol: '#000', font: '"Baloo 2", sans-serif', glow: 'rgba(255,210,63,.55)', glowB: 40 });
}
function glowC(x, y, r, col) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
function reel(w, h, c1, c2) { const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h); }
const ST = [
  () => { base('rgba(255,150,60,.45)'); head('सुबह के पहले', '10 मिनट');
    G(740, 1060, 1, 1, () => iSun(110, '#FFB547'));
    G(TW / 2, 1230, 1.35, 1, () => iPhone({ content: (w, h) => { reel(w, h, '#2A3E6B', '#F29B5B'); txt('7:00', 0, -140, { size: 96, weight: 800 }); for (let k = 0; k < 3; k++) fillRR(-105, 20 + k * 70, 210, 52, 14, 'rgba(255,255,255,.3)'); } }), -.08); },
  () => { base('rgba(255,70,110,.45)'); head('अमीरों वाली रील्स', 'का असर?', 112);
    G(TW / 2 + 40, 1230, 1.35, 1, () => iPhone({ content: (w, h) => { reel(w, h, '#1B2A4A', '#0E1526'); G(0, -150, .8, 1, () => iHouse(1, C.amber)); G(0, 60, .9, 1, () => iCar(1, '#E83A5A')); } }), .06);
    G(250, 1450, 1, 1, () => iFace(120, 'sad', '#8FA6C8')); },
  () => { base('rgba(255,92,154,.45)'); head('आपका दिमाग़', 'ऐसे बदलता है', 130, 140);
    glowC(TW / 2, 1220, 450, 'rgba(255,92,154,.35)'); G(TW / 2, 1220, 1.7, 1, () => iBrain(1, '#FF5C9A', 13));
    const r = rng(3), N = []; for (let k = 0; k < 22; k++) { const a = r() * 6.283, d = Math.sqrt(r()); N.push([TW / 2 + Math.cos(a) * d * 280, 1210 + Math.sin(a) * d * 180]); }
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) if (Math.hypot(N[i][0] - N[j][0], N[i][1] - N[j][1]) < 150) line(N[i][0], N[i][1], N[j][0], N[j][1], 'rgba(90,169,255,.6)', 4);
    for (let k = 0; k < 3; k++) line(N[[2, 7, 11, 19][k]][0], N[[2, 7, 11, 19][k]][1], N[[2, 7, 11, 19][k + 1]][0], N[[2, 7, 11, 19][k + 1]][1], YEL, 14);
    N.forEach(([x, y]) => circle(x, y, 12, '#5AA9FF')); },
  () => { base('rgba(46,230,190,.4)'); head('कभी नोटिस', 'किया?', 140, 190);
    glowC(TW / 2, 1220, 420, 'rgba(46,230,190,.35)'); ring(TW / 2, 1210, 330, '#3DF5C8', 10);
    G(TW / 2, 1230, 2.3, 1, () => iBike(1, '#3DF5C8', .3));
    G(TW / 2, 880, .9, 1, () => iEye(1, '#3DF5C8')); },
  () => { base('rgba(255,60,60,.4)'); head('4 कोर्स किए…', '0 स्किल?', 125, 190);
    const cs = [['कोडिंग', C.sky], ['एडिटिंग', C.coral], ['इंग्लिश', C.green], ['ट्रेडिंग', C.amber]];
    cs.forEach(([s, col], k) => G(300 + (k % 2) * 480, 1040 + Math.floor(k / 2) * 380, 1, 1, () => {
      fillRR(-200, -150, 400, 300, 30, '#18233A'); fillRR(-200, -150, 400, 80, 30, col); ctx.fillStyle = col; ctx.fillRect(-200, -100, 400, 30);
      txt(s, 0, 30, { size: 64, weight: 800 }); fillRR(-150, 95, 300, 22, 11, '#0E1830'); fillRR(-150, 95, 50, 22, 11, col);
      cross(130, -110, 110, '#FF2D2D', 1, 22); }, (k % 2 ? .05 : -.05))); },
  () => { base('rgba(255,200,60,.5)'); head('खोलने से पहले', 'बस 1 सवाल', 125, 165);
    txt('?', TW / 2 + 150, 1270, { size: 820, weight: 800, color: '#FFC83D', font: '"Baloo 2", sans-serif', glow: 'rgba(255,200,60,.9)', glowB: 90 });
    G(330, 1260, 1.05, 1, () => iPhone({ content: (w, h) => { reel(w, h, '#FF3D7F', '#6A2CFF'); fillRR(-120, -50, 240, 100, 50, 'rgba(5,8,15,.85)'); txt('रुको!', 0, 6, { size: 66, weight: 800, color: '#FF4D4D' }); } }), -.1); },
  () => { base('rgba(46,196,182,.35)'); head('ये 3 लाइनें', 'आज ही लिखो', 140, 160);
    G(TW / 2, 1240, 1, 1, () => { ctx.rotate(-.04); iPaper(860, 760);
      [['1', C.teal, 'बनना क्या है?'], ['2', C.violet, '1 ज़रूरी स्किल'], ['3', C.amber, 'इस हफ़्ते 1 समस्या']].forEach(([n, col, s], k) => {
        const y = -200 + k * 190; circle(-330, y, 52, col); txt(n, -330, y + 6, { size: 66, weight: 800, color: '#0B1322' });
        txt(s, -250, y + 6, { size: 66, align: 'left', color: '#1B2235', font: BF, weight: 800 }); check(340, y, 70, '#2BB673', 1, 14); }); }); }
];

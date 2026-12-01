// thumbnail concepts at 1920x1080 (exported 1280x720)
function bgGrad(c1, c2) { const g = ctx.createRadialGradient(W * .5, H * .45, 50, W * .5, H * .5, W * .8); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function glow(x, y, r, col) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function bigText(s, x, y, size, col, align = 'left', stroke = 18) { txt(s, x, y, { size, weight: 800, color: col, align, stroke, strokeCol: '#05080F', font: '"Baloo 2", sans-serif' }); }
function reelScreen(w, h) { const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#FF3D7F'); g.addColorStop(1, '#6A2CFF'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h); circle(0, -10, 60, 'rgba(255,255,255,.25)'); G(6, -10, 1.4, 1, () => iPlay(40)); for (let k = 0; k < 3; k++) circle(w / 2 - 36, h / 2 - 200 + k * 60, 18, 'rgba(255,255,255,.7)'); }
const THUMBS = {
  // A: phone rewiring brain
  A() {
    ctx.setTransform(1, 0, 0, 1, 0, 0); bgGrad('#2A1240', '#07060F');
    glow(1450, 470, 600, 'rgba(255,60,120,.35)');
    G(1420, 470, 1.3, 1, () => iBrain(1, '#FF5C9A', 16));
    // reel beams into brain
    for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.moveTo(620, 380 + k * 30); ctx.bezierCurveTo(900, 200 + k * 60, 1050, 300 + k * 50, 1300, 330 + k * 40); ctx.strokeStyle = `rgba(255,${120 + k * 15},180,.7)`; ctx.lineWidth = 8; ctx.stroke(); }
    G(470, 560, 1.45, 1, () => iPhone({ content: reelScreen }), -.12);
    bigText('रील्स', 860, 160, 170, '#FFFFFF', 'left', 20);
    bigText('दिमाग बदल रही हैं?', 960, 920, 150, '#FFD23F', 'center', 22);
  },
  // B: Time pass vs Skill split
  B() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#3A0B14'; ctx.fillRect(0, 0, W / 2, H); ctx.fillStyle = '#05372F'; ctx.fillRect(W / 2, 0, W / 2, H);
    glow(480, 520, 500, 'rgba(255,60,60,.35)'); glow(1440, 520, 500, 'rgba(46,230,190,.35)');
    ctx.beginPath(); ctx.moveTo(W / 2 - 60, 0); ctx.lineTo(W / 2 + 60, 0); ctx.lineTo(W / 2 - 20, H); ctx.lineTo(W / 2 - 140, H); ctx.closePath(); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    G(480, 500, 1.25, 1, () => iPhone({ content: reelScreen }), -.1);
    G(480, 500, 1, 1, () => cross(0, 0, 420, '#FF2D2D', 1, 42));
    G(1440, 470, 2.6, 1, () => iTrophyStar(1, '#FFD23F'));
    bigText('TIME PASS', 480, 950, 140, '#FF5A5A', 'center', 20);
    bigText('1 SKILL', 1440, 950, 160, '#3DF5C8', 'center', 20);
    bigText('10 मिनट', 480, 140, 110, '#FFFFFF', 'center', 18);
    bigText('1 साल', 1440, 140, 110, '#FFFFFF', 'center', 18);
  },
  // C: the one question
  C() {
    ctx.setTransform(1, 0, 0, 1, 0, 0); bgGrad('#14264A', '#050A16');
    glow(1350, 480, 650, 'rgba(255,200,60,.45)');
    txt('?', 1370, 560, { size: 900, weight: 800, color: '#FFC83D', font: '"Baloo 2", sans-serif', glow: 'rgba(255,200,60,.9)', glowB: 80 });
    G(560, 520, 1.25, 1, () => iPhone({ content: reelScreen }), -.08);
    G(560, 520, 1, 1, () => { fillRR(-240, -60, 480, 120, 60, 'rgba(5,8,15,.85)'); txt('रुको!', 0, 8, { size: 90, weight: 800, color: '#FF4D4D' }); });
    bigText('खोलने से पहले', 960, 150, 120, '#FFFFFF', 'center', 18);
    bigText('ये 1 सवाल', 960, 930, 170, '#FFC83D', 'center', 22);
  }
};

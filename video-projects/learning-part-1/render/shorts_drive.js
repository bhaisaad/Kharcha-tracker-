const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const J = f => JSON.parse(fs.readFileSync(path.join(__dirname, f)));
(async () => {
  const idx = +process.argv[2], mode = process.argv[3], out = process.argv[4];
  const cfg = J('shorts.json')[idx];
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file://' + path.join(__dirname, 'shorts.html'));
  const dur = await p.evaluate(a => window.boot(...a), [J('map.json'), J('cues.json'), J('words.json'), cfg]);
  if (mode === 'preview') {
    fs.mkdirSync(out, { recursive: true });
    for (const t of process.argv[5].split(',').map(Number)) { const d = await p.evaluate(t => window.frame(t, .85), t); fs.writeFileSync(path.join(out, `s${idx}_${t}.jpg`), Buffer.from(d.split(',')[1], 'base64')); }
  } else {
    const fps = 30, n = Math.round(dur * fps);
    const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = 0; f < n; f++) { const d = await p.evaluate(t => window.frame(t, .93), f / fps); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  console.log('done', idx, dur.toFixed(2), 'errors', errs.slice(0, 3)); await b.close();
})();

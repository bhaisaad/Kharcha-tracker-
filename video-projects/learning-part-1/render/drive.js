const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const map = JSON.parse(fs.readFileSync(path.join(__dirname, 'map.json'))), cues = JSON.parse(fs.readFileSync(path.join(__dirname, 'cues.json')));
(async () => {
  const mode = process.argv[2];
  const browser = await chromium.launch({ args: ['--disable-web-security', '--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto('file://' + path.join(__dirname, 'index.html'));
  const total = await page.evaluate(([m, c]) => window.boot(m, c), [map, cues]);
  if (mode === 'preview') {
    const times = process.argv[3].split(',').map(Number), out = process.argv[4];
    fs.mkdirSync(out, { recursive: true });
    for (const t of times) { const d = await page.evaluate(([t]) => window.frame(t, .85), [t]); fs.writeFileSync(path.join(out, `f_${t.toFixed(2).padStart(7, '0')}.jpg`), Buffer.from(d.split(',')[1], 'base64')); }
    console.log('total', total, 'errors', errs.slice(0, 5));
  } else if (mode === 'render') {
    const fps = 30, a = +process.argv[3], b = Math.min(+process.argv[4], Math.round(total * fps)), out = process.argv[5];
    const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = a; f < b; f++) {
      const d = await page.evaluate(([t]) => window.frame(t, .93), [f / fps]);
      if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
      if (f % 300 === 0) console.log(out, f, '/', b);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    console.log('done', out, 'errors', errs.slice(0, 5));
  } else console.log('total', total, Math.round(total * 30));
  await browser.close();
})();

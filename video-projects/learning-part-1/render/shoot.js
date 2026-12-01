const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file://' + path.join(__dirname, 'thumb.html')); await p.evaluate(() => window.boot());
  const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
  for (const k of process.argv[3].split(',')) { const d = await p.evaluate(k => window.shot(k), k); fs.writeFileSync(path.join(out, `thumb_${k}_1920.png`), Buffer.from(d.split(',')[1], 'base64')); }
  console.log('errors', errs); await b.close(); })();

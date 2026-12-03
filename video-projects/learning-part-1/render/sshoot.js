const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file://' + path.join(__dirname, 'sthumb.html')); await p.evaluate(() => window.boot());
  const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
  for (let k = 0; k < 7; k++) { const d = await p.evaluate(k => window.shot(k), k); fs.writeFileSync(path.join(out, `st${k}.png`), Buffer.from(d.split(',')[1], 'base64')); }
  console.log('errors', errs); await b.close(); })();

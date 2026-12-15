// 크몽 썸네일 렌더: node thumb.cjs → out/thumb.png (1304x976, 4:3)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const sys = '/opt/pw-browsers/chromium';
  const b = await chromium.launch(fs.existsSync(sys) ? { executablePath: sys } : {});
  const p = await b.newPage({ viewport: { width: 700, height: 540 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(__dirname, 'thumb.html'));
  await p.evaluate(() => document.fonts.ready); await p.waitForSelector('body[data-ready]'); await p.waitForTimeout(200);
  await (await p.$('.t')).screenshot({ path: path.join(__dirname, 'out/thumb.png') });
  await b.close();
})();

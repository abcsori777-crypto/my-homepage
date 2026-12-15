// 크몽 상세 이미지 렌더: node render.cjs
// 1) 데모 화면 캡처(shots/) 2) detail.html의 .page를 한 장씩 out/NN.png로 저장
const { chromium } = require('playwright');
const path = require('path');
const ROOT = __dirname;
const DEMO = 'file://' + path.join(ROOT, '..', 'public', 'demo') + '/';
const FONT_CSS = ['Regular:400', 'Medium:500', 'Bold:700'].map(s => {
  const [n, w] = s.split(':');
  return `@font-face{font-family:'Pretendard';font-weight:${w};src:url(file://${ROOT}/fonts/Pretendard-${n}.woff2) format('woff2')}`;
}).join('');

(async () => {
  const fs = require('fs');
  const sys = '/opt/pw-browsers/chromium';
  const b = await chromium.launch(fs.existsSync(sys) ? { executablePath: sys } : {});
  const page = async (opts) => {
    const p = await b.newPage({ reducedMotion: 'reduce', ...opts });
    // 데모가 쓰는 Pretendard CDN 대신 로컬 폰트 사용
    await p.route('**/pretendard*.css', r => r.fulfill({ contentType: 'text/css', body: FONT_CSS }));
    return p;
  };

  let p = await page({ viewport: { width: 1440, height: 900 } });
  await p.goto(DEMO + 'jeongdam/index.html'); await p.waitForTimeout(800);
  await p.screenshot({ path: path.join(ROOT, 'shots/jeongdam-desktop.png') });
  await p.screenshot({ path: path.join(ROOT, 'shots/jd-hero.png'), clip: { x: 0, y: 0, width: 1440, height: 810 } });
  for (const id of ['about', 'services']) {
    await p.evaluate(i => window.scrollTo(0, document.getElementById(i).offsetTop), id); await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(ROOT, `shots/jd-${id}.png`) });
  }
  await p.close();

  p = await page({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await p.goto(DEMO + 'jeongdam/index.html'); await p.waitForTimeout(800);
  await p.screenshot({ path: path.join(ROOT, 'shots/jeongdam-mobile.png') });
  await p.close();

  p = await b.newPage({ viewport: { width: 940, height: 1200 }, deviceScaleFactor: 1.8 });
  await p.goto('file://' + path.join(ROOT, 'detail.html'));
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  const pages = await p.$$('.page');
  for (let i = 0; i < pages.length; i++) {
    const f = path.join(ROOT, 'out', String(i + 1).padStart(2, '0') + '.png');
    await pages[i].screenshot({ path: f });
    const bb = await pages[i].boundingBox();
    console.log(path.basename(f), `${bb.width}x${Math.round(bb.height)} (x1.8)`);
  }
  await b.close();
})();

// One PNG per slide, numbered in order.
// node tools/pulse-of-life/slides-png.cjs [page url] [out dir]
const { chromium } = require(process.env.ANA_PLAYWRIGHT_MODULE || '../../tests/node_modules/playwright');
(async () => {
  const url = process.argv[2] || 'http://localhost:8765/The-Living-Year/pulse-of-life/slides/';
  const out = process.argv[3] || 'pulse-slides';
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.ANA_TEST_CHROME || undefined, args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto(url + '?png', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const slides = await p.$$('section.slide');
  for (let i = 0; i < slides.length; i++) {
    const f = `${out}/${String(i + 1).padStart(2, '0')}.png`;
    await slides[i].screenshot({ path: f });
  }
  await b.close();
  console.log(out, slides.length);
})();

// The A5 edition is the guide page itself, printed by the browser.
// node tools/soli-lunar-guide/print.cjs [page url] [out.pdf]
const { chromium } = require(process.env.ANA_PLAYWRIGHT_MODULE || '../../tests/node_modules/playwright');
(async () => {
  const url = process.argv[2] || 'http://localhost:8765/The-Living-Year/guide/';
  const out = process.argv[3] || 'guide.pdf';
  const b = await chromium.launch({ executablePath: process.env.ANA_TEST_CHROME || undefined, args: ['--no-sandbox'] });
  const p = await b.newPage();
  await p.goto(url + (url.includes('?') ? '&' : '?') + 'theme=light', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  await b.close();
  console.log(out);
})();

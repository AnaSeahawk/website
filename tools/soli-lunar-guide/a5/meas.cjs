const { chromium } = require('/home/bird/Git/aether/Components/website/tests/node_modules/playwright');
(async () => {
  const b = await chromium.launch({executablePath:'/home/bird/.nix-profile/bin/google-chrome',args:['--no-sandbox']});
  const p = await b.newPage();
  await p.goto('file://' + process.argv[2], { waitUntil: 'networkidle' });
  await p.emulateMedia({ media: 'print' });
  await p.evaluate(() => document.fonts.ready);
  const r = await p.evaluate(() => { const mm = 96/25.4; return [...document.querySelectorAll('.sheet')].map((s,i) => {
    // content height = bottom of last child before folio vs sheet
    const kids=[...s.children]; const bottom=Math.max(...kids.map(k=>k.getBoundingClientRect().bottom))-s.getBoundingClientRect().top;
    return `${i} ${s.getAttribute('aria-label')}: need ${(s.scrollHeight/mm).toFixed(0)}mm`; }); });
  console.log(r.join('\n'));
  if (process.argv[3]) await p.pdf({ path: process.argv[3], preferCSSPageSize: true, printBackground: true });
  await b.close();
})();

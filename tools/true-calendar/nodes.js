/* ---- Rāhu and Ketu: where the Moon's path crosses the Sun's ---- */
/* Taken from the Moon's own motion: the plane it moves in at that moment, met with the Sun's path. Rāhu is the crossing northward,
   Ketu stands opposite. This is the true place, not the mean one; the two can differ by up to about 1¾º. */
const NODE = (() => {
  const R = Math.PI / 180, H = 1800000;
  const v = t => { const l = EPH.moon(t) * R, b = DECL.lat(t) * R; return [Math.cos(b) * Math.cos(l), Math.cos(b) * Math.sin(l), Math.sin(b)]; };
  const rahu = t => { const a = v(t - H), b = v(t + H); return wrap(Math.atan2(a[1] * b[2] - a[2] * b[1], a[0] * b[2] - a[2] * b[0]) / R); };
  return { rahu, ketu: t => wrap(rahu(t) + 180) };
})();
let nodesOn = false;
/* their signs, drawn rather than typed, since not every device has them: Rāhu's opens downward, Ketu's upward */
const nodeSign = (x, y, k, up) => `<g class="nsign" transform="translate(${n1(x)} ${n1(y)}) scale(${up ? k : -k})"><path d="M-5.6 5.4C-13-1.5-9.5-12 0-12S13-1.5 5.6 5.4"/><circle cx="-8" cy="8" r="3.4"/><circle cx="8" cy="8" r="3.4"/></g>`;
const nodeInline = up => `<svg class="nicon" viewBox="-14 -14 28 28" aria-hidden="true">${nodeSign(0, 0, 1, up)}</svg>`;
function nodesDraw() {
  const t = mom.t, sun = wrap(EPH.sun(t)), moon = wrap(EPH.moon(t)), ra = NODE.rahu(t), ke = wrap(ra + 180);
  $('nodes-off').setAttribute('aria-pressed', String(!nodesOn)); $('nodes-on').setAttribute('aria-pressed', String(nodesOn));
  $('nodecard').hidden = !nodesOn;
  if (!nodesOn) return;
  /* the line shows the true place; the sign beside it gives way when the Sun or the Moon is there */
  const near = (a, b) => ((a - b + 540) % 360) - 180;
  const small = svg.clientWidth < 430, k = small ? 1.75 : 1.2, room = small ? 6 : 4.5;
  const clear = l => { for (const d of [0, 3, -3, 5, -5, 7, -7, 9, -9, 11, -11, 13, -13]) if ([sun, moon].every(o => Math.abs(near(l + d, o)) >= room)) return l + d; return l; };
  let s = '';
  for (const [l, up] of [[ra, true], [ke, false]]) { const [x, y] = pt(clear(l), 527); s += line(l, 296, 508, 'nline') + `<g><title>${up ? 'Rāhu' : 'Ketu'}</title><circle class="nback" cx="${n1(x)}" cy="${n1(y)}" r="${n1(15 * k)}"/>${nodeSign(x, y, k, up)}</g>`; }
  $('liveg').querySelector('.mover').insertAdjacentHTML('beforebegin', s); /* over the gold arc, under the Sun and the Moon */
  $('nodeline').innerHTML = `<span class="nb">${nodeInline(true)} Rāhu ${place(ra)}</span> <span class="nb">${nodeInline(false)} Ketu ${place(ke)}</span>`;
  /* where the Sun next meets one of the two */
  const gap = x => near(2 * EPH.sun(x), 2 * NODE.rahu(x)); let a = t, b = t, g = gap(a);
  for (let i = 0; i < 60; i++) { b = a + 4 * DAY; const h = gap(b); if (g < 0 && h >= 0) break; a = b; g = h; }
  for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (gap(m) < 0) a = m; else b = m; }
  const who = Math.abs(near(EPH.sun(b), NODE.rahu(b))) < 90 ? 'Rāhu' : 'Ketu';
  $('nodenext').textContent = `The Sun next meets ${who} around ${dmy(b, true)}. The New and Full Moons near that day bring the eclipses.`;
}
$('nodes-off').addEventListener('click', () => { nodesOn = false; drawMoment(); });
$('nodes-on').addEventListener('click', () => { nodesOn = true; drawMoment(); });
const drawMoment2 = drawMoment;
drawMoment = function () { drawMoment2(); nodesDraw(); };


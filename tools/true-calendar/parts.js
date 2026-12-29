/* ---- the key to the signs, the decans, the phases, the spiral of days ---- */
const PIC = ['the Ram','the Bull','the Twins','the Crab','the Lion','the Maiden','the Scales','the Scorpion','the Archer','the Sea-Goat','the Water Bearer','the Fishes'];
const LOOK = ['Two curling horns.','A head, and its horns.','Two, side by side.','Two claws.','The mane, and the tail.','She holds an ear of grain.','The beam, in balance.','The tail is raised.','An arrow.','Horns, and the tail of a fish.','Two waves of water.','Two, joined by a cord.'];
const CMF = ['cardinal','fixed','mutable'], MODE = ['begins','holds','changes'], ROM = ['I','II','III'];
const PHW = ['the seed','emergence','action','ripening','illumination','sharing','reorientation','distillation'];
const PHN = ['New Moon','Crescent','First quarter','Gibbous','Full Moon','Disseminating','Last quarter','Balsamic'];
const range = k => `${45 * k + 1}º–${45 * k + 45}º`;
const phk = e => Math.floor(wrap(e + 2) / 45) % 8;
const dmy = (t, y) => { const q = zp(t); return `${q.d} ${MON[q.m].slice(0, 3)}${y ? ' ' + q.y : ''}`; };
/* the four elements by their alchemical signs: fire opens up, water down; air is fire's with a bar, earth is water's */
const ELN = ['fire', 'earth', 'air', 'water'];
const tri = i => { const up = i % 2 === 0, bar = i === 1 || i === 2; return `<svg class="tri c-${ELEM[i]}" viewBox="0 0 24 22" aria-hidden="true"><path d="${up ? 'M12 2.4L22 19.6H2Z' : 'M12 19.6L22 2.4H2Z'}${bar ? up ? 'M4.6 12.6H19.4' : 'M4.6 9.4H19.4' : ''}"/></svg>`; };
$('elements').innerHTML = [0, 3, 2, 1].map(i => `<span>${tri(i)}${ELN[i]}</span>`).join('');
const span = (a, b) => `<span class="nb">${dmy(a)} –</span> <span class="nb">${dmy(b)}</span>`;
const NS = 'http://www.w3.org/2000/svg';

/* decans: a ring at the outer edge of the signs */
(function decanFace() {
  const g = document.createElementNS(NS, 'g'), lit = document.createElementNS(NS, 'g');
  g.id = 'decang'; lit.id = 'decanlit';
  let s = '';
  for (let i = 0; i < 12; i++) s += label(30 * i + 15, 447, GL[i], 'dglyph ' + ELEM[i % 4] + '-f') + label(30 * i + 15, 420, SIGNS[i].toLowerCase(), 'dsname', true);
  for (let k = 0; k < 36; k++) s += `<path class="dcell ${ELEM[Math.floor(k / 3) % 4]}-f${k % 3 === 1 ? '' : ' alt'}" d="${sector(10 * k, 10 * k + 10, 470, 500)}"/>` + label(10 * k + 5, 485, ROM[k % 3], 'dnumr');
  g.innerHTML = s + circ(470, 'ring');
  $('gates').before(g); $('selg').before(lit);
})();
let signSel = -1, signTouched = false;
function decanMode(on) {
  svg.classList.toggle('decans', on);
  $('decans-on').setAttribute('aria-pressed', String(on)); $('decans-off').setAttribute('aria-pressed', String(!on));
}
$('decans-on').addEventListener('click', () => decanMode(true));
$('decans-off').addEventListener('click', () => decanMode(false));
decanMode(true);

function signsDraw(sun, moon) {
  const y = yearOf(cur), now = sg(sun), dk = Math.floor(wrap(sun) / 10);
  if (!signTouched || signSel < 0) signSel = now;
  const at = l => whenSun(y, l);
  $('signgrid').innerHTML = SIGNS.map((n, i) => `<button type="button" class="bg-${ELEM[i % 4]}" data-s="${i}" aria-pressed="${i === signSel}">${tri(i % 4)}<span class="s c-${ELEM[i % 4]}">${GL[i]}</span><b>${n}</b><small>${PIC[i]}</small><small>${span(at(30 * i), at(30 * i + 30))}</small></button>`).join('');
  const i = signSel, el = ELEM[i % 4];
  $('signname').innerHTML = `<span class="g c-${el}">${GL[i]}</span> ${SIGNS[i]}, ${PIC[i]}`;
  $('signtext').innerHTML = `${LOOK[i]} ${tri(i % 4)} ${['A fire', 'An earth', 'An air', 'A water'][i % 4]} sign, ${CMF[i % 3]}: it ${MODE[i % 3]}.`;
  $('decanrow').innerHTML = ROM.map((r, k) => { const a = 30 * i + 10 * k; return `<button type="button" class="bg-${el}${a / 10 === dk ? ' now' : ''}" data-l="${a + 5}"><b><span class="g c-${el}">${GL[i]}</span> ${r}</b><small>${10 * k + 1}º–${10 * k + 10}º</small><small>${span(at(a), at(a + 10))}</small></button>`; }).join('');
  $('selg').innerHTML = signTouched ? `<path class="signlit" d="${sector(30 * i, 30 * i + 30, 410, 500)}"/>` : '';
  $('decanlit').innerHTML = `<path class="dlit" d="${sector(10 * dk, 10 * dk + 10, 470, 500)}"/>` + label(10 * dk + 5, 485, ROM[dk % 3], 'dlitn');
  const g = (l, h) => `<span class="v">${h} <span class="g c-${ELEM[sg(l) % 4]}">${GL[sg(l)]}</span>`;
  const S = `<span class="g">${SUN}</span>`, M = `<span class="g">${MOON}</span>`;
  $('sizes').innerHTML = [
    [g(sun, S) + '</span>', 'the sign', 'about a month'],
    [g(sun, S) + ` ${ROM[dk % 3]}</span>`, 'the decan', 'about ten days'],
    [g(sun, S + ' ' + ord(sun)) + '</span>', 'the degree', 'a day and a night'],
    [g(moon, M + ' ' + ord(moon)) + '</span>', 'the Moon’s degree', 'about two hours']
  ].map(r => `<li>${r[0]}<span>${r[1]}</span><span class="l">${r[2]}</span></li>`).join('');
}
$('signgrid').addEventListener('click', ev => {
  const b = ev.target.closest('button[data-s]'); if (!b) return;
  const i = +b.dataset.s; if (signTouched && i === signSel) signTouched = false; else { signSel = i; signTouched = true; }
  signsDraw(EPH.sun(mom.t), EPH.moon(mom.t));
  const f = $('signgrid').querySelector(`[data-s="${i}"]`); if (f) f.focus({ preventScroll: true });
});
$('decanrow').addEventListener('click', ev => { const b = ev.target.closest('button[data-l]'); if (b) hold(whenSun(yearOf(cur), +b.dataset.l)); });

/* the eight phases, by their picture, name and degrees */
function phasesDraw(e) {
  const k = phk(e);
  $('phaserows').innerHTML = PHN.map((n, i) => `<button type="button" data-k="${i}" class="${i === k ? 'on' : ''}"><svg viewBox="0 0 40 40" aria-hidden="true">${moonIcon(20, 20, 17, 45 * i + (i ? 0 : .01))}</svg><span><b>${n}</b><small>${PHW[i]}</small></span><span class="r">${range(i)}</span></button>`).join('');
}
const atPhase = (L, k) => k === 0 ? L.t0 + 60000 : EPH.crossings(EPH.elong, 45 * k, L.t0 + (k * 3.7 - 3) * DAY, L.t0 + (k * 3.7 + 3) * DAY, DAY / 2)[0] + 60000;
$('phaserows').addEventListener('click', ev => { const b = ev.target.closest('button[data-k]'); if (b) { hold(atPhase(lunationOf(mom.t), +b.dataset.k), 'clock'); svg.scrollIntoView({ behavior: 'smooth', block: 'center' }); } });

/* ---- the spiral ---- */
let turns = 3, shift = 0, word = null, picked = null, own = false;
const lunCache = new Map();
/* the lunation n away from the present one */
function lunAt(n) {
  if (lunCache.has(n)) return lunCache.get(n);
  const near = lunationOf(Date.now()).t0 + n * 29.530588 * DAY, all = EPH.crossings(EPH.elong, 0, near - 3 * DAY, near + 34 * DAY, DAY / 2);
  const L = { t0: all[0], t1: all[1] }; lunCache.set(n, L); return L;
}
const key = s => s.trim().toLowerCase();
/* the example: days laid in the last three whole lunations, by their degree */
const EXAMPLE = [['Night jasmine', [[-3, 284], [-2, 277], [-1, 298]]], ['A clear dream', [[-3, 187], [-2, 206], [-1, 193]]], ['Rain', [[-3, 38], [-3, 238], [-2, 118], [-1, 66]]]];
let exDays = null;
function example() {
  if (exDays) return exDays;
  exDays = [];
  for (const [name, at] of EXAMPLE) for (const [n, a] of at) {
    const L = lunAt(n), g = L.t0 + a / 360 * (L.t1 - L.t0), t = EPH.crossings(EPH.elong, a, g - 3 * DAY, g + 3 * DAY, DAY / 2)[0], q = zp(t), lon = wrap(EPH.sun(t));
    exDays.push({ name, deg: Math.floor(lon), lon, date: `${q.y}-${two(q.m + 1)}-${two(q.d)}`, time: `${two(q.h)}:${two(q.mi)}`, zone });
  }
  return exDays;
}
function daysNow() {
  const mine = marks.filter(m => !isNaN(markTime(m)));
  own = mine.length > 0;
  return (own ? mine : example()).map(m => { const t = markTime(m); return { m, t, e: EPH.elong(t) }; }).sort((a, b) => a.t - b.t);
}
const sp = (r, a) => [-r * Math.cos(a * RAD), r * Math.sin(a * RAD)];
let shown = [];
function spiralDraw() {
  const D = shown = daysNow(), last = shift - (own ? 0 : 1), first = last - turns + 1;
  const Ls = []; for (let n = first; n <= last; n++) Ls.push(lunAt(n));
  const names = [...new Map(D.map(d => [key(d.m.name || 'A day'), d.m.name || 'A day'])).entries()];
  if (!names.some(n => n[0] === word)) word = !own ? 'night jasmine' : names.length ? names.map(n => { const c = Array(8).fill(0); D.forEach(d => { if (key(d.m.name || 'A day') === n[0]) c[phk(d.e)]++; }); return [n[0], Math.max(...c)]; }).sort((a, b) => b[1] - a[1])[0][0] : null;
  const R0 = 118, RIM = 590, DR = (RIM - 18 - R0) / turns, R = (i, a) => R0 + DR * (i + a / 360), f = turns > 3 ? .62 : 1;
  const inWord = D.filter(d => key(d.m.name || 'A day') === word), count = Array(8).fill(0); inWord.forEach(d => count[phk(d.e)]++);
  const top = Math.max(...count);
  let s = '';
  for (let k = 0; k < 8; k++) if (count[k] === top && top > 1) { const [a, b, c, d] = [sp(RIM, 45 * k), sp(RIM, 45 * k + 45), sp(62, 45 * k + 45), sp(62, 45 * k)]; s += `<path class="wedge" d="M${a.map(n1)}A${RIM} ${RIM} 0 0 0 ${b.map(n1)}L${c.map(n1)}A62 62 0 0 1 ${d.map(n1)}Z"/>`; }
  const seg = (r1, r2, a, c) => { const p = sp(r1, a), q = sp(r2, a); return `<line class="${c}" x1="${n1(p[0])}" y1="${n1(p[1])}" x2="${n1(q[0])}" y2="${n1(q[1])}"/>`; };
  for (let k = 0; k < 8; k++) s += seg(62, RIM, 45 * k, 'spoke');
  for (let a = 0; a < 360; a += 3) s += seg(RIM, RIM + (a % 45 ? a % 15 ? 9 : 16 : 28), a, a % 45 ? 'stick' : 'stick m');
  s += moonIcon(0, 0, 36, .01);
  /* the line: what has been, and what is still ahead */
  const now = Date.now(); let past = [], ahead = [], tip = null;
  Ls.forEach((L, i) => {
    const en = now >= L.t0 && now < L.t1 ? EPH.elong(now) : now >= L.t1 ? 360 : -1;
    for (let a = 0; a <= 360; a += 3) { const p = sp(R(i, a), a).map(n1).join(' '); if (a <= en) past.push(p); else ahead.push(p); }
    if (en >= 0 && en < 360) { tip = [sp(R(i, en), en), en]; const p = tip[0].map(n1).join(' '); past.push(p); ahead.unshift(p); }
  });
  if (past.length) s += `<path class="wind" d="M${past.join('L')}"/>`;
  if (ahead.length > 1) s += `<path class="wind ahead" d="M${ahead.join('L')}"/>`;
  if (turns === 3) Ls.forEach((L, i) => { const p = sp(R(i, 0), 0); s += `<text class="rd" x="${n1(p[0] + 12)}" y="${n1(p[1] - 20)}">${dmy(L.t0)}</text>`; });
  /* the phases round the rim */
  for (let k = 0; k < 8; k++) {
    const [x, y] = sp(676, 45 * k), up = k > 4, gap = $('spiral').classList.contains('small') ? 58 : 47, off = up ? [-62 - gap, -62] : [66, 66 + gap];
    s += moonIcon(n1(x), n1(y), 34, 45 * k + (k ? 0 : .01)).replace(/<circle class="mring"/, '<circle class="mring" stroke-width="2"') + `<text class="pn" x="${n1(x)}" y="${n1(y + off[0])}">${PH[k]}</text><text class="pr" x="${n1(x)}" y="${n1(y + off[1])}">${range(k)}</text>`;
  }
  if (tip) s += `<g class="nowmoon"><title>The Moon now</title><circle class="a" cx="${n1(tip[0][0])}" cy="${n1(tip[0][1])}" r="${27 * f}"/>${moonIcon(n1(tip[0][0]), n1(tip[0][1]), 18 * f, tip[1])}</g>`;
  /* the days: on their own round, or on the rim when their lunation is not shown */
  const order = D.map((d, i) => ({ ...d, i })).sort((a, b) => (key(a.m.name || 'A day') === word) - (key(b.m.name || 'A day') === word));
  let far = 0;
  for (const d of order) {
    const i = Ls.findIndex(L => d.t >= L.t0 && d.t < L.t1), gold = key(d.m.name || 'A day') === word, r = (gold ? 27 : 17) * f + (i < 0 ? -3 : 0), [x, y] = i < 0 ? sp(RIM, d.e) : sp(R(i, d.e), d.e);
    if (i < 0 && gold) far++;
    s += `<g class="page${gold ? ' gold' : ''}${i < 0 ? ' far' : ''}${picked === d.m ? ' sel' : ''}" data-i="${d.i}" tabindex="0" role="button" aria-label="${esc(d.m.name || 'A day')}, ${markDay(d.m)}, ${lunDeg(d.e)} ${PH[phk(d.e)]}"><title>${esc(d.m.name || 'A day')}, ${markDay(d.m)}</title><circle class="h" cx="${n1(x)}" cy="${n1(y)}" r="${Math.max(44 * f, 36)}"/><circle class="d" cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}"/></g>`;
  }
  $('spiral').innerHTML = s;
  $('sp-when').textContent = `${dmy(Ls[0].t0, zp(Ls[0].t0).y !== zp(Ls[Ls.length - 1].t1).y)} – ${dmy(Ls[Ls.length - 1].t1, true)}`;
  $('sp-next').disabled = shift >= 12;
  $('sp-3').setAttribute('aria-pressed', String(turns === 3)); $('sp-13').setAttribute('aria-pressed', String(turns !== 3));
  $('spexample').hidden = own;
  $('words').innerHTML = names.map(([k, n]) => `<button type="button" data-w="${esc(k)}" aria-pressed="${k === word}">${esc(n)}</button>`).join('');
  $('spnames').innerHTML = own ? names.map(n => `<option value="${esc(n[1])}">`).join('') : '';
  const say = count.map((c, k) => c ? `${c} in the ${k === 0 ? 'New Moon' : k === 4 ? 'Full Moon' : PH[k]}${k % 2 || k === 0 || k === 4 ? ' phase' : ''}` : '').filter(Boolean).join(', ');
  $('tally').textContent = inWord.length ? `${inWord.length} ${inWord.length === 1 ? 'day' : 'days'}: ${say}.${far ? ` ${far} from other lunations ${far === 1 ? 'stands' : 'stand'} on the rim.` : ''}` : '';
  dayShow();
}
function dayShow() {
  const d = shown.find(x => x.m === picked), box = $('theday');
  box.hidden = !d; if (!d) return;
  const sun = EPH.sun(d.t), moon = EPH.moon(d.t);
  box.innerHTML = `<div class="top"><svg viewBox="0 0 44 44" aria-hidden="true">${moonIcon(22, 22, 20, d.e)}</svg><div><h3>${esc(d.m.name || 'A day')}</h3><span class="w">${markDay(d.m)}</span></div></div><p class="line">${amOf(d.t)} · <span class="g">${SUN}</span> ${place(sun)} – <span class="g">${MOON}</span> ${place(moon)} · ${lunDeg(d.e)} ${PH[phk(d.e)]}</p><div class="acts"><button type="button" data-a="show">Show it on the wheel&nbsp;→</button>${own ? '<button type="button" data-a="gone">Remove</button>' : ''}</div>`;
}
function pick(ev) {
  const g = ev.target.closest('.page'); if (!g) return;
  picked = shown[+g.dataset.i].m; word = key(picked.name || 'A day'); spiralDraw();
}
$('spiral').addEventListener('click', pick);
$('spiral').addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(ev); } });
$('words').addEventListener('click', ev => { const b = ev.target.closest('button[data-w]'); if (b) { word = b.dataset.w; picked = null; spiralDraw(); } });
$('theday').addEventListener('click', ev => {
  const b = ev.target.closest('button[data-a]'); if (!b || !picked) return;
  if (b.dataset.a === 'show') showMark(picked);
  else { marks = marks.filter(m => m !== picked); picked = null; marksSave(); marksDraw(); drawMoment(); }
});
$('sp-prev').addEventListener('click', () => { shift--; spiralDraw(); });
$('sp-next').addEventListener('click', () => { shift++; spiralDraw(); });
$('sp-3').addEventListener('click', () => { turns = 3; spiralDraw(); });
$('sp-13').addEventListener('click', () => { turns = 13; spiralDraw(); });
$('spplace').innerHTML = $('markplace').innerHTML;
$('sptime').addEventListener('input', () => { $('spwhere').hidden = !$('sptime').value; });
$('spform').addEventListener('submit', ev => {
  ev.preventDefault();
  const [y, m, d] = $('spdate').value.split('-').map(Number), tv = $('sptime').value.slice(0, 5), z = $('spplace').value || zone;
  const [h, mi] = (tv || '12:00').split(':').map(Number), t = y && m && d ? inZone(z, () => fromClock(y, m - 1, d, h, mi)) : NaN;
  if (!inRange(t)) { $('spdate').focus(); return; }
  const lon = wrap(EPH.sun(t)), kept = { name: $('spname').value.trim().slice(0, 40), deg: Math.floor(lon), lon, date: $('spdate').value, zone: z };
  if (tv) kept.time = tv;
  marks.push(kept); marks.sort((a, b) => markSun(a) - markSun(b)); marksSave();
  picked = kept; word = key(kept.name);
  const nm = $('spname').value; $('spform').reset(); $('spname').value = nm; $('spwhere').hidden = true;
  marksDraw(); drawMoment();
});
const spro = new ResizeObserver(() => { const small = $('spiral').clientWidth < 520; if (small !== $('spiral').classList.contains('small')) { $('spiral').classList.toggle('small', small); spiralDraw(); } });
spro.observe($('spiral'));
new ResizeObserver(() => {
  const tiny = svg.clientWidth < 430; svg.classList.toggle('tiny', tiny);
  /* on a phone the names give way to the key below, and the symbols move in a little */
  $('decang').querySelectorAll('.dglyph').forEach((g, i) => { const [x, y] = pt(30 * i + 15, tiny ? 438 : 447); g.setAttribute('x', n1(x)); g.setAttribute('y', n1(y)); });
}).observe(svg);

/* the new parts follow the wheel */
const drawMoment0 = drawMoment, marksDraw0 = marksDraw;
drawMoment = function () { drawMoment0(); signsDraw(EPH.sun(mom.t), EPH.moon(mom.t)); phasesDraw(EPH.elong(mom.t)); };
marksDraw = function () { marksDraw0(); spiralDraw(); };

/* clear all the kept days at once: asked once more, since they live only on this device */
function clearFold() {
  const one = marks.length === 1;
  $('clearall').hidden = !marks.length; $('clearask').hidden = false; $('clearsure').hidden = true;
  $('clearsay').textContent = `${one ? 'The one day kept here goes' : `All ${marks.length} days go`}, from the wheel and from the spiral, and can’t be brought back.`;
  $('clearno').textContent = one ? 'Keep it' : 'Keep them'; $('clearyes').textContent = one ? 'Clear it' : 'Clear them';
}
const marksDraw1 = marksDraw;
marksDraw = function () { marksDraw1(); clearFold(); };
$('clearask').addEventListener('click', () => { $('clearask').hidden = true; $('clearsure').hidden = false; $('clearno').focus({ preventScroll: true }); });
$('clearno').addEventListener('click', () => { clearFold(); $('clearask').focus({ preventScroll: true }); });
$('clearyes').addEventListener('click', () => { marks = []; picked = null; marksSave(); marksDraw(); drawMoment(); $('sp-3').focus({ preventScroll: true }); });


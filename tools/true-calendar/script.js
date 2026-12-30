{
__EPHEM__
const C = 550, LC = 220, RAD = Math.PI / 180, HOUR = 3600000, DAY = 24 * HOUR, FIRST = 5700, LAST = 6290;
const SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const GL = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'].map(g => g + '︎');
const SUN = '☉︎', MOON = '☽︎';
/* each sign in the colour of its element: fire, earth, air, water, three times round */
const ELEM = ['fi','ea','ai','wa'];
const PH = ['new','crescent','first quarter','gibbous','full','disseminating','last quarter','balsamic'];
const PW = ['the seed','emergence','action','ripening','illumination','sharing','reorientation','distillation']; // a word for each phase, as in the guide
const MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const WD = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

const n1 = v => Math.round(v * 10) / 10;
const wrap = v => ((v % 360) + 360) % 360;
const sg = l => Math.floor(wrap(l) / 30) % 12;
const ord = l => Math.floor(wrap(l) % 30) + 1 + 'º';
const place = l => ord(l) + ' <span class="g">' + GL[sg(l)] + '</span>';
/* the minute within the degree, sixty to a degree: the Sun moves on by one about every 24 minutes of clock time */
const amin = l => two(Math.floor((wrap(l) % 1) * 60)) + '′';
const lunDeg = e => Math.min(360, Math.floor(e) + 1) + 'º';
const lunSign = e => { const v = Math.min(359.999, wrap(e)); return [Math.floor(v % 30) + 1 + 'º', GL[Math.floor(v / 30)]]; };
const phaseWord = e => PW[Math.floor(wrap(e + 2) / 45) % 8];
const phase = e => PH[Math.floor(wrap(e + 2) / 45) % 8]; // a phase takes its name two degrees early, as in sky-v1.js
const ptc = (c, l, r) => [c - r * Math.cos(l * RAD), c + r * Math.sin(l * RAD)];
const pt = (l, r) => ptc(C, l, r);
const two = n => String(n).padStart(2, '0');
/* the common calendar, read by the clock of a place: Greenwich, Universal Time, unless another is chosen */
let zone = 'UTC';
const fmts = {};
function zp(t) {
  let f = fmts[zone];
  if (!f) {
    const o = { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' };
    try { f = new Intl.DateTimeFormat('en-GB', { ...o, timeZoneName: 'shortOffset' }); } catch (e) { f = new Intl.DateTimeFormat('en-GB', { ...o, timeZoneName: 'short' }); }
    fmts[zone] = f;
  }
  const o = {}; for (const x of f.formatToParts(new Date(t))) o[x.type] = x.value;
  const y = +o.year, m = +o.month - 1, d = +o.day;
  return { y, m, d, wd: new Date(Date.UTC(y, m, d)).getUTCDay(), h: +o.hour % 24, mi: +o.minute, off: o.timeZoneName || '' };
}
/* the clock's distance from Universal Time at a moment, and the moment a place's clock reads a given date and time */
const offAt = t => { const q = zp(t); return Date.UTC(q.y, q.m, q.d, q.h, q.mi) - Math.floor(t / 60000) * 60000; };
function fromClock(y, m, d, h, mi) { const g = Date.UTC(y, m, d, h, mi); return g - offAt(g - offAt(g)); }
const offName = o => zone === 'UTC' || o === 'GMT' || o === 'UTC' ? 'UTC' : o.replace(/^GMT/, 'UTC').replace('-', '−');
/* the time zones, by country or region, each with the large cities that share its clock */
const ZONES = {
  'Canada': [
    ['America/Vancouver', 'British Columbia (Vancouver, Victoria)'],
    ['America/Whitehorse', 'Yukon (Whitehorse)'],
    ['America/Edmonton', 'Alberta, Northwest Territories (Calgary, Edmonton, Yellowknife)'],
    ['America/Regina', 'Saskatchewan (Regina, Saskatoon)'],
    ['America/Winnipeg', 'Manitoba (Winnipeg)'],
    ['America/Toronto', 'Ontario, Québec (Toronto, Ottawa, Montréal)'],
    ['America/Halifax', 'Nova Scotia, New Brunswick (Halifax, Moncton)'],
    ['America/St_Johns', 'Newfoundland (St. John’s)']
  ],
  'United States': [
    ['Pacific/Honolulu', 'Hawaii (Honolulu)'],
    ['America/Anchorage', 'Alaska (Anchorage)'],
    ['America/Los_Angeles', 'Pacific Time (Los Angeles, San Francisco, Seattle)'],
    ['America/Phoenix', 'Arizona (Phoenix, Tucson)'],
    ['America/Denver', 'Mountain Time (Denver, Salt Lake City, Santa Fe)'],
    ['America/Chicago', 'Central Time (Chicago, Dallas, New Orleans)'],
    ['America/New_York', 'Eastern Time (New York, Miami, Atlanta)']
  ],
  'Mexico, Central and South America': [
    ['America/Mexico_City', 'Mexico (Mexico City, Oaxaca, Guadalajara)'],
    ['America/Costa_Rica', 'Costa Rica, Guatemala, El Salvador'],
    ['America/Cancun', 'Quintana Roo (Cancún, Tulum)'],
    ['America/Bogota', 'Colombia, Peru, Ecuador, Panama'],
    ['America/Caracas', 'Venezuela, Bolivia, Puerto Rico'],
    ['America/Santiago', 'Chile (Santiago)'],
    ['America/Sao_Paulo', 'Brazil, Argentina, Uruguay (São Paulo, Buenos Aires)']
  ],
  'Europe and Africa': [
    ['Atlantic/Reykjavik', 'Iceland, Ghana, Senegal'],
    ['Europe/London', 'United Kingdom, Ireland, Portugal (London, Dublin, Lisbon)'],
    ['Africa/Casablanca', 'Morocco (Casablanca, Marrakesh)'],
    ['Africa/Lagos', 'Nigeria, Algeria, Tunisia (Lagos, Algiers, Tunis)'],
    ['Europe/Paris', 'Central Europe (Paris, Berlin, Madrid, Rome, Stockholm)'],
    ['Africa/Johannesburg', 'South Africa, Zimbabwe (Johannesburg, Cape Town, Harare)'],
    ['Africa/Cairo', 'Egypt (Cairo)'],
    ['Europe/Athens', 'Eastern Europe (Athens, Helsinki, Bucharest, Kyiv)'],
    ['Africa/Nairobi', 'Kenya, Ethiopia, Uganda (Nairobi, Addis Ababa)'],
    ['Europe/Istanbul', 'Türkiye (Istanbul, Ankara)'],
    ['Europe/Moscow', 'Western Russia (Moscow, Saint Petersburg)']
  ],
  'Asia': [
    ['Asia/Jerusalem', 'Israel (Jerusalem, Tel Aviv)'],
    ['Asia/Beirut', 'Lebanon (Beirut)'],
    ['Asia/Riyadh', 'Saudi Arabia, Iraq, Qatar, Jordan'],
    ['Asia/Tehran', 'Iran (Tehran)'],
    ['Asia/Dubai', 'Emirates, Oman, Georgia (Dubai, Muscat, Tbilisi)'],
    ['Asia/Kabul', 'Afghanistan (Kabul)'],
    ['Asia/Karachi', 'Pakistan, Uzbekistan (Karachi, Lahore, Tashkent)'],
    ['Asia/Kolkata', 'India, Sri Lanka (Delhi, Mumbai, Bangalore, Colombo)'],
    ['Asia/Kathmandu', 'Nepal (Kathmandu)'],
    ['Asia/Dhaka', 'Bangladesh, Bhutan (Dhaka, Thimphu)'],
    ['Asia/Yangon', 'Myanmar (Yangon)'],
    ['Asia/Bangkok', 'Thailand, Vietnam, Java (Bangkok, Hanoi, Jakarta)'],
    ['Asia/Singapore', 'Singapore, Malaysia, Bali, Philippines'],
    ['Asia/Shanghai', 'China, Hong Kong, Taiwan (Beijing, Shanghai, Taipei)'],
    ['Asia/Tokyo', 'Japan, South Korea (Tokyo, Seoul)']
  ],
  'Australia and the Pacific': [
    ['Australia/Perth', 'Western Australia (Perth)'],
    ['Australia/Darwin', 'Northern Territory (Darwin)'],
    ['Australia/Brisbane', 'Queensland (Brisbane, Cairns)'],
    ['Australia/Adelaide', 'South Australia (Adelaide)'],
    ['Australia/Sydney', 'New South Wales, Victoria, Tasmania (Sydney, Melbourne, Hobart)'],
    ['Pacific/Noumea', 'New Caledonia, Solomon Islands'],
    ['Pacific/Fiji', 'Fiji (Suva)'],
    ['Pacific/Auckland', 'New Zealand (Auckland, Wellington)'],
    ['Pacific/Apia', 'Samoa (Apia)']
  ]
};
const cityOf = z => z.split('/').pop().replace(/_/g, ' ');
const CITIES = Object.fromEntries(Object.values(ZONES).flat());
const placeName = z => z === 'UTC' ? 'Greenwich' : CITIES[z] || cityOf(z);
const hm = t => { const q = zp(t); return two(q.h) + ':' + two(q.mi); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function day(t, withYear) { const q = zp(t); return WD[q.wd].slice(0, 3) + ' ' + q.d + ' ' + MON[q.m].slice(0, 3) + (withYear ? ' ' + q.y : ''); }
function eclipse(ecl, full) { return (/^[aeiou]/.test(ecl) ? 'an ' : 'a ') + ecl + ' eclipse of the ' + (full ? 'Moon' : 'Sun'); }

function sectorc(c, a, b, r1, r2) {
  const [x1, y1] = ptc(c, a, r2), [x2, y2] = ptc(c, b, r2), [x3, y3] = ptc(c, b, r1), [x4, y4] = ptc(c, a, r1), big = b - a > 180 ? 1 : 0;
  return `M${n1(x1)} ${n1(y1)}A${r2} ${r2} 0 ${big} 0 ${n1(x2)} ${n1(y2)}L${n1(x3)} ${n1(y3)}A${r1} ${r1} 0 ${big} 1 ${n1(x4)} ${n1(y4)}Z`;
}
const sector = (a, b, r1, r2) => sectorc(C, a, b, r1, r2);
function arcc(c, a, b, r) { const [x1, y1] = ptc(c, a, r), [x2, y2] = ptc(c, b, r); return `M${n1(x1)} ${n1(y1)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${n1(x2)} ${n1(y2)}`; }
const arc = (a, b, r) => arcc(C, a, b, r);
function linec(c, l, r1, r2, cls) { const [x1, y1] = ptc(c, l, r1), [x2, y2] = ptc(c, l, r2); return `<line class="${cls}" x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}"/>`; }
const line = (l, r1, r2, cls) => linec(C, l, r1, r2, cls);
function circ(r, cls, c = C) { return `<circle class="${cls}" cx="${c}" cy="${c}" r="${r}"/>`; }
function label(l, r, s, cls, tangent) {
  const [x, y] = pt(l, r);
  let tr = '';
  if (tangent) { let a = ((270 - l + 540) % 360) - 180; if (a > 90) a -= 180; else if (a < -90) a += 180; tr = ` transform="rotate(${n1(a)} ${n1(x)} ${n1(y)})"`; }
  return `<text class="${cls}" x="${n1(x)}" y="${n1(y)}"${tr}>${s}</text>`;
}
function txt(x, y, s, cls, anchor) { return `<text class="${cls}" x="${n1(x)}" y="${n1(y)}"${anchor ? ` style="text-anchor:${anchor}"` : ''}>${s}</text>`; }
function star(x, y, R1, R2) { return [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const r = i % 2 ? R2 : R1, a = i * 45 * RAD; return n1(x + r * Math.sin(a)) + ',' + n1(y - r * Math.cos(a)); }).join(' '); }
/* the Moon as it looks at a given angle from the Sun */
function moonIcon(x, y, r, e) {
  const k = Math.cos(e * RAD), waxing = e < 180, rx = Math.abs(k) * r, s1 = waxing ? 1 : 0, s2 = ((k > 0) === waxing) ? 0 : 1;
  return `<circle class="mdark" cx="${n1(x)}" cy="${n1(y)}" r="${r}"/><path class="mlit" d="M${n1(x)} ${n1(y - r)}A${r} ${r} 0 0 ${s1} ${n1(x)} ${n1(y + r)}A${n1(rx)} ${r} 0 0 ${s2} ${n1(x)} ${n1(y - r)}Z"/><circle class="mring" cx="${n1(x)}" cy="${n1(y)}" r="${r}"/>`;
}
const sunDisc = (x, y, r) => `<circle class="sunm" cx="${n1(x)}" cy="${n1(y)}" r="${r}"/><circle class="sund" cx="${n1(x)}" cy="${n1(y)}" r="${n1(r / 4)}"/>`;

/* a year of the world, worked out once and kept */
const cache = {};
function yearOf(am) {
  if (cache[am]) return cache[am];
  const y = EPH.year(am);
  /* the Moon's light, every six hours: the Sun's place and the lunation */
  y.glow = [];
  for (let t = y.t0; t <= y.t1 + 6 * HOUR; t += 6 * HOUR) y.glow.push([wrap(EPH.sun(t)), EPH.elong(t)]);
  return (cache[am] = y);
}
/* the moment the Sun reaches a longitude within a year */
function whenSun(y, target) {
  if (target <= 0) return y.t0;
  if (target >= 360) return y.t1;
  const g = y.t0 + target / 360 * (y.t1 - y.t0);
  return EPH.solve(EPH.sun, target, g - 4 * DAY, g + 4 * DAY);
}
/* the lunation a moment falls in: its New Moon, its Full Moon, the next New Moon */
function lunationOf(t) {
  const back = EPH.crossings(EPH.elong, 0, t - 31 * DAY, t, DAY / 2), t0 = back[back.length - 1];
  return { t0, tf: EPH.crossings(EPH.elong, 180, t0 + 10 * DAY, t0 + 20 * DAY, DAY / 2)[0], t1: EPH.crossings(EPH.elong, 0, t0 + 25 * DAY, t0 + 33 * DAY, DAY / 2)[0] };
}
/* the moment the Moon reaches a longitude, the nearest to a given moment: within half a month either side */
function whenMoon(target, near) {
  const off = ((wrap(target - EPH.moon(near)) + 180) % 360) - 180, g = near + off / 13.176 * DAY;
  return EPH.solve(EPH.moon, target, g - 2.5 * DAY, g + 2.5 * DAY);
}
/* the moment the Sun reaches a longitude, the nearest to a given moment: across the turn of the year too */
function whenSunNear(target, near) {
  const off = ((wrap(target - EPH.sun(near)) + 180) % 360) - 180, g = near + off / 0.98565 * DAY;
  return EPH.solve(EPH.sun, target, g - 8 * DAY, g + 8 * DAY);
}
function amOf(t) { const ce = new Date(t).getUTCFullYear(); return t >= EPH.ingress(ce) ? ce + 3894 : ce + 3893; }

const svg = document.getElementById('wheel');
const $ = id => document.getElementById(id);

/* the face: signs and degrees, the same every year */
(function face() {
  let s = circ(527, 'track');
  for (let i = 0; i < 12; i++) s += `<path class="tint ${ELEM[i % 4]}" d="${sector(30 * i, 30 * i + 30, 410, 500)}"/>`;
  for (let i = 0; i < 12; i++) {
    s += line(30 * i, 410, 500, 'sep');
    s += label(30 * i + 15, 466, GL[i], 'glyph ' + ELEM[i % 4]);
    s += label(30 * i + 15, 427, SIGNS[i].toLowerCase(), 'sname', true);
  }
  for (let d = 0; d < 360; d++) s += line(d, 410 - (d % 10 === 0 ? 20 : d % 5 === 0 ? 13 : 7), 410, d % 5 ? 'tick' : 'tick m');
  for (let i = 0; i < 12; i++) for (let k = 5; k <= 30; k += 5) s += label(30 * i + k - 0.5, 377, k, 'dnum fine');
  s += circ(500, 'ring') + circ(410, 'ring') + circ(350, 'ring') + circ(296, 'ring');
  $('face').innerHTML = s;
  let g = '';
  for (let q = 0; q < 4; q++) g += line(90 * q, 296, 500, 'gate');
  $('gates').innerHTML = g;
})();

/* the lunation circle: the same twelve signs begun at the New Moon, the eight phases inside */
(function lunFace() {
  let s = circ(205, 'ring', LC) + circ(170, 'ring', LC) + circ(140, 'track', LC);
  for (let d = 0; d < 360; d += 5) s += linec(LC, d, 170 - (d % 45 === 0 ? 11 : 5), 170, d % 45 ? 'tick' : 'tick m');
  for (let i = 0; i < 12; i++) {
    s += linec(LC, 30 * i, 170, 205, i % 3 ? 'sep' : 'qsep');
    const [x, y] = ptc(LC, 30 * i + 15, 187.5);
    s += `<text class="lg" id="lg${i}" x="${n1(x)}" y="${n1(y)}">${GL[i]}</text>`;
  }
  for (let k = 0; k < 8; k++) { const [x, y] = ptc(LC, 45 * k + 22.5, 106); s += `<g class="ph" id="ph${k}">${moonIcon(x, y, 9, 45 * k)}</g>`; }
  $('lunface').innerHTML = s;
})();

/* the moment the page shows: now, a day held, or a day under the pointer */
let cur = 0, mom = { t: Date.now(), kind: 'now' }, held = null, faceOnly = false, marks = [], move = 'sun';
/* what a touch on the wheel moves: the Sun, a day for each degree, or the Moon, about two hours for each */
const degOf = t => Math.floor(wrap(move === 'moon' ? EPH.moon(t) : EPH.sun(t)));

/* the year's rings: the Moon's light and the year at the centre */
function yearLayer(y) {
  if (faceOnly) {
    $('yearg').innerHTML = `<line class="blankline" x1="${C - 80}" y1="${C + 8}" x2="${C + 80}" y2="${C + 8}"/>` + txt(C, C + 42, 'the year of the world', 'yname');
    return;
  }
  let s = circ(323, 'night');
  /* solid steps of moonlight on night, overlapping a hair so no seam shows */
  const q = e => Math.round((1 - Math.cos(e * RAD)) / 2 * 40), G = y.glow;
  for (let i = 0; i < G.length - 1;) {
    const v = q(G[i][1]); let j = i + 1;
    while (j < G.length - 1 && q(G[j][1]) === v) j++;
    const a = G[i][0], b = a + wrap(G[j][0] - a);
    if (v > 0) s += `<path style="fill:color-mix(in srgb,var(--moon) ${v * 2.5}%,var(--night))" d="${sector(a, Math.min(360.05, b + 0.12), 296, 350)}"/>`;
    i = j;
  }
  for (const p of y.phases) {
    if (p.k !== 0 && p.k !== 2) continue;
    const [x, yy] = pt(p.sun, 323);
    if (p.ecl) s += `<circle class="ecl" cx="${n1(x)}" cy="${n1(yy)}" r="14"/>`;
    s += `<circle class="${p.k ? 'full' : 'new'}" cx="${n1(x)}" cy="${n1(yy)}" r="9"/>`;
  }
  s += txt(C, C - 140, y.am, 'cyear');
  $('yearg').innerHTML = s;
}

/* the day on the wheel: its degree, its lunation, the Sun and the Moon, the date at the centre */
function drawMoment() {
  const t = mom.t, y = yearOf(cur), sun = wrap(EPH.sun(t)), moon = wrap(EPH.moon(t)), e = wrap(moon - sun), L = lunationOf(t), d = Math.floor(sun);
  const dm = move === 'moon' ? Math.floor(moon) : d;
  let s = `<path class="sel" d="${sector(dm, dm + 1, 296, 500)}"/>`;
  if (!faceOnly) {
    /* this lunation, along the year's light */
    const a = Math.max(L.t0, y.t0), b = Math.min(L.t1, y.t1);
    const la = a === y.t0 ? 0 : wrap(EPH.sun(a)), lb = b === y.t1 ? 360 : wrap(EPH.sun(b));
    s += `<path class="lunyear" d="${arc(la, lb, 284)}"/>`;
    if (L.t0 > y.t0) s += line(la, 277, 291, 'lunend');
    if (L.t1 < y.t1) s += line(lb, 277, 291, 'lunend');
    /* the lunation ring: the twelve signs begun again at the Sun, the sign the Moon has reached lit */
    const ls = Math.min(11, Math.floor(e / 30));
    s += `<path class="lunhi" d="${sector(sun + 30 * ls, sun + 30 * ls + 30, 222, 270)}"/>` + circ(222, 'ring') + circ(270, 'ring');
    for (let i = 0; i < 12; i++) s += line(sun + 30 * i, 222, 270, i % 3 ? 'sep' : 'qsep') + label(sun + 30 * i + 15, 246, GL[i], i === ls ? 'lglyph on' : 'lglyph');
    const [ax, ay] = pt(sun, 214), [bx, by] = pt(moon, 214);
    s += `<path class="lun" d="${arc(sun, sun + e, 214)}"/>` + sunDisc(ax, ay, 8) + moonIcon(bx, by, 10, e);
    /* the solar date, large */
    s += `<text class="sdate" x="${C}" y="${C - 50}"><tspan>${ord(sun)}</tspan><tspan class="sglyph ${ELEM[sg(sun) % 4]}" dx="12">${GL[sg(sun)]}</tspan><tspan class="smin" dx="10">${amin(sun)}</tspan></text>`;
    s += txt(C, C + 18, SIGNS[sg(sun)].toLowerCase(), 'ssign');
    const [ld, lg] = lunSign(e);
    s += txt(C, C + 70, `the lunation ${lunDeg(e)}`, 'clab');
    s += `<text class="clun" x="${C}" y="${C + 108}">${ld} <tspan class="g">${lg}</tspan> · ${phase(e)}</text>`;
  }
  /* the two hands on the rim, and the gold arc from the Sun on to the Moon */
  s += `<path class="lun" d="${arc(sun, sun + e, 527)}"/>`;
  const [sx, sy] = pt(sun, 527), [mx, my] = pt(moon, 527);
  const [vx, vy] = move === 'moon' ? [mx, my] : [sx, sy];
  s += `<circle class="mover" cx="${n1(vx)}" cy="${n1(vy)}" r="20"/>` + sunDisc(sx, sy, 14) + moonIcon(mx, my, 12, e);
  $('liveg').innerHTML = s;
  dayCard(t, sun, moon, e);
  lunCard(t, e, L);
  clockDraw(t);
}

/* the translator: the moment on the wheel by the clock of a place */
function clockDraw(t) {
  const q = zp(t);
  $('clockday').textContent = `${WD[q.wd]} ${q.d} ${MON[q.m]} ${q.y}`;
  $('clocktime').textContent = two(q.h) + ':' + two(q.mi);
  $('clockzone').textContent = (zone === 'UTC' ? 'Greenwich · Universal Time' : placeName(zone)) + (zone === 'UTC' ? '' : ' · ' + offName(q.off));
  if (document.activeElement !== $('clockdate')) $('clockdate').value = `${String(q.y).padStart(4, '0')}-${two(q.m + 1)}-${two(q.d)}`;
  if (document.activeElement !== $('clockhm')) $('clockhm').value = two(q.h) + ':' + two(q.mi);
}

/* the day, read as the guide reads it */
function dayCard(t, sun, moon, e) {
  const am = amOf(t), y = yearOf(cur), d = Math.floor(sun);
  const unit = move === 'moon' || mom.kind === 'clock' ? 'moment' : 'day';
  $('dayhead').textContent = mom.kind === 'now' ? 'Now' : mom.kind === 'hover' ? 'A ' + unit : 'A ' + unit + ' held';
  $('dayline').innerHTML = `${am} · <span class="g">${SUN}</span> ${place(sun)} <small class="mn">${amin(sun)}</small> – <span class="g">${MOON}</span> ${place(moon)}`;
  /* the ordinary calendar's day under the line, by the clock the page is reading, so it can be seen turning over as the Sun moves (Ana, 30 Dec 2026) */
  const q = zp(t); $('daydate').textContent = `${WD[q.wd]} ${q.d} ${MON[q.m]} ${q.y}`;
  const [ld, lg] = lunSign(e);
  $('daymore').innerHTML = `From the Sun on to the Moon, <b>${lunDeg(e)}</b>: the lunation is in <b>${SIGNS[Math.min(11, Math.floor(e / 30))]}</b>, ${ld} <span class="g">${lg}</span>, ${phase(e)}.`;
  /* the same solar day in another year: the Sun is back, the Moon is not */
  const tn = Date.now(), en = EPH.elong(tn);
  let note = '';
  if (mom.kind !== 'now' && Math.floor(wrap(EPH.sun(tn))) === d && am !== amOf(tn))
    note = `The Sun comes back to ${place(sun)} every year, so the solar date returns. The Moon keeps its own count: today the lunation is ${lunDeg(en)}, ${phase(en)}; on this day in ${am}, ${lunDeg(e)}, ${phase(e)}.`;
  $('daynote').innerHTML = note;
  $('daynote').hidden = !note;
  const ev = [];
  for (const g of y.gates) if (g.deg === d) ev.push(`The Sun enters ${SIGNS[g.deg / 30]}${g.deg === 0 ? ', and ' + y.am + ' begins' : ''}.`);
  for (const p of y.phases) if (Math.floor(p.sun) === d) ev.push(`${['New Moon', 'First quarter', 'Full Moon', 'Last quarter'][p.k]}${p.ecl ? ', ' + eclipse(p.ecl, p.k === 2) : ''}, the Moon at <span class="g">${MOON}</span> ${place(p.moon)}.`);
  for (const m of marks) if (m.deg === d) ev.push(`✦ ${esc(m.name || 'A day of your own')}.`);
  $('dayev').innerHTML = ev.map(x => `<li>${x}</li>`).join('');
  $('dayev').hidden = !ev.length;
  $('backnow').hidden = held === null;
}

/* this lunation, drawn on its own circle and told in solar dates */
function lunCard(t, e, L) {
  const [ld, lg] = lunSign(e), [sx, sy] = ptc(LC, 0, 140), [mx, my] = ptc(LC, e, 140), k = Math.floor(wrap(e + 2) / 45) % 8; // the ring sits on the phase that is named
  const ls = Math.min(11, Math.floor(e / 30));
  $('lunback').innerHTML = `<path class="lunhi" d="${sectorc(LC, 30 * ls, 30 * ls + 30, 170, 205)}"/>`;
  for (let i = 0; i < 12; i++) $('lg' + i).classList.toggle('on', i === ls);
  let s = `<path class="lun" d="${arcc(LC, 0, e, 140)}"/>` + sunDisc(sx, sy, 10) + moonIcon(mx, my, 14, e);
  const [px, py] = ptc(LC, 45 * k + 22.5, 106);
  s += `<circle class="phon" cx="${n1(px)}" cy="${n1(py)}" r="14"/>`;
  s += txt(LC, 148, 'sun to moon', 'lcap') + txt(LC, 190, lunDeg(e), 'lbig');
  s += `<text class="lsign" x="${LC}" y="${234}">${ld} <tspan class="g">${lg}</tspan> ${SIGNS[ls]}</text>` + txt(LC, 260, phase(e), 'lphase') + txt(LC, 283, phaseWord(e), 'lword');
  $('lunlive').innerHTML = s;
  for (let i = 0; i < 8; i++) $('ph' + i).classList.toggle('on', i === k);
  const rows = [[L.t0, 0, 'New Moon', 'the lunation begins'], [L.tf, 180, 'Full Moon', ''], [L.t1, 0, 'New Moon', 'the next begins']];
  $('lunev').innerHTML = rows.map(([tt, a, nm, note]) => {
    const ecl = EPH.eclipse(tt, a === 180), past = tt <= t;
    return `<li><button type="button" data-t="${tt}" class="${past ? 'past' : ''}"><svg viewBox="0 0 20 20" aria-hidden="true">${moonIcon(10, 10, 8, a)}</svg><span>${nm}${ecl ? ', ' + eclipse(ecl, a === 180) : ''}${note ? ` <span class="w">· ${note}</span>` : ''}</span><span class="nb"><span class="g">${SUN}</span> ${place(EPH.sun(tt))}</span></button></li>`;
  }).join('');
}

/* the year's New and Full Moons, and the Sun entering the four signs */
function table() {
  const y = yearOf(cur), rows = [], tn = Date.now();
  for (const g of y.gates) rows.push({ t: g.t, what: g.deg === 0 ? `The Sun enters Aries · ${y.am} begins` : `The Sun enters ${SIGNS[g.deg / 30]}`, sun: g.deg, moon: EPH.moon(g.t), gate: true });
  for (const p of y.phases) if (p.k === 0 || p.k === 2) rows.push({ t: p.t, what: (p.k ? 'Full Moon' : 'New Moon') + (p.ecl ? ' · ' + eclipse(p.ecl, p.k === 2) : ''), sun: p.sun, moon: p.moon });
  rows.push({ t: y.t1, what: `The Sun enters Aries · ${y.am + 1} begins`, sun: 0, moon: EPH.moon(y.t1), gate: true, end: true });
  rows.sort((a, b) => a.t - b.t);
  let lastYear = 0, nextDone = false;
  $('days').tBodies[0].innerHTML = rows.map(r => {
    const q = zp(r.t), yr = q.y, show = yr !== lastYear;
    lastYear = yr;
    const isNext = !nextDone && r.t > tn && tn >= y.t0;
    if (isNext) nextDone = true;
    const cls = [r.gate ? 'gate' : '', r.end ? '' : 'pick', isNext ? 'next' : ''].join(' ').trim();
    const e = wrap(r.moon - r.sun), lun = r.gate ? `<span class="t">the lunation ${lunDeg(e)}, ${phase(e)}</span>` : '';
    return `<tr class="${cls}" data-t="${r.end ? '' : r.t}"><td class="nb">${place(r.sun)}</td><td>${r.what}</td><td class="nb">${place(r.moon)}${lun}</td><td class="cd"><span class="nb">${q.d} ${MON[q.m].slice(0, 3)}${show ? ' ' + yr : ''}</span><span class="t">${hm(r.t)}</span></td></tr>`;
  }).join('');
  $('daystitle').textContent = `The New and Full Moons of ${y.am}`;
  $('daysut').textContent = `Common dates and times by the clock of ${zone === 'UTC' ? 'Greenwich, in Universal Time' : placeName(zone)}. Touch a row to read that day on the wheel.`;
}

/* marks on the face: degrees kept from year to year. A mark keeps the date it was given and the Sun's exact
   place then, so the day reads as it was entered, and each year's return is the Sun's own, not the start of
   its degree, which can fall the day before. Marks from before 27 Dec 2026 hold only a degree: its middle is used. */
/* read by another place's clock, the clock above left as it is */
function inZone(z, f) { const keep = zone; zone = z; try { return f(); } finally { zone = keep; } }
const markSun = m => m.lon === undefined ? m.deg + 0.5 : m.lon;
/* the moment of the day itself, by its own place's clock: noon where no time was given */
function markTime(m) {
  if (!m.date) return NaN;
  const [y, mo, d] = m.date.split('-').map(Number), [h, mi] = (m.time || '12:00').split(':').map(Number);
  const t = inZone(m.zone || zone, () => fromClock(y, mo - 1, d, h, mi));
  return inRange(t) ? t : NaN;
}
function markDay(m) { const [y, mo, d] = m.date.split('-').map(Number); return `${d} ${MON[mo - 1]} ${y}${m.time ? ', ' + m.time : ''}`; }
/* The stars stand outside the ring, clear of the Sun's and the Moon's track, so they can be picked (Ana, 30 Dec 2026).
   Days close together move apart, and a fine line leads each back to its degree. With the planets on, they stand outside those too. */
let stars = [];
const STARROOM = 3.4;
function starsDraw(wide = planetsOn) {
  const R = wide ? 634 : 574, n = marks.length, room = Math.min(STARROOM, 330 / Math.max(1, n));
  const Q = marks.map(m => ({ m, l: m.deg + 0.5 })).sort((a, b) => a.l - b.l);
  /* begin after the widest empty stretch, then the nearest places that keep the order and the room */
  let from = 0, widest = -1;
  Q.forEach((q, i) => { const gap = n > 1 ? wrap(q.l - Q[(i + n - 1) % n].l) : 360; if (gap > widest) { widest = gap; from = i; } });
  const row = Q.map((q, i) => Q[(from + i) % n]), L0 = n ? row[0].l : 0, runs = [];
  row.forEach((q, i) => {
    runs.push({ sum: wrap(q.l - L0) - i * room, k: 1 });
    while (runs.length > 1 && runs[runs.length - 1].sum / runs[runs.length - 1].k < runs[runs.length - 2].sum / runs[runs.length - 2].k) { const r = runs.pop(), p = runs[runs.length - 1]; p.sum += r.sum; p.k += r.k; }
  });
  let i = 0; stars = [];
  for (const r of runs) for (let j = 0; j < r.k; j++, i++) { const at = L0 + r.sum / r.k + i * room, [x, y] = pt(at, R); stars.push({ m: row[i].m, l: row[i].l, at, x, y }); }
  $('retg').innerHTML = stars.map(q => {
    const [x1, y1] = pt(q.l, 550), [x2, y2] = pt(q.at, R - 15);
    return line(q.l, 296, 410, 'retl') + (Math.abs(q.at - q.l - 360 * Math.round((q.at - q.l) / 360)) > (wide ? 0.6 : 3) ? `<line class="retto" x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}"/>` : '')
      + `<g class="retstar"><title>${esc(q.m.name || 'A day')}</title><circle cx="${n1(q.x)}" cy="${n1(q.y)}" r="17"/><polygon class="ret" points="${star(q.x, q.y, 15, 4.8)}"/></g>`;
  }).join('');
  wheelBox(wide);
}
function marksDraw() {
  starsDraw();
  /* the day itself first; under it the Sun's return, always in the present year,
     whatever year the wheel is on, so going from star to star never carries a year along */
  const ry = yearOf(amOf(Date.now()));
  $('marks').innerHTML = marks.map((m, i) => {
    const nm = esc(m.name || 'A day'), head = `✦ <b>${nm}</b> · <span class="g">${SUN}</span> ${place(markSun(m))}`;
    const own = markTime(m), am = isNaN(own) ? 0 : amOf(own), back = whenSun(ry, markSun(m));
    const on = inZone(m.zone || zone, () => day(back, true));
    const lines = am
      ? `<button type="button" class="go" data-own="${i}"><span>${head}</span><span class="w">${markDay(m)}. Show that day&nbsp;→</span></button>` + (ry.am === am ? '' : `<button type="button" class="go" data-go="${back}"><span class="w">The Sun’s return in ${ry.am}: ${on}&nbsp;→</span></button>`)
      : `<button type="button" class="go" data-go="${back}"><span>${head}</span><span class="w">In ${ry.am} the Sun comes to it ${on}. Show it on the wheel&nbsp;→</span></button>`;
    return `<li><div>${lines}</div><button type="button" data-i="${i}" aria-label="Remove ${nm}">×</button></li>`;
  }).join('');
  $('listfold').hidden = !marks.length;
  $('listsay').textContent = marks.length === 1 ? 'Your day' : `Your ${marks.length} days`;
}
/* marks keep the key they were first saved under, so none are lost */
function marksSave() { try { localStorage.setItem('timeless-marks', JSON.stringify(marks)); } catch (e) { } }
try { const v = JSON.parse(localStorage.getItem('timeless-marks') || '[]'); if (Array.isArray(v)) marks = v.filter(m => m && Number.isInteger(m.deg) && m.deg >= 0 && m.deg < 360).map(m => {
  const k = { name: String(m.name || '').slice(0, 40), deg: m.deg };
  if (typeof m.lon === 'number' && Math.floor(m.lon) === m.deg) k.lon = m.lon;
  if (/^\d{4}-(0[1-9]|1[0-2])-\d\d$/.test(m.date)) { k.date = m.date; if (/^\d\d:\d\d$/.test(m.time)) k.time = m.time; }
  if (m.sky) k.sky = m.sky === 'min' ? 'min' : true;
  if (typeof m.zone === 'string') try { new Intl.DateTimeFormat('en', { timeZone: m.zone }); k.zone = m.zone; } catch (e) { }
  return k;
}); } catch (e) { }

function drawYear() {
  const y = yearOf(cur);
  $('yearin').value = cur;
  $('yearce').textContent = y.ce + ' – ' + (y.ce + 1);
  $('prev').disabled = cur === FIRST; $('next').disabled = cur === LAST;
  yearLayer(y); table(); marksDraw();
}
function setMoment(t, kind) {
  mom = { t, kind };
  const am = amOf(t);
  if (am !== cur) { cur = am; drawYear(); }
  drawMoment();
}
/* a day of one's own is read by the clock of its own place; "Back to now" gives the reader's chosen clock back */
let home = 'UTC';
function setZone(z) {
  if (z === zone) return;
  zone = z; $('clockplace').value = z;
  if ($('clockplace').value !== z) placesFill();
  if (cur) { table(); marksDraw(); }
}
function showMark(m) {
  setZone(m.zone || zone);
  const own = markTime(m);
  if (isNaN(own)) hold(whenSun(yearOf(amOf(Date.now())), markSun(m))); /* no date kept: the Sun's return in the present year */
  else hold(own, m.time ? 'clock' : 'held');
  svg.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
const toNow = () => { setZone(home); held = null; setMoment(Date.now(), 'now'); };
const hold = (t, kind = 'held') => { held = t; setMoment(t, kind); };
const inRange = t => { const a = amOf(t); return a >= FIRST && a <= LAST; };
/* another year, the Sun on the same point of the zodiac */
function toYear(am) {
  am = Math.max(FIRST, Math.min(LAST, am | 0));
  if (am === cur) { $('yearin').value = cur; return; }
  hold(whenSun(yearOf(am), wrap(EPH.sun(mom.t))));
}
function setMode(face) {
  faceOnly = face;
  $('mode-face').setAttribute('aria-pressed', String(face)); $('mode-year').setAttribute('aria-pressed', String(!face));
  yearLayer(yearOf(cur)); drawMoment();
}

/* touch and keys */
/* where the pointer stands on the wheel: its longitude, and how far out */
function pointAt(ev) {
  const p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY;
  const q = p.matrixTransform(svg.getScreenCTM().inverse());
  return { l: wrap(Math.atan2(q.y - C, C - q.x) / RAD), r: Math.hypot(q.x - C, q.y - C) };
}
function degreeAt(ev) { const a = pointAt(ev); return a.r < 280 || a.r > 548 ? null : Math.floor(a.l) % 360; }
/* the gold star under the pointer, outside the ring: touched, it opens its own day and year. A finger is given more room than a mouse */
function starAt(ev) {
  const p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY;
  const c = svg.getScreenCTM(), q = p.matrixTransform(c.inverse()); if (Math.hypot(q.x - C, q.y - C) < 548) return null;
  const off = s => Math.hypot(q.x - s.x, q.y - s.y), near = Math.max(20, (ev.pointerType === 'mouse' ? 10 : 22) / c.a);
  const best = [...stars].sort((a, b) => off(a) - off(b))[0];
  return best && off(best) < near ? best.m : null;
}
/* the one that moves can be taken hold of along its line, and dragged */
function onMover(ev) {
  const a = pointAt(ev); if (a.r < 200 || a.r > 552) return false;
  const l = move === 'moon' ? EPH.moon(mom.t) : EPH.sun(mom.t);
  return Math.abs(((a.l - l + 540) % 360) - 180) < 6;
}
let drag = null, dragged = false, frame = 0;
svg.addEventListener('pointerdown', ev => {
  if (ev.button > 0 || degreeAt(ev) === null && !onMover(ev)) return;
  if (ev.pointerType !== 'mouse' && !onMover(ev)) return;
  drag = { x: ev.clientX, y: ev.clientY, moved: false };
  svg.setPointerCapture(ev.pointerId);
});
/* on a touch screen, a finger on the Sun or the Moon drags it instead of scrolling the page */
svg.addEventListener('touchstart', ev => { const tt = ev.touches[0]; if (tt && onMover(tt)) ev.preventDefault(); }, { passive: false });
function dragTo(ev) {
  if (!drag.moved) { if (Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) < 5) return; drag.moved = true; svg.classList.add('dragging'); }
  const a = pointAt(ev);
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const t = move === 'moon' ? whenMoon(a.l, mom.t) : whenSunNear(a.l, mom.t);
    if (inRange(t)) hold(t);
  });
}
function dragEnd() { if (!drag) return; dragged = drag.moved; drag = null; svg.classList.remove('dragging'); }
svg.addEventListener('pointerup', dragEnd);
svg.addEventListener('pointercancel', dragEnd);
const midDeg = (am, d) => whenSun(yearOf(am), d + 0.5);
/* the moment the moving one stands at a degree: the Sun within the year shown, the Moon nearest the moment held */
const moveTo = (c, near) => move === 'moon' ? whenMoon(c + 0.5, near) : midDeg(cur, c);
svg.addEventListener('pointermove', ev => {
  if (drag) { dragTo(ev); return; }
  if (ev.pointerType === 'mouse') { svg.classList.toggle('grab', onMover(ev)); svg.classList.toggle('onstar', !!starAt(ev)); }
  if (held !== null || ev.pointerType !== 'mouse') return;
  const c = degreeAt(ev);
  if (c === null) { if (mom.kind === 'hover') toNow(); return; }
  if (mom.kind !== 'hover' || degOf(mom.t) !== c) { const t = moveTo(c, Date.now()); if (inRange(t)) setMoment(t, 'hover'); }
});
svg.addEventListener('pointerleave', ev => { if (held === null && mom.kind === 'hover') toNow(); });
svg.addEventListener('click', ev => {
  if (dragged) { dragged = false; return; }
  const kept = starAt(ev); if (kept) { showMark(kept); return; }
  const c = degreeAt(ev); if (c === null) return;
  if (held !== null && degOf(held) === c) { toNow(); return; }
  const t = moveTo(c, held === null ? Date.now() : held);
  if (inRange(t)) hold(t);
});
svg.addEventListener('keydown', ev => {
  const k = ev.key;
  if (k === 'ArrowLeft' || k === 'ArrowDown' || k === 'ArrowRight' || k === 'ArrowUp') {
    ev.preventDefault();
    const step = k === 'ArrowRight' || k === 'ArrowUp' ? 1 : -1;
    if (move === 'moon') { const t = whenMoon(degOf(mom.t) + step + 0.5, mom.t); if (inRange(t)) hold(t); return; }
    let am = cur, d = degOf(mom.t) + step;
    if (d > 359) { d -= 360; am++; } else if (d < 0) { d += 360; am--; }
    if (am >= FIRST && am <= LAST) hold(midDeg(am, d));
  } else if (k === 'Escape') toNow();
});
$('days').addEventListener('click', ev => {
  const tr = ev.target.closest('tr.pick'); if (!tr) return;
  hold(+tr.dataset.t + 1000); svg.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
$('lunev').addEventListener('click', ev => { const b = ev.target.closest('button[data-t]'); if (b) hold(+b.dataset.t + 1000); });
$('backnow').addEventListener('click', toNow);
$('prev').addEventListener('click', () => toYear(cur - 1));
$('next').addEventListener('click', () => toYear(cur + 1));
$('yearin').addEventListener('change', () => { let v = parseInt($('yearin').value, 10); if (v >= 1806 && v <= 2396) v += 3894; if (v >= FIRST && v <= LAST) toYear(v); else $('yearin').value = cur; });
$('mode-year').addEventListener('click', () => setMode(false));
const HINT = {
  sun: 'Touch a degree and the Sun goes there, or take hold of the Sun and drag it round: a day for each degree, the Moon running on about thirteen degrees a day. Dragged past Aries, it carries on into the next year.',
  moon: 'Touch a degree and the Moon goes there, the nearest time it stands on that degree, or take hold of the Moon and drag it round, lunation after lunation: about two hours for each degree, while the Sun barely moves.'
};
function setMove(m) {
  move = m;
  $('move-sun').setAttribute('aria-pressed', String(m === 'sun')); $('move-moon').setAttribute('aria-pressed', String(m === 'moon'));
  $('movehint').textContent = HINT[m];
  drawMoment();
}
$('move-sun').addEventListener('click', () => setMove('sun'));
$('move-moon').addEventListener('click', () => setMove('moon'));
/* the place whose clock reads the moment: kept from visit to visit */
function placesFill() {
  const here = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return ''; } })();
  /* the clock's distance from Universal Time today; empty where the browser does not know the zone */
  const now = z => { try { return new Intl.DateTimeFormat('en-GB', { timeZone: z, timeZoneName: 'shortOffset' }).formatToParts(new Date()).find(x => x.type === 'timeZoneName').value.replace(/^(GMT|UTC)/, 'UTC').replace('-', '−'); } catch (e) { return ''; } };
  const opt = (z, name) => { const o = now(z); return o ? `<option value="${esc(z)}">${esc(name)} · ${o}</option>` : ''; };
  let h = '';
  if (here && here !== 'UTC') h += opt(here, 'My own clock, ' + cityOf(here));
  h += '<option value="UTC">Greenwich · Universal Time</option>';
  /* a place chosen before this list was made shorter is kept */
  if (zone !== 'UTC' && zone !== here && !CITIES[zone]) h += opt(zone, cityOf(zone));
  for (const r in ZONES) h += `<optgroup label="${r}">` + ZONES[r].map(([z, c]) => opt(z, c)).join('') + '</optgroup>';
  $('clockplace').innerHTML = $('markplace').innerHTML = h;
  $('clockplace').value = zone;
}
try { const z = localStorage.getItem('true-calendar-place'); if (z) { new Intl.DateTimeFormat('en', { timeZone: z }); zone = z; } } catch (e) { zone = 'UTC'; }
home = zone;
placesFill();
$('clockplace').addEventListener('change', () => {
  home = zone = $('clockplace').value || 'UTC';
  try { localStorage.setItem('true-calendar-place', zone); } catch (e) { }
  table(); marksDraw(); drawMoment();
});
function clockSet(done) {
  const dv = $('clockdate').value, tv = $('clockhm').value || '12:00';
  const [y, m, d] = dv.split('-').map(Number), [h, mi] = tv.split(':').map(Number);
  $('clocknote').textContent = '';
  if (!(y && m && d) || isNaN(h) || isNaN(mi)) return;
  if (y < 1000 && !done) return;  // a year still being typed
  const t = y < 1000 ? NaN : fromClock(y, m - 1, d, h, mi);
  if (inRange(t)) hold(t, 'clock'); else $('clocknote').textContent = 'The calendar knows the days from 21 March 1806 to 19 March 2397.';
}
$('clockform').addEventListener('change', ev => { if (ev.target !== $('clockplace')) clockSet(); });
$('clockform').addEventListener('submit', ev => { ev.preventDefault(); clockSet(true); });
$('clockdate').addEventListener('blur', () => { if (parseInt($('clockdate').value, 10) < 1000) clockSet(true); });
$('mode-face').addEventListener('click', () => setMode(true));
/* a day of one's own: an ordinary date in, the Sun's degree out. Without a time, the Sun at noon. */
/* The place is asked only with a time, and it is the day's own. */
function markZone() { $('markwhere').hidden = !$('marktime').value; }
$('marktime').addEventListener('input', markZone);
$('markform').addEventListener('submit', ev => {
  ev.preventDefault();
  const [y, m, d] = $('markdate').value.split('-').map(Number), [h, mi] = ($('marktime').value || '12:00').split(':').map(Number);
  const z = $('markplace').value || zone, t = y && m && d ? inZone(z, () => fromClock(y, m - 1, d, h, mi)) : NaN;
  if (!inRange(t)) { $('markdate').focus(); return; }
  const lon = wrap(EPH.sun(t)), kept = { name: $('markname').value.trim().slice(0, 40), deg: Math.floor(lon), lon, date: $('markdate').value, zone: z };
  if ($('marktime').value) kept.time = $('marktime').value.slice(0, 5);
  marks.push(kept);
  marks.sort((a, b) => markSun(a) - markSun(b));
  $('markform').reset(); markZone();
  marksSave(); marksDraw();
  showMark(kept);
});
$('marks').addEventListener('click', ev => {
  const own = ev.target.closest('button[data-own]'), go = ev.target.closest('button[data-go]'), b = ev.target.closest('button[data-i]');
  if (own) showMark(marks[+own.dataset.own]);
  if (go) { const m = marks[+go.closest('li').querySelector('[data-i]').dataset.i], t = +go.dataset.go; setZone(m.zone || zone); hold(t); svg.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  if (b) { marks.splice(+b.dataset.i, 1); marksSave(); marksDraw(); drawMoment(); }
});

$('movehint').textContent = HINT.sun;
const ro = new ResizeObserver(() => svg.classList.toggle('small', svg.clientWidth < 540));
ro.observe(svg);
__PARTS__

toNow();
setInterval(() => { if (mom.kind === 'now') setMoment(Date.now(), 'now'); }, 60000);
}

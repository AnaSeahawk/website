{
/* The Sun and the Moon for any moment, worked out in the page itself, so the
   calendar never runs out of years. Geocentric apparent tropical longitudes
   (degrees). The Sun from the VSOP87 Earth series as Meeus abridges it, the
   Moon from Meeus' lunar theory (Astronomical Algorithms, ch. 25, 47, 22),
   eclipses from his ch. 54. Checked against the Swiss Ephemeris. */
const EPH = (() => {
  const R = Math.PI / 180, J2000 = 2451545;
  const L0 = [[175347046,0,0],[3341656,4.6692568,6283.07585],[34894,4.6261,12566.1517],[3497,2.7441,5753.3849],[3418,2.8289,3.5231],[3136,3.6277,77713.7715],[2676,4.4181,7860.4194],[2343,6.1352,3930.2097],[1324,0.7425,11506.7698],[1273,2.0371,529.691],[1199,1.1096,1577.3435],[990,5.233,5884.927],[902,2.045,26.298],[857,3.508,398.149],[780,1.179,5223.694],[753,2.533,5507.553],[505,4.583,18849.228],[492,4.205,775.523],[357,2.92,0.067],[317,5.849,11790.629],[284,1.899,796.298],[271,0.315,10977.079],[243,0.345,5486.778],[206,4.806,2544.314],[205,1.869,5573.143],[202,2.458,6069.777],[156,0.833,213.299],[132,3.411,2942.463],[126,1.083,20.775],[115,0.645,0.98],[103,0.636,4694.003],[102,0.976,15720.839],[102,4.267,7.114],[99,6.21,2146.17],[98,0.68,155.42],[86,5.98,161000.69],[85,1.3,6275.96],[85,3.67,71430.7],[80,1.81,17260.15],[79,3.04,12036.46],[75,1.76,5088.63],[74,3.5,3154.69],[74,4.68,801.82],[70,0.83,9437.76],[62,3.98,8827.39],[61,1.82,7084.9],[57,2.78,6286.6],[56,4.39,14143.5],[56,3.47,6279.55],[52,0.19,12139.55],[52,1.33,1748.02],[51,0.28,5856.48],[49,0.49,1194.45],[41,5.37,8429.24],[41,2.4,19651.05],[39,6.17,10447.39],[37,6.04,10213.29],[37,2.57,1059.38],[36,1.71,2352.87],[36,1.78,6812.77],[33,0.59,17789.85],[30,0.44,83996.85],[30,2.74,1349.87],[25,3.16,4690.48]];
  const L1 = [[628331966747,0,0],[206059,2.678235,6283.07585],[4303,2.6351,12566.1517],[425,1.59,3.523],[119,5.796,26.298],[109,2.966,1577.344],[93,2.59,18849.23],[72,1.14,529.69],[68,1.87,398.15],[67,4.41,5507.55],[59,2.89,5223.69],[56,2.17,155.42],[45,0.4,796.3],[36,0.47,775.52],[29,2.65,7.11],[21,5.34,0.98],[19,1.85,5486.78],[19,4.97,213.3],[17,2.99,6275.96],[16,0.03,2544.31],[16,1.43,2146.17],[15,1.21,10977.08],[12,2.83,1748.02],[12,3.26,5088.63],[12,5.27,1194.45],[12,2.08,4694],[11,0.77,553.57],[10,1.3,6286.6],[10,4.24,1349.87],[9,2.7,242.73],[9,5.64,951.72],[8,5.3,2352.87],[6,2.65,9437.76],[6,4.67,4690.48]];
  const L2 = [[52919,0,0],[8720,1.0721,6283.0758],[309,0.867,12566.152],[27,0.05,3.52],[16,5.19,26.3],[16,3.68,155.42],[10,0.76,18849.23],[9,2.06,77713.77],[7,0.83,775.52],[5,4.66,1577.34],[4,1.03,7.11],[4,3.44,5573.14],[3,5.14,796.3],[3,6.05,5507.55],[3,1.19,242.73],[3,6.12,529.69],[3,0.31,398.15],[3,2.28,553.57],[2,4.38,5223.69],[2,3.75,0.98]];
  const L3 = [[289,5.844,6283.076],[35,0,0],[17,5.49,12566.15],[3,5.2,155.42],[1,4.72,3.52],[1,5.3,18849.23],[1,5.97,242.73]];
  const L4 = [[114,3.142,0],[8,4.13,6283.08],[1,3.84,12566.15]];
  const L5 = [[1,3.14,0]];
  const ser = (s, t) => { let v = 0; for (const [a, b, c] of s) v += a * Math.cos(b + c * t); return v; };
  /* the Moon's longitude terms: D, M, M', F, coefficient in millionths of a degree */
  const ML = [[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487],[2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],[4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]];
  const wrap = v => ((v % 360) + 360) % 360;
  /* Terrestrial minus Universal Time in seconds, every ten years from 1800,
     the Swiss Ephemeris' own values and predictions */
  const DT = [18.6,15.2,16.6,10.7,7.6,9.3,9.0,2.3,-3.2,-3.9,-2.0,11.1,21.6,24.4,24.4,28.9,33.2,40.2,50.5,56.9,63.8,66.1,69.4,69.3,71.8,74.6,77.6,81.0,84.7,88.8,93.2,98.0,103.3,109.0,115.1,121.7,128.8,136.5,144.7,153.5,163.0,173.1,183.9,195.3,207.5,220.4,234.1,248.6,263.9,280.0,297.0,314.9,333.6,353.4,374.0,395.7,418.4,442.1,466.8,492.6,519.6];
  function deltaT(jd) {
    const y = 2000 + (jd - J2000) / 365.25, x = (y - 1800) / 10, i = Math.floor(x);
    if (i < 0 || i >= DT.length - 1) { const u = (y - 1820) / 100; return -20 + 32 * u * u; }
    return DT[i] + (DT[i + 1] - DT[i]) * (x - i);
  }
  const jdOf = ms => ms / 86400000 + 2440587.5;
  function nutation(T) {
    const om = (125.04452 - 1934.136261 * T) * R, ls = (280.4665 + 36000.7698 * T) * R, lm = (218.3165 + 481267.8813 * T) * R;
    return (-17.2 * Math.sin(om) - 1.32 * Math.sin(2 * ls) - 0.23 * Math.sin(2 * lm) + 0.21 * Math.sin(2 * om)) / 3600;
  }
  function sunT(T) {
    const t = T / 10;
    const L = (ser(L0, t) + ser(L1, t) * t + ser(L2, t) * t * t + ser(L3, t) * t ** 3 + ser(L4, t) * t ** 4 + ser(L5, t) * t ** 5) / 1e8 / R;
    const M = (357.52911 + 35999.05029 * T) * R, e = 0.016708634 - 0.000042037 * T;
    const r = 1.000001018 * (1 - e * e) / (1 + e * Math.cos(M + (1.914602 * Math.sin(M) + 0.019993 * Math.sin(2 * M)) * R));
    return wrap(L + 180 - 0.09033 / 3600 + nutation(T) - 20.4898 / 3600 / r);
  }
  function moonT(T) {
    const Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T ** 3 / 538841 - T ** 4 / 65194000;
    const D = (297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + T ** 3 / 545868 - T ** 4 / 113065000) * R;
    const M = (357.5291092 + 35999.0502909 * T - 0.0001536 * T * T + T ** 3 / 24490000) * R;
    const Mp = (134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + T ** 3 / 69699 - T ** 4 / 14712000) * R;
    const F = (93.272095 + 483202.0175233 * T - 0.0036539 * T * T - T ** 3 / 3526000 + T ** 4 / 863310000) * R;
    const E = 1 - 0.002516 * T - 0.0000074 * T * T, A1 = (119.75 + 131.849 * T) * R, A2 = (53.09 + 479264.29 * T) * R;
    let s = 0;
    for (const [d, m, mp, f, c] of ML) s += c * (m ? (Math.abs(m) === 2 ? E * E : E) : 1) * Math.sin(d * D + m * M + mp * Mp + f * F);
    s += 3958 * Math.sin(A1) + 1962 * Math.sin(Lp * R - F) + 318 * Math.sin(A2);
    return wrap(Lp + s / 1e6 + nutation(T));
  }
  const Tof = ms => { const jd = jdOf(ms); return (jd + deltaT(jd) / 86400 - J2000) / 36525; };
  const sun = ms => sunT(Tof(ms));
  const moon = ms => moonT(Tof(ms));
  const dif = (a, b) => ((a - b + 540) % 360) - 180;
  /* the moment f(t) reaches target, f increasing, between a and b (ms) */
  function solve(f, target, a, b) {
    let fa = dif(f(a), target);
    for (let i = 0; i < 50 && b - a > 500; i++) {
      const m = (a + b) / 2, fm = dif(f(m), target);
      if ((fm < 0) === (fa < 0)) { a = m; fa = fm; } else b = m;
    }
    return (a + b) / 2;
  }
  function crossings(f, target, a, b, step) {
    const out = []; let t = a, prev = dif(f(t), target);
    while (t < b) {
      const n = Math.min(t + step, b), cur = dif(f(n), target);
      if (prev < 0 && cur >= 0 && cur - prev < 90) out.push(solve(f, target, t, n));
      prev = cur; t = n;
    }
    return out;
  }
  const elong = ms => wrap(moon(ms) - sun(ms));
  const DAY = 86400000;
  /* the Sun enters Aries in a common year */
  function ingress(ce) { const a = Date.UTC(ce, 2, 17); return crossings(sun, 0, a, a + 6 * DAY, DAY / 2)[0]; }
  /* is this New or Full Moon an eclipse, and of what kind (Meeus ch. 54) */
  function eclipse(ms, full) {
    const k = Math.round((jdOf(ms) - 2451550.09766) / 29.530588861 - (full ? 0.5 : 0)) + (full ? 0.5 : 0), T = k / 1236.85;
    const F = (160.7108 + 390.67050284 * k - 0.0016118 * T * T - 0.00000227 * T ** 3 + 0.000000011 * T ** 4) * R;
    if (Math.abs(Math.sin(F)) > 0.36) return null;
    const M = (2.5534 + 29.1053567 * k - 0.0000014 * T * T - 0.00000011 * T ** 3) * R;
    const Mp = (201.5643 + 385.81693528 * k + 0.0107582 * T * T + 0.00001238 * T ** 3 - 0.000000058 * T ** 4) * R;
    const Om = (124.7746 - 1.56375588 * k + 0.0020672 * T * T + 0.00000215 * T ** 3) * R;
    const E = 1 - 0.002516 * T - 0.0000074 * T * T, F1 = F - 0.02665 * R * Math.sin(Om);
    const P = 0.207 * E * Math.sin(M) + 0.0024 * E * Math.sin(2 * M) - 0.0392 * Math.sin(Mp) + 0.0116 * Math.sin(2 * Mp) - 0.0073 * E * Math.sin(Mp + M) + 0.0067 * E * Math.sin(Mp - M) + 0.0118 * Math.sin(2 * F1);
    const Q = 5.2207 - 0.0048 * E * Math.cos(M) + 0.002 * E * Math.cos(2 * M) - 0.3299 * Math.cos(Mp) - 0.006 * E * Math.cos(Mp + M) + 0.0041 * E * Math.cos(Mp - M);
    const g = (P * Math.cos(F1) + Q * Math.sin(F1)) * (1 - 0.0048 * Math.abs(Math.cos(F1))), G = Math.abs(g);
    const u = 0.0059 + 0.0046 * E * Math.cos(M) - 0.0182 * Math.cos(Mp) + 0.0004 * Math.cos(2 * Mp) - 0.0005 * Math.cos(M + Mp);
    if (!full) {
      if (G > 1.5433 + u) return null;
      if (G > 0.9972) return G < 0.9972 + Math.abs(u) ? (u < 0 ? 'total' : 'annular') : 'partial';
      if (u < 0) return 'total';
      if (u > 0.0047) return 'annular';
      return u < 0.00464 * Math.sqrt(1 - g * g) ? 'hybrid' : 'annular';
    }
    const um = (1.0128 - u - G) / 0.545;
    if (um >= 1) return 'total';
    return um > 0 ? 'partial' : null;
  }
  /* one year of the world, from Aries to Aries */
  function year(am) {
    const ce = am - 3894, t0 = ingress(ce), t1 = ingress(ce + 1);
    const gates = [0, 90, 180, 270].map(d => ({ deg: d, t: d ? crossings(sun, d, t0, t1, DAY)[0] : t0 }));
    const phases = [];
    [0, 90, 180, 270].forEach((target, k) => {
      for (const t of crossings(elong, target, t0, t1, DAY)) {
        const p = { k, t, sun: sun(t), moon: moon(t) };
        if (k === 0 || k === 2) { const e = eclipse(t, k === 2); if (e) p.ecl = e; }
        phases.push(p);
      }
    });
    phases.sort((a, b) => a.t - b.t);
    return { am, ce, t0, t1, gates, phases };
  }
  return { sun, moon, elong, year, solve, crossings, ingress, eclipse, deltaT, DAY };
})();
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

/* ---- a day entered by its sky, the Sun's degree and the Moon's, read backward to its moment ---- */
/* the moment the Sun reaches a longitude in the year that opens at Aries of a common year */
const sunIn = (ce, l) => whenSunNear(l % 360, Date.UTC(ce, 2, 20) + l * 1.01456 * DAY);
/* the Sun and the Moon each stand somewhere between two longitudes: a whole degree, or a minute or a second of one.
   The moments they share, and the middle of them; or where the Moon was instead */
function skyIn(ce, s, m) {
  const a = sunIn(ce, s.a), b = sunIn(ce, s.b), c = EPH.crossings(EPH.moon, wrap(m.a), a - DAY / 2, b + DAY / 2, DAY / 4)[0], d = whenMoonAfter(m.b, c);
  const lo = Math.max(a, c), hi = Math.min(b, d);
  return hi - lo > (s.fine || m.fine ? 0 : 4 * 60000) ? { t: Math.round((lo + hi) / 2 / 60000) * 60000 } : { from: EPH.moon(a), to: EPH.moon(b) };
}
const whenMoonAfter = (l, t) => EPH.solve(EPH.moon, wrap(l), t, t + DAY / 6);
const markDay0 = markDay;
markDay = function (m) {
  if (!m.sky || !m.time) return markDay0(m);
  if (m.sky === 'min') return markDay0({ date: m.date }) + ', about ' + m.time;
  const [h, mi] = m.time.split(':').map(Number);
  return markDay0({ date: m.date }) + ', about ' + two(Math.min(23, h + (mi >= 30 ? 1 : 0))) + ':00';
};
function skyForm(form, id, done) {
  const date = $(id.date), time = $(id.time), where = $(id.where), placeSel = $(id.place);
  const sw = document.createElement('div'), box = document.createElement('div');
  sw.className = 'modes wide'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'How the day is given');
  sw.innerHTML = '<button type="button" aria-pressed="true">By the date</button><button type="button" aria-pressed="false">By the Sun and the Moon</button>';
  box.className = 'wide skyin'; box.hidden = true;
  const signs = first => `<option value="">${first}</option>` + SIGNS.map((n, i) => `<option value="${i}">${GL[i]} ${n}</option>`).join('');
  const part = (k, n, w, mx, u, ph) => `<span class="part"><input type="number" data-f="${k}" min="0" max="${mx}" step="1" inputmode="numeric" placeholder="${ph}" aria-label="${n}, ${w}"><i aria-hidden="true">${u}</i></span>`;
  const row = (k, g, n) => `<fieldset><legend><span class="g">${g}</span> ${n} <span class="reads" data-r="${k}"></span></legend>${part(k + 'd', n, 'the degree', 30, 'º', '')}${part(k + 'm', n, 'the minutes, if known', 59, '′', '')}${part(k + 'x', n, 'the seconds, if known', 59, '″', '')}<select data-f="${k}s" aria-label="${n}, the sign">${signs('Sign')}</select></fieldset>`;
  box.innerHTML = row('s', SUN, 'The Sun') + row('m', MOON, 'The Moon') + '<label>The year, if known<input type="number" data-f="y" step="1" inputmode="numeric" placeholder="5920 or 2026"></label><div class="found" aria-live="polite"></div><p class="hint">The degree is enough, counted from 1 to 30. Minutes and seconds bring the time closer. With them, the degree is written just as the chart has it: 9º 52′.</p>';
  form.prepend(sw); date.closest('label').before(box);
  const [byDate, bySky] = sw.children, f = k => box.querySelector(`[data-f=${k}]`), out = box.querySelector('.found');
  let on = false, found = [], chosen = -1, fine = false;
  function mode(v) {
    on = v; byDate.setAttribute('aria-pressed', String(!v)); bySky.setAttribute('aria-pressed', String(v));
    box.hidden = !v; date.disabled = time.disabled = v; date.closest('label').hidden = time.closest('label').hidden = v;
    where.hidden = v ? false : !time.value;
  }
  byDate.addEventListener('click', () => mode(false)); bySky.addEventListener('click', () => mode(true));
  const stamp = t => { const q = zp(t); return { date: `${q.y}-${two(q.m + 1)}-${two(q.d)}`, time: `${two(q.h)}:${two(q.mi)}` }; };
  const tell = t => inZone(placeSel.value || zone, () => { const q = zp(t); return `${q.d} ${MON[q.m]} ${q.y}` + (fine ? `, about ${two(q.h)}:${two(q.mi)}` : ''); });
  /* what was written for the Sun or the Moon, as the stretch of the circle it means. A degree alone is counted from 1;
     with minutes it is read as on a chart, from 0. The Sun in minutes is given a minute each side, for charts that round. */
  function given(k) {
    const v = x => f(k + x).value === '' ? NaN : +f(k + x).value, d = v('d'), mi = v('m'), se = v('x'), sg = v('s'), r = box.querySelector(`[data-r=${k}]`);
    const exact = !isNaN(mi) || !isNaN(se), mm = mi || 0, ss = se || 0, ok = [d, sg, mm, ss].every(Number.isInteger) && mm >= 0 && mm < 60 && ss >= 0 && ss < 60 && (exact ? d >= 0 && d < 30 : d >= 1 && d <= 30);
    r.textContent = '';
    if (!ok) { if (d === 0 && !exact) r.textContent = '· a degree alone is counted from 1'; else if (d === 30 && exact) r.textContent = '· with minutes, the degree goes from 0 to 29'; return null; }
    const l = 30 * sg + (exact ? d + mm / 60 + ss / 3600 : d - 1), whole = Math.floor(l + 1e-9);
    if (exact) r.innerHTML = `· in the ${place(whole + .5)}`;
    if (!exact) return { a: l, b: l + 1, whole, fine: false };
    const size = isNaN(se) ? 1 / 60 : 1 / 3600, pad = k === 's' ? 1 / 60 : 0;
    return { a: l - pad, b: l + size + pad, whole, fine: true };
  }
  const deg = g => ({ a: g.whole, b: g.whole + 1, whole: g.whole, fine: false });
  function look() {
    found = []; chosen = -1; fine = false; out.innerHTML = '';
    const s = given('s'), m = given('m'), y = f('y').value === '' ? NaN : +f('y').value;
    if (!s || !m || !isNaN(y) && !Number.isInteger(y)) return;
    if (!isNaN(y)) { const world = y >= FIRST; if (world ? y > LAST : y < 1807 || y > 2396) { out.innerHTML = '<p>The calendar knows the years from 1807 to 2396, or 5700 to 6290.</p>'; return; } }
    fine = m.fine;
    let near = false;
    found = days(s, m, y);
    if (!found.length && (s.fine || m.fine)) { fine = false; found = days(deg(s), deg(m), y); near = found.length > 0; }
    if (found.length === 1) chosen = 0;
    if (!found.length && !isNaN(y)) {
      const world = y >= FIRST, ce = world ? y - 3894 : new Date(sunIn(y - 1, s.whole)).getUTCFullYear() === y ? y - 1 : y, x = skyIn(ce, deg(s), deg(m));
      if (!x.t) out.innerHTML = `<p>In ${y}, while the Sun was in ${place(s.whole + .5)}, the Moon went from ${place(x.from)} to ${place(x.to)}. The Moon given here stands outside that, so one of the three may be a little different.</p>`;
      return;
    }
    show(near);
  }
  /* every moment that sky stood: in the one year given, or since 1900 */
  function days(s, m, y) {
    if (!isNaN(y)) {
      const world = y >= FIRST;
      return (world ? [y - 3894] : [y - 1, y]).map(ce => skyIn(ce, s, m).t).filter(t => t && (world || inZone(placeSel.value || zone, () => zp(t).y) === y));
    }
    const all = [], last = new Date().getUTCFullYear(), now = Date.now();
    for (let ce = last; ce >= 1899; ce--) { const t = skyIn(ce, s, m).t; if (t && t <= now && new Date(t).getUTCFullYear() >= 1900) all.push(t); }
    return all;
  }
  function show(near) {
    if (!found.length) { out.innerHTML = '<p>Since 1900, the Sun and the Moon haven’t stood in these two degrees together.</p>'; return; }
    out.innerHTML = `<p>${near ? 'The degrees meet here, though the minutes do not quite. ' : ''}${found.length === 1 ? 'This sky stood on' : `Since 1900 this sky has stood ${found.length} times. Which day was it?`}</p><div class="words">` + found.map((t, i) => `<button type="button" data-n="${i}" aria-pressed="${i === chosen}">${tell(t)}</button>`).join('') + '</div>';
  }
  out.addEventListener('click', ev => { const b = ev.target.closest('button[data-n]'); if (!b) return; chosen = +b.dataset.n; out.querySelectorAll('button').forEach((x, i) => x.setAttribute('aria-pressed', String(i === chosen))); });
  box.addEventListener('input', look); placeSel.addEventListener('change', () => { if (on) look(); });
  form.addEventListener('submit', ev => {
    if (!on) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    if (chosen < 0) {
      const empty = ['sd', 'ss', 'md', 'ms'].map(f).find(x => !x.value);
      if (empty) empty.focus(); else { const b = out.querySelector('button'); if (b) b.focus(); else f('y').focus(); }
      return;
    }
    const t = found[chosen], z = placeSel.value || zone, q = inZone(z, () => stamp(t)), lon = wrap(EPH.sun(t));
    const kept = { name: $(id.name).value.trim().slice(0, 40), deg: Math.floor(lon), lon, date: q.date, time: q.time, zone: z, sky: fine ? 'min' : true };
    marks.push(kept); marks.sort((a, b) => markSun(a) - markSun(b)); marksSave();
    box.querySelectorAll('input,select').forEach(x => { x.value = ''; }); box.querySelectorAll('.reads').forEach(x => { x.textContent = ''; }); found = []; chosen = -1; out.innerHTML = '';
    done(kept);
  }, true);
}
skyForm($('markform'), { name: 'markname', date: 'markdate', time: 'marktime', where: 'markwhere', place: 'markplace' }, kept => { $('markname').value = ''; marksDraw(); showMark(kept); });
skyForm($('spform'), { name: 'spname', date: 'spdate', time: 'sptime', where: 'spwhere', place: 'spplace' }, kept => { picked = kept; word = key(kept.name || 'A day'); marksDraw(); drawMoment(); });

/* ---- how far north or south of the equator the Sun and the Moon stand ---- */
/* The Moon's latitude from Meeus' lunar theory (ch. 47, table B): D, M, M', F, millionths of a degree */
const DECL = (() => {
  const R = Math.PI / 180;
  const MB = [[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833],[0,0,1,-3,777],[4,0,-2,1,671],[2,0,0,-3,607],[2,0,2,-1,596],[2,-1,1,-1,491],[2,0,-2,1,-451],[0,0,3,-1,439],[2,0,2,1,422],[2,0,-3,-1,421],[2,1,-1,1,-366],[2,1,0,1,-351],[4,0,0,1,331],[2,-1,1,1,315],[2,-2,0,-1,302],[0,0,1,3,-283],[2,1,1,-1,-229],[1,1,0,-1,223],[1,1,0,1,223],[0,1,-2,-1,-220],[2,1,-1,-1,-220],[1,0,1,1,-185],[2,-1,-2,-1,181],[0,1,2,1,-177],[4,0,-2,-1,176],[4,-1,-1,-1,166],[1,0,1,-1,-164],[4,0,1,-1,132],[1,0,-1,-1,-119],[4,-1,0,-1,115],[2,-2,0,1,107]];
  /* centuries from 2000, by one fixed step between the two time scales: within 8″ of NASA's for 2015 to 2035, within 2′ for 1810 to 2390 */
  const Tof = ms => (ms / 86400000 + 2440587.5 + 69 / 86400 - 2451545) / 36525;
  function lat(ms) {
    const T = Tof(ms), D = (297.8501921 + 445267.1114034 * T - .0018819 * T * T) * R, M = (357.5291092 + 35999.0502909 * T - .0001536 * T * T) * R, Mp = (134.9633964 + 477198.8675055 * T + .0087414 * T * T) * R, F = (93.272095 + 483202.0175233 * T - .0036539 * T * T) * R, Lp = (218.3164477 + 481267.88123421 * T - .0015786 * T * T) * R;
    const E = 1 - .002516 * T - .0000074 * T * T, A1 = (119.75 + 131.849 * T) * R, A3 = (313.45 + 481266.484 * T) * R;
    let s = 0;
    for (const [d, m, mp, f, c] of MB) s += c * (m ? (Math.abs(m) === 2 ? E * E : E) : 1) * Math.sin(d * D + m * M + mp * Mp + f * F);
    s += -2235 * Math.sin(Lp) + 382 * Math.sin(A3) + 175 * Math.sin(A1 - F) + 175 * Math.sin(A1 + F) + 127 * Math.sin(Lp - Mp) - 115 * Math.sin(Lp + Mp);
    return s / 1e6;
  }
  /* the lean of the Earth's axis */
  const tilt = ms => { const T = Tof(ms); return 23.4392911 - .0130042 * T + 9.2 / 3600 * Math.cos((125.04452 - 1934.136261 * T) * R); };
  const dec = (l, b, e) => Math.asin(Math.sin(b * R) * Math.cos(e * R) + Math.cos(b * R) * Math.sin(e * R) * Math.sin(l * R)) / R;
  return { lat, tilt, sun: ms => dec(EPH.sun(ms), 0, tilt(ms)), moon: ms => dec(EPH.moon(ms), lat(ms), tilt(ms)) };
})();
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

/* ---- the five planets seen by eye ---- */
/* Each planet's way round the Sun as a short series: longitude, latitude and distance, in millionths, by thousands of years from 2000,
   fitted for 1805 to 2398. Seen from the Earth with the light's travelling time. */
const PLAN = (() => {
  const S = {
    me: [[[-1.8806784,26088.1470436,.0005129,.0000785],[[409894,1.483,26087.88],[50463,-1.805,52175.75],[8553,1.165,78263.63],[1662,-2.165,104351.5],[496,-2.213,52175.75,1],[347,.779,130439.38],[264,1.921,26087.88,1],[200,.796,78263.63,1],[76,-2.566,156527.25],[36,1.522,1109.38],[18,-2.144,5661.33],[17,.351,182615.13],[16,3.033,25028.52]]],
      [[-.0122279,-.0014589],[[117375,1.984,26087.94],[23881,-1.246,52175.82],[5435,1.796,78263.69],[1299,-1.451,104351.57],[319,1.581,130439.44],[222,1.826,26087.94,1],[80,-1.673,156527.32],[68,-1.268,52175.82,1],[20,1.351,182615.19],[5,-1.901,208703.07]]],
      [[.3952827,.0000165],[[78341,-.091,26087.88],[7955,2.96,52175.75],[1213,-.273,78263.63],[219,2.778,104351.5],[75,-.068,26087.88,1],[44,-.452,130439.38],[15,3.007,52175.75,1],[9,2.599,156527.25],[3,1.408,25028.52],[3,3.036,27197.28]]]],
    ve: [[[-3.1070427,10213.5294342,.0008247,-.0009065],[[13540,-.69,10213.28],[954,2.444,10213.28,1],[899,-.977,20426.57],[148,.55,20426.57,1],[55,-1.866,7860.42],[34,2.689,11790.63],[24,2.996,3930.21],[16,-2.042,1577.34]]],
      [[-.0003281,.0000025],[[59236,.267,10213.37],[401,1.147,20426.66],[175,.274,10213.37,1],[27,-1.999,20426.66,1],[10,1.104,30639.94]]],
      [[.7233482,-.0000022],[[4898,-2.262,10213.28],[344,.871,10213.28,1],[17,-1.375,20426.57],[16,2.845,7860.42],[14,1.134,11790.63]]]],
    ma: [[[-.0794696,3340.8565572,-.000904,-.000056],[[186564,-1.233,3340.53],[11082,-.882,6681.07],[1813,-1.235,3340.53,1],[919,-.526,10021.6],[174,-.433,6681.07,1],[123,.851,2810.92],[106,2.95,2281.23],[88,-.169,13362.14],[78,-2.939,5621.84],[68,.349,398.15],[41,.228,2942.46],[36,1.669,2544.31],[30,.88,191.45],[24,-1.264,796.3],[18,.644,529.69],[18,-3.098,1751.54],[15,1.155,6151.53],[13,3.078,2146.17],[12,-2.723,5092.15],[10,-2.579,8962.46],[9,.175,16702.67],[9,2.415,2914.01],[7,-2.627,1059.38],[7,.673,3738.76]]],
      [[.0028901,-.0001512],[[31972,-2.515,3340.72],[2982,-2.177,6681.26],[314,-1.836,10021.79],[100,.472,3340.72,1],[35,-1.494,13362.33],[4,-1.157,16702.86],[3,-2.5,2281.23]]],
      [[1.5303348,.0001302],[[141850,-2.803,3340.53],[6608,-2.465,6681.07],[1365,-2.798,3340.53,1],[463,-2.126,10021.6],[128,-2.467,6681.07,1],[81,-.722,2810.92],[75,1.776,5621.84],[55,1.375,2281.23],[39,-1.795,13362.14],[25,-1.373,2942.46],[23,.101,2544.31],[11,2.051,5092.15],[11,-1.275,398.15],[10,-.452,6151.53],[9,-1.886,529.69],[8,-2.856,796.3]]]],
    ju: [[[.6002084,529.8975926,-.0031452,.1980281],[[97299,-1.218,529.65],[3074,-.872,1059.31],[1722,1.101,536.81,1],[1256,3.106,45.25,1],[971,-2.152,632.78],[660,2.653,536.81],[654,-2.895,103.09],[555,-2.836,522.58],[402,2.291,419.48],[384,1.274,316.39],[321,2.601,33.94],[281,.104,26.82],[155,-.725,45.25],[134,-.52,1588.96],[88,-2.655,949.18],[85,-2.631,206.19],[72,-1.194,735.88],[65,.07,213.3],[63,-1.77,1162.47],[47,-2.7,56.62],[44,.98,114.4],[32,-2.202,426.6],[24,1.42,846.08],[22,-2.468,1052.27],[10,-2.773,498.67],[7,2.385,569.05],[5,2.097,490.33],[2,.096,560.71]]],
      [[.0011006,-.0000437],[[22588,-2.72,529.76],[1096,-2.38,1059.41],[564,-1.967,522.58,1],[206,2.747,522.58],[60,-2.032,1589.06],[56,-.689,536.81]]],
      [[5.2090273,-.0004448],[[252955,-2.789,529.65],[6122,-2.453,1059.31],[4389,-.457,536.81,1],[2818,2.564,632.78],[1685,1.087,536.81],[1404,1.879,522.58],[852,.74,419.48],[645,-.301,316.39],[304,1.736,103.09],[299,2.16,949.18],[231,-2.735,735.88],[215,-2.101,1588.96],[135,2.978,1162.47],[67,2.137,1265.57],[37,1.781,498.67],[17,-.16,490.33],[13,.844,569.05],[2,-1.436,560.71]]]],
    sa: [[[.8725502,213.6331428,.0027795,-.4551537],[[109836,-2.312,213.2],[7587,2.83,202.25,1],[3464,-2.962,426.4],[2837,.82,202.25],[2157,.187,103.09],[1091,-2.301,220.41],[565,-2.624,22.09],[462,2.987,628.85,1],[327,-.31,31.02],[178,-2.003,114.4],[160,1.226,419.48],[148,-.617,316.39],[140,1.035,628.85],[140,2.01,39.36],[122,2.59,639.6],[89,-2.995,186.47],[74,2.821,95.98],[71,1.608,278.26],[68,-.594,233.01],[61,-2.998,437.64],[60,2.597,138.52],[52,.319,529.69],[46,-2.596,53.64],[44,-.103,127.47],[44,1.273,177.87],[35,1.632,241.61],[32,.764,949.18],[28,.109,411.09],[27,-2.347,148.34],[24,-.649,446.31],[23,1.958,735.88],[21,1.638,81.9],[19,1.336,67.67],[17,-2.718,288.08]]],
      [[.0008464,-.0002852],[[43337,-2.681,213.39],[2367,2.871,426.59],[2271,-.703,213.39,1],[155,.563,202.25],[144,2.149,639.79],[120,2.903,228.8],[65,.193,415.55],[60,-.863,235.93],[55,-1.383,110.21],[51,-.809,316.39]]],
      [[9.5552643,.0072262],[[520320,2.406,213.2],[14596,1.663,426.4],[12697,-.47,202.25],[8178,-.348,316.39],[6084,2.04,220.41],[6018,-1.375,103.09],[5390,-2.317,191.21],[4179,1.512,184.99],[2028,-.547,175.17],[1678,2.365,11.05],[1413,-.565,632.78],[1208,-2.795,166.83],[1034,-2.646,228.8],[998,0,419.48],[713,2.871,114.4],[585,.947,639.6],[560,1.455,156.68],[464,1.636,95.98],[341,.01,277.04],[323,-.821,240.12],[319,-.81,949.18],[288,-.334,145.63],[275,-2.651,22.09],[211,1.569,437.64]]]]
  };
  const ER = [[1.0001397,-.0000049],[[16706,3.098,6283.02],[419,-.042,6283.02,1],[139,3.055,12566.04],[16,2.833,7860.42],[16,1.191,5753.38],[9,-.844,11506.77],[5,-1.74,3930.21]]];
  const R = Math.PI / 180, DAY = 86400000;
  const kyr = ms => { const jd = ms / DAY + 2440587.5; return (jd + EPH.deltaT(jd) / 86400 - 2451545) / 365250; };
  const sum = ([p, q], t) => { let v = 0; for (const [a, b, w, k] of q) v += a * (k ? t : 1) * Math.cos(b + w * t); v /= 1e6; for (let i = 0, x = 1; i < p.length; i++, x *= t) v += p[i] * x; return v; };
  /* the apparent longitude at a moment, in degrees */
  function lon(k, ms) {
    let far = 1, x, y;
    for (let i = 0; i < 3; i++) {
      const m = ms - far * 498665, t = kyr(m), e = (EPH.sun(m) + 180 + .00569) * R, er = sum(ER, t);
      const l = sum(S[k][0], t) - 8.34e-5 * Math.sin((125.04 - 19341.36 * t) * R), b = sum(S[k][1], t), r = sum(S[k][2], t);
      x = r * Math.cos(b) * Math.cos(l) - er * Math.cos(e); y = r * Math.cos(b) * Math.sin(l) - er * Math.sin(e);
      far = Math.hypot(x, y, r * Math.sin(b));
    }
    return wrap(Math.atan2(y, x) / R);
  }
  const back = (k, ms) => ((lon(k, ms + DAY / 4) - lon(k, ms - DAY / 4) + 540) % 360) - 180 < 0;
  return { lon, back };
})();
let planetsOn = false;
/* sign, name, whether it stays near the Sun, and how close to the Sun it is lost in the light (degrees, roughly) */
const PLANETS = [['me', '☿︎', 'Mercury', true, 11], ['ve', '♀︎', 'Venus', true, 10], ['ma', '♂︎', 'Mars', false, 16], ['ju', '♃︎', 'Jupiter', false, 11], ['sa', '♄︎', 'Saturn', false, 14]];
/* where to look, by how far on from the Sun it stands: counter-clockwise is the evening sky, clockwise the morning sky */
function whereToLook(on, near, lost) {
  if (on < lost || on > 360 - lost) return 'too close to the Sun to be seen';
  if (near) return on < 180 ? 'in the west after sunset' : 'in the east before sunrise';
  return on < 70 ? 'in the west after sunset' : on < 110 ? 'high at sunset, sets around the middle of the night' : on < 165 ? 'up at sunset, and most of the night' : on < 195 ? 'across from the Sun, up all night'
    : on < 250 ? 'rises in the evening, up until dawn' : on < 290 ? 'rises around the middle of the night, high at dawn' : 'in the east before sunrise';
}
/* the room round the wheel: for the planets, for the stars of kept days, or for both */
function wheelBox(wide = planetsOn) { const p = wide ? (marks.length ? 100 : 68) : marks.length ? 40 : 0; svg.setAttribute('viewBox', `${-p} ${-p} ${1100 + 2 * p} ${1100 + 2 * p}`); }
function planetsDraw() {
  $('planets-off').setAttribute('aria-pressed', String(!planetsOn)); $('planets-on').setAttribute('aria-pressed', String(planetsOn));
  $('planetcard').hidden = !planetsOn; wheelBox(planetsOn);
  if (!planetsOn) return;
  const t = mom.t, sun = wrap(EPH.sun(t)), near = (a, b) => ((a - b + 540) % 360) - 180, small = svg.clientWidth < 430;
  const P = PLANETS.map(([k, g, name, inner, lost]) => { const l = PLAN.lon(k, t), on = wrap(l - sun); return { g, name, l, at: l, look: whereToLook(on, inner, lost), dim: on < lost || on > 360 - lost, back: PLAN.back(k, t) }; });
  /* a dot shows the true place; when several gather, their signs move apart and a fine line leads back to each dot */
  const room = small ? 6 : 4.6, Q = [...P].sort((a, b) => a.l - b.l);
  /* begin after the widest empty stretch, so they can be moved along a line and never past each other */
  let from = 0, widest = -1;
  Q.forEach((p, i) => { const gap = wrap(p.l - Q[(i + 4) % 5].l); if (gap > widest) { widest = gap; from = i; } });
  const row = Q.map((p, i) => Q[(from + i) % 5]); row.forEach((p, i) => { if (i) p.at = row[i - 1].at + wrap(p.l - row[i - 1].l); });
  for (let i = 0, moved = true; i < 200 && moved; i++) {
    moved = false;
    for (let j = 1; j < 5; j++) { const a = row[j - 1], b = row[j], gap = b.at - a.at; if (gap < room - .05) { const d = (room - gap) / 2; a.at -= d; b.at += d; moved = true; } }
  }
  let s = circ(562, 'ptrack');
  for (const p of P) {
    const [x, y] = pt(p.l, 562), [gx, gy] = pt(p.at, 592), [ex, ey] = pt(p.at, 573);
    s += `<g class="planet${p.dim ? ' dim' : ''}"><title>${p.name}</title>` + (Math.abs(near(p.at, p.l)) > .8 ? `<line x1="${n1(x)}" y1="${n1(y)}" x2="${n1(ex)}" y2="${n1(ey)}"/>` : '') + `<circle cx="${n1(x)}" cy="${n1(y)}" r="${small ? 6 : 4.5}"/><text x="${n1(gx)}" y="${n1(gy)}"${small ? ' class="big"' : ''}>${p.g}</text></g>`;
  }
  $('liveg').insertAdjacentHTML('beforeend', s);
  $('planetlist').innerHTML = P.map(p => `<li${p.dim ? ' class="dim"' : ''}><span class="pname"><span class="g">${p.g}</span> ${p.name}</span> <span class="pplace">${place(p.l)}</span> <span class="plook">${p.look}${p.back ? `<span class="pback">, going back through <span class="g">${GL[sg(p.l)]}</span></span>` : ''}</span></li>`).join('');
}
$('planets-off').addEventListener('click', () => { planetsOn = false; starsDraw(); drawMoment(); });
$('planets-on').addEventListener('click', () => { planetsOn = true; starsDraw(); drawMoment(); });
/* only the wheel is printed, at its full size */
addEventListener('beforeprint', () => starsDraw(false)); addEventListener('afterprint', () => starsDraw());
const drawMoment3 = drawMoment;
drawMoment = function () { drawMoment3(); planetsDraw(); };
(function heights() {
  const box = $('heights'), TOP = 31, C1 = new Map(), C2 = new Map();
  let long = false;
  const deg = v => { const m = Math.round(Math.abs(v) * 60), d = `${Math.floor(m / 60)}º ${two(m % 60)}′`; return m === 0 ? 'on the equator' : `${d} ${v > 0 ? 'north' : 'south'}`; };
  const ln = (c, x1, y1, x2, y2) => `<line class="${c}" x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}"/>`;
  const path = p => 'M' + p.map(([x, y]) => n1(x) + ' ' + n1(y)).join('L');
  /* the year: the Moon every four hours, laid where the Sun was */
  function moonYear(y) {
    if (!C1.has(y.am)) { const a = []; for (let t = y.t0; t < y.t1; t += 4 * HOUR) a.push([t === y.t0 ? 0 : wrap(EPH.sun(t)), DECL.moon(t)]); a.push([360, DECL.moon(y.t1)]); C1.set(y.am, a); }
    return C1.get(y.am);
  }
  /* where the Moon next turns or crosses, after a moment */
  function turns(f, a, b, step) {
    const out = []; let p = f(a - step), q = f(a);
    for (let t = a; t < b; t += step) {
      const r = f(t + step);
      if ((q - p) * (r - q) <= 0 && q !== p) { const k = (p - r) / (2 * (p - 2 * q + r)); out.push([t + k * step, q - (p - r) * k / 4]); }
      p = q; q = r;
    }
    return out;
  }
  function cross(f, a, b, step) {
    for (let t = a, p = f(a); t < b; t += step) { const q = f(t + step); if (p * q < 0) { let l = t, h = t + step; for (let i = 0; i < 30; i++) { const m = (l + h) / 2; if (f(m) * p > 0) l = m; else h = m; } return l; } p = q; }
  }
  /* how far the Moon reaches, nearly ten years to each side of the shown year */
  function reach(am) {
    if (!C2.has(am)) { const c = (yearOf(am).t0 + yearOf(am).t1) / 2, a = c - 3560 * DAY, b = c + 3560 * DAY, all = turns(DECL.moon, a, b, DAY); C2.set(am, { a, b, up: all.filter(x => x[1] > 0), down: all.filter(x => x[1] < 0) }); }
    return C2.get(am);
  }
  const star = (x, y, r) => `<path class="hstar" d="M${Array.from({ length: 10 }, (_, i) => { const q = i % 2 ? r * .45 : r, a = Math.PI * i / 5; return `${n1(x + q * Math.sin(a))} ${n1(y - q * Math.cos(a))}`; }).join('L')}Z"/>`;
  let W = 0, H = 0, L = 0, RR = 0, Y0 = 0, Y1 = 0;
  const Y = v => (Y0 + Y1) / 2 - v / TOP * (Y1 - Y0) / 2, X = l => L + l / 360 * (W - L - RR);
  function frame() {
    const small = W < 620; let s = '';
    for (const v of [30, 20, 10, -10, -20, -30]) s += ln('hline', L, Y(v), W - RR, Y(v)) + `<text x="${L - 8}" y="${n1(Y(v))}" text-anchor="end">${Math.abs(v)}º</text>`;
    s += ln('heq', L, Y(0), W - RR, Y(0)) + `<text x="${L - 8}" y="${n1(Y(0))}" text-anchor="end">0º</text>`;
    return s + `<text class="hname" x="${small ? L : 4}" y="12">${small ? 'north' : 'north ↑'}</text><text class="hname" x="${small ? L : 4}" y="${H - 10}">${small ? 'south' : 'south ↓'}</text>`;
  }
  function yearView() {
    const y = yearOf(cur), e = DECL.tilt(mom.t); let s = '';
    for (let i = 0; i < 12; i++) s += `<rect class="hcol ${ELEM[i % 4]}" x="${n1(X(30 * i))}" y="${n1(Y0)}" width="${n1(X(30) - X(0) - 1)}" height="${n1(Y1 - Y0)}"/><text class="hg c-${ELEM[i % 4]}" style="fill:currentColor" x="${n1(X(30 * i + 15))}" y="${n1(Y1 + 16)}">${GL[i]}</text>`;
    s += frame() + ln('hsunmax', L, Y(e), W - RR, Y(e)) + ln('hsunmax', L, Y(-e), W - RR, Y(-e));
    s += `<path class="hmoon" d="${path(moonYear(y).map(([l, d]) => [X(l), Y(d)]))}"/>`;
    s += `<path class="hsun" d="${path(Array.from({ length: 181 }, (_, i) => [X(2 * i), Y(Math.asin(Math.sin(e * RAD) * Math.sin(2 * i * RAD)) / RAD)]))}"/>`;
    const l = mom.t >= y.t1 ? 360 : wrap(EPH.sun(mom.t)), ds = DECL.sun(mom.t), dm = DECL.moon(mom.t);
    s += ln('hlevel', L, Y(dm), W - RR, Y(dm)) + ln('hnow', X(l), Y0, X(l), Y1);
    for (const m of marks) {
      const t = markTime(m), a = markSun(m), hs = Math.asin(Math.sin(e * RAD) * Math.sin(a * RAD)) / RAD;
      if (!isNaN(t)) { const hm = DECL.moon(t); s += ln('hstem', X(a), Y(hs), X(a), Y(hm)) + moonIcon(X(a), Y(hm), 7, EPH.elong(t)); }
      s += `<g><title>${esc(m.name || 'A day')}</title>${star(X(a), Y(hs), 10)}</g>`;
    }
    return s + sunDisc(X(l), Y(ds), 10) + moonIcon(X(l), Y(dm), 10, EPH.elong(mom.t));
  }
  function longView() {
    const r = reach(cur), e = DECL.tilt(mom.t), XT = t => L + (t - r.a) / (r.b - r.a) * (W - L - RR), clip = p => p.map(([t, d]) => [XT(t), Y(d)]);
    let s = `<rect class="hsunband" x="${L}" y="${n1(Y(e))}" width="${n1(W - L - RR)}" height="${n1(Y(-e) - Y(e))}"/><path class="hreach" d="${path([...clip(r.up), ...clip(r.down).reverse()])}Z"/>` + frame();
    s += ln('hsunmax', L, Y(e), W - RR, Y(e)) + ln('hsunmax', L, Y(-e), W - RR, Y(-e));
    const step = W < 480 ? 4 : 2, c = yearOf(cur);
    for (let k = -9; k <= 9; k++) { const am = cur + k; if (am % step) continue; const x = L + (c.t0 + k * 365.2422 * DAY - r.a) / (r.b - r.a) * (W - L - RR); if (x < L + 14 || x > W - RR - 14) continue; s += ln('hline', x, Y0, x, Y1) + `<text x="${n1(x)}" y="${n1(Y1 + 16)}" text-anchor="middle"><tspan class="ham">${am}</tspan><tspan class="hce" x="${n1(x)}" dy="20">${am - 3894}</tspan></text>`; }
    const x = XT(mom.t); s += ln('hnow', x, Y0, x, Y1);
    for (const m of marks) { const t = markTime(m); if (!isNaN(t) && t > r.a && t < r.b) s += `<g><title>${esc(m.name || 'A day')}</title>${moonIcon(XT(t), Y(DECL.moon(t)), 7, EPH.elong(t))}</g>`; }
    const lab = (p, w, dy) => { if (p[0] < r.a + 200 * DAY || p[0] > r.b - 200 * DAY) return ''; const px = Math.max(L + 82, Math.min(W - RR - 82, XT(p[0]))); return `<text class="hlab" x="${n1(px)}" y="${n1(Y(p[1]) + dy)}" text-anchor="middle">${w} · ${amOf(p[0])} · ${zp(p[0]).y}</text>`; };
    const hi = r.up.reduce((a, b) => b[1] > a[1] ? b : a), lo = r.up.reduce((a, b) => b[1] < a[1] ? b : a);
    s += lab(hi, 'widest', 18) + lab(lo, 'narrowest', 18);
    r.hi = hi; r.lo = lo;
    return s + moonIcon(x, Y(DECL.moon(mom.t)), 10, EPH.elong(mom.t));
  }
  function words() {
    const t = mom.t, ds = DECL.sun(t), dm = DECL.moon(t), e = DECL.tilt(t), way = f => f(t + HOUR) > f(t - HOUR) ? 'northbound' : 'southbound';
    const c = cross(DECL.moon, t + 60000, t + 16 * DAY, DAY / 2), n = turns(DECL.moon, t + 60000, t + 16 * DAY, DAY / 2)[0];
    const cr = c && `crosses the equator on ${dmy(c)}`, tn = n && `turns on ${dmy(n[0])}, at ${deg(n[1])}`;
    const next = c && n ? c < n[0] ? `${cr}, and ${tn}` : `${tn}, and ${cr}` : cr || tn || '';
    $('htnow').innerHTML = `<h2>At this moment</h2><p class="v"><span class="g">${SUN}</span> ${deg(ds)} <small>${way(DECL.sun)}</small></p><p class="v"><span class="g">${MOON}</span> ${deg(dm)} <small>${way(DECL.moon)}</small></p><p>${Math.abs(dm) > e ? 'The Moon stands further out than the Sun ever goes. ' : ''}The Moon ${next}.</p>`;
    $('httitle').textContent = long ? 'The Moon’s reach' : 'Two waves';
    if (long) { const r = C2.get(cur); $('httext').innerHTML = `The Sun always turns at the same two heights, the gold lines. The Moon’s turning places open and close over about 18½ years. In these years they reach ${deg(r.hi[1]).replace(' north', '')} at the widest, in ${amOf(r.hi[0])} (${zp(r.hi[0]).y}), and ${deg(r.lo[1]).replace(' north', '')} at the narrowest, in ${amOf(r.lo[0])} (${zp(r.lo[0]).y}).${nodesOn ? ' They are widest when Rāhu comes to the beginning of Aries, and narrowest when Ketu does.' : ''}`; }
    else $('httext').innerHTML = 'The gold line is the Sun, and the thin one is the Moon, passing through every height the Sun has in a year in less than one month. Where they cross, the two stand at the same height.';
    $('hthint').textContent = long ? 'The shaded part is everywhere the Moon goes in these years. The gold band is everywhere the Sun goes. Each upright line is the Sun entering Aries, when a year of the world begins, with the common year under it.' : 'Touch a day, and the wheel goes there. A star shows the Sun of a day that was kept, and the small Moon under or over it, the Moon of that same day. In northern skies, further north is higher and longer above the horizon. In southern skies it is the other way round.';
  }
  function draw() {
    W = Math.round(box.clientWidth); if (!W) return;
    const small = W < 620; H = small ? 400 : 520; L = small ? 30 : 74; RR = small ? 11 : 14; Y0 = 24; Y1 = H - (long ? 66 : 46);
    box.setAttribute('viewBox', `0 0 ${W} ${H}`); box.style.height = H + 'px'; box.classList.toggle('year', !long);
    $('ht-year').setAttribute('aria-pressed', String(!long)); $('ht-long').setAttribute('aria-pressed', String(long));
    box.innerHTML = long ? longView() : yearView(); words();
  }
  $('ht-year').addEventListener('click', () => { long = false; draw(); });
  $('ht-long').addEventListener('click', () => { long = true; draw(); });
  box.addEventListener('click', ev => { if (long) return; const r = box.getBoundingClientRect(), l = (ev.clientX - r.left - L) / (W - L - RR) * 360; if (l >= 0 && l < 360) hold(whenSun(yearOf(cur), l)); });
  let seen = 0; new ResizeObserver(() => { if (box.clientWidth !== seen) { seen = box.clientWidth; draw(); } }).observe(box);
  const dm0 = drawMoment, md0 = marksDraw;
  drawMoment = function () { dm0(); draw(); };
  marksDraw = function () { md0(); if (mom && mom.t) draw(); };
})();


toNow();
setInterval(() => { if (mom.kind === 'now') setMoment(Date.now(), 'now'); }, 60000);
}

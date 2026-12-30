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

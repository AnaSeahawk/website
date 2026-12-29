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

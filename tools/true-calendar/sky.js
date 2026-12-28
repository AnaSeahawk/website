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
    if (!isNaN(y)) { const world = y >= FIRST; if (world ? y > LAST : y < 1807 || y > 2395) { out.innerHTML = '<p>The calendar knows the years from 1807 to 2395, or 5700 to 6290.</p>'; return; } }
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


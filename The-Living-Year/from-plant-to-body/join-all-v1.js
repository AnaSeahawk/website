// Two buttons that book a whole run of Circles at once: the live streams, or
// the Sharing Circles. One name and one email are sent to Cal.com once for each
// date, only when someone presses Book. Nothing is sent on an ordinary visit.
// A date leaves the lists by itself two hours before it begins (Cal.com's own
// notice). `id` is the Cal.com event; `page` is its booking page.
(() => {
  const box = document.getElementById('join');
  if (!box) return;
  const learn = 'https://cal.com/anaseahawk-circles/', share = 'https://cal.com/anaseahawk/';
  const circles = {
    watch: [
      { id: 8384878, start: '2026-12-30T16:30:00Z', day: 'Wed 30 Dec', name: 'A Page at the Turn', page: learn + 'a-page-at-the-turn-2026-12-30-watch' },
      { id: 8384879, start: '2027-01-15T16:30:00Z', day: 'Fri 15 Jan', name: 'The Women Before Us', page: learn + 'the-women-before-us-2027-01-15-watch' },
      { id: 8384880, start: '2027-01-29T16:30:00Z', day: 'Fri 29 Jan', name: 'Plant Waters', page: learn + 'plant-waters-2027-01-29-watch' },
      { id: 8384881, start: '2027-02-19T16:30:00Z', day: 'Fri 19 Feb', name: 'The Living Waters', page: learn + 'the-living-waters-2027-02-19-watch' }
    ],
    share: [
      { id: 8372271, start: '2027-01-07T16:30:00Z', day: 'Thu 7 Jan', name: 'One Page Under the New Moon', page: share + 'one-page-under-the-new-moon-2027-01-07' },
      { id: 8372273, start: '2027-01-23T16:30:00Z', day: 'Sat 23 Jan', name: 'What Was Handed Down', page: share + 'what-was-handed-down-2027-01-23' },
      { id: 8372275, start: '2027-02-06T16:30:00Z', day: 'Sat 6 Feb', name: 'What the Jar Holds', page: share + 'what-the-jar-holds-2027-02-06' },
      { id: 8372278, start: '2027-02-26T16:30:00Z', day: 'Fri 26 Feb', name: 'A Long Tide', page: share + 'a-long-tide-2027-02-26' },
      { id: 8372279, start: '2027-03-04T16:30:00Z', day: 'Thu 4 Mar', name: 'What Returns', page: share + 'what-returns-2027-03-04' }
    ]
  };
  const number = ['none', 'one', 'two', 'three', 'four', 'five'];
  const NOTICE = 2 * 60 * 60 * 1000;
  const open = kind => circles[kind].filter(c => Date.parse(c.start) - NOTICE > Date.now());
  // The Learning Circles already held: their replay links travel in the calendar
  // invite of every later booking. Only the names are shown here, never the links.
  const LENGTH = 2 * 60 * 60 * 1000;
  const past = () => circles.watch.filter(c => Date.parse(c.start) + LENGTH < Date.now());
  const whole = kind => open(kind).length === circles[kind].length;

  const form = box.querySelector('form');
  const list = form.querySelector('.join-dates');
  const what = form.querySelector('.join-what');
  const replays = form.querySelector('.join-replays');
  const send = form.querySelector('.join-send');
  const note = box.querySelector('.join-note');
  const name = form.elements.name, email = form.elements.email;
  const mail = document.createElement('p'); // how many emails will come, said before Book is pressed
  mail.className = 'join-mail';
  send.before(mail);
  const buttons = [...box.querySelectorAll('[data-join]')];
  const held = new Map(); // "event email" -> what came back
  let kind, busy = false;

  const key = c => c.id + ' ' + email.value.trim().toLowerCase();
  const count = n => n === 1 ? 'this one' : 'all ' + number[n];
  const about = {
    watch: 'Live on YouTube, with the chat open. Each link is also the replay link: watch live, or any time after.',
    share: 'Live on Google Meet, in the circle itself, with no replay. If a date no longer fits, the cancel link in its email lets the seat go to someone else.'
  };

  buttons.forEach(b => {
    const k = b.dataset.join, n = open(k).length;
    if (!n) { b.hidden = true; return; }
    if (!whole(k)) b.querySelector('b').textContent =
      (k === 'watch' ? 'Watch ' : 'A seat in ') + (n === 1 ? 'the last one' : 'the ' + number[n] + ' to come');
    b.addEventListener('click', () => {
      if (busy) return;
      kind === k && !form.hidden ? shut() : show(k);
    });
  });
  if (buttons.every(b => b.hidden)) { box.hidden = true; return; }

  function press() { buttons.forEach(b => b.setAttribute('aria-expanded', String(b.dataset.join === kind && !form.hidden))); }
  function shut() { form.hidden = true; note.textContent = ''; press(); }
  function show(k) {
    kind = k;
    form.dataset.kind = k;
    form.hidden = false;
    note.textContent = '';
    what.textContent = about[k];
    const gone = past().map(c => c.name);
    replays.hidden = !gone.length;
    replays.textContent = !gone.length ? '' : 'Also sent: the replay ' + (gone.length === 1 ? 'link for ' : 'links for ')
      + (gone.length === 1 ? gone[0] : gone.slice(0, -1).join(', ') + ' and ' + gone[gone.length - 1])
      + ', already live. Look in the calendar invite attached to each email.';
    draw(); press();
    (name.value ? email.value ? send : email : name).focus({ preventScroll: true });
    form.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  const marks = { booked: '✓ booked', already: '✓ already booked', full: 'full', failed: 'not booked', sending: 'booking…' };
  function draw() {
    list.replaceChildren(...open(kind).map(c => {
      const li = document.createElement('li'), day = document.createElement('b'), mark = document.createElement('i');
      const state = held.get(key(c));
      day.textContent = c.day;
      mark.textContent = marks[state] || '';
      li.dataset.state = state || '';
      li.append(day, ' ', c.name, ' ', mark);
      return li;
    }));
    const left = open(kind).filter(wanting);
    send.hidden = mail.hidden = !left.length;
    mail.textContent = !left.length ? '' : left.length === 1 ? '1 email will come. It holds the link, so keep it.'
      : left.length + ' emails will come, one for each date. Each one holds its own link, so keep them all.';
    send.textContent = left.length === open(kind).length ? 'Book ' + count(left.length) : 'Try again';
  }
  const wanting = c => ![ 'booked', 'already', 'full' ].includes(held.get(key(c)));

  async function book(c) {
    let zone = 'UTC';
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || zone; } catch {}
    try {
      const res = await fetch('https://api.cal.com/v2/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'cal-api-version': '2024-08-13' },
        body: JSON.stringify({ eventTypeId: c.id, start: c.start, attendee: { name: name.value.trim(), email: email.value.trim(), timeZone: zone, language: 'en' } }),
        signal: AbortSignal.timeout ? AbortSignal.timeout(40000) : undefined
      });
      const reply = await res.json().catch(() => ({}));
      if (res.ok && reply.status === 'success') return 'booked';
      const why = JSON.stringify(reply.error || '');
      if (/already.signed.up/i.test(why)) return 'already';
      if (/no more seats|seats_full|full capacity/i.test(why)) return 'full';
      return 'failed';
    } catch { return 'failed'; }
  }

  function tell(...parts) { note.replaceChildren(...parts); }
  function names(cs) {
    return cs.flatMap((c, i) => {
      const a = document.createElement('a');
      a.href = c.page; a.textContent = c.name;
      return i ? [i === cs.length - 1 ? ' and ' : ', ', a] : [a];
    });
  }

  email.addEventListener('input', () => { if (!busy && kind) draw(); });
  form.noValidate = true;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;
    if (!name.value.trim()) { tell('A name is needed for the booking.'); name.focus(); return; }
    if (!email.value.trim() || !email.checkValidity()) { tell('Enter an email address, like name@example.com.'); email.focus(); return; }
    const now = open(kind);
    if (!now.length) { tell('These dates have passed.'); return; }
    busy = true;
    [name, email, send, ...buttons].forEach(el => { el.disabled = true; });
    tell('Booking, one date at a time. This takes a few moments.');
    for (const c of now.filter(wanting)) {
      held.set(key(c), 'sending'); draw();
      held.set(key(c), await book(c)); draw();
    }
    busy = false;
    [name, email, send, ...buttons].forEach(el => { el.disabled = false; });

    const got = s => now.filter(c => s.includes(held.get(key(c))));
    const fine = got(['booked', 'already']), full = got(['full']), failed = got(['failed']);
    const said = [];
    if (fine.length === now.length) {
      said.push(now.length === 1 ? 'Booked.' : 'All ' + number[now.length] + ' are booked.');
    } else if (fine.length) said.push(fine.length + ' of ' + now.length + ' booked.');
    const sent = got(['booked']).length;
    if (sent) said.push(sent === 1
      ? ' Look for 1 email, and in the spam folder too. Adding it to a calendar keeps its link on the right day.'
      : ' Look for ' + sent + ' emails, and in the spam folder too. Adding each one to a calendar keeps its link on the right day.');
    if (full.length) said.push(' ', ...names(full), full.length === 1 ? ' is full.' : ' are full.');
    if (failed.length) said.push(' ', ...names(failed), ' did not go through. Try again, or book from ' + (failed.length === 1 ? 'its' : 'their') + ' own page.');
    tell(...said);
    const other = kind === 'watch' ? 'share' : 'watch';
    if (!failed.length && open(other).some(c => !held.has(key(c)))) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'join-next';
      b.textContent = other === 'share'
        ? 'Add a seat in the Sharing Circles too →' : 'Add the live streams too →';
      b.addEventListener('click', () => show(other));
      note.append(document.createElement('br'), b);
    }
    note.scrollIntoView({ block: 'nearest' });
  });
})();

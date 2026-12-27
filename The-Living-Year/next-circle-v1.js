// The next Circle, named on the From Plant to Body card on The Living Year and True Time.
// The line moves on by itself when a Circle has begun, and leaves after the last.
// When a Circle's name or hour changes on the series page, change it here too.
(() => {
  const card = document.querySelector('[data-next-circle]');
  if (!card) return;
  // date, name, day and hour. Every Circle begins at 16:30 UT.
  const circles = [
    ["2026-12-30", "A Page at the Turn", "Wednesday 30 December · 10:30–12:30 CST · 16:30 UT"],
    ["2027-01-07", "One Page Under the New Moon", "Thursday 7 January · 10:30–12:00 CST · 16:30 UT"],
    ["2027-01-15", "The Women Before Us", "Friday 15 January · 10:30–12:30 CST · 16:30 UT"],
    ["2027-01-23", "What Was Handed Down", "Saturday 23 January · 10:30–12:00 CST · 16:30 UT"],
    ["2027-01-29", "Plant Waters", "Friday 29 January · 10:30–12:30 CST · 16:30 UT"],
    ["2027-02-06", "What the Jar Holds", "Saturday 6 February · 10:30–12:00 CST · 16:30 UT"],
    ["2027-02-19", "The Living Waters", "Friday 19 February · 10:30–12:30 CST · 16:30 UT"],
    ["2027-02-26", "A Long Tide", "Friday 26 February · 10:30–12:00 CST · 16:30 UT"],
    ["2027-03-04", "What Returns", "Thursday 4 March · 10:30–12:00 CST · 16:30 UT"]
  ];
  const next = circles.find(c => Date.parse(c[0] + 'T16:30:00Z') > Date.now());
  const line = card.querySelector('[data-next="when"]');
  if (next) line.textContent = 'Next: ' + next[1] + ' · ' + next[2]; else line.hidden = true;
})();

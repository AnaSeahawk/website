// The next Circle, on The Living Year and True Time. The card moves on by itself when a Circle
// has begun, and leaves the page after the last. The words are those of the cards
// on the series page: when a Circle changes there, change it here too.
(() => {
  const card = document.getElementById('next-circle') || document.querySelector('[data-next-circle]');
  if (!card) return;
  const series = '/The-Living-Year/from-plant-to-body/';
  // date, name, day and hour, date line, its one line. Every Circle begins at 16:30 UT.
  const circles = [
    ["2026-12-30", "A Page at the Turn", "Wednesday 30 December · 10:30–12:30 CST · 16:30 UT", "5920 · ☉︎ 9º ♑︎ – ☽︎ 8º ♎︎ · 269º last quarter", "Opening a journal the way the alchemists kept theirs, each page dated by the sky."],
    ["2027-01-07", "One Page Under the New Moon", "Thursday 7 January · 10:30–12:00 CST · 16:30 UT", "5920 · ☉︎ 18º ♑︎ – ☽︎ 16º ♑︎ · 359º new", "The first week’s pages, shared under the dark Moon."],
    ["2027-01-15", "The Women Before Us", "Friday 15 January · 10:30–12:30 CST · 16:30 UT", "5920 · ☉︎ 26º ♑︎ – ☽︎ 24º ♈︎ · 88º crescent", "Tapputi, Mary, Cleopatra, and the women of kitchens, births and herbs."],
    ["2027-01-23", "What Was Handed Down", "Saturday 23 January · 10:30–12:00 CST · 16:30 UT", "5920 · ☉︎ 4º ♒︎ – ☽︎ 20º ♌︎ · 197º full", "A recipe, a remedy, a habit of the hands, come down through the women of each line."],
    ["2027-01-29", "Plant Waters", "Friday 29 January · 10:30–12:30 CST · 16:30 UT", "5920 · ☉︎ 10º ♒︎ – ☽︎ 13º ♏︎ · 273º last quarter", "Tinctures and infused perfumes, their colours held up to the light."],
    ["2027-02-06", "What the Jar Holds", "Saturday 6 February · 10:30–12:00 CST · 16:30 UT", "5920 · ☉︎ 18º ♒︎ – ☽︎ 18º ♒︎ · 1º new", "A week on, each jar shown and its label read."],
    ["2027-02-19", "The Living Waters", "Friday 19 February · 10:30–12:30 CST · 16:30 UT", "5920 · ☉︎ 1º ♓︎ – ☽︎ 14º ♌︎ · 163º gibbous", "The body as the first distillery, told in pictures."],
    ["2027-02-26", "A Long Tide", "Friday 26 February · 10:30–12:00 CST · 16:30 UT", "5920 · ☉︎ 8º ♓︎ – ☽︎ 21º ♏︎ · 253º disseminating", "What the story stirred, a week later."],
    ["2027-03-04", "What Returns", "Thursday 4 March · 10:30–12:00 CST · 16:30 UT", "5920 · ☉︎ 14º ♓︎ – ☽︎ 3º ♒︎ · 319º balsamic", "Ten weeks of pages side by side, and what came back again and again."]
  ];
  // data-only on the card keeps it to the Circles named there (True Time).
  const only = card.dataset && card.dataset.only;
  const next = circles.find(c => (!only || only.includes(c[0])) && Date.parse(c[0] + 'T16:30:00Z') > Date.now());
  // On True Time the card is one door among four: it names the next Circle in a
  // line, and afterwards opens onto booking a time.
  if (card.dataset && 'nextCircle' in card.dataset) {
    const d = card.dataset, text = card.querySelector('[data-next="when"]');
    if (next) { card.href = series + '#c-' + next[0]; text.textContent = d.lead + next[1] + ', ' + next[2].split(' · ')[0] + '.'; }
    else { card.href = d.after; text.textContent = d.afterText; card.querySelector('img').src = d.afterImg; }
    return;
  }
  const part = document.querySelector('.ly-part');
  if (!next) { card.hidden = true; if (part) part.hidden = true; return; }
  card.href = series + '#c-' + next[0];
  ['name', 'day', 'sky', 'line'].forEach((k, i) => { card.querySelector('[data-next="' + k + '"]').textContent = next[i + 1]; });
})();

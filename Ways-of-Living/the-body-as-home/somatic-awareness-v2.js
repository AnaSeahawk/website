const essay = document.getElementById('somatic-awareness-study');
const wallChoices = essay.querySelectorAll('[data-wall-choice]');
const wallFrames = essay.querySelectorAll('[data-wall-frame]');

for (const choice of wallChoices) {
  choice.addEventListener('click', () => {
    for (const option of wallChoices) {
      option.setAttribute('aria-pressed', String(option === choice));
    }
    for (const frame of wallFrames) {
      frame.hidden = frame.dataset.wallFrame !== choice.dataset.wallChoice;
    }
  });
}

const supportDescriptions = {
  elbow: 'The forearm bears weight as the torso lifts.',
  hand: 'The palm takes over from the forearm.',
  kneel: 'The hand lifts away. Support comes through the legs.',
};
const supportChoices = essay.querySelectorAll('[data-support]');
const waypoints = essay.querySelectorAll('[data-mark]');
const supportOutput = essay.querySelector('output');

for (const choice of supportChoices) {
  choice.addEventListener('click', () => {
    const support = choice.dataset.support;
    for (const option of supportChoices) {
      option.setAttribute('aria-pressed', String(option === choice));
    }
    for (const mark of waypoints) {
      mark.classList.toggle('active', mark.dataset.mark === support);
    }
    supportOutput.textContent = supportDescriptions[support];
  });
}

const notes = essay.querySelector('#somatic-reading-notes');
for (const reference of essay.querySelectorAll('.ref')) {
  reference.addEventListener('click', () => {
    notes.open = true;
  });
}

if (location.hash.startsWith('#somatic-note-')) {
  const note = document.getElementById(location.hash.slice(1));
  if (notes.contains(note)) {
    notes.open = true;
    note.scrollIntoView();
  }
}

# Publish Batch — 2026-12-04

## Āyurveda — the doorway, and The Art of Making Space

Status: published 4 December. Ana approved after reading the doorway and walking through the preview: "The doorway reads well, go ahead and publish."

Ana chose the essays' home on 4 December: "We use the Ayurveda doorway, and we're going to do a rebuild of ways of living later." Āyurveda's front page becomes a doorway with a short introduction and two works side by side. She chose Essay I's subtitle, "The architecture of possibility", the same day and said to start building. After seeing the preview she asked for an index on each doorway card ("even if it's a visual, like a labeled visual"), approved two section headings (III "By degrees", IV "The disposition we bring"), and gave Essay IV a new subtitle, "The ecology of becoming".

- Pages:
  - `Ayurveda/index.html` is now the room's doorway: a three-sentence introduction and two cards, The Language of Life and The Art of Making Space. Each card holds its work's index: Introduction, then the parts with their subtitles, the pathways with their marks and the essays with their numerals. It is new text, from `in-development/ayurveda/drafts/00-doorway.md`.
  - `Ayurveda/pathways.html` is a new address for the room's introduction and five pathways, published 1 December. Its text is unchanged; it is now titled The Language of Life, "An introduction and five pathways".
  - The five pathway pages keep their addresses. The closing path of each leads back to the five pathways, and The Spoken Word's leads on to the essays. Two lines now link the essays: Self-Observation's "the ways of living", and The Spoken Word's "The ways of living, in *The Art of Making Space*, follow language into the unfolding of a life", which replaces "still to come".
  - `Ayurveda/the-art-of-making-space/` holds the series' introduction (`index.html`), the seven essays, and six drawings in `assets/`. They are built from the-vessel, `in-development/making-space/` (`site/build.py --release`, run after the room's own release). The drafts stay the text of record.
- Boundary and authority: contemplative essays in Ana's voice, all `aptopadesha`. Classical passages are quoted with their sources:
  - Caraka in P. V. Sharma's edition (2014)
  - the Yoga Sūtra, the Bhagavad Gītā, the Ṛgveda and the Upaniṣads
  - Manusmṛti 2.110 and 2.112
  - Maria Prophetissa's axiom, quoted by C. G. Jung in *Psychology and Alchemy*, Collected Works 12

  Lived experience appears unattributed, with no names. Each essay's closing mantra is original, in English, under the Sanskrit seed words it grows from.
- Claims: there is no treatment instruction and no medical claim of the site's own.
- Writing page: the Āyurveda card names both works: The Language of Life (an introduction and five pathways), The Art of Making Space (seven essays on ways of living), and The Classical Foundations. "Begin here" is unchanged.
- Links in: Home, About and Somatic Awareness link to `/Ayurveda/`, now the doorway to both works. No address that was live goes away.
- Discovery: Writing → Āyurveda → either work. The essays' introduction lists the seven; each essay leads to the next, and the seventh returns to the first. An essay or pathway named in italics links to it on its first mention.
- Navigation check: `tests/navigation.mjs` adds `pathways.html` and the eight essay pages, 40 paths in all. All 240 page, width (320, 390, 1440) and theme combinations pass, with no overflow and no search-engine block. A new walk goes from Writing to the doorway, into each work, through all seven essays and back.

## Checklist

1. Boundary framing: classical sources named with their editions; original mantras marked by their form (English under the seed words).
2. High-risk claims: none; the essays observe and reflect.
3. No implied medical instruction or treatment wording of the site's own.
4. No raw measurements.
5. Links verified locally: every internal link resolves, and links are canonical (`/Ayurveda/…`).
6. Filenames clear and stable; essay addresses follow their titles, without diacritics.
7. Lane: public, at Ana's word. Metadata at release: `published`, `public`.
8. Spelling: Sanskrit in IAST throughout, and every Sanskrit word in Devanagari, IAST and English where it is introduced.
9. `REVIEW_QUEUE.md` and `ARCHITECTURE.md` updated on this branch; mark published at release.
10. Commit message names the scope.

## At release

1. Check that `curl -sI https://anaseahawk.com/Ayurveda/` returns 200.
2. Bring `main` to the `essays-release` branch and push.
3. In the-vessel, mark the doorway draft and the eight essay drafts `published`, `public`; set the review queue's line to published.
4. Follow the live links on a phone-sized screen: Writing → Āyurveda → both works → Essay I to VII.

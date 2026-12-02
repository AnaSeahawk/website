# Publish Batch — 2026-12-01

## Āyurveda — The Language of Life

Ana approved publishing on 1 December: "this can go public". She had walked through the room on her laptop and asked for the release to be prepared ("I like it, prepare the release"). On the choir story that opens The Spoken Word's section on resonance, a friend's experience told unnamed and with no place, she decided no one need see it first: "This choir story could be anyone's. It's completely ambiguous… I'm completely not worried about it."

A new room: an introduction and five pathways, which can be entered in any order. Every classical verse and word is given in Devanagari, IAST and English, with a singing rendering and a translation close to the Sanskrit. The twenty original mantras stay in English under the word and verse they grow from.

- Pages: `Ayurveda/index.html` (the introduction and the five pathways), `the-classical-foundations.html`, `the-language-of-life.html`, `the-cultivation-of-understanding.html`, `the-art-of-self-observation.html`, `the-spoken-word.html`. Built from the drafts in the private repository `the-vessel` (`in-development/ayurveda/`, `site/build.py --release`); the drafts stay the text of record.
- Boundary and authority: classical passages are quoted as classical sources, each naming its edition: Caraka (P. V. Sharma), Suśruta (Nirṇaya Sāgar 1931), Aṣṭāṅga Hṛdaya (Nirṇaya Sāgar 1939 and GRETIL), the Gītā (critical edition, GRETIL). The room says the translations were made in conversation between Ana and Claude. Original mantras are marked as original. `claim_tier`: the introduction, Self-Observation and The Spoken Word `aptopadesha`; Classical Foundations, The Language of Life and Cultivation `anumana` (reasoned with the sources, between Ana and Claude; no other collaborator to consent).
- Claims: classical teaching, attributed; no treatment instruction and no medical claim of the site's own.
- Figures: fifteen drawings made for the room (ten diagrams and five pathway marks) in `Ayurveda/assets/`, drawn by `tools/make_diagrams.py` in the-vessel. Inlined, they follow the site's light and dark theme; each carries a title and a description. Opened on their own, they follow the device's setting.
- Writing: Āyurveda becomes the fifth room, after Ways of Living, with the word आयुर्वेद as its emblem (Ana's choice, 1 December) and "Begin here: The Cultivation of Understanding". The card's accent and the Devanagari font are added in the Writing page's head.
- Doorways: the existing mentions of Āyurveda now link to the room, on the home page, on About, and in Somatic Awareness ("An Āyurvedic Lens").
- Discovery: Home → The Writing → Āyurveda → each pathway; each pathway leads back to the room and on to the next.
- Navigation check: the six pages are added to `tests/navigation.mjs`. Overflow, menu and theme checks pass at 320, 390 and 1440 px in both themes for the six pages, the Writing page, About and Somatic Awareness. The full suite stops on two existing failures, also present on `main`: the home page's sky line runs past 320 px, and the Writing check still looks for the heading "Shivambu", now "Śivāmbu".

## Checklist

- Boundary framing present; classical sources named with their editions; original compositions marked.
- No implied medical instruction or treatment wording of the site's own.
- Links verified locally; internal links canonical (`/Ayurveda/`).
- Filenames clear and stable.
- Metadata: `published`, `public`, with the claim tiers above.
- Spelling: Sanskrit in IAST throughout; URLs without diacritics.
- Review queue and architecture updated.

## At release

1. In the main working copy, remove the local preview link `Ayurveda` (a symbolic link into the-vessel) and its line in `.git/info/exclude`.
2. Bring `main` to the `ayurveda-release` branch and push.
3. In the-vessel, mark the six drafts `published`, `public`.
4. Follow the live links on a phone-sized screen.

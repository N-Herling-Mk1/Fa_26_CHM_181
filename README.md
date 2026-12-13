# CHEM 181 Study Hub

<p align="center">
  <a href="https://n-herling-mk1.github.io/Fa_26_CHM_181/" target="_blank" rel="noopener">
    <img src="assets/img/site-preview.png" alt="CHEM 181 Study Hub: top nav with Home button, and columns of deck quizzes, slide decks, practice exams, assignments and homework" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://n-herling-mk1.github.io/Fa_26_CHM_181/" target="_blank" rel="noopener"><b>▶ Open the live site ↗</b></a>
  &nbsp;·&nbsp; https://n-herling-mk1.github.io/Fa_26_CHM_181/
</p>

Static study site for CHEM 181 (General Chemistry I): a navigation page, the lecture slide decks, one page per quiz, one page per homework set, and the ACS study guide chapters. Plain HTML, CSS and JavaScript, no build step. It works when opened straight from disk (`file://`) or served with GitHub Pages.

## Layout

```
index.html                         hub: top nav + six columns (deck quizzes | slide decks | practice exams | assignments | homework | ACS guide);
                                   edit DECKS / EXAMS / OTHERS / HW / ACS here, slide decks in assets/js/slides.js
assets/img/                        tab icon: favicon-32.png, favicon.ico (16/32/48), apple-touch-icon.png, icon-512.png;
                                   site-preview.png (README screenshot)
assets/vendor/fonts/               Orbitron + Share Tech Mono (self-hosted, SIL OFL) for the hub's TRON Ares light style
assets/
  css/hub.css                      navigation page styles
  css/quiz.css                     quiz page styles (Brightspace-like layout)
  js/quiz-engine.js                shared quiz renderer, grader and explanation panel
  js/slides.js                     slide-deck list (SLIDE_DECKS), read by the hub and the slide viewer
  vendor/katex/                    KaTeX 0.16 + mhchem + auto-render, bundled for offline use (MIT)
periodic/
  index.html                       interactive periodic table + 3D element scan (own mini-site: css/, js/, data/elements.json,
                                   assets/icons/; see periodic/README.md). Opens in a new tab from the hub nav. Needs http(s), not file://;
                                   loads three.js r128 and Google Fonts from CDNs
grades/
  index.html                       grade ledger: posted grades, syllabus weights, final-exam score needed per letter
                                   (lab %, class-average curve and SI weeks are adjustable assumptions); edit HW / EXAMS / LAB in its script
tools/
  unhide_slides.py                 clears PowerPoint's Hide Slide flag on every slide of the given .pptx files, in place
slides/
  viewer.html                      slide viewer: viewer.html?d=ch06 shows that deck's PDF, with deck picker, Open PDF, .pptx download
  decks/                           181.N_Ch_N_2026.pptx (original, Hide Slide flags cleared) + .pdf (LibreOffice render, all slides);
                                   Ch. 10 and Ch. 11 are the 2025 decks (181.10_Ch_10_2025, 181.11_Ch_11_2025)
quizzes/
  quiz01-lewis-structures/
    index.html                     quiz page
    data.js                        questions, answer key, explanations for every option
    img/                           structure images cropped from the original quiz
  quiz06-ch01-matter-measurement/
    index.html                     quiz page
    data.js                        53 questions from the Ch. 1 lecture deck (9 hidden slides included) + added table drills, keys, explanations
    prefix-match.html              Prefix Match: timed click-to-pair game over the slide-47 SI prefix table (4 modes, best times per device)
    img/                           figures cropped from the deck (molecules, classification flowchart, spheres)
  quiz07-ch02-atoms-molecules-ions/
    index.html                     quiz page
    data.js                        77 questions from the Ch. 2 lecture deck (hidden slides included) + added drills, keys, explanations, deck errata
    table-names.html               Table Names: name every family, block, group and period of the periodic table. Match mode (pick a name,
                                   click its region) or Type mode (a region lights up, type its name; spelling is checked, close misspellings
                                   are flagged, Reveal sends the region to the back). Six sets; best time per mode + set per device
    img/                           figures cropped from the deck (nitrogen oxides, gold foil, periodic table)
  quiz09-sig-figs/
    index.html                     quiz page (Ch. 1 drill, linked from the Ch. 1 quiz and its own hub card)
    data.js                        45 significant-figure questions written for the site: counting, rounding, × ÷, + −, mixed, exact numbers
  quiz10-strong-acids-bases/
    index.html                     quiz page (Ch. 4 drill; own hub card, linked from the ACS Ch. 5 top bar)
    data.js                        32 questions on Ch. 4 slide 39 (Table 4.2): the course's 7 strong acids (HClO3 included), lookalikes,
                                   oxyacid names, major species, net ionic equations, strong bases, [H+]/[OH-]
  quiz08-ch03-reactions-stoichiometry/
    index.html                     quiz page
    data.js                        60 questions from the Ch. 3 lecture deck (formerly hidden slides included) + added drills, keys, explanations, deck errata
    img/                           figures from the deck (urea, H2/O2 and N2/H2 particle boxes)
  quiz02-ch08-chemical-bonding/
    index.html                     quiz page
    data.js                        56 questions (47 from the Ch. 8 lecture deck + 9 added), keys, explanations
    img/                           figures and option images cropped from the deck, plus reference tables
  quiz03-ch09-molecular-geometry/
    index.html                     quiz page
    data.js                        54 questions from the Ch. 9 lecture deck, keys, explanations
    img/                           figures and option images cropped from the deck
  quiz04-ch10-gases/
    index.html                     quiz page
    data.js                        56 questions from the Ch. 10 lecture deck (21 hidden slides included), keys, explanations
    img/                           figures cropped from the deck (barometer, piston, bulbs, speed distributions)
  quiz05-ch11-liquids-solids/
    index.html                     quiz page
    data.js                        38 questions from the Ch. 11 lecture deck (16 hidden slides included), keys, explanations
    img/                           figures cropped from the deck (heating curve, vapor-pressure curves, phase diagrams)
  exam01-mt1-f23/
    index.html                     practice exam page
    data.js                        Mid-term #1 (Fall 2023, form C): 29 questions with the key
    img/                           exam figures (balloons, deflection plates, Cu chain), the exam's two reference pages
  exam02-mt2-f23/
    index.html                     practice exam page
    data.js                        Mid-term #2 (Fall 2023, form C): 28 questions with the key
    img/                           orbital diagrams I–V, the exam's reference page (constants, formulas, periodic table)
  exam03-mt3-f23/
    index.html                     practice exam page
    data.js                        Mid-term #3 (Fall 2023, form D): 29 questions with the key
    img/                           exam figures, the exam's information pages, redrawn MO diagram
acs/                               ACS Exams General Chemistry study guide (personal study copy of purchased material)
  acs-ch01-atomic-structure/
    index.html                     chapter page (same engine as the quizzes)
    data.js                        Ch. 1: study questions SQ-1..9 + practice questions PQ-1..30, guide key, own explanations
    img/                           SQ-1 and PQ-16 figures redrawn as SVG, periodic table
  acs-ch02-electronic-structure/
    index.html                     chapter page (same engine as the quizzes)
    data.js                        Ch. 2: study questions SQ-1..11 + practice questions PQ-1..30, guide key, own explanations
    img/                           SQ-2 energy diagram, PQ-6 Bohr model, PQ-16 orbital diagrams (SVG), periodic table
  acs-ch03-formula-calculations-mole/
    index.html                     chapter page (same engine as the quizzes)
    data.js                        Ch. 3: study questions SQ-1..8 + practice questions PQ-1..30, guide key, own explanations
    img/                           periodic table
  acs-ch04-stoichiometry/
    index.html                     chapter page (same engine as the quizzes)
    data.js                        Ch. 4: study questions SQ-1..7 + practice questions PQ-1..30, guide key, own explanations
    img/                           SQ-7 and PQ-30 particle diagrams (SVG), periodic table
  acs-ch05-solutions-aqueous-reactions-1/
    index.html                     chapter page (same engine as the quizzes)
    data.js                        Ch. 5: study questions SQ-1..11 + practice questions PQ-1..30, guide key, own explanations
    img/                           SQ-5 ion mixture, SQ-8 HF boxes, PQ-2 solute/water circles (SVG), periodic table
  acs-ch06-heat-enthalpy/
    index.html                     chapter page (same engine as the quizzes)
    data.js                        Ch. 6: study questions SQ-1..9 + practice questions PQ-1..30, guide key, own explanations
    img/                           periodic table
  acs-ch07-structure-bonding/
    index.html                     chapter page (same engine as the quizzes)
    data.js                        Ch. 7: study questions SQ-1..13 + practice questions PQ-1..30, guide key, own explanations
    img/                           structure, orbital and MO figures cropped from the guide photos (PNG), periodic table
  acs-ch08-states-of-matter/
    index.html                     chapter page (same engine as the quizzes)
    data.js                        Ch. 8: study questions SQ-1..11 + practice questions PQ-1..30, guide key, own explanations
    img/                           gas, IMF, unit-cell and phase-diagram figures cropped from the guide photos (PNG), periodic table
hw/
  hw-ch10-gases/
    index.html                     homework page (same engine and layout as the quizzes)
    data.js                        36 problems, 52 parts (49 answered, 3 pending), keys, explanations
    img/                           figures and option drawings cropped from the homework screenshots
```

## Quiz features

- Questions are drawn in the original format: checkboxes, radio buttons, drop-downs and typed numeric answers, with the original structure drawings.
- Deck quizzes tag each question with its source slide (hidden slides are marked) and can attach collapsible reference figures (periodic table, electronegativities, bond enthalpies).
- **Check** grades one question right away; **Grade all** grades everything. The top bar shows progress and the total score.
- The side panel (a drawer on narrow screens) lists every option with the key, your choice, ✓/✗, and why. **Peek** shows the key without grading.
- After grading, a correct option you did not pick is marked **▶ Correct answer** (amber arrow, dashed green frame), not ✗. A red ✗ only ever marks an option you picked that is wrong.
- Multi-select questions use right-minus-wrong scoring per option, which reproduces the original quiz's partial scores (for example $(6-1)/7 = 0.714$).
- Answers persist in `localStorage` per quiz, and **Reset** clears them.

## Navigation

- Every page has a large **Home** button at the left of its top bar; the hub's top nav also jumps to each column.
- Deck-quiz and homework cards have a **Slides →** link to that chapter's deck; slide cards link back with **Deck quiz →**.
- Every hub card has a **↗** button that opens it in a new tab (the card itself opens in the same tab). Slide cards add **PDF** (new tab) and **.pptx ⤓** (download).

## Adding a slide deck

1. Put `181.N_Ch_N_2026.pptx` in `slides/decks/` and clear the instructor's Hide Slide flags (count them first for `hidden` in step 2):
   `python tools/unhide_slides.py slides/decks/181.N_Ch_N_2026.pptx`
   then export the PDF next to it with every slide included:
   `soffice --headless --convert-to 'pdf:impress_pdf_Export:{"ExportHiddenSlides":{"type":"boolean","value":"true"}}' --outdir slides/decks slides/decks/181.N_Ch_N_2026.pptx`
2. Append an entry to `SLIDE_DECKS` in `assets/js/slides.js` (`key`, `chapter`, `title`, `file` without extension, slide counts, file sizes, `topics`, and `quiz` if the chapter has one).

## Adding a quiz

1. Copy `quizzes/quiz01-lewis-structures/` to a new folder.
2. Rewrite `data.js`. Question types are `single`, `multi`, `match`, `numeric` (`answer`, optional `tol`, `unit`; accepts `1.5`, `3/2`, `1 1/2`) and `sigfig` (`answer` = the rounded value, `sf` = required significant figures; graded on the value and on how many sig figs are written, so `2.5` fails where `2.50` is asked; trailing zeros count only with a written decimal point). The field reference is at the top of `quizzes/quiz02-ch08-chemical-bonding/data.js`. Math goes in `$...$`, and chemical formulas in `\ce{...}`.
3. Give the quiz a unique `id`, then add an entry to `DECKS` (or `EXAMS`) in the root `index.html` with the same `id`, the question count as `total`, and its `href`. The card shows saved progress from that `id`.

## Adding or finishing a homework set

Homework pages use the quiz engine with a few extra fields (documented at the top of `hw/hw-ch10-gases/data.js`):

- One entry per part, titled `Problem N · Part X`, with `mapLabel` (`"2B"`) for the question map and `src` for the screenshot file.
- `unlock: true` marks parts from the unlock (`_star`) screenshots with a **★ Unlock** badge.
- `pending: true` + `pendingNote` shows a part whose answer is not available yet (stem not captured, part still locked). Pending parts are not answerable and are left out of the score and the progress count.
- `rtol` is a relative tolerance for typed answers (`0.006` for three significant figures, `0.02` for two). Typed answers accept scientific notation (`4.75e4`, `4.75x10^4`).

To finish a pending part, replace `pending` / `pendingNote` with `type`, `answer` (or `options`) and `why`, then raise `total` for that set in `HW` in the root `index.html`. A new set: copy `hw/hw-ch10-gases/`, give it a unique `id`, and append an entry to `HW`.

## Hosting on GitHub Pages

Settings → Pages → Deploy from branch → `main` / root. The `.nojekyll` file makes Pages serve the files as they are.

## Adding an ACS chapter

1. Copy `acs/acs-ch01-atomic-structure/` to `acs/acs-chNN-<name>/`.
2. Rewrite `data.js`: study questions first (`title: "SQ-k"`, `mapLabel: "Sk"`), then practice questions (`title: "PQ-k"`, `mapLabel: "k"`); keys from the guide's answer page.
3. In the root `index.html`, fill that chapter's `ACS` entry: `href`, `id`, `total`, `meta`, `topics`.

The ACS guide and the course exam keys are course/purchased material. GitHub Pages sites are public, so keep that material out of a public repo if it should stay private.

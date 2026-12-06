/* Quiz 7 — Chapter 2: Atoms, Molecules, and Ions.
 * Every question posed in the Ch. 2 lecture deck (181.2_Ch_2_2026.pptx, 82 slides, 22 hidden): the
 * YOUR TURN slides, the "Example from HW" and "Past exam question" slides (hidden slides included),
 * and the questions asked inline on content slides. Plus questions added while vetting (tagged
 * "Added" in `src`) that drill the deck's tables and figures: the three mass laws, Coulomb forces,
 * α/β/γ radiation, subatomic particle charges and masses, carbon isotopes, weighted averages, group
 * names, metals/nonmetals/metalloids, empirical formulas, noble-gas ions, bond types, nomenclature.
 *
 * Deck errata (noted in the explanations):
 *  - Slide 11 speaker notes give "Answer: b" (B has HALF as many O per C). B has 2.666 g O per g C,
 *    twice compound A, so the correct answer is (a), twice as many.
 *  - Slides 45 and 46 speaker notes both say "Answer: b" (copied from slide 44). The computed answers
 *    are 220.67 (first option) and "0.25, 99.75" (fourth option).
 *  - Slide 43 notes say "Answer: b" but the slide shows no options; the worked value is 35.5 a.m.u.
 *  - Slide 29 calls the neutrino "massless": neutrinos have a tiny nonzero mass, and β⁻ decay emits
 *    an electron ANTIneutrino.
 *  - Slide 8's figure prints the N₂O₅ atom ratio as "2:85"; it is 2:5. (The crop in img/ carries it.)
 *  - Slide 5 (hidden, no question) credits general relativity with changing mass conservation; mass–
 *    energy equivalence (E = mc²) is special relativity (1905).
 *
 * Field reference: quizzes/quiz02-ch08-chemical-bonding/data.js.
 */
(function () {
  const R = String.raw;
  const S3 = 0.006; // ≈ 3 significant figures

  window.QUIZ = {
    id: "chem181-quiz07-ch02-atoms-molecules-ions",
    course: "CHEM 181",
    title: "Quiz 7 — Ch. 2: Atoms, Molecules, and Ions",
    scoring: "Every question is worth 1 point. Single-choice and numeric questions are all or nothing; match questions are scored per item; multi-select questions are scored right-minus-wrong per option. An unanswered question scores 0.",
    toolsNote: R`Tags show the source slide; "hidden" means the slide is hidden in the deck's slideshow. Typed answers accept scientific notation ($9.09\times10^{-31}$ as <code>9.09e-31</code> or <code>9.09x10^-31</code>). $m_p = 1.6726\times10^{-27}$ kg $= 1.0073$ a.m.u., $m_n = 1.6749\times10^{-27}$ kg $= 1.0087$ a.m.u., $m_e = 9.1094\times10^{-31}$ kg $= 5.486\times10^{-4}$ a.m.u., $1$ a.m.u. $= 1.6605\times10^{-27}$ kg, $e = 1.60\times10^{-19}$ C, $1\ \text{Å} = 10^{-10}$ m. Questions that need it carry a collapsible periodic table.`,
    refs: {
      pt: { label: "Periodic table (slide 33)", img: "img/s33_periodic_table.jpg", alt: "Periodic table with periods 1–7, groups 1A–8A (1–18), atomic numbers and symbols; metals, metalloids (B, Si, Ge, As, Sb, Te) and nonmetals shaded; steplike line divides metals from nonmetals" },
    },
    questions: [
      // ===================================================== Dalton and the mass laws (slides 3–12)
      {
        n: 1, points: 1, type: "multi", src: "Added · slide 4",
        prompt: R`Select <strong>all</strong> statements that are postulates of Dalton's atomic theory (1803).`,
        options: [
          { text: "Each element is composed of extremely small particles called atoms.", correct: true, why: R`Postulate 1.` },
          { text: "All atoms of a given element are identical in mass and other properties; atoms of different elements differ.", correct: true, why: R`Postulate 2. (Isotopes later showed the "identical mass" part is wrong.)` },
          { text: "Atoms are neither created nor destroyed, nor changed into atoms of another element, in chemical reactions.", correct: true, why: R`Postulate 3.` },
          { text: "A given compound always has the same relative number and kind of atoms.", correct: true, why: R`Postulate 4: the atomic basis of constant composition.` },
          { text: "An atom consists of a small, dense, positive nucleus surrounded by electrons.", correct: false, why: R`Rutherford's nuclear atom (1911), a century after Dalton.` },
          { text: "Atoms of the same element can have different numbers of neutrons.", correct: false, why: R`Isotopes: unknown to Dalton and in fact contradicts his postulate 2.` },
        ],
      },
      {
        n: 2, points: 1, type: "match", src: "Added · slides 6–8",
        prompt: R`Match each observation or fact to the law it illustrates.`,
        choices: ["Constant composition", "Conservation of mass", "Multiple proportions"],
        items: [
          { label: R`$\ce{H2O}$ from the ocean and from the tap has the same ratio of H to O atoms.`, answer: "Constant composition", why: R`A compound has a definite composition in any sample (slide 6).` },
          { label: R`16 g $\ce{CH4}$ + 64 g $\ce{O2}$ → 44 g $\ce{CO2}$ + 36 g $\ce{H2O}$: 80 g on each side.`, answer: "Conservation of mass", why: R`Total mass before = total mass after (slide 7).` },
          { label: R`For 14 g of N, NO contains 16 g of O and $\ce{NO2}$ contains 32 g of O.`, answer: "Multiple proportions", why: R`Same element pair, two compounds: the O masses per fixed N mass are in a whole-number ratio, 32:16 = 2:1 (slide 8).` },
          { label: "Discovered by Antoine Lavoisier.", answer: "Conservation of mass", why: R`Slide 7.` },
          { label: "Discovered by John Dalton while developing his atomic theory.", answer: "Multiple proportions", why: R`Slide 8.` },
        ],
      },
      {
        n: 3, points: 1, type: "numeric", src: "Added · slide 7",
        prompt: R`Methane burns: $\ce{CH4 + 2O2 -> CO2 + 2H2O}$. Starting from 16 g of $\ce{CH4}$ and 64 g of $\ce{O2}$, the reaction produces 44 g of $\ce{CO2}$. What total mass of water forms?`,
        answer: 36, rtol: 1e-9, unit: "g", answerText: "36 g",
        why: R`<b>Conservation of mass:</b> $16 + 64 = 80$ g of reactants, so $80 - 44 = 36$ g of $\ce{H2O}$.<br><b>Stoichiometry (same answer):</b> $16\ \text{g}\ \ce{CH4} / 16.0\ \text{g/mol} = 1.00$ mol, and $64\ \text{g}\ \ce{O2} / 32.0\ \text{g/mol} = 2.00$ mol: exactly the 1 : 2 ratio, so nothing is left over. $1.00\ \text{mol}\ \ce{CH4} \times \dfrac{2\ \text{mol}\ \ce{H2O}}{1\ \text{mol}\ \ce{CH4}} = 2.00$ mol $\ce{H2O}$; $2.00\ \text{mol} \times 18.0\ \text{g/mol} = 36.0$ g. An answer of 18 g forgets the coefficient 2 on $\ce{H2O}$.`,
      },
      {
        n: 4, points: 1, type: "numeric", src: "Added · slide 8",
        prompt: R`By mass, NO is 14 g N : 16 g O, and $\ce{N2O5}$ is 28 g N : 80 g O. Take a sample of each that contains 28 g of nitrogen. How many times as much oxygen does the $\ce{N2O5}$ sample contain as the NO sample?`,
        figure: { img: "img/s08_nitrogen_oxides.png", alt: "Five nitrogen oxides drawn as atoms: NO 14:16 (1:1), NO2 14:32 (1:2), N2O 28:16 (2:1), N2O2 28:32 (2:2), N2O5 28:80 (2:5); mass ratio and atom ratio rows" },
        answer: 2.5, rtol: 1e-6, answerText: R`2.5 (a 5:2 whole-number ratio)`,
        why: R`Scale NO up to 28 g of N: $14 : 16 \to 28 : 32$, so 32 g of O. $\ce{N2O5}$ already has 28 g of N with 80 g of O. Ratio: $80 / 32 = 2.5 = 5/2$. Per atom it's the same: NO has 1 O per N, $\ce{N2O5}$ has $5/2$ O per N. A ratio of small whole numbers (5 : 2): the law of multiple proportions. The slide writes it the other way up: $\dfrac{28:80}{14:16} = \dfrac{28\times16}{14\times80} = \dfrac{2}{5}$. <b>Figure erratum:</b> the atom ratio printed under $\ce{N2O5}$ reads "2:85"; it should be 2:5.`,
      },
      {
        n: 5, points: 1, type: "numeric", src: "Slide 9 · HW",
        prompt: R`A certain mass of carbon reacts with 13.6 g of oxygen to form carbon monoxide (CO). How many grams of oxygen would react with that same mass of carbon to form carbon dioxide ($\ce{CO2}$), according to the law of multiple proportions?`,
        answer: 27.2, rtol: S3, unit: "g", answerText: "27.2 g",
        why: R`$\ce{CO2}$ has twice as many O atoms per C atom as CO, so twice the oxygen mass per given mass of carbon: $2 \times 13.6\ \text{g} = 27.2$ g.`,
      },
      {
        n: 6, points: 1, type: "single", src: "Slide 10 · YOUR TURN · hidden",
        prompt: R`When carbon and oxygen react, two different compounds can form, depending on the conditions. Compound A contains 1.333 g of oxygen per gram of carbon, whereas compound B contains 2.666 g of oxygen per gram of carbon. Does this observation illustrate the law of conservation of mass or the law of multiple proportions?`,
        options: [
          { text: "The law of conservation of mass", correct: false, why: R`Nothing here compares mass before and after a reaction.` },
          { text: "The law of multiple proportions", correct: true, why: R`Two compounds of the same two elements; the O masses combining with 1 g of C are in the ratio $2.666 : 1.333 = 2 : 1$, a whole-number ratio.` },
        ],
      },
      {
        n: 7, points: 1, type: "single", src: "Slide 11 · YOUR TURN · hidden",
        prompt: R`Carbon and oxygen form two different compounds. Compound A contains 1.333 g of oxygen per gram of carbon; compound B contains 2.666 g of oxygen per gram of carbon. If compound A has an equal number of oxygen and carbon atoms, what can we conclude about the composition of compound B?`,
        options: [
          { text: "Compound B has twice as many oxygen atoms per carbon atom as compound A.", correct: true, why: R`Twice the O mass per gram of C means twice the O atoms per C atom. A is CO, B is $\ce{CO2}$. <b>Deck erratum:</b> the slide's speaker notes say "Answer: b"; that is backwards.` },
          { text: "Compound B has half as many oxygen atoms per carbon atom as compound A.", correct: false, why: R`B has <em>more</em> oxygen per gram of carbon (2.666 g vs 1.333 g), not less. (This is the option the deck's notes mark; see the explanation for the correct option.)` },
          { text: "Compounds A and B contain equal proportions of carbon and oxygen atoms.", correct: false, why: R`Different O:C mass ratios mean different atom ratios.` },
          { text: "Not enough information to give a definitive answer.", correct: false, why: R`Knowing A is 1:1 fixes B at 2:1.` },
        ],
      },
      {
        n: 8, points: 1, type: "match", src: "Slide 12",
        prompt: R`Sort each claim of Dalton's: did he get it right or wrong?`,
        choices: ["Right", "Wrong"],
        items: [
          { label: "Chemical identity is conferred by atoms.", answer: "Right", why: R`Slide 12, right #1.` },
          { label: "Atoms cannot be changed into other types of atoms (by chemical means).", answer: "Right", why: R`Right #2. Nuclear reactions can transmute atoms, but chemical reactions cannot.` },
          { label: "Chemistry happens when atoms combine or dissociate.", answer: "Right", why: R`Right #3.` },
          { label: "Atoms are the smallest possible particles in nature.", answer: "Wrong", why: R`Electrons, protons, neutrons (and quarks) are smaller.` },
          { label: "Atoms are indivisible.", answer: "Wrong", why: R`Atoms have internal structure: nucleus plus electrons.` },
          { label: "All atoms of an element have identical mass.", answer: "Wrong", why: R`<b>Added</b> (postulate 2, slide 4): isotopes of an element differ in mass (slide 34).` },
        ],
      },

      // ===================================================== Subatomic particles (slides 13–29)
      {
        n: 9, points: 1, type: "single", src: "Added · slide 14",
        prompt: R`Coulomb's law: $F = k\dfrac{q_1 q_2}{r^2}$. If the distance between two charges is cut in half, the force between them becomes`,
        options: [
          { text: "half as large", correct: false, why: R`$F$ goes as $1/r^2$, not $r$.` },
          { text: "twice as large", correct: false, why: R`That would be $1/r$.` },
          { text: "four times as large", correct: true, why: R`$F \propto 1/r^2$: $r \to r/2$ gives $F \to F/(1/2)^2 = 4F$. The closer the charges, the stronger the force (slide 14).` },
          { text: "unchanged", correct: false, why: R`Force depends on separation.` },
        ],
      },
      {
        n: 10, points: 1, type: "match", src: "Added · slides 14, 26",
        prompt: R`Do these pairs attract or repel?`,
        choices: ["Attract", "Repel"],
        items: [
          { label: "A positive charge and a negative charge", answer: "Attract", why: R`Opposite charges attract.` },
          { label: "Two negative charges", answer: "Repel", why: R`Same sign repels.` },
          { label: "A proton and an electron", answer: "Attract", why: R`$+e$ and $-e$: opposite.` },
          { label: "Two protons in a nucleus", answer: "Repel", why: R`Both $+e$. (The nuclear force, slide 28, holds the nucleus together anyway.)` },
          { label: "An α particle and a gold nucleus", answer: "Repel", why: R`Both positive: why α particles bounce off the nucleus (slide 25).` },
        ],
      },
      {
        n: 11, points: 1, type: "single", src: "Slide 15",
        prompt: R`What are cathode rays, and who is credited with discovering their nature (1897)?`,
        options: [
          { text: "Streams of electrons; J. J. Thomson", correct: true, why: R`Negatively charged particles emanating from the cathode, causing fluorescence; deflected by a magnet. Thomson measured their charge/mass ratio.` },
          { text: "Streams of protons; Ernest Rutherford", correct: false, why: R`Cathode rays are negative and move from the cathode (−) to the anode (+).` },
          { text: "High-energy photons; Henri Becquerel", correct: false, why: R`Photons are uncharged and would not bend in a magnetic field.` },
          { text: "Helium nuclei; Marie Curie", correct: false, why: R`Those are α particles.` },
        ],
      },
      {
        n: 12, points: 1, type: "single", src: "Slide 17 · hidden",
        prompt: R`How did Thomson's cathode-ray tube measure the electron's charge-to-mass ratio?`,
        options: [
          { text: "He counted flashes on a fluorescent screen.", correct: false, why: R`Counting flashes is Rutherford's scattering method.` },
          { text: "He adjusted an electric field and a perpendicular magnetic field, which push the electrons in opposite directions, until the beam went straight; the field strengths give e/m.", correct: true, why: R`Slide 17, steps 1–4. Each deflection depends on field strength and on $e/m$; balancing them pins down the ratio.` },
          { text: "He weighed the cathode before and after the run.", correct: false, why: R`The mass lost would be far too small to measure, and it gives no charge.` },
          { text: "He balanced charged oil drops between two plates.", correct: false, why: R`That is Millikan's experiment (1909), which found $e$ itself.` },
        ],
      },
      {
        n: 13, points: 1, type: "numeric", src: "Added · slides 16, 18–19",
        prompt: R`Thomson found $|e/m| = 1.76\times10^{11}$ C/kg for the electron; Millikan found $e = 1.60\times10^{-19}$ C. Combine them to get the electron's mass.`,
        answer: 9.09e-31, rtol: 0.01, unit: "kg", answerText: R`$9.09\times10^{-31}$ kg`,
        why: R`$m = \dfrac{e}{e/m} = \dfrac{1.60\times10^{-19}\ \text{C}}{1.76\times10^{11}\ \text{C/kg}} = 9.09\times10^{-31}$ kg. Slide 18: once $e/m$ is known, measuring either $e$ or $m$ gives the other. (Accepted: $9.1094\times10^{-31}$ kg; the difference is rounding in the inputs.)`,
      },
      {
        n: 14, points: 1, type: "single", src: "Slides 18–19",
        prompt: R`What did Millikan's oil-drop experiment establish?`,
        options: [
          { text: "The charge-to-mass ratio of the electron", correct: false, why: R`Thomson (1897).` },
          { text: "That the atom has a dense nucleus", correct: false, why: R`Rutherford's gold foil.` },
          { text: "That neutrons exist", correct: false, why: R`Chadwick, 1932.` },
          { text: "The charge on the electron, and that electric charge is quantized in units of e", correct: true, why: R`Every drop's charge was a whole-number multiple of $e = 1.60\times10^{-19}$ C; $q_e = -e$.` },
        ],
      },
      {
        n: 15, points: 1, type: "single", src: "Slide 20 · hidden",
        prompt: R`Radioactivity, the spontaneous emission of high-energy radiation by an atom, was first observed by`,
        options: [
          { text: "Henri Becquerel", correct: true, why: R`Slide 20. Marie Skłodowska-Curie and Pierre Curie studied it further.` },
          { text: "Marie Skłodowska-Curie", correct: false, why: R`She studied it (and was the first woman to win a Nobel Prize), but Becquerel observed it first.` },
          { text: "Ernest Rutherford", correct: false, why: R`He classified the radiation into α, β, γ (1899).` },
          { text: "J. J. Thomson", correct: false, why: R`Cathode rays / the electron.` },
        ],
      },
      {
        n: 16, points: 1, type: "match", src: "Added · slide 21",
        prompt: R`A radioactive source's beam passes between charged plates (+ on top, − below). Match each description to the radiation.`,
        choices: ["α", "β", "γ"],
        items: [
          { label: "Bends toward the negatively charged plate", answer: "α", why: R`α is positive.` },
          { label: "Bends toward the positively charged plate", answer: "β", why: R`β is negative.` },
          { label: "Passes straight through, unaffected", answer: "γ", why: R`γ carries no charge.` },
          { label: "Now known to be helium nuclei", answer: "α", why: R`$\ce{^4_2He^2+}$.` },
          { label: "Now known to be electrons", answer: "β", why: R`Slide 21.` },
          { label: "Now known to be high-energy photons", answer: "γ", why: R`Slide 21.` },
        ],
      },
      {
        n: 17, points: 1, type: "single", src: "Slide 22",
        prompt: R`In the "plum pudding" model of the atom (around 1900), the atom is`,
        options: [
          { text: "an indivisible solid ball with no internal charges", correct: false, why: R`Dalton's view; by 1900 atoms were known to contain + and − particles.` },
          { text: "electrons in fixed circular orbits around a nucleus", correct: false, why: R`Bohr (1913).` },
          { text: "a sphere of spread-out positive charge with negative electrons embedded in it", correct: true, why: R`Slide 22's picture: + charge throughout, − electrons dotted in like plums.` },
          { text: "a tiny dense positive nucleus with electrons far away", correct: false, why: R`That is Rutherford's nuclear model, which replaced the plum pudding.` },
        ],
      },
      {
        n: 18, points: 1, type: "match", src: "Slide 23",
        prompt: R`Rutherford's gold foil experiment: match each observation to what it told him.`,
        choices: ["Most of the atom is empty space", "A tiny, dense, highly charged positive nucleus"],
        items: [
          { label: "Most α particles pass through with little or no deflection.", answer: "Most of the atom is empty space", why: R`Slide 23, lower box.` },
          { label: "A tiny fraction of α particles scatter at large angles, some straight back.", answer: "A tiny, dense, highly charged positive nucleus", why: R`Only a path very close to a small, concentrated positive charge can turn a fast α particle around (slide 23, upper box; slide 25).` },
        ],
      },
      {
        n: 19, points: 1, type: "single", src: "Slide 24 · YOUR TURN",
        prompt: R`If the thickness of the gold foil is increased, how will the number of α particles scattered at large angles change? It will …`,
        figure: { img: "img/s24_foil_layers.jpg", alt: "Gold foil drawn as several layers of atoms; α-particle arrows enter from the left, most pass straight through, a few deflect at large angles or bounce back" },
        options: [
          { text: "Increase", correct: true, why: R`A large-angle deflection needs a close pass by one nucleus, and every atomic layer offers about the same small chance. More layers, more nuclei in the path, more large-angle events. For thin foils the count is proportional to thickness (Geiger and Marsden checked this).` },
          { text: "Decrease", correct: false, why: R`Adding nuclei to the path can't lower the chance of a close encounter.` },
          { text: "Stay the same", correct: false, why: R`Large-angle scattering is a per-nucleus event; the count scales with the number of nuclei crossed.` },
        ],
      },
      {
        n: 20, points: 1, type: "numeric", src: "Added · slide 25",
        prompt: R`Slide 25's figure: the nucleus is about $10^{-4}$ Å across, the atom 1–5 Å. For an atom 1 Å across, how many times larger is the atom's diameter than the nucleus's?`,
        answer: 1e4, rtol: 1e-6, answerText: R`$10^4$ (ten thousand)`,
        why: R`$1\ \text{Å} / 10^{-4}\ \text{Å} = 10^4$. Scaled up: a 1 cm nucleus (a marble) in an atom 100 m across. Most of the atom is empty space.`,
      },
      {
        n: 21, points: 1, type: "numeric", src: "Added · slide 25",
        prompt: R`Atoms are 1–5 Å across. Express 5 Å in picometers (pm).`,
        answer: 500, rtol: 1e-9, unit: "pm", answerText: "500 pm",
        why: R`$5\ \text{Å} \times 10^{-10}\ \text{m/Å} = 5\times10^{-10}$ m $= 500\times10^{-12}$ m $= 500$ pm. So 1–5 Å = 100–500 pm.`,
      },
      {
        n: 22, points: 1, type: "match", src: "Added · slides 26–28",
        prompt: R`Give each subatomic particle its charge and location.`,
        choices: ["+1, in the nucleus", "0, in the nucleus", "−1, outside the nucleus"],
        items: [
          { label: "Proton", answer: "+1, in the nucleus", why: R`$q_p = +e$.` },
          { label: "Neutron", answer: "0, in the nucleus", why: R`Neutral; found later than the proton (slide 25).` },
          { label: "Electron", answer: "−1, outside the nucleus", why: R`$q_e = -e$.` },
        ],
      },
      {
        n: 23, points: 1, type: "single", src: "Slide 26",
        prompt: R`Which statement about the elementary charge $e$ is correct?`,
        options: [
          { text: R`$e = +1.60\times10^{-19}$ C; the electron's charge is $-e$ and the proton's is exactly $+e$`, correct: true, why: R`Charge is quantized in units of $e$. "Charge −1" and "+1" mean one unit of negative or positive charge.` },
          { text: R`The proton's charge is slightly larger in magnitude than the electron's because the proton is heavier`, correct: false, why: R`They are exact opposites (measured equal to about 1 part in $10^{21}$); mass and charge are unrelated.` },
          { text: R`The neutron carries charge $-e/2$`, correct: false, why: R`The neutron's charge is zero.` },
          { text: R`$e = -1.60\times10^{-19}$ C, the electron's charge`, correct: false, why: R`Slide 26: "constant $e$ is positive." The electron's charge is $-e$.` },
        ],
      },
      {
        n: 24, points: 1, type: "numeric", src: "Added · slide 27",
        prompt: R`From $m_p = 1.6726\times10^{-27}$ kg and $m_e = 9.1094\times10^{-31}$ kg, how many times heavier is a proton than an electron?`,
        answer: 1836.1, rtol: 5e-4, answerText: "≈ 1836",
        why: R`$\dfrac{1.6726\times10^{-27}}{9.1094\times10^{-31}} = 1836.1$. Same in a.m.u.: $1.0073 / 5.486\times10^{-4} = 1836.1$; units cancel in a ratio.`,
      },
      {
        n: 25, points: 1, type: "numeric", src: "Added · slide 27",
        prompt: R`From $m_n = 1.6749\times10^{-27}$ kg and $m_e = 9.1094\times10^{-31}$ kg, how many times heavier is a neutron than an electron?`,
        answer: 1838.6, rtol: 5e-4, answerText: "≈ 1839",
        why: R`$1.6749\times10^{-27} / 9.1094\times10^{-31} = 1838.6 \approx 1839$. The neutron is slightly heavier than the proton.`,
      },
      {
        n: 26, points: 1, type: "single", src: "Slide 29",
        prompt: R`What are protons and neutrons made of, and what happens in β decay?`,
        options: [
          { text: "Quarks: proton = udd, neutron = uud. In β decay a proton becomes a neutron.", correct: false, why: R`Swapped: udd sums to 0 (neutron), uud to +1 (proton). Free neutrons decay; free protons are stable.` },
          { text: "Electrons and positrons; β decay splits a proton in two.", correct: false, why: R`Nucleons are made of quarks.` },
          { text: "They are fundamental; β decay is an electron leaving the electron cloud.", correct: false, why: R`β electrons come from the nucleus (a neutron decaying), not the cloud.` },
          { text: "Quarks: proton = uud, neutron = udd. In β decay a neutron becomes a proton, an electron and a neutrino.", correct: true, why: R`Charges: $u = +\tfrac23$, $d = -\tfrac13$, so uud $= +1$, udd $= 0$. <b>Deck note:</b> slide 29 calls the neutrino "massless"; neutrinos have a tiny nonzero mass, and β⁻ decay emits an electron <em>anti</em>neutrino.` },
        ],
      },

      // ===================================================== Atomic number, mass number, isotopes (slides 30–39)
      {
        n: 27, points: 1, type: "single", src: "Slides 30, 32",
        prompt: R`What determines which element an atom is?`,
        options: [
          { text: "Its atomic number: the number of protons", correct: true, why: R`All atoms of an element have the same number of protons; atomic number and symbol carry the same information (slide 32).` },
          { text: "Its mass number", correct: false, why: R`Isotopes of one element have different mass numbers.` },
          { text: "Its number of neutrons", correct: false, why: R`Neutron number varies among isotopes.` },
          { text: "Its number of electrons", correct: false, why: R`Ions of an element have different electron counts but are still that element.` },
        ],
      },
      {
        n: 28, points: 1, type: "single", src: "Slide 33 · HW", refs: ["pt"],
        prompt: R`An atom of $\ce{^{25}Mg}$ contains ________ protons.`,
        options: [
          { text: "13", correct: false, why: R`That is $25 - 12$, the number of neutrons.` },
          { text: "25", correct: false, why: R`25 is the mass number (protons + neutrons).` },
          { text: "12", correct: true, why: R`Mg is element 12; protons = atomic number.` },
          { text: "37", correct: false, why: R`$25 + 12$: meaningless.` },
          { text: "23", correct: false, why: R`Not from these numbers (Na's mass number is 23).` },
        ],
      },
      {
        n: 29, points: 1, type: "match", src: "Slide 34",
        prompt: R`Four isotopes of carbon (6 protons, 6 electrons each). How many neutrons does each have?`,
        choices: ["5", "6", "7", "8"],
        items: [
          { label: R`$\ce{^{11}C}$`, answer: "5", why: R`$11 - 6$.` },
          { label: R`$\ce{^{12}C}$`, answer: "6", why: R`$12 - 6$. Almost 99% of natural carbon.` },
          { label: R`$\ce{^{13}C}$`, answer: "7", why: R`$13 - 6$.` },
          { label: R`$\ce{^{14}C}$`, answer: "8", why: R`$14 - 6$. (The radiocarbon-dating isotope.)` },
        ],
      },
      {
        n: 30, points: 1, type: "single", src: "Slide 34",
        prompt: R`Isotopes of the same element have`,
        options: [
          { text: "different chemical properties and the same physical properties", correct: false, why: R`Backwards.` },
          { text: "different numbers of protons", correct: false, why: R`Then they would be different elements.` },
          { text: "the same mass number", correct: false, why: R`Different neutron counts give different mass numbers.` },
          { text: "the same chemical properties, but can have very different physical properties (e.g. one radioactive, another not)", correct: true, why: R`Chemistry is set by protons and electrons, which isotopes share; mass and nuclear stability differ.` },
        ],
      },
      {
        n: 31, points: 1, type: "single", src: "Slide 35 · HW",
        prompt: R`Which pair of atoms constitutes a pair of isotopes of the same element?`,
        options: [
          { text: R`$\ce{^{58}_{25}X}$, $\ce{^{60}_{25}X}$`, correct: true, why: R`Same atomic number (25, the leading subscript) → same element; different mass numbers (58, 60) → different neutron counts.` },
          { text: R`$\ce{^{10}_{2}X}$, $\ce{^{13}_{3}X}$`, correct: false, why: R`Atomic numbers 2 and 3: different elements.` },
          { text: R`$\ce{^{16}_{6}X}$, $\ce{^{16}_{7}X}$`, correct: false, why: R`Same mass number but atomic numbers 6 and 7: different elements.` },
          { text: R`$\ce{^{28}_{13}X}$, $\ce{^{29}_{14}X}$`, correct: false, why: R`Atomic numbers 13 and 14.` },
          { text: R`$\ce{^{107}_{43}X}$, $\ce{^{109}_{44}X}$`, correct: false, why: R`Atomic numbers 43 and 44.` },
        ],
      },
      {
        n: 32, points: 1, type: "single", src: "Slide 36 · YOUR TURN · hidden",
        prompt: R`If an atom has 15 protons, how many electrons does it have?`,
        options: [
          { text: "Cannot determine without additional information.", correct: false, why: R`"Atom" means neutral, which is enough information.` },
          { text: "The atom has 30 electrons.", correct: false, why: R`No reason to double.` },
          { text: "The atom has 15 electrons.", correct: true, why: R`A neutral atom has as many electrons as protons (slide 30). Element 15 is phosphorus.` },
          { text: "The atom has no electrons unless it is charged.", correct: false, why: R`Backwards: a neutral atom has all its electrons; an ion has gained or lost some.` },
        ],
      },
      {
        n: 33, points: 1, type: "single", src: "Slide 36 · YOUR TURN · hidden",
        prompt: R`An atom has 15 protons. Can we tell how many neutrons it has?`,
        options: [
          { text: "Yes, 15: neutrons always equal protons", correct: false, why: R`Only sometimes for light elements; heavy ones have far more neutrons (e.g. ¹⁹⁷Au: 79 p, 118 n).` },
          { text: "No: we need the mass number (neutrons = mass number − atomic number)", correct: true, why: R`The number of protons fixes the element, not the isotope. ³¹P has 16 neutrons, ³²P has 17.` },
          { text: "Yes, 31, read off the periodic table", correct: false, why: R`The table gives atomic weight (≈ 30.97 for P), an average over isotopes, not a neutron count.` },
        ],
      },
      {
        n: 34, points: 1, type: "numeric", src: "Slide 37 · (a)", refs: ["pt"],
        prompt: R`How many neutrons are in an atom of $\ce{^{197}Au}$? (It also has 79 protons and 79 electrons.)`,
        answer: 118, rtol: 1e-9, unit: "neutrons",
        why: R`Gold is element 79. Neutrons = mass number − atomic number = $197 - 79 = 118$.`,
      },
      {
        n: 35, points: 1, type: "numeric", src: "Slide 37 · (b)", refs: ["pt"],
        prompt: R`How many neutrons are in an atom of strontium-90?`,
        answer: 52, rtol: 1e-9, unit: "neutrons",
        why: R`Sr is element 38 (38 protons, 38 electrons). $90 - 38 = 52$ neutrons.`,
      },
      {
        n: 36, points: 1, type: "single", src: "Slide 38 · HW (a)",
        prompt: R`How many protons, neutrons, and electrons are in an atom of $\ce{^3He}$? In an atom of $\ce{^3H}$ (tritium)?`,
        options: [
          { text: R`Both: 3p, 0n, 3e`, correct: false, why: R`The 3 is the mass number, not the atomic number.` },
          { text: R`$\ce{^3He}$: 2p, 1n, 2e; $\ce{^3H}$: 1p, 2n, 1e`, correct: true, why: R`He is element 2: $3 - 2 = 1$ neutron. H is element 1: $3 - 1 = 2$ neutrons. Neutral atoms: electrons = protons.` },
          { text: R`$\ce{^3He}$: 1p, 2n, 1e; $\ce{^3H}$: 2p, 1n, 2e`, correct: false, why: R`Swapped: helium has 2 protons.` },
          { text: R`$\ce{^3He}$: 2p, 2n, 2e; $\ce{^3H}$: 1p, 1n, 1e`, correct: false, why: R`Those are ⁴He and ²H (deuterium).` },
        ],
      },
      {
        n: 37, points: 1, type: "single", src: "Slide 38 · HW (b)",
        prompt: R`Based on the sum of the masses of their subatomic particles, which is more massive, an atom of $\ce{^3He}$ or an atom of $\ce{^3H}$?`,
        options: [
          { text: R`$\ce{^3H}$, by about $0.0014\times10^{-27}$ kg`, correct: true, why: R`$m(\ce{^3He}) = 2m_p + m_n + 2m_e = 5.0219\times10^{-27}$ kg; $m(\ce{^3H}) = m_p + 2m_n + m_e = 5.0233\times10^{-27}$ kg. ³H swaps a proton + electron for a neutron, and $m_n > m_p + m_e$ by $0.0014\times10^{-27}$ kg.` },
          { text: R`$\ce{^3He}$, because it has more protons`, correct: false, why: R`Protons are <em>lighter</em> than neutrons; ³He has fewer neutrons.` },
          { text: "They are exactly equal: both have mass number 3", correct: false, why: R`Mass number counts particles; it ignores the n/p mass difference and the electrons.` },
        ],
      },
      {
        n: 38, points: 1, type: "numeric", src: "Slide 38 · HW (c)",
        prompt: R`Based on part (b), a mass spectrometer that separates the $\ce{^3He+}$ and $\ce{^3H+}$ peaks must resolve a mass difference of about how many a.m.u.? ($1$ a.m.u. $= 1.6605\times10^{-27}$ kg.)`,
        answer: 8.4e-4, rtol: 0.03, unit: "a.m.u.", answerText: R`$\approx 8.4\times10^{-4}$ a.m.u. (about 3 parts in $10^4$ of the mass)`,
        why: R`Removing one electron from each atom leaves the difference unchanged: $\Delta m = 0.0014\times10^{-27}\ \text{kg} / 1.6605\times10^{-27}\ \text{kg/a.m.u.} = 8.4\times10^{-4}$ a.m.u. (from the a.m.u. masses directly: $3.02525 - 3.02440 = 8.5\times10^{-4}$). Relative to $m \approx 3.02$ a.m.u., the instrument needs precision better than $\Delta m/m \approx 2.8\times10^{-4}$, about 1 part in 3600. <em>Beyond the slide:</em> real atomic masses include nuclear binding energy; measured ³H and ³He differ by only $\approx 2\times10^{-5}$ a.m.u., so real instruments need about 40× finer resolution.`,
      },
      {
        n: 39, points: 1, type: "numeric", src: "Added · slide 39 · hidden",
        prompt: R`The heaviest known atoms have a mass of approximately $4\times10^{-22}$ g. Using $1$ a.m.u. $= 1.66054\times10^{-24}$ g, what is that in a.m.u.?`,
        answer: 241, rtol: 0.02, unit: "a.m.u.", answerText: R`≈ 241 a.m.u. (1 sig fig: ≈ 200)`,
        why: R`$4\times10^{-22}\ \text{g} / 1.66054\times10^{-24}\ \text{g/a.m.u.} = 241$ a.m.u.: atoms with about 240 nucleons, like uranium and plutonium.`,
      },

      // ===================================================== Atomic weight (slides 40–48)
      {
        n: 40, points: 1, type: "single", src: "Slide 41",
        prompt: R`The atomic weight (atomic mass) listed on the periodic table is`,
        options: [
          { text: "the mass number of the element", correct: false, why: R`Mass number belongs to one isotope and is an integer.` },
          { text: "the average mass of all the element's isotopes, weighted by each isotope's natural abundance", correct: true, why: R`$\text{Atomic weight} = \sum (\text{isotope mass}) \times (\text{fractional abundance})$. A pure sample of an element is still a natural mix of isotopes.` },
          { text: "the mass of the most abundant isotope", correct: false, why: R`Close for carbon, wrong in general (e.g. Cl: 35.45, between ³⁵Cl and ³⁷Cl).` },
          { text: "the simple average of the isotope masses", correct: false, why: R`That ignores abundance (slide 42).` },
        ],
      },
      {
        n: 41, points: 1, type: "numeric", src: "Slide 42 · Example 1",
        prompt: R`HW is weighted 20%, midterms 50%, the final 30%. A student averages 95 points on HW, 78 on the midterms and 80 on the final. What is the weighted average?`,
        answer: 82, rtol: 1e-6, unit: "points",
        why: R`$0.20(95) + 0.50(78) + 0.30(80) = 19 + 39 + 24 = 82$ points. (The simple average, $(95+78+80)/3 = 84.3$, overweights HW.)`,
      },
      {
        n: 42, points: 1, type: "numeric", src: "Slide 42 · Example 2",
        prompt: R`In a lottery drawing, 100 tickets are sold for 1 dollar each. One winning ticket is worth 50 dollars and 4 tickets are worth 5 dollars each; the remaining 95 are worthless. What is the average <em>value</em> (not price) of a ticket, in dollars?`,
        answer: 0.70, rtol: 1e-6, unit: "dollars",
        why: R`$\dfrac{1(50) + 4(5) + 95(0)}{100} = \dfrac{70}{100} = 0.70$ dollars. Weights are abundances: exactly how atomic weight works.`,
      },
      {
        n: 43, points: 1, type: "numeric", src: "Slide 43 · Past exam",
        prompt: R`Element X has two isotopes, $\ce{^{35}X}$ and $\ce{^{37}X}$, with atomic masses 35.0 a.m.u. and 37.0 a.m.u. The abundance of $\ce{^{35}X}$ is 75% and that of $\ce{^{37}X}$ is 25%. What is the atomic weight of element X?`,
        answer: 35.5, rtol: 1e-3, unit: "a.m.u.",
        why: R`$35.0(0.75) + 37.0(0.25) = 26.25 + 9.25 = 35.5$ a.m.u. (This is chlorine, 35.45.) The slide's notes say "Answer: b", but its options aren't shown.`,
      },
      {
        n: 44, points: 1, type: "single", src: "Slide 44 · YOUR TURN",
        prompt: R`Two isotopes of boron are found in nature: $\ce{^{10}B}$ has a mass of 10.01 amu, and $\ce{^{11}B}$ has a mass of 11.01 amu. Use the atomic weight of boron (10.81 a.m.u.) to determine which isotope is more abundant.`,
        options: [
          { text: R`$\ce{^{10}B}$ is the more abundant isotope.`, correct: false, why: R`Then the average would sit below the midpoint, 10.51.` },
          { text: R`$\ce{^{11}B}$ is the more abundant isotope.`, correct: true, why: R`10.81 is closer to 11.01 than to 10.01: the weighted average is pulled toward the more abundant isotope.` },
        ],
      },
      {
        n: 45, points: 1, type: "numeric", src: "Added · slide 44",
        prompt: R`Boron has two natural isotopes: $\ce{^{10}B}$ (10.01 amu) and $\ce{^{11}B}$ (11.01 amu). Its atomic weight is 10.81 a.m.u. What percent of natural boron is $\ce{^{11}B}$?`,
        answer: 80, rtol: 0.01, unit: "%",
        why: R`Let $x$ = fraction of ¹¹B: $11.01x + 10.01(1-x) = 10.81 \Rightarrow 10.01 + 1.00x = 10.81 \Rightarrow x = 0.80$. So 80% ¹¹B, 20% ¹⁰B.`,
      },
      {
        n: 46, points: 1, type: "single", src: "Slide 45 · HW · hidden",
        prompt: R`The element X has three naturally occurring isotopes. The masses (amu) and % abundances are given below. The average atomic mass of the element is ________ amu.<br>
          <table class="data"><tr><th>Isotope</th><th>Abundance (%)</th><th>Mass (amu)</th></tr>
          <tr><td>$\ce{^{221}X}$</td><td>82.900</td><td>220.90</td></tr>
          <tr><td>$\ce{^{220}X}$</td><td>13.200</td><td>220.00</td></tr>
          <tr><td>$\ce{^{218}X}$</td><td>3.9000</td><td>218.10</td></tr></table>`,
        options: [
          { text: "220.67", correct: true, why: R`$220.90(0.82900) + 220.00(0.13200) + 218.10(0.039000) = 183.126 + 29.040 + 8.506 = 220.67$. <b>Deck erratum:</b> the slide's notes say "Answer: b" (220.04), copied from slide 44.` },
          { text: "220.04", correct: false, why: R`Not the weighted sum; this is the option the deck's notes mark.` },
          { text: "218.46", correct: false, why: R`Below the two major isotopes' masses; impossible when 96% of atoms weigh ≥ 220.` },
          { text: "33.333", correct: false, why: R`That is $100/3$, an average of the abundances.` },
          { text: "219.67", correct: false, why: R`Close to the simple average of the masses, $(220.90 + 220.00 + 218.10)/3 = 219.67$: ignores abundance.` },
        ],
      },
      {
        n: 47, points: 1, type: "single", src: "Slide 46 · HW",
        prompt: R`Vanadium has two naturally occurring isotopes, $\ce{^{50}V}$ with an atomic mass of 49.9472 amu and $\ce{^{51}V}$ with an atomic mass of 50.9440. The atomic weight of vanadium is 50.9415. The percent abundances of the vanadium isotopes are ____ % $\ce{^{50}V}$ and ____ % $\ce{^{51}V}$.`,
        options: [
          { text: "49, 51", correct: false, why: R`That would put the average near 50.45.` },
          { text: "99, 1.0", correct: false, why: R`Swapped and wrong size: the average is almost exactly the ⁵¹V mass, so ⁵¹V dominates.` },
          { text: "99.75, 0.25", correct: false, why: R`Swapped.` },
          { text: "0.25, 99.75", correct: true, why: R`$49.9472x + 50.9440(100 - x) = 100(50.9415) \Rightarrow 5094.40 - 0.9968x = 5094.15 \Rightarrow x = 0.25$. So 0.25% ⁵⁰V, 99.75% ⁵¹V. <b>Deck erratum:</b> the notes say "Answer: b" (99, 1.0).` },
          { text: "1.0, 99", correct: false, why: R`With 1.0%: $0.01(49.9472) + 0.99(50.9440) = 50.934$, not 50.9415.` },
        ],
      },
      {
        n: 48, points: 1, type: "single", src: "Slide 47",
        prompt: R`By definition, 1 atomic mass unit (a.m.u.) is`,
        options: [
          { text: R`$\tfrac{1}{12}$ of carbon's atomic weight, 12.011`, correct: false, why: R`The definition uses the single isotope ¹²C, not natural carbon.` },
          { text: R`exactly $\tfrac{1}{12}$ of the mass of one atom of $\ce{^{12}C}$`, correct: true, why: R`So one ¹²C atom is 12 a.m.u. exactly. $1$ a.m.u. $= 1.66\times10^{-27}$ kg.` },
          { text: "exactly the mass of one proton", correct: false, why: R`Close ($m_p = 1.0073$ a.m.u.) but not the definition.` },
          { text: "the mass of one hydrogen atom", correct: false, why: R`¹H is 1.0078 a.m.u.` },
        ],
      },
      {
        n: 49, points: 1, type: "numeric", src: "Slide 47 · (b)",
        prompt: R`What is the mass of one atom of $\ce{^{12}C}$ in kilograms? (In a.m.u. it is exactly 12; use $1$ a.m.u. $= 1.66\times10^{-27}$ kg.)`,
        answer: 1.99e-26, rtol: 0.005, unit: "kg", answerText: R`$1.99\times10^{-26}$ kg`,
        why: R`$12 \times 1.66\times10^{-27}\ \text{kg} = 1.99\times10^{-26}$ kg. (a) is 12 a.m.u. exactly, by definition.`,
      },
      {
        n: 50, points: 1, type: "single", src: "Added · slides 40, 34",
        prompt: R`The periodic table lists carbon's atomic weight as 12.011, not 12 exactly. Why?`,
        options: [
          { text: "The a.m.u. was redefined after carbon's value was measured", correct: false, why: R`¹²C is the definition; 12 a.m.u. is exact for that isotope.` },
          { text: "The extra 0.011 is the mass of carbon's six electrons", correct: false, why: R`Six electrons are $6 \times 5.486\times10^{-4} = 0.0033$ a.m.u., and they are already included in the ¹²C atom's 12 a.m.u.` },
          { text: "Measurement error", correct: false, why: R`The value is known far better than that; it reflects isotope abundance.` },
          { text: R`Natural carbon is mostly ¹²C plus about 1% ¹³C (and traces of ¹⁴C), so the weighted average is slightly above 12`, correct: true, why: R`Slide 34: almost 99% of natural carbon is ¹²C; the rest is mostly ¹³C.` },
        ],
      },
      {
        n: 51, points: 1, type: "numeric", src: "Slide 48 · HW · hidden",
        prompt: R`The radius of an atom of gold (Au) is 1.35 Å. How many gold atoms would have to be lined up to span 1.35 mm?`,
        answer: 5.00e6, rtol: S3, unit: "atoms", answerText: R`$5.00\times10^6$ atoms`,
        why: R`Each atom takes one diameter, $2R$: $N = \dfrac{L}{2R} = \dfrac{1.35\times10^{-3}\ \text{m}}{2 \times 1.35\times10^{-10}\ \text{m}} = 5.00\times10^6$ atoms (5 million). Using the radius instead of the diameter gives twice the answer.`,
      },

      // ===================================================== The periodic table (slides 51–63)
      {
        n: 52, points: 1, type: "single", src: "Slides 51, 53",
        prompt: R`On the periodic table, elements are arranged in order of ______, and elements in the same ______ have similar chemical properties.`,
        options: [
          { text: "atomic number; period (row)", correct: false, why: R`Properties change across a period and repeat down a group.` },
          { text: "atomic number; group (column)", correct: true, why: R`Rows are periods, columns are groups (slide 53). Mendeleev, late 1860s.` },
          { text: "atomic weight; period (row)", correct: false, why: R`Modern tables use atomic number (e.g. Te 127.6 sits before I 126.9), and properties repeat down columns, not along rows.` },
          { text: "mass number; period (row)", correct: false, why: R`Mass number belongs to an isotope, not an element.` },
        ],
      },
      {
        n: 53, points: 1, type: "multi", src: "Added · slide 54", refs: ["pt"],
        prompt: R`Main-group elements are the s- and p-block elements (groups 1A–8A). Select <strong>all</strong> main-group elements.`,
        options: [
          { text: "Na", correct: true, why: R`Group 1A, s block.` },
          { text: "Ca", correct: true, why: R`Group 2A, s block.` },
          { text: "Fe", correct: false, why: R`Transition metal, d block (8B).` },
          { text: "Cl", correct: true, why: R`Group 7A, p block.` },
          { text: "Cu", correct: false, why: R`d block (1B).` },
          { text: "Al", correct: true, why: R`Group 3A, p block.` },
          { text: "Xe", correct: true, why: R`Group 8A, p block.` },
          { text: "U", correct: false, why: R`Actinide, f block (inner transition).` },
        ],
      },
      {
        n: 54, points: 1, type: "single", src: "Slide 55 · hidden",
        prompt: R`Periodicity: He, Ne and Ar are nonreactive gases; the elements right after them (Li, Na, K) are soft, reactive metals. Rb follows Kr. What kind of element is Rb?`,
        options: [
          { text: "A nonreactive gas", correct: false, why: R`That is Kr, the noble gas before it.` },
          { text: "A metalloid", correct: false, why: R`Metalloids sit on the stair-step line in the p block.` },
          { text: "A halogen", correct: false, why: R`Halogens sit one place <em>before</em> the noble gases.` },
          { text: "A soft, reactive metal", correct: true, why: R`The pattern repeats every period: Rb is an alkali metal (group 1A) like Li, Na, K. The reason (electron configurations) comes with quantum mechanics.` },
        ],
      },
      {
        n: 55, points: 1, type: "match", src: "Slide 56",
        prompt: R`Name each element's group.`,
        choices: ["Alkali metals (1A)", "Alkaline earth metals (2A)", "Chalcogens (6A)", "Halogens (7A)", "Noble gases (8A)"],
        items: [
          { label: "Cs", answer: "Alkali metals (1A)", why: R`Li, Na, K, Rb, Cs, Fr.` },
          { label: "Sr", answer: "Alkaline earth metals (2A)", why: R`Be, Mg, Ca, Sr, Ba, Ra.` },
          { label: "Se", answer: "Chalcogens (6A)", why: R`O, S, Se, Te, Po.` },
          { label: "I", answer: "Halogens (7A)", why: R`F, Cl, Br, I, At.` },
          { label: "Kr", answer: "Noble gases (8A)", why: R`He, Ne, Ar, Kr, Xe, Rn.` },
          { label: "Ba", answer: "Alkaline earth metals (2A)", why: R`Group 2A.` },
          { label: "S", answer: "Chalcogens (6A)", why: R`Group 6A.` },
          { label: "Li", answer: "Alkali metals (1A)", why: R`Group 1A (H sits in 1A but is not an alkali metal).` },
        ],
      },
      {
        n: 56, points: 1, type: "match", src: "Added · slides 57–60", refs: ["pt"],
        prompt: R`Classify each element as a metal, nonmetal or metalloid.`,
        choices: ["Metal", "Nonmetal", "Metalloid"],
        items: [
          { label: "Si", answer: "Metalloid", why: R`On the stair-step line.` },
          { label: "Al", answer: "Metal", why: R`Touches the line but is a metal: slide 60's exception (with Po and At).` },
          { label: "Br", answer: "Nonmetal", why: R`Right side; a liquid nonmetal.` },
          { label: "H", answer: "Nonmetal", why: R`Sits in group 1A but is a nonmetal (slide 59).` },
          { label: "Hg", answer: "Metal", why: R`The only metal that is liquid at room temperature.` },
          { label: "As", answer: "Metalloid", why: R`On the line.` },
          { label: "Ge", answer: "Metalloid", why: R`On the line.` },
          { label: "S", answer: "Nonmetal", why: R`Right side; a yellow solid.` },
          { label: "Ca", answer: "Metal", why: R`Left side.` },
        ],
      },
      {
        n: 57, points: 1, type: "single", src: "Slides 58–59 · hidden",
        prompt: R`Metals are shiny, conduct heat and electricity, and are solids at room temperature, with one exception. Nonmetals can be solid, liquid or gas. Which pair is the liquid metal and the liquid nonmetal at room temperature?`,
        options: [
          { text: "Sodium (Na) and chlorine (Cl)", correct: false, why: R`Na is a solid; Cl₂ is a gas.` },
          { text: "Mercury (Hg) and iodine (I)", correct: false, why: R`Iodine is a solid.` },
          { text: "Mercury (Hg) and bromine (Br)", correct: true, why: R`Slide 58: solids except mercury. Slide 59: bromine is the liquid nonmetal (carbon is a solid, neon a gas).` },
          { text: "Gallium (Ga) and neon (Ne)", correct: false, why: R`Ga melts at about 30 °C (just above room temperature); neon is a gas.` },
        ],
      },
      {
        n: 58, points: 1, type: "single", src: "Slide 61 · HW", refs: ["pt"],
        prompt: R`Which pair of elements would you expect to exhibit the greatest similarity in their physical and chemical properties?`,
        options: [
          { text: "Si, P", correct: false, why: R`Neighbors in a period (14, 15): a metalloid and a nonmetal.` },
          { text: "H, He", correct: false, why: R`Period 1 neighbors in different groups (1A, 8A).` },
          { text: "O, S", correct: true, why: R`Same group (6A, the chalcogens).` },
          { text: "K, Ca", correct: false, why: R`Period 4 neighbors: groups 1A and 2A.` },
          { text: "C, N", correct: false, why: R`Period 2 neighbors: groups 4A and 5A.` },
        ],
      },
      {
        n: 59, points: 1, type: "single", src: "Slides 62–63 · YOUR TURN · hidden", refs: ["pt"],
        prompt: R`Which two of these elements would you expect to show the greatest similarity in chemical and physical properties: B, Ca, F, He, Mg, P?`,
        options: [
          { text: "Ca and Mg", correct: true, why: R`Both in group 2A, the alkaline earth metals (slide 63).` },
          { text: "B and P", correct: false, why: R`Groups 3A and 5A.` },
          { text: "F and He", correct: false, why: R`Groups 7A and 8A: a very reactive halogen and an inert noble gas.` },
          { text: "Mg and P", correct: false, why: R`Same period (3), different groups.` },
        ],
      },

      // ===================================================== Formulas (slides 65–69)
      {
        n: 60, points: 1, type: "single", src: "Slide 65",
        prompt: R`Rank the representations of a molecule from <em>least</em> to <em>most</em> information content.`,
        options: [
          { text: "They all carry the same information", correct: false, why: R`Slide 65's arrow: information content increases down the list.` },
          { text: "Molecular formula < structural formula < perspective drawing < molecular model", correct: true, why: R`$\ce{CH4}$ gives only composition; the structural formula adds connectivity; the perspective drawing adds 3D shape; ball-and-stick and space-filling models show geometry and relative atom size.` },
          { text: "Structural formula < molecular formula < molecular model < perspective drawing", correct: false, why: R`A structural formula contains everything in the molecular formula and more.` },
          { text: "Molecular model < perspective drawing < structural formula < molecular formula", correct: false, why: R`Reversed.` },
        ],
      },
      {
        n: 61, points: 1, type: "multi", src: "Slide 66 · hidden",
        prompt: R`Select <strong>all</strong> elements that occur naturally as diatomic molecules.`,
        options: [
          { text: "Hydrogen", correct: true, why: R`$\ce{H2}$.` },
          { text: "Nitrogen", correct: true, why: R`$\ce{N2}$.` },
          { text: "Oxygen", correct: true, why: R`$\ce{O2}$.` },
          { text: "Fluorine", correct: true, why: R`$\ce{F2}$.` },
          { text: "Chlorine", correct: true, why: R`$\ce{Cl2}$.` },
          { text: "Bromine", correct: true, why: R`$\ce{Br2}$.` },
          { text: "Iodine", correct: true, why: R`$\ce{I2}$. The seven: these atoms aren't stable alone (bonding, later).` },
          { text: "Neon", correct: false, why: R`Noble gas: monatomic.` },
          { text: "Phosphorus", correct: false, why: R`White phosphorus is $\ce{P4}$.` },
          { text: "Sodium", correct: false, why: R`A metal, not a molecule.` },
        ],
      },
      {
        n: 62, points: 1, type: "match", src: "Added · slide 67",
        prompt: R`Give the empirical formula (lowest whole-number ratio) for each molecular formula.`,
        choices: ["CH", "CH₂", "CH₂O", "HO", "NO₂", "H₂O"],
        items: [
          { label: R`$\ce{C2H2}$ (acetylene)`, answer: "CH", why: R`Divide by 2.` },
          { label: R`$\ce{C6H6}$ (benzene)`, answer: "CH", why: R`Divide by 6. Same empirical formula as acetylene and interstellar CH.` },
          { label: R`$\ce{C6H12O6}$ (glucose)`, answer: "CH₂O", why: R`Divide by 6.` },
          { label: R`$\ce{H2O2}$`, answer: "HO", why: R`Divide by 2.` },
          { label: R`$\ce{C3H6}$`, answer: "CH₂", why: R`Divide by 3.` },
          { label: R`$\ce{N2O4}$`, answer: "NO₂", why: R`Divide by 2.` },
          { label: R`$\ce{H2O}$`, answer: "H₂O", why: R`"What about H₂O?" 2:1 is already the lowest ratio, so the empirical and molecular formulas are the same.` },
        ],
      },
      {
        n: 63, points: 1, type: "single", src: "Slide 67",
        prompt: R`A compound's empirical formula is CH. What is its molecular formula?`,
        options: [
          { text: "Cannot be determined without more information (e.g. the molar mass)", correct: true, why: R`Molecular → empirical always works; empirical → molecular needs more information. CH, $\ce{C2H2}$ and $\ce{C6H6}$ all share the empirical formula CH.` },
          { text: "CH", correct: false, why: R`Possible, but so are others.` },
          { text: R`$\ce{C2H2}$`, correct: false, why: R`Possible, but so are others.` },
          { text: R`$\ce{C6H6}$`, correct: false, why: R`Possible, but so are others.` },
        ],
      },
      {
        n: 64, points: 1, type: "single", src: "Slide 68 · HW",
        prompt: R`Which compounds do <strong>not</strong> have the same empirical formula?`,
        options: [
          { text: R`$\ce{CO}$, $\ce{CO2}$`, correct: true, why: R`CO is already CO; $\ce{CO2}$ is $\ce{CO2}$: different ratios (1:1 vs 1:2).` },
          { text: R`$\ce{C2H2}$, $\ce{C6H6}$`, correct: false, why: R`Both CH.` },
          { text: R`$\ce{C2H4}$, $\ce{C3H6}$`, correct: false, why: R`Both $\ce{CH2}$.` },
          { text: R`$\ce{C2H4O2}$, $\ce{C6H12O6}$`, correct: false, why: R`Both $\ce{CH2O}$.` },
          { text: R`$\ce{C2H5COOCH3}$, $\ce{CH3CHO}$`, correct: false, why: R`$\ce{C2H5COOCH3} = \ce{C4H8O2} \to \ce{C2H4O}$; $\ce{CH3CHO} = \ce{C2H4O}$. Same.` },
        ],
      },
      {
        n: 65, points: 1, type: "numeric", src: "Slide 69 · HW (a)",
        prompt: R`A sample of an unknown compound is fully decomposed into its elements, yielding 0.429 g of carbon and 0.571 g of oxygen. What is the mass ratio of O to C?`,
        answer: 1.33, rtol: S3,
        why: R`$\dfrac{\text{mass(O)}}{\text{mass(C)}} = \dfrac{0.571\ \text{g}}{0.429\ \text{g}} = 1.33$.`,
      },
      {
        n: 66, points: 1, type: "single", src: "Slide 69 · HW (b)",
        prompt: R`A compound of carbon and oxygen decomposes into 0.429 g of carbon and 0.571 g of oxygen (O:C mass ratio 1.33). Given atomic weights C = 12.0 a.m.u. and O = 16.0 a.m.u., what is its empirical formula?`,
        options: [
          { text: R`$\ce{C2O3}$`, correct: false, why: R`$\dfrac{3(16.0)}{2(12.0)} = 2.00$.` },
          { text: "CO", correct: true, why: R`$\dfrac{1(16.0)}{1(12.0)} = 1.33$: matches.` },
          { text: R`$\ce{C2O}$`, correct: false, why: R`$\dfrac{16.0}{2(12.0)} = 0.67$.` },
        ],
      },

      // ===================================================== Ions and bonding (slides 70–82)
      {
        n: 67, points: 1, type: "match", src: "Slide 70",
        prompt: R`Cation or anion?`,
        choices: ["Cation", "Anion"],
        items: [
          { label: "Formed when an atom loses one or more electrons", answer: "Cation", why: R`Fewer electrons than protons: net positive.` },
          { label: "Formed when an atom gains one or more electrons", answer: "Anion", why: R`Net negative.` },
          { label: R`$\ce{Ca^2+}$ (makes the heart contract and relax)`, answer: "Cation", why: R`Doubly charged calcium cation.` },
          { label: R`$\ce{Cl-}$ (part of table salt)`, answer: "Anion", why: R`The chloride ion.` },
        ],
      },
      {
        n: 68, points: 1, type: "single", src: "Slide 71 · HW · hidden",
        prompt: R`How many total electrons are in the $\ce{H+}$ ion?`,
        options: [
          { text: "0", correct: true, why: R`H has 1 proton and 1 electron; $\ce{H+}$ has lost its only electron. It is a bare proton.` },
          { text: "3", correct: false, why: R`No basis.` },
          { text: "8", correct: false, why: R`An octet doesn't apply here.` },
          { text: "2", correct: false, why: R`That is the hydride ion, $\ce{H-}$.` },
          { text: "1", correct: false, why: R`That is the neutral H atom.` },
        ],
      },
      {
        n: 69, points: 1, type: "single", src: "Slide 73 · HW", refs: ["pt"],
        prompt: R`Sodium forms an ion with a charge of ________.`,
        options: [
          { text: "1+", correct: true, why: R`Group 1A: losing one electron leaves Na⁺ with neon's 10 electrons ("want to be" 1+, slide 72).` },
          { text: "1−", correct: false, why: R`Metals lose electrons.` },
          { text: "2−", correct: false, why: R`Group 6A behavior.` },
          { text: "2+", correct: false, why: R`Group 2A behavior.` },
          { text: "0", correct: false, why: R`Na readily forms Na⁺.` },
        ],
      },
      {
        n: 70, points: 1, type: "single", src: "Slide 74 · HW", refs: ["pt"],
        prompt: R`Fluorine forms an ion with a charge of ________.`,
        options: [
          { text: "3+", correct: false, why: R`Nonmetals gain electrons.` },
          { text: "2+", correct: false, why: R`Nonmetals gain electrons.` },
          { text: "1+", correct: false, why: R`Nonmetals gain electrons.` },
          { text: "1−", correct: true, why: R`Group 7A: gaining one electron gives F⁻ neon's 10 electrons.` },
          { text: "3−", correct: false, why: R`Group 5A behavior (e.g. N³⁻).` },
        ],
      },
      {
        n: 71, points: 1, type: "match", src: "Added · slide 72", refs: ["pt"],
        prompt: R`The drive to "appear noble": give each element's usual ion charge.`,
        choices: ["1+", "2+", "1−", "2−"],
        items: [
          { label: "K", answer: "1+", why: R`Group 1A.` },
          { label: "Mg", answer: "2+", why: R`Group 2A.` },
          { label: "O", answer: "2−", why: R`Group 6A.` },
          { label: "Cl", answer: "1−", why: R`Group 7A.` },
          { label: "Ca", answer: "2+", why: R`Group 2A.` },
          { label: "S", answer: "2−", why: R`Group 6A.` },
          { label: "Li", answer: "1+", why: R`Group 1A.` },
          { label: "Br", answer: "1−", why: R`Group 7A.` },
        ],
      },
      {
        n: 72, points: 1, type: "match", src: "Added · slides 72, 30",
        prompt: R`How many electrons does each ion have?`,
        choices: ["2", "10", "18"],
        items: [
          { label: R`$\ce{Li+}$`, answer: "2", why: R`$3 - 1 = 2$: same as He.` },
          { label: R`$\ce{Na+}$`, answer: "10", why: R`$11 - 1 = 10$: same as Ne.` },
          { label: R`$\ce{Mg^2+}$`, answer: "10", why: R`$12 - 2 = 10$.` },
          { label: R`$\ce{F-}$`, answer: "10", why: R`$9 + 1 = 10$.` },
          { label: R`$\ce{O^2-}$`, answer: "10", why: R`$8 + 2 = 10$.` },
          { label: R`$\ce{Ca^2+}$`, answer: "18", why: R`$20 - 2 = 18$: same as Ar.` },
          { label: R`$\ce{Cl-}$`, answer: "18", why: R`$17 + 1 = 18$.` },
          { label: R`$\ce{S^2-}$`, answer: "18", why: R`$16 + 2 = 18$.` },
        ],
      },
      {
        n: 73, points: 1, type: "single", src: "Slide 77 · HW", refs: ["pt"],
        prompt: R`Which pair of elements is most apt to form a molecular compound with each other?`,
        options: [
          { text: "potassium, lithium", correct: false, why: R`Metal + metal: metallic, if anything.` },
          { text: "sulfur, fluorine", correct: true, why: R`Nonmetal + nonmetal: covalent / molecular (e.g. $\ce{SF6}$).` },
          { text: "barium, bromine", correct: false, why: R`Metal + nonmetal: ionic ($\ce{BaBr2}$).` },
          { text: "magnesium, iodine", correct: false, why: R`Metal + nonmetal: ionic ($\ce{MgI2}$).` },
          { text: "aluminum, oxygen", correct: false, why: R`Metal + nonmetal: ionic ($\ce{Al2O3}$).` },
        ],
      },
      {
        n: 74, points: 1, type: "match", src: "Added · slide 76",
        prompt: R`Which type of bonding do you expect between these elements?`,
        choices: ["Covalent (molecular)", "Ionic", "Metallic"],
        items: [
          { label: "Na and Cl", answer: "Ionic", why: R`Metal + nonmetal.` },
          { label: "C and O", answer: "Covalent (molecular)", why: R`Nonmetal + nonmetal.` },
          { label: "Cu and Zn (brass)", answer: "Metallic", why: R`Metal + metal.` },
          { label: "Mg and O", answer: "Ionic", why: R`Metal + nonmetal.` },
          { label: "N and H", answer: "Covalent (molecular)", why: R`Nonmetal + nonmetal ($\ce{NH3}$, slide 78).` },
          { label: "Fe and Ni", answer: "Metallic", why: R`Metal + metal.` },
        ],
      },
      {
        n: 75, points: 1, type: "single", src: "Slides 78–80",
        prompt: R`Which statement about bonding is correct?`,
        options: [
          { text: "In an ionic compound such as NaCl, electrons are transferred from the metal to the nonmetal, and only empirical formulas are written.", correct: true, why: R`Na → Na⁺ (11p, 10e), Cl → Cl⁻ (17p, 18e); the ions pack into an extended lattice with no discrete molecules, so we write the ratio NaCl.` },
          { text: "In a covalent compound, electrons are transferred from one atom to the other.", correct: false, why: R`Covalent bonds <em>share</em> electrons (slide 78: methane, ammonia, water).` },
          { text: "Metals conduct poorly because each electron is held by one nucleus.", correct: false, why: R`Some electrons are shared across many nuclei: why metals conduct well (slide 80).` },
          { text: "Ionic compounds form between two nonmetals.", correct: false, why: R`Metal + nonmetal.` },
        ],
      },
      {
        n: 76, points: 1, type: "match", src: "Slides 75, 82",
        prompt: R`Name each ion.`,
        choices: ["sodium cation", "copper(I) cation", "copper(II) cation", "ammonium", "hydronium", "chloride", "iodide", "sulfate"],
        items: [
          { label: R`$\ce{Na+}$`, answer: "sodium cation", why: R`Atomic cations keep the element name.` },
          { label: R`$\ce{Cu+}$`, answer: "copper(I) cation", why: R`Transition metals with several charges: Roman numeral in parentheses.` },
          { label: R`$\ce{Cu^2+}$`, answer: "copper(II) cation", why: R`Charge 2+ → (II).` },
          { label: R`$\ce{NH4+}$`, answer: "ammonium", why: R`Polyatomic cation: names end in -ium.` },
          { label: R`$\ce{H3O+}$`, answer: "hydronium", why: R`-ium.` },
          { label: R`$\ce{Cl-}$`, answer: "chloride", why: R`Atomic anion: element root + -ide.` },
          { label: R`$\ce{I-}$`, answer: "iodide", why: R`Root + -ide.` },
          { label: R`$\ce{SO4^2-}$`, answer: "sulfate", why: R`A polyatomic anion (slide 75).` },
        ],
      },
      {
        n: 77, points: 1, type: "single", src: "Added · slide 82",
        prompt: R`Following the "root + -ide" rule for atomic anions, $\ce{O^2-}$ is named`,
        options: [
          { text: "oxium", correct: false, why: R`-ium marks polyatomic cations.` },
          { text: "oxygen(II)", correct: false, why: R`Roman numerals are for transition-metal cations.` },
          { text: "oxide", correct: true, why: R`ox- + -ide. Likewise $\ce{S^2-}$ sulfide, $\ce{N^3-}$ nitride, $\ce{F-}$ fluoride.` },
          { text: "oxygen anion", correct: false, why: R`"Element + cation" is the rule for cations only.` },
        ],
      },
    ],
  };
})();

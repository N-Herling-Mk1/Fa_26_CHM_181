/* ACS Exams General Chemistry Study Guide — Chapter 3: Formula Calculations and the Mole (guide pp. 37–45).
 * PERSONAL STUDY COPY of purchased material: question stems and options transcribed from photos of
 * the guide; keys from the guide's answer page (p. 45), every one re-derived. Explanations are
 * written fresh for this site — the guide's own "Thinking it Through" text is not reproduced.
 *
 * Guide rounding quirks (key unaffected, noted in the explanations): SQ-3 option D prints 437.15
 * (sum is 437.21); PQ-5 option B prints 6.80e23 (calc 6.84e23); PQ-17 option D prints 0.9980
 * (1.000 with H = 1.008; 0.9980 comes from H = 1.01).
 *
 * Numbering: n 1–8 = Study Questions SQ-1..SQ-8 (map labels S1..S8), n 9–38 = Practice
 * Questions PQ-1..PQ-30 (map labels 1..30). Field reference: quizzes/quiz02-ch08-chemical-bonding/data.js.
 */
(function () {
  const R = String.raw;
  const sq = (k, extra) => ({ n: k, mapLabel: "S" + k, title: "SQ-" + k, points: 1, type: "single", src: "Study question" + (extra || "") });
  const pq = (k, extra) => ({ n: 8 + k, mapLabel: String(k), title: "PQ-" + k, points: 1, type: "single", src: "Practice question" + (extra || "") });
  const C = " · conceptual";
  const Q = (base, rest) => Object.assign(base, rest);
  const PT = ["pt"];

  window.QUIZ = {
    id: "chem181-acs-ch03-formula-calculations-mole",
    course: "CHEM 181 · ACS study guide",
    title: "ACS Ch. 3 — Formula Calculations and the Mole (SQ 1–8, PQ 1–30)",
    scoring: "38 single-answer questions, 1 point each, all or nothing. SQ = the guide's worked study questions; PQ = its practice set.",
    toolsNote: R`$N_A = 6.022\times10^{23}\ \mathrm{mol^{-1}}$. Chain: $\text{mass} \xrightarrow{\;\div M\;} \text{mol} \xrightarrow{\;\times N_A\;} \text{particles}$; atoms of an element $=$ mol compound $\times$ its subscript. Mass percent $= \dfrac{(\text{subscript})\,(\text{atomic mass})}{M} \times 100\%$. Empirical formula: take 100 g, convert each % to mol, divide by the smallest, scale to whole numbers (×2 for .5, ×3 for .33/.67). The periodic table opens from the drawer under the questions that need it.`,
    refs: {
      pt: { label: "Periodic table (CHEM 181 exam reference page)", img: "img/ref_periodic_table.png", alt: "Periodic table with atomic numbers and atomic weights" },
    },
    questions: [
      // ===================================================== Study questions (SQ-1 .. SQ-8)
      Q(sq(1, C), {
        prompt: R`Avogadro's number equals the number of`,
        options: [
          { text: R`(A) atoms in one mole of $\ce{O2}$.`, correct: false, why: R`One mole of $\ce{O2}$ is $N_A$ <em>molecules</em> = $2N_A$ atoms.` },
          { text: "(B) atoms in one mole of atoms.", correct: false, why: R`True, but so is (C); the complete answer is (D).` },
          { text: "(C) marbles in one mole of marbles.", correct: false, why: R`True: a mole is a count of anything. But (B) is true too, so (D).` },
          { text: "(D) atoms in one mole of atoms and marbles in one mole of marbles.", correct: true, why: R`A mole is just $6.022\times10^{23}$ of whatever you name: atoms, molecules, marbles. Both (B) and (C) hold.` },
        ],
      }),
      Q(sq(2, C), {
        refs: PT,
        prompt: R`Which sample contains the least number of atoms?`,
        options: [
          { text: "(A) 1.00 g C", correct: false, why: R`$\tfrac{1.00}{12.01} = 0.0833$ mol atoms $\to 5.01\times10^{22}$.` },
          { text: R`(B) 1.00 g $\ce{O2}$`, correct: false, why: R`$\tfrac{1.00}{32.00}\times 2 = 0.0625$ mol atoms $\to 3.76\times10^{22}$.` },
          { text: R`(C) 1.00 g $\ce{H2}$`, correct: false, why: R`$\tfrac{1.00}{2.016}\times 2 = 0.992$ mol atoms $\to 5.97\times10^{23}$: the most.` },
          { text: "(D) 1.00 g Fe", correct: true, why: R`Equal masses, so fewest atoms = heaviest mass per atom. Fe: $\tfrac{1.00}{55.85} = 0.0179$ mol $\to 1.08\times10^{22}$ atoms. (Per <em>atom</em>, $\ce{O2}$ is 16 g/mol, still lighter than Fe.)` },
        ],
      }),
      Q(sq(3), {
        refs: PT,
        prompt: R`What is the molar mass of $\ce{K3Fe(C2O4)3}$?`,
        options: [
          { text: R`(A) 122.96 $\mathrm{g\,mol^{-1}}$`, correct: false, why: R`One of each atom (K + Fe + C + O): every subscript ignored.` },
          { text: R`(B) 261.15 $\mathrm{g\,mol^{-1}}$`, correct: false, why: R`$\ce{K3Fe(C2O4)}$: the 3 outside the parentheses ignored.` },
          { text: R`(C) 359.10 $\mathrm{g\,mol^{-1}}$`, correct: false, why: R`≈ $\ce{KFe(C2O4)3}$ (359.01): the K subscript dropped.` },
          { text: R`(D) 437.15 $\mathrm{g\,mol^{-1}}$`, correct: true, why: R`Parentheses multiply: 3 K, 1 Fe, $2\times3 = 6$ C, $4\times3 = 12$ O. $3(39.10) + 55.85 + 6(12.01) + 12(16.00) = 117.30 + 55.85 + 72.06 + 192.00 = 437.21$. (The guide prints 437.15, a rounding slip; D is still the only match.)` },
        ],
      }),
      Q(sq(4), {
        prompt: R`What mass of carbon is present in $1.4\times10^{20}$ molecules of sucrose ($\ce{C12H22O11}$)? (Molar mass of $\ce{C12H22O11}$ = 342 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: R`(A) $2.0\times10^{22}$ g`, correct: false, why: R`$1.4\times10^{20}\times12\times12.01$: never divided by $N_A$ (treated molecules as moles).` },
          { text: R`(B) $1.7\times10^{21}$ g`, correct: false, why: R`$1.4\times10^{20}\times12.01$: no $N_A$, no 12 C per molecule.` },
          { text: R`(C) $3.3\times10^{-2}$ g`, correct: true, why: R`$\dfrac{1.4\times10^{20}}{6.022\times10^{23}} = 2.3\times10^{-4}$ mol sucrose; $\times 12 = 2.8\times10^{-3}$ mol C; $\times 12.01 = 3.3\times10^{-2}$ g. The 342 isn't needed.` },
          { text: R`(D) $2.8\times10^{-3}$ g`, correct: false, why: R`That's mol C; one step short of grams.` },
        ],
      }),
      Q(sq(5), {
        prompt: R`What mass of carbon is present in 0.500 mol of sucrose ($\ce{C12H22O11}$)? (Molar mass $\ce{C12H22O11}$ = 342 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: "(A) 6.01 g", correct: false, why: R`$0.500\times12.01$: one C per molecule instead of 12.` },
          { text: "(B) 72.0 g", correct: true, why: R`$0.500\ \text{mol}\times 12 = 6.00$ mol C; $\times 12.01 = 72.1$ g ≈ 72.0 g. Molar mass of sucrose not needed.` },
          { text: "(C) 144. g", correct: false, why: R`$12\times12.01$: carbon in a full mole of sucrose, not half.` },
          { text: "(D) 288. g", correct: false, why: R`$\tfrac{12}{0.500} = 24$ mol C: divided by 0.500 instead of multiplying.` },
        ],
      }),
      Q(sq(6), {
        refs: PT,
        prompt: R`What is the mass percent of oxygen in $\ce{K2CO3}$? (Molar mass of $\ce{K2CO3}$ = 138.2 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: "(A) 11.58%", correct: false, why: R`$16.00/138.2$: one O.` },
          { text: "(B) 23.15%", correct: false, why: R`$32.00/138.2$: two O (or O as $\ce{O2}$, once).` },
          { text: "(C) 34.73%", correct: true, why: R`Take 1 mol: 3 O $= 48.00$ g. $\dfrac{48.00}{138.2}\times100\% = 34.73\%$.` },
          { text: "(D) 69.46%", correct: false, why: R`$3\times32.00/138.2$: counted each O as $\ce{O2}$. In a compound, use atomic O (16.00).` },
        ],
      }),
      Q(sq(7), {
        refs: PT,
        prompt: R`A 4.08 g sample of a compound of nitrogen and oxygen contains 3.02 g of oxygen. What is the empirical formula?`,
        options: [
          { text: R`(A) $\ce{NO2}$`, correct: false, why: R`Ratio is 2.495, not ≈ 2: it can't be rounded down. Multiply by 2 instead.` },
          { text: R`(B) $\ce{NO3}$`, correct: false, why: R`Mass ratio $3.02/1.06 = 2.85 \approx 3$: used grams, not moles.` },
          { text: R`(C) $\ce{N3O2}$`, correct: false, why: R`Used 4.08 g (total) as the N mass: $0.291$ mol N vs $0.189$ mol O ≈ 3:2.` },
          { text: R`(D) $\ce{N2O5}$`, correct: true, why: R`N $= 4.08 - 3.02 = 1.06$ g. $\tfrac{1.06}{14.01} = 0.0757$ mol N; $\tfrac{3.02}{16.00} = 0.189$ mol O. Divide by smallest: $\mathrm{N_1O_{2.495}}$; ×2 $\to \ce{N2O5}$.` },
        ],
      }),
      Q(sq(8), {
        refs: PT,
        prompt: R`Ibuprofen, a common pain reliever, contains 75.7% carbon, 15.5% oxygen, and 8.80% hydrogen by mass. What is the empirical formula?`,
        options: [
          { text: R`(A) $\ce{C6H9O}$`, correct: false, why: R`C ratio is 6.5: rounded down instead of doubling.` },
          { text: R`(B) $\ce{C9HO2}$`, correct: false, why: R`Reduced mass percents (75.7 : 8.80 : 15.5 ≈ 9 : 1 : 2), not mole ratios.` },
          { text: R`(C) $\ce{C13H18O2}$`, correct: true, why: R`Per 100 g: C $\tfrac{75.7}{12.01} = 6.30$, H $\tfrac{8.80}{1.008} = 8.73$, O $\tfrac{15.5}{16.00} = 0.969$ mol. ÷ 0.969: $\mathrm{C_{6.5}H_{9.0}O_1}$; ×2 $\to \ce{C13H18O2}$.` },
          { text: R`(D) $\ce{C76H9O16}$`, correct: false, why: R`Mass percents used directly as subscripts.` },
        ],
      }),

      // ===================================================== Practice questions (PQ-1 .. PQ-30)
      Q(pq(1, C), {
        prompt: R`Which sample has the largest mass?`,
        options: [
          { text: "(A) 1 mole of marshmallows", correct: true, why: R`Same count ($N_A$) of each, so heaviest item wins. A marshmallow (~7 g each) × $6.022\times10^{23}$ ≈ $4\times10^{24}$ g, vs 207 g Pb or 44 g $\ce{CO2}$.` },
          { text: "(B) 1 mole of Pb (lead) atoms", correct: false, why: R`207 g: heavy for atoms, trivial vs marshmallows.` },
          { text: R`(C) 1 mole of $\ce{CO2}$ (carbon dioxide) molecules`, correct: false, why: R`44 g.` },
          { text: "(D) All of these have the same mass.", correct: false, why: R`Same <em>number</em>, not same mass: each mole's mass is (mass per item) × $N_A$.` },
        ],
      }),
      Q(pq(2, C), {
        refs: PT,
        prompt: R`A 10 gram sample of which substance contains the greatest number of hydrogen atoms?`,
        options: [
          { text: R`(A) 10 grams of $\ce{CH4}$`, correct: false, why: R`$\tfrac{10}{16.04}\times4 = 2.49$ mol H.` },
          { text: "(B) 10 grams of HCl", correct: false, why: R`$\tfrac{10}{36.46}\times1 = 0.27$ mol H.` },
          { text: R`(C) 10 grams of $\ce{H2}$`, correct: true, why: R`$\tfrac{10}{2.016}\times2 = 9.9$ mol H. Pure hydrogen: every gram is H.` },
          { text: R`(D) 10 grams of $\ce{PH3}$`, correct: false, why: R`$\tfrac{10}{34.00}\times3 = 0.88$ mol H.` },
        ],
      }),
      Q(pq(3), {
        refs: PT,
        prompt: R`The number of atoms in 9.0 g of aluminum is the same as the number of atoms in`,
        options: [
          { text: "(A) 8.1 g of Mg.", correct: true, why: R`Same atoms = same moles: $\tfrac{9.0}{26.98} = 0.334$ mol; $\times 24.31 = 8.1$ g Mg.` },
          { text: "(B) 9.0 g of Mg.", correct: false, why: R`Same mass ≠ same moles: Mg is lighter, so 9.0 g has more atoms.` },
          { text: "(C) 12.1 g of Mg.", correct: false, why: R`More Mg than needed.` },
          { text: "(D) 18.0 g of Mg.", correct: false, why: R`Doubled.` },
        ],
      }),
      Q(pq(4), {
        prompt: R`A single molecule of a certain compound has a mass of $3.4\times10^{-22}$ g. Which value comes closest to the mass of a mole of this compound?`,
        options: [
          { text: R`(A) 50 $\mathrm{g\,mol^{-1}}$`, correct: false, why: R`Off by 4×.` },
          { text: R`(B) 100 $\mathrm{g\,mol^{-1}}$`, correct: false, why: R`Off by 2×.` },
          { text: R`(C) 150 $\mathrm{g\,mol^{-1}}$`, correct: false, why: R`Too low.` },
          { text: R`(D) 200 $\mathrm{g\,mol^{-1}}$`, correct: true, why: R`$M = (3.4\times10^{-22}\ \mathrm{g})(6.022\times10^{23}\ \mathrm{mol^{-1}}) = 205\ \mathrm{g\,mol^{-1}}$.` },
        ],
      }),
      Q(pq(5), {
        prompt: R`25.0 g of carbon dioxide contains ______ oxygen atoms. (Molar mass of $\ce{CO2}$ = 44.0 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: R`(A) $1.00\times10^{24}$`, correct: false, why: R`Too many.` },
          { text: R`(B) $6.80\times10^{23}$`, correct: true, why: R`$\tfrac{25.0}{44.0} = 0.568$ mol $\ce{CO2}$; × 2 O × $N_A$ = $6.84\times10^{23}$ (the guide prints 6.80; closest by far).` },
          { text: R`(C) $6.02\times10^{23}$`, correct: false, why: R`That's 1 mol: just $N_A$.` },
          { text: R`(D) $3.40\times10^{23}$`, correct: false, why: R`≈ $3.42\times10^{23}$ = $\ce{CO2}$ molecules; forgot 2 O each.` },
        ],
      }),
      Q(pq(6), {
        refs: PT,
        prompt: R`How many atoms are in 1.50 g of Al?`,
        options: [
          { text: "(A) 0.0556", correct: false, why: R`That's moles, not atoms.` },
          { text: "(B) 18.0", correct: false, why: R`$26.98/1.50$: inverted.` },
          { text: R`(C) $3.35\times10^{22}$`, correct: true, why: R`$\tfrac{1.50}{26.98} = 0.0556$ mol $\times 6.022\times10^{23} = 3.35\times10^{22}$ atoms.` },
          { text: R`(D) $2.44\times10^{25}$`, correct: false, why: R`$1.50\times26.98\times N_A$: multiplied by molar mass instead of dividing.` },
        ],
      }),
      Q(pq(7), {
        prompt: R`A cup of coffee contains 95.0 mg of caffeine, $\ce{C8H10N4O2}$. How many caffeine molecules are in one cup? (Molar mass of $\ce{C8H10N4O2}$ = 194.2 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: R`(A) $3.06\times10^{-23}$ molecules`, correct: false, why: R`Fewer than one molecule: impossible for a 95 mg sample.` },
          { text: R`(B) $2.95\times10^{20}$ molecules`, correct: true, why: R`$0.0950\ \mathrm{g} \div 194.2 = 4.89\times10^{-4}$ mol; $\times N_A = 2.95\times10^{20}$.` },
          { text: R`(C) $1.11\times10^{25}$ molecules`, correct: false, why: R`$0.0950\times194.2\times N_A$: multiplied by molar mass.` },
          { text: R`(D) $1.23\times10^{27}$ molecules`, correct: false, why: R`Wrong arrangement of the factors; ~$10^{27}$ molecules would weigh kilograms.` },
        ],
      }),
      Q(pq(8, C), {
        refs: PT,
        prompt: R`A sample of a compound of xenon and fluorine contains molecules of a single type; $\ce{XeF}_n$, where $n$ is a whole number. If $9.03\times10^{20}$ of these $\ce{XeF}_n$ molecules have a mass of 0.311 g, what is the value of $n$?`,
        options: [
          { text: "(A) 2", correct: false, why: R`$\ce{XeF2}$ = 169.3 g/mol.` },
          { text: "(B) 3", correct: false, why: R`188.3 g/mol.` },
          { text: "(C) 4", correct: true, why: R`mol $= \tfrac{9.03\times10^{20}}{6.022\times10^{23}} = 1.50\times10^{-3}$; $M = \tfrac{0.311}{1.50\times10^{-3}} = 207$ g/mol. $131.29 + 19.00n = 207 \Rightarrow n = 4.0$: $\ce{XeF4}$.` },
          { text: "(D) 6", correct: false, why: R`$\ce{XeF6}$ = 245.3 g/mol.` },
        ],
      }),
      Q(pq(9), {
        refs: PT,
        prompt: R`A $3.41\times10^{-6}$ g sample is known to contain $4.67\times10^{16}$ molecules. What is this compound?`,
        options: [
          { text: R`(A) $\ce{CH4}$`, correct: false, why: R`16.04 g/mol.` },
          { text: R`(B) $\ce{CO2}$`, correct: true, why: R`mol $= \tfrac{4.67\times10^{16}}{6.022\times10^{23}} = 7.75\times10^{-8}$; $M = \tfrac{3.41\times10^{-6}}{7.75\times10^{-8}} = 44.0$ g/mol: $\ce{CO2}$.` },
          { text: R`(C) $\ce{H2O}$`, correct: false, why: R`18.02 g/mol.` },
          { text: R`(D) $\ce{NH3}$`, correct: false, why: R`17.03 g/mol.` },
        ],
      }),
      Q(pq(10), {
        prompt: R`How many sodium ions are in 25.0 g of $\ce{Na2CO3}$? (Molar mass of $\ce{Na2CO3}$ = 105.99 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: R`(A) $1.13\times10^{20}$ ions`, correct: false, why: R`Far too few.` },
          { text: R`(B) $7.10\times10^{20}$ ions`, correct: false, why: R`Far too few.` },
          { text: R`(C) $1.42\times10^{23}$ ions`, correct: false, why: R`That's formula units of $\ce{Na2CO3}$; each has 2 $\ce{Na+}$.` },
          { text: R`(D) $2.84\times10^{23}$ ions`, correct: true, why: R`$\tfrac{25.0}{105.99} = 0.236$ mol; $\times 2\ \ce{Na+} \times N_A = 2.84\times10^{23}$.` },
        ],
      }),
      Q(pq(11), {
        refs: PT,
        prompt: R`A typical silicon chip, such as those in electronic calculators, has a mass of $2.3\times10^{-4}$ g. Assuming the chip is pure silicon, how many silicon atoms are in the chip?`,
        options: [
          { text: R`(A) $4.9\times10^{18}$`, correct: true, why: R`$\tfrac{2.3\times10^{-4}}{28.09} = 8.2\times10^{-6}$ mol $\times N_A = 4.9\times10^{18}$.` },
          { text: R`(B) $1.4\times10^{20}$`, correct: false, why: R`$2.3\times10^{-4}\times N_A$: skipped dividing by 28.09.` },
          { text: R`(C) $3.9\times10^{21}$`, correct: false, why: R`$2.3\times10^{-4}\times28.09\times N_A$: multiplied by the molar mass.` },
          { text: R`(D) $2.6\times10^{27}$`, correct: false, why: R`Kilograms' worth of atoms.` },
        ],
      }),
      Q(pq(12), {
        prompt: R`A single tablet of regular strength Tylenol contains 325. mg of acetaminophen ($\ce{C8H9NO2}$). How many moles of acetaminophen are in a single tablet of Tylenol? (Molar mass of $\ce{C8H9NO2}$ = 151.2 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: R`(A) $2.15\times10^{-3}$`, correct: true, why: R`$\tfrac{0.325\ \mathrm{g}}{151.2\ \mathrm{g\,mol^{-1}}} = 2.15\times10^{-3}$ mol.` },
          { text: "(B) 0.465", correct: false, why: R`$151.2/325$: inverted, and mg not converted.` },
          { text: "(C) 2.15", correct: false, why: R`$325/151.2$: mg used as g.` },
          { text: "(D) 465.", correct: false, why: R`$151.2/0.325$: inverted.` },
        ],
      }),
      Q(pq(13), {
        prompt: R`How many moles of hydrogen atoms are in six moles of $\ce{Ca(OH)2}$?`,
        options: [
          { text: "(A) 2", correct: false, why: R`H per formula unit, not per 6 mol.` },
          { text: "(B) 6", correct: false, why: R`Ignored the subscript 2 on (OH).` },
          { text: "(C) 8", correct: false, why: R`$6 + 2$: added instead of multiplied.` },
          { text: "(D) 12", correct: true, why: R`2 H per formula unit: $6 \times 2 = 12$ mol H.` },
        ],
      }),
      Q(pq(14), {
        refs: PT,
        prompt: R`What is the mass of 1.75 moles of Zn?`,
        options: [
          { text: "(A) 0.0268 g", correct: false, why: R`$1.75/65.38$: divided.` },
          { text: "(B) 37.4 g", correct: false, why: R`$65.38/1.75$: divided the other way.` },
          { text: "(C) 65.4 g", correct: false, why: R`One mole.` },
          { text: "(D) 114 g", correct: true, why: R`$1.75\ \text{mol}\times65.38\ \mathrm{g\,mol^{-1}} = 114$ g.` },
        ],
      }),
      Q(pq(15), {
        refs: PT,
        prompt: R`3TC is a small molecule, antiretroviral medication ($\ce{C8H11N3O3S}$). What mass (in g) of nitrogen is in $7.43\times10^{-4}$ moles of 3TC? (Molar mass of $\ce{C8H11N3O3S}$ = 229.26 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: R`(A) $3.47\times10^{-3}$ g`, correct: false, why: R`Divided by 3 instead of multiplying.` },
          { text: R`(B) $3.12\times10^{-2}$ g`, correct: true, why: R`3 N per molecule: $7.43\times10^{-4}\times3 = 2.23\times10^{-3}$ mol N; $\times14.01 = 3.12\times10^{-2}$ g. Molar mass of 3TC not needed.` },
          { text: R`(C) $1.70\times10^{-1}$ g`, correct: false, why: R`$7.43\times10^{-4}\times229.26$: mass of the whole sample.` },
          { text: R`(D) $5.11\times10^{-1}$ g`, correct: false, why: R`Sample mass × 3.` },
        ],
      }),
      Q(pq(16), {
        prompt: R`Guaifenesin ($\ce{C10H14O4}$) is a common over-the-counter expectorant. What mass (in g) of oxygen is in 200. mg dose of Guaifenesin? (Molar mass of $\ce{C10H14O4}$ = 198.2 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: "(A) 0.00403 g", correct: false, why: R`That's mol O, not grams.` },
          { text: "(B) 0.0161 g", correct: false, why: R`One O per molecule instead of 4.` },
          { text: "(C) 0.0646 g", correct: true, why: R`$\tfrac{0.200}{198.2} = 1.01\times10^{-3}$ mol; × 4 O = $4.04\times10^{-3}$ mol O; × 16.00 = 0.0646 g.` },
          { text: "(D) 3.20 g", correct: false, why: R`$0.200\times16.00$: more oxygen than the whole tablet weighs.` },
        ],
      }),
      Q(pq(17), {
        refs: PT,
        prompt: R`A sample of ethanol ($\ce{C2H6O}$) contains 3.024 g of hydrogen. How many moles of carbon are in the sample? (Molar mass of $\ce{C2H6O}$ = 46.07 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: R`(A) $8.333\times10^{-2}$`, correct: false, why: R`= $1.000/12.01$: divided mol C by carbon's atomic mass.` },
          { text: "(B) 0.1667", correct: false, why: R`= $1.000/6$: wrong use of the C:H ratio.` },
          { text: "(C) 0.2500", correct: false, why: R`≈ $3.024/12.01$: H mass divided by C's atomic mass.` },
          { text: "(D) 0.9980", correct: true, why: R`$\tfrac{3.024}{1.008} = 3.000$ mol H; C:H = 2:6, so mol C $= 3.000/3 = 1.000$. (The guide's 0.9980 comes from H = 1.01; same answer.)` },
        ],
      }),
      Q(pq(18), {
        prompt: R`What mass (g) of oxygen does 25.5 g of aluminum carbonate, $\ce{Al2(CO3)3}$, contain? (Molar mass of $\ce{Al2(CO3)3}$ = 233.99 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: "(A) 1.59 g", correct: false, why: R`Doesn't correspond to 9 O per formula unit.` },
          { text: "(B) 1.74 g", correct: false, why: R`One O per formula unit.` },
          { text: "(C) 5.23 g", correct: false, why: R`3 O: the 3 outside the parentheses ignored.` },
          { text: "(D) 15.7 g", correct: true, why: R`$\ce{(CO3)3}$ → $3\times3 = 9$ O. $\tfrac{25.5}{233.99} = 0.109$ mol × 9 × 16.00 = 15.7 g.` },
        ],
      }),
      Q(pq(19, C), {
        refs: PT,
        prompt: R`In the compound $\ce{(NH4)2S2O3}$, which element is present in the largest percent by mass?`,
        options: [
          { text: "(A) H", correct: false, why: R`8 H × 1.008 = 8.06 g: most atoms, least mass.` },
          { text: "(B) N", correct: false, why: R`2 × 14.01 = 28.02 g.` },
          { text: "(C) O", correct: false, why: R`3 × 16.00 = 48.00 g.` },
          { text: "(D) S", correct: true, why: R`Per mole: S $2\times32.07 = 64.14$ g > O 48.00 > N 28.02 > H 8.06. Same denominator, so the biggest mass contribution has the biggest percent.` },
        ],
      }),
      Q(pq(20, C), {
        refs: PT,
        prompt: R`Which compound contains the largest percent by mass of oxygen?`,
        options: [
          { text: R`(A) $\ce{CO2}$`, correct: true, why: R`All have 2 O (32.00 g); the lightest partner wins. C (12.01) is lightest: $32.00/44.01 = 72.7\%$.` },
          { text: R`(B) $\ce{NO2}$`, correct: false, why: R`69.6% (N = 14.01).` },
          { text: R`(C) $\ce{SO2}$`, correct: false, why: R`49.9% (S = 32.07).` },
          { text: R`(D) $\ce{SiO2}$`, correct: false, why: R`53.3% (Si = 28.09).` },
        ],
      }),
      Q(pq(21, C), {
        refs: PT,
        prompt: R`Which compound has the highest percent composition by mass of oxygen?`,
        options: [
          { text: R`(A) $\ce{CaCO3}$`, correct: false, why: R`$48/100.09 = 48.0\%$.` },
          { text: R`(B) $\ce{CaSO3}$`, correct: false, why: R`$48/120.15 = 40.0\%$.` },
          { text: R`(C) $\ce{Li2CO3}$`, correct: true, why: R`All have 3 O (48.00 g). Lightest formula wins: $\ce{Li2CO3}$ = 73.89 g/mol → 65.0%.` },
          { text: R`(D) $\ce{Li2SO3}$`, correct: false, why: R`$48/93.95 = 51.1\%$: S is heavier than C.` },
        ],
      }),
      Q(pq(22, C), {
        prompt: R`A 10.000 g sample of water contains 11.19% H by mass. What would be the %H in a 20.000 g sample of water?`,
        options: [
          { text: "(A) 5.560%", correct: false, why: R`Percent is not diluted by more sample.` },
          { text: "(B) 11.19%", correct: true, why: R`Mass percent is fixed by the formula ($\ce{H2O}$), not the sample size: both masses double, the ratio doesn't change.` },
          { text: "(C) 22.38%", correct: false, why: R`Doubled the percent; only the grams of H double.` },
          { text: "(D) 88.81%", correct: false, why: R`That's %O.` },
        ],
      }),
      Q(pq(23), {
        refs: PT,
        prompt: R`What is the mass percent of oxygen in $\ce{Fe2(SO4)3}$?`,
        options: [
          { text: "(A) 15.40%", correct: false, why: R`$32/207.8$: $\ce{Fe2SO4}$ with only 2 O counted.` },
          { text: "(B) 18.76%", correct: false, why: R`Doesn't follow from 12 O / 399.9 g.` },
          { text: "(C) 30.80%", correct: false, why: R`$\ce{Fe2SO4}$: the 3 outside the parentheses ignored ($64/207.8$).` },
          { text: "(D) 48.01%", correct: true, why: R`$M = 2(55.85) + 3(32.07) + 12(16.00) = 399.9$. O: $\tfrac{192.0}{399.9}\times100\% = 48.01\%$.` },
        ],
      }),
      Q(pq(24), {
        refs: PT,
        prompt: R`What is the percent by mass of oxygen in $\ce{Ca(NO3)2}$?`,
        options: [
          { text: "(A) 29.3%", correct: false, why: R`3 O over the right molar mass: the 2 outside ignored for O only.` },
          { text: "(B) 47.1%", correct: false, why: R`≈ $\ce{CaNO3}$ (48/102.1): the 2 ignored everywhere.` },
          { text: "(C) 58.5%", correct: true, why: R`$M = 40.08 + 2(14.01) + 6(16.00) = 164.1$. O: $96.00/164.1 = 58.5\%$.` },
          { text: "(D) 94.1%", correct: false, why: R`≈ 6 O over $\ce{CaNO3}$'s mass: inconsistent subscripts.` },
        ],
      }),
      Q(pq(25, C), {
        refs: PT,
        prompt: R`Which compound contains the greatest percentage of nitrogen?`,
        options: [
          { text: R`(A) $\ce{KNO3}$`, correct: false, why: R`$14.01/101.1 = 13.9\%$: heaviest formula.` },
          { text: R`(B) $\ce{KNO2}$`, correct: false, why: R`16.5%.` },
          { text: R`(C) $\ce{NaNO3}$`, correct: false, why: R`16.5%.` },
          { text: R`(D) $\ce{NaNO2}$`, correct: true, why: R`One N each, so the lightest formula has the largest share. Na < K and $\ce{NO2}$ < $\ce{NO3}$: $14.01/69.00 = 20.3\%$.` },
        ],
      }),
      Q(pq(26), {
        refs: PT,
        prompt: R`What is the mass percent of carbon in isooctane ($\ce{C8H18}$), a common component of gasoline?`,
        options: [
          { text: "(A) 7.743%", correct: false, why: R`$1.008/(12.01 + 1.008)$: H in a 1:1 "CH".` },
          { text: "(B) 15.88%", correct: false, why: R`That's %H.` },
          { text: "(C) 84.12%", correct: true, why: R`$M = 8(12.01) + 18(1.008) = 114.2$. C: $96.08/114.2 = 84.12\%$.` },
          { text: "(D) 92.26%", correct: false, why: R`$12.01/(12.01 + 1.008)$: subscripts ignored.` },
        ],
      }),
      Q(pq(27), {
        refs: PT,
        prompt: R`What is the empirical formula of a compound of carbon, hydrogen, and oxygen that contains 51.56% carbon and 14.09% hydrogen by mass?`,
        options: [
          { text: R`(A) $\ce{C2H7O}$`, correct: false, why: R`Rounded H = 6.5 up to 7 instead of doubling.` },
          { text: R`(B) $\ce{C4H13O2}$`, correct: true, why: R`O $= 100 - 51.56 - 14.09 = 34.35\%$. Per 100 g: C 4.293, H 13.98, O 2.147 mol. ÷ 2.147: $\mathrm{C_{2.00}H_{6.51}O_1}$; ×2 $\to \ce{C4H13O2}$.` },
          { text: R`(C) $\ce{C7H2O5}$`, correct: false, why: R`Needs C:O = 1.4; the data give 2.00.` },
          { text: R`(D) $\ce{C8H13O2}$`, correct: false, why: R`Needs C:O = 4; the data give 2.00 (C doubled, H not).` },
        ],
      }),
      Q(pq(28), {
        refs: PT,
        prompt: R`Tetrahydrocannabinol (THC), the active agent in marijuana, contains 80.16% carbon, 9.63% hydrogen, and 10.17% oxygen by mass. What is the empirical formula of THC?`,
        options: [
          { text: R`(A) $\ce{C7H10O}$`, correct: false, why: R`Needs C:H:O = 7 : 10 : 1; the data give 10.5 : 15 : 1.` },
          { text: R`(B) $\ce{C8HO}$`, correct: false, why: R`Reduced mass percents (80:10:10), not moles.` },
          { text: R`(C) $\ce{C21H30O2}$`, correct: true, why: R`Per 100 g: C 6.675, H 9.554, O 0.6356 mol. ÷ 0.6356: $\mathrm{C_{10.50}H_{15.03}O_1}$; ×2 $\to \ce{C21H30O2}$.` },
          { text: R`(D) $\ce{C30H3O5}$`, correct: false, why: R`Needs C:H = 10 : 1; the data give 10.5 : 15.` },
        ],
      }),
      Q(pq(29), {
        refs: PT,
        prompt: R`What is the empirical formula for a compound that is comprised of 54.0% sodium, 8.50% boron, and 37.5% oxygen by mass?`,
        options: [
          { text: R`(A) $\ce{Na2B2O3}$`, correct: false, why: R`B ratio wrong.` },
          { text: R`(B) $\ce{Na3BO3}$`, correct: true, why: R`Per 100 g: Na $\tfrac{54.0}{22.99} = 2.349$, B $\tfrac{8.50}{10.81} = 0.786$, O $\tfrac{37.5}{16.00} = 2.344$ mol. ÷ 0.786: 2.99 : 1 : 2.98 → $\ce{Na3BO3}$.` },
          { text: R`(C) $\ce{Na3B2O2}$`, correct: false, why: R`B and O counts swapped.` },
          { text: R`(D) $\ce{Na4BO4}$`, correct: false, why: R`Ratios ≈ 3, not 4.` },
        ],
      }),
      Q(pq(30), {
        refs: PT,
        prompt: R`A molecular compound is found to consist of 30.4% nitrogen and 69.6% oxygen. If the molecule contains 2 atoms of nitrogen, what is the molar mass of the molecule?`,
        options: [
          { text: R`(A) 46 $\mathrm{g\,mol^{-1}}$`, correct: false, why: R`$\ce{NO2}$: the empirical formula, with only 1 N.` },
          { text: R`(B) 92 $\mathrm{g\,mol^{-1}}$`, correct: true, why: R`Per 100 g: N 2.170, O 4.350 mol → 1 : 2.00, empirical $\ce{NO2}$. Two N → $\ce{N2O4}$: $2(14.01) + 4(16.00) = 92.0$.` },
          { text: R`(C) 154 $\mathrm{g\,mol^{-1}}$`, correct: false, why: R`Not a multiple of 46.` },
          { text: R`(D) 168 $\mathrm{g\,mol^{-1}}$`, correct: false, why: R`Not a multiple of 46.` },
        ],
      }),
    ],
  };
})();

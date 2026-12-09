/* ACS Exams General Chemistry Study Guide — Chapter 4: Stoichiometry (guide pp. 47–56).
 * PERSONAL STUDY COPY of purchased material: question stems and options transcribed from photos of
 * the guide; keys from the guide's answer page (p. 56), every one re-derived. Explanations are
 * written fresh for this site — the guide's own "Thinking it Through" text is not reproduced.
 *
 * Figures redrawn as SVG (img/) with the guide's molecule counts: SQ-7 (start 6 N2 + 8 H2) and
 * PQ-30 (start 4 O2 + 4 F2), initial mixture plus the four answer boxes each.
 *
 * Guide quirks (key unaffected, noted in the explanations): PQ-13 equation prints 4 H2O (balances
 * with 2 H2O); PQ-12 calc 533 g vs printed 534 g; PQ-29 exact excess 0.74 g P vs printed 0.70 g.
 *
 * Numbering: n 1–7 = Study Questions SQ-1..SQ-7 (map labels S1..S7), n 8–37 = Practice
 * Questions PQ-1..PQ-30 (map labels 1..30). Field reference: quizzes/quiz02-ch08-chemical-bonding/data.js.
 */
(function () {
  const R = String.raw;
  const sq = (k, extra) => ({ n: k, mapLabel: "S" + k, title: "SQ-" + k, points: 1, type: "single", src: "Study question" + (extra || "") });
  const pq = (k, extra) => ({ n: 7 + k, mapLabel: String(k), title: "PQ-" + k, points: 1, type: "single", src: "Practice question" + (extra || "") });
  const C = " · conceptual";
  const Q = (base, rest) => Object.assign(base, rest);
  const PT = ["pt"];
  const mm = rows => `<table class="data"><tr><th>Molar mass</th><th>$\\mathrm{g\\,mol^{-1}}$</th></tr>${rows.map(([f, m]) => `<tr><td>$\\ce{${f}}$</td><td>${m}</td></tr>`).join("")}</table>`;

  window.QUIZ = {
    id: "chem181-acs-ch04-stoichiometry",
    course: "CHEM 181 · ACS study guide",
    title: "ACS Ch. 4 — Stoichiometry (SQ 1–7, PQ 1–30)",
    scoring: "37 single-answer questions, 1 point each, all or nothing. SQ = the guide's worked study questions; PQ = its practice set.",
    toolsNote: R`Route: $\text{g A} \xrightarrow{\div M_A} \text{mol A} \xrightarrow{\times \frac{\nu_B}{\nu_A}} \text{mol B} \xrightarrow{\times M_B} \text{g B}$ — coefficients relate <em>moles</em>, never grams. Limiting reactant: compute the product each reactant could make; the smaller amount wins (= theoretical yield). Excess left $=$ start $-$ amount consumed by the limiting reactant. Balance with the smallest whole numbers; atoms (not molecules) must be conserved. $N_A = 6.022\times10^{23}\ \mathrm{mol^{-1}}$.`,
    refs: {
      pt: { label: "Periodic table (CHEM 181 exam reference page)", img: "img/ref_periodic_table.png", alt: "Periodic table with atomic numbers and atomic weights" },
    },
    questions: [
      // ===================================================== Study questions (SQ-1 .. SQ-7)
      Q(sq(1), {
        prompt: R`What are the smallest whole number coefficients for each substance (respectively) in the chemical equation when balanced? &nbsp; $\ce{\_\_AgI + \_\_Na2S -> \_\_Ag2S + \_\_NaI}$`,
        options: [
          { text: "(A) 1, 0.5, 0.5, 1", correct: false, why: R`Balanced, but not whole numbers: ×2 it.` },
          { text: "(B) 2, 1, 1, 2", correct: true, why: R`2 Ag on the right → 2 AgI → 2 I → 2 NaI → 2 Na → 1 $\ce{Na2S}$, which supplies the 1 S for 1 $\ce{Ag2S}$: $\ce{2AgI + Na2S -> Ag2S + 2NaI}$.` },
          { text: "(C) 2, 3, 3, 2", correct: false, why: R`Na: 6 left vs 2 right; S: 3 vs 3 but Ag 2 vs 6. Not balanced.` },
          { text: "(D) 4, 2, 2, 4", correct: false, why: R`Balanced, but every coefficient shares a factor of 2: not the smallest set.` },
        ],
      }),
      Q(sq(2), {
        prompt: R`What is the coefficient for NaCl when the reaction below is balanced with the smallest whole number coefficients? &nbsp; $\ce{\_\_CaCl2 + \_\_Na3PO4 -> \_\_Ca3(PO4)2 + \_\_NaCl}$`,
        options: [
          { text: "(A) 1", correct: false, why: R`That's the coefficient of $\ce{Ca3(PO4)2}$.` },
          { text: "(B) 2", correct: false, why: R`That's $\ce{Na3PO4}$'s.` },
          { text: "(C) 3", correct: false, why: R`That's $\ce{CaCl2}$'s.` },
          { text: "(D) 6", correct: true, why: R`3 Ca on the right → 3 $\ce{CaCl2}$ → 6 Cl → 6 NaCl → 6 Na → 2 $\ce{Na3PO4}$ → 2 $\ce{PO4^3-}$ ✓. $\ce{3CaCl2 + 2Na3PO4 -> Ca3(PO4)2 + 6NaCl}$.` },
        ],
      }),
      Q(sq(3), {
        prompt: R`Determine the number of moles of carbon dioxide ($\ce{CO2}$) formed when 2.50 mol ethanol ($\ce{C2H6O}$) undergoes combustion in excess oxygen. &nbsp; $\ce{C2H6O(l) + 3O2(g) -> 2CO2(g) + 3H2O(g)}$`,
        options: [
          { text: "(A) 1.25 mol", correct: false, why: R`Ratio inverted ($\times\tfrac12$).` },
          { text: "(B) 1.67 mol", correct: false, why: R`$2.50\times\tfrac23$: used the $\ce{CO2}:\ce{O2}$ ratio.` },
          { text: "(C) 2.50 mol", correct: false, why: R`Assumed 1:1.` },
          { text: "(D) 5.00 mol", correct: true, why: R`Excess $\ce{O2}$ → ethanol limits. $2.50 \times \tfrac{2\ \ce{CO2}}{1\ \ce{C2H6O}} = 5.00$ mol.` },
        ],
      }),
      Q(sq(4), {
        prompt: R`What is the mass (in g) of ammonia ($\ce{NH3}$) necessary to produce 0.340 mol NO in the presence of excess oxygen? &nbsp; $\ce{4NH3 + 5O2 -> 4NO + 6H2O}$
${mm([["H2O", "18.02"], ["NH3", "17.03"], ["NO", "30.01"], ["O2", "32.00"]])}`,
        options: [
          { text: "(A) 1.45 g", correct: false, why: R`$0.340/4\times17.03$: used 4:1 instead of 4:4.` },
          { text: "(B) 5.21 g", correct: false, why: R`$\times\tfrac{9}{10}$: ratio of the coefficient <em>sums</em>, which means nothing.` },
          { text: "(C) 5.79 g", correct: true, why: R`$\ce{NH3}:\ce{NO} = 4:4 = 1:1$ → 0.340 mol $\ce{NH3}$; $\times17.03 = 5.79$ g.` },
          { text: "(D) 10.2 g", correct: false, why: R`$0.340\times30.01$: NO's molar mass instead of $\ce{NH3}$'s.` },
        ],
      }),
      Q(sq(5), {
        prompt: R`What is the theoretical yield of NO that can be produced from the reaction of 3.50 mol $\ce{NH3}$ and 4.01 mol $\ce{O2}$? &nbsp; $\ce{4NH3 + 5O2 -> 4NO + 6H2O}$`,
        options: [
          { text: "(A) 3.21 mol", correct: true, why: R`From $\ce{NH3}$: $3.50\times\tfrac44 = 3.50$ mol NO. From $\ce{O2}$: $4.01\times\tfrac45 = 3.21$ mol NO. Smaller wins: $\ce{O2}$ limits, yield 3.21 mol.` },
          { text: "(B) 3.50 mol", correct: false, why: R`What $\ce{NH3}$ could make, but $\ce{O2}$ runs out first.` },
          { text: "(C) 4.46 mol", correct: false, why: R`$4.01\times\tfrac{10}{9}$: coefficient sums ratio.` },
          { text: "(D) 5.01 mol", correct: false, why: R`$4.01\times\tfrac54$: $\ce{O2}:\ce{NO}$ ratio inverted.` },
        ],
      }),
      Q(sq(6), {
        prompt: R`What is the mass (in g) of $\ce{TiO2}$ formed when 0.476 g $\ce{TiCl4}$ are reacted with 0.0501 g $\ce{H2O}$? &nbsp; $\ce{TiCl4 + 2H2O -> TiO2 + 4HCl}$
${mm([["H2O", "18.02"], ["HCl", "36.46"], ["TiCl4", "189.7"], ["TiO2", "79.88"]])}`,
        options: [
          { text: "(A) 0.111 g", correct: true, why: R`$\ce{TiCl4}$: $\tfrac{0.476}{189.7} = 2.51\times10^{-3}$ mol → 0.200 g $\ce{TiO2}$. $\ce{H2O}$: $\tfrac{0.0501}{18.02} = 2.78\times10^{-3}$ mol $\times\tfrac12$ → $1.39\times10^{-3}$ mol → 0.111 g. Water limits.` },
          { text: "(B) 0.200 g", correct: false, why: R`Yield if $\ce{TiCl4}$ limited, but water runs out first.` },
          { text: "(C) 0.222 g", correct: false, why: R`Water route with 1:1 instead of 2 $\ce{H2O}$ : 1 $\ce{TiO2}$.` },
          { text: "(D) 1.13 g", correct: false, why: R`$\ce{TiCl4}$ route with both molar masses inverted.` },
        ],
      }),
      Q(sq(7, C), {
        prompt: R`An initial reaction mixture of $\ce{N2}$ and $\ce{H2}$ is shown. Which representation shows what would be present after the reaction is complete? &nbsp; $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$`,
        figure: { img: "img/sq07_start.svg", alt: "Initial mixture: 6 N2 molecules (two filled circles) and 8 H2 molecules (two open circles). Key: filled pair = N2, open pair = H2, filled center with three open = NH3." },
        options: [
          { img: "img/sq07_a.svg", alt: "(A) 4 NH3, 2 H2, 4 N2", correct: true, why: R`Start: 6 $\ce{N2}$, 8 $\ce{H2}$. Each unit of reaction needs 3 $\ce{H2}$, so $\ce{H2}$ limits: 6 $\ce{H2}$ + 2 $\ce{N2}$ → 4 $\ce{NH3}$. Left: 2 $\ce{H2}$ (too few for another unit) and 4 $\ce{N2}$. Check atoms: N $= 8 + 4 = 12$ ✓, H $= 12 + 4 = 16$ ✓.` },
          { img: "img/sq07_b.svg", alt: "(B) 2 NH3, 5 H2, 5 N2", correct: false, why: R`Atoms balance, but only 1 unit has reacted: 5 $\ce{H2}$ remain, enough to keep going. Not complete.` },
          { img: "img/sq07_c.svg", alt: "(C) 5 NH3, 1 NH, 3 N2", correct: false, why: R`Contains a lone "NH" fragment, which isn't a product of this reaction.` },
          { img: "img/sq07_d.svg", alt: "(D) 8 NH3 only", correct: false, why: R`8 $\ce{NH3}$ needs 24 H atoms; only 16 were present. Too much product, and no leftover $\ce{N2}$.` },
        ],
      }),

      // ===================================================== Practice questions (PQ-1 .. PQ-30)
      Q(pq(1, C), {
        prompt: R`The limiting reagent for a given reaction can be recognized because it is the reagent that`,
        options: [
          { text: "(A) has the smallest coefficient in the balanced equation for the reaction.", correct: false, why: R`Coefficients are ratios; what limits depends on the amounts present.` },
          { text: "(B) has the smallest mass in the reaction mixture.", correct: false, why: R`Grams don't compare reactants; moles scaled by coefficients do.` },
          { text: "(C) is present in the smallest molar quantity.", correct: false, why: R`Fewest moles still might not limit: compare mol ÷ coefficient (e.g. 1 mol $\ce{N2}$ vs 2 mol $\ce{H2}$: $\ce{H2}$ limits).` },
          { text: "(D) would be used up first.", correct: true, why: R`That's the definition: it runs out and stops the reaction.` },
        ],
      }),
      Q(pq(2), {
        prompt: R`What are the coefficients for each substance (respectively) in the chemical reaction when balanced? &nbsp; $\ce{\_\_C7H14O2 + \_\_O2 -> \_\_CO2 + \_\_H2O}$`,
        options: [
          { text: "(A) 2, 21, 14, 14", correct: false, why: R`O: right side has 42 O; left $4 + 42 = 46$. Unbalanced.` },
          { text: "(B) 2, 19, 14, 14", correct: true, why: R`1 $\ce{C7H14O2}$ → 7 $\ce{CO2}$ + 7 $\ce{H2O}$: 21 O on the right, 2 already in the fuel, so 19 O = 9.5 $\ce{O2}$. ×2: 2, 19, 14, 14.` },
          { text: "(C) 2, 19, 7, 7", correct: false, why: R`C: 14 left, 7 right.` },
          { text: "(D) 1, 10, 7, 7", correct: false, why: R`O: 22 left, 21 right.` },
        ],
      }),
      Q(pq(3), {
        prompt: R`What are the smallest whole number coefficients for each substance (respectively) in the chemical reaction when balanced? &nbsp; $\ce{\_\_NaBr + \_\_Cl2 -> \_\_NaCl + \_\_Br2}$`,
        options: [
          { text: "(A) 1, 1, 2, 2", correct: false, why: R`Na: 1 vs 2.` },
          { text: "(B) 1, 2, 2, 2", correct: false, why: R`Na 1 vs 2; Cl 4 vs 2.` },
          { text: "(C) 2, 1, 2, 1", correct: true, why: R`$\ce{Br2}$ needs 2 NaBr → 2 NaCl → 1 $\ce{Cl2}$.` },
          { text: "(D) 2, 4, 2, 4", correct: false, why: R`Cl: 8 vs 2; Br: 2 vs 8.` },
        ],
      }),
      Q(pq(4), {
        prompt: R`When this equation is balanced with the smallest set of whole numbers, what is the coefficient for $\ce{N2}$? &nbsp; $\ce{\_\_N2H4(g) + \_\_N2O4(g) -> \_\_N2(g) + \_\_H2O(g)}$`,
        options: [
          { text: "(A) 1", correct: false, why: R`N: 6 on the left in the balanced form.` },
          { text: "(B) 2", correct: false, why: R`Counts only the N from $\ce{N2H4}$.` },
          { text: "(C) 3", correct: true, why: R`O: 1 $\ce{N2O4}$ → 4 $\ce{H2O}$ → 8 H → 2 $\ce{N2H4}$. N: $4 + 2 = 6$ → 3 $\ce{N2}$. $\ce{2N2H4 + N2O4 -> 3N2 + 4H2O}$.` },
          { text: "(D) 4", correct: false, why: R`That's water's coefficient.` },
        ],
      }),
      Q(pq(5), {
        prompt: R`What is the coefficient for ZnO when the reaction is balanced with smallest whole number coefficients? &nbsp; $\ce{\_\_ZnS + \_\_O2 -> \_\_ZnO + \_\_SO2}$`,
        options: [
          { text: "(A) 1", correct: false, why: R`With 1 ZnS: O on the right = 3, needs 1.5 $\ce{O2}$: double it.` },
          { text: "(B) 2", correct: true, why: R`1 ZnS → 1 ZnO + 1 $\ce{SO2}$: 3 O = 1.5 $\ce{O2}$. ×2: $\ce{2ZnS + 3O2 -> 2ZnO + 2SO2}$.` },
          { text: "(C) 3", correct: false, why: R`That's $\ce{O2}$'s.` },
          { text: "(D) 4", correct: false, why: R`Not the smallest set.` },
        ],
      }),
      Q(pq(6), {
        prompt: R`What are the smallest whole number coefficients for each substance (respectively) in the chemical reaction when balanced? &nbsp; $\ce{\_\_CH4 + \_\_O2 -> \_\_CO2 + \_\_H2O}$`,
        options: [
          { text: "(A) 1, 2, 1, 2", correct: true, why: R`1 C → 1 $\ce{CO2}$; 4 H → 2 $\ce{H2O}$; O: $2 + 2 = 4$ → 2 $\ce{O2}$.` },
          { text: "(B) 1, 3, 1, 2", correct: false, why: R`O: 6 left, 4 right.` },
          { text: "(C) 2, 4, 2, 4", correct: false, why: R`Balanced but not smallest.` },
          { text: "(D) 4, 2, 2, 2", correct: false, why: R`C: 4 vs 2.` },
        ],
      }),
      Q(pq(7), {
        prompt: R`How many moles of iron are necessary to react completely with 1.75 mol of oxygen gas? &nbsp; $\ce{3O2(g) + 4Fe(s) -> 2Fe2O3(s)}$`,
        options: [
          { text: "(A) 1.31 mol", correct: false, why: R`$\times\tfrac34$: ratio inverted.` },
          { text: "(B) 1.75 mol", correct: false, why: R`Assumed 1:1.` },
          { text: "(C) 2.33 mol", correct: true, why: R`$1.75\ \ce{O2}\times\tfrac{4\ \ce{Fe}}{3\ \ce{O2}} = 2.33$ mol Fe.` },
          { text: "(D) 5.25 mol", correct: false, why: R`$1.75\times3$.` },
        ],
      }),
      Q(pq(8), {
        prompt: R`What mass of $\ce{NO2}$ is formed by the complete reaction of 2 mol $\ce{O3}$ with excess NO? &nbsp; $\ce{O3 + NO -> O2 + NO2}$
${mm([["O3", "48.0"], ["NO2", "46.0"]])}`,
        options: [
          { text: "(A) 23.0 g", correct: false, why: R`Half a mole of $\ce{NO2}$.` },
          { text: "(B) 46.0 g", correct: false, why: R`One mole; 2 mol $\ce{O3}$ make 2 mol $\ce{NO2}$.` },
          { text: "(C) 92.0 g", correct: true, why: R`1:1 → 2 mol $\ce{NO2}$ $\times 46.0 = 92.0$ g.` },
          { text: "(D) 96.0 g", correct: false, why: R`Mass of the 2 mol $\ce{O3}$, not of the product.` },
        ],
      }),
      Q(pq(9), {
        prompt: R`How many moles of $\ce{Ba3N2}$ are necessary to react completely with 1.5 mol of water? &nbsp; $\ce{Ba3N2 + 6H2O -> 3Ba(OH)2 + 2NH3}$`,
        options: [
          { text: "(A) 0.25 mol", correct: true, why: R`$1.5\ \ce{H2O}\times\tfrac{1\ \ce{Ba3N2}}{6\ \ce{H2O}} = 0.25$ mol.` },
          { text: "(B) 1 mol", correct: false, why: R`No ratio supports this.` },
          { text: "(C) 6 mol", correct: false, why: R`That's the coefficient, not an amount.` },
          { text: "(D) 9 mol", correct: false, why: R`$1.5\times6$: multiplied instead of divided.` },
        ],
      }),
      Q(pq(10), {
        prompt: R`How many moles of water are necessary to react completely with 8.0 mol $\ce{PCl5}$? &nbsp; $\ce{PCl5 + 4H2O -> H3PO4 + 5HCl}$`,
        options: [
          { text: "(A) 2.0 mol", correct: false, why: R`$8.0/4$: inverted.` },
          { text: "(B) 8.0 mol", correct: false, why: R`1:1.` },
          { text: "(C) 16 mol", correct: false, why: R`×2.` },
          { text: "(D) 32 mol", correct: true, why: R`$8.0\times\tfrac41 = 32$ mol $\ce{H2O}$.` },
        ],
      }),
      Q(pq(11), {
        prompt: R`What mass of $\ce{SbF3}$ (179 $\mathrm{g\,mol^{-1}}$) is needed to produce 1.00 g of Freon-12, $\ce{CCl2F2}$ (molar mass = 121 $\mathrm{g\,mol^{-1}}$)? &nbsp; $\ce{3CCl4 + 2SbF3 -> 3CCl2F2 + 2SbCl3}$`,
        options: [
          { text: "(A) 0.667 g", correct: false, why: R`$1.00\times\tfrac23$: mole ratio applied to grams.` },
          { text: "(B) 0.986 g", correct: true, why: R`$\tfrac{1.00}{121} = 8.26\times10^{-3}$ mol $\ce{CCl2F2}$; $\times\tfrac23 = 5.51\times10^{-3}$ mol $\ce{SbF3}$; $\times179 = 0.986$ g.` },
          { text: "(C) 1.48 g", correct: false, why: R`1:1 ratio.` },
          { text: "(D) 2.22 g", correct: false, why: R`Ratio inverted ($\times\tfrac32$).` },
        ],
      }),
      Q(pq(12), {
        prompt: R`What is the theoretical yield of aluminum chloride that could be obtained from 6.00 mol of barium chloride and excess aluminum sulfate? &nbsp; $\ce{Al2(SO4)3 + 3BaCl2 -> 3BaSO4 + 2AlCl3}$
${mm([["AlCl3", "133.3"], ["BaCl2", "208.23"], ["Al2(SO4)3", "342.15"]])}`,
        options: [
          { text: "(A) 1250 g", correct: false, why: R`$6.00\times208.23$: mass of the $\ce{BaCl2}$.` },
          { text: "(B) 801 g", correct: false, why: R`≈ $6.00\times133.3$: 1:1 ratio.` },
          { text: "(C) 534 g", correct: true, why: R`$6.00\ \ce{BaCl2}\times\tfrac23 = 4.00$ mol $\ce{AlCl3}$; $\times133.3 = 533$ g (the guide prints 534; closest).` },
          { text: "(D) 134 g", correct: false, why: R`One mole of $\ce{AlCl3}$.` },
        ],
      }),
      Q(pq(13), {
        prompt: R`A self-contained breathing apparatus uses potassium superoxide, $\ce{KO2}$, to convert the carbon dioxide and water in exhaled air into oxygen. &nbsp; $\ce{4KO2(s) + 4CO2(g) + 4H2O(g) -> 4KHCO3(s) + 3O2(g)}$ &nbsp; How many molecules of oxygen gas will be produced from 0.0468 g of carbon dioxide exhaled in a typical breath in excess $\ce{KO2}$ and water? ($\ce{CO2}$ = 44.01 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: R`(A) $4.8\times10^{20}$ molecules`, correct: true, why: R`$\tfrac{0.0468}{44.01} = 1.06\times10^{-3}$ mol $\ce{CO2}$; $\times\tfrac34\times N_A = 4.8\times10^{20}$. (The equation as printed has 4 $\ce{H2O}$; H balances only with 2 $\ce{H2O}$. Only the $\ce{CO2}:\ce{O2}$ = 4:3 ratio matters here.)` },
          { text: R`(B) $6.4\times10^{20}$ molecules`, correct: false, why: R`1:1 ratio.` },
          { text: R`(C) $8.5\times10^{20}$ molecules`, correct: false, why: R`Ratio inverted ($\times\tfrac43$).` },
          { text: R`(D) $1.9\times10^{21}$ molecules`, correct: false, why: R`3× the 1:1 value: coefficient used as a multiplier.` },
        ],
      }),
      Q(pq(14), {
        prompt: R`If 365.5 g $\ce{H2O(l)}$ is combined with excess $\ce{KO2}$, what mass of $\ce{O2(g)}$ is expected to be produced? &nbsp; $\ce{2KO2(s) + 2H2O(l) -> 2KOH(s) + O2(g) + H2O2(l)}$
${mm([["H2O", "18.02"], ["O2", "32.00"]])}`,
        options: [
          { text: "(A) 11.42 g", correct: false, why: R`$365.5/32.00$: mass divided by $\ce{O2}$'s molar mass, no stoichiometry.` },
          { text: "(B) 162.4 g", correct: false, why: R`Half the right answer: an extra factor of ½.` },
          { text: "(C) 324.7 g", correct: true, why: R`$\tfrac{365.5}{18.02} = 20.28$ mol $\ce{H2O}$; $\times\tfrac12 = 10.14$ mol $\ce{O2}$; $\times32.00 = 324.5$ g ≈ 324.7 g.` },
          { text: "(D) 659.4 g", correct: false, why: R`≈ twice the right answer: 1:1 ratio.` },
        ],
      }),
      Q(pq(15), {
        prompt: R`How many water molecules are produced if 0.34 mol of propane, $\ce{C3H8}$, combusts in excess oxygen? &nbsp; $\ce{C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(g)}$`,
        options: [
          { text: R`(A) $5.1\times10^{22}$`, correct: false, why: R`$0.34/4\times N_A$: ratio inverted.` },
          { text: R`(B) $2.1\times10^{23}$`, correct: false, why: R`$0.34\times N_A$: 1:1.` },
          { text: R`(C) $8.2\times10^{23}$`, correct: true, why: R`$0.34\times4 = 1.36$ mol $\ce{H2O}$; $\times N_A = 8.2\times10^{23}$ molecules.` },
          { text: R`(D) $2.4\times10^{24}$`, correct: false, why: R`3× too many: counted atoms, not molecules.` },
        ],
      }),
      Q(pq(16), {
        prompt: R`What is the maximum mass (in g) of $\ce{NO2}$ formed when 7.5 g of $\ce{N2O5}$ are consumed? &nbsp; $\ce{2N2O5(g) -> 4NO2(g) + O2(g)}$
${mm([["N2O5", "108.0"], ["NO2", "46.0"]])}`,
        options: [
          { text: "(A) 1.6 g", correct: false, why: R`Ratio inverted ($\times\tfrac12$).` },
          { text: "(B) 3.2 g", correct: false, why: R`1:1 ratio.` },
          { text: "(C) 6.4 g", correct: true, why: R`$\tfrac{7.5}{108.0} = 0.0694$ mol; $\times\tfrac42 = 0.139$ mol $\ce{NO2}$; $\times46.0 = 6.4$ g.` },
          { text: "(D) 15 g", correct: false, why: R`$7.5\times2$: ratio applied to grams.` },
        ],
      }),
      Q(pq(17), {
        prompt: R`What mass of Sn is formed by the complete reaction of 1.75 mol $\ce{H2}$ with excess $\ce{SnO2}$? &nbsp; $\ce{SnO2 + 2H2 -> Sn + 2H2O}$ &nbsp; (Sn = 118.7 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: "(A) 104 g", correct: true, why: R`$1.75\ \ce{H2}\times\tfrac12 = 0.875$ mol Sn; $\times118.7 = 104$ g.` },
          { text: "(B) 527 g", correct: false, why: R`Far more Sn than 1.75 mol $\ce{H2}$ can make.` },
          { text: "(C) 151 g", correct: false, why: R`≈ the molar mass of $\ce{SnO2}$.` },
          { text: "(D) 301 g", correct: false, why: R`Not from the 2:1 ratio.` },
        ],
      }),
      Q(pq(18), {
        prompt: R`What mass of FeS is necessary to form 1.08 g $\ce{Fe2O3}$ with excess $\ce{O2}$? &nbsp; $\ce{4FeS + 7O2 -> 2Fe2O3 + 4SO2}$
${mm([["FeS", "87.92"], ["Fe2O3", "159.7"]])}`,
        options: [
          { text: "(A) 0.0136 g", correct: false, why: R`That's moles of FeS, not grams.` },
          { text: "(B) 0.298 g", correct: false, why: R`Ratio inverted ($\times\tfrac24$).` },
          { text: "(C) 1.19 g", correct: true, why: R`$\tfrac{1.08}{159.7} = 6.76\times10^{-3}$ mol; $\times\tfrac42 = 0.0135$ mol FeS; $\times87.92 = 1.19$ g.` },
          { text: "(D) 2.16 g", correct: false, why: R`$1.08\times2$: ratio applied to grams.` },
        ],
      }),
      Q(pq(19), {
        prompt: R`A 2.32 g sample of $\ce{Na2SO4.nH2O}$ yields 1.42 g $\ce{Na2SO4}$ upon heating. &nbsp; $\ce{Na2SO4.nH2O(s) -> Na2SO4(s) + nH2O(g)}$ &nbsp; What is the value of n? ($\ce{Na2SO4}$ = 142 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: "(A) 2", correct: false, why: R`Too little water.` },
          { text: "(B) 3", correct: false, why: R`Too little water.` },
          { text: "(C) 5", correct: true, why: R`Water lost $= 2.32 - 1.42 = 0.90$ g → $\tfrac{0.90}{18.02} = 0.0500$ mol. Salt: $\tfrac{1.42}{142} = 0.0100$ mol. $n = 0.0500/0.0100 = 5$.` },
          { text: "(D) 10", correct: false, why: R`Twice the water present.` },
        ],
      }),
      Q(pq(20), {
        prompt: R`A mixture of 9 mol $\ce{F2}$ and 4 mol S are allowed to react. &nbsp; $\ce{3F2 + S -> SF6}$ &nbsp; How many moles of $\ce{F2}$ remain after 3 mol of S have reacted?`,
        options: [
          { text: "(A) 3", correct: false, why: R`3 mol S consume all 9 mol $\ce{F2}$.` },
          { text: "(B) 2", correct: false, why: R`No ratio supports this.` },
          { text: "(C) 1", correct: false, why: R`That's the S left over, not $\ce{F2}$.` },
          { text: "(D) 0", correct: true, why: R`3 mol S × 3 = 9 mol $\ce{F2}$ consumed: all of it. ($\ce{F2}$ limits; 1 mol S remains.)` },
        ],
      }),
      Q(pq(21), {
        prompt: R`What is the maximum amount of ammonia that can be produced when 0.35 mol $\ce{N2}$ reacts with 0.90 mol $\ce{H2}$? &nbsp; $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$`,
        options: [
          { text: R`(A) 0.18 mol $\ce{NH3}$`, correct: false, why: R`Too low: neither reactant limits that hard.` },
          { text: R`(B) 0.60 mol $\ce{NH3}$`, correct: true, why: R`From $\ce{N2}$: $0.35\times2 = 0.70$. From $\ce{H2}$: $0.90\times\tfrac23 = 0.60$. $\ce{H2}$ limits: 0.60 mol.` },
          { text: R`(C) 0.70 mol $\ce{NH3}$`, correct: false, why: R`$\ce{N2}$'s potential, but $\ce{H2}$ runs out first.` },
          { text: R`(D) 1.4 mol $\ce{NH3}$`, correct: false, why: R`More than either reactant allows.` },
        ],
      }),
      Q(pq(22, C), {
        prompt: R`Equimolar amounts of nitrogen, hydrogen, and argon are placed in a reaction chamber. The amount of which substance(s) will determine the amount of ammonia produced in the reaction below if the reaction goes to completion? &nbsp; $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$`,
        options: [
          { text: "(A) argon", correct: false, why: R`Inert: not in the reaction.` },
          { text: "(B) hydrogen", correct: true, why: R`Equal moles, but $\ce{H2}$ is consumed 3× faster than $\ce{N2}$, so it runs out first: limiting.` },
          { text: "(C) nitrogen", correct: false, why: R`$\ce{N2}$ is left over: needs only ⅓ as much as $\ce{H2}$.` },
          { text: "(D) nitrogen and hydrogen", correct: false, why: R`Only one reactant limits; both would run out together only at 1:3.` },
        ],
      }),
      Q(pq(23, C), {
        prompt: R`How many total molecules will be present when the reaction of 5,000 molecules of $\ce{CS2}$ with 15,000 molecules of $\ce{O2}$ goes to completion? &nbsp; $\ce{CS2(l) + 3O2(g) -> CO2(g) + 2SO2(g)}$`,
        options: [
          { text: "(A) 5,000", correct: false, why: R`Only the $\ce{CO2}$.` },
          { text: "(B) 10,000", correct: false, why: R`Only the $\ce{SO2}$.` },
          { text: "(C) 15,000", correct: true, why: R`Exactly 1:3 → both consumed. Products: 5,000 $\ce{CO2}$ + 10,000 $\ce{SO2}$ = 15,000.` },
          { text: "(D) 20,000", correct: false, why: R`Reactants counted, not products after completion.` },
        ],
      }),
      Q(pq(24), {
        prompt: R`What amount of the excess reagent remains when 0.30 mol $\ce{NH3}$ reacts with 0.40 mol $\ce{O2}$ to produce NO and $\ce{H2O}$? &nbsp; $\ce{4NH3 + 5O2 -> 4NO + 6H2O}$`,
        options: [
          { text: R`(A) 0.10 mol $\ce{NH3}$`, correct: false, why: R`$\ce{NH3}$ is the limiting one.` },
          { text: R`(B) 0.10 mol $\ce{O2}$`, correct: false, why: R`$0.40 - 0.30$: assumed 1:1.` },
          { text: R`(C) 0.025 mol $\ce{NH3}$`, correct: false, why: R`Right number, wrong reagent.` },
          { text: R`(D) 0.025 mol $\ce{O2}$`, correct: true, why: R`0.30 mol $\ce{NH3}$ needs $0.30\times\tfrac54 = 0.375$ mol $\ce{O2}$. Have 0.40 → $\ce{NH3}$ limits; $0.40 - 0.375 = 0.025$ mol $\ce{O2}$ left.` },
        ],
      }),
      Q(pq(25), {
        prompt: R`What amount of $\ce{Al2O3}$ is produced from the reaction of 3.0 mol Al with 2.0 mol $\ce{Fe2O3}$? &nbsp; $\ce{2Al + Fe2O3 -> Al2O3 + 2Fe}$`,
        options: [
          { text: "(A) 1.5 mol", correct: true, why: R`From Al: $3.0\times\tfrac12 = 1.5$. From $\ce{Fe2O3}$: $2.0\times1 = 2.0$. Al limits: 1.5 mol.` },
          { text: "(B) 2.0 mol", correct: false, why: R`$\ce{Fe2O3}$'s potential; Al runs out first.` },
          { text: "(C) 3.0 mol", correct: false, why: R`1:1 from Al.` },
          { text: "(D) 6.0 mol", correct: false, why: R`More than either reactant allows.` },
        ],
      }),
      Q(pq(26), {
        prompt: R`What amount of the excess reagent remains when 0.500 mol Li reacts with 0.350 mol $\ce{N2}$? &nbsp; $\ce{6Li(s) + N2(g) -> 2Li3N(s)}$`,
        options: [
          { text: R`(A) 0.0833 mol $\ce{N2}$`, correct: false, why: R`That's the $\ce{N2}$ consumed, not what remains.` },
          { text: R`(B) 0.267 mol $\ce{N2}$`, correct: true, why: R`0.500 mol Li needs $\tfrac{0.500}{6} = 0.0833$ mol $\ce{N2}$ (have 0.350 → Li limits). Left: $0.350 - 0.0833 = 0.267$ mol $\ce{N2}$.` },
          { text: R`(C) 0.150 mol Li`, correct: false, why: R`Li is limiting: none left.` },
          { text: R`(D) 0.417 mol Li`, correct: false, why: R`Li is limiting: none left.` },
        ],
      }),
      Q(pq(27), {
        prompt: R`The combustion of $\ce{C3H8O}$ with $\ce{O2}$ is represented by this equation. &nbsp; $\ce{2C3H8O + 9O2 -> 6CO2 + 8H2O}$ &nbsp; When 3.00 g $\ce{C3H8O}$ and 7.38 g $\ce{O2}$ are combined, what is the excess reagent and how many moles of that reagent remain?
${mm([["C3H8O", "60.1"], ["O2", "32.0"]])}`,
        options: [
          { text: R`(A) 0.006 mol $\ce{O2}$`, correct: true, why: R`$\tfrac{3.00}{60.1} = 0.0499$ mol fuel needs $\times\tfrac92 = 0.2246$ mol $\ce{O2}$. Have $\tfrac{7.38}{32.0} = 0.2306$ → fuel limits; $0.2306 - 0.2246 = 0.006$ mol $\ce{O2}$ left.` },
          { text: R`(B) 0.24 mol $\ce{O2}$`, correct: false, why: R`≈ total $\ce{O2}$ present, nothing subtracted.` },
          { text: R`(C) 0.024 mol $\ce{C3H8O}$`, correct: false, why: R`$\ce{C3H8O}$ is the limiting reagent.` },
          { text: R`(D) 0.18 mol $\ce{C3H8O}$`, correct: false, why: R`More fuel than was present (0.050 mol).` },
        ],
      }),
      Q(pq(28), {
        prompt: R`Consider this reaction for the production of lead. &nbsp; $\ce{2PbO(s) + PbS(s) -> 3Pb(s) + SO2(g)}$ &nbsp; What is the theoretical yield of lead that can be obtained by the reaction of 57.33 g PbO and 33.80 g of PbS?
${mm([["Pb", "207.2"], ["PbO", "223.2"], ["PbS", "239.3"]])}`,
        options: [
          { text: "(A) 43.48 g", correct: false, why: R`Too low for either route.` },
          { text: "(B) 72.75 g", correct: false, why: R`Not the smaller of the two yields.` },
          { text: "(C) 79.83 g", correct: true, why: R`PbO: $\tfrac{57.33}{223.2} = 0.2569$ mol $\times\tfrac32 = 0.3853$ mol Pb → 79.83 g. PbS: $\tfrac{33.80}{239.3} = 0.1412$ mol $\times3 = 0.4237$ mol → 87.80 g. PbO limits.` },
          { text: "(D) 87.80 g", correct: false, why: R`Yield if PbS limited; PbO runs out first.` },
        ],
      }),
      Q(pq(29), {
        prompt: R`What amount of excess reagent remains when 4.0 g zinc react with 2.0 g phosphorus? &nbsp; $\ce{3Zn + 2P -> Zn3P2}$
${mm([["P", "30.97"], ["Zn", "65.39"], ["Zn3P2", "258.1"]])}`,
        options: [
          { text: "(A) 0.70 g P", correct: true, why: R`Zn: $\tfrac{4.0}{65.39} = 0.0612$ mol needs $\times\tfrac23 = 0.0408$ mol P = 1.26 g. Have 2.0 g P → Zn limits; P left $= 2.0 - 1.26 = 0.74$ g. (The guide's 0.70 comes from rounding 1.26 to 1.3 g first; still the only match.)` },
          { text: "(B) 1.3 g P", correct: false, why: R`That's the P consumed, not remaining.` },
          { text: "(C) 0.22 g Zn", correct: false, why: R`Zn is limiting: none left.` },
          { text: "(D) 4.2 g Zn", correct: false, why: R`More Zn than was present.` },
        ],
      }),
      Q(pq(30, C), {
        prompt: R`An initial reaction mixture of $\ce{O2}$ and $\ce{F2}$ is shown. Which representation shows what would be present after the reaction is complete? &nbsp; $\ce{O2 + 2F2 -> 2OF2}$ &nbsp; (open circle = oxygen, filled circle = fluorine)`,
        figure: { img: "img/pq30_start.svg", alt: "Initial mixture: 4 O2 molecules (two open circles) and 4 F2 molecules (two filled circles). Key: OF2 = open center with two filled." },
        options: [
          { img: "img/pq30_a.svg", alt: "(A) 2 clusters, each O–O with two F on each O (O2F4)", correct: false, why: R`Wrong product ($\ce{O2F4}$, not $\ce{OF2}$), and only 4 of the 8 O atoms are accounted for.` },
          { img: "img/pq30_b.svg", alt: "(B) 4 OF2 and 2 O2", correct: true, why: R`Start: 4 $\ce{O2}$, 4 $\ce{F2}$. Need 2 $\ce{F2}$ per $\ce{O2}$, so $\ce{F2}$ limits: 4 $\ce{F2}$ + 2 $\ce{O2}$ → 4 $\ce{OF2}$, with 2 $\ce{O2}$ left. Atoms: O $4 + 4 = 8$ ✓, F 8 ✓.` },
          { img: "img/pq30_c.svg", alt: "(C) 2 O2F4 clusters and 2 O2", correct: false, why: R`Atoms conserved, but the product drawn is $\ce{O2F4}$, not $\ce{OF2}$.` },
          { img: "img/pq30_d.svg", alt: "(D) 4 OF2 only", correct: false, why: R`Right product, but the 2 leftover $\ce{O2}$ are missing: only 4 of 8 O atoms.` },
        ],
      }),
    ],
  };
})();

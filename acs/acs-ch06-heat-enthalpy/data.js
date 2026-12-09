/* ACS Exams General Chemistry Study Guide — Chapter 6: Heat and Enthalpy (guide pp. 69–80).
 * PERSONAL STUDY COPY of purchased material: question stems and options transcribed from photos of
 * the guide (pp. 69–80). Explanations are written fresh for this site — the guide's own
 * "Thinking it Through" text is not reproduced.
 *
 * Keys from the guide's answer page (p. 80); every one re-derived (39/39 agree).
 *
 * Guide quirk: PQ-9 equation printed with O unbalanced (2Fe + 3CO -> Fe2O3 + 3CO2); kept as printed.
 *
 * Numbering: n 1–9 = Study Questions SQ-1..SQ-9 (map labels S1..S9), n 10–39 = Practice
 * Questions PQ-1..PQ-30 (map labels 1..30). Field reference: quizzes/quiz02-ch08-chemical-bonding/data.js.
 */
(function () {
  const R = String.raw;
  const sq = (k, extra) => ({ n: k, mapLabel: "S" + k, title: "SQ-" + k, points: 1, type: "single", src: "Study question" + (extra || "") });
  const pq = (k, extra) => ({ n: 9 + k, mapLabel: String(k), title: "PQ-" + k, points: 1, type: "single", src: "Practice question" + (extra || "") });
  const C = " · conceptual";
  const Q = (base, rest) => Object.assign(base, rest);
  const PT = ["pt"];
  const KJ = R`\ \mathrm{kJ\,mol^{-1}}`;
  const tbl = (head, rows) => `<table class="data"><tr><th>${head[0]}</th><th>${head[1]}</th></tr>${rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`;
  const hf = rows => tbl([R`Species`, R`$\Delta H^\circ_\mathrm{f}$ / $\mathrm{kJ\,mol^{-1}}$`], rows.map(([f, v]) => [`$\\ce{${f}}$`, v]));
  const eqs = rows => `<table class="data"><tr><th>Reaction</th><th>$\\Delta H^\\circ$ / $\\mathrm{kJ\\,mol^{-1}}$</th></tr>${rows.map(([r, v]) => `<tr><td>$\\ce{${r}}$</td><td>${v}</td></tr>`).join("")}</table>`;

  window.QUIZ = {
    id: "chem181-acs-ch06-heat-enthalpy",
    course: "CHEM 181 · ACS study guide",
    title: "ACS Ch. 6 — Heat and Enthalpy (SQ 1–9, PQ 1–30)",
    scoring: "39 single-answer questions, 1 point each, all or nothing. SQ = the guide's worked study questions; PQ = its practice set.",
    toolsNote: R`First law: $\Delta E = q + w$ ($q > 0$ heat absorbed by the system, $w > 0$ work done <em>on</em> it). Heat: $q = mc\Delta T$, $\Delta T = T_\text{final} - T_\text{initial}$; insulated mixing: $q_\text{hot} + q_\text{cold} = 0$. Bomb calorimeter: $q_\text{rxn} = -C_\text{cal}\Delta T$. Hess's law: reverse a reaction → flip the sign of $\Delta H$; multiply it → multiply $\Delta H$. $\Delta H^\circ_\text{rxn} = \sum n\,\Delta H^\circ_\text{f}(\text{products}) - \sum n\,\Delta H^\circ_\text{f}(\text{reactants})$; elements in standard states have $\Delta H^\circ_\text{f} = 0$. A formation reaction makes <em>1 mol</em> of product from elements in their standard states.`,
    refs: {
      pt: { label: "Periodic table (CHEM 181 exam reference page)", img: "img/ref_periodic_table.png", alt: "Periodic table with atomic numbers and atomic weights" },
    },
    questions: [
      // ===================================================== Study questions (SQ-1 .. SQ-9)
      Q(sq(1), {
        prompt: R`What is the energy change for a system that releases 100. kJ of heat to its surroundings and has 25 kJ of work done on it?`,
        options: [
          { text: "(A) 125 kJ", correct: false, why: R`$+100 + 25$: sign of $q$ flipped (heat released is negative).` },
          { text: "(B) 75 kJ", correct: false, why: R`$+100 - 25$: both signs flipped.` },
          { text: "(C) −75 kJ", correct: true, why: R`Heat released: $q = -100$ kJ. Work done <em>on</em> the system: $w = +25$ kJ. $\Delta E = -100 + 25 = -75$ kJ.` },
          { text: "(D) −125 kJ", correct: false, why: R`$-100 - 25$: sign of $w$ flipped (work on the system is positive).` },
        ],
      }),
      Q(sq(2, C), {
        prompt: R`One-gram samples of carbon and copper, originally at room temperature, reach equilibrium after being placed in 200 mL of boiling water. Which statement is correct?
${tbl(["Substance", R`Specific heat / $\mathrm{J\,g^{-1}\,K^{-1}}$`], [["carbon", "0.709"], ["copper", "0.385"]])}`,
        options: [
          { text: "(A) Copper would absorb the same amount of energy as carbon and attain the same final temperature as carbon.", correct: false, why: R`Same mass and same $\Delta T$, but different $c$: they can't absorb equal heat.` },
          { text: "(B) Copper would absorb the same amount of energy as carbon and attain a higher final temperature than carbon.", correct: false, why: R`Both end at the water's temperature (equilibrium), so their final temperatures are equal.` },
          { text: "(C) Copper would absorb less energy than carbon and attain the same final temperature as carbon.", correct: true, why: R`Both reach the water's temperature, so same $\Delta T$ and same $m$. $q = mc\Delta T$: lower $c$ (copper) means less heat absorbed.` },
          { text: "(D) Copper would absorb more energy than carbon and attain the same final temperature as carbon.", correct: false, why: R`Backwards: the higher-$c$ substance (carbon) absorbs more.` },
        ],
      }),
      Q(sq(3), {
        prompt: R`A 10.0 g sample of silver is heated to 100.0 °C and then added to 20.0 g of water at 23.0 °C in an insulated calorimeter. At thermal equilibrium, the temperature if the system was measured as 25.0 °C. What is the specific heat of silver? (water: 4.184 $\mathrm{J\,g^{-1}\,{}^\circ C^{-1}}$)`,
        options: [
          { text: R`(A) 0.053 $\mathrm{J\,g^{-1}\,{}^\circ C^{-1}}$`, correct: false, why: R`Left water's specific heat (4.184) out of the heat balance.` },
          { text: R`(B) 0.22 $\mathrm{J\,g^{-1}\,{}^\circ C^{-1}}$`, correct: true, why: R`$q_\text{Ag} = -q_\text{water}$: $c(10.0)(25.0 - 100.0) = -(4.184)(20.0)(25.0 - 23.0)$ → $c = \dfrac{167.4}{750} = 0.22$.` },
          { text: R`(C) 4.5 $\mathrm{J\,g^{-1}\,{}^\circ C^{-1}}$`, correct: false, why: R`The algebra inverted ($1/0.22$).` },
          { text: R`(D) 8.4 $\mathrm{J\,g^{-1}\,{}^\circ C^{-1}}$`, correct: false, why: R`Temperature changes mixed up.` },
        ],
      }),
      Q(sq(4), {
        prompt: R`What mass of $\ce{Cl2(g)}$ is needed to release 45.2 kJ of energy as heat during the reaction of carbon and chlorine gas? &nbsp; $\ce{C(s) + 2Cl2(g) -> CCl4(l)}$ &nbsp; $\Delta H^\circ_\text{rxn} = -135.4${KJ}$`,
        options: [
          { text: "(A) 0.67 g", correct: false, why: R`That's mol $\ce{Cl2}$, not grams.` },
          { text: "(B) 11.8 g", correct: false, why: R`Used the atomic mass of Cl (35.45) and dropped the 2:1.` },
          { text: "(C) 23.7 g", correct: false, why: R`Forgot the 2 mol $\ce{Cl2}$ per mol reaction.` },
          { text: "(D) 47.3 g", correct: true, why: R`$\tfrac{45.2}{135.4} = 0.334$ mol of reaction $\times2 = 0.668$ mol $\ce{Cl2}$ $\times70.90 = 47.3$ g.` },
        ],
      }),
      Q(sq(5), {
        prompt: R`What mass of benzene, $\ce{C6H6(l)}$, must be burned in a bomb calorimeter to raise its temperature by 15 °C?
${tbl(["Thermodynamic Data", ""], [[R`$\Delta H^\circ_\text{combustion}$ ($\ce{C6H6(l)}$)`, R`$-41.9\ \mathrm{kJ\,g^{-1}}$`], ["calorimeter constant", R`$1.259\ \mathrm{kJ\,{}^\circ C^{-1}}$`]])}`,
        options: [
          { text: "(A) 0.45 g", correct: true, why: R`$q_\text{cal} = 1.259\times15 = 18.9$ kJ, supplied by combustion: $m = \tfrac{18.9}{41.9} = 0.45$ g.` },
          { text: "(B) 2.2 g", correct: false, why: R`Inverted: $41.9/18.9$.` },
          { text: "(C) 19 g", correct: false, why: R`That's the energy (kJ), not a mass.` },
          { text: "(D) 500 g", correct: false, why: R`$41.9\times15/1.259$: calorimeter constant and $\Delta H$ swapped.` },
        ],
      }),
      Q(sq(6, C), {
        prompt: R`What is $\Delta H^\circ_\text{f}$ for HF(g)? &nbsp; $\ce{2HF(g) -> H2(g) + F2(g)}$ &nbsp; $\Delta H^\circ_\text{rxn}$`,
        options: [
          { text: R`(A) $\Delta H^\circ_\text{f} = -\Delta H^\circ_\text{rxn}$`, correct: false, why: R`Reversed, but this would make 2 mol HF.` },
          { text: R`(B) $\Delta H^\circ_\text{f} = \tfrac12(-\Delta H^\circ_\text{rxn})$`, correct: true, why: R`Formation: $\ce{1/2H2 + 1/2F2 -> HF}$. That's the given reaction reversed (sign flips) and halved (1 mol HF).` },
          { text: R`(C) $\Delta H^\circ_\text{f} = \tfrac12(\Delta H^\circ_\text{rxn})$`, correct: false, why: R`Halved but not reversed: the given reaction decomposes HF.` },
          { text: R`(D) $\Delta H^\circ_\text{f} = \Delta H^\circ_\text{rxn}$`, correct: false, why: R`Neither reversed nor scaled.` },
        ],
      }),
      Q(sq(7, C), {
        prompt: R`Given: Equation 1: $\ce{SO2(g) -> S(s) + O2(g)}$ &nbsp; $\Delta H^\circ_1$; Equation 2: $\ce{2SO2(g) + O2(g) -> 2SO3(g)}$ &nbsp; $\Delta H^\circ_2$. Use this information to calculate the enthalpy of formation of $\ce{SO3(g)}$.`,
        options: [
          { text: R`(A) $\Delta H^\circ = \Delta H^\circ_1 + \tfrac12\Delta H^\circ_2$`, correct: false, why: R`Eq. 1 must be reversed (S must be a reactant).` },
          { text: R`(B) $\Delta H^\circ = -\Delta H^\circ_1 + \tfrac12\Delta H^\circ_2$`, correct: true, why: R`Target $\ce{S + 3/2O2 -> SO3}$. Reverse eq. 1: $\ce{S + O2 -> SO2}$ ($-\Delta H_1$). Half eq. 2: $\ce{SO2 + 1/2O2 -> SO3}$ ($\tfrac12\Delta H_2$). Add; $\ce{SO2}$ cancels.` },
          { text: R`(C) $\Delta H^\circ = \Delta H^\circ_1 + \Delta H^\circ_2$`, correct: false, why: R`No reversal and no halving.` },
          { text: R`(D) $\Delta H^\circ = -\Delta H^\circ_1 - \tfrac12\Delta H^\circ_2$`, correct: false, why: R`Eq. 2 is used forward: its sign shouldn't flip.` },
        ],
      }),
      Q(sq(8), {
        prompt: R`Given this thermochemical data, what is $\Delta H_\text{rxn}$ for $\ce{CO(g) + 1/2O2(g) -> CO2(g)}$?
${eqs([["C(s) + O2(g) -> CO2(g)", "−394"], ["2C(s) + O2(g) -> 2CO(g)", "−221"]])}`,
        options: [
          { text: R`(A) $-615${KJ}$`, correct: false, why: R`$-394 - 221$: eq. 2 neither reversed nor halved.` },
          { text: R`(B) $-284${KJ}$`, correct: true, why: R`Eq. 1 as is ($-394$) + eq. 2 reversed and halved ($\ce{CO -> C + 1/2O2}$, $+110.5$) $= -283.5 \approx -284$.` },
          { text: R`(C) $-173${KJ}$`, correct: false, why: R`$-394 + 221$: reversed but not halved.` },
          { text: R`(D) $173${KJ}$`, correct: false, why: R`Halving skipped and signs mishandled.` },
        ],
      }),
      Q(sq(9), {
        prompt: R`Use the enthalpies of formation, $\Delta H^\circ_\text{f}$, in the table to determine $\Delta H$ for this reaction. &nbsp; $\ce{2C2H2(g) + 5O2(g) -> 4CO2(g) + 2H2O(g)}$
${hf([["C2H2(g)", "227"], ["H2O(g)", "−242"], ["CO2(g)", "−393"]])}`,
        options: [
          { text: R`(A) $-2510${KJ}$`, correct: true, why: R`$[4(-393) + 2(-242)] - [2(227) + 5(0)] = -2056 - 454 = -2510$.` },
          { text: R`(B) $-2283${KJ}$`, correct: false, why: R`Added the $\ce{C2H2}$ term instead of subtracting it.` },
          { text: R`(C) $-862${KJ}$`, correct: false, why: R`Coefficients ignored.` },
          { text: R`(D) $2510${KJ}$`, correct: false, why: R`Reactants − products.` },
        ],
      }),

      // ===================================================== Practice questions (PQ-1 .. PQ-30)
      Q(pq(1), {
        prompt: R`If a system's internal energy increases by 250 kJ after the addition of 375 kJ of energy as heat, what was the value of the work in the process?`,
        options: [
          { text: "(A) −625 kJ", correct: false, why: R`$-(250 + 375)$.` },
          { text: "(B) −125 kJ", correct: true, why: R`$w = \Delta E - q = 250 - 375 = -125$ kJ (the system did work).` },
          { text: "(C) 125 kJ", correct: false, why: R`Sign flipped.` },
          { text: "(D) 625 kJ", correct: false, why: R`Added instead of subtracting.` },
        ],
      }),
      Q(pq(2), {
        prompt: R`If 345 kJ of energy is transferred to a system as heat while the system does 42 kJ of work, what will be the change in internal energy of the system after the processes are complete?`,
        options: [
          { text: "(A) −303 kJ", correct: false, why: R`Overall sign flipped.` },
          { text: "(B) −387 kJ", correct: false, why: R`Both signs flipped.` },
          { text: "(C) 303 kJ", correct: true, why: R`$q = +345$, $w = -42$ (work done <em>by</em> the system): $\Delta E = 303$ kJ.` },
          { text: "(D) 387 kJ", correct: false, why: R`Work counted as positive.` },
        ],
      }),
      Q(pq(3, C), {
        prompt: R`Two metal samples, of the same mass and initially at 25.0 °C, are heated so that each metal receives the same amount of thermal energy. Which metal will have the highest final temperature?
${tbl(["Metal", R`Specific heat / $\mathrm{J\,g^{-1}\,K^{-1}}$`], [["X", "0.350"], ["Z", "0.895"]])}`,
        options: [
          { text: "(A) X", correct: true, why: R`$\Delta T = q/(mc)$: same $q$ and $m$, so the smaller $c$ (X) heats up more.` },
          { text: "(B) Z", correct: false, why: R`Higher $c$ → smaller $\Delta T$.` },
          { text: "(C) Both will have the same final temperature.", correct: false, why: R`Only if $c$ were equal.` },
          { text: "(D) It cannot be determined.", correct: false, why: R`$q$, $m$ and $c$ are all known (or equal): it can.` },
        ],
      }),
      Q(pq(4, C), {
        prompt: R`When a cold block of aluminum at 0 °C is placed in room temperature water at 21 °C in an insulated cup, the water and the aluminum end up at a final temperature of 19 °C. Assuming there was no heat loss to the surroundings, which statement best describes the energy exchanged in this process?`,
        options: [
          { text: "(A) The block of aluminum lost the energy that the water gained.", correct: false, why: R`Backwards: the cold block warms up.` },
          { text: "(B) The block of aluminum gained the energy that the water lost.", correct: true, why: R`Heat flows hot → cold; insulated, so $q_\text{Al} = -q_\text{water}$.` },
          { text: "(C) The block of aluminum gained less energy compared to the energy lost by the water.", correct: false, why: R`No losses: the amounts are equal.` },
          { text: "(D) The block of aluminum gained more energy compared to the energy lost by the water.", correct: false, why: R`Energy can't appear from nowhere.` },
        ],
      }),
      Q(pq(5), {
        prompt: R`A piece of iron is heated to 95.0 °C and then placed in an insulated vessel containing 250. g of water at 25.0 °C. When the system comes to equilibrium the temperature of the system is 35.0 °C. What is the mass (in g) of the iron? Assume no heat is lost to the surroundings. (iron 0.450, water 4.184 $\mathrm{J\,g^{-1}\,K^{-1}}$)`,
        options: [
          { text: "(A) 4.48 g", correct: false, why: R`Heat balance set up incorrectly.` },
          { text: "(B) 41.7 g", correct: false, why: R`Wrong $\Delta T$ for one of the two.` },
          { text: "(C) 387 g", correct: true, why: R`Water gains $250(4.184)(10.0) = 10{,}460$ J. Iron: $m(0.450)(60.0) = 10{,}460$ → $m = 387$ g.` },
          { text: "(D) 612 g", correct: false, why: R`Wrong $\Delta T$ for the iron.` },
        ],
      }),
      Q(pq(6), {
        prompt: R`When a 45.0 g sample of an alloy at 100.0 °C is dropped into 100.0 g of water at 25.0 °C, the final temperature is 37.0 °C. What is the specific heat of the alloy? (water: 4.184 $\mathrm{J\,g^{-1}\,K^{-1}}$)`,
        options: [
          { text: R`(A) 0.423 $\mathrm{J\,g^{-1}\,{}^\circ C^{-1}}$`, correct: false, why: R`Water's specific heat omitted ($1.77/4.184$).` },
          { text: R`(B) 1.77 $\mathrm{J\,g^{-1}\,{}^\circ C^{-1}}$`, correct: true, why: R`Water gains $100.0(4.184)(12.0) = 5021$ J. Alloy: $c = \tfrac{5021}{45.0\times63.0} = 1.77$.` },
          { text: R`(C) 9.88 $\mathrm{J\,g^{-1}\,{}^\circ C^{-1}}$`, correct: false, why: R`Temperature changes mixed up.` },
          { text: R`(D) 48.8 $\mathrm{J\,g^{-1}\,{}^\circ C^{-1}}$`, correct: false, why: R`Algebra inverted.` },
        ],
      }),
      Q(pq(7), {
        prompt: R`When 68.00 J of energy are added to a sample of gallium that is initially at 25.0 °C, the temperature rises to 38.0 °C. What is the volume of the sample? (Ga: specific heat 0.372 $\mathrm{J\,g^{-1}\,{}^\circ C^{-1}}$, density 5.904 $\mathrm{g\,cm^{-3}}$)`,
        options: [
          { text: R`(A) 2.38 $\mathrm{cm^3}$`, correct: true, why: R`$m = \tfrac{68.00}{0.372\times13.0} = 14.1$ g; $V = \tfrac{14.1}{5.904} = 2.38\ \mathrm{cm^3}$.` },
          { text: R`(B) 4.28 $\mathrm{cm^3}$`, correct: false, why: R`Wrong $\Delta T$ or density handling.` },
          { text: R`(C) 14.1 $\mathrm{cm^3}$`, correct: false, why: R`That's the mass in grams.` },
          { text: R`(D) 31.0 $\mathrm{cm^3}$`, correct: false, why: R`Multiplied by the density instead of dividing.` },
        ],
      }),
      Q(pq(8, C), {
        prompt: R`A student mixes 100 mL of 0.50 M NaOH with 100 mL of 0.50 M HCl in a Styrofoam® cup and observes a temperature increase of $\Delta T_1$. When she repeats the experiment using 200 mL of each solution, she observes a temperature change of $\Delta T_2$. If no heat is lost to the surroundings or absorbed by the Styrofoam® cup, what is the relationship between $\Delta T_1$ and $\Delta T_2$?`,
        options: [
          { text: R`(A) $\Delta T_2 = 4\Delta T_1$`, correct: false, why: R`Neither quantity quadruples.` },
          { text: R`(B) $\Delta T_2 = 2\Delta T_1$`, correct: false, why: R`Heat doubles, but so does the mass to warm.` },
          { text: R`(C) $\Delta T_2 = 0.5\Delta T_1$`, correct: false, why: R`Would need the same heat in twice the mass.` },
          { text: R`(D) $\Delta T_2 = \Delta T_1$`, correct: true, why: R`Twice the moles react (2× heat) but there's 2× solution to warm: $\Delta T = q/(mc)$ is unchanged.` },
        ],
      }),
      Q(pq(9), {
        prompt: R`Iron can be converted to $\ce{Fe2O3}$ according to the reaction below. How much heat (in kJ) is required to convert 10.5 g of iron to $\ce{Fe2O3}$? &nbsp; $\ce{2Fe(s) + 3CO(g) -> Fe2O3(s) + 3CO2(g)}$ &nbsp; $\Delta H = 26.8${KJ}$`,
        options: [
          { text: "(A) 1.76 kJ", correct: false, why: R`Wrong mole ratio.` },
          { text: "(B) 2.52 kJ", correct: true, why: R`$\tfrac{10.5}{55.85} = 0.188$ mol Fe; 26.8 kJ per 2 mol Fe → $0.188\times\tfrac{26.8}{2} = 2.52$ kJ. (The equation is printed with O unbalanced, 3 vs 9; only the 2 Fe : 26.8 kJ ratio matters.)` },
          { text: "(C) 5.04 kJ", correct: false, why: R`Forgot ΔH is per 2 mol Fe.` },
          { text: "(D) 13.4 kJ", correct: false, why: R`$26.8/2$: the amount of iron never used.` },
        ],
      }),
      Q(pq(10), {
        prompt: R`A 0.152-mol sample of $\ce{CH2O2}$ reacted completely according to the reaction shown, and 38.7 kJ of heat was released. What is $\Delta H^\circ$ for this reaction? &nbsp; $\ce{2CH2O2 + O2 -> 2CO2 + 2H2O}$`,
        options: [
          { text: R`(A) $509${KJ}$`, correct: false, why: R`Heat released means negative ΔH.` },
          { text: R`(B) $254${KJ}$`, correct: false, why: R`Per mol $\ce{CH2O2}$, and wrong sign.` },
          { text: R`(C) $-254${KJ}$`, correct: false, why: R`Per mol $\ce{CH2O2}$; the equation burns 2 mol.` },
          { text: R`(D) $-509${KJ}$`, correct: true, why: R`$\tfrac{-38.7}{0.152} = -254.6$ kJ per mol $\ce{CH2O2}$; ×2 for the equation as written = $-509$.` },
        ],
      }),
      Q(pq(11), {
        prompt: R`A 1.00 g sample of $\ce{NH4NO3}$ is decomposed in a bomb calorimeter. The temperature increases by 6.12 °C. What is the molar heat of decomposition of $\ce{NH4NO3}$? ($\ce{NH4NO3}$: 80.0 $\mathrm{g\,mol^{-1}}$; calorimeter constant 1.23 $\mathrm{kJ\,{}^\circ C^{-1}}$)`,
        options: [
          { text: R`(A) $-602${KJ}$`, correct: true, why: R`$q_\text{cal} = 1.23\times6.12 = 7.53$ kJ absorbed, so the reaction released 7.53 kJ per 1.00 g = $\tfrac{1}{80.0}$ mol → $-602$ kJ/mol.` },
          { text: R`(B) $-398${KJ}$`, correct: false, why: R`Molar mass misused.` },
          { text: R`(C) $7.53${KJ}$`, correct: false, why: R`Heat per gram, with the wrong sign and no mol conversion.` },
          { text: R`(D) $164${KJ}$`, correct: false, why: R`Not $q$ per mole.` },
        ],
      }),
      Q(pq(12), {
        prompt: R`A 1.00 g sample of glucose, $\ce{C6H12O6}$, is burned in a bomb calorimeter, the temperature of the calorimeter rises by 9.40 °C. What is the heat capacity of the calorimeter? (glucose: 180.2 $\mathrm{g\,mol^{-1}}$; $\Delta H_\text{combustion} = -2.83\times10^3${KJ}$)`,
        options: [
          { text: R`(A) $-301\ \mathrm{kJ\,{}^\circ C^{-1}}$`, correct: false, why: R`Forgot to convert to moles, and a heat capacity can't be negative.` },
          { text: R`(B) $-1.67\ \mathrm{kJ\,{}^\circ C^{-1}}$`, correct: false, why: R`Right size, impossible sign.` },
          { text: R`(C) $1.67\ \mathrm{kJ\,{}^\circ C^{-1}}$`, correct: true, why: R`$\tfrac{1.00}{180.2} = 5.55\times10^{-3}$ mol $\times2830 = 15.7$ kJ released; $C = \tfrac{15.7}{9.40} = 1.67$.` },
          { text: R`(D) $301\ \mathrm{kJ\,{}^\circ C^{-1}}$`, correct: false, why: R`$2830/9.40$: used ΔH per mole as if 1 mol burned.` },
        ],
      }),
      Q(pq(13, C), {
        prompt: R`The molar enthalpy of formation for $\ce{H2O(l)}$ is $-285.8${KJ}$. Which expression describes the enthalpy change for the reaction: &nbsp; $\ce{2H2O(l) -> 2H2(g) + O2(g)}$ &nbsp; $\Delta H^\circ = ?$`,
        options: [
          { text: R`(A) $-\tfrac12(\Delta H^\circ_\text{f})$`, correct: false, why: R`Scaling goes the wrong way: 2 mol, not ½.` },
          { text: R`(B) $-(\Delta H^\circ_\text{f})$`, correct: false, why: R`Reversed, but for only 1 mol of water.` },
          { text: R`(C) $-2(\Delta H^\circ_\text{f})$`, correct: true, why: R`Reverse of formation (flip sign) for 2 mol water (×2): $-2(-285.8) = +571.6$ kJ.` },
          { text: R`(D) $1/(\Delta H^\circ_\text{f})$`, correct: false, why: R`Reversing doesn't invert the number.` },
        ],
      }),
      Q(pq(14, C), {
        prompt: R`The standard enthalpy change for the formation of silver chloride from its elements is ____ than the enthalpy change for the formation of silver bromide.
${hf([["AgCl(s)", "−127.1"], ["AgBr(s)", "−100.4"]])}`,
        options: [
          { text: "(A) more exothermic", correct: true, why: R`Both negative; −127.1 releases more heat than −100.4.` },
          { text: "(B) less exothermic", correct: false, why: R`More negative means <em>more</em> exothermic.` },
          { text: "(C) more endothermic", correct: false, why: R`Neither is endothermic.` },
          { text: "(D) less endothermic", correct: false, why: R`Neither is endothermic.` },
        ],
      }),
      Q(pq(15), {
        prompt: R`Which reaction represents $\Delta H^\circ_\text{f}$ for $\ce{Al2O3(s)}$?`,
        options: [
          { text: R`(A) $\ce{4Al(s) + 3O2(g) -> 2Al2O3(s)}$`, correct: false, why: R`Makes 2 mol: formation is per 1 mol product.` },
          { text: R`(B) $\ce{2Al(s) + 3/2O2(g) -> Al2O3(s)}$`, correct: true, why: R`1 mol product from elements in their standard states (Al(s), $\ce{O2(g)}$); fractional coefficients are fine.` },
          { text: R`(C) $\ce{2Al(s) + 3O(g) -> Al2O3(s)}$`, correct: false, why: R`O(g) atoms aren't oxygen's standard state.` },
          { text: R`(D) $\ce{Al2(s) + O3(g) -> Al2O3(s)}$`, correct: false, why: R`Neither $\ce{Al2}$ nor ozone is a standard state.` },
        ],
      }),
      Q(pq(16), {
        prompt: R`The standard enthalpy of formation, $\Delta H^\circ_\text{f}$, for $\ce{NO2(g)}$ is the enthalpy change for which reaction?`,
        options: [
          { text: R`(A) $\ce{N(g) + 2O(g) -> NO2(g)}$`, correct: false, why: R`Gaseous atoms, not standard states.` },
          { text: R`(B) $\ce{1/2N2(g) + O2(g) -> NO2(g)}$`, correct: true, why: R`Elements in standard states ($\ce{N2}$, $\ce{O2}$ gases), 1 mol $\ce{NO2}$.` },
          { text: R`(C) $\ce{1/2N2O4(g) -> NO2(g)}$`, correct: false, why: R`Starts from a compound.` },
          { text: R`(D) $\ce{NO(g) + 1/2O2(g) -> NO2(g)}$`, correct: false, why: R`NO isn't an element.` },
        ],
      }),
      Q(pq(17), {
        prompt: R`What is the standard enthalpy change for the reaction? &nbsp; $\ce{2NH3(g) -> N2H4(l) + H2(g)}$
${eqs([["N2H4(l) + O2(g) -> N2(g) + 2H2O(g)", "ΔH°₁ = −543"], ["2H2(g) + O2(g) -> 2H2O(g)", "ΔH°₂ = −484"], ["N2(g) + 3H2(g) -> 2NH3(g)", "ΔH°₃ = −92"]])}`,
        options: [
          { text: R`(A) $-935${KJ}$`, correct: false, why: R`Signs on all three handled backwards.` },
          { text: R`(B) $33${KJ}$`, correct: false, why: R`One step mishandled.` },
          { text: R`(C) $151${KJ}$`, correct: true, why: R`$-\Delta H_3$ ($\ce{2NH3 -> N2 + 3H2}$, +92) $- \Delta H_1$ ($\ce{N2 + 2H2O -> N2H4 + O2}$, +543) $+ \Delta H_2$ (−484). Net: $\ce{2NH3 -> N2H4 + H2}$, $\Delta H = 151$.` },
          { text: R`(D) $935${KJ}$`, correct: false, why: R`$543 + 484 - 92$: eq. 2 reversed when it should be used forward.` },
        ],
      }),
      Q(pq(18), {
        prompt: R`Given these values of $\Delta H^\circ$ in the table, what is the value of $\Delta H^\circ$ for the reaction? &nbsp; $\ce{CS2(l) + 6H2O2(l) -> CO2(g) + 6H2O(l) + 2SO2(g)}$
${eqs([["CS2(l) + 3O2(g) -> CO2(g) + 2SO2(g)", "ΔH°₁ = −1077"], ["H2(g) + O2(g) -> H2O2(l)", "ΔH°₂ = −188"], ["H2(g) + 1/2O2(g) -> H2O(l)", "ΔH°₃ = −286"]])}`,
        options: [
          { text: R`(A) $-1175${KJ}$`, correct: false, why: R`Coefficients of 6 not applied.` },
          { text: R`(B) $-1151${KJ}$`, correct: false, why: R`Coefficients of 6 not applied.` },
          { text: R`(C) $-1665${KJ}$`, correct: true, why: R`$\Delta H_1 + 6(-\Delta H_2) + 6\Delta H_3 = -1077 + 1128 - 1716 = -1665$. The $\ce{H2}$ and $\ce{O2}$ cancel.` },
          { text: R`(D) $-3921${KJ}$`, correct: false, why: R`Eq. 2 not reversed.` },
        ],
      }),
      Q(pq(19), {
        prompt: R`What is the value of $\Delta H^\circ$ for this reaction? &nbsp; $\ce{3H2(g) + O3(g) -> 3H2O(l)}$
${eqs([["H2(g) + 1/2O2(g) -> H2O(l)", "ΔH°₁ = −286"], ["3O2(g) -> 2O3(g)", "ΔH°₂ = 271"]])}`,
        options: [
          { text: R`(A) $-15${KJ}$`, correct: false, why: R`Eq. 1 not tripled.` },
          { text: R`(B) $-558${KJ}$`, correct: false, why: R`Ozone step not halved.` },
          { text: R`(C) $-722${KJ}$`, correct: false, why: R`Ozone step not reversed ($-858 + 135.5$).` },
          { text: R`(D) $-994${KJ}$`, correct: true, why: R`$3\Delta H_1 = -858$ ($\ce{3H2 + 3/2O2 -> 3H2O}$) and $-\tfrac12\Delta H_2 = -135.5$ ($\ce{O3 -> 3/2O2}$). Sum: $-993.5 \approx -994$.` },
        ],
      }),
      Q(pq(20), {
        prompt: R`What is the enthalpy change for the reaction: &nbsp; $\ce{2N2(g) + 5O2(g) -> 2N2O5(g)}$
${eqs([["N2O5(g) + H2O(l) -> 2HNO3(l)", "ΔH°₁ = −76.6"], ["2H2(g) + O2(g) -> 2H2O(l)", "ΔH°₂ = −572"], ["N2(g) + 3O2(g) + H2(g) -> 2HNO3(l)", "ΔH°₃ = −348"]])}`,
        options: [
          { text: R`(A) $-977${KJ}$`, correct: false, why: R`Eq. 2 not reversed.` },
          { text: R`(B) $-543${KJ}$`, correct: false, why: R`Scaling/sign slip.` },
          { text: R`(C) $29${KJ}$`, correct: true, why: R`$2\Delta H_3 - 2\Delta H_1 - \Delta H_2 = -696 + 153.2 + 572 = +29$. $\ce{HNO3}$, $\ce{H2O}$, $\ce{H2}$ and one $\ce{O2}$ cancel.` },
          { text: R`(D) $277${KJ}$`, correct: false, why: R`Eq. 3 not doubled.` },
        ],
      }),
      Q(pq(21), {
        prompt: R`One way to produce $\ce{H2}$ for fuel cells is to react methane with steam. How much energy (in kJ) is needed to produce one mole of hydrogen gas using this reaction &nbsp; $\ce{CH4(g) + 2H2O(g) -> CO2(g) + 4H2(g)}$?
${eqs([["CH4(g) + H2O(g) -> CO(g) + 3H2(g)", "ΔH°₁ = 206"], ["CO(g) + H2O(g) -> CO2(g) + H2(g)", "ΔH°₂ = −41.2"]])}`,
        options: [
          { text: "(A) −165 kJ", correct: false, why: R`Wrong sign (endothermic) and per 4 mol $\ce{H2}$.` },
          { text: "(B) −41.2 kJ", correct: false, why: R`Right size, wrong sign.` },
          { text: "(C) 41.2 kJ", correct: true, why: R`Eq. 1 + eq. 2 = target: $206 - 41.2 = 164.8$ kJ for 4 mol $\ce{H2}$ → 41.2 kJ per mol. (Same number as $\Delta H_2$ by coincidence.)` },
          { text: "(D) 165 kJ", correct: false, why: R`That's per 4 mol $\ce{H2}$.` },
        ],
      }),
      Q(pq(22), {
        prompt: R`What is $\Delta H^\circ$ for the reaction &nbsp; $\ce{2CH4(g) + 3O2(g) -> 2CO(g) + 4H2O(l)}$?
${eqs([["CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)", "ΔH°₁ = −890.3"], ["2CO(g) + O2(g) -> 2CO2(g)", "ΔH°₂ = −566.0"]])}`,
        options: [
          { text: R`(A) $-2346.6${KJ}$`, correct: false, why: R`Eq. 2 added forward instead of reversed.` },
          { text: R`(B) $-1456.3${KJ}$`, correct: false, why: R`Eq. 1 not doubled, eq. 2 not reversed.` },
          { text: R`(C) $-1214.6${KJ}$`, correct: true, why: R`$2\Delta H_1 - \Delta H_2 = -1780.6 + 566.0 = -1214.6$.` },
          { text: R`(D) $-324.3${KJ}$`, correct: false, why: R`Eq. 1 not doubled.` },
        ],
      }),
      Q(pq(23), {
        prompt: R`The combustion of ammonia is represented by this equation. &nbsp; $\ce{4NH3(g) + 5O2(g) -> 4NO(g) + 6H2O(g)}$ &nbsp; $\Delta H^\circ_\text{rxn} = -904.8${KJ}$. What is the standard enthalpy of formation of $\ce{NH3(g)}$?
${hf([["NO(g)", "90.3"], ["H2O(g)", "−241.8"]])}`,
        options: [
          { text: R`(A) $-449${KJ}$`, correct: false, why: R`Set up incorrectly.` },
          { text: R`(B) $-46.1${KJ}$`, correct: true, why: R`$-904.8 = [4(90.3) + 6(-241.8)] - 4x = -1089.6 - 4x$ → $x = -46.2 \approx -46.1$.` },
          { text: R`(C) $-184${KJ}$`, correct: false, why: R`That's $4x$: not divided by 4.` },
          { text: R`(D) $227${KJ}$`, correct: false, why: R`Sign error in rearranging.` },
        ],
      }),
      Q(pq(24), {
        prompt: R`Use the standard enthalpies of formation in the table to calculate $\Delta H^\circ_\text{rxn}$ for this reaction. &nbsp; $\ce{2CrO4^2-(aq) + 2H+(aq) -> Cr2O7^2-(aq) + H2O(l)}$
${hf([["CrO4^2-(aq)", "−881.2"], ["Cr2O7^2-(aq)", "−1490.3"], ["H+(aq)", "0"], ["H2O(l)", "−285.8"]])}`,
        options: [
          { text: R`(A) $272.1${KJ}$`, correct: false, why: R`Coefficient of 2 on chromate dropped (and sign flipped).` },
          { text: R`(B) $13.7${KJ}$`, correct: false, why: R`Reactants − products.` },
          { text: R`(C) $-13.7${KJ}$`, correct: true, why: R`$[-1490.3 - 285.8] - [2(-881.2)] = -1776.1 + 1762.4 = -13.7$.` },
          { text: R`(D) $-272.1${KJ}$`, correct: false, why: R`Coefficient of 2 on chromate dropped.` },
        ],
      }),
      Q(pq(25), {
        prompt: R`Calculate the enthalpy of combustion of ethylene, $\ce{C2H4}$, at 25 °C and one atmosphere of pressure. &nbsp; $\ce{C2H4(g) + 3O2(g) -> 2CO2(g) + 2H2O(l)}$
${hf([["C2H4(g)", "52.3"], ["CO2(g)", "−393.5"], ["H2O(l)", "−285.8"]])}`,
        options: [
          { text: R`(A) $-1411${KJ}$`, correct: true, why: R`$[2(-393.5) + 2(-285.8)] - [52.3] = -1358.6 - 52.3 = -1410.9$.` },
          { text: R`(B) $-1254${KJ}$`, correct: false, why: R`$\ce{C2H4}$ term added instead of subtracted.` },
          { text: R`(C) $-732${KJ}$`, correct: false, why: R`Coefficients ignored.` },
          { text: R`(D) $-627${KJ}$`, correct: false, why: R`$-393.5 - 285.8 + 52.3$: no coefficients and the ethylene sign flipped.` },
        ],
      }),
      Q(pq(26), {
        prompt: R`Use the given heats of formation to calculate the enthalpy change for this reaction. &nbsp; $\ce{B2O3(g) + 3COCl2(g) -> 2BCl3(g) + 3CO2(g)}$
${hf([["B2O3(g)", "−1272.8"], ["COCl2(g)", "−218.8"], ["CO2(g)", "−393.5"], ["BCl3(g)", "−403.8"]])}`,
        options: [
          { text: R`(A) $649.3${KJ}$`, correct: false, why: R`Coefficients not applied.` },
          { text: R`(B) $354.9${KJ}$`, correct: false, why: R`Coefficients not applied.` },
          { text: R`(C) $-58.9${KJ}$`, correct: true, why: R`$[2(-403.8) + 3(-393.5)] - [-1272.8 + 3(-218.8)] = -1988.1 + 1929.2 = -58.9$.` },
          { text: R`(D) $-3917.3${KJ}$`, correct: false, why: R`Added reactants and products together.` },
        ],
      }),
      Q(pq(27), {
        prompt: R`Using the given thermochemical data, what is the $\Delta H^\circ$ for this reaction? &nbsp; $\ce{2CH3OH(l) + O2(g) -> HC2H3O2(l) + 2H2O(l)}$
${hf([["CH3OH(l)", "−238"], ["HC2H3O2(l)", "−487"], ["H2O(l)", "−286"]])}`,
        options: [
          { text: R`(A) $583${KJ}$`, correct: false, why: R`Reactants − products.` },
          { text: R`(B) $535${KJ}$`, correct: false, why: R`No coefficients, wrong sign.` },
          { text: R`(C) $-583${KJ}$`, correct: true, why: R`$[-487 + 2(-286)] - [2(-238)] = -1059 + 476 = -583$.` },
          { text: R`(D) $-535${KJ}$`, correct: false, why: R`Coefficients of 2 ignored ($-487 - 286 + 238$).` },
        ],
      }),
      Q(pq(28), {
        prompt: R`What is the $\Delta H^\circ$ for this reaction? &nbsp; $\ce{Hg(l) + 2Ag+(aq) -> Hg^2+(aq) + 2Ag(s)}$
${hf([["Ag+(aq)", "105.6"], ["Hg^2+(aq)", "171.1"]])}`,
        options: [
          { text: R`(A) $65.5${KJ}$`, correct: false, why: R`$171.1 - 105.6$: coefficient of 2 on $\ce{Ag+}$ ignored.` },
          { text: R`(B) $40.1${KJ}$`, correct: false, why: R`Reactants − products.` },
          { text: R`(C) $-40.1${KJ}$`, correct: true, why: R`$[171.1 + 0] - [0 + 2(105.6)] = -40.1$ (Hg(l) and Ag(s) are elements: 0).` },
          { text: R`(D) $-65.5${KJ}$`, correct: false, why: R`No coefficient, sign flipped.` },
        ],
      }),
      Q(pq(29), {
        prompt: R`What is the enthalpy of formation of hydrazine, $\ce{N2H4(l)}$? &nbsp; $\ce{3N2H4(l) -> 4NH3(g) + N2(g)}$ &nbsp; $\Delta H^\circ_\text{rxn} = -336${KJ}$ &nbsp; ($\ce{NH3(g)}$: $-46.3${KJ}$)`,
        options: [
          { text: R`(A) $-521${KJ}$`, correct: false, why: R`Sign error in rearranging.` },
          { text: R`(B) $-112${KJ}$`, correct: false, why: R`$-336/3$: ignored the $\ce{NH3}$ product.` },
          { text: R`(C) $50.3${KJ}$`, correct: true, why: R`$-336 = 4(-46.3) + 0 - 3x$ → $3x = -185.2 + 336 = 150.8$ → $x = 50.3$.` },
          { text: R`(D) $290${KJ}$`, correct: false, why: R`Not divided by 3 / sign slip.` },
        ],
      }),
      Q(pq(30), {
        prompt: R`What is the standard enthalpy change for this reaction? &nbsp; $\ce{Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)}$
${hf([["HCl(aq)", "−167.2"], ["MgCl2(aq)", "−641.6"]])}`,
        options: [
          { text: R`(A) $-307.2${KJ}$`, correct: true, why: R`$[-641.6 + 0] - [0 + 2(-167.2)] = -641.6 + 334.4 = -307.2$.` },
          { text: R`(B) $307.2${KJ}$`, correct: false, why: R`Reactants − products.` },
          { text: R`(C) $-474.4${KJ}$`, correct: false, why: R`Coefficient of 2 on HCl ignored.` },
          { text: R`(D) $474.4${KJ}$`, correct: false, why: R`No coefficient and wrong sign.` },
        ],
      }),
    ],
  };
})();

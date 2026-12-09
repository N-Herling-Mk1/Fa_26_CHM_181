/* ACS Exams General Chemistry Study Guide — Chapter 8: States of Matter (guide pp. 97–109).
 * PERSONAL STUDY COPY of purchased material: question stems and options transcribed from photos of
 * the guide; keys from the guide's answer page (p. 109), every one re-derived. Explanations are
 * written fresh for this site — the guide's own "Thinking it Through" text is not reproduced.
 *
 * Figures (img/*.png, except the periodic table) are cropped from the photos of the guide,
 * grayscaled and contrast-cleaned. SQ-6 and PQ-16 share the guide's speed-distribution figure.
 *
 * Guide quirk (key unaffected): PQ-6 table prints NO as 39 g/mol (actual 30.01).
 *
 * Numbering: n 1–11 = Study Questions SQ-1..SQ-11 (map labels S1..S11), n 12–41 = Practice
 * Questions PQ-1..PQ-30 (map labels 1..30). Field reference: quizzes/quiz02-ch08-chemical-bonding/data.js.
 */
(function () {
  const R = String.raw;
  const sq = (k, extra) => ({ n: k, mapLabel: "S" + k, title: "SQ-" + k, points: 1, type: "single", src: "Study question" + (extra || "") });
  const pq = (k, extra) => ({ n: 11 + k, mapLabel: String(k), title: "PQ-" + k, points: 1, type: "single", src: "Practice question" + (extra || "") });
  const C = " · conceptual";
  const Q = (base, rest) => Object.assign(base, rest);
  const PT = ["pt"];
  const fig = (name, alt) => ({ img: "img/" + name + ".png", alt });
  const mm = rows => `<table class="data"><tr><th>Molar mass</th><th>$\\mathrm{g\\,mol^{-1}}$</th></tr>${rows.map(([f, m]) => `<tr><td>$\\ce{${f}}$</td><td>${m}</td></tr>`).join("")}</table>`;
  const GL = R`\ \mathrm{g\,L^{-1}}`;

  window.QUIZ = {
    id: "chem181-acs-ch08-states-of-matter",
    course: "CHEM 181 · ACS study guide",
    title: "ACS Ch. 8 — States of Matter (SQ 1–11, PQ 1–30)",
    scoring: "41 single-answer questions, 1 point each, all or nothing. SQ = the guide's worked study questions; PQ = its practice set.",
    toolsNote: R`$PV = nRT$, $R = 0.08206\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}}$, $T(\mathrm{K}) = T(^\circ\mathrm{C}) + 273.15$. Combined: $\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}$. Density $d = \dfrac{PM}{RT}$; molar mass $M = \dfrac{mRT}{PV}$. Dalton: $P_i = x_iP_\text{tot}$. $u_\text{rms} = \sqrt{3RT/M}$; rate $\propto 1/\sqrt{M}$; average KE depends only on $T$. IMFs: dispersion (all, grows with size/polarizability) < dipole–dipole < hydrogen bonding (H on N, O, F) < ionic; stronger IMFs → higher bp, higher $\Delta H_\text{vap}$, lower vapor pressure. Unit cells: simple cubic 1, bcc 2, fcc 4 atoms. The periodic table opens from the drawer under the questions that need it.`,
    refs: {
      pt: { label: "Periodic table (CHEM 181 exam reference page)", img: "img/ref_periodic_table.png", alt: "Periodic table with atomic numbers and atomic weights" },
    },
    questions: [
      // ===================================================== Study questions (SQ-1 .. SQ-11)
      Q(sq(1), {
        prompt: R`A gas behaves most ideally at`,
        options: [
          { text: "(A) high pressures and low temperatures.", correct: false, why: R`The worst case: molecules crowded together and moving slowly enough to attract.` },
          { text: "(B) high pressures and high temperatures.", correct: false, why: R`High pressure makes molecular volume matter.` },
          { text: "(C) low pressures and low temperatures.", correct: false, why: R`Low $T$ lets attractions matter.` },
          { text: "(D) low pressures and high temperatures.", correct: true, why: R`Ideal assumes no molecular volume (needs low pressure, far apart) and no attractions (needs high $T$, fast molecules).` },
        ],
      }),
      Q(sq(2), {
        refs: PT,
        prompt: R`What is the density of Xe gas at 70 °C and 2.50 atm?`,
        options: [
          { text: R`(A) $1.87${GL}$`, correct: false, why: R`$M/(RTP)$: divided by $P$ instead of multiplying.` },
          { text: R`(B) $4.69${GL}$`, correct: false, why: R`$MP/T$ with $T$ in °C and no $R$.` },
          { text: R`(C) $11.7${GL}$`, correct: true, why: R`$d = \dfrac{PM}{RT} = \dfrac{(2.50)(131.29)}{(0.08206)(343)} = 11.7\ \mathrm{g\,L^{-1}}$.` },
          { text: R`(D) $57.1${GL}$`, correct: false, why: R`Used 70 instead of 343 K.` },
        ],
      }),
      Q(sq(3), {
        prompt: R`A 10.0 L sample of an ideal gas at 25.0 °C is heated at constant pressure until the volume has doubled. What is the final temperature of the gas?`,
        options: [
          { text: "(A) 50.0 °C", correct: false, why: R`Doubled the Celsius value: gas laws need kelvin.` },
          { text: "(B) 149 °C", correct: false, why: R`Halved 298 K (ratio inverted) and didn't convert back.` },
          { text: "(C) 323 °C", correct: true, why: R`Charles: $T_2 = T_1\tfrac{V_2}{V_1} = 298 \times 2 = 596$ K $= 323$ °C.` },
          { text: "(D) 596 °C", correct: false, why: R`That's 596 K, not °C.` },
        ],
      }),
      Q(sq(4), {
        prompt: R`What volume of $\ce{CO2(g)}$, measured at 0.993 atm and 28 °C, must react in order to completely consume 59.0 g of $\ce{Al2O3(s)}$? &nbsp; $\ce{Al2O3(s) + 3CO2(g) -> Al2(CO3)3(s)}$
${mm([["Al2O3", "101.96"]])}`,
        options: [
          { text: "(A) 1.34 L", correct: false, why: R`No 3:1 ratio and $T$ = 28 instead of 301 K.` },
          { text: "(B) 4.03 L", correct: false, why: R`Used 28 instead of 301 K.` },
          { text: "(C) 14.4 L", correct: false, why: R`Forgot the 3 mol $\ce{CO2}$ per mol $\ce{Al2O3}$.` },
          { text: "(D) 43.3 L", correct: true, why: R`$\tfrac{59.0}{101.96} = 0.579$ mol $\times3 = 1.74$ mol $\ce{CO2}$; $V = \tfrac{(1.74)(0.08206)(301)}{0.993} = 43.3$ L.` },
        ],
      }),
      Q(sq(5, C), {
        prompt: R`If the diagram shown is representative of the particles in a sample of ideal gases, which statement is true? (filled = A, open = B, ringed = C)`,
        figure: fig("sq05_box", "Box of gas particles: 4 filled circles (A), 5 open circles (B), 3 ringed circles (C)."),
        options: [
          { text: "(A) A has the largest partial pressure.", correct: false, why: R`4 A particles, fewer than B's 5.` },
          { text: "(B) B has the largest partial pressure.", correct: true, why: R`Same $V$ and $T$, so $P_i \propto n_i$. Count: A 4, B 5, C 3. B has the most.` },
          { text: "(C) C has the largest partial pressure.", correct: false, why: R`C has the fewest (3).` },
          { text: "(D) All partial pressures are equal.", correct: false, why: R`Only if the counts were equal.` },
        ],
      }),
      Q(sq(6, C), {
        prompt: R`The graph represents four different gases at the same temperature. Which are the correct labels for curves I–IV?
<table class="data"><tr><th></th><th>Curve I</th><th>Curve II</th><th>Curve III</th><th>Curve IV</th></tr>
<tr><td>(A)</td><td>$\ce{CO2}$</td><td>$\ce{F2}$</td><td>$\ce{Cl2}$</td><td>Kr</td></tr>
<tr><td>(B)</td><td>Kr</td><td>$\ce{CO2}$</td><td>$\ce{Cl2}$</td><td>$\ce{F2}$</td></tr>
<tr><td>(C)</td><td>Kr</td><td>$\ce{Cl2}$</td><td>$\ce{CO2}$</td><td>$\ce{F2}$</td></tr>
<tr><td>(D)</td><td>$\ce{F2}$</td><td>$\ce{CO2}$</td><td>$\ce{Cl2}$</td><td>Kr</td></tr></table>`,
        figure: fig("pq16_curves", "Maxwell–Boltzmann speed distributions: curve I is tallest and peaks at the lowest speed; II, III and IV peak at progressively higher speeds and are broader."),
        options: [
          { text: R`(A) $\ce{CO2}$, $\ce{F2}$, $\ce{Cl2}$, Kr`, correct: false, why: R`Ordered by atoms per formula, not molar mass.` },
          { text: R`(B) Kr, $\ce{CO2}$, $\ce{Cl2}$, $\ce{F2}$`, correct: false, why: R`$\ce{Cl2}$ (71) is heavier than $\ce{CO2}$ (44), so it belongs on the slower curve.` },
          { text: R`(C) Kr, $\ce{Cl2}$, $\ce{CO2}$, $\ce{F2}$`, correct: true, why: R`Same $T$: heavier → slower, narrower, taller peak. Molar masses Kr 84 > $\ce{Cl2}$ 71 > $\ce{CO2}$ 44 > $\ce{F2}$ 38 map to I → IV.` },
          { text: R`(D) $\ce{F2}$, $\ce{CO2}$, $\ce{Cl2}$, Kr`, correct: false, why: R`Reversed: the lightest gas is fastest (IV).` },
        ],
      }),
      Q(sq(7, C), {
        prompt: R`Which correctly shows a hydrogen bond between two molecules of methanol? The hydrogen bond is represented as a dashed line.`,
        figure: fig("sq07_structs", "Four pairs of methanol molecules joined by a dashed line: (A) from a C–H hydrogen of one to the O–H hydrogen region of the other; (B) from the O of one to the O–H hydrogen of the other; (C) from the O–H oxygen of one to a C–H hydrogen of the other; (D) between the O–H hydrogens of the two molecules."),
        options: [
          { text: "(A)", correct: false, why: R`Uses an H bonded to carbon: C–H isn't polar enough to hydrogen bond.` },
          { text: "(B)", correct: true, why: R`The O–H hydrogen (δ+) of one molecule points at a lone pair on the O (δ−) of the other.` },
          { text: "(C)", correct: false, why: R`Right O, but paired with a C–H hydrogen.` },
          { text: "(D)", correct: false, why: R`H to H: two δ+ atoms repel.` },
        ],
      }),
      Q(sq(8, C), {
        prompt: R`What is the correct order of increasing normal boiling point of NaCl, $\ce{Br2}$ and ICl?`,
        options: [
          { text: R`(A) $\ce{Br2}$ < ICl < NaCl`, correct: true, why: R`$\ce{Br2}$: dispersion only. ICl (similar size): dispersion + dipole. NaCl: ionic, far stronger.` },
          { text: R`(B) ICl < $\ce{Br2}$ < NaCl`, correct: false, why: R`Ignores ICl's dipole.` },
          { text: R`(C) NaCl < $\ce{Br2}$ < ICl`, correct: false, why: R`NaCl is ionic: highest bp (1413 °C).` },
          { text: R`(D) NaCl < ICl < $\ce{Br2}$`, correct: false, why: R`Completely reversed.` },
        ],
      }),
      Q(sq(9, C), {
        prompt: R`Two vapor pressure curves, A and B, are shown. One is for methanol, $\ce{CH3OH}$, and the other is for 1-hexanol, $\ce{CH3CH2CH2CH2CH2CH2OH}$. Which statement correctly completes the sentence? At T = 35 °C,`,
        figure: fig("sq09_vp", "Vapor pressure (torr) vs T (°C), 0–50 °C: curve A rises steeply to about 300 torr near 48 °C; curve B stays near 0 torr."),
        options: [
          { text: "(A) curve A is 1-hexanol because 1-hexanol has weaker intermolecular forces than methanol.", correct: false, why: R`1-Hexanol is the bigger molecule: stronger dispersion, not weaker.` },
          { text: "(B) curve A is 1-hexanol because 1-hexanol has stronger intermolecular forces than methanol.", correct: false, why: R`Stronger IMFs give lower vapor pressure: that's curve B.` },
          { text: "(C) curve A is methanol because methanol has weaker intermolecular forces than 1-hexanol.", correct: true, why: R`Both hydrogen bond; 1-hexanol's larger chain adds dispersion. Weaker IMFs (methanol) → more molecules escape → higher vapor pressure → curve A.` },
          { text: "(D) curve A is methanol because methanol has stronger intermolecular forces than 1-hexanol.", correct: false, why: R`Right curve, wrong reason.` },
        ],
      }),
      Q(sq(10), {
        refs: PT,
        prompt: R`Vanadium (V) crystallizes in a body-centered cubic lattice with a unit cell edge length of 305 pm. What is the density of vanadium?`,
        figure: fig("sq10_bcc", "Body-centered cubic unit cell: eight corner atoms and one atom at the center."),
        options: [
          { text: R`(A) $1.49\ \mathrm{g\,cm^{-3}}$`, correct: false, why: R`Atom count per cell inverted (½ instead of 2).` },
          { text: R`(B) $2.98\ \mathrm{g\,cm^{-3}}$`, correct: false, why: R`Used 1 atom per cell.` },
          { text: R`(C) $5.96\ \mathrm{g\,cm^{-3}}$`, correct: true, why: R`bcc: $8\times\tfrac18 + 1 = 2$ atoms. $V = (3.05\times10^{-8}\ \mathrm{cm})^3 = 2.84\times10^{-23}\ \mathrm{cm^3}$. $d = \dfrac{2(50.94)}{(6.022\times10^{23})(2.84\times10^{-23})} = 5.96$.` },
          { text: R`(D) $11.9\ \mathrm{g\,cm^{-3}}$`, correct: false, why: R`Used 4 atoms (fcc).` },
        ],
      }),
      Q(sq(11), {
        prompt: R`A pure substance is initially at 365 K and 545 torr. What happens to the substance when the pressure is increased to 760 torr at constant temperature?`,
        figure: fig("sq11_phase", "Phase diagram: pressure (torr) vs temperature (K); triple point at about 355 K and 555 torr."),
        options: [
          { text: "(A) The substance boils and become a gas.", correct: false, why: R`Reversed: raising pressure pushes toward the condensed phase.` },
          { text: "(B) The substance melts and becomes a liquid.", correct: false, why: R`It starts as a gas, not a solid.` },
          { text: "(C) The substance sublimes and becomes a gas.", correct: false, why: R`It is already a gas.` },
          { text: "(D) The substance condenses and becomes a liquid.", correct: true, why: R`365 K, 545 torr is below the triple-point pressure: gas. Going straight up at 365 K (just right of the triple point) crosses the liquid–gas line: condensation.` },
        ],
      }),

      // ===================================================== Practice questions (PQ-1 .. PQ-30)
      Q(pq(1, C), {
        prompt: R`Which sample deviates most from ideal gas behavior?`,
        options: [
          { text: "(A) Xe at 1 atm and −50 °C", correct: false, why: R`Low pressure: fairly ideal.` },
          { text: "(B) Xe at 200 atm and −50 °C", correct: true, why: R`Large, polarizable Xe, crowded (high $P$) and slow (low $T$): the most non-ideal.` },
          { text: "(C) He at 200 atm and −50 °C", correct: false, why: R`He is tiny with very weak attractions.` },
          { text: "(D) Xe at 200 atm and 1000 °C", correct: false, why: R`High $T$ overcomes the attractions.` },
        ],
      }),
      Q(pq(2), {
        prompt: R`All gases approach ideal behavior under conditions of`,
        options: [
          { text: "(A) low density and high temperature.", correct: true, why: R`Low density: molecules far apart. High $T$: attractions negligible.` },
          { text: "(B) low density and low temperature.", correct: false, why: R`Low $T$ allows attractions.` },
          { text: "(C) high density and high temperature.", correct: false, why: R`High density makes molecular volume matter.` },
          { text: "(D) high density and low temperature.", correct: false, why: R`The least ideal combination.` },
        ],
      }),
      Q(pq(3), {
        refs: PT,
        prompt: R`What is the density of $\ce{F2(g)}$ at 1.00 atm and 25.0 °C?`,
        options: [
          { text: R`(A) $0.776${GL}$`, correct: false, why: R`Used 19.00 (atomic F) instead of 38.00 for $\ce{F2}$.` },
          { text: R`(B) $0.850${GL}$`, correct: false, why: R`Doesn't follow from $PM/RT$.` },
          { text: R`(C) $1.55${GL}$`, correct: true, why: R`$d = \tfrac{(1.00)(38.00)}{(0.08206)(298.15)} = 1.55$.` },
          { text: R`(D) $1.70${GL}$`, correct: false, why: R`Used 273 K (STP) instead of 298 K.` },
        ],
      }),
      Q(pq(4), {
        refs: PT,
        prompt: R`A 14.0 g sample of $\ce{N2(g)}$ occupies what volume at 0 °C and 1.00 atm?`,
        options: [
          { text: "(A) 5.60 L", correct: false, why: R`Used 56 g/mol (or halved twice).` },
          { text: "(B) 11.2 L", correct: true, why: R`$\tfrac{14.0}{28.02} = 0.500$ mol; at STP, $0.500 \times 22.4 = 11.2$ L.` },
          { text: "(C) 14.0 L", correct: false, why: R`Treated grams as liters.` },
          { text: "(D) 22.4 L", correct: false, why: R`That's a full mole; 14.0 g is half a mole.` },
        ],
      }),
      Q(pq(5, C), {
        refs: PT,
        prompt: R`Which gas is most dense at 2 atm and 400 K?`,
        options: [
          { text: R`(A) $\ce{F2}$`, correct: true, why: R`Same $P$ and $T$: $d = PM/RT \propto M$. $\ce{F2}$ 38 > $\ce{O2}$ 32 > $\ce{N2}$ 28 > Ne 20.` },
          { text: R`(B) $\ce{N2}$`, correct: false, why: R`28 g/mol.` },
          { text: "(C) Ne", correct: false, why: R`20 g/mol: the least dense.` },
          { text: R`(D) $\ce{O2}$`, correct: false, why: R`32 g/mol, lighter than $\ce{F2}$.` },
        ],
      }),
      Q(pq(6), {
        prompt: R`In a 10.0 L vessel at 100.0 °C, 10.0 grams of an unknown gas exert a pressure of 1.13 atm. What is the gas?
<table class="data"><tr><th></th><th>Gas</th><th>Molar mass ($\mathrm{g\,mol^{-1}}$)</th></tr><tr><td>(A)</td><td>$\ce{NH3}$</td><td>17</td></tr><tr><td>(B)</td><td>HCN</td><td>27</td></tr><tr><td>(C)</td><td>NO</td><td>39</td></tr><tr><td>(D)</td><td>$\ce{NO2}$</td><td>46</td></tr></table>`,
        options: [
          { text: R`(A) $\ce{NH3}$`, correct: false, why: R`17 g/mol: too light.` },
          { text: "(B) HCN", correct: true, why: R`$M = \tfrac{mRT}{PV} = \tfrac{(10.0)(0.08206)(373.15)}{(1.13)(10.0)} = 27.1$ g/mol: HCN.` },
          { text: "(C) NO", correct: false, why: R`The guide prints 39; NO is really 30.01 g/mol. Either way, not 27.` },
          { text: R`(D) $\ce{NO2}$`, correct: false, why: R`46 g/mol: too heavy.` },
        ],
      }),
      Q(pq(7, C), {
        prompt: R`What happens to the volume of a fixed amount of gas if both the pressure and absolute temperature are doubled?`,
        options: [
          { text: "(A) halved", correct: false, why: R`That's doubling $P$ alone.` },
          { text: "(B) doubles", correct: false, why: R`That's doubling $T$ alone.` },
          { text: "(C) quadruples", correct: false, why: R`Treats both as increasing $V$.` },
          { text: "(D) no change", correct: true, why: R`$V \propto T/P$: $2T/2P$ leaves $V$ unchanged.` },
        ],
      }),
      Q(pq(8), {
        prompt: R`A sample of gas occupies 3.00 L at 1.00 atm. What volume will it occupy at 1.45 atm and the same temperature?`,
        options: [
          { text: "(A) 2.07 L", correct: true, why: R`Boyle: $V_2 = \tfrac{(1.00)(3.00)}{1.45} = 2.07$ L.` },
          { text: "(B) 4.35 L", correct: false, why: R`Multiplied: more pressure must shrink the volume.` },
          { text: "(C) 2280 L", correct: false, why: R`Converted atm to torr on one side only.` },
          { text: "(D) 1572.4 L", correct: false, why: R`Unit mix-up.` },
        ],
      }),
      Q(pq(9), {
        prompt: R`What volume of oxygen gas, measured at 27 °C and 0.987 atm, is produced from the decomposition of 67.5 g of HgO(s)? &nbsp; $\ce{2HgO(s) -> 2Hg(l) + O2(g)}$
${mm([["HgO", "216.59"]])}`,
        options: [
          { text: "(A) 3.49 L", correct: false, why: R`Doesn't follow from $nRT/P$ with $n = 0.156$ mol and $T = 300$ K.` },
          { text: "(B) 3.89 L", correct: true, why: R`$\tfrac{67.5}{216.59} = 0.312$ mol HgO $\times\tfrac12 = 0.156$ mol $\ce{O2}$; $V = \tfrac{(0.156)(0.08206)(300.15)}{0.987} = 3.89$ L.` },
          { text: "(C) 6.98 L", correct: false, why: R`Ratio slip (2× answer A).` },
          { text: "(D) 7.77 L", correct: false, why: R`Forgot the 2:1 ratio (1 $\ce{O2}$ per 2 HgO).` },
        ],
      }),
      Q(pq(10), {
        prompt: R`What mass of solid aluminum is needed to react with excess $\ce{H2SO4(aq)}$ to produce 20.0 L of $\ce{H2(g)}$ at 1.0 atm and 298 K? &nbsp; $\ce{2Al(s) + 3H2SO4(aq) -> Al2(SO4)3(aq) + 3H2(g)}$
${mm([["Al", "26.98"]])}`,
        options: [
          { text: "(A) 0.545 g", correct: false, why: R`That's moles of Al, not grams.` },
          { text: "(B) 14.7 g", correct: true, why: R`$n_{\ce{H2}} = \tfrac{(1.0)(20.0)}{(0.08206)(298)} = 0.818$ mol; $\times\tfrac23 = 0.545$ mol Al $\times26.98 = 14.7$ g.` },
          { text: "(C) 22.0 g", correct: false, why: R`1:1 ratio.` },
          { text: "(D) 33.1 g", correct: false, why: R`Ratio inverted ($\times\tfrac32$).` },
        ],
      }),
      Q(pq(11), {
        prompt: R`What is the percent yield when 1.72 g of $\ce{H2O2}$ decomposes and produces 375 mL of $\ce{O2}$ gas measured at 42 °C and 1.52 atm? &nbsp; $\ce{2H2O2(aq) -> 2H2O(l) + O2(g)}$
${mm([["H2O2", "34.02"]])}`,
        options: [
          { text: "(A) 15.3%", correct: false, why: R`Unit or temperature slip.` },
          { text: "(B) 30.7%", correct: false, why: R`Unit or temperature slip.` },
          { text: "(C) 43.7%", correct: false, why: R`Forgot the 2:1 ratio in the theoretical yield.` },
          { text: "(D) 87.2%", correct: true, why: R`Theoretical: $\tfrac{1.72}{34.02}\times\tfrac12 = 0.0253$ mol $\ce{O2}$. Actual: $\tfrac{(1.52)(0.375)}{(0.08206)(315.15)} = 0.0220$ mol. $0.0220/0.0253 = 87.2\%$.` },
        ],
      }),
      Q(pq(12, C), {
        prompt: R`Suppose a gas mixture contains equal moles of He(g) and $\ce{O2(g)}$. Which is true?`,
        options: [
          { text: "(A) The partial pressure of each gas is the same.", correct: true, why: R`Same container, same $T$: $P_i \propto n_i$. Equal moles → equal partial pressures; molar mass is irrelevant.` },
          { text: R`(B) The partial pressure of He(g) is four times the partial pressure of $\ce{O2(g)}$.`, correct: false, why: R`Mixed up with effusion rates.` },
          { text: R`(C) The partial pressure $\ce{O2(g)}$ is two times the partial pressure of He(g).`, correct: false, why: R`Partial pressure doesn't depend on atoms per molecule.` },
          { text: R`(D) The partial pressure of $\ce{O2(g)}$ is eight times the partial pressure of He(g).`, correct: false, why: R`Used the mass ratio (32/4).` },
        ],
      }),
      Q(pq(13), {
        prompt: R`A mixture of 3.25 moles of oxygen gas and 2.75 moles of nitrogen gas exert a total pressure of 22.4 atm. What is the partial pressure of oxygen?`,
        options: [
          { text: "(A) 72.8 atm", correct: false, why: R`$22.4\times3.25$: never divided by total moles.` },
          { text: "(B) 12.1 atm", correct: true, why: R`$x_{\ce{O2}} = \tfrac{3.25}{6.00} = 0.542$; $P = 0.542\times22.4 = 12.1$ atm.` },
          { text: "(C) 11.2 atm", correct: false, why: R`Split evenly; the moles aren't equal.` },
          { text: "(D) 10.3 atm", correct: false, why: R`That's $\ce{N2}$'s partial pressure.` },
        ],
      }),
      Q(pq(14, C), {
        prompt: R`According to kinetic-molecular theory, why does pressure increase as the temperature of an ideal gas increases? &nbsp; I: The gas molecules collide more frequently with the wall. &nbsp; II: The gas molecules collide more energetically with the wall.`,
        options: [
          { text: "(A) Only I", correct: false, why: R`Faster molecules also hit harder.` },
          { text: "(B) Only II", correct: false, why: R`Faster molecules also hit more often.` },
          { text: "(C) Both I and II", correct: true, why: R`Higher $T$ → higher average speed → more collisions per second <em>and</em> more momentum per collision.` },
          { text: "(D) Neither I nor II", correct: false, why: R`Both are true.` },
        ],
      }),
      Q(pq(15, C), {
        prompt: R`For a gas sample containing equimolar amounts of nitrogen and hydrogen at 300 K, hydrogen has ______ average speed and ______ average kinetic energy compared to nitrogen.`,
        options: [
          { text: "(A) lower; the same", correct: false, why: R`Lighter molecules move faster.` },
          { text: "(B) the same; the same", correct: false, why: R`Speed depends on mass.` },
          { text: "(C) higher; the same", correct: true, why: R`Average KE depends only on $T$ (same). Same KE with smaller mass → higher speed.` },
          { text: "(D) higher; higher", correct: false, why: R`KE is set by temperature alone.` },
        ],
      }),
      Q(pq(16, C), {
        prompt: R`The gases $\ce{F2}$, $\ce{H2}$, $\ce{N2}$, and $\ce{O2}$ at STP are represented in the plot. Which gas corresponds to curve III?`,
        figure: fig("pq16_curves", "Speed distributions I (tallest, slowest) to IV (broadest, fastest)."),
        options: [
          { text: R`(A) $\ce{O2}$`, correct: false, why: R`32 g/mol: curve II.` },
          { text: R`(B) $\ce{N2}$`, correct: true, why: R`Slowest to fastest by mass: $\ce{F2}$ (38) I, $\ce{O2}$ (32) II, $\ce{N2}$ (28) III, $\ce{H2}$ (2) IV.` },
          { text: R`(C) $\ce{H2}$`, correct: false, why: R`Lightest: curve IV.` },
          { text: R`(D) $\ce{F2}$`, correct: false, why: R`Heaviest: curve I.` },
        ],
      }),
      Q(pq(17, C), {
        prompt: R`Under the same conditions of temperature and pressure, hydrogen ($\ce{H2}$) diffuses ______ than oxygen ($\ce{O2}$).`,
        options: [
          { text: "(A) two times slower", correct: false, why: R`Lighter gases are faster.` },
          { text: "(B) eight times slower", correct: false, why: R`Wrong direction and wrong factor.` },
          { text: "(C) four times faster", correct: true, why: R`Graham: $\sqrt{M_{\ce{O2}}/M_{\ce{H2}}} = \sqrt{32/2} = 4$.` },
          { text: "(D) sixteen times faster", correct: false, why: R`Forgot the square root.` },
        ],
      }),
      Q(pq(18, C), {
        prompt: R`Which compound(s) exhibit(s) dipole-dipole forces?`,
        figure: fig("pq18_structs", "I: BCl3 (trigonal planar). II: XeF2 (linear, three lone pairs on Xe). III: NF3 (one lone pair on N). IV: Cl–O–Cl (two lone pairs on O)."),
        options: [
          { text: "(A) I and II", correct: false, why: R`Both are symmetric and nonpolar.` },
          { text: "(B) III only", correct: false, why: R`Misses $\ce{Cl2O}$.` },
          { text: "(C) III and IV", correct: true, why: R`$\ce{NF3}$ is trigonal pyramidal and $\ce{Cl2O}$ is bent: both polar. $\ce{BCl3}$ (trigonal planar) and $\ce{XeF2}$ (linear) cancel.` },
          { text: "(D) II, III and IV", correct: false, why: R`$\ce{XeF2}$ is linear: nonpolar.` },
        ],
      }),
      Q(pq(19), {
        prompt: R`What intermolecular forces are present in a pure sample of ethanol ($\ce{C2H5OH}$)?`,
        options: [
          { text: "(A) dispersion and ion-dipole", correct: false, why: R`No ions in pure ethanol.` },
          { text: "(B) dispersion and dipole-dipole", correct: false, why: R`Misses hydrogen bonding (O–H).` },
          { text: "(C) hydrogen bonding and ion-dipole", correct: false, why: R`No ions; and dispersion is always present.` },
          { text: "(D) dispersion, dipole-dipole and hydrogen bonding", correct: true, why: R`All molecules: dispersion. Polar: dipole–dipole. O–H: hydrogen bonding.` },
        ],
      }),
      Q(pq(20, C), {
        prompt: R`Why is the boiling point of $\ce{Br2}$ higher than that of $\ce{Cl2}$?`,
        options: [
          { text: R`(A) $\ce{Br2}$ has greater molar mass and is therefore easier to vaporize.`, correct: false, why: R`Larger mass makes it <em>harder</em> to vaporize.` },
          { text: "(B) Br is less electronegative and therefore its bonding is more ionic.", correct: false, why: R`Br–Br is purely covalent.` },
          { text: "(C) Br is more electronegative and therefore has greater dipole-dipole forces.", correct: false, why: R`Homonuclear: no dipole.` },
          { text: R`(D) $\ce{Br2}$ is more polarizable and therefore has greater London dispersion forces.`, correct: true, why: R`Bigger electron cloud → more polarizable → stronger dispersion → higher bp.` },
        ],
      }),
      Q(pq(21, C), {
        prompt: R`Which substance has the lowest boiling point?`,
        options: [
          { text: R`(A) $\ce{CH4}$`, correct: true, why: R`All nonpolar tetrahedral: dispersion only. Smallest and least polarizable → lowest bp.` },
          { text: R`(B) $\ce{CCl4}$`, correct: false, why: R`Larger: stronger dispersion.` },
          { text: R`(C) $\ce{CBr4}$`, correct: false, why: R`Larger still.` },
          { text: R`(D) $\ce{CI4}$`, correct: false, why: R`Largest: highest bp.` },
        ],
      }),
      Q(pq(22, C), {
        prompt: R`Arrange LiF, HCl, HF, and $\ce{F2}$ in order of increasing normal boiling point.`,
        options: [
          { text: R`(A) $\ce{F2}$ < HF < HCl < LiF`, correct: false, why: R`HF hydrogen bonds: above HCl.` },
          { text: R`(B) $\ce{F2}$ < HCl < HF < LiF`, correct: true, why: R`$\ce{F2}$ dispersion only < HCl dipole < HF hydrogen bonding < LiF ionic.` },
          { text: R`(C) $\ce{F2}$ < HCl < LiF < HF`, correct: false, why: R`Ionic beats hydrogen bonding.` },
          { text: R`(D) HF < LiF < HCl < $\ce{F2}$`, correct: false, why: R`Essentially reversed.` },
        ],
      }),
      Q(pq(23, C), {
        prompt: R`Which pure substance has the lowest boiling point?`,
        figure: fig("pq23_structs", "(A) trimethylamine, N(CH3)3, 59 g/mol. (B) triethylamine, N(C2H5)3, 101 g/mol. (C) propylamine, CH3CH2CH2NH2, 59 g/mol. (D) ethylenediamine, H2NCH2CH2NH2, 60 g/mol."),
        options: [
          { text: "(A) trimethylamine", correct: true, why: R`No N–H: can't hydrogen bond, and it's small (59 g/mol). Propylamine has the same mass but N–H hydrogen bonds.` },
          { text: "(B) triethylamine", correct: false, why: R`Also no N–H, but much larger: stronger dispersion.` },
          { text: "(C) propylamine", correct: false, why: R`N–H hydrogen bonding.` },
          { text: "(D) ethylenediamine", correct: false, why: R`Two NH₂ groups: lots of hydrogen bonding.` },
        ],
      }),
      Q(pq(24, C), {
        prompt: R`Which pure substance has the lowest vapor pressure at 25 °C?`,
        options: [
          { text: R`(A) $\ce{CO2}$`, correct: false, why: R`Nonpolar, small: a gas at 25 °C.` },
          { text: R`(B) $\ce{H2S}$`, correct: false, why: R`Weak dipole, no hydrogen bonding: a gas.` },
          { text: R`(C) $\ce{H2O}$`, correct: true, why: R`Strong hydrogen bonding: the only liquid here, with the lowest vapor pressure.` },
          { text: R`(D) $\ce{O2}$`, correct: false, why: R`Dispersion only: a gas.` },
        ],
      }),
      Q(pq(25), {
        prompt: R`As intermolecular forces increase, enthalpy of vaporization ______ and vapor pressure ______.`,
        options: [
          { text: "(A) increases; increases", correct: false, why: R`Stronger IMFs hold molecules in the liquid.` },
          { text: "(B) increases; decreases", correct: true, why: R`More energy needed to separate molecules (higher $\Delta H_\text{vap}$); fewer escape (lower vapor pressure).` },
          { text: "(C) decreases; increases", correct: false, why: R`Reversed.` },
          { text: "(D) decreases; decreases", correct: false, why: R`$\Delta H_\text{vap}$ rises with IMF strength.` },
        ],
      }),
      Q(pq(26), {
        prompt: R`Aluminum metal crystallizes in a face-centered cubic unit cell. How many aluminum atoms are in one unit cell?`,
        figure: fig("pq26_fcc", "Face-centered cubic unit cell: 8 corner atoms and 6 face-centered atoms."),
        options: [
          { text: "(A) 14", correct: false, why: R`Counted every atom drawn as whole.` },
          { text: "(B) 7", correct: false, why: R`Fractions miscounted.` },
          { text: "(C) 4", correct: true, why: R`Corners $8\times\tfrac18 = 1$; faces $6\times\tfrac12 = 3$; total 4.` },
          { text: "(D) 2", correct: false, why: R`That's bcc.` },
        ],
      }),
      Q(pq(27), {
        prompt: R`Osmium(VIII) oxide, $\ce{OsO4}$, is a pale-yellow solid with a melting point of 40 °C and a boiling point of 130 °C. It is an electrical insulator. It is soluble in water, but the resulting solution is not conducting. Based on these observations what is the most appropriate classification of $\ce{OsO4}$?`,
        options: [
          { text: "(A) covalent-network solid", correct: false, why: R`Network solids melt very high and are insoluble.` },
          { text: "(B) ionic solid", correct: false, why: R`Its solution would conduct.` },
          { text: "(C) metallic solid", correct: false, why: R`Metals conduct.` },
          { text: "(D) molecular solid", correct: true, why: R`Low mp/bp, non-conducting as a solid and in solution: discrete molecules held by weak IMFs.` },
        ],
      }),
      Q(pq(28), {
        prompt: R`Which point corresponds to the normal boiling point of a substance?`,
        figure: fig("pq28_phase", "Phase diagram with a dashed 1 atm line: A is the triple point; B is where 1 atm crosses the solid–liquid line; C is where 1 atm crosses the liquid–gas line; D is the end of the liquid–gas line (critical point)."),
        options: [
          { text: "(A) A", correct: false, why: R`Triple point.` },
          { text: "(B) B", correct: false, why: R`Normal melting point.` },
          { text: "(C) C", correct: true, why: R`Normal bp: liquid–gas boundary at exactly 1 atm.` },
          { text: "(D) D", correct: false, why: R`Critical point.` },
        ],
      }),
      Q(pq(29), {
        prompt: R`The process described by changing the system from point A to point B is ______.`,
        figure: fig("pq29_phase", "Phase diagram: point A left of the steep solid–liquid line (solid region); point B to its right, above the liquid–gas curve (liquid region), at about the same pressure."),
        options: [
          { text: "(A) condensation", correct: false, why: R`Gas → liquid; A isn't a gas.` },
          { text: "(B) evaporation", correct: false, why: R`Liquid → gas.` },
          { text: "(C) melting", correct: true, why: R`A (solid) to B (liquid) across the solid–liquid line by heating: melting.` },
          { text: "(D) sublimation", correct: false, why: R`Solid → gas; B is in the liquid region.` },
        ],
      }),
      Q(pq(30, C), {
        prompt: R`Which arrow on the phase diagram corresponds to the particle-level phase change shown?`,
        figure: fig("pq30_phase", "Phase diagram with four arrows: 1 rightward at high pressure across the solid–liquid line; 2 leftward from the liquid region across the solid–liquid line; 3 downward through the liquid–gas line; 4 leftward at low pressure across the sublimation curve. Particle picture: a few widely spaced particles (gas) become a packed cluster (solid)."),
        options: [
          { text: "(A) 1", correct: false, why: R`Solid → liquid (melting).` },
          { text: "(B) 2", correct: false, why: R`Liquid → solid (freezing): the picture starts as a gas.` },
          { text: "(C) 3", correct: false, why: R`Lowering pressure: liquid → gas.` },
          { text: "(D) 4", correct: true, why: R`The picture goes straight from gas (sparse) to solid (packed): deposition. Arrow 4, below the triple point, crosses the gas–solid curve directly.` },
        ],
      }),
    ],
  };
})();

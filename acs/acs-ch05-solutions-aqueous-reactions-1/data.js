/* ACS Exams General Chemistry Study Guide — Chapter 5: Solutions and Aqueous Reactions, Part 1 (guide pp. 57–68).
 * PERSONAL STUDY COPY of purchased material: question stems and options transcribed from photos of
 * the guide (p. 67 from two soft photos, contrast-enhanced; all text legible); keys from the guide's
 * answer page (p. 68), every one re-derived. Explanations are written fresh for this site — the
 * guide's own "Thinking it Through" text is not reproduced.
 *
 * Figures redrawn as SVG (img/) with the guide's particle counts: SQ-5 (3 Ca2+, 2 Cl-, 4 NO3- free;
 * 4 AgCl solid), SQ-8 (HF boxes), PQ-2 (solute vs water circles).
 *
 * Guide quirks (key unaffected): SQ-3 calc 0.862 g vs printed 0.87 g (0.019 mol rounded first);
 * PQ-26 (A) printed unbalanced (CO + O2 -> CO2), kept as printed.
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
  const mm = rows => `<table class="data"><tr><th>Molar mass</th><th>$\\mathrm{g\\,mol^{-1}}$</th></tr>${rows.map(([f, m]) => `<tr><td>$\\ce{${f}}$</td><td>${m}</td></tr>`).join("")}</table>`;

  window.QUIZ = {
    id: "chem181-acs-ch05-solutions-aqueous-reactions-1",
    course: "CHEM 181 · ACS study guide",
    title: "ACS Ch. 5 — Solutions and Aqueous Reactions, Part 1 (SQ 1–11, PQ 1–30)",
    scoring: "41 single-answer questions, 1 point each, all or nothing. SQ = the guide's worked study questions; PQ = its practice set.",
    toolsNote: R`$M = \dfrac{\text{mol solute}}{\text{L solution}}$; dilution $M_1V_1 = M_2V_2$ (moles of solute unchanged). Ion concentration $=$ salt molarity $\times$ ions per formula unit. Titration: $\text{mol} = MV$, then the mole ratio from the balanced equation. Net ionic: split soluble strong electrolytes into ions, keep solids, liquids, gases and weak electrolytes whole, cancel spectators. Strong acids: HCl, HBr, HI, $\ce{HNO3}$, $\ce{H2SO4}$, $\ce{HClO4}$. Oxidation numbers: O $= -2$ (not in peroxides, where $-1$), H $= +1$ with nonmetals, sum $=$ charge. OIL RIG: oxidation is loss of $e^-$ (ox. number rises); the <em>oxidizing agent</em> is the species reduced.`,
    refs: {
      pt: { label: "Periodic table (CHEM 181 exam reference page)", img: "img/ref_periodic_table.png", alt: "Periodic table with atomic numbers and atomic weights" },
    },
    questions: [
      // ===================================================== Study questions (SQ-1 .. SQ-11)
      Q(sq(1), {
        prompt: R`Which compound is a weak electrolyte when dissolved in water?`,
        options: [
          { text: R`(A) $\ce{HNO3}$`, correct: false, why: R`Strong acid: ionizes completely.` },
          { text: R`(B) KOH`, correct: false, why: R`Strong base (ionic): dissociates completely.` },
          { text: R`(C) $\ce{NH3}$`, correct: true, why: R`Weak base: only a small fraction reacts, $\ce{NH3 + H2O <=> NH4+ + OH-}$, so few ions form.` },
          { text: R`(D) $\ce{NaNO3}$`, correct: false, why: R`Soluble ionic salt: strong electrolyte.` },
        ],
      }),
      Q(sq(2), {
        prompt: R`What mass (in g) of magnesium nitrate, $\ce{Mg(NO3)2}$, are required to produce 250.0 mL of a 0.0750 M solution? ($\ce{Mg(NO3)2}$ = 148.33 $\mathrm{g\,mol^{-1}}$)`,
        options: [
          { text: "(A) 0.0188 g", correct: false, why: R`That's the moles (0.0188 mol); never multiplied by the molar mass.` },
          { text: "(B) 0.0445 g", correct: false, why: R`Volume not converted correctly to liters.` },
          { text: "(C) 1.61 g", correct: false, why: R`$0.01875\times86.31$: molar mass of "$\ce{MgNO3}$", subscript 2 dropped.` },
          { text: "(D) 2.79 g", correct: true, why: R`$0.2500\ \mathrm{L}\times0.0750\ M = 0.01875$ mol; $\times148.33 = 2.78$ g ≈ 2.79 g.` },
        ],
      }),
      Q(sq(3), {
        prompt: R`What mass (in g) of sodium ions, $\ce{Na+}$, are there in 25 mL of 0.75 M $\ce{Na2SO3}$?
${mm([["Na+", "22.99"], ["Na2SO3", "126.1"]])}`,
        options: [
          { text: "(A) 0.019 g", correct: false, why: R`That's mol $\ce{Na2SO3}$, not grams of $\ce{Na+}$.` },
          { text: "(B) 0.87 g", correct: true, why: R`$0.025\times0.75 = 0.0188$ mol salt; $\times2$ = 0.0375 mol $\ce{Na+}$; $\times22.99 = 0.86$ g (the guide rounds to 0.019 mol first and gets 0.87).` },
          { text: "(C) 2.4 g", correct: false, why: R`$0.0188\times126.1$: mass of the whole salt.` },
          { text: "(D) 4.8 g", correct: false, why: R`×2 ratio, but with the salt's molar mass instead of Na's.` },
        ],
      }),
      Q(sq(4, C), {
        prompt: R`As water is being added to a concentrated NaOH solution`,
        options: [
          { text: "(A) the moles of solute are decreasing, and the molarity is decreasing.", correct: false, why: R`Adding water adds no solute and removes none: moles are constant.` },
          { text: "(B) the moles of solute are decreasing, and the volume is increasing.", correct: false, why: R`Moles don't change.` },
          { text: "(C) the volume of the solution is increasing, and the molarity is decreasing.", correct: true, why: R`$n$ fixed, $V$ up → $M = n/V$ down. That's dilution: $M_1V_1 = M_2V_2$.` },
          { text: "(D) the volume of the solution is increasing and the molarity is increasing.", correct: false, why: R`Same moles in more volume can only lower $M$.` },
        ],
      }),
      Q(sq(5, C), {
        prompt: R`The figure shows a particulate representation of the resultant solution and solid product after aqueous calcium chloride and aqueous silver nitrate react. Which species is/are present in excess? &nbsp; $\ce{CaCl2(aq) + 2AgNO3(aq) -> Ca(NO3)2(aq) + 2AgCl(s)}$`,
        figure: { img: "img/sq05_mixture.svg", alt: "Solution: 2 Cl−, 3 Ca2+, 4 NO3− (gray) free; bottom row: solid AgCl, 4 Ag+ and 4 Cl− packed together." },
        options: [
          { text: R`(A) $\ce{Cl-}$ only`, correct: false, why: R`The extra $\ce{Cl-}$ came with extra $\ce{Ca^2+}$: excess $\ce{CaCl2}$ leaves both.` },
          { text: R`(B) $\ce{Ca^2+}$ and $\ce{Cl-}$`, correct: true, why: R`Count: 4 AgCl formed, so 4 $\ce{AgNO3}$ reacted (4 $\ce{NO3-}$ left as spectators, no free $\ce{Ag+}$). 3 $\ce{Ca^2+}$ → 3 $\ce{CaCl2}$ supplied 6 $\ce{Cl-}$; 4 precipitated, 2 remain. Only 2 $\ce{CaCl2}$ were needed, so $\ce{CaCl2}$ ($\ce{Ca^2+}$ + $\ce{Cl-}$) is in excess.` },
          { text: R`(C) $\ce{Ag+}$ and $\ce{NO3-}$`, correct: false, why: R`No free $\ce{Ag+}$ in solution: $\ce{AgNO3}$ was used up.` },
          { text: R`(D) $\ce{Ca^2+}$, $\ce{Cl-}$ and $\ce{NO3-}$`, correct: false, why: R`Lists every ion in solution. $\ce{NO3-}$ is the product's spectator, not excess reactant.` },
        ],
      }),
      Q(sq(6), {
        prompt: R`Which reaction will result in a precipitate?`,
        options: [
          { text: R`(A) $\ce{FeCl2(aq) + Na2S(aq) ->}$`, correct: true, why: R`Products $\ce{FeS}$ + $\ce{NaCl}$: transition-metal sulfides are insoluble, so FeS precipitates.` },
          { text: R`(B) $\ce{H2SO4(aq) + NaOH(aq) ->}$`, correct: false, why: R`Products $\ce{H2O}$ + $\ce{Na2SO4}$ (soluble): neutralization, no solid.` },
          { text: R`(C) $\ce{KCl(aq) + CaBr2(aq) ->}$`, correct: false, why: R`KBr and $\ce{CaCl2}$ are both soluble.` },
          { text: R`(D) $\ce{Zn(NO3)2(aq) + HI(aq) ->}$`, correct: false, why: R`$\ce{HNO3}$ and $\ce{ZnI2}$ are both soluble.` },
        ],
      }),
      Q(sq(7), {
        prompt: R`What is the net ionic equation for the reaction between $\ce{Na2S(aq)}$ and $\ce{Pb(NO3)2(aq)}$?`,
        options: [
          { text: R`(A) $\ce{S^2-(aq) + Pb^2+(aq) -> PbS(s)}$`, correct: true, why: R`Molecular: $\ce{Na2S + Pb(NO3)2 -> 2NaNO3 + PbS(s)}$. Split soluble salts into ions, cancel $\ce{Na+}$ and $\ce{NO3-}$ (on both sides): only the precipitate-forming ions remain.` },
          { text: R`(B) $\ce{Na2S(aq) + Pb(NO3)2(aq) -> 2NaNO3(aq) + PbS(s)}$`, correct: false, why: R`That's the molecular equation.` },
          { text: R`(C) $\ce{S^2-(aq) + Pb^2+(aq) + 2NO3-(aq) -> 2NO3-(aq) + PbS(s)}$`, correct: false, why: R`$\ce{NO3-}$ still in: only one spectator cancelled.` },
          { text: R`(D) $\ce{2Na+(aq) + S^2-(aq) + Pb^2+(aq) + 2NO3-(aq) -> 2Na+(aq) + 2NO3-(aq) + PbS(s)}$`, correct: false, why: R`Total (complete) ionic equation: spectators not cancelled.` },
        ],
      }),
      Q(sq(8, C), {
        prompt: R`Which best illustrates how the weak acid, HF, exists in aqueous solution (water molecules not shown)?`,
        options: [
          { img: "img/sq08_a.svg", alt: "(A) 4 intact HF molecules", correct: false, why: R`No ionization at all: that's a non-electrolyte picture.` },
          { img: "img/sq08_b.svg", alt: "(B) 3 HF molecules plus a neutral H atom and a neutral F atom", correct: false, why: R`Shows neutral H and F atoms; acids ionize into $\ce{H+}$ and $\ce{F-}$ ions, not atoms.` },
          { img: "img/sq08_c.svg", alt: "(C) 3 HF molecules plus one H+ and one F−", correct: true, why: R`Weak acid = partial ionization: mostly intact HF, a few $\ce{H+}$/$\ce{F-}$ pairs. $\ce{HF <=> H+ + F-}$ lies to the left.` },
          { img: "img/sq08_d.svg", alt: "(D) 4 H+ and 4 F−, no HF molecules", correct: false, why: R`Complete ionization: that's a strong acid.` },
        ],
      }),
      Q(sq(9), {
        prompt: R`What is the oxidation number of Mo in $\ce{MoO4^2-}$?`,
        options: [
          { text: "(A) +2", correct: false, why: R`Balances the ion's charge only, ignores oxygen.` },
          { text: "(B) +4", correct: false, why: R`Ignores the 2− charge: $x + 4(-2) = 0$.` },
          { text: "(C) +6", correct: true, why: R`$x + 4(-2) = -2 \Rightarrow x = +6$.` },
          { text: "(D) +8", correct: false, why: R`Balances the oxygens but forgets the 2− charge on the ion.` },
        ],
      }),
      Q(sq(10), {
        prompt: R`Which combination is correct for the reaction represented by this equation? &nbsp; $\ce{Cu(s) + Zn^2+(aq) -> Zn(s) + Cu^2+(aq)}$
<table class="data"><tr><th></th><th>oxidized</th><th>reduced</th></tr><tr><td>(A)</td><td>Cu</td><td>$\ce{Zn^2+}$</td></tr><tr><td>(B)</td><td>$\ce{Cu^2+}$</td><td>Zn</td></tr><tr><td>(C)</td><td>Zn</td><td>$\ce{Cu^2+}$</td></tr><tr><td>(D)</td><td>$\ce{Zn^2+}$</td><td>Cu</td></tr></table>`,
        options: [
          { text: R`(A) oxidized Cu; reduced $\ce{Zn^2+}$`, correct: true, why: R`Cu: 0 → +2 (loses $e^-$, oxidized). Zn: +2 → 0 (gains $e^-$, reduced). Name the reactants.` },
          { text: R`(B) oxidized $\ce{Cu^2+}$; reduced Zn`, correct: false, why: R`Reversed, and uses products.` },
          { text: R`(C) oxidized Zn; reduced $\ce{Cu^2+}$`, correct: false, why: R`Products; this describes the reverse reaction.` },
          { text: R`(D) oxidized $\ce{Zn^2+}$; reduced Cu`, correct: false, why: R`Reversed: $\ce{Zn^2+}$ gains electrons.` },
        ],
      }),
      Q(sq(11), {
        prompt: R`For this reaction, what are the oxidizing and reducing agents? &nbsp; $\ce{2AuCl3(aq) + 3H2(g) -> 2Au(s) + 6HCl(aq)}$
<table class="data"><tr><th></th><th>oxidizing agent</th><th>reducing agent</th></tr><tr><td>(A)</td><td>$\ce{AuCl3}$</td><td>$\ce{H2}$</td></tr><tr><td>(B)</td><td>$\ce{H2}$</td><td>$\ce{AuCl3}$</td></tr><tr><td>(C)</td><td>Au</td><td>HCl</td></tr><tr><td>(D)</td><td>HCl</td><td>Au</td></tr></table>`,
        options: [
          { text: R`(A) $\ce{AuCl3}$ / $\ce{H2}$`, correct: true, why: R`Au: +3 → 0 (reduced) so $\ce{AuCl3}$ is the oxidizing agent. H: 0 → +1 (oxidized) so $\ce{H2}$ is the reducing agent. $\ce{Cl-}$ is a spectator.` },
          { text: R`(B) $\ce{H2}$ / $\ce{AuCl3}$`, correct: false, why: R`Swapped: the agent is named for what it does to the <em>other</em> species.` },
          { text: R`(C) Au / HCl`, correct: false, why: R`Products, not the agents.` },
          { text: R`(D) HCl / Au`, correct: false, why: R`Products, not the agents.` },
        ],
      }),

      // ===================================================== Practice questions (PQ-1 .. PQ-30)
      Q(pq(1), {
        prompt: R`What is the strongest electrolyte in dilute aqueous solution?`,
        options: [
          { text: R`(A) $\ce{HClO4}$`, correct: true, why: R`Perchloric acid is a strong acid: 100% ionized. The others are weak acids.` },
          { text: "(B) HCN", correct: false, why: R`Very weak acid.` },
          { text: "(C) HF", correct: false, why: R`Weak acid (strong H–F bond).` },
          { text: R`(D) $\ce{HNO2}$`, correct: false, why: R`Nitrous acid is weak (nitric, $\ce{HNO3}$, is strong).` },
        ],
      }),
      Q(pq(2, C), {
        prompt: R`Which diagram represents the most concentrated solution? Note: a solid black sphere represents a solute particle; a dark sphere with two small white spheres represents a water molecule.`,
        options: [
          { img: "img/pq02_a.svg", alt: "(A) 3 solute particles, 5 water molecules", correct: false, why: R`3 solute : 5 water.` },
          { img: "img/pq02_b.svg", alt: "(B) 0 solute particles, 5 water molecules", correct: false, why: R`No solute: pure water.` },
          { img: "img/pq02_c.svg", alt: "(C) 5 solute particles, 2 water molecules", correct: true, why: R`5 solute : 2 water, the highest ratio of solute to solvent (same volume drawn), so most concentrated.` },
          { img: "img/pq02_d.svg", alt: "(D) 1 solute particle, 3 water molecules", correct: false, why: R`1 solute : 3 water.` },
        ],
      }),
      Q(pq(3), {
        prompt: R`What is the best procedure to prepare 0.500 L of a 0.200 M solution of $\ce{Li3PO4}$? The molar mass of $\ce{Li3PO4}$ is 115.8 $\mathrm{g\,mol^{-1}}$.`,
        options: [
          { text: "(A) Weigh 11.6 g of solute and add 0.500 L of water.", correct: false, why: R`Right mass, but adding 0.500 L of water gives more than 0.500 L of solution.` },
          { text: "(B) Weigh 23.2 g of solute and add 0.500 L of water.", correct: false, why: R`Double the mass, and the same volume error.` },
          { text: "(C) Weigh 11.6 g of solute and add sufficient water to obtain a final volume of 0.500 L.", correct: true, why: R`$0.500\times0.200 = 0.100$ mol $\times115.8 = 11.6$ g. Molarity is per liter of <em>solution</em>: dilute to the mark.` },
          { text: "(D) Weigh 23.2 g of solute and add sufficient water to obtain a final volume of 0.500 L.", correct: false, why: R`Right procedure, double the mass (0.400 M).` },
        ],
      }),
      Q(pq(4), {
        prompt: R`What solution volume is needed to prepare a 0.110 M solution of $\ce{MgSO4}$ using 10.3 g of the compound? The molar mass of $\ce{MgSO4}$ is 120.366 $\mathrm{g\,mol^{-1}}$.`,
        options: [
          { text: R`(A) $9.41\times10^{-3}$ L`, correct: false, why: R`mol × M: multiplied instead of divided.` },
          { text: "(B) 0.778 L", correct: true, why: R`$\tfrac{10.3}{120.366} = 0.0856$ mol; $V = \tfrac{n}{M} = \tfrac{0.0856}{0.110} = 0.778$ L.` },
          { text: "(C) 1.11 L", correct: false, why: R`Not mol ÷ M.` },
          { text: "(D) 93.6 L", correct: false, why: R`$10.3/0.110$: grams used in place of moles.` },
        ],
      }),
      Q(pq(5), {
        prompt: R`What is the molar concentration of a solution made by dissolving 8.56 g of sodium acetate in water and diluting to 750.0 mL? The molar mass of $\ce{NaC2H3O2}$ is 82.03 $\mathrm{g\,mol^{-1}}$.`,
        options: [
          { text: "(A) 5.30 M", correct: false, why: R`Far too concentrated for 8.56 g in 0.75 L.` },
          { text: "(B) 0.139 M", correct: true, why: R`$\tfrac{8.56}{82.03} = 0.104$ mol $\div 0.7500\ \mathrm{L} = 0.139$ M.` },
          { text: "(C) 0.104 M", correct: false, why: R`That's moles; not divided by volume.` },
          { text: "(D) 0.0783 M", correct: false, why: R`mol × L: multiplied by the volume.` },
        ],
      }),
      Q(pq(6), {
        prompt: R`What is the molar concentration of the chloride ion in a 3.0 M $\ce{CaCl2}$ solution?`,
        options: [
          { text: "(A) 6.0 M", correct: true, why: R`$\ce{CaCl2 -> Ca^2+ + 2Cl-}$: $[\ce{Cl-}] = 2\times3.0 = 6.0$ M.` },
          { text: "(B) 3.0 M", correct: false, why: R`That's $[\ce{Ca^2+}]$.` },
          { text: "(C) 1.5 M", correct: false, why: R`Divided by 2.` },
          { text: "(D) 1.0 M", correct: false, why: R`No basis.` },
        ],
      }),
      Q(pq(7), {
        prompt: R`What is the concentration of the bromide ion if 25.0 mL of a 0.50 M $\ce{AlBr3}$ solution combines with 40.0 mL of a 0.35 M NaBr solution? Assume volumes are additive.`,
        options: [
          { text: R`(A) $7.9\times10^{-4}$ $\mathrm{mol\,L^{-1}}$`, correct: false, why: R`Volume left in mL.` },
          { text: R`(B) 0.41 $\mathrm{mol\,L^{-1}}$`, correct: false, why: R`Counted 1 $\ce{Br-}$ per $\ce{AlBr3}$ instead of 3.` },
          { text: R`(C) 0.79 $\mathrm{mol\,L^{-1}}$`, correct: true, why: R`$\ce{Br-}$: $0.0250\times0.50\times3 = 0.0375$ mol + $0.0400\times0.35 = 0.0140$ mol = 0.0515 mol in 0.0650 L → 0.79 M.` },
          { text: R`(D) 2.1 $\mathrm{mol\,L^{-1}}$`, correct: false, why: R`Divided by only 25.0 mL, not the 65.0 mL total.` },
        ],
      }),
      Q(pq(8), {
        prompt: R`What is the final concentration when 28.2 mL of an 11.8 M solution is diluted to 100.0 mL?`,
        options: [
          { text: "(A) 0.333 M", correct: false, why: R`Decimal slip (×0.1).` },
          { text: "(B) 2.82 M", correct: false, why: R`28.2/10: volume used as concentration.` },
          { text: "(C) 3.33 M", correct: true, why: R`$M_2 = \tfrac{M_1V_1}{V_2} = \tfrac{11.8\times28.2}{100.0} = 3.33$ M.` },
          { text: "(D) 4.18 M", correct: false, why: R`Volume ratio inverted (and decimal shifted).` },
        ],
      }),
      Q(pq(9), {
        prompt: R`A solution is made by dissolving 60 g of NaOH (molar mass = 40 $\mathrm{g\,mol^{-1}}$) in enough distilled water to make 300 mL of a stock solution. What volumes of this solution and distilled water, when mixed, will result in a solution that is approximately 1 M NaOH?
<table class="data"><tr><th></th><th>mL stock solution</th><th>mL distilled water</th></tr><tr><td>(A)</td><td>20</td><td>80</td></tr><tr><td>(B)</td><td>20</td><td>100</td></tr><tr><td>(C)</td><td>60</td><td>30</td></tr><tr><td>(D)</td><td>60</td><td>90</td></tr></table>`,
        options: [
          { text: "(A) 20 mL stock + 80 mL water", correct: true, why: R`Stock: $\tfrac{60/40}{0.300} = 5.0$ M. Need a 5× dilution: 20 mL in 100 mL total → 1.0 M.` },
          { text: "(B) 20 mL stock + 100 mL water", correct: false, why: R`Total 120 mL → 0.83 M.` },
          { text: "(C) 60 mL stock + 30 mL water", correct: false, why: R`Total 90 mL → 3.3 M.` },
          { text: "(D) 60 mL stock + 90 mL water", correct: false, why: R`Total 150 mL → 2.0 M.` },
        ],
      }),
      Q(pq(10), {
        prompt: R`What is the molar concentration of a solution when 7.00 mL of a 3.25 M aqueous solution is diluted to 25.00 mL?`,
        options: [
          { text: "(A) 0.280 M", correct: false, why: R`$7.00/25.00$: volume ratio alone.` },
          { text: "(B) 0.910 M", correct: true, why: R`$3.25\times\tfrac{7.00}{25.00} = 0.910$ M.` },
          { text: "(C) 1.10 M", correct: false, why: R`Not $M_1V_1/V_2$.` },
          { text: "(D) 2.15 M", correct: false, why: R`Not $M_1V_1/V_2$.` },
        ],
      }),
      Q(pq(11), {
        prompt: R`What volume of 0.200 M $\ce{K2C2O4}$ is required to react completely with 30.0 mL of 0.100 M $\ce{Fe(NO3)3}$? &nbsp; $\ce{2Fe(NO3)3 + 3K2C2O4 -> Fe2(C2O4)3 + 6KNO3}$`,
        options: [
          { text: "(A) 10.0 mL", correct: false, why: R`Ratio inverted ($\times\tfrac23$).` },
          { text: "(B) 15.0 mL", correct: false, why: R`1:1 mole ratio.` },
          { text: "(C) 22.5 mL", correct: true, why: R`$0.0300\times0.100 = 3.00\times10^{-3}$ mol Fe; $\times\tfrac32 = 4.50\times10^{-3}$ mol oxalate; $\div0.200 = 0.0225$ L = 22.5 mL.` },
          { text: "(D) 30.0 mL", correct: false, why: R`Same volume as the iron solution.` },
        ],
      }),
      Q(pq(12), {
        prompt: R`What volume (in mL) of a 0.0557 M $\ce{Sr(OH)2}$ solution is needed to neutralize 36.4 mL of a 0.0750 M $\ce{HNO3}$ solution?`,
        options: [
          { text: "(A) 24.5 mL", correct: true, why: R`$\ce{Sr(OH)2 + 2HNO3 -> Sr(NO3)2 + 2H2O}$. $\ce{HNO3}$: $2.73\times10^{-3}$ mol; base $= \tfrac12\times$ that $= 1.365\times10^{-3}$ mol; $\div0.0557 = 24.5$ mL.` },
          { text: "(B) 36.4 mL", correct: false, why: R`Same volume as the acid.` },
          { text: "(C) 49.0 mL", correct: false, why: R`1:1: ignored the 2 $\ce{OH-}$ per $\ce{Sr(OH)2}$.` },
          { text: "(D) 98.0 mL", correct: false, why: R`Ratio applied the wrong way (×2).` },
        ],
      }),
      Q(pq(13), {
        prompt: R`What volume of 0.100 M HCl is needed to neutralize 25.0 mL of 0.100 M $\ce{Ba(OH)2}$? &nbsp; $\ce{2HCl + Ba(OH)2 -> BaCl2 + 2H2O}$`,
        options: [
          { text: "(A) 0.250 mL", correct: false, why: R`Unit slip.` },
          { text: "(B) 12.5 mL", correct: false, why: R`Ratio inverted (×½).` },
          { text: "(C) 25.0 mL", correct: false, why: R`1:1.` },
          { text: "(D) 50.0 mL", correct: true, why: R`$2.50\times10^{-3}$ mol $\ce{Ba(OH)2}$ $\times2 = 5.00\times10^{-3}$ mol HCl; $\div0.100 = 50.0$ mL.` },
        ],
      }),
      Q(pq(14), {
        prompt: R`When 1.0 M aqueous solutions of KI, $\ce{NaC2H3O2}$, and $\ce{Pb(NO3)2}$ are mixed together, what precipitate forms?`,
        options: [
          { text: R`(A) $\ce{KC2H3O2}$`, correct: false, why: R`Group 1 salts are soluble.` },
          { text: R`(B) $\ce{NaNO3}$`, correct: false, why: R`Nitrates and Na salts are soluble.` },
          { text: R`(C) $\ce{Pb(C2H3O2)2}$`, correct: false, why: R`Acetates are soluble.` },
          { text: R`(D) $\ce{PbI2}$`, correct: true, why: R`Halides are soluble <em>except</em> with $\ce{Ag+}$, $\ce{Pb^2+}$, $\ce{Hg2^2+}$: $\ce{Pb^2+ + 2I- -> PbI2(s)}$ (yellow).` },
        ],
      }),
      Q(pq(15, C), {
        prompt: R`An aqueous solution contains $\ce{Mg^2+}$, $\ce{Ag+}$, and $\ce{Fe^3+}$ cations. Aqueous solutions of $\ce{K2S}$, NaOH, and HCl are available. In what order should the reagents be added to precipitate each cation one at a time?
<table class="data"><tr><th>Ion</th><th>General Solubility Rule</th></tr>
<tr><td>$\ce{Cl-}$, $\ce{Br-}$, $\ce{I-}$</td><td>All are soluble except $\ce{Ag+}$, $\ce{Pb^2+}$, and $\ce{Hg2^2+}$</td></tr>
<tr><td>$\ce{OH-}$</td><td>All hydroxides are insoluble except those of $\ce{Na+}$, $\ce{K+}$; hydroxides of $\ce{Ba^2+}$ and $\ce{Ca^2+}$ are slightly soluble</td></tr>
<tr><td>$\ce{S^2-}$</td><td>All sulfides are insoluble except those of $\ce{Na+}$, $\ce{K+}$, $\ce{NH4+}$ and $\ce{Mg^2+}$, $\ce{Ca^2+}$, $\ce{Sr^2+}$, $\ce{Ba^2+}$</td></tr></table>
<p><em>Note (from the guide): you may not be provided with a solubility table on an ACS exam.</em></p>
<table class="data"><tr><th></th><th>1st</th><th>2nd</th><th>3rd</th></tr><tr><td>(A)</td><td>HCl</td><td>$\ce{K2S}$</td><td>NaOH</td></tr><tr><td>(B)</td><td>HCl</td><td>NaOH</td><td>$\ce{K2S}$</td></tr><tr><td>(C)</td><td>$\ce{K2S}$</td><td>HCl</td><td>NaOH</td></tr><tr><td>(D)</td><td>NaOH</td><td>$\ce{K2S}$</td><td>HCl</td></tr></table>`,
        options: [
          { text: R`(A) HCl, $\ce{K2S}$, NaOH`, correct: true, why: R`HCl: only $\ce{Ag+}$ precipitates (AgCl). $\ce{K2S}$: Fe sulfide precipitates; Mg sulfide is soluble. NaOH last: $\ce{Mg(OH)2}$. One cation per step.` },
          { text: R`(B) HCl, NaOH, $\ce{K2S}$`, correct: false, why: R`NaOH second would precipitate both $\ce{Fe(OH)3}$ and $\ce{Mg(OH)2}$ together.` },
          { text: R`(C) $\ce{K2S}$, HCl, NaOH`, correct: false, why: R`$\ce{K2S}$ first precipitates both $\ce{Ag2S}$ and iron sulfide.` },
          { text: R`(D) NaOH, $\ce{K2S}$, HCl`, correct: false, why: R`NaOH first precipitates all three cations.` },
        ],
      }),
      Q(pq(16), {
        prompt: R`Which combination will result is a precipitate forming?`,
        options: [
          { text: R`(A) NaOH(aq) and HCl(aq)`, correct: false, why: R`Neutralization: water + NaCl (soluble).` },
          { text: R`(B) NaOH(aq) and $\ce{FeCl3(aq)}$`, correct: true, why: R`$\ce{Fe^3+ + 3OH- -> Fe(OH)3(s)}$: Fe hydroxide is insoluble.` },
          { text: R`(C) $\ce{NaNO3(aq)}$ and $\ce{FeCl3(aq)}$`, correct: false, why: R`$\ce{Fe(NO3)3}$ and NaCl are both soluble.` },
          { text: R`(D) Zn(s) and HCl(aq)`, correct: false, why: R`Redox: $\ce{H2}$ gas and soluble $\ce{ZnCl2}$, no solid formed.` },
        ],
      }),
      Q(pq(17), {
        prompt: R`What is/are the spectator ion(s) in this reaction? &nbsp; $\ce{HC2H3O2(aq) + NaOH(aq) -> NaC2H3O2(aq) + H2O(l)}$`,
        options: [
          { text: R`(A) $\ce{C2H3O2-}$ only`, correct: false, why: R`Acetic acid is weak: it enters as $\ce{HC2H3O2}$ molecules, so acetate is <em>formed</em>, not a spectator.` },
          { text: R`(B) $\ce{H+}$ and $\ce{OH-}$`, correct: false, why: R`They react to form water.` },
          { text: R`(C) $\ce{Na+}$ only`, correct: true, why: R`Net ionic: $\ce{HC2H3O2 + OH- -> C2H3O2- + H2O}$. Only $\ce{Na+}$ appears unchanged on both sides.` },
          { text: R`(D) $\ce{Na+}$ and $\ce{C2H3O2-}$`, correct: false, why: R`Treats acetic acid as strong; acetate isn't on the left as an ion.` },
        ],
      }),
      Q(pq(18), {
        prompt: R`Which molecular equation would give this net ionic equation? &nbsp; $\ce{H+(aq) + OH-(aq) -> H2O(l)}$`,
        options: [
          { text: R`(A) $\ce{H2SO4(aq) + 2NH3(aq) -> (NH4)2SO4(aq)}$`, correct: false, why: R`$\ce{NH3}$ is a weak base (molecular); no $\ce{OH-}$, no water formed.` },
          { text: R`(B) $\ce{HCN(aq) + KOH(aq) -> H2O(l) + KCN(aq)}$`, correct: false, why: R`HCN is weak: net ionic is $\ce{HCN + OH- -> CN- + H2O}$.` },
          { text: R`(C) $\ce{3HBr(aq) + Fe(OH)3(s) -> 3H2O(l) + FeBr3(aq)}$`, correct: false, why: R`$\ce{Fe(OH)3}$ is a solid, written whole in the net ionic equation.` },
          { text: R`(D) $\ce{2HClO4(aq) + Ba(OH)2(aq) -> 2H2O(l) + Ba(ClO4)2(aq)}$`, correct: true, why: R`Strong acid + soluble strong base + soluble salt: $\ce{Ba^2+}$ and $\ce{ClO4-}$ cancel, leaving $\ce{H+ + OH- -> H2O}$.` },
        ],
      }),
      Q(pq(19), {
        prompt: R`What is the balanced net ionic equation for the reaction of $\ce{CuCl2(aq)}$ and $\ce{H2(g)}$?`,
        options: [
          { text: R`(A) $\ce{Cu^2+(aq) + H2(g) -> Cu(s) + 2H+(aq)}$`, correct: true, why: R`$\ce{CuCl2 + H2 -> Cu + 2HCl}$; HCl is strong, so $\ce{Cl-}$ cancels on both sides. Charge: +2 = +2 ✓.` },
          { text: R`(B) $\ce{CuCl2(aq) + H2(g) -> Cu(s) + 2HCl(aq)}$`, correct: false, why: R`Molecular equation.` },
          { text: R`(C) $\ce{Cu^2+(aq) + Cl2(aq) + H2(g) -> Cu(s) + 2H+(aq) + 2Cl-(aq)}$`, correct: false, why: R`$\ce{CuCl2}$ gives $\ce{Cl-}$ ions, not $\ce{Cl2}$.` },
          { text: R`(D) $\ce{Cu^2+(aq) + 2Cl-(aq) + H2(g) -> Cu(s) + 2H+(aq) + 2Cl-(aq)}$`, correct: false, why: R`Total ionic: spectator $\ce{Cl-}$ not cancelled.` },
        ],
      }),
      Q(pq(20), {
        prompt: R`What is a weak acid in water?`,
        options: [
          { text: "(A) HBr", correct: false, why: R`Strong.` },
          { text: "(B) HCl", correct: false, why: R`Strong.` },
          { text: "(C) HF", correct: true, why: R`The only weak hydrohalic acid (small F, strong H–F bond).` },
          { text: "(D) HI", correct: false, why: R`Strong.` },
        ],
      }),
      Q(pq(21, C), {
        prompt: R`What particles would be present in $\ce{NH3(aq)}$?`,
        options: [
          { text: R`(A) water molecules, $\ce{NH4+}$ ions and $\ce{OH-}$ ions`, correct: false, why: R`That would be complete reaction; $\ce{NH3}$ is weak.` },
          { text: R`(B) water molecules, $\ce{H3O+}$ ions and $\ce{NH2-}$ ions`, correct: false, why: R`$\ce{NH3}$ accepts a proton, it doesn't donate one in water.` },
          { text: R`(C) water molecules and $\ce{NH3}$ molecules`, correct: false, why: R`Ignores the small amount of ionization.` },
          { text: R`(D) water molecules and $\ce{NH3}$ molecules and a small number of $\ce{NH4+}$ ions and $\ce{OH-}$ ions`, correct: true, why: R`Weak base: $\ce{NH3 + H2O <=> NH4+ + OH-}$ lies far left. Mostly $\ce{NH3}$, a few ions.` },
        ],
      }),
      Q(pq(22), {
        prompt: R`What is the oxidation number of chlorine in $\ce{NaClO2}$?`,
        options: [
          { text: "(A) −1", correct: false, why: R`Chloride's value, not chlorite's.` },
          { text: "(B) +1", correct: false, why: R`That's Cl in $\ce{ClO-}$ (hypochlorite).` },
          { text: "(C) +3", correct: true, why: R`$+1 + x + 2(-2) = 0 \Rightarrow x = +3$ (chlorite).` },
          { text: "(D) +5", correct: false, why: R`That's Cl in $\ce{ClO3-}$ (chlorate).` },
        ],
      }),
      Q(pq(23), {
        prompt: R`What is the oxidation number of chromium in $\ce{Na2Cr2O7}$?`,
        options: [
          { text: "(A) +12", correct: false, why: R`That's the total for both Cr atoms.` },
          { text: "(B) +6", correct: true, why: R`$2(+1) + 2x + 7(-2) = 0 \Rightarrow 2x = 12 \Rightarrow x = +6$.` },
          { text: "(C) +3", correct: false, why: R`Common Cr state, but not here.` },
          { text: "(D) −2", correct: false, why: R`That's oxygen.` },
        ],
      }),
      Q(pq(24), {
        prompt: R`In which compound does vanadium have the lowest oxidation state?`,
        options: [
          { text: R`(A) $\ce{V2O5}$`, correct: false, why: R`+5.` },
          { text: R`(B) $\ce{V2O3}$`, correct: false, why: R`+3.` },
          { text: R`(C) $\ce{VO2}$`, correct: false, why: R`+4.` },
          { text: "(D) VO", correct: true, why: R`+2: the lowest. (O/V ratio: smallest oxygen share → lowest state.)` },
        ],
      }),
      Q(pq(25), {
        prompt: R`Which is an example of an oxidation-reduction reaction?`,
        options: [
          { text: R`(A) $\ce{HCl(aq) + RbOH(aq) -> H2O(l) + RbCl(aq)}$`, correct: false, why: R`Neutralization: no oxidation numbers change.` },
          { text: R`(B) $\ce{(NH4)2CO3(s) -> 2NH3(g) + CO2(g) + H2O(g)}$`, correct: false, why: R`Decomposition with no change: N −3, C +4 throughout.` },
          { text: R`(C) $\ce{Pb(NO3)2(aq) + Na2SO4(aq) -> PbSO4(s) + 2NaNO3(aq)}$`, correct: false, why: R`Precipitation: ions swap partners.` },
          { text: R`(D) $\ce{Pb(s) + PbO2(s) + 2H2SO4(aq) -> 2PbSO4(s) + 2H2O(l)}$`, correct: true, why: R`Pb: 0 → +2 (oxidized); Pb in $\ce{PbO2}$: +4 → +2 (reduced). The lead–acid battery discharge.` },
        ],
      }),
      Q(pq(26), {
        prompt: R`In which reaction is carbon reduced?`,
        options: [
          { text: R`(A) $\ce{CO(g) + O2(g) -> CO2(g)}$`, correct: false, why: R`C: +2 → +4, oxidized. (Printed unbalanced in the guide; doesn't matter here.)` },
          { text: R`(B) $\ce{CO2(g) + H2O(l) -> H2CO3(aq)}$`, correct: false, why: R`C stays +4.` },
          { text: R`(C) $\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$`, correct: false, why: R`C: −4 → +4, oxidized (combustion).` },
          { text: R`(D) $\ce{C2H2(g) + H2(g) -> C2H4(g)}$`, correct: true, why: R`C: −1 in $\ce{C2H2}$ → −2 in $\ce{C2H4}$: gains electrons, reduced (hydrogenation).` },
        ],
      }),
      Q(pq(27), {
        prompt: R`Which is an example of an oxidation-reduction reaction?`,
        options: [
          { text: R`(A) $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$`, correct: false, why: R`No changes: Ca +2, C +4, O −2.` },
          { text: R`(B) $\ce{2H2O2(aq) -> O2(g) + 2H2O(l)}$`, correct: true, why: R`O in peroxide is −1 → 0 in $\ce{O2}$ (oxidized) and −2 in $\ce{H2O}$ (reduced): disproportionation.` },
          { text: R`(C) $\ce{NaHCO3(s) + HCl(aq) -> NaCl(aq) + CO2(g) + H2O(l)}$`, correct: false, why: R`Acid–base: no changes.` },
          { text: R`(D) $\ce{2Pb^2+(aq) + Cr2O7^2-(aq) + H2O(l) -> 2PbCrO4(s) + 2H+(aq)}$`, correct: false, why: R`Cr stays +6 (dichromate ⇌ chromate), Pb stays +2: precipitation.` },
        ],
      }),
      Q(pq(28), {
        prompt: R`What are the oxidizing agent and the reducing agent in this reaction? &nbsp; $\ce{Cu(NO3)2(aq) + 2V(NO3)2(aq) -> Cu(s) + 2V(NO3)3(aq)}$
<table class="data"><tr><th></th><th>oxidizing agent</th><th>reducing agent</th></tr><tr><td>(A)</td><td>$\ce{V(NO3)2}$</td><td>$\ce{Cu(NO3)2}$</td></tr><tr><td>(B)</td><td>$\ce{Cu(NO3)2}$</td><td>$\ce{V(NO3)2}$</td></tr><tr><td>(C)</td><td>Cu</td><td>$\ce{V(NO3)3}$</td></tr><tr><td>(D)</td><td>$\ce{V(NO3)2}$</td><td>Cu</td></tr></table>`,
        options: [
          { text: R`(A) $\ce{V(NO3)2}$ / $\ce{Cu(NO3)2}$`, correct: false, why: R`Swapped.` },
          { text: R`(B) $\ce{Cu(NO3)2}$ / $\ce{V(NO3)2}$`, correct: true, why: R`Cu: +2 → 0 (reduced) → $\ce{Cu(NO3)2}$ is the oxidizing agent. V: +2 → +3 (oxidized) → $\ce{V(NO3)2}$ is the reducing agent.` },
          { text: R`(C) Cu / $\ce{V(NO3)3}$`, correct: false, why: R`Products.` },
          { text: R`(D) $\ce{V(NO3)2}$ / Cu`, correct: false, why: R`Mixes a reactant (wrong role) with a product.` },
        ],
      }),
      Q(pq(29), {
        prompt: R`What is the oxidizing agent in this reaction? &nbsp; $\ce{Pt^2+(aq) + CH3CH2OH(aq) -> CH3CHO(aq) + Pt(s) + 2H+(aq)}$`,
        options: [
          { text: R`(A) $\ce{Pt^2+(aq)}$`, correct: true, why: R`Pt: +2 → 0, reduced, so it is the oxidizing agent (it oxidizes ethanol to acetaldehyde).` },
          { text: R`(B) Pt(s)`, correct: false, why: R`Product.` },
          { text: R`(C) $\ce{H+(aq)}$`, correct: false, why: R`Product; H stays +1.` },
          { text: R`(D) $\ce{CH3CH2OH(aq)}$`, correct: false, why: R`Ethanol is oxidized: it's the reducing agent.` },
        ],
      }),
      Q(pq(30), {
        prompt: R`Which statement about this redox reaction is correct? &nbsp; $\ce{2MnO4-(aq) + 5H2O2(aq) + 6H+(aq) -> 2Mn^2+(aq) + 5O2(g) + 8H2O(l)}$`,
        options: [
          { text: R`(A) $\ce{O2}$ acts as the oxidant in this reaction.`, correct: false, why: R`$\ce{O2}$ is a product.` },
          { text: R`(B) $\ce{H2O2}$ acts as a reducing agent.`, correct: true, why: R`O: −1 in $\ce{H2O2}$ → 0 in $\ce{O2}$, oxidized, so $\ce{H2O2}$ is the reducing agent. Mn: +7 → +2 (reduced) makes $\ce{MnO4-}$ the oxidizing agent.` },
          { text: R`(C) $\ce{H2O2}$ acts as an oxidizing agent.`, correct: false, why: R`It can elsewhere, but here it's oxidized.` },
          { text: "(D) Only oxidation has taken place.", correct: false, why: R`Oxidation and reduction always occur together.` },
        ],
      }),
    ],
  };
})();

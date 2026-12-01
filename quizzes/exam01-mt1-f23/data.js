/* Practice Exam — CHEM 181 Mid-term exam #1, September 22, 2023 (form C), with the answer key.
 * All 29 multiple-choice questions, verbatim, in exam order. Keys are the circled answers on the
 * key; each was re-derived and all 29 agree.
 *
 * Reference figures are the exam's own reference pages (constants + periodic table; activity
 * series + solubility guidelines). Field reference: quizzes/quiz02-ch08-chemical-bonding/data.js.
 */
(function () {
  const R = String.raw;

  window.QUIZ = {
    id: "chem181-exam01-mt1-f23-formC",
    course: "CHEM 181",
    title: "Practice Exam — Mid-term #1 (Fall 2023, form C)",
    scoring: "29 multiple-choice questions, 1 point each, all or nothing, as on the exam. An unanswered question scores 0.",
    toolsNote: R`The exam's reference pages open from the drawers under each question: constants and the periodic table (page 1), the activity series and solubility guidelines (page 2). $N_A = 6.022\times10^{23}$; 1 a.m.u. $= 1.6605\times10^{-24}$ g; $1\ \text{Å} = 10^{-10}$ m.`,
    refs: {
      pt: { label: "Constants and periodic table (exam p. 1)", img: "img/ref_constants_periodic_table.png", alt: "Unit conversions, Avogadro's number and the periodic table with atomic weights" },
      sol: { label: "Activity series and solubility guidelines (exam p. 2)", img: "img/ref_activity_solubility.png", alt: "Activity series of metals and Table 4.1 solubility guidelines" },
    },
    questions: [
      // ===================================================== Matter, charge, energy (1–5)
      {
        n: 1, points: 1, type: "single", src: "Exam Q1",
        prompt: R`Consider five balloons that contain, respectively, helium (He), water, air (which consists of mainly $\ce{N2}$ and $\ce{O2}$), nitrogen ($\ce{N2}$), and carbon dioxide ($\ce{CO2}$). Which of these balloons contain <strong>pure elements</strong>?`,
        figure: { img: "img/q01_balloons.png", alt: "Five balloons labelled He, Water, Air, N2, CO2" },
        options: [
          { text: "(A) He only", correct: false, why: R`$\ce{N2}$ is also an element: a molecule made of only one kind of atom.` },
          { text: R`(B) He, Water, $\ce{N2}$, and $\ce{CO2}$`, correct: false, why: R`Water and $\ce{CO2}$ are compounds (two elements bonded). These four are the <em>pure substances</em>, not the elements.` },
          { text: "(C) Water and Air", correct: false, why: R`Water is a compound and air is a mixture.` },
          { text: R`(D) Water and $\ce{CO2}$`, correct: false, why: R`Those are the two compounds.` },
          { text: R`(E) He and $\ce{N2}$`, correct: true, why: R`He (monatomic) and $\ce{N2}$ (diatomic) each contain one kind of atom. Water and $\ce{CO2}$ are compounds; air is a mixture of $\ce{N2}$, $\ce{O2}$, Ar, …` },
        ],
      },
      {
        n: 2, points: 1, type: "single", src: "Exam Q2",
        prompt: R`In an experiment, beams of neutral oxygen molecules ($\ce{O2}$), $\ce{O2+}$ molecular cations, and $\ce{O2-}$ molecular anions fly from the left to the right between two metal plates, as shown in the figure. The top plate is connected to the positive terminal of a battery, while the bottom – to the negative terminal. How will the electric field between the plates affect the trajectories of each type of particles: will they be deflected upward (trajectory 1), remain unaffected (trajectory 2), or be deflected downward (trajectory 3)?`,
        figure: { img: "img/q02_plates.png", alt: "Beam passing between a positive top plate and a negative bottom plate, splitting into trajectories 1 (up), 2 (straight), 3 (down)" },
        prompt2: R`The $\ce{O2}$, $\ce{O2+}$, $\ce{O2-}$ beams will follow trajectories ___, ___, ___, respectively.`,
        options: [
          { text: "(A) 2, 2, 2", correct: false, why: R`The ions carry charge, so the field deflects them.` },
          { text: "(B) 1, 2, 3", correct: false, why: R`The neutral molecule cannot be deflected; it must be trajectory 2.` },
          { text: "(C) 2, 1, 3", correct: false, why: R`Signs swapped: a cation is pushed away from the positive plate, so it goes down, not up.` },
          { text: "(D) 3, 1, 2", correct: false, why: R`The neutral $\ce{O2}$ is unaffected (2), not deflected down.` },
          { text: "(E) 2, 3, 1", correct: true, why: R`$\ce{O2}$ is neutral: straight through (2). $\ce{O2+}$ is attracted to the negative bottom plate: down (3). $\ce{O2-}$ is attracted to the positive top plate: up (1).` },
        ],
      },
      {
        n: 3, points: 1, type: "single", src: "Exam Q3",
        prompt: R`A positive ion and a negative ion are initially held at rest at some distance from each other. Due to the force of electrostatic attraction, once the ions are released, they start accelerating towards each other. What happens to the kinetic and potential energies of the ions in the process?`,
        options: [
          { text: "(A) Kinetic energy increases; Potential energy decreases.", correct: true, why: R`Coulomb potential energy $E_p \propto \dfrac{q_+ q_-}{r}$ is negative and gets more negative as $r$ shrinks. Total energy is conserved, so the drop in $E_p$ shows up as kinetic energy (the ions speed up).` },
          { text: "(B) Kinetic energy decreases; Potential energy increases.", correct: false, why: R`That is what happens when the ions are pulled <em>apart</em>.` },
          { text: "(C) Kinetic energy and Potential energy both increase.", correct: false, why: R`Would create energy from nothing.` },
          { text: "(D) Kinetic energy and Potential energy both decrease.", correct: false, why: R`The ions start at rest and speed up, so KE rises.` },
          { text: "(E) Kinetic energy increases; Potential energy remains constant.", correct: false, why: R`$E_p$ depends on the separation $r$, which is changing.` },
        ],
      },
      {
        n: 4, points: 1, type: "single", src: "Exam Q4",
        prompt: R`Consider the following properties of a substance: Mass, volume, density, and boiling point. Among these four, name all <u>extensive</u> properties.`,
        options: [
          { text: "(A) Mass and volume.", correct: true, why: R`Extensive properties scale with the amount of sample: double the sample, double the mass and volume.` },
          { text: "(B) Mass, density, and boiling point.", correct: false, why: R`Density and boiling point are intensive (independent of amount).` },
          { text: "(C) Density and boiling point.", correct: false, why: R`These are the two intensive properties. Density = mass/volume, a ratio of two extensive quantities.` },
          { text: "(D) Boiling point only.", correct: false, why: R`Boiling point is intensive.` },
          { text: "(E) All of them.", correct: false, why: R`Density and boiling point do not depend on the amount.` },
        ],
      },
      {
        n: 5, points: 1, type: "single", src: "Exam Q5",
        prompt: R`Which pair of symbols represents isotopes? X and Y stand for atomic symbols, which may be the same or different within each given pair.`,
        options: [
          { text: R`(A) $^{3}_{2}\mathrm{X}$ and $^{3}_{1}\mathrm{Y}$`, correct: false, why: R`Different atomic numbers (2 vs 1): different elements with the same mass number (isobars).` },
          { text: R`(B) $^{4}_{2}\mathrm{X}$ and $^{3}_{2}\mathrm{Y}$`, correct: true, why: R`Same atomic number $Z = 2$ (same element, so X = Y = He), different mass numbers (4 vs 3): $^4$He and $^3$He are isotopes.` },
          { text: R`(C) $^{4}_{2}\mathrm{X}$ and $^{2}_{4}\mathrm{Y}$`, correct: false, why: R`Different $Z$ (2 vs 4), and $^{2}_{4}\mathrm{Y}$ is impossible: the mass number can't be smaller than the number of protons.` },
          { text: "(D) All of the above", correct: false, why: R`Only (B) has the same $Z$.` },
          { text: "(E) None of the above", correct: false, why: R`(B) is a valid isotope pair.` },
        ],
      },

      // ===================================================== Isotopes and atomic weight (6–7)
      {
        n: 6, points: 1, type: "single", src: "Exam Q6",
        prompt: R`A certain element (let's call it X) has two naturally occurring isotopes:<span class="eq">$^{39}\mathrm{X}$ (39.0 a.m.u.) &nbsp;&nbsp; and &nbsp;&nbsp; $^{41}\mathrm{X}$ (41.0 a.m.u.).</span>In a galaxy far away, on the beautiful Earth-like planet Genchemia the natural abundance of $^{39}\mathrm{X}$ is 90.0%. What is the atomic weight of X according to the Periodic Table of the Elements displayed in the Chemistry classroom at Grand Genchemia University?`,
        options: [
          { text: "(A) 40.9 a.m.u.", correct: false, why: R`Abundances swapped: that would need 90% $^{41}$X.` },
          { text: "(B) 40.8 a.m.u.", correct: false, why: R`Not a weighted average of these data.` },
          { text: "(C) 40.0 a.m.u.", correct: false, why: R`The plain average, which assumes 50/50.` },
          { text: "(D) 39.2 a.m.u.", correct: true, why: R`$0.900(39.0) + 0.100(41.0) = 35.1 + 4.10 = 39.2$ a.m.u. The average sits close to the dominant isotope.` },
          { text: "(E) 39.1 a.m.u.", correct: false, why: R`That is potassium's weight on <em>our</em> periodic table, not the Genchemia value.` },
        ],
      },
      {
        n: 7, points: 1, type: "single", src: "Exam Q7",
        prompt: R`Boron (B) naturally occurs as a mixture of two stable isotopes: $^{10}$B (mass 10.0 a.m.u.) and $^{11}$B (mass 11.0 a.m.u.). What are the relative abundances of $^{10}$B and $^{11}$B, if the atomic weight of Boron in 10.8 a.m.u.?`,
        options: [
          { text: "(A) 10% and 90%", correct: false, why: R`Gives $0.1(10) + 0.9(11) = 10.9$.` },
          { text: "(B) 20% and 80%", correct: true, why: R`Let $x$ = fraction of $^{10}$B: $10.0x + 11.0(1-x) = 10.8 \Rightarrow x = 0.20$. So 20% $^{10}$B, 80% $^{11}$B.` },
          { text: "(C) 50% and 50%", correct: false, why: R`Gives 10.5.` },
          { text: "(D) 80% and 20%", correct: false, why: R`Swapped: gives 10.2.` },
          { text: "(E) 90% and 10%", correct: false, why: R`Gives 10.1.` },
        ],
      },

      // ===================================================== Formulas and composition (8–10)
      {
        n: 8, points: 1, type: "single", src: "Exam Q8", refs: ["pt"],
        prompt: R`An 88 g sample of a compound contains 64 g of Oxygen and 24 g of Carbon. What is the empirical formula of the compound?`,
        options: [
          { text: R`(A) $\ce{CO}$`, correct: false, why: R`Would need a 1:1 mole ratio; here O:C is 4:2.` },
          { text: R`(B) $\ce{C2O}$`, correct: false, why: R`Ratio inverted.` },
          { text: R`(C) $\ce{CO2}$`, correct: true, why: R`C: $24/12.01 = 2.0$ mol. O: $64/16.00 = 4.0$ mol. Ratio C:O $= 1:2$, so $\ce{CO2}$ (and 88 g is exactly 2 mol of $\ce{CO2}$).` },
          { text: R`(D) $\ce{CO3}$`, correct: false, why: R`Would need 3 mol O per mol C.` },
          { text: R`(E) $\ce{C2O3}$`, correct: false, why: R`Ratio 2:3, not 1:2.` },
        ],
      },
      {
        n: 9, points: 1, type: "single", src: "Exam Q9",
        prompt: R`The molecular formula of biacetyl is $\ce{C4H6O2}$. What is its empirical formula?`,
        options: [
          { text: R`(A) $\ce{CHO}$`, correct: false, why: R`Ratio 1:1:1; biacetyl's is 4:6:2 = 2:3:1.` },
          { text: R`(B) $\ce{C4H6O2}$`, correct: false, why: R`That is the molecular formula; all subscripts share a factor of 2.` },
          { text: R`(C) $\ce{C2H3O}$`, correct: true, why: R`Divide every subscript by their greatest common factor, 2: $\ce{C4H6O2} \to \ce{C2H3O}$.` },
          { text: R`(D) $\ce{CH3O2}$`, correct: false, why: R`Not proportional to 4:6:2.` },
          { text: "(E) More information is needed to determine the empirical formula.", correct: false, why: R`The molecular formula always fixes the empirical formula (the reverse needs the molar mass).` },
        ],
      },
      {
        n: 10, points: 1, type: "single", src: "Exam Q10", refs: ["pt"],
        prompt: R`What is the percent by mass of carbon in biacetyl? Molecular formula: $\ce{C4H6O2}$.`,
        options: [
          { text: "(A) 7.0%", correct: false, why: R`That is roughly the hydrogen percent ($6.05/86.09 = 7.0\%$).` },
          { text: "(B) 37%", correct: false, why: R`That is roughly the oxygen percent ($32.00/86.09 = 37\%$).` },
          { text: "(C) 41%", correct: false, why: R`Not a mass fraction of this formula.` },
          { text: "(D) 56%", correct: true, why: R`$M = 4(12.01) + 6(1.008) + 2(16.00) = 86.09$ g/mol. $\%\mathrm{C} = 48.04/86.09 = 55.8\% \approx 56\%$.` },
          { text: "(E) 100%", correct: false, why: R`Only a pure-carbon substance is 100% C.` },
        ],
      },

      // ===================================================== Atoms, ions, periodic table (11–15)
      {
        n: 11, points: 1, type: "single", src: "Exam Q11", refs: ["pt"],
        prompt: R`<em>In questions 11–12, consider $^{81}$Br, an isotope of Bromine.</em><br>How many electrons does an atom of $^{81}$Br have?`,
        options: [
          { text: "(A) 35 electrons", correct: true, why: R`Br has $Z = 35$. A neutral atom has as many electrons as protons: 35.` },
          { text: "(B) 44 electrons", correct: false, why: R`44 is not a count in $^{81}$Br.` },
          { text: "(C) 46 electrons", correct: false, why: R`That is the neutron count, $81 - 35$.` },
          { text: "(D) 79 electrons", correct: false, why: R`79 is the other isotope's mass number.` },
          { text: "(E) 81 electrons", correct: false, why: R`That is the mass number (protons + neutrons).` },
        ],
      },
      {
        n: 12, points: 1, type: "single", src: "Exam Q12", refs: ["pt"],
        prompt: R`How many neutrons does an atom of $^{81}$Br have?`,
        options: [
          { text: "(A) 35 neutrons", correct: false, why: R`That is the proton (and electron) count.` },
          { text: "(B) 44 neutrons", correct: false, why: R`$79 - 35 = 44$ is for $^{79}$Br.` },
          { text: "(C) 46 neutrons", correct: true, why: R`Neutrons $= A - Z = 81 - 35 = 46$.` },
          { text: "(D) 79 neutrons", correct: false, why: R`Not $A - Z$.` },
          { text: "(E) 81 neutrons", correct: false, why: R`81 is the mass number, protons + neutrons.` },
        ],
      },
      {
        n: 13, points: 1, type: "single", src: "Exam Q13",
        prompt: R`How many electrons does a $\ce{CH4+}$ molecular cation have?`,
        options: [
          { text: "(A) 6 electrons", correct: false, why: R`Carbon's electrons only.` },
          { text: "(B) 9 electrons", correct: true, why: R`Neutral $\ce{CH4}$: $6 + 4(1) = 10$ electrons. The $+1$ charge means one electron removed: 9.` },
          { text: "(C) 10 electrons", correct: false, why: R`That is neutral $\ce{CH4}$; the cation has lost one.` },
          { text: "(D) 15 electrons", correct: false, why: R`Not a sum that fits this ion.` },
          { text: "(E) 16 electrons", correct: false, why: R`That is roughly the mass number of $\ce{CH4}$, not an electron count.` },
        ],
      },
      {
        n: 14, points: 1, type: "single", src: "Exam Q14", refs: ["pt"],
        prompt: R`Which of the following elements has chemical properties most similar to Oxygen?`,
        options: [
          { text: "(A) Os", correct: false, why: R`Osmium is a transition metal; the symbol only starts with O.` },
          { text: "(B) N", correct: false, why: R`Neighbor in the same period (group 5A), not the same group.` },
          { text: "(C) F", correct: false, why: R`Neighbor in the same period (group 7A).` },
          { text: "(D) Si", correct: false, why: R`Group 4A.` },
          { text: "(E) S", correct: true, why: R`Sulfur is directly below O in group 6A: same valence configuration ($ns^2np^4$), so similar chemistry (e.g. forms $\ce{S^2-}$ like $\ce{O^2-}$, $\ce{H2S}$ like $\ce{H2O}$).` },
        ],
      },
      {
        n: 15, points: 1, type: "single", src: "Exam Q15", refs: ["pt"],
        prompt: R`Consider three gas samples.<br>The first sample is 40.0 g of pure argon (Ar). The second is 44.0 g of carbon dioxide ($\ce{CO2}$). The third is 16.0 g of methane ($\ce{CH4}$).<br>Arrange these samples in the order of increasing number of <u>atoms</u> (not molecules).`,
        options: [
          { text: R`(A) Ar < $\ce{CO2}$ < $\ce{CH4}$`, correct: true, why: R`Each sample is ~1.00 mol of particles (40.0/39.95, 44.0/44.01, 16.0/16.04). Atoms per particle: Ar 1, $\ce{CO2}$ 3, $\ce{CH4}$ 5. So 1 < 3 < 5 mol of atoms.` },
          { text: R`(B) $\ce{CH4}$ < $\ce{CO2}$ < Ar`, correct: false, why: R`Reversed: ordered by mass, not by atoms.` },
          { text: R`(C) $\ce{CO2}$ < Ar < $\ce{CH4}$`, correct: false, why: R`$\ce{CO2}$ has 3 atoms per molecule, Ar has 1.` },
          { text: R`(D) $\ce{CO2}$ < $\ce{CH4}$ < Ar`, correct: false, why: R`Ar has the fewest atoms.` },
          { text: R`(E) $\ce{CH4}$ < Ar < $\ce{CO2}$`, correct: false, why: R`$\ce{CH4}$ has the most atoms (5 per molecule).` },
        ],
      },

      // ===================================================== The mole and measurement (16–18)
      {
        n: 16, points: 1, type: "single", src: "Exam Q16",
        prompt: R`How many electrons are in 2.0 mol of $\ce{NH3}$?`,
        options: [
          { text: "(A) 10", correct: false, why: R`Electrons in one molecule, not in 2.0 mol.` },
          { text: "(B) 20", correct: false, why: R`$10 \times 2$, but moles were not converted to a count.` },
          { text: R`(C) $6.0\times10^{23}$`, correct: false, why: R`About one mole of things.` },
          { text: R`(D) $6.0\times10^{24}$`, correct: false, why: R`That is 10 mol of electrons: dropped the factor of 2.` },
          { text: R`(E) $1.2\times10^{25}$`, correct: true, why: R`$\ce{NH3}$ has $7 + 3 = 10$ electrons. $2.0\ \text{mol} \times 10 \times 6.022\times10^{23} = 1.2\times10^{25}$ electrons.` },
        ],
      },
      {
        n: 17, points: 1, type: "single", src: "Exam Q17",
        prompt: R`Imagine a chain made of 1 mole of copper atoms arranged single-file along a straight line. Using the atomic radius of copper $R = 1.3$ Å, calculate the length $L$ of this chain and compare it to the following characteristic lengths:<table class="mini"><tr><td>Size of a speck of dust:</td><td>$L_1 = 1$ mm</td></tr><tr><td>Length of the Golden Gate bridge:</td><td>$L_2 = 2.7$ km</td></tr><tr><td>Distance from Earth to the Sun:</td><td>$L_3 = 150{,}000{,}000$ km</td></tr><tr><td>Distance from Earth to Alpha Centauri:</td><td>$L_4 = 4.2$ light years $= 4.1\times10^{13}$ km</td></tr></table>`,
        figure: { img: "img/q17_chain.png", alt: "A row of touching spheres of diameter 2R, total length L" },
        prompt2: "Where does the one-mole atomic copper chain fall relative to these vastly different scales?",
        options: [
          { text: R`(A) $L < L_1$`, correct: false, why: R`Far too short; $L \approx 1.6\times10^{11}$ km.` },
          { text: R`(B) $L_1 < L < L_2$`, correct: false, why: R`Far too short.` },
          { text: R`(C) $L_2 < L < L_3$`, correct: false, why: R`$L$ is about 1000× the Earth–Sun distance.` },
          { text: R`(D) $L_3 < L < L_4$`, correct: true, why: R`Each atom adds $2R = 2.6\ \text{Å} = 2.6\times10^{-10}$ m. $L = 6.022\times10^{23} \times 2.6\times10^{-10}\ \text{m} = 1.57\times10^{14}\ \text{m} = 1.6\times10^{11}$ km. That is ~1000× $L_3$ but ~$4\times10^{-3}$ of $L_4$.` },
          { text: R`(E) $L > L_4$`, correct: false, why: R`$1.6\times10^{11}$ km $< 4.1\times10^{13}$ km.` },
        ],
      },
      {
        n: 18, points: 1, type: "single", src: "Exam Q18",
        prompt: R`A researcher takes a beaker initially containing 2.0 mol of $\ce{H2O}(\ell)$ and pours out 10. mL of the liquid. How many mL of water remains in the beaker? Choose the result with the appropriate number of significant figures. The density of liquid water is 1.00 g/mL.`,
        options: [
          { text: "(A) 26 mL", correct: true, why: R`$2.0\ \text{mol} \times 18.02\ \text{g/mol} = 36$ g (2 sig figs) $= 36$ mL. $36 - 10. = 26$ mL. Subtraction keeps the fewest decimal places: both are known to the ones place, so 26 mL.` },
          { text: "(B) 26.0 mL", correct: false, why: R`Right value, but 36 mL is only known to the ones place, so no tenths digit.` },
          { text: "(C) 30 mL", correct: false, why: R`Over-rounded (and "30" with no decimal point is ambiguous).` },
          { text: "(D) 30. mL", correct: false, why: R`Wrong value.` },
          { text: "(E) 30.0 mL", correct: false, why: R`Wrong value and too many sig figs.` },
        ],
      },

      // ===================================================== Stoichiometry (19–23)
      {
        n: 19, points: 1, type: "single", src: "Exam Q19",
        prompt: R`<em>In questions 19–20 consider the reaction of nitrogen with hydrogen yielding ammonia ($\ce{NH3}$):</em><span class="eq">$\ce{N2 + 3H2 -> 2NH3}$</span><em>Assume you start with 5.0 mol of $\ce{N2}$ and 6.0 mol of $\ce{H2}$.</em><br>How many moles of $\ce{N2}$, $\ce{H2}$, and $\ce{NH3}$ will be present in the reaction vessel at the end of the reaction (assuming it goes to completion)?`,
        options: [
          { text: R`(A) $\ce{N2}$ 0.0, $\ce{H2}$ 0.0, $\ce{NH3}$ 6.0`, correct: false, why: R`The reactants are not in the 1:3 ratio, so both can't run out.` },
          { text: R`(B) $\ce{N2}$ 3.0, $\ce{H2}$ 0.0, $\ce{NH3}$ 4.0`, correct: true, why: R`$\ce{H2}$ is limiting: 6.0 mol $\ce{H2}$ needs only 2.0 mol $\ce{N2}$ and gives $6.0 \times \tfrac{2}{3} = 4.0$ mol $\ce{NH3}$. $\ce{N2}$ left: $5.0 - 2.0 = 3.0$ mol.` },
          { text: R`(C) $\ce{N2}$ 0.0, $\ce{H2}$ 2.0, $\ce{NH3}$ 6.0`, correct: false, why: R`Would need 15 mol $\ce{H2}$ to use up all 5.0 mol $\ce{N2}$.` },
          { text: R`(D) $\ce{N2}$ 2.0, $\ce{H2}$ 2.0, $\ce{NH3}$ 4.0`, correct: false, why: R`2.0 is the $\ce{N2}$ <em>consumed</em>, not left; and all $\ce{H2}$ is used.` },
          { text: R`(E) $\ce{N2}$ 3.0, $\ce{H2}$ 0.0, $\ce{NH3}$ 2.0`, correct: false, why: R`Forgot the 2 in front of $\ce{NH3}$: 2.0 mol $\ce{N2}$ gives 4.0 mol $\ce{NH3}$.` },
        ],
      },
      {
        n: 20, points: 1, type: "single", src: "Exam Q20", refs: ["pt"],
        prompt: R`How many grams of $\ce{NH3}$ will the above reaction produce <strong>assuming a 75% yield</strong>?`,
        options: [
          { text: "(A) 34 g", correct: false, why: R`That is 2.0 mol, the moles of $\ce{N2}$ consumed.` },
          { text: "(B) 51 g", correct: true, why: R`Theoretical: $4.0\ \text{mol} \times 17.03\ \text{g/mol} = 68.1$ g. Actual: $0.75 \times 68.1 = 51$ g.` },
          { text: "(C) 68 g", correct: false, why: R`The 100% (theoretical) yield.` },
          { text: "(D) 77 g", correct: false, why: R`Not consistent with 4.0 mol × 75%.` },
          { text: "(E) 102 g", correct: false, why: R`6.0 mol $\ce{NH3}$: ignores the limiting reactant.` },
        ],
      },
      {
        n: 21, points: 1, type: "single", src: "Exam Q21", refs: ["pt"],
        prompt: R`You start the reaction $\ce{2NO + O2 -> 2NO2}$ with 60. g of NO and 40. g of $\ce{O2}$. How many grams of $\ce{NO2}$ can you make?`,
        options: [
          { text: "(A) 46 g", correct: false, why: R`1.0 mol $\ce{NO2}$: forgot the 2:2 ratio.` },
          { text: "(B) 60 g", correct: false, why: R`Mass of NO, not of product.` },
          { text: "(C) 69 g", correct: false, why: R`Not from either reactant.` },
          { text: "(D) 92 g", correct: true, why: R`NO: $60./30.01 = 2.0$ mol, needs 1.0 mol $\ce{O2}$; $\ce{O2}$ on hand: $40./32.00 = 1.25$ mol, so NO is limiting. $2.0$ mol NO → $2.0$ mol $\ce{NO2} \times 46.01 = 92$ g.` },
          { text: "(E) 100 g", correct: false, why: R`Total mass of reactants; the excess $\ce{O2}$ (8 g) doesn't react.` },
        ],
      },
      {
        n: 22, points: 1, type: "single", src: "Exam Q22", refs: ["pt"],
        prompt: R`The empirical formula of a hydrocarbon compound is $\ce{CH4}$. What is the mass percent of hydrogen in this compound?`,
        options: [
          { text: "(A) 20.%", correct: false, why: R`That is the atom fraction of C (1 of 5 atoms).` },
          { text: "(B) 25%", correct: true, why: R`$4(1.008)/16.04 = 4.03/16.04 = 25\%$.` },
          { text: "(C) 75%", correct: false, why: R`That is the mass percent of C.` },
          { text: "(D) 80.%", correct: false, why: R`That is the atom fraction of H (4 of 5).` },
          { text: "(E) 88%", correct: false, why: R`Not a fraction of $\ce{CH4}$.` },
        ],
      },
      {
        n: 23, points: 1, type: "single", src: "Exam Q23",
        prompt: R`Use any method of your choosing to balance the reaction:<span class="eq">$\underline{\quad}\ \ce{FeS} + \underline{\quad}\ \ce{O2 ->} \underline{\quad}\ \ce{Fe2O3} + \underline{\quad}\ \ce{SO2}$</span>When the reaction is balanced using the smallest whole numbers, what is the final balancing coefficient in front of $\ce{O2}$?`,
        options: [
          { text: "(A) 3", correct: false, why: R`Doesn't balance O.` },
          { text: "(B) 5", correct: false, why: R`Doesn't balance O.` },
          { text: "(C) 7", correct: true, why: R`$\ce{4FeS + 7O2 -> 2Fe2O3 + 4SO2}$. Fe: 4 = 4; S: 4 = 4; O: 14 = 6 + 8.` },
          { text: "(D) 13", correct: false, why: R`Doesn't balance O.` },
          { text: "(E) 17", correct: false, why: R`Doesn't balance O.` },
        ],
      },

      // ===================================================== Aqueous chemistry, redox (24–29)
      {
        n: 24, points: 1, type: "single", src: "Exam Q24",
        prompt: R`What is the formula of Iron(III) oxide?`,
        options: [
          { text: R`(A) $\ce{FeO}$`, correct: false, why: R`Iron(II) oxide: $\ce{Fe^2+}$ with $\ce{O^2-}$.` },
          { text: R`(B) $\ce{FeO2}$`, correct: false, why: R`Would need $\ce{Fe^4+}$.` },
          { text: R`(C) $\ce{Fe2O}$`, correct: false, why: R`Would need $\ce{Fe+}$.` },
          { text: R`(D) $\ce{Fe2O3}$`, correct: true, why: R`$\ce{Fe^3+}$ and $\ce{O^2-}$: charges cancel with 2 Fe ($+6$) and 3 O ($-6$).` },
          { text: R`(E) $\ce{Fe3O2}$`, correct: false, why: R`$3(+3) + 2(-2) = +5$, not neutral.` },
        ],
      },
      {
        n: 25, points: 1, type: "single", src: "Exam Q25", refs: ["sol"],
        prompt: R`An aqueous solution of $\ce{AgNO3}$ is combined with an aqueous solution of NaCl. Which of the following is the outcome?`,
        options: [
          { text: "(A) No precipitate is observed.", correct: false, why: R`Chlorides are soluble <em>except</em> with $\ce{Ag+}$, $\ce{Hg2^2+}$, $\ce{Pb^2+}$ (Table 4.1).` },
          { text: R`(B) $\ce{NaNO3}(s)$ precipitate forms.`, correct: false, why: R`Nitrates are always soluble.` },
          { text: R`(C) $\ce{AgCl}(s)$ precipitate forms.`, correct: true, why: R`Net ionic: $\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$. AgCl is the listed exception for chlorides; $\ce{Na+}$ and $\ce{NO3-}$ stay as spectators.` },
          { text: R`(D) $\ce{AgCl2}(s)$ precipitate forms.`, correct: false, why: R`Silver is $\ce{Ag+}$, so the formula is AgCl.` },
          { text: R`(E) Precipitate forms, containing both $\ce{NaNO3}(s)$ and $\ce{AgCl2}(s)$.`, correct: false, why: R`$\ce{NaNO3}$ is soluble and $\ce{AgCl2}$ is the wrong formula.` },
        ],
      },
      {
        n: 26, points: 1, type: "single", src: "Exam Q26",
        prompt: R`What is the oxidation number of Sulfur in $\ce{H2SO4}$?`,
        options: [
          { text: R`(A) $-2$`, correct: false, why: R`S is $-2$ in sulfides ($\ce{H2S}$), not here.` },
          { text: R`(B) $+2$`, correct: false, why: R`Doesn't make the sum zero.` },
          { text: R`(C) $+4$`, correct: false, why: R`That is S in $\ce{SO2}$ or $\ce{H2SO3}$.` },
          { text: R`(D) $+6$`, correct: true, why: R`$2(+1) + x + 4(-2) = 0 \Rightarrow x = +6$.` },
          { text: R`(E) $+8$`, correct: false, why: R`Exceeds sulfur's 6 valence electrons.` },
        ],
      },
      {
        n: 27, points: 1, type: "single", src: "Exam Q27",
        prompt: R`What is the oxidation state of Nitrogen in $\ce{NO3-}$, the nitrate ion?`,
        options: [
          { text: R`(A) $-3$`, correct: false, why: R`N is $-3$ in $\ce{NH3}$.` },
          { text: R`(B) $-1$`, correct: false, why: R`That is the ion's overall charge, not N's oxidation state.` },
          { text: "(C) 0", correct: false, why: R`N is 0 in $\ce{N2}$.` },
          { text: R`(D) $+3$`, correct: false, why: R`That is N in nitrite, $\ce{NO2-}$.` },
          { text: R`(E) $+5$`, correct: true, why: R`$x + 3(-2) = -1 \Rightarrow x = +5$.` },
        ],
      },
      {
        n: 28, points: 1, type: "single", src: "Exam Q28",
        prompt: R`Consider the reaction: $\ce{Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)}$<br>Which one of the following statements is the correct description of the oxidation and/or reduction processes in this reaction?`,
        options: [
          { text: "(A) Mg is oxidized; H is reduced; Cl is neither reduced nor oxidized.", correct: true, why: R`Mg: $0 \to +2$ (oxidized). H: $+1 \to 0$ (reduced). Cl: $-1 \to -1$ (spectator).` },
          { text: "(B) Mg is reduced; H is oxidized; Cl is neither reduced nor oxidized.", correct: false, why: R`Directions swapped: Mg loses electrons.` },
          { text: "(C) Mg is reduced; H is oxidized; Cl is reduced.", correct: false, why: R`Mg is oxidized and Cl stays at $-1$.` },
          { text: "(D) Mg is oxidized; H is reduced; Cl is reduced.", correct: false, why: R`Cl is $-1$ in both HCl and $\ce{MgCl2}$.` },
          { text: "(E) Mg is oxidized; H is reduced; Cl is oxidized.", correct: false, why: R`Cl does not change oxidation state.` },
        ],
      },
      {
        n: 29, points: 1, type: "single", src: "Exam Q29",
        prompt: R`How many milliliters of 0.10 $M$ $\ce{H2SO4}$ are needed to completely neutralize 45 mL of 0.20 $M$ NaOH solution? The balanced reaction equation is given below.<span class="eq">$\ce{H2SO4 + 2NaOH -> Na2SO4 + 2H2O}$</span>`,
        options: [
          { text: "(A) 45 mL", correct: true, why: R`NaOH: $0.045\ \text{L} \times 0.20\ M = 9.0\times10^{-3}$ mol. $\ce{H2SO4}$ needed: half, $4.5\times10^{-3}$ mol. Volume: $4.5\times10^{-3}/0.10 = 0.045$ L $= 45$ mL.` },
          { text: "(B) 90 mL", correct: false, why: R`Forgot the 1:2 ratio (treated it as 1:1).` },
          { text: "(C) 120 mL", correct: false, why: R`Not from these numbers.` },
          { text: "(D) 160 mL", correct: false, why: R`Not from these numbers.` },
          { text: "(E) 180 mL", correct: false, why: R`Used the ratio upside down (2 acid per base).` },
        ],
      },
    ],
  };
  // every question without its own refs gets the page-1 drawer (constants + periodic table)
  window.QUIZ.questions.forEach((q) => { if (!q.refs) q.refs = ["pt"]; });
})();

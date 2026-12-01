/* ACS Exams General Chemistry Study Guide — Chapter 1: Atomic Structure (guide pp. 15–23).
 * PERSONAL STUDY COPY of purchased material: question stems and options transcribed from photos of
 * the guide; keys from the guide's answer page (p. 23), every one re-derived. Explanations are
 * written fresh for this site — the guide's own "Thinking it Through" text is not reproduced.
 *
 * SQ-1 and PQ-16 figures are redrawn as SVG (img/), with the particle counts read from the guide's
 * figures. The periodic-table drawer reuses the CHEM 181 Mid-term 1 reference page (the guide's own
 * data sheet, p. 11, was not photographed).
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

  window.QUIZ = {
    id: "chem181-acs-ch01-atomic-structure",
    course: "CHEM 181 · ACS study guide",
    title: "ACS Ch. 1 — Atomic Structure (SQ 1–9, PQ 1–30)",
    scoring: "39 single-answer questions, 1 point each, all or nothing. SQ = the guide's worked study questions; PQ = its practice set.",
    toolsNote: R`Nuclide symbol $^{A}_{Z}\mathrm{X}$: $Z$ = protons, $A$ = protons + neutrons, electrons $= Z - \text{charge}$. Average atomic mass $= \sum_i f_i\, m_i$ with $\sum_i f_i = 1$. The periodic table opens from the drawer under the questions that need it.`,
    refs: {
      pt: { label: "Periodic table (CHEM 181 exam reference page)", img: "img/ref_periodic_table.png", alt: "Periodic table with atomic numbers and atomic weights" },
    },
    questions: [
      // ===================================================== Study questions (SQ-1 .. SQ-9)
      Q(sq(1, C), {
        prompt: R`Using the models of particles below, which are isotopes of the same element?`,
        figure: { img: "img/sq01_particles.svg", alt: "Key: small black dot = electron, gray circle = neutron, open circle = proton. Particle 1: 3 protons, 3 neutrons, 3 electrons. Particle 2: 3 protons, 3 neutrons, 2 electrons. Particle 3: 3 protons, 4 neutrons, 3 electrons. Particle 4: 4 protons, 2 neutrons, 2 electrons." },
        options: [
          { text: "(A) particle 1 and particle 2", correct: false, why: R`Same protons <em>and</em> same neutrons: same isotope. They differ only in electrons (2 is an ion of 1).` },
          { text: "(B) particle 1 and particle 3", correct: true, why: R`Both have 3 protons (same element) but 3 vs 4 neutrons (different mass numbers): isotopes. Electrons don't enter the definition.` },
          { text: "(C) particle 2 and particle 4", correct: false, why: R`Different proton counts: different elements.` },
          { text: "(D) particle 3 and particle 4", correct: false, why: R`Different proton counts: different elements.` },
        ],
      }),
      Q(sq(2), {
        prompt: R`An atom of strontium-90, $^{90}_{38}\mathrm{Sr}$, contains`,
        options: [
          { text: "(A) 38 electrons, 38 protons, 52 neutrons.", correct: true, why: R`$Z = 38$ protons; neutral atom, so 38 electrons; neutrons $= 90 - 38 = 52$.` },
          { text: "(B) 38 electrons, 38 protons, 90 neutrons.", correct: false, why: R`90 is the mass number (protons + neutrons), not the neutron count.` },
          { text: "(C) 52 electrons, 52 protons, 38 neutrons.", correct: false, why: R`Protons and neutrons swapped.` },
          { text: "(D) 52 electrons, 38 protons, 38 neutrons.", correct: false, why: R`A neutral atom has electrons = protons.` },
        ],
      }),
      Q(sq(3), {
        prompt: R`What is the atomic number for an ion that has a charge of +1 and contains 18 electrons?`,
        options: [
          { text: "(A) 17", correct: false, why: R`17 protons with 18 electrons gives a $-1$ ion.` },
          { text: "(B) 18", correct: false, why: R`Equal protons and electrons: neutral.` },
          { text: "(C) 19", correct: true, why: R`Charge = protons − electrons: $Z - 18 = +1 \Rightarrow Z = 19$ ($\ce{K+}$).` },
          { text: "(D) 20", correct: false, why: R`20 protons, 18 electrons: $+2$ ($\ce{Ca^2+}$).` },
        ],
      }),
      Q(sq(4), {
        prompt: R`How many protons ($p^+$), neutrons ($n^0$), and electrons ($e^-$) are present in $^{47}_{22}\mathrm{Ti}^{3+}$?`,
        options: [
          { text: R`(A) 22 $p^+$, 25 $n^0$, 19 $e^-$`, correct: true, why: R`$p = Z = 22$; $n = 47 - 22 = 25$; $e = 22 - 3 = 19$ (a $3+$ ion has lost three electrons).` },
          { text: R`(B) 22 $p^+$, 25 $n^0$, 25 $e^-$`, correct: false, why: R`Added three electrons instead of removing them.` },
          { text: R`(C) 25 $p^+$, 22 $n^0$, 19 $e^-$`, correct: false, why: R`Protons and neutrons swapped.` },
          { text: R`(D) 25 $p^+$, 22 $n^0$, 25 $e^-$`, correct: false, why: R`Protons/neutrons swapped and the charge applied backwards.` },
        ],
      }),
      Q(sq(5), {
        refs: ["pt"],
        prompt: R`Chlorine occurs naturally as a mixture of two isotopes with atomic masses of 34.97 amu and 36.97 amu. What are the relative abundances of these isotopes?`,
        options: [
          { text: "(A) 24% and 76%", correct: false, why: R`Swapped: this would put the average near 36.5, not 35.45.` },
          { text: "(B) 50% and 50%", correct: false, why: R`Gives the plain average, 35.97.` },
          { text: "(C) 76% and 24%", correct: true, why: R`From the table, Cl $= 35.45$. With $x$ = fraction of $^{35}$Cl: $34.97x + 36.97(1-x) = 35.45 \Rightarrow x = \dfrac{36.97 - 35.45}{36.97 - 34.97} = 0.76$.` },
          { text: "(D) 95% and 5%", correct: false, why: R`Gives 35.07.` },
        ],
      }),
      Q(sq(6, C), {
        refs: ["pt"],
        prompt: R`The element thallium, Tl, has two stable isotopes, $^{203}$Tl and $^{205}$Tl. Which statement correctly describes the relationship between the relative abundances of these two isotopes?`,
        options: [
          { text: R`(A) % abundance of $^{203}$Tl > % abundance of $^{205}$Tl`, correct: false, why: R`Then the average would be below 204.` },
          { text: R`(B) % abundance of $^{203}$Tl = % abundance of $^{205}$Tl`, correct: false, why: R`Then the average would be about 204.0.` },
          { text: R`(C) % abundance of $^{203}$Tl < % abundance of $^{205}$Tl`, correct: true, why: R`Tl $= 204.4$ on the table, above the midpoint (204), so the heavier isotope dominates. No arithmetic needed.` },
          { text: "(D) Not enough information is provided to determine the relationship.", correct: false, why: R`The periodic-table average plus "only two isotopes" is enough.` },
        ],
      }),
      Q(sq(7), {
        refs: ["pt"],
        prompt: R`Which group number contains the most diatomic molecular elements?`,
        options: [
          { text: "(A) Group 1", correct: false, why: R`Only $\ce{H2}$.` },
          { text: "(B) Group 16", correct: false, why: R`Only $\ce{O2}$.` },
          { text: "(C) Group 17", correct: true, why: R`The seven diatomic elements are $\ce{H2, N2, O2, F2, Cl2, Br2, I2}$; four are halogens (group 17).` },
          { text: "(D) Group 18", correct: false, why: R`Noble gases are monatomic.` },
        ],
      }),
      Q(sq(8), {
        refs: ["pt"],
        prompt: R`What is the classification of sulfur?`,
        options: [
          { text: "(A) metal", correct: false, why: R`Metals are left of the stair-step line.` },
          { text: "(B) metalloid", correct: false, why: R`The metalloids hug the line (B, Si, Ge, As, Sb, Te); S is above and right of it.` },
          { text: "(C) semiconductor", correct: false, why: R`A material property, not one of the element classes.` },
          { text: "(D) nonmetal", correct: true, why: R`S (period 3, group 16) sits above and right of the metal/nonmetal line.` },
        ],
      }),
      Q(sq(9), {
        prompt: R`If the formula of an ionic oxide of element X is $\ce{X2O3}$, what is the formula of the chloride of X?`,
        options: [
          { text: R`(A) $\ce{XCl3}$`, correct: true, why: R`Three $\ce{O^2-}$ = $-6$, split over two X: each X is $+3$. With $\ce{Cl-}$: $\ce{XCl3}$.` },
          { text: R`(B) $\ce{XCl}$`, correct: false, why: R`Would need $\ce{X+}$.` },
          { text: R`(C) $\ce{X3Cl}$`, correct: false, why: R`Subscripts misplaced: the count of Cl goes after Cl.` },
          { text: R`(D) $\ce{XCl6}$`, correct: false, why: R`That is the total $+6$ of two X ions, applied to one.` },
        ],
      }),

      // ===================================================== Practice questions (PQ-1 .. PQ-30)
      Q(pq(1), {
        prompt: R`Which term best describes the relation of hydrogen ($^1$H) to deuterium ($^2$H)?`,
        options: [
          { text: "(A) allotropes", correct: false, why: R`Allotropes are different structural forms of one element (O₂/O₃, diamond/graphite).` },
          { text: "(B) isomers", correct: false, why: R`Isomers are different compounds with the same molecular formula.` },
          { text: "(C) isotopes", correct: true, why: R`Same $Z = 1$, different mass numbers (1 vs 2: deuterium has one neutron).` },
          { text: "(D) polymers", correct: false, why: R`Long chains of repeating units.` },
        ],
      }),
      Q(pq(2), {
        prompt: R`Which pair represents isotopes?`,
        options: [
          { text: R`(A) $^{54}_{24}\mathrm{Cr}$ and $^{54}_{26}\mathrm{Fe}$`, correct: false, why: R`Same $A$, different $Z$: different elements.` },
          { text: R`(B) $^{235}_{92}\mathrm{U}$ and $^{238}_{92}\mathrm{U}$`, correct: true, why: R`Same $Z = 92$, different $A$.` },
          { text: R`(C) $^{116}_{48}\mathrm{Cd}$ and $^{116}_{50}\mathrm{Sn}$`, correct: false, why: R`Different elements.` },
          { text: R`(D) $^{239}_{93}\mathrm{Np}$ and $^{239}_{94}\mathrm{Pu}$`, correct: false, why: R`Different elements.` },
        ],
      }),
      Q(pq(3), {
        prompt: "A pair of isotopes has",
        options: [
          { text: "(A) the same number of protons and a different number of neutrons.", correct: true, why: R`The definition.` },
          { text: "(B) the same number of protons and neutrons but a different number of electrons.", correct: false, why: R`That describes an atom and its ion.` },
          { text: "(C) the same number of protons and the same number of neutrons.", correct: false, why: R`That is the same nuclide.` },
          { text: "(D) the same number of neutrons and the same number of electrons.", correct: false, why: R`Protons define the element; they must match.` },
        ],
      }),
      Q(pq(4), {
        prompt: R`How many neutrons are in $^{14}_{6}\mathrm{C}$?`,
        options: [
          { text: "(A) 6", correct: false, why: R`That is $Z$.` },
          { text: "(B) 7", correct: false, why: R`That is $^{13}$C's neutron count.` },
          { text: "(C) 8", correct: true, why: R`$14 - 6 = 8$.` },
          { text: "(D) 20", correct: false, why: R`$14 + 6$.` },
        ],
      }),
      Q(pq(5, C), {
        prompt: "In all neutral atoms, there are equal numbers of",
        options: [
          { text: "(A) protons and neutrons.", correct: false, why: R`True only for some light nuclei ($^{12}$C); heavy atoms have many more neutrons.` },
          { text: "(B) positrons and electrons.", correct: false, why: R`Atoms don't contain positrons.` },
          { text: "(C) neutrons and electrons.", correct: false, why: R`No rule ties these together.` },
          { text: "(D) electrons and protons.", correct: true, why: R`Neutral means the $+$ and $-$ charges cancel: electrons = protons.` },
        ],
      }),
      Q(pq(6), {
        refs: ["pt"],
        prompt: R`Which element is represented by $^{56}_{24}\mathrm{X}$?`,
        options: [
          { text: "(A) iron", correct: false, why: R`Fe is $Z = 26$ (its common isotope is mass 56: the trap).` },
          { text: "(B) germanium", correct: false, why: R`Ge is $Z = 32$.` },
          { text: "(C) barium", correct: false, why: R`Ba is $Z = 56$: matched the mass number instead of $Z$.` },
          { text: "(D) chromium", correct: true, why: R`The subscript, $Z = 24$, identifies the element: Cr.` },
        ],
      }),
      Q(pq(7, C), {
        prompt: "Which statement is true?",
        options: [
          { text: "(A) The nucleus of an atom contains neutrons and electrons.", correct: false, why: R`The nucleus holds protons and neutrons; electrons are outside.` },
          { text: "(B) The atomic number of an element is the number of protons in one atom.", correct: true, why: R`The definition of $Z$.` },
          { text: "(C) The mass number of an atom is the number of protons in the nucleus plus the number of electrons outside.", correct: false, why: R`Mass number = protons + <em>neutrons</em>.` },
          { text: "(D) The number of electrons outside the nucleus is the same as the number of neutrons in the nucleus.", correct: false, why: R`Electrons match protons (in a neutral atom), not neutrons.` },
        ],
      }),
      Q(pq(8), {
        refs: ["pt"],
        prompt: "Which atom has the most neutrons?",
        options: [
          { text: "(A) neon-20", correct: false, why: R`$20 - 10 = 10$.` },
          { text: "(B) phosphorous-32", correct: false, why: R`$32 - 15 = 17$.` },
          { text: "(C) chlorine-35", correct: false, why: R`$35 - 17 = 18$.` },
          { text: "(D) sulfur-35", correct: true, why: R`$35 - 16 = 19$, the most. Same mass number as Cl-35 but one fewer proton, so one more neutron.` },
        ],
      }),
      Q(pq(9), {
        prompt: R`How many neutrons are in $^{37}_{17}\mathrm{Cl}^-$?`,
        options: [
          { text: "(A) 17", correct: false, why: R`That is $Z$.` },
          { text: "(B) 20", correct: true, why: R`$37 - 17 = 20$. The charge changes electrons (18), never neutrons.` },
          { text: "(C) 21", correct: false, why: R`Let the $-1$ charge change the neutron count.` },
          { text: "(D) 37", correct: false, why: R`That is the mass number.` },
        ],
      }),
      Q(pq(10), {
        prompt: "Which pair of particles has the same number of electrons?",
        options: [
          { text: R`(A) $\ce{F-}$, $\ce{Mg^2+}$`, correct: true, why: R`$\ce{F-}$: $9 + 1 = 10$; $\ce{Mg^2+}$: $12 - 2 = 10$. Both isoelectronic with Ne.` },
          { text: "(B) Ne, Ar", correct: false, why: R`10 vs 18.` },
          { text: R`(C) $\ce{Br-}$, Se`, correct: false, why: R`36 vs 34.` },
          { text: R`(D) $\ce{Al^3+}$, $\ce{P^3-}$`, correct: false, why: R`10 vs 18.` },
        ],
      }),
      Q(pq(11), {
        refs: ["pt"],
        prompt: "Which ion has twenty-six electrons?",
        options: [
          { text: R`(A) $\ce{Cr^2+}$`, correct: false, why: R`$24 - 2 = 22$.` },
          { text: R`(B) $\ce{Fe^2+}$`, correct: false, why: R`$26 - 2 = 24$: neutral Fe has 26, the ion does not.` },
          { text: R`(C) $\ce{Ni^2+}$`, correct: true, why: R`$28 - 2 = 26$.` },
          { text: R`(D) $\ce{Cu^2+}$`, correct: false, why: R`$29 - 2 = 27$.` },
        ],
      }),
      Q(pq(12, C), {
        prompt: "A sodium ion differs from a sodium atom in that the sodium ion",
        options: [
          { text: "(A) has fewer electrons.", correct: true, why: R`$\ce{Na+}$ has 10 electrons, Na has 11; the nucleus is unchanged.` },
          { text: "(B) is an isotope of sodium.", correct: false, why: R`Isotopes differ in neutrons; ions differ in electrons.` },
          { text: "(C) exists only in solution.", correct: false, why: R`$\ce{Na+}$ is in solid NaCl and in the gas phase too.` },
          { text: "(D) has a negative charge on its nucleus.", correct: false, why: R`Every nucleus is positive; $\ce{Na+}$ is a cation.` },
        ],
      }),
      Q(pq(13), {
        prompt: "Which ion has the same number of electrons as an argon atom?",
        options: [
          { text: R`(A) $\ce{Mg^2+}$`, correct: false, why: R`10 electrons (like Ne).` },
          { text: R`(B) $\ce{Cl-}$`, correct: true, why: R`$17 + 1 = 18$, same as Ar.` },
          { text: "(C) Ne", correct: false, why: R`10 electrons, and it's an atom, not an ion.` },
          { text: R`(D) $\ce{Na+}$`, correct: false, why: R`10 electrons.` },
        ],
      }),
      Q(pq(14), {
        refs: ["pt"],
        prompt: R`Bromine has two naturally occurring isotopes. The most abundant isotope (50.69%) is $^{79}_{35}\mathrm{Br}$ of mass 78.9183 amu. What is the other isotope?`,
        options: [
          { text: R`(A) $^{79}_{36}\mathrm{Br}$`, correct: false, why: R`Br always has $Z = 35$; and the other isotope must be heavier.` },
          { text: R`(B) $^{81}_{36}\mathrm{Br}$`, correct: false, why: R`Right mass, wrong $Z$.` },
          { text: R`(C) $^{80}_{35}\mathrm{Br}$`, correct: false, why: R`The required mass is ~80.9, not 80.` },
          { text: R`(D) $^{81}_{35}\mathrm{Br}$`, correct: true, why: R`Br $= 79.90$: $m_2 = \dfrac{79.90 - 0.5069(78.9183)}{0.4931} = 80.9$ amu, so mass number 81, with $Z = 35$.` },
        ],
      }),
      Q(pq(15), {
        prompt: R`Two isotopes of hypothetical element X exist with abundances of 30.00% $^{100}$X and 70.00% $^{101}$X. what is the approximate atomic mass of X (in atomic units, amu)?`,
        options: [
          { text: "(A) 100.3", correct: false, why: R`Abundances swapped.` },
          { text: "(B) 100.5", correct: false, why: R`The 50/50 average.` },
          { text: "(C) 100.7", correct: true, why: R`$0.30(100) + 0.70(101) = 30.0 + 70.7 = 100.7$.` },
          { text: "(D) 101.0", correct: false, why: R`Ignores the 30% of $^{100}$X.` },
        ],
      }),
      Q(pq(16, C), {
        prompt: R`An enriched sample of carbon contains 20.0% $^{12}$C and 80.0% $^{13}$C. Which figure shows this sample?`,
        figure: { img: "img/pq16_key.svg", alt: "Key: filled circle = carbon-12, open circle = carbon-13" },
        options: [
          { img: "img/pq16_a.svg", alt: "(A) 8 filled, 2 open", correct: false, why: R`(A) 8 filled ($^{12}$C) and 2 open ($^{13}$C): 80% $^{12}$C, the reverse.` },
          { img: "img/pq16_b.svg", alt: "(B) 5 filled, 5 open", correct: false, why: R`(B) 5 and 5: 50/50.` },
          { img: "img/pq16_c.svg", alt: "(C) 2 filled, 8 open", correct: true, why: R`(C) 2 filled + 8 open of 10 atoms: 20% $^{12}$C, 80% $^{13}$C.` },
          { img: "img/pq16_d.svg", alt: "(D) 0 filled, 10 open", correct: false, why: R`(D) all open: 100% $^{13}$C.` },
        ],
      }),
      Q(pq(17), {
        refs: ["pt"],
        prompt: R`Lithium has two naturally occurring isotopes, $^6$Li and $^7$Li, with masses of 6.015 amu and 7.016 amu, respectively. What is the relative abundance of each isotope?`,
        options: [
          { text: R`(A) $^6$Li = 7.49 % and $^7$Li = 92.51 %`, correct: true, why: R`Li $= 6.941$: $x = \dfrac{7.016 - 6.941}{7.016 - 6.015} = \dfrac{0.075}{1.001} = 0.0749$, so 7.49% $^6$Li.` },
          { text: R`(B) $^6$Li = 25.31 % and $^7$Li = 74.69 %`, correct: false, why: R`Gives 6.77.` },
          { text: R`(C) $^6$Li = 46.16 % and $^7$Li = 53.84 %`, correct: false, why: R`Gives 6.55.` },
          { text: R`(D) $^6$Li = 92.51 % and $^7$Li = 7.49 %`, correct: false, why: R`Swapped: gives 6.09.` },
        ],
      }),
      Q(pq(18), {
        refs: ["pt"],
        prompt: "Which group contains nonmetals, metalloids, and metals?",
        options: [
          { text: "(A) 1", correct: false, why: R`H (nonmetal) and alkali metals; no metalloid.` },
          { text: "(B) 13", correct: false, why: R`B (metalloid) then metals; no nonmetal.` },
          { text: "(C) 15", correct: true, why: R`N, P nonmetals; As, Sb metalloids; Bi metal. (Group 14 also spans all three, but it isn't offered.)` },
          { text: "(D) 18", correct: false, why: R`All nonmetals.` },
        ],
      }),
      Q(pq(19), {
        refs: ["pt"],
        prompt: "What is a main group element?",
        options: [
          { text: "(A) Pu", correct: false, why: R`An actinide (f-block).` },
          { text: "(B) Mg", correct: true, why: R`Group 2 (s-block): main-group elements are groups 1, 2, 13–18.` },
          { text: "(C) Sc", correct: false, why: R`Transition metal (group 3).` },
          { text: "(D) Fe", correct: false, why: R`Transition metal (group 8).` },
        ],
      }),
      Q(pq(20), {
        prompt: "The halogens are found in group",
        options: [
          { text: "(A) 1.", correct: false, why: R`Alkali metals.` },
          { text: "(B) 15.", correct: false, why: R`Pnictogens (N group).` },
          { text: "(C) 17.", correct: true, why: R`F, Cl, Br, I, At.` },
          { text: "(D) 18.", correct: false, why: R`Noble gases.` },
        ],
      }),
      Q(pq(21), {
        refs: ["pt"],
        prompt: "Which compound contains a Group 14 metal?",
        options: [
          { text: R`(A) $\ce{CCl4}$`, correct: false, why: R`C is group 14 but a nonmetal.` },
          { text: R`(B) $\ce{SnCl2}$`, correct: true, why: R`Sn is a group 14 metal.` },
          { text: R`(C) $\ce{GeF4}$`, correct: false, why: R`Ge is group 14 but a metalloid.` },
          { text: R`(D) $\ce{ZnCl2}$`, correct: false, why: R`Zn is a metal, but group 12.` },
        ],
      }),
      Q(pq(22), {
        refs: ["pt"],
        prompt: "Which statement below is correct?",
        options: [
          { text: "(A) Chlorine is a transition metal.", correct: false, why: R`Cl is a halogen (nonmetal).` },
          { text: "(B) Oxygen is a metal.", correct: false, why: R`O is a nonmetal.` },
          { text: "(C) Sodium is a metalloid.", correct: false, why: R`Na is an alkali metal.` },
          { text: "(D) Phosphorous is a nonmetal.", correct: true, why: R`P (group 15, period 3) is right of the stair-step line.` },
        ],
      }),
      Q(pq(23), {
        refs: ["pt"],
        prompt: "Which compound below contains a transition metal?",
        options: [
          { text: "(A) NaF", correct: false, why: R`Na is group 1.` },
          { text: R`(B) $\ce{AlCl3}$`, correct: false, why: R`Al is group 13 (main group).` },
          { text: R`(C) $\ce{VO2}$`, correct: true, why: R`V is group 5, a d-block transition metal.` },
          { text: R`(D) $\ce{BF3}$`, correct: false, why: R`B is a metalloid.` },
        ],
      }),
      Q(pq(24), {
        prompt: "Which element is an alkali metal?",
        options: [
          { text: "(A) K", correct: true, why: R`Group 1 (below H).` },
          { text: "(B) Mg", correct: false, why: R`Alkaline earth (group 2).` },
          { text: "(C) V", correct: false, why: R`Transition metal.` },
          { text: "(D) Fe", correct: false, why: R`Transition metal.` },
        ],
      }),
      Q(pq(25), {
        prompt: "Which element is an actinide?",
        options: [
          { text: "(A) Rb", correct: false, why: R`Alkali metal.` },
          { text: "(B) U", correct: true, why: R`Uranium, $Z = 92$, in the actinide series (Ac–Lr, $Z$ 89–103).` },
          { text: "(C) Mo", correct: false, why: R`Transition metal.` },
          { text: "(D) Ga", correct: false, why: R`Group 13.` },
        ],
      }),
      Q(pq(26), {
        prompt: R`Magnesium forms an ionic compound with an element with the formula MgX. Which ion could be X?`,
        options: [
          { text: R`(A) $\ce{Br-}$`, correct: false, why: R`Would give $\ce{MgBr2}$.` },
          { text: R`(B) $\ce{P^3-}$`, correct: false, why: R`Would give $\ce{Mg3P2}$.` },
          { text: R`(C) $\ce{C^4-}$`, correct: false, why: R`Would give $\ce{Mg2C}$.` },
          { text: R`(D) $\ce{S^2-}$`, correct: true, why: R`$\ce{Mg^2+}$ and $\ce{S^2-}$ cancel 1:1: MgS.` },
        ],
      }),
      Q(pq(27), {
        prompt: "Alkaline earth metals form",
        options: [
          { text: "(A) +1 ions.", correct: false, why: R`That is group 1 (alkali metals).` },
          { text: "(B) +2 ions.", correct: true, why: R`Group 2: lose both $ns^2$ electrons.` },
          { text: "(C) +3 ions.", correct: false, why: R`Typical of Al (group 13).` },
          { text: "(D) -1 ions.", correct: false, why: R`Halogens.` },
        ],
      }),
      Q(pq(28), {
        prompt: "Which compound contains a +1 ion?",
        options: [
          { text: "(A) MgO", correct: false, why: R`$\ce{Mg^2+}$ and $\ce{O^2-}$.` },
          { text: "(B) KCl", correct: true, why: R`$\ce{K+}$ and $\ce{Cl-}$.` },
          { text: "(C) NO", correct: false, why: R`Two nonmetals: a molecular compound, no ions.` },
          { text: "(D) AlP", correct: false, why: R`$\ce{Al^3+}$ and $\ce{P^3-}$.` },
        ],
      }),
      Q(pq(29), {
        prompt: R`What is the formula for the compound formed when an aluminum ion, $\ce{Al^3+}$, combines with an oxide ion, $\ce{O^2-}$?`,
        options: [
          { text: "(A) AlO", correct: false, why: R`$+3 - 2 = +1$, not neutral.` },
          { text: R`(B) $\ce{Al2O3}$`, correct: true, why: R`Least common multiple of 3 and 2 is 6: $2(+3) + 3(-2) = 0$.` },
          { text: R`(C) $\ce{Al3O2}$`, correct: false, why: R`$+9 - 4 = +5$: subscripts crossed the wrong way.` },
          { text: R`(D) $\ce{AlO2}$`, correct: false, why: R`$+3 - 4 = -1$.` },
        ],
      }),
      Q(pq(30), {
        refs: ["pt"],
        prompt: R`If gallium, atomic number 31, combines with selenium, atomic 34, what is the most likely formula based on your knowledge of the periodic nature of the elements?`,
        options: [
          { text: "(A) GaSe", correct: false, why: R`Charges $+3$ and $-2$ don't cancel 1:1.` },
          { text: R`(B) $\ce{GaSe2}$`, correct: false, why: R`$+3 - 4 = -1$.` },
          { text: R`(C) $\ce{Ga2Se}$`, correct: false, why: R`$+6 - 2 = +4$.` },
          { text: R`(D) $\ce{Ga2Se3}$`, correct: true, why: R`Ga is group 13 → $\ce{Ga^3+}$ (like Al); Se is group 16 → $\ce{Se^2-}$ (like O). So $\ce{Ga2Se3}$, the analog of $\ce{Al2O3}$.` },
        ],
      }),
    ],
  };
})();

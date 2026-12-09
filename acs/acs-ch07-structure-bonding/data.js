/* ACS Exams General Chemistry Study Guide — Chapter 7: Structure and Bonding (guide pp. 81–96).
 * PERSONAL STUDY COPY of purchased material: question stems and options transcribed from photos of
 * the guide; keys from the guide's answer page (p. 96), every one re-derived. Explanations are
 * written fresh for this site — the guide's own "Thinking it Through" text is not reproduced.
 *
 * Figures (img/*.png, except the periodic table) are cropped from the photos of the guide,
 * grayscaled and contrast-cleaned: Lewis structures, line structures, orbital sketches and MO
 * diagrams. PQ-8's four NO structures are typeset in KaTeX instead (dots transcribed from the photo).
 *
 * Numbering: n 1–13 = Study Questions SQ-1..SQ-13 (map labels S1..S13), n 14–43 = Practice
 * Questions PQ-1..PQ-30 (map labels 1..30). Field reference: quizzes/quiz02-ch08-chemical-bonding/data.js.
 */
(function () {
  const R = String.raw;
  const sq = (k, extra) => ({ n: k, mapLabel: "S" + k, title: "SQ-" + k, points: 1, type: "single", src: "Study question" + (extra || "") });
  const pq = (k, extra) => ({ n: 13 + k, mapLabel: String(k), title: "PQ-" + k, points: 1, type: "single", src: "Practice question" + (extra || "") });
  const C = " · conceptual";
  const Q = (base, rest) => Object.assign(base, rest);
  const PT = ["pt"];
  const fig = (name, alt) => ({ img: "img/" + name + ".png", alt });
  const KJ = R`\ \mathrm{kJ\,mol^{-1}}`;
  const tbl = (head, rows) => `<table class="data"><tr><th>${head[0]}</th><th>${head[1]}</th></tr>${rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`;

  window.QUIZ = {
    id: "chem181-acs-ch07-structure-bonding",
    course: "CHEM 181 · ACS study guide",
    title: "ACS Ch. 7 — Structure and Bonding (SQ 1–13, PQ 1–30)",
    scoring: "43 single-answer questions, 1 point each, all or nothing. SQ = the guide's worked study questions; PQ = its practice set.",
    toolsNote: R`Lattice energy $\propto \dfrac{Q_1Q_2}{r}$: charge first, then size. Formal charge $=$ valence $-$ nonbonding $e^-$ $-$ bonds. $\Delta H_\text{rxn} \approx \sum D(\text{broken}) - \sum D(\text{formed})$. Electron domains (bonds of any order count once, plus lone pairs): 2 linear/sp, 3 trigonal planar/sp², 4 tetrahedral/sp³, 5 trigonal bipyramidal/sp³d, 6 octahedral/sp³d². Single = 1σ; double = 1σ + 1π; triple = 1σ + 2π. For one molecule, $\sigma = (\text{atoms} - 1) + \text{rings}$. Bond order $= \tfrac12(\text{bonding} - \text{antibonding } e^-)$; any unpaired electron → paramagnetic.`,
    refs: {
      pt: { label: "Periodic table (CHEM 181 exam reference page)", img: "img/ref_periodic_table.png", alt: "Periodic table with atomic numbers and atomic weights" },
    },
    questions: [
      // ===================================================== Study questions (SQ-1 .. SQ-13)
      Q(sq(1, C), {
        refs: PT,
        prompt: R`What is the order of ScN, MgO, $\ce{CaCl2}$, and NaBr in order of increasing magnitude of lattice energy?`,
        options: [
          { text: R`(A) $\ce{CaCl2}$ < NaBr < ScN < MgO`, correct: false, why: R`Charge products: NaBr $1\times1$, $\ce{CaCl2}$ $2\times1$, MgO $2\times2$, ScN $3\times3$. ScN can't be below MgO.` },
          { text: R`(B) $\ce{CaCl2}$ < NaBr < MgO < ScN`, correct: false, why: R`$\ce{CaCl2}$ has a 2+ cation; NaBr is all 1±, so NaBr is lowest.` },
          { text: R`(C) NaBr < $\ce{CaCl2}$ < MgO < ScN`, correct: true, why: R`Order by ion charges: NaBr (+1/−1) < $\ce{CaCl2}$ (+2/−1) < MgO (+2/−2) < ScN (+3/−3).` },
          { text: R`(D) NaBr < $\ce{CaCl2}$ < ScN < MgO`, correct: false, why: R`Swaps the top two: +3/−3 beats +2/−2.` },
        ],
      }),
      Q(sq(2), {
        prompt: R`The electronegativity of C is 2.5 and that of F is 4.0. What is the best description of a chemical bond between these two elements?`,
        options: [
          { text: "(A) ionic bond", correct: false, why: R`ΔEN = 1.5: below the ~2 used for ionic, and both are nonmetals.` },
          { text: "(B) metallic bond", correct: false, why: R`No metals involved.` },
          { text: "(C) nonpolar covalent bond", correct: false, why: R`Needs ΔEN < ~0.4.` },
          { text: "(D) polar covalent bond", correct: true, why: R`Two nonmetals sharing electrons unequally: ΔEN = 1.5.` },
        ],
      }),
      Q(sq(3), {
        prompt: R`What is the formal charge on the nitrogen atom in nitric acid, $\ce{HNO3}$?`,
        options: [
          { text: "(A) −1", correct: false, why: R`Sign inverted.` },
          { text: "(B) 0", correct: false, why: R`Miscounted N's electrons.` },
          { text: "(C) +1", correct: true, why: R`Best structure: HO–N(=O)–O⁻. N has 4 bonds, no lone pairs: $5 - 0 - 4 = +1$ (the single-bonded O carries −1).` },
          { text: "(D) +5", correct: false, why: R`That's the oxidation number, not the formal charge.` },
        ],
      }),
      Q(sq(4), {
        prompt: R`How many lone pairs are on the central atom of $\ce{ClF3}$?`,
        options: [
          { text: "(A) 0", correct: false, why: R`Cl uses only 3 of its 7 valence electrons in bonds.` },
          { text: "(B) 1", correct: false, why: R`Leaves Cl with only 8 electrons, but 28 total must be placed.` },
          { text: "(C) 2", correct: true, why: R`28 valence $e^-$: 3 bonds (6) + 3 F × 3 lone pairs (18) = 24; the last 4 go on Cl as 2 lone pairs (expanded octet).` },
          { text: "(D) 3", correct: false, why: R`That would need 30 electrons.` },
        ],
      }),
      Q(sq(5, C), {
        prompt: R`What is a resonance structure for the molecule shown (top right)?`,
        figure: fig("sq05_structs", "Top right: the molecule O2N–N=C=O, with one O double-bonded and one single-bonded to the first N. Options: (A) both O on N, N=N=C=O with the first N double-bonded to an O; (B) one O single, one O double on N, then N–N≡C=O; (C) the two O now on a carbon: O2C–N=N=O; (D) both O single-bonded to N, N=N=C=O."),
        options: [
          { text: "(A) structure A", correct: false, why: R`The nitro N would have 5 bonds (=O, –O, =N): nitrogen can't expand its octet.` },
          { text: "(B) structure B", correct: false, why: R`Carbon would have 5 bonds (N≡C plus C=O): carbon can't expand its octet.` },
          { text: "(C) structure C", correct: false, why: R`Atoms have moved (C and N swapped): resonance structures may only move electrons.` },
          { text: "(D) structure D", correct: true, why: R`Same skeleton and 32 electrons, only electrons moved; every atom has an octet and the formal charges sum to 0.` },
        ],
      }),
      Q(sq(6), {
        prompt: R`Using the bond energies, what is $\Delta H_\text{rxn}$ for the reaction below? &nbsp; $\ce{F-F + F2C=CF2 -> F3C-CF3}$
${tbl(["Bond", R`Bond Energy / $\mathrm{kJ\,mol^{-1}}$`], [["C–C", "347"], ["C=C", "614"], ["C–F", "485"], ["F–F", "154"]])}`,
        options: [
          { text: "(A) −856 kJ", correct: false, why: R`Counted extra C–F bonds formed.` },
          { text: "(B) −816 kJ", correct: false, why: R`Left out breaking the F–F bond.` },
          { text: "(C) −549 kJ", correct: true, why: R`Only the changed bonds matter. Broken: F–F + C=C $= 154 + 614 = 768$. Formed: C–C + 2 C–F $= 347 + 970 = 1317$. $768 - 1317 = -549$ kJ.` },
          { text: "(D) −64 kJ", correct: false, why: R`Ignored the 2 new C–F bonds.` },
        ],
      }),
      Q(sq(7, C), {
        prompt: R`An O=O bond is ______ than an O–O bond.`,
        options: [
          { text: "(A) longer and stronger", correct: false, why: R`Higher bond order shortens the bond.` },
          { text: "(B) longer and weaker", correct: false, why: R`Backwards on both counts.` },
          { text: "(C) shorter and stronger", correct: true, why: R`The extra π bond adds shared density between the nuclei: shorter and stronger.` },
          { text: "(D) shorter and weaker", correct: false, why: R`More bonding means stronger.` },
        ],
      }),
      Q(sq(8), {
        prompt: R`What is the molecular geometry of $\ce{CO3^2-}$?`,
        options: [
          { text: "(A) bent", correct: false, why: R`No lone pairs on C.` },
          { text: "(B) T-shaped", correct: false, why: R`Needs 5 domains.` },
          { text: "(C) trigonal bipyramidal", correct: false, why: R`Needs 5 bonded atoms.` },
          { text: "(D) trigonal planar", correct: true, why: R`24 $e^-$: C bonded to 3 O (one double), no lone pairs: 3 domains, 120°.` },
        ],
      }),
      Q(sq(9), {
        prompt: R`Which species contains a bond angle less than 120°?`,
        figure: fig("sq09_structs", "(A) BF3, B with three F and no lone pairs. (B) NO3−, N with three O (one double). (C) I3−, linear I–I–I with three lone pairs on the center I. (D) H2S, S with two H and two lone pairs."),
        options: [
          { text: R`(A) $\ce{BF3}$`, correct: false, why: R`3 domains, no lone pairs: exactly 120°.` },
          { text: R`(B) $\ce{NO3-}$`, correct: false, why: R`Trigonal planar: 120°.` },
          { text: R`(C) $\ce{I3-}$`, correct: false, why: R`Linear: 180°.` },
          { text: R`(D) $\ce{H2S}$`, correct: true, why: R`4 domains (2 bonds + 2 lone pairs): bent, below the 109.5° tetrahedral value (≈92°).` },
        ],
      }),
      Q(sq(10, C), {
        prompt: R`Which molecule is nonpolar but contains polar bonds?`,
        options: [
          { text: R`(A) $\ce{CO2}$`, correct: true, why: R`Polar C=O bonds, but the molecule is linear: the two dipoles cancel.` },
          { text: R`(B) $\ce{SO2}$`, correct: false, why: R`Bent (lone pair on S): dipoles don't cancel.` },
          { text: R`(C) $\ce{O2}$`, correct: false, why: R`Nonpolar, but its bond isn't polar either.` },
          { text: R`(D) $\ce{CH2Cl2}$`, correct: false, why: R`Tetrahedral with unlike substituents: polar.` },
        ],
      }),
      Q(sq(11), {
        prompt: R`What is the hybridization of the two labeled carbon atoms?
<table class="data"><tr><th></th><th>$\mathrm{C_1}$</th><th>$\mathrm{C_2}$</th></tr><tr><td>(A)</td><td>sp</td><td>sp³</td></tr><tr><td>(B)</td><td>sp²</td><td>sp</td></tr><tr><td>(C)</td><td>sp³</td><td>sp</td></tr><tr><td>(D)</td><td>sp³</td><td>sp³</td></tr></table>`,
        figure: fig("sq11_struct", "H2N–C1H2–C2≡N: (aminoacetonitrile), with C1 the CH2 carbon and C2 the nitrile carbon."),
        options: [
          { text: R`(A) $\mathrm{C_1}$ sp, $\mathrm{C_2}$ sp³`, correct: false, why: R`Reversed.` },
          { text: R`(B) $\mathrm{C_1}$ sp², $\mathrm{C_2}$ sp`, correct: false, why: R`$\mathrm{C_1}$ has 4 single bonds, not 3 domains.` },
          { text: R`(C) $\mathrm{C_1}$ sp³, $\mathrm{C_2}$ sp`, correct: true, why: R`$\mathrm{C_1}$: 4 σ bonds → 4 domains → sp³. $\mathrm{C_2}$: one single + one triple → 2 domains → sp (2 unhybridized p for the π bonds).` },
          { text: R`(D) $\mathrm{C_1}$ sp³, $\mathrm{C_2}$ sp³`, correct: false, why: R`A triple-bonded C is sp.` },
        ],
      }),
      Q(sq(12), {
        prompt: R`How many sigma (σ) and pi (π) bonds are in one molecule of benzoic acid?`,
        figure: fig("sq12_benzoic", "Benzoic acid: benzene ring with three alternating C=C, five ring H, and a COOH group (C=O and C–O–H)."),
        options: [
          { text: "(A) 11 σ, 4 π", correct: false, why: R`Forgot that each double bond also contains a σ bond.` },
          { text: "(B) 11 σ, 8 π", correct: false, why: R`Counted each double bond as 2 π and dropped its σ.` },
          { text: "(C) 15 σ, 4 π", correct: true, why: R`$\ce{C7H6O2}$: 15 atoms, 1 ring → σ = 14 + 1 = 15. π: 3 ring C=C + 1 C=O = 4.` },
          { text: "(D) 15 σ, 8 π", correct: false, why: R`Each double bond has 1 π, not 2.` },
        ],
      }),
      Q(sq(13), {
        prompt: R`The molecular orbital for $\ce{He2^2+}$ and $\ce{He2}$ are shown here. What are the bond orders of $\ce{He2^2+}$ and $\ce{He2}$?
<table class="data"><tr><th></th><th>$\ce{He2^2+}$</th><th>$\ce{He2}$</th></tr><tr><td>(A)</td><td>2</td><td>4</td></tr><tr><td>(B)</td><td>1</td><td>2</td></tr><tr><td>(C)</td><td>2</td><td>0</td></tr><tr><td>(D)</td><td>1</td><td>0</td></tr></table>`,
        figure: fig("sq13_mo", "He2 2+: two electrons in σ1s, σ*1s empty. He2: two electrons in σ1s and two in σ*1s."),
        options: [
          { text: R`(A) 2 and 4`, correct: false, why: R`Counted electrons, not half the difference.` },
          { text: R`(B) 1 and 2`, correct: false, why: R`For $\ce{He2}$, ignored the antibonding electrons.` },
          { text: R`(C) 2 and 0`, correct: false, why: R`Forgot the ½ for $\ce{He2^2+}$.` },
          { text: R`(D) 1 and 0`, correct: true, why: R`$\ce{He2^2+}$: $\tfrac12(2 - 0) = 1$. $\ce{He2}$: $\tfrac12(2 - 2) = 0$ (no bond).` },
        ],
      }),

      // ===================================================== Practice questions (PQ-1 .. PQ-30)
      Q(pq(1, C), {
        prompt: R`Arrange CsBr, NaCl, and RbBr in increasing magnitude of lattice energy.`,
        options: [
          { text: "(A) CsBr < NaCl < RbBr", correct: false, why: R`NaCl has the smallest ions: it must be largest.` },
          { text: "(B) CsBr < RbBr < NaCl", correct: true, why: R`All +1/−1, so size decides: biggest ions (Cs⁺, Br⁻) weakest; NaCl (smallest) strongest.` },
          { text: "(C) NaCl < RbBr < CsBr", correct: false, why: R`Reversed: larger ions mean lower lattice energy.` },
          { text: "(D) RbBr < CsBr < NaCl", correct: false, why: R`Cs⁺ is larger than Rb⁺, so CsBr is lowest.` },
        ],
      }),
      Q(pq(2, C), {
        prompt: R`Which ionic compound has the largest magnitude lattice energy?`,
        options: [
          { text: "(A) CaO", correct: false, why: R`Same 2+/2− charges as MgO, but Ca²⁺ is larger.` },
          { text: "(B) KBr", correct: false, why: R`Only 1+/1−, with large ions.` },
          { text: "(C) MgO", correct: true, why: R`Highest charges (2+/2−) and the smallest ions among them.` },
          { text: "(D) NaF", correct: false, why: R`Small ions but only 1+/1−.` },
        ],
      }),
      Q(pq(3), {
        prompt: R`How many covalent bonds are represented in the formula $\ce{NH4Cl}$?`,
        options: [
          { text: "(A) 5", correct: false, why: R`The $\ce{NH4+}$–$\ce{Cl-}$ attraction is ionic.` },
          { text: "(B) 4", correct: true, why: R`Four N–H bonds inside $\ce{NH4+}$; it is held to $\ce{Cl-}$ ionically.` },
          { text: "(C) 1", correct: false, why: R`$\ce{NH4+}$ alone has 4.` },
          { text: "(D) 0", correct: false, why: R`The ammonium ion is covalently bonded.` },
        ],
      }),
      Q(pq(4, C), {
        prompt: R`Which statement best describes ionic bonding in lithium fluoride?`,
        options: [
          { text: "(A) The positive and negative charges of the ions cancel out.", correct: false, why: R`True of the formula's net charge, but that isn't the bond.` },
          { text: "(B) A lithium atom shares one electron with a fluorine atom.", correct: false, why: R`Sharing describes covalent bonding.` },
          { text: "(C) An electron is transferred from a lithium atom to a fluorine atom.", correct: false, why: R`That's how the ions form; the bond is what holds them together afterwards.` },
          { text: "(D) An electrostatic attraction exists between lithium ions and fluoride ions.", correct: true, why: R`An ionic bond is the Coulombic attraction between $\ce{Li+}$ and $\ce{F-}$ throughout the lattice.` },
        ],
      }),
      Q(pq(5), {
        prompt: R`What is the formal charge on the phosphorous atom in the phosphate ion as shown?`,
        figure: fig("pq05_phosphate", "Phosphate: P with one double bond to O and three single bonds to O−; no lone pairs on P."),
        options: [
          { text: "(A) −3", correct: false, why: R`That's the charge of the whole ion.` },
          { text: "(B) −1", correct: false, why: R`P has no extra electrons here.` },
          { text: "(C) 0", correct: true, why: R`P: 5 bonds, no lone pairs: $5 - 0 - 5 = 0$.` },
          { text: "(D) +5", correct: false, why: R`That's the oxidation number.` },
        ],
      }),
      Q(pq(6), {
        prompt: R`Which molecule contains carbon with a negative formal charge?`,
        options: [
          { text: "(A) CO", correct: true, why: R`$:\mathrm{C}{\equiv}\mathrm{O}:$, C has 1 lone pair + 3 bonds: $4 - 2 - 3 = -1$ (O is +1).` },
          { text: R`(B) $\ce{CO2}$`, correct: false, why: R`O=C=O: C has 0.` },
          { text: R`(C) $\ce{H2CO}$`, correct: false, why: R`4 bonds, no lone pairs: 0.` },
          { text: R`(D) $\ce{CH4}$`, correct: false, why: R`0.` },
        ],
      }),
      Q(pq(7), {
        prompt: R`How many valence electrons are in the carbonate ion, $\ce{CO3^2-}$?`,
        options: [
          { text: "(A) 20", correct: false, why: R`Subtracted the charge instead of adding.` },
          { text: "(B) 22", correct: false, why: R`Ignored the 2− charge.` },
          { text: "(C) 24", correct: true, why: R`$4 + 3(6) + 2 = 24$.` },
          { text: "(D) 32", correct: false, why: R`Counted 8 per O.` },
        ],
      }),
      Q(pq(8), {
        prompt: R`Which is the best Lewis structure for nitrogen monoxide?`,
        options: [
          { text: R`(A) $:\mathrm{N}{\equiv}\mathrm{O}:$`, correct: false, why: R`Only 10 electrons; NO has 11.` },
          { text: R`(B) $:\dot{\mathrm{N}}{\equiv}\mathrm{O}\cdot$`, correct: false, why: R`10 electrons, and charges of −1 on N and +2 on O.` },
          { text: R`(C) $:\dot{\mathrm{N}}{=}\ddot{\mathrm{O}}:$`, correct: true, why: R`11 electrons ($5 + 6$), all formal charges 0, with the odd electron on the less electronegative N.` },
          { text: R`(D) $\cdot\ddot{\mathrm{N}}{=}\dot{\mathrm{O}}:$`, correct: false, why: R`Only 10 electrons; O would be +1.` },
        ],
      }),
      Q(pq(9), {
        prompt: R`The best Lewis structure of $\ce{N2H2}$ shows`,
        options: [
          { text: "(A) a nitrogen-nitrogen triple bond.", correct: false, why: R`N would have 4 bonds (+H) and a positive charge.` },
          { text: "(B) a nitrogen-nitrogen single bond.", correct: false, why: R`Leaves each N short of an octet with 12 electrons.` },
          { text: "(C) each nitrogen with one nonbonding electron pair.", correct: true, why: R`12 $e^-$: H–N=N–H uses 8; the remaining 4 go as one lone pair on each N (octets complete).` },
          { text: "(D) each nitrogen with two nonbonding electron pairs.", correct: false, why: R`Would need 16 electrons.` },
        ],
      }),
      Q(pq(10), {
        prompt: R`What is the correct Lewis structure for $\ce{PF3}$?`,
        figure: fig("pq10_options", "(A) P with three single bonds to F, no lone pair on P. (B) same with one lone pair on P. (C) P with two single and one double bond to F, no lone pair on P. (D) as C but with a lone pair on P."),
        options: [
          { text: "(A) structure A", correct: false, why: R`Only 24 electrons drawn; $\ce{PF3}$ has 26: P needs a lone pair.` },
          { text: "(B) structure B", correct: true, why: R`26 $e^-$: 3 P–F bonds, 3 lone pairs on each F, 1 lone pair on P; all formal charges 0.` },
          { text: "(C) structure C", correct: false, why: R`P=F gives F a +1 formal charge and the count is still off.` },
          { text: "(D) structure D", correct: false, why: R`28 electrons and a needless P=F.` },
        ],
      }),
      Q(pq(11, C), {
        prompt: R`The resonance structures for benzene indicate that the`,
        figure: fig("pq11_benzene", "Two Kekulé structures of benzene (I and II) with a resonance arrow between them."),
        options: [
          { text: "(A) bonds between carbons in benzene are identical.", correct: true, why: R`The real molecule is the average of I and II: six equal C–C bonds of order 1.5.` },
          { text: "(B) benzene molecule exists as two unique structures.", correct: false, why: R`Resonance structures aren't separate molecules.` },
          { text: "(C) benzene molecule alternates between forms I and II.", correct: false, why: R`No flipping: one blended structure all the time.` },
          { text: "(D) carbon-carbon single bonds are longer than the double bonds.", correct: false, why: R`There are no distinct single and double bonds in benzene.` },
        ],
      }),
      Q(pq(12, C), {
        prompt: R`What is the bond order of the C–O bond in the acetate ion?`,
        figure: fig("pq12_acetate", "Acetate ion: CH3 bonded to C, which has one C=O and one C–O, with an overall 1− charge."),
        options: [
          { text: "(A) 1", correct: false, why: R`Only one resonance form.` },
          { text: "(B) 1.5", correct: true, why: R`Two equivalent resonance forms swap the double bond between the two O: each C–O is $(2 + 1)/2 = 1.5$.` },
          { text: "(C) 2", correct: false, why: R`Only one resonance form.` },
          { text: "(D) switches between 1 and 2", correct: false, why: R`Resonance is an average, not switching.` },
        ],
      }),
      Q(pq(13), {
        prompt: R`The Lewis dot structure of ethanol is given below. Estimate the enthalpy of combustion of ethanol ($\ce{C2H5OH}$) using the bond enthalpies in the table. &nbsp; $\ce{C2H5OH + 3O2 -> 2CO2 + 3H2O}$
${tbl(["Bond", R`Bond enthalpy / $\mathrm{kJ\,mol^{-1}}$`], [["C–H", "413"], ["C–C", "348"], ["C–O", "358"], ["C=O", "799"], ["O–H", "463"], ["O=O", "495"]])}`,
        figure: fig("pq13_ethanol", "Ethanol: CH3–CH2–O–H with two lone pairs on O."),
        options: [
          { text: R`(A) $+1255${KJ}$`, correct: false, why: R`Formed − broken: sign flipped.` },
          { text: R`(B) $-1255${KJ}$`, correct: true, why: R`Broken: 5 C–H (2065) + C–C (348) + C–O (358) + O–H (463) + 3 O=O (1485) = 4719. Formed: 4 C=O (3196) + 6 O–H (2778) = 5974. $4719 - 5974 = -1255$.` },
          { text: R`(C) $-1509${KJ}$`, correct: false, why: R`A bond count is off.` },
          { text: R`(D) $-2044${KJ}$`, correct: false, why: R`A bond count is off.` },
        ],
      }),
      Q(pq(14, C), {
        prompt: R`For the nitrate ion, $\ce{NO3-}$, predict the bond energy between nitrogen and the oxygen labeled "A".
${tbl(["Bond", R`Bond enthalpy / $\mathrm{kJ\,mol^{-1}}$`], [["N–O", "222"], ["N=O", "590"]])}`,
        figure: fig("pq14_nitrate", "Three resonance structures of nitrate; the oxygen labeled A is double-bonded in one and single-bonded in two."),
        options: [
          { text: R`(A) $222${KJ}$`, correct: false, why: R`Pure single bond: ignores resonance.` },
          { text: R`(B) $345${KJ}$`, correct: true, why: R`O(A) is single in 2 of 3 structures, double in 1: $\tfrac{2(222) + 590}{3} = 345$ (bond order 4/3).` },
          { text: R`(C) $590${KJ}$`, correct: false, why: R`Pure double bond.` },
          { text: R`(D) $812${KJ}$`, correct: false, why: R`$222 + 590$: added rather than averaged.` },
        ],
      }),
      Q(pq(15), {
        prompt: R`Which molecule has the strongest nitrogen-nitrogen bond?`,
        figure: fig("pq15_structs", "I: N≡N. II: CH3–N=N–CH3 (azomethane). III: (CH3)2N–N(CH3)2 (tetramethylhydrazine)."),
        options: [
          { text: "(A) I", correct: true, why: R`N≡N, a triple bond, is the strongest.` },
          { text: "(B) II", correct: false, why: R`N=N, a double bond.` },
          { text: "(C) III", correct: false, why: R`N–N, a single bond: the weakest.` },
          { text: "(D) all are the same", correct: false, why: R`The bond orders are 3, 2 and 1.` },
        ],
      }),
      Q(pq(16), {
        prompt: R`Ethinyl estradiol (EE) is widely used in oral contraceptive pills. Which arrow points to the shortest carbon-carbon bond in EE?`,
        figure: fig("pq16_ee", "Ethinyl estradiol with four arrows: (A) an aromatic ring C–C bond next to C–OH; (B) the single bond from the ring to CH; (C) the C–C single bond at the quaternary carbon bearing CH3; (D) the C≡C triple bond."),
        options: [
          { text: "(A)", correct: false, why: R`Aromatic bond, order 1.5.` },
          { text: "(B)", correct: false, why: R`Single bond.` },
          { text: "(C)", correct: false, why: R`Single bond.` },
          { text: "(D)", correct: true, why: R`C≡C, order 3: the shortest.` },
        ],
      }),
      Q(pq(17), {
        prompt: R`What is the molecular geometry around the N atom in the molecule depicted?`,
        figure: fig("pq17_struct", "H–N(H)–CH2–C(=O)–O–H (glycine)."),
        options: [
          { text: "(A) t-shaped", correct: false, why: R`Needs 5 domains.` },
          { text: "(B) tetrahedral", correct: false, why: R`That's the electron geometry; one domain is a lone pair.` },
          { text: "(C) trigonal planar", correct: false, why: R`Ignores N's lone pair.` },
          { text: "(D) trigonal pyramidal", correct: true, why: R`N: 3 bonds + 1 lone pair (not drawn, but N needs it) → 4 domains with one lone pair.` },
        ],
      }),
      Q(pq(18), {
        prompt: R`A central atom has two lone pairs and three single bonds. What is the molecular geometry?`,
        options: [
          { text: "(A) T-shaped", correct: true, why: R`5 domains (trigonal bipyramidal); the 2 lone pairs take equatorial positions: T-shaped (like $\ce{ClF3}$).` },
          { text: "(B) tetrahedral", correct: false, why: R`4 bonds, 0 lone pairs.` },
          { text: "(C) trigonal planar", correct: false, why: R`3 bonds, 0 lone pairs.` },
          { text: "(D) trigonal pyramidal", correct: false, why: R`3 bonds, 1 lone pair.` },
        ],
      }),
      Q(pq(19), {
        prompt: R`According to VSEPR, what are the approximate values of the bond angles X and Y?`,
        figure: fig("pq19_struct", "Acetaldehyde H3C–CH=O: angle X at the CH3 carbon, angle Y at the C=O carbon."),
        options: [
          { text: "(A) X is 90° and Y is 180°", correct: false, why: R`No square or linear centers here.` },
          { text: "(B) X is 90° and Y is 120°", correct: false, why: R`X's carbon is tetrahedral.` },
          { text: "(C) X is 109.5° and Y is 180°", correct: false, why: R`Y's carbon has 3 domains.` },
          { text: "(D) X is 109.5° and Y is 120°", correct: true, why: R`X: sp³ carbon (4 single bonds) → 109.5°. Y: carbonyl carbon, 3 domains → 120°.` },
        ],
      }),
      Q(pq(20), {
        prompt: R`Which molecule has a 120° bond angle?`,
        options: [
          { text: R`(A) $\ce{CO2}$`, correct: false, why: R`Linear: 180°.` },
          { text: R`(B) $\ce{NH3}$`, correct: false, why: R`Trigonal pyramidal: ~107°.` },
          { text: R`(C) $\ce{IF3}$`, correct: false, why: R`T-shaped: ~90°.` },
          { text: R`(D) $\ce{SO3}$`, correct: true, why: R`3 domains, no lone pair on S: trigonal planar, 120°.` },
        ],
      }),
      Q(pq(21, C), {
        prompt: R`$\ce{SCl2}$ has ______ bonds and overall the molecule is ______.`,
        options: [
          { text: "(A) polar, polar", correct: true, why: R`S–Cl bonds are polar; 2 lone pairs on S make it bent, so the dipoles don't cancel.` },
          { text: "(B) polar, nonpolar", correct: false, why: R`Would need a linear shape.` },
          { text: "(C) nonpolar, polar", correct: false, why: R`S and Cl differ in electronegativity.` },
          { text: "(D) nonpolar, nonpolar", correct: false, why: R`Both parts wrong.` },
        ],
      }),
      Q(pq(22, C), {
        prompt: R`What are the polarities of the indicated molecules? &nbsp; $\ce{XeF2}$, $\ce{XeF4}$
<table class="data"><tr><th></th><th>$\ce{XeF2}$</th><th>$\ce{XeF4}$</th></tr><tr><td>(A)</td><td>polar</td><td>nonpolar</td></tr><tr><td>(B)</td><td>polar</td><td>polar</td></tr><tr><td>(C)</td><td>nonpolar</td><td>nonpolar</td></tr><tr><td>(D)</td><td>nonpolar</td><td>polar</td></tr></table>`,
        options: [
          { text: "(A) polar, nonpolar", correct: false, why: R`$\ce{XeF2}$ is linear.` },
          { text: "(B) polar, polar", correct: false, why: R`Both are symmetric.` },
          { text: "(C) nonpolar, nonpolar", correct: true, why: R`$\ce{XeF2}$: linear (3 lone pairs equatorial). $\ce{XeF4}$: square planar (2 lone pairs opposite). Both cancel.` },
          { text: "(D) nonpolar, polar", correct: false, why: R`Square planar cancels.` },
        ],
      }),
      Q(pq(23, C), {
        prompt: R`Which molecule is polar?`,
        options: [
          { text: R`(A) $\ce{CCl4}$`, correct: false, why: R`Tetrahedral with identical substituents: cancels.` },
          { text: R`(B) $\ce{CS2}$`, correct: false, why: R`Linear: cancels.` },
          { text: R`(C) $\ce{PH3}$`, correct: true, why: R`Trigonal pyramidal (lone pair on P): no symmetry to cancel.` },
          { text: R`(D) $\ce{PF5}$`, correct: false, why: R`Trigonal bipyramidal: cancels.` },
        ],
      }),
      Q(pq(24, C), {
        prompt: R`Which figure illustrates a pi (π) bond?`,
        figure: fig("pq24_orbitals", "(A) end-on overlap of two hybrid orbitals between two C atoms. (B) end-on overlap of a C hybrid orbital with an H 1s orbital. (C) two overlapping H 1s orbitals. (D) two parallel p orbitals on two C atoms, overlapping side by side above and below the axis."),
        options: [
          { text: "(A)", correct: false, why: R`End-on (along the axis) overlap: σ.` },
          { text: "(B)", correct: false, why: R`C–H end-on overlap: σ.` },
          { text: "(C)", correct: false, why: R`s–s overlap: σ.` },
          { text: "(D)", correct: true, why: R`Side-by-side overlap of parallel p orbitals, density above and below the axis: π.` },
        ],
      }),
      Q(pq(25), {
        prompt: R`What is the hybridization of the indicated nitrogen atoms?`,
        figure: fig("pq25_struct", "A six-membered ring: N labeled A is double-bonded to a ring carbon (C=N) with one lone pair; N labeled B has three single bonds (two ring C and one H) and a lone pair."),
        options: [
          { text: "(A) A is sp; B is sp²", correct: false, why: R`Each is one step too low.` },
          { text: "(B) A is sp²; B is sp³", correct: true, why: R`A: double bond + single bond + lone pair = 3 domains → sp². B: 3 single bonds + lone pair = 4 → sp³.` },
          { text: "(C) A is sp³; B is sp²", correct: false, why: R`Reversed.` },
          { text: "(D) A is sp³; B is sp³", correct: false, why: R`A's C=N needs an unhybridized p orbital.` },
        ],
      }),
      Q(pq(26), {
        prompt: R`What is the hybridization on the central atom in the molecule $\ce{GeCl2}$?`,
        figure: fig("pq26_gecl2", "Cl–Ge=Cl with one lone pair on Ge."),
        options: [
          { text: "(A) sp", correct: false, why: R`Ignores the lone pair on Ge.` },
          { text: "(B) sp²", correct: true, why: R`Ge: 2 bonded atoms + 1 lone pair = 3 domains → sp².` },
          { text: "(C) sp³", correct: false, why: R`Counted the double bond as 2 domains.` },
          { text: "(D) sp³d", correct: false, why: R`Needs 5 domains.` },
        ],
      }),
      Q(pq(27), {
        prompt: R`How many σ and π bonds are shown?`,
        figure: fig("pq27_benzene", "Benzene drawn as a Kekulé structure: six C with alternating double bonds, each with one H."),
        options: [
          { text: "(A) 3 σ and 12 π", correct: false, why: R`Swapped and miscounted.` },
          { text: "(B) 6 σ and 9 π", correct: false, why: R`Dropped the C–H σ bonds.` },
          { text: "(C) 9 σ and 6 π", correct: false, why: R`Double bonds have 1 π, not 2.` },
          { text: "(D) 12 σ and 3 π", correct: true, why: R`6 C–C + 6 C–H = 12 σ; 3 C=C → 3 π.` },
        ],
      }),
      Q(pq(28), {
        prompt: R`How many σ and π bonds are in the molecule shown?`,
        figure: fig("pq28_struct", "A benzene ring bearing a vinyl group (CH=CH2), an ethynyl group (C≡CH) and a methyl group (CH3), plus three ring H."),
        options: [
          { text: "(A) 5 σ and 6 π", correct: false, why: R`Counted only the multiple bonds' σ.` },
          { text: "(B) 13 σ and 5 π", correct: false, why: R`Missed C–H bonds and a π.` },
          { text: "(C) 16 σ and 6 π", correct: false, why: R`Missed C–H σ bonds.` },
          { text: "(D) 21 σ and 6 π", correct: true, why: R`$\ce{C11H10}$: 21 atoms, 1 ring → σ = 20 + 1 = 21. π: 3 (ring) + 1 (vinyl) + 2 (triple) = 6.` },
        ],
      }),
      Q(pq(29, C), {
        prompt: R`According to MO theory, $\ce{F2}$ would`,
        figure: fig("pq29_mo", "Generic MO energy diagram for a second-row diatomic: 1s, 2s and 2p atomic levels combining into bonding and antibonding MOs."),
        options: [
          { text: "(A) have a bond order of 1 and be diamagnetic.", correct: true, why: R`14 valence $e^-$ fill through π*: 8 bonding, 6 antibonding → BO 1. All paired → diamagnetic.` },
          { text: "(B) have a bond order of 1 and be paramagnetic.", correct: false, why: R`π* is completely full: no unpaired electrons.` },
          { text: "(C) have a bond order of 2 and be diamagnetic.", correct: false, why: R`That's $\ce{O2}$'s bond order (and $\ce{O2}$ is paramagnetic).` },
          { text: "(D) have a bond order of 2 and be paramagnetic.", correct: false, why: R`That describes $\ce{O2}$.` },
        ],
      }),
      Q(pq(30, C), {
        prompt: R`Using the MO diagram given, what is the bond order for $[\ce{N2}]^-$?`,
        figure: fig("pq30_mo", "MO diagram for N2-type ordering: σ2s, σ*2s, then π2p below σ2p, then π*2p and σ*2p."),
        options: [
          { text: "(A) 1.5", correct: false, why: R`Too many antibonding electrons.` },
          { text: "(B) 2", correct: false, why: R`That would be $\ce{N2^2-}$.` },
          { text: "(C) 2.5", correct: true, why: R`$\ce{N2}$ has BO 3; $\ce{N2-}$ adds 1 electron to π*: $\tfrac12(8 - 3) = 2.5$ (valence MOs).` },
          { text: "(D) 3", correct: false, why: R`That's neutral $\ce{N2}$.` },
        ],
      }),
    ],
  };
})();

/* Quiz 10 — Strong acids and strong bases drill (Ch. 4, slide 39 = textbook Table 4.2).
 * Written for this site. The course's list (Ch. 4 deck, slide 39) has SEVEN strong acids:
 * HCl, HBr, HI, HClO3, HClO4, HNO3, H2SO4 (first proton only). Many other sources list six (no HClO3);
 * this quiz follows the course. Strong bases: group 1A hydroxides and Ca(OH)2, Sr(OH)2, Ba(OH)2.
 * Question types: single, multi (right-minus-wrong), match (per item), numeric.
 */
(function () {
  const R = String.raw;
  const S = "Slide 39 · Table 4.2";

  window.QUIZ = {
    id: "chem181-quiz10-strong-acids-bases",
    course: "CHEM 181 · Ch. 4 drill",
    title: "Quiz 10 — Strong Acids & Strong Bases",
    scoring: "32 questions, 1 point each. Single-choice and numeric: all or nothing. Select-all: right-minus-wrong per option. Match: per item.",
    toolsNote: R`The course's 7 strong acids (Ch. 4 slide 39): $\ce{HCl}$, $\ce{HBr}$, $\ce{HI}$, $\ce{HClO3}$, $\ce{HClO4}$, $\ce{HNO3}$, $\ce{H2SO4}$ (first proton). Everything else that starts with H (or ends in COOH) is a <b>weak</b> acid. Strong bases: group 1A hydroxides ($\ce{LiOH}$, $\ce{NaOH}$, $\ce{KOH}$, $\ce{RbOH}$, $\ce{CsOH}$) and heavy group 2A hydroxides ($\ce{Ca(OH)2}$, $\ce{Sr(OH)2}$, $\ce{Ba(OH)2}$). Many other books list six strong acids (they leave out $\ce{HClO3}$); this quiz follows the course.`,
    questions: [
      // ===================================================== Recall
      {
        n: 1, points: 1, type: "numeric", src: S,
        prompt: R`How many strong acids are on the course's list (Ch. 4 slide 39, Table 4.2)?`,
        answer: 7, unit: "acids",
        why: R`HCl, HBr, HI, $\ce{HClO3}$, $\ce{HClO4}$, $\ce{HNO3}$, $\ce{H2SO4}$. The "six strong acids" you see elsewhere leave out chloric acid, $\ce{HClO3}$.`,
      },
      {
        n: 2, points: 1, type: "match", src: S,
        prompt: R`Match each acid name to its formula.`,
        choices: ["HCl", "HBr", "HI", "HF", "HClO3", "HClO4", "HClO2", "HNO3", "HNO2", "H2SO4", "H2SO3"],
        items: [
          { label: "Hydrochloric acid", answer: "HCl", why: R`"Hydro-…-ic" = binary acid (H + one nonmetal): H + Cl.` },
          { label: "Hydrobromic acid", answer: "HBr", why: R`Binary: H + Br.` },
          { label: "Hydroiodic acid", answer: "HI", why: R`Binary: H + I.` },
          { label: "Chloric acid", answer: "HClO3", why: R`"-ic" oxyacid of chlorate, $\ce{ClO3-}$.` },
          { label: "Perchloric acid", answer: "HClO4", why: R`"per-…-ic" = one more O than "-ic": perchlorate, $\ce{ClO4-}$.` },
          { label: "Nitric acid", answer: "HNO3", why: R`From nitrate, $\ce{NO3-}$. (Nitrous, $\ce{HNO2}$, is the weak one, from nitrite.)` },
          { label: "Sulfuric acid", answer: "H2SO4", why: R`From sulfate, $\ce{SO4^2-}$. (Sulfurous, $\ce{H2SO3}$, is weak.)` },
        ],
      },
      {
        n: 3, points: 1, type: "multi", src: S,
        prompt: R`Select <strong>all</strong> strong acids.`,
        options: [
          { text: R`$\ce{HCl}$`, correct: true, why: R`On the list.` },
          { text: R`$\ce{HF}$`, correct: false, why: R`The one weak hydrohalic acid.` },
          { text: R`$\ce{HNO3}$`, correct: true, why: R`On the list.` },
          { text: R`$\ce{HNO2}$`, correct: false, why: R`Nitrous acid: weak.` },
          { text: R`$\ce{H2SO4}$`, correct: true, why: R`On the list (its first proton).` },
          { text: R`$\ce{H2SO3}$`, correct: false, why: R`Sulfurous acid: weak.` },
          { text: R`$\ce{HClO4}$`, correct: true, why: R`On the list.` },
          { text: R`$\ce{HClO}$`, correct: false, why: R`Hypochlorous acid: weak.` },
          { text: R`$\ce{HI}$`, correct: true, why: R`On the list.` },
          { text: R`$\ce{H3PO4}$`, correct: false, why: R`Phosphoric acid: weak.` },
          { text: R`$\ce{CH3COOH}$`, correct: false, why: R`Acetic acid: ends in COOH, weak.` },
          { text: R`$\ce{HClO3}$`, correct: true, why: R`Chloric acid: on the course list.` },
        ],
      },
      {
        n: 4, points: 1, type: "match", src: "Lookalikes",
        prompt: R`Strong or weak? (Lookalike pairs: one letter or one oxygen apart.)`,
        choices: ["Strong", "Weak"],
        items: [
          { label: R`$\ce{HBr}$`, answer: "Strong", why: R`On the list.` },
          { label: R`$\ce{HF}$`, answer: "Weak", why: R`Same family as HBr, but weak.` },
          { label: R`$\ce{HNO3}$`, answer: "Strong", why: R`Nitric.` },
          { label: R`$\ce{HNO2}$`, answer: "Weak", why: R`Nitrous.` },
          { label: R`$\ce{H2SO4}$`, answer: "Strong", why: R`Sulfuric.` },
          { label: R`$\ce{H2SO3}$`, answer: "Weak", why: R`Sulfurous.` },
          { label: R`$\ce{HClO3}$`, answer: "Strong", why: R`Chloric (course list).` },
          { label: R`$\ce{HClO2}$`, answer: "Weak", why: R`Chlorous.` },
          { label: R`$\ce{HCN}$`, answer: "Weak", why: R`Not on the list.` },
          { label: R`$\ce{H2CO3}$`, answer: "Weak", why: R`Carbonic acid: not on the list.` },
        ],
      },
      {
        n: 5, points: 1, type: "match", src: "Naming",
        prompt: R`Name each chlorine oxyacid.`,
        choices: ["Hypochlorous acid", "Chlorous acid", "Chloric acid", "Perchloric acid", "Hydrochloric acid"],
        items: [
          { label: R`$\ce{HClO}$`, answer: "Hypochlorous acid", why: R`hypo-…-ous: the fewest O (hypochlorite, $\ce{ClO-}$). Weak.` },
          { label: R`$\ce{HClO2}$`, answer: "Chlorous acid", why: R`-ous (chlorite, $\ce{ClO2-}$). Weak.` },
          { label: R`$\ce{HClO3}$`, answer: "Chloric acid", why: R`-ic (chlorate, $\ce{ClO3-}$). Strong on the course list.` },
          { label: R`$\ce{HClO4}$`, answer: "Perchloric acid", why: R`per-…-ic: the most O (perchlorate, $\ce{ClO4-}$). Strong.` },
          { label: R`$\ce{HCl}$`, answer: "Hydrochloric acid", why: R`No oxygen: binary acid, hydro-…-ic. Strong.` },
        ],
      },
      {
        n: 6, points: 1, type: "single", src: "Lookalikes",
        prompt: R`Which list contains <strong>only</strong> strong acids?`,
        options: [
          { text: R`$\ce{HCl}$, $\ce{HF}$, $\ce{HNO3}$`, correct: false, why: R`HF is weak.` },
          { text: R`$\ce{HI}$, $\ce{HClO4}$, $\ce{H2SO4}$`, correct: true, why: R`All three are on the list.` },
          { text: R`$\ce{HBr}$, $\ce{HNO2}$, $\ce{HClO3}$`, correct: false, why: R`$\ce{HNO2}$ is weak.` },
          { text: R`$\ce{H2SO3}$, $\ce{HClO4}$, $\ce{HCl}$`, correct: false, why: R`$\ce{H2SO3}$ is weak.` },
        ],
      },
      {
        n: 7, points: 1, type: "single", src: "Trap · HF",
        prompt: R`HCl, HBr and HI are strong acids. Why is HF weak?`,
        options: [
          { text: "HF is insoluble in water", correct: false, why: R`HF is very soluble; it just doesn't ionize much.` },
          { text: "The H–F bond is short and strong, so little of the HF ionizes", correct: true, why: R`Acid strength of HX rises down the group as the H–X bond gets longer and weaker; F is at the top, so HF holds on to its proton.` },
          { text: "Fluorine is the least electronegative halogen", correct: false, why: R`It is the <em>most</em> electronegative.` },
          { text: "HF is a base, not an acid", correct: false, why: R`It is an acid, just a weak one.` },
        ],
      },
      {
        n: 8, points: 1, type: "single", src: "Rule of thumb",
        prompt: R`For oxyacids, the rule (# O) − (# H) ≥ 2 predicts "strong". Which acid does the rule correctly predict as <strong>weak</strong>?`,
        options: [
          { text: R`$\ce{HNO3}$`, correct: false, why: R`3 − 1 = 2: predicted strong, and it is strong.` },
          { text: R`$\ce{H2SO4}$`, correct: false, why: R`4 − 2 = 2: predicted strong, and it is strong.` },
          { text: R`$\ce{H3PO4}$`, correct: true, why: R`4 − 3 = 1: predicted weak, and phosphoric acid is weak, even though it has 4 O.` },
          { text: R`$\ce{HClO4}$`, correct: false, why: R`4 − 1 = 3: strong.` },
        ],
      },
      {
        n: 9, points: 1, type: "single", src: S + " · first proton",
        prompt: R`Table 4.2 lists "sulfuric acid (first proton)". What does that mean?`,
        options: [
          { text: R`$\ce{H2SO4 -> H+ + HSO4-}$ goes to completion; $\ce{HSO4-}$ then ionizes only partly`, correct: true, why: R`First step complete (strong). Second step, $\ce{HSO4- <=> H+ + SO4^2-}$, is a weak-acid equilibrium.` },
          { text: R`Both protons come off completely`, correct: false, why: R`Only the first one does.` },
          { text: R`Only half of the $\ce{H2SO4}$ ionizes`, correct: false, why: R`All of it loses its first proton.` },
          { text: R`$\ce{H2SO4}$ is strong only when concentrated`, correct: false, why: R`It is strong in dilute solution too; the label is about the second proton.` },
        ],
      },
      {
        n: 10, points: 1, type: "single", src: "Course rule · slide 42",
        prompt: R`The course's rule for an unfamiliar molecular compound that starts with H (or ends in COOH) and is not on the strong-acid list:`,
        options: [
          { text: "Treat it as a weak acid (weak electrolyte)", correct: true, why: R`Slide 42: "If it is NOT on the list of strong acids, it is a weak acid."` },
          { text: "Treat it as a strong acid", correct: false, why: R`The list is complete for this course.` },
          { text: "Treat it as a nonelectrolyte", correct: false, why: R`Acids give some ions.` },
          { text: "Treat it as a strong base", correct: false, why: R`Wrong family.` },
        ],
      },
      // ===================================================== Ionization and electrolytes
      {
        n: 11, points: 1, type: "single", src: "Ionization",
        prompt: R`Which equation correctly shows $\ce{HNO3}$ in water?`,
        options: [
          { text: R`$\ce{HNO3(aq) -> H+(aq) + NO3-(aq)}$`, correct: true, why: R`Strong: one-way arrow, complete ionization.` },
          { text: R`$\ce{HNO3(aq) <=> H+(aq) + NO3-(aq)}$, mostly on the left`, correct: false, why: R`That describes a weak acid.` },
          { text: R`$\ce{HNO3(aq) -> H2O(l) + NO2(g)}$`, correct: false, why: R`Not an ionization.` },
          { text: R`$\ce{HNO3(aq) -> HNO2(aq) + O(aq)}$`, correct: false, why: R`Nonsense.` },
        ],
      },
      {
        n: 12, points: 1, type: "multi", src: "Ionization · major species",
        prompt: R`Select <strong>all</strong> major species in 0.1 M $\ce{HClO4}(aq)$.`,
        options: [
          { text: R`$\ce{H+}$ (as $\ce{H3O+}$)`, correct: true, why: R`Complete ionization.` },
          { text: R`$\ce{ClO4-}$`, correct: true, why: R`The anion left behind.` },
          { text: R`$\ce{HClO4}$ molecules`, correct: false, why: R`Essentially none: strong acids ionize completely.` },
          { text: R`$\ce{H2O}$`, correct: true, why: R`The solvent is always a major species.` },
          { text: R`$\ce{OH-}$`, correct: false, why: R`Tiny in an acidic solution.` },
        ],
      },
      {
        n: 13, points: 1, type: "multi", src: "Ionization · major species",
        prompt: R`Select <strong>all</strong> major species in 0.1 M $\ce{HF}(aq)$.`,
        options: [
          { text: R`$\ce{HF}$ molecules`, correct: true, why: R`Weak: most of it stays un-ionized.` },
          { text: R`$\ce{H2O}$`, correct: true, why: R`Solvent.` },
          { text: R`$\ce{H+}$ and $\ce{F-}$ as the main species`, correct: false, why: R`Present, but only a few percent of the HF ionizes.` },
          { text: R`$\ce{F2}$`, correct: false, why: R`No redox happens here.` },
        ],
      },
      {
        n: 14, points: 1, type: "numeric", src: "Ionization · [H+]",
        prompt: R`What is $[\ce{H+}]$ in 0.050 M $\ce{HCl}$?`,
        answer: 0.050, rtol: 0.01, unit: "M",
        why: R`Strong, monoprotic: every HCl gives one $\ce{H+}$. $[\ce{H+}] = 0.050$ M.`,
      },
      {
        n: 15, points: 1, type: "numeric", src: "Ionization · [H+]",
        prompt: R`What is $[\ce{H+}]$ in 0.0200 M $\ce{HClO4}$?`,
        answer: 0.0200, rtol: 0.01, unit: "M",
        why: R`Strong, monoprotic: $[\ce{H+}] = 0.0200$ M.`,
      },
      {
        n: 16, points: 1, type: "single", src: "Electrolytes",
        prompt: R`Same concentration (0.10 M) of each. Which solution conducts electricity best?`,
        options: [
          { text: R`$\ce{HCl}$`, correct: true, why: R`Strong acid: fully ionized, the most ions.` },
          { text: R`$\ce{HF}$`, correct: false, why: R`Weak: few ions.` },
          { text: R`$\ce{CH3COOH}$`, correct: false, why: R`Weak: few ions.` },
          { text: R`$\ce{CH3OH}$`, correct: false, why: R`Nonelectrolyte: no ions.` },
        ],
      },
      {
        n: 17, points: 1, type: "single", src: "Electrolytes · ACS PQ-1",
        prompt: R`Which is the strongest electrolyte in dilute aqueous solution?`,
        options: [
          { text: R`$\ce{HClO4}$`, correct: true, why: R`The only strong acid here.` },
          { text: R`$\ce{HCN}$`, correct: false, why: R`Weak.` },
          { text: R`$\ce{HF}$`, correct: false, why: R`Weak: the hydrohalic trap.` },
          { text: R`$\ce{HNO2}$`, correct: false, why: R`Weak: nitrous, not nitric.` },
        ],
      },
      // ===================================================== Net ionic equations
      {
        n: 18, points: 1, type: "single", src: "Net ionic",
        prompt: R`Net ionic equation for $\ce{HCl(aq) + NaOH(aq)}$:`,
        options: [
          { text: R`$\ce{H+(aq) + OH-(aq) -> H2O(l)}$`, correct: true, why: R`Both are strong, so both are written as ions; $\ce{Na+}$ and $\ce{Cl-}$ are spectators.` },
          { text: R`$\ce{HCl(aq) + OH-(aq) -> Cl-(aq) + H2O(l)}$`, correct: false, why: R`HCl is strong: write it as $\ce{H+ + Cl-}$.` },
          { text: R`$\ce{Na+(aq) + Cl-(aq) -> NaCl(s)}$`, correct: false, why: R`NaCl is soluble; no precipitate.` },
          { text: R`No reaction`, correct: false, why: R`Neutralization happens.` },
        ],
      },
      {
        n: 19, points: 1, type: "single", src: "Net ionic · weak acid",
        prompt: R`Net ionic equation for $\ce{HF(aq) + NaOH(aq)}$:`,
        options: [
          { text: R`$\ce{H+(aq) + OH-(aq) -> H2O(l)}$`, correct: false, why: R`Only right when the acid is strong.` },
          { text: R`$\ce{HF(aq) + OH-(aq) -> F-(aq) + H2O(l)}$`, correct: true, why: R`HF is weak, so it stays written as a molecule; $\ce{Na+}$ is the only spectator.` },
          { text: R`$\ce{HF(aq) + Na+(aq) -> NaF(s) + H+(aq)}$`, correct: false, why: R`NaF is soluble, and OH⁻ is the base here.` },
          { text: R`$\ce{F-(aq) + Na+(aq) -> NaF(aq)}$`, correct: false, why: R`No net change: both are spectator-type ions.` },
        ],
      },
      {
        n: 20, points: 1, type: "single", src: "Net ionic · weak base",
        prompt: R`Net ionic equation for $\ce{HNO3(aq) + NH3(aq)}$:`,
        options: [
          { text: R`$\ce{H+(aq) + NH3(aq) -> NH4+(aq)}$`, correct: true, why: R`Strong acid → $\ce{H+}$; weak base $\ce{NH3}$ stays molecular; $\ce{NO3-}$ is a spectator.` },
          { text: R`$\ce{H+(aq) + OH-(aq) -> H2O(l)}$`, correct: false, why: R`$\ce{NH3}$ is not a hydroxide; there is no $\ce{OH-}$ to write.` },
          { text: R`$\ce{HNO3(aq) + NH3(aq) -> NH4NO3(s)}$`, correct: false, why: R`$\ce{NH4NO3}$ is soluble, and $\ce{HNO3}$ should be split.` },
          { text: R`$\ce{NO3-(aq) + NH4+(aq) -> NH4NO3(aq)}$`, correct: false, why: R`Spectators only.` },
        ],
      },
      {
        n: 21, points: 1, type: "numeric", src: "Slides 55–57 · titration",
        prompt: R`How many milliliters of 0.10 M HCl are needed to completely neutralize 40. mL of 0.20 M $\ce{Ba(OH)2}$? &nbsp; $\ce{2HCl + Ba(OH)2 -> BaCl2 + 2H2O}$`,
        answer: 160, rtol: 0.01, unit: "mL",
        why: R`$\ce{Ba(OH)2}$: $0.040\ \text{L}\times0.20\ \text{M} = 0.0080$ mol → $\ce{OH-}$ = 0.016 mol (2 per formula unit) → 0.016 mol HCl → $0.016/0.10 = 0.16$ L = 160 mL.`,
      },
      // ===================================================== Strong bases
      {
        n: 22, points: 1, type: "multi", src: S + " · bases",
        prompt: R`Select <strong>all</strong> strong bases.`,
        options: [
          { text: R`$\ce{LiOH}$`, correct: true, why: R`Group 1A hydroxide.` },
          { text: R`$\ce{KOH}$`, correct: true, why: R`Group 1A hydroxide.` },
          { text: R`$\ce{CsOH}$`, correct: true, why: R`Group 1A hydroxide.` },
          { text: R`$\ce{Mg(OH)2}$`, correct: false, why: R`Group 2A, but light and barely soluble: not on the list.` },
          { text: R`$\ce{Ca(OH)2}$`, correct: true, why: R`Heavy group 2A hydroxide.` },
          { text: R`$\ce{Ba(OH)2}$`, correct: true, why: R`Heavy group 2A hydroxide.` },
          { text: R`$\ce{Al(OH)3}$`, correct: false, why: R`Insoluble (slides 40–41).` },
          { text: R`$\ce{NH3}$`, correct: false, why: R`Weak base.` },
          { text: R`$\ce{Fe(OH)3}$`, correct: false, why: R`Insoluble transition-metal hydroxide.` },
        ],
      },
      {
        n: 23, points: 1, type: "single", src: "Slides 40–41 · YOUR TURN",
        prompt: R`Why isn't $\ce{Al(OH)3}$ classified as a strong base?`,
        options: [
          { text: R`$\ce{Al(OH)3}$ is not basic when dissolved in water.`, correct: false, why: R`The little that dissolves does give $\ce{OH-}$.` },
          { text: R`$\ce{Al(OH)3}$ is insoluble in water.`, correct: true, why: R`A strong base must dissolve and dissociate completely; $\ce{Al(OH)3}$ barely dissolves.` },
          { text: R`$\ce{Al(OH)3}$ is a strong acid in water, not basic.`, correct: false, why: R`It is not an acid in water.` },
          { text: R`$\ce{Al(OH)3}$ is a weak acid in water, not basic.`, correct: false, why: R`Solubility is the reason.` },
        ],
      },
      {
        n: 24, points: 1, type: "single", src: "Weak base",
        prompt: R`$\ce{NH3}$ is classified as:`,
        options: [
          { text: "A strong base: it releases OH⁻ completely", correct: false, why: R`It has no OH⁻ to release.` },
          { text: "A weak base: it takes H⁺ from only a small fraction of the water molecules", correct: true, why: R`$\ce{NH3 + H2O <=> NH4+ + OH-}$, mostly on the left. Weak electrolyte.` },
          { text: "A weak acid", correct: false, why: R`It accepts H⁺; it doesn't donate it.` },
          { text: "A nonelectrolyte", correct: false, why: R`It makes some ions, so it is a weak electrolyte.` },
        ],
      },
      {
        n: 25, points: 1, type: "numeric", src: "Bases · [OH−]",
        prompt: R`What is $[\ce{OH-}]$ in 0.10 M $\ce{KOH}$?`,
        answer: 0.10, rtol: 0.01, unit: "M",
        why: R`One $\ce{OH-}$ per KOH, complete dissociation: 0.10 M.`,
      },
      {
        n: 26, points: 1, type: "numeric", src: "Bases · [OH−]",
        prompt: R`What is $[\ce{OH-}]$ in 0.015 M $\ce{Ba(OH)2}$?`,
        answer: 0.030, rtol: 0.01, unit: "M",
        why: R`$\ce{Ba(OH)2 -> Ba^2+ + 2OH-}$: twice the concentration, $2\times0.015 = 0.030$ M.`,
      },
      {
        n: 27, points: 1, type: "single", src: "Bases",
        prompt: R`Which hydroxide is <strong>not</strong> a strong base?`,
        options: [
          { text: R`$\ce{RbOH}$`, correct: false, why: R`Group 1A: strong.` },
          { text: R`$\ce{Sr(OH)2}$`, correct: false, why: R`Heavy group 2A: strong.` },
          { text: R`$\ce{Mg(OH)2}$`, correct: true, why: R`Light group 2A and barely soluble ("milk of magnesia" is a suspension).` },
          { text: R`$\ce{NaOH}$`, correct: false, why: R`Group 1A: strong.` },
        ],
      },
      // ===================================================== Mixed classification
      {
        n: 28, points: 1, type: "match", src: "Slide 42 · classification",
        prompt: R`Classify each substance dissolved in water.`,
        choices: ["Strong electrolyte", "Weak electrolyte", "Nonelectrolyte"],
        items: [
          { label: R`$\ce{HClO3}$`, answer: "Strong electrolyte", why: R`Strong acid (course list).` },
          { label: R`$\ce{HCOOH}$`, answer: "Weak electrolyte", why: R`Ends in COOH: weak acid.` },
          { label: R`$\ce{KBr}$`, answer: "Strong electrolyte", why: R`Soluble ionic compound.` },
          { label: R`$\ce{C2H5OH}$`, answer: "Nonelectrolyte", why: R`Molecular, not an acid or base.` },
          { label: R`$\ce{CH3NH2}$`, answer: "Weak electrolyte", why: R`Amine: weak base like $\ce{NH3}$.` },
          { label: R`$\ce{Sr(OH)2}$`, answer: "Strong electrolyte", why: R`Strong base.` },
          { label: R`$\ce{HNO2}$`, answer: "Weak electrolyte", why: R`Weak acid.` },
        ],
      },
      {
        n: 29, points: 1, type: "single", src: "Trap · 'H' in the formula",
        prompt: R`Which compound starts with H but is <strong>not</strong> an acid in water?`,
        options: [
          { text: R`$\ce{H2O}$`, correct: true, why: R`Slide 42's own counter-example: water is the solvent, a (very) weak electrolyte, not an acid in this sense.` },
          { text: R`$\ce{HI}$`, correct: false, why: R`Strong acid.` },
          { text: R`$\ce{HCN}$`, correct: false, why: R`Weak acid.` },
          { text: R`$\ce{H2SO3}$`, correct: false, why: R`Weak acid.` },
        ],
      },
      {
        n: 30, points: 1, type: "single", src: "Concentration vs strength",
        prompt: R`0.0010 M HCl versus 1.0 M acetic acid: which statement is right?`,
        options: [
          { text: "HCl is still the strong acid: it is 100% ionized at any concentration", correct: true, why: R`"Strong" is the fraction ionized, not the amount. Dilute HCl is a dilute strong acid; concentrated acetic acid is a concentrated weak acid.` },
          { text: "Acetic acid becomes a strong acid because it is more concentrated", correct: false, why: R`Concentration doesn't change which list an acid is on.` },
          { text: "HCl becomes a weak acid when diluted", correct: false, why: R`Diluting doesn't stop it from ionizing completely.` },
          { text: "They are equally strong", correct: false, why: R`One ionizes completely, the other only a few percent.` },
        ],
      },
      {
        n: 31, points: 1, type: "numeric", src: "Diprotic · [H+]",
        prompt: R`Counting only the first proton (as Table 4.2 does), what is $[\ce{H+}]$ in 0.10 M $\ce{H2SO4}$?`,
        answer: 0.10, rtol: 0.01, unit: "M",
        why: R`The first ionization is complete: 0.10 M $\ce{H+}$ and 0.10 M $\ce{HSO4-}$. The weak second step adds a little more in reality, but not "another 0.10 M".`,
      },
      {
        n: 32, points: 1, type: "multi", src: S + " · recall",
        prompt: R`Select <strong>all</strong> the halogen-containing strong acids on the course list.`,
        options: [
          { text: R`$\ce{HCl}$`, correct: true, why: R`Binary.` },
          { text: R`$\ce{HBr}$`, correct: true, why: R`Binary.` },
          { text: R`$\ce{HI}$`, correct: true, why: R`Binary.` },
          { text: R`$\ce{HF}$`, correct: false, why: R`Weak.` },
          { text: R`$\ce{HClO3}$`, correct: true, why: R`Oxyacid, on the course list.` },
          { text: R`$\ce{HClO4}$`, correct: true, why: R`Oxyacid.` },
          { text: R`$\ce{HClO2}$`, correct: false, why: R`Chlorous: weak.` },
          { text: R`$\ce{HBrO}$`, correct: false, why: R`Hypobromous: weak.` },
        ],
      },
    ],
  };
})();

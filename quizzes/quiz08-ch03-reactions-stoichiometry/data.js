/* Quiz 8 — Chapter 3: Chemical Reactions and Stoichiometry.
 * Every question posed in the Ch. 3 lecture deck (181.3_Ch_3_2026, 64 slides; 15 were hidden in the
 * instructor's original: 4, 25, 27, 28, 34, 37, 39, 40, 41, 50, 53–57): the YOUR TURN slides, the
 * "Example from homework" / "past exam" slides (several are screenshots with no slide text), the
 * worked examples, and the follow-up questions asked on content slides ("What if you have only 15 g?").
 * Plus questions added while vetting (tagged "Added" in `src`): % N in urea, the GDP comparison,
 * the conversion map, a C2H3 empirical formula needing ×2, the CO2 mass in the Skittles reaction.
 *
 * Deck errata (noted in the explanations):
 *  - Slide 59: "Try CH: %H = 1×1.01/13.0 × 100% = 7.21%". The arithmetic gives 7.77%.
 *  - Slide 38: the phosphorus balance is written "2 + 4x = z + v"; the unknown is w (2 + 4x = z + w).
 *  - Slide 18: natural carbon's molar mass is written "M(²C) = 12 g/mol" and "12.01 g."; it is
 *    M(C) = 12.01 g/mol.
 *  - Slide 61: the 100-g step lists H as 5.15 g, but the given composition is 5.14% H (no effect).
 *  - Slide 22 uses 198 g/mol for gold (196.97); the 2-sig-fig answer, 0.14 g, is unchanged.
 *  - Slides 51–52 carry stray answer options (0.9 / 1.8 / 3.6 / 5.4 mol) left over from slide 44.
 *  - "Stochiometry" (slides 1, 42, 44) is spelled stoichiometry.
 *
 * Field reference: quizzes/quiz02-ch08-chemical-bonding/data.js.
 */
(function () {
  const R = String.raw;
  const S3 = 0.006; // ≈ 3 significant figures

  window.QUIZ = {
    id: "chem181-quiz08-ch03-reactions-stoichiometry",
    course: "CHEM 181",
    title: "Quiz 8 — Ch. 3: Chemical Reactions and Stoichiometry",
    scoring: "Every question is worth 1 point. Single-choice and numeric questions are all or nothing; match questions are scored per item; multi-select questions are scored right-minus-wrong per option. An unanswered question scores 0.",
    toolsNote: R`Tags show the source slide; "hidden" means the instructor had hidden that slide. Typed answers accept scientific notation ($6.02\times10^{23}$ as <code>6.02e23</code> or <code>6.02x10^23</code>). Atomic weights (g/mol): H 1.01, C 12.01, N 14.01, O 16.00, Na 22.99, S 32.07, Cl 35.45, K 39.10, Fe 55.85, Cu 63.55, Au 196.97. $N_A = 6.02\times10^{23}\ \text{mol}^{-1}$; $1$ a.m.u. $= 1.66\times10^{-24}$ g; $1\ \text{Å} = 10^{-10}$ m.`,
    questions: [
      // ===================================================== Formula weight and percent composition (slides 3–8)
      {
        n: 1, points: 1, type: "numeric", src: "Slide 5",
        prompt: R`What is the molecular mass (formula weight) of glucose, $\ce{C6H12O6}$? (C 12.01, H 1.01, O 16.00)`,
        answer: 180.18, rtol: 1e-3, unit: "a.m.u.",
        why: R`$6(12.01) + 12(1.01) + 6(16.00) = 72.06 + 12.12 + 96.00 = 180.18$ a.m.u. Molecular mass = the sum of the atomic weights of every atom in the molecule.`,
      },
      {
        n: 2, points: 1, type: "numeric", src: "Slide 6 · HW",
        prompt: R`Formula weight of urea (structure shown)?`,
        figure: { img: "img/s06_urea.png", alt: "Urea: a central C double-bonded to O, single-bonded to two NH2 groups" },
        answer: 60.07, rtol: 1e-3, unit: "a.m.u.",
        why: R`Urea is $\ce{CO(NH2)2}$: 1 O, 1 C, 2 N, 4 H. $16.00 + 12.01 + 2(14.01) + 4(1.01) = 60.07$ a.m.u. Count every H on both $\ce{NH2}$ groups.`,
      },
      {
        n: 3, points: 1, type: "match", src: "Slide 7",
        prompt: R`Percent composition of glucose, $\ce{C6H12O6}$ (formula weight 180.2 a.m.u.). Match each element to its mass percent.`,
        choices: ["6.7%", "40.0%", "53.3%"],
        items: [
          { label: "Carbon", answer: "40.0%", why: R`$\dfrac{6 \times 12.0}{180.2} \times 100\% = 40.0\%$.` },
          { label: "Hydrogen", answer: "6.7%", why: R`$\dfrac{12 \times 1.0}{180.2} \times 100\% = 6.7\%$. Most atoms, least mass.` },
          { label: "Oxygen", answer: "53.3%", why: R`$\dfrac{6 \times 16.0}{180.2} \times 100\% = 53.3\%$. The three add to 100%.` },
        ],
      },
      {
        n: 4, points: 1, type: "numeric", src: "Slide 8 · HW",
        prompt: R`Calculate the percentage by mass of oxygen in morphine, $\ce{C17H19NO3}$.`,
        answer: 16.8, rtol: S3, unit: "%",
        why: R`Formula weight: $17(12.01) + 19(1.01) + 14.01 + 3(16.00) = 285.4$ a.m.u. $\%\text{O} = \dfrac{3 \times 16.00}{285.4} \times 100\% = 16.8\%$.`,
      },
      {
        n: 5, points: 1, type: "numeric", src: "Added · slides 6–7",
        prompt: R`What is the mass percent of nitrogen in urea, $\ce{CO(NH2)2}$ (formula weight 60.07 a.m.u.)?`,
        answer: 46.6, rtol: S3, unit: "%",
        why: R`$\%\text{N} = \dfrac{2 \times 14.01}{60.07} \times 100\% = 46.6\%$. (Why urea is a nitrogen fertilizer.)`,
      },

      // ===================================================== The mole and Avogadro's number (slides 9–15)
      {
        n: 6, points: 1, type: "single", src: "Slides 10–11",
        prompt: R`One mole is defined as`,
        options: [
          { text: R`the mass of one molecule in grams`, correct: false, why: R`That would be about $10^{-23}$ g; a mole is a count, not a mass.` },
          { text: R`the volume occupied by 22.4 L of any substance`, correct: false, why: R`22.4 L is the molar volume of an ideal gas at STP, not the definition of the mole.` },
          { text: R`the number of particles equal to the number of atoms in exactly 12 g of $\ce{^{12}C}$`, correct: true, why: R`That number is $N_A = 6.02\times10^{23}$, Avogadro's number. Think "super-dozen": a dozen is 12 of anything; a mole is $6.02\times10^{23}$ of anything.` },
          { text: R`the number of atoms in 1 g of hydrogen gas`, correct: false, why: R`Close in number but not the definition, and 1 g of $\ce{H2}$ is only 0.5 mol of molecules.` },
        ],
      },
      {
        n: 7, points: 1, type: "numeric", src: "Slide 11",
        prompt: R`How many atoms are in 12 g of carbon-12? (Each ¹²C atom is exactly 12 a.m.u.; $1$ a.m.u. $= 1.66\times10^{-24}$ g.)`,
        answer: 6.02e23, rtol: S3, unit: "atoms", answerText: R`$6.02\times10^{23}$ atoms`,
        why: R`$N = \dfrac{12\ \text{g}}{12 \times 1.66\times10^{-24}\ \text{g}} = \dfrac{1}{1.66\times10^{-24}} = 6.02\times10^{23}$. That is Avogadro's number, $N_A$; as a constant, $N_A = 6.02\times10^{23}\ \text{mol}^{-1}$.`,
      },
      {
        n: 8, points: 1, type: "numeric", src: "Added · slide 10",
        prompt: R`Slide 10 says 100 mL of water contains about $3.3\times10^{24}$ molecules. Check it: density 1.00 g/mL, molar mass 18.0 g/mol. How many molecules?`,
        answer: 3.34e24, rtol: 0.02, unit: "molecules", answerText: R`$3.3\times10^{24}$ molecules`,
        why: R`$100\ \text{g} / 18.0\ \text{g/mol} = 5.56$ mol; $5.56 \times 6.02\times10^{23} = 3.34\times10^{24}$ molecules.`,
      },
      {
        n: 9, points: 1, type: "numeric", src: "Slide 12",
        prompt: R`If you had 1 mol of pennies, what would be your net worth, in dollars?`,
        answer: 6.02e21, rtol: S3, unit: "dollars", answerText: R`$6.02\times10^{21}$ dollars (six sextillion)`,
        why: R`Net worth = (number of pennies) × (value of one penny) $= 6.02\times10^{23} \times 0.01 = 6.02\times10^{21}$ dollars.`,
      },
      {
        n: 10, points: 1, type: "numeric", src: "Added · slide 12",
        prompt: R`US GDP in 2024 was 29 trillion dollars ($2.9\times10^{13}$). A mole of pennies ($6.02\times10^{21}$ dollars) is about how many times that?`,
        answer: 2.08e8, rtol: 0.02, answerText: R`$\approx 2.1\times10^{8}$ (two hundred million times)`,
        why: R`$\dfrac{6.02\times10^{21}}{2.9\times10^{13}} = 2.1\times10^{8}$. Avogadro's number is very big.`,
      },
      {
        n: 11, points: 1, type: "numeric", src: "Slide 13 · HW",
        prompt: R`How many carbon atoms are there in 5 mol of dimethylsulfoxide ($\ce{C2H6SO}$)?`,
        answer: 6.02e24, rtol: S3, unit: "C atoms", answerText: R`$6.02\times10^{24}$ C atoms`,
        why: R`2 C atoms per molecule: $2 \times 5\ \text{mol} = 10$ mol of C atoms; $10 \times 6.02\times10^{23} = 6.02\times10^{24}$. Forgetting the 2 gives $3.01\times10^{24}$, the number of <em>molecules</em>.`,
      },
      {
        n: 12, points: 1, type: "single", src: "Slide 14 · HW",
        prompt: R`1 mole of which of the following will have the largest mass?`,
        options: [
          { text: "gold", correct: true, why: R`Same number of atoms in each mole, so the heaviest atom wins: Au 196.97 g/mol vs Mg 24.31, C 12.01, Li 6.94.` },
          { text: "carbon", correct: false, why: R`12.01 g/mol.` },
          { text: "lithium", correct: false, why: R`6.94 g/mol: the lightest of the four.` },
          { text: "magnesium", correct: false, why: R`24.31 g/mol.` },
          { text: "1 mole of any element will contain the same mass.", correct: false, why: R`Same <em>number</em> of atoms, different masses.` },
        ],
      },
      {
        n: 13, points: 1, type: "numeric", src: "Slide 15 · Past exam",
        prompt: R`Imagine a chain made of 1 mole of gold atoms arranged single-file along a straight line. Given the atomic radius of gold $R = 1.7$ Å, calculate the length of this chain in kilometers.`,
        answer: 2.0e11, rtol: 0.03, unit: "km", answerText: R`$2.0\times10^{11}$ km`,
        why: R`Each atom takes one diameter, $2R$: $L = 2R \times N_A = 2 \times 1.7\times10^{-10}\ \text{m} \times 6.02\times10^{23} = 2.0\times10^{14}$ m $= 2.0\times10^{11}$ km. That's about 0.02 light-years (1 ly ≈ 10 trillion km). Using $R$ instead of $2R$ gives half the answer.`,
      },
      {
        n: 14, points: 1, type: "numeric", src: "Slide 15 · Past exam",
        prompt: R`The same 1-mole gold chain ($2.0\times10^{11}$ km) is how many times the Earth–Sun distance (1 astronomical unit = 150,000,000 km)?`,
        answer: 1.35e3, rtol: 0.03, answerText: R`≈ 1300–1400 (more than 1000 times)`,
        why: R`$\dfrac{2.0\times10^{11}\ \text{km}}{1.5\times10^{8}\ \text{km}} \approx 1.3\times10^3$ (with the unrounded $2.05\times10^{11}$ km, $1.4\times10^3$). The slide: "more than 1000 times the distance from Earth to Sun".`,
      },

      // ===================================================== Molar mass (slides 16–22)
      {
        n: 15, points: 1, type: "numeric", src: "Slide 17",
        prompt: R`What is the mass of one $\ce{H2O}$ molecule (18.0 a.m.u.), in grams? ($1$ a.m.u. $= 1.66\times10^{-24}$ g.)`,
        answer: 2.99e-23, rtol: S3, unit: "g", answerText: R`$2.99\times10^{-23}$ g`,
        why: R`$18.0 \times 1.66\times10^{-24}\ \text{g} = 2.99\times10^{-23}$ g. Then 1 mol: $6.02\times10^{23} \times 2.99\times10^{-23}\ \text{g} = 18.0$ g.`,
      },
      {
        n: 16, points: 1, type: "numeric", src: "Slide 17",
        prompt: R`What volume does 1 mole of liquid water occupy? (Molar mass 18.0 g/mol, density 1.00 g/mL.)`,
        answer: 18.0, rtol: S3, unit: "mL", answerText: "18.0 mL (molar volume 18.0 mL/mol)",
        why: R`Mass of 1 mol = 18.0 g; volume $= 18.0\ \text{g} / 1.00\ \text{g/mL} = 18.0$ mL, about a tablespoon.`,
      },
      {
        n: 17, points: 1, type: "single", src: "Slides 18–19",
        prompt: R`The atomic mass of boron is 10.81 a.m.u. What is its molar mass?`,
        options: [
          { text: R`$10.81\times6.02\times10^{23}$ g/mol`, correct: false, why: R`Multiplying a.m.u. by $N_A$ is right only if you also convert a.m.u. to grams: $10.81 \times 1.66\times10^{-24}\ \text{g} \times 6.02\times10^{23} = 10.81$ g.` },
          { text: R`$10.81/(6.02\times10^{23})$ g/mol`, correct: false, why: R`That is roughly the mass of one atom expressed wrongly.` },
          { text: "10.81 g/mol", correct: true, why: R`1 a.m.u. of atomic/molecular mass corresponds to 1 g/mol of molar mass. Same number, units g/mol. ($\mathcal{M} = m \cdot N_A$.)` },
          { text: "12 g/mol, by definition", correct: false, why: R`12 g/mol exactly is ¹²C only.` },
        ],
      },
      {
        n: 18, points: 1, type: "single", src: "Slide 18",
        prompt: R`One mole of ¹²C has a mass of exactly 12 g. Why does one mole of carbon from the periodic table weigh 12.01 g?`,
        options: [
          { text: "Natural carbon is a mixture of ¹²C, ¹³C, etc., so the average atom weighs slightly more than 12 a.m.u.", correct: true, why: R`Molar mass of an element = its atomic weight (a weighted isotope average) in g/mol. <b>Deck erratum:</b> slide 18 writes "$\mathcal{M}(^2\text{C}) = 12$ g/mol" and "12.01 g."; it is $\mathcal{M}(\text{C}) = 12.01$ g/mol.` },
          { text: "A mole of natural carbon contains slightly more atoms than a mole of ¹²C.", correct: false, why: R`Every mole has exactly $N_A$ particles.` },
          { text: "The extra 0.01 g is the mass of the electrons.", correct: false, why: R`The 12 a.m.u. of a ¹²C atom already includes its electrons.` },
          { text: "Measurement error in the periodic table.", correct: false, why: R`The value reflects isotope abundance.` },
        ],
      },
      {
        n: 19, points: 1, type: "single", src: "Slide 20 · HW",
        prompt: R`What has more mass, a mole of water ($\ce{H2O}$) or a mole of glucose ($\ce{C6H12O6}$)?`,
        options: [
          { text: "A mole of water.", correct: false, why: R`18.0 g.` },
          { text: "A mole of glucose.", correct: true, why: R`180.2 g vs 18.0 g. Same number of molecules; each glucose molecule is 10× heavier.` },
          { text: "They have the same mass.", correct: false, why: R`Same <em>number</em> of molecules, not the same mass.` },
          { text: "Need to know the respective densities of water and glucose in order to answer the question.", correct: false, why: R`Density relates mass to volume; molar mass alone settles this.` },
        ],
      },
      {
        n: 20, points: 1, type: "single", src: "Slide 21 · HW",
        prompt: R`What contains more molecules: a mole of water ($\ce{H2O}$) or a mole of glucose ($\ce{C6H12O6}$)?`,
        options: [
          { text: "A mole of water.", correct: false, why: R`A mole is a fixed count.` },
          { text: "A mole of glucose.", correct: false, why: R`More mass, not more molecules.` },
          { text: "They each contain the same number of molecules.", correct: true, why: R`One mole of anything contains $N_A = 6.02\times10^{23}$ particles.` },
          { text: "Need to know Avogadro's number to answer the question.", correct: false, why: R`They're equal whatever the value of $N_A$.` },
        ],
      },
      {
        n: 21, points: 1, type: "numeric", src: "Slide 22",
        prompt: R`A chain of gold atoms is arranged single-file along a straight line reaching from Earth to Sun, $L = 1$ astronomical unit $= 150$ million km. Atomic radius of gold $R = 1.7$ Å. How many atoms is that?`,
        answer: 4.4e20, rtol: 0.01, unit: "atoms", answerText: R`$4.4\times10^{20}$ atoms`,
        why: R`$N = \dfrac{L}{2R} = \dfrac{1.50\times10^{11}\ \text{m}}{2 \times 1.7\times10^{-10}\ \text{m}} = 4.4\times10^{20}$ atoms.`,
      },
      {
        n: 22, points: 1, type: "numeric", src: "Slide 22",
        prompt: R`Same Earth-to-Sun gold chain ($4.4\times10^{20}$ atoms). How many grams of gold is it?`,
        answer: 0.144, rtol: 0.05, unit: "g", answerText: "0.14 g",
        why: R`$n = \dfrac{4.4\times10^{20}}{6.02\times10^{23}\ \text{mol}^{-1}} = 7.3\times10^{-4}$ mol; $m = 7.3\times10^{-4}\ \text{mol} \times 197\ \text{g/mol} = 0.14$ g. A chain to the Sun weighs about a seventh of a gram. (The slide uses 198 g/mol; Au is 196.97. Same answer to 2 sig figs.)`,
      },

      // ===================================================== Conversions (slides 23–26)
      {
        n: 23, points: 1, type: "match", src: "Added · slide 23",
        prompt: R`The conversion map: Grams ⇄ Moles ⇄ Formula units. What do you do for each step?`,
        choices: ["Divide by molar mass", "Multiply by molar mass", "Multiply by Avogadro's number", "Divide by Avogadro's number"],
        items: [
          { label: "Grams → moles", answer: "Divide by molar mass", why: R`$n = m / \mathcal{M}$.` },
          { label: "Moles → grams", answer: "Multiply by molar mass", why: R`$m = n \mathcal{M}$.` },
          { label: "Moles → number of particles", answer: "Multiply by Avogadro's number", why: R`$N = n N_A$.` },
          { label: "Number of particles → moles", answer: "Divide by Avogadro's number", why: R`$n = N / N_A$.` },
        ],
      },
      {
        n: 24, points: 1, type: "numeric", src: "Slide 23",
        prompt: R`How many atoms are in 3 g of copper (Cu, 63.55 g/mol)?`,
        answer: 2.84e22, rtol: 0.06, unit: "atoms", answerText: R`$2.8\times10^{22}$ atoms ($3\times10^{22}$ to 1 sig fig)`,
        why: R`$n = \dfrac{3\ \text{g}}{63.55\ \text{g/mol}} = 0.0472$ mol; $N = n N_A = 0.0472 \times 6.02\times10^{23} = 2.8\times10^{22}$ atoms.`,
      },
      {
        n: 25, points: 1, type: "numeric", src: "Slide 24 · HW",
        prompt: R`How many molecules of methanol are there in 64 g of methanol ($\ce{CH3OH}$)?`,
        answer: 1.2e24, rtol: 0.01, unit: "molecules", answerText: R`$1.2\times10^{24}$ molecules`,
        why: R`Molar mass $\approx 32$ g/mol; $64\ \text{g} / 32\ \text{g/mol} = 2.0$ mol; $2.0 \times N_A = 1.2\times10^{24}$ molecules.`,
      },
      {
        n: 26, points: 1, type: "single", src: "Slide 25 · HW · hidden",
        prompt: R`How many moles of carbon monoxide are there in 36.55 g of carbon monoxide?`,
        options: [
          { text: "0.9291", correct: false, why: R`Not $36.55 / 28.01$.` },
          { text: "0.8452", correct: false, why: R`Not from these numbers.` },
          { text: "2.589", correct: false, why: R`Not from these numbers.` },
          { text: "1.305", correct: true, why: R`Molar mass CO $= 12.01 + 16.00 = 28.01$ g/mol; $36.55 / 28.01 = 1.305$ mol.` },
          { text: "3.046", correct: false, why: R`That's $36.55 / 12.00$: carbon's molar mass alone.` },
        ],
      },
      {
        n: 27, points: 1, type: "numeric", src: "Slide 26 · HW",
        prompt: R`How many $\ce{H2O}$ molecules are there in a 180 mL cup of water? (Density 1.0 g/mL.)`,
        answer: 6.0e24, rtol: 0.01, unit: "molecules", answerText: R`$6.0\times10^{24}$ molecules`,
        why: R`180 mL × 1.0 g/mL = 180 g; $180\ \text{g} / 18\ \text{g/mol} = 10.$ mol; $10. \times N_A = 6.0\times10^{24}$ molecules.`,
      },

      // ===================================================== Empirical formulas (slides 27–28, 58–64)
      {
        n: 28, points: 1, type: "match", src: "Slide 27",
        prompt: R`Give the empirical formula for each compound.`,
        choices: ["CH", "CH₂O", "C₂H₅", "C₄H₉", "H₂O"],
        items: [
          { label: R`Butane, $\ce{C4H10}$`, answer: "C₂H₅", why: R`Divide by 2.` },
          { label: R`Octane, $\ce{C8H18}$`, answer: "C₄H₉", why: R`Divide by 2.` },
          { label: R`Benzene, $\ce{C6H6}$`, answer: "CH", why: R`Divide by 6.` },
          { label: R`Water, $\ce{H2O}$`, answer: "H₂O", why: R`Already the lowest ratio.` },
          { label: R`Glucose, $\ce{C6H12O6}$`, answer: "CH₂O", why: R`<b>Added.</b> Divide by 6.` },
        ],
      },
      {
        n: 29, points: 1, type: "single", src: "Slide 28 · YOUR TURN · hidden",
        prompt: R`Could the empirical formulas be used to tell the difference in the properties of acetylene and benzene? The corresponding <em>molecular</em> formulas are $\ce{C2H2}$ for acetylene and $\ce{C6H6}$ for benzene.`,
        options: [
          { text: "Yes, because the empirical formula uniquely describes the compound.", correct: false, why: R`It doesn't: different compounds can share one.` },
          { text: "No, because the empirical formulas of acetylene and benzene are the same: CH.", correct: true, why: R`Both reduce to 1:1. The empirical formula gives proportions, not the actual number of atoms per molecule.` },
        ],
      },
      {
        n: 30, points: 1, type: "numeric", src: "Slide 59",
        prompt: R`A hydrocarbon compound has an empirical formula $\ce{CH2}$ (14.0 g/mol). What is the percentage of hydrogen by mass? (H 1.01)`,
        answer: 14.4, rtol: S3, unit: "%",
        why: R`$\%\text{H} = \dfrac{2 \times 1.01}{14.0} \times 100\% = 14.4\%$. Every compound with empirical formula $\ce{CH2}$ (ethylene, cyclohexane, polyethylene...) has this composition.`,
      },
      {
        n: 31, points: 1, type: "single", src: "Slide 59",
        prompt: R`Reverse question: a hydrocarbon compound has a 14.4% mass percentage of hydrogen. What is the empirical formula?`,
        options: [
          { text: "CH", correct: false, why: R`$\%\text{H} = 1.01/13.0 = 7.77\%$. <b>Deck erratum:</b> slide 59 prints 7.21%; the arithmetic gives 7.77%.` },
          { text: R`$\ce{C2H3}$`, correct: false, why: R`$\%\text{H} = 3.03/27.0 = 11.2\%$.` },
          { text: R`$\ce{CH2}$`, correct: true, why: R`$2.02/14.0 = 14.4\%$: match. The guess-and-check method works in simple cases; slides 60–63 give the systematic method.` },
          { text: R`$\ce{CH3}$`, correct: false, why: R`$\%\text{H} = 3.03/15.0 = 20.2\%$.` },
        ],
      },
      {
        n: 32, points: 1, type: "single", src: "Slides 60–61",
        prompt: R`Para-aminobenzoic acid (PABA, in sunscreen) is composed of carbon (61.31% by mass), hydrogen (5.14% by mass), nitrogen (10.21% by mass), and oxygen (23.33% by mass). Find the empirical formula of PABA.`,
        options: [
          { text: R`$\ce{C5H5NO}$`, correct: false, why: R`Ratios to N are 7 : 7 : 1 : 2, not 5 : 5 : 1 : 1.` },
          { text: R`$\ce{C7H7NO2}$`, correct: true, why: R`Assume 100 g. Moles: C $61.31/12.01 = 5.105$; H $5.14/1.01 = 5.09$; N $10.21/14.01 = 0.7288$; O $23.33/16.00 = 1.458$. Divide by the smallest (N): $7.00 : 6.98 : 1 : 2.00$. (Slide 61's Step 1 lists 5.15 g H; the given is 5.14%. No effect.)` },
          { text: R`$\ce{C6H5NO2}$`, correct: false, why: R`C:N would be 6:1; the data give 7:1.` },
          { text: R`$\ce{C61H5N10O23}$`, correct: false, why: R`Mass percentages aren't atom counts: convert grams to moles first.` },
        ],
      },
      {
        n: 33, points: 1, type: "numeric", src: "Slide 61 · Step 2",
        prompt: R`PABA is 61.31% C by mass. In a 100-g sample, how many moles of carbon are there? (C 12.01)`,
        answer: 5.105, rtol: 0.002, unit: "mol",
        why: R`100 g × 61.31% = 61.31 g C; $61.31 / 12.01 = 5.105$ mol. Dividing by N's 0.7288 mol gives 7.005 ≈ 7.`,
      },
      {
        n: 34, points: 1, type: "single", src: "Slides 62–63 · HW",
        prompt: R`What is the empirical formula of a compound that is 66.6 % C, 11.2 % H, and 22.2 % O by mass?`,
        options: [
          { text: R`$\ce{C4H8O}$`, correct: true, why: R`100 g: C $66.6/12.0 = 5.55$ mol; H $11.2/1.01 = 11.1$ mol; O $22.2/16.0 = 1.39$ mol. Divide by 1.39: $3.99 : 7.99 : 1$.` },
          { text: R`$\ce{C2H4O}$`, correct: false, why: R`C:O would be 2:1; the data give 4:1.` },
          { text: R`$\ce{C6H11O2}$`, correct: false, why: R`Mass percentages aren't atom ratios.` },
          { text: R`$\ce{C5H10O}$`, correct: false, why: R`C:O would be 5:1.` },
        ],
      },
      {
        n: 35, points: 1, type: "single", src: "Added · slides 60–63",
        prompt: R`A hydrocarbon is 88.8% C and 11.2% H by mass. In 100 g: C $88.8/12.01 = 7.39$ mol, H $11.2/1.01 = 11.1$ mol. Dividing by the smaller gives $1 : 1.50$. What is the empirical formula?`,
        options: [
          { text: R`$\ce{CH}$`, correct: false, why: R`Rounding 1.50 to 1 (or 2) throws away the data.` },
          { text: R`$\ce{CH2}$`, correct: false, why: R`Rounding 1.50 up isn't allowed: that's 14.4% H.` },
          { text: R`$\ce{C3H2}$`, correct: false, why: R`Inverted ratio.` },
          { text: R`$\ce{C2H3}$`, correct: true, why: R`When the ratio isn't near a whole number, multiply every subscript by the smallest integer that clears it: $1 : 1.50 \times 2 = 2 : 3$. Check: $3.03/27.0 = 11.2\%$ H.` },
        ],
      },
      {
        n: 36, points: 1, type: "single", src: "Slide 64 · Similar to HW",
        prompt: R`The empirical formula of an unknown compound is $\ce{CH2O}$. Its molecular weight is 60. a.m.u. What is the molecular formula of this compound?`,
        options: [
          { text: R`$\ce{CH2O}$`, correct: false, why: R`That's 30. a.m.u.` },
          { text: R`$\ce{C3H6O3}$`, correct: false, why: R`90. a.m.u.` },
          { text: R`$\ce{C2H4O2}$`, correct: true, why: R`$\ce{CH2O}$ = 30. a.m.u.; $60./30. = 2$, so double every subscript. (Acetic acid has this formula.)` },
          { text: R`$\ce{C2H2O}$`, correct: false, why: R`Not a multiple of $\ce{CH2O}$.` },
        ],
      },

      // ===================================================== Reaction equations and balancing (slides 29–41)
      {
        n: 37, points: 1, type: "single", src: "Slides 29–30",
        prompt: R`$\ce{H2 + O2 -> H2O}$ is unbalanced. Why?`,
        options: [
          { text: "There are 2 O atoms among the reactants but only 1 O atom on the product side.", correct: true, why: R`Balanced means every element has the same atom count on both sides. $\ce{2H2 + O2 -> 2H2O}$: 4 H and 2 O on each side.` },
          { text: "There are more molecules on the left than on the right.", correct: false, why: R`Molecule counts need not match ($\ce{2H2 + O2}$: 3 molecules → 2 molecules is balanced).` },
          { text: "Hydrogen is on both sides.", correct: false, why: R`Every element must appear on both sides.` },
          { text: R`The subscript in $\ce{H2O}$ should be changed to $\ce{H2O2}$.`, correct: false, why: R`Never change subscripts: that changes the substance (to hydrogen peroxide). Change only coefficients.` },
        ],
      },
      {
        n: 38, points: 1, type: "single", src: "Slides 31, 33",
        prompt: R`Balance the reaction: methane ($\ce{CH4}$) plus oxygen ($\ce{O2}$) → carbon dioxide ($\ce{CO2}$) + water ($\ce{H2O}$). Coefficients, in order:`,
        options: [
          { text: "1, 1, 1, 2", correct: false, why: R`O: 2 left, 4 right.` },
          { text: "2, 3, 2, 4", correct: false, why: R`O: 6 left, 8 right.` },
          { text: "1, 2, 1, 2", correct: true, why: R`Systematically: $\ce{1 CH4 + x O2 -> y CO2 + z H2O}$. C: $1 = y$. H: $4 = 2z$. O: $2x = 2y + z$. So $y = 1$, $z = 2$, $x = 2$.` },
          { text: "1, 4, 1, 2", correct: false, why: R`O: 8 left, 4 right.` },
        ],
      },
      {
        n: 39, points: 1, type: "single", src: "Slides 34–36 · (34 hidden)",
        prompt: R`Balance the reaction: ▢ $\ce{NH3}$ + ▢ $\ce{O2}$ → ▢ $\ce{NO}$ + ▢ $\ce{H2O}$`,
        options: [
          { text: "4, 5, 4, 6", correct: true, why: R`With $\ce{NH3}$ = 1: N: $1 = y$; H: $3 = 2z$; O: $2x = y + z$. So $x = 5/4$, $y = 1$, $z = 3/2$. Multiply by the lowest common denominator, 4: 4, 5, 4, 6.` },
          { text: "2, 3, 2, 3", correct: false, why: R`O: 6 left, 5 right.` },
          { text: "4, 3, 4, 6", correct: false, why: R`O: 6 left, 10 right.` },
          { text: R`1, $\tfrac54$, 1, $\tfrac32$`, correct: false, why: R`Balanced, but chemists don't use fractional coefficients: multiply through by 4.` },
        ],
      },
      {
        n: 40, points: 1, type: "single", src: "Past exam · slide 37 · hidden",
        prompt: R`Balance: ▢ $\ce{FeS}$ + ▢ $\ce{O2}$ → ▢ $\ce{Fe2O3}$ + ▢ $\ce{SO2}$`,
        options: [
          { text: "2, 3, 1, 2", correct: false, why: R`O: 6 left, 7 right.` },
          { text: "4, 7, 2, 4", correct: true, why: R`FeS = 1: Fe: $1 = 2y$; S: $1 = z$; O: $2x = 3y + 2z$. So $y = 1/2$, $z = 1$, $x = 7/4$. Multiply by 4: 4, 7, 2, 4.` },
          { text: "4, 6, 2, 4", correct: false, why: R`O: 12 left, 14 right.` },
          { text: "1, 2, 1, 1", correct: false, why: R`Fe: 1 left, 2 right.` },
        ],
      },
      {
        n: 41, points: 1, type: "single", src: "Slides 32, 38",
        prompt: R`Balance: ▢ $\ce{P2I4}$ + ▢ $\ce{P4}$ + ▢ $\ce{H2O}$ → ▢ $\ce{PH4I}$ + ▢ $\ce{H3PO4}$`,
        options: [
          { text: "1, 1, 4, 4, 1", correct: false, why: R`H: 8 left, 19 right.` },
          { text: "10, 13, 128, 40, 32", correct: true, why: R`$\ce{P2I4}$ = 1. P: $2 + 4x = z + w$; I: $4 = z$; H: $2y = 4z + 3w$; O: $y = 4w$. Then $w = 16/5$, $y = 64/5$, $x = 13/10$. Multiply by 10. <b>Deck erratum:</b> slide 38 writes the P equation as "$2 + 4x = z + v$"; the unknown is $w$.` },
          { text: "5, 6, 64, 20, 16", correct: false, why: R`P: 34 left, 36 right.` },
          { text: "10, 13, 128, 40, 30", correct: false, why: R`O: 128 left, 120 right.` },
        ],
      },
      {
        n: 42, points: 1, type: "single", src: "Slide 39 · HW · hidden",
        prompt: R`When the following equation is balanced, the coefficients are ________. $\ce{C8H18 + O2 -> CO2 + H2O}$`,
        options: [
          { text: "4, 50, 16, 18", correct: false, why: R`C: 32 left, 16 right.` },
          { text: "2, 25, 16, 18", correct: true, why: R`$\ce{C8H18}$ = 1: C: $8 = y$; H: $18 = 2z$; O: $2x = 2y + z$. $y = 8$, $z = 9$, $x = 25/2$. Multiply by 2.` },
          { text: "2, 2, 7, 1", correct: false, why: R`C: 16 left, 7 right.` },
          { text: "1, 13, 8, 9", correct: false, why: R`O: 26 left, 25 right.` },
          { text: "1, 5, 2, 2", correct: false, why: R`C: 8 left, 2 right.` },
        ],
      },
      {
        n: 43, points: 1, type: "match", src: "Slide 40 · HW · hidden",
        prompt: R`What types of reactions are these? (Combination, decomposition, combustion)`,
        choices: ["Combination", "Decomposition", "Combustion"],
        items: [
          { label: R`$\ce{PbCO3(s) -> PbO(s) + CO2(g)}$`, answer: "Decomposition", why: R`One reactant breaks into two products.` },
          { label: R`$\ce{C2H4(g) + O2(g) -> CO2(g) + H2O(g)}$`, answer: "Combustion", why: R`A hydrocarbon burns in $\ce{O2}$ to give $\ce{CO2}$ and $\ce{H2O}$.` },
          { label: R`$\ce{Mg(s) + N2(g) -> Mg3N2(s)}$`, answer: "Combination", why: R`Two reactants form one product.` },
          { label: R`$\ce{C7H8O2(l) + O2(g) -> CO2(g) + H2O(g)}$`, answer: "Combustion", why: R`A C/H/O compound burns in $\ce{O2}$ to $\ce{CO2}$ + $\ce{H2O}$.` },
        ],
      },
      {
        n: 44, points: 1, type: "match", src: "Slide 41 · hidden",
        prompt: R`What does each symbol mean in a chemical equation?`,
        choices: ["Gas", "Liquid", "Solid", "Dissolved in water", "Heat is needed"],
        items: [
          { label: "(g)", answer: "Gas", why: R`State of matter, written after the formula.` },
          { label: "(l)", answer: "Liquid", why: R`State of matter.` },
          { label: "(s)", answer: "Solid", why: R`State of matter.` },
          { label: "(aq)", answer: "Dissolved in water", why: R`Aqueous solution.` },
          { label: "Δ over the arrow", answer: "Heat is needed", why: R`A reaction condition, written over the arrow.` },
        ],
      },

      // ===================================================== Stoichiometry (slides 42–46)
      {
        n: 45, points: 1, type: "single", src: "Slide 43",
        prompt: R`$\ce{2H2(g) + O2(g) -> 2H2O(l)}$. Which reading of the coefficients is correct?`,
        options: [
          { text: R`2 g of $\ce{H2}$ react with 1 g of $\ce{O2}$ to give 2 g of $\ce{H2O}$`, correct: false, why: R`Coefficients count particles, not grams: 2 g + 1 g ≠ 2 g violates mass conservation anyway.` },
          { text: R`2 molecules (or 2 mol) of $\ce{H2}$ react with 1 molecule (1 mol) of $\ce{O2}$ to give 2 molecules (2 mol) of $\ce{H2O}$; in grams, 4.0 g + 32.0 g → 36.0 g`, correct: true, why: R`Molecular and mole-level readings are the same ratio. Converting with molar masses: $2(2.0) + 32.0 = 2(18.0)$: mass is conserved even though moles are not (3 mol → 2 mol).` },
          { text: R`2 L of $\ce{H2}$ react with 1 L of $\ce{O2}$ to give 2 L of liquid water`, correct: false, why: R`Water is a liquid here; volumes of gas and liquid don't compare this way.` },
          { text: "The total number of moles is the same on both sides", correct: false, why: R`3 mol → 2 mol. Atoms and mass are conserved; moles of molecules need not be.` },
        ],
      },
      {
        n: 46, points: 1, type: "single", src: "Slide 44",
        prompt: R`When 1.8 mol $\ce{O2}$ reacts with $\ce{H2}$ to form $\ce{H2O}$, how many moles of $\ce{H2}$ are consumed in the process?`,
        options: [
          { text: "0.9 mol", correct: false, why: R`Halved instead of doubled.` },
          { text: "1.8 mol", correct: false, why: R`The ratio isn't 1:1.` },
          { text: "3.6 mol", correct: true, why: R`Balance first: $\ce{O2 + 2H2 -> 2H2O}$. Ratio $\ce{H2}:\ce{O2} = 2:1$, so $2 \times 1.8 = 3.6$ mol.` },
          { text: "5.4 mol", correct: false, why: R`Tripled.` },
        ],
      },
      {
        n: 47, points: 1, type: "single", src: "Slide 44",
        prompt: R`Same reaction, 1.8 mol $\ce{O2}$ consumed. How many moles of water are formed?`,
        options: [
          { text: "0.9 mol", correct: false, why: R`Halved instead of doubled.` },
          { text: "1.8 mol", correct: false, why: R`The ratio isn't 1:1.` },
          { text: "3.6 mol", correct: true, why: R`$\ce{O2 + 2H2 -> 2H2O}$: 1 mol $\ce{O2}$ → 2 mol $\ce{H2O}$, so 3.6 mol. This is a stoichiometric calculation.` },
          { text: "5.4 mol", correct: false, why: R`Tripled.` },
        ],
      },
      {
        n: 48, points: 1, type: "numeric", src: "Slide 45",
        prompt: R`Consider the balanced reaction $\ce{2H2 + O2 -> 2H2O}$. How many grams of $\ce{O2}$ are needed to react with 20. g of $\ce{H2}$? ($\ce{H2}$ 2.0 g/mol, $\ce{O2}$ 32. g/mol)`,
        answer: 160, rtol: S3, unit: "g",
        why: R`(1) grams → moles: $20.\ \text{g} / 2.0\ \text{g/mol} = 10.$ mol $\ce{H2}$. (2) coefficients: 10. mol $\ce{H2}$ need $10./2 = 5.0$ mol $\ce{O2}$. (3) moles → grams: $5.0 \times 32. = 160$ g. Never go grams → grams directly with coefficients.`,
      },
      {
        n: 49, points: 1, type: "numeric", src: "Slide 46 · Similar to past exams",
        prompt: R`Consider the reaction $\ce{H2SO4 + 2NaOH -> Na2SO4 + 2H2O}$. How many grams of $\ce{H2SO4}$ are needed to react with 20.0 g of NaOH? ($\ce{H2SO4}$ 98.1 g/mol, NaOH 40.0 g/mol)`,
        answer: 24.5, rtol: S3, unit: "g",
        why: R`$20.0 / 40.0 = 0.500$ mol NaOH; 1 : 2 ratio → $0.250$ mol $\ce{H2SO4}$; $0.250 \times 98.1 = 24.5$ g.`,
      },
      {
        n: 50, points: 1, type: "single", src: "Slide 46 · follow-up",
        prompt: R`Same reaction, 20.0 g of NaOH, but you have only 15 g of $\ce{H2SO4}$. What happens?`,
        options: [
          { text: R`NaOH is limiting; some $\ce{H2SO4}$ is left over`, correct: false, why: R`20.0 g NaOH needs 24.5 g $\ce{H2SO4}$; you have less than that.` },
          { text: R`Both react completely`, correct: false, why: R`That needs exactly 24.5 g $\ce{H2SO4}$.` },
          { text: R`$\ce{H2SO4}$ is limiting; it runs out and about 7.8 g of NaOH is left over`, correct: true, why: R`15 g / 98.1 = 0.153 mol $\ce{H2SO4}$ reacts with $2 \times 0.153 = 0.306$ mol NaOH = 12.2 g. Left: $20.0 - 12.2 = 7.8$ g NaOH.` },
          { text: R`No reaction occurs`, correct: false, why: R`The reaction runs until the limiting reactant is used up.` },
        ],
      },
      {
        n: 51, points: 1, type: "numeric", src: "Slide 46 · follow-up",
        prompt: R`Same reaction, 20.0 g of NaOH, and now 35 g of $\ce{H2SO4}$. How many grams of $\ce{H2SO4}$ are left over when the reaction stops?`,
        answer: 10.5, rtol: 0.01, unit: "g",
        why: R`NaOH is now limiting: it consumes only 24.5 g of $\ce{H2SO4}$ (question 49). Left over: $35 - 24.5 = 10.5$ g.`,
      },

      // ===================================================== Limiting reactants and yield (slides 47–57)
      {
        n: 52, points: 1, type: "single", src: "Slides 48–49",
        prompt: R`$\ce{2H2 + O2 -> 2H2O}$. At the beginning you have 10 molecules of $\ce{H2}$ and 7 molecules of $\ce{O2}$. What will happen as the result of the reaction?`,
        figure: { img: "img/s48_h2_o2_before.png", alt: "Box labeled 'Before reaction' containing 10 white H2 molecules and 7 red O2 molecules" },
        options: [
          { text: R`7 $\ce{H2O}$ form; 3 $\ce{H2}$ are left; $\ce{O2}$ is limiting`, correct: false, why: R`7 $\ce{O2}$ would need 14 $\ce{H2}$; there are only 10.` },
          { text: R`10 $\ce{H2O}$ form; 2 $\ce{O2}$ are left; $\ce{H2}$ is limiting`, correct: true, why: R`10 $\ce{H2}$ consume $10/2 = 5$ $\ce{O2}$ and make 10 $\ce{H2O}$. $7 - 5 = 2$ $\ce{O2}$ remain with nothing to react with. $\ce{H2}$ runs out first: limiting. $\ce{O2}$ is in excess.` },
          { text: R`17 $\ce{H2O}$ form; nothing is left`, correct: false, why: R`Products follow the ratio, not the sum of reactant counts.` },
          { text: R`14 $\ce{H2O}$ form; $\ce{H2}$ is in excess`, correct: false, why: R`That needs 14 $\ce{H2}$.` },
        ],
      },
      {
        n: 53, points: 1, type: "single", src: "Slide 51 · HW",
        prompt: R`Nitrogen ($\ce{N2}$) and hydrogen ($\ce{H2}$) react to form ammonia: $\ce{N2 + 3H2 -> 2NH3}$. Consider the mixture shown: blue spheres are N, white are H. Which reactant is limiting?`,
        figure: { img: "img/s51_n2_h2_mixture.png", alt: "Box with 6 blue N2 molecules and 12 white H2 molecules" },
        options: [
          { text: R`$\ce{N2}$ (6 molecules is fewer than 12)`, correct: false, why: R`Compare to the ratio, not raw counts: 6 $\ce{N2}$ would need 18 $\ce{H2}$.` },
          { text: R`$\ce{H2}$`, correct: true, why: R`The box has 6 $\ce{N2}$ and 12 $\ce{H2}$. 12 $\ce{H2}$ need only $12/3 = 4$ $\ce{N2}$; 6 $\ce{N2}$ would need 18 $\ce{H2}$. $\ce{H2}$ runs out first.` },
          { text: "Neither: they are in the exact 1:3 ratio", correct: false, why: R`6 : 12 is 1 : 2.` },
        ],
      },
      {
        n: 54, points: 1, type: "match", src: "Slides 51–52 · HW",
        prompt: R`Start with 6 mol $\ce{N2}$ and 12 mol $\ce{H2}$: $\ce{N2 + 3H2 -> 2NH3}$. Fill in the end amounts, for complete reaction and for 75% yield.`,
        choices: ["0 mol", "2 mol", "3 mol", "6 mol", "8 mol"],
        items: [
          { label: R`$\ce{NH3}$ formed (theoretical, complete reaction)`, answer: "8 mol", why: R`All 12 mol $\ce{H2}$ react: change $-4$ $\ce{N2}$, $-12$ $\ce{H2}$, $+8$ $\ce{NH3}$.` },
          { label: R`$\ce{N2}$ left (complete reaction)`, answer: "2 mol", why: R`$6 - 4 = 2$ mol.` },
          { label: R`$\ce{H2}$ left (complete reaction)`, answer: "0 mol", why: R`Limiting reactant: used up.` },
          { label: R`$\ce{NH3}$ formed (75% yield)`, answer: "6 mol", why: R`75% of 8 mol. Every change scales: $-3$, $-9$, $+6$.` },
          { label: R`$\ce{N2}$ left (75% yield)`, answer: "3 mol", why: R`$6 - 3 = 3$ mol.` },
          { label: R`$\ce{H2}$ left (75% yield)`, answer: "3 mol", why: R`$12 - 9 = 3$ mol.` },
        ],
      },
      {
        n: 55, points: 1, type: "single", src: "Slides 51, 57",
        prompt: R`Percent (reaction) yield is`,
        options: [
          { text: R`$\dfrac{\text{theoretical yield}}{\text{actual yield}} \times 100\%$`, correct: false, why: R`Upside down: that would exceed 100%.` },
          { text: R`$\dfrac{\text{mass of limiting reactant}}{\text{mass of product}} \times 100\%$`, correct: false, why: R`Not a yield.` },
          { text: R`$\dfrac{\text{actual amount of product formed}}{\text{theoretical amount expected}} \times 100\%$`, correct: true, why: R`The theoretical amount comes from the limiting reactant and the balanced equation.` },
          { text: R`$\dfrac{\text{moles of products}}{\text{moles of reactants}} \times 100\%$`, correct: false, why: R`Moles needn't be conserved, so this isn't meaningful.` },
        ],
      },
      {
        n: 56, points: 1, type: "numeric", src: "Slides 53–54 · YOUR TURN · hidden",
        prompt: R`$\ce{C12H22O11(s) + 8KClO3(s) -> 12CO2(g) + 11H2O(g) + 8KCl(s)}$. Each Skittle contains 0.84 g of sucrose ($\ce{C12H22O11}$). How many Skittles are needed to maximize the product (no $\ce{KClO3}$ remaining) if I use 12.0 g of $\ce{KClO3}$? ($\ce{KClO3}$ 122.6 g/mol, sucrose 342.3 g/mol)`,
        answer: 4.99, rtol: 0.01, unit: "Skittles", answerText: "≈ 5 Skittles (4.99)",
        why: R`$12.0\ \text{g} \times \dfrac{1\ \text{mol KClO}_3}{122.6\ \text{g}} \times \dfrac{1\ \text{mol sucrose}}{8\ \text{mol KClO}_3} \times \dfrac{342.3\ \text{g}}{1\ \text{mol sucrose}} \times \dfrac{1\ \text{Skittle}}{0.84\ \text{g}} = 4.99 \approx 5$ Skittles.`,
      },
      {
        n: 57, points: 1, type: "single", src: "Slides 55–56 · hidden",
        prompt: R`Same reaction, starting from 12.0 g of $\ce{KClO3}$ and 5.0 g of sucrose. Which is the limiting reactant?`,
        options: [
          { text: R`$\ce{KClO3}$`, correct: true, why: R`$\ce{KClO3}$: $12.0/122.6 = 0.0979$ mol. Sucrose: $5.0/342.3 = 0.0146$ mol. The sucrose would need $8 \times 0.0146 = 0.117$ mol $\ce{KClO3}$; only 0.0979 mol is there. (Equivalently, 0.0979 mol $\ce{KClO3}$ needs just 0.0122 mol sucrose.)` },
          { text: "Sucrose, because there are fewer moles of it", correct: false, why: R`Compare against the 1 : 8 ratio, not raw moles.` },
          { text: "Sucrose, because it has the larger molar mass", correct: false, why: R`Molar mass doesn't decide; mole ratio does.` },
          { text: "Neither: they are in the exact stoichiometric ratio", correct: false, why: R`$0.0979 / 0.0146 = 6.7$, not 8.` },
        ],
      },
      {
        n: 58, points: 1, type: "numeric", src: "Slide 56 · hidden",
        prompt: R`What is the maximum mass of $\ce{H2O}$ that can be produced from 12.0 g of $\ce{KClO3}$ and 5.0 g of sucrose? ($\ce{H2O}$ 18.0 g/mol)`,
        answer: 2.42, rtol: 0.01, unit: "g", answerText: "2.42 g (slide: 2.43 g, from rounding)",
        why: R`$\ce{KClO3}$ is limiting (0.0979 mol). $\ce{H2O}$: $\dfrac{11}{8} \times 0.0979 = 0.135$ mol; $0.135 \times 18.0 = 2.43$ g (2.42 g unrounded). This is the theoretical yield.`,
      },
      {
        n: 59, points: 1, type: "numeric", src: "Slide 57 · hidden",
        prompt: R`Same reaction: the theoretical yield of water is 2.43 g. Determine the percent yield if 2.2 g of $\ce{H2O}$ are produced.`,
        answer: 90.9, rtol: 0.01, unit: "%", answerText: "≈ 91%",
        why: R`$\dfrac{2.2\ \text{g}}{2.43\ \text{g}} \times 100\% = 91\%$.`,
      },
      {
        n: 60, points: 1, type: "numeric", src: "Added · slides 53–56",
        prompt: R`Same reaction, $\ce{KClO3}$ limiting at 12.0 g (0.0979 mol). What mass of $\ce{CO2}$ can form? ($\ce{CO2}$ 44.01 g/mol)`,
        answer: 6.46, rtol: S3, unit: "g",
        why: R`$\dfrac{12\ \text{mol CO}_2}{8\ \text{mol KClO}_3} \times 0.0979 = 0.147$ mol; $0.147 \times 44.01 = 6.46$ g. (The slides list $\ce{CO2}$'s molar mass but never use it.)`,
      },
    ],
  };
})();

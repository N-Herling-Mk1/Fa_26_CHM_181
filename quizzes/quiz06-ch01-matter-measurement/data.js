/* Quiz 6 — Chapter 1: Matter, Energy, and Measurement.
 * Every question posed in the Ch. 1 lecture deck (181.1_Ch_1_2026.pptx, 75 slides): the YOUR TURN
 * slides, the "Example from HW / past exams" screenshots (hidden slides included), and the
 * questions asked inline on content slides. Plus questions added while vetting (tagged "Added"
 * in `src`) that drill the deck's tables: classification of matter, intensive/extensive,
 * physical/chemical, SI base units, and the slide-47 prefix table (two matching rounds; the
 * timed matching game is prefix-match.html in this folder).
 *
 * Deck errata noted in explanations: slide 47's centi row prints 1 cW = 1×10^-1 W (should be
 * 10^-2); slide 51's Mars example asks for cm/ms^2 but the worked solution converts to cm/µs^2
 * (both versions are asked here); slide 45 lists the coulomb as an SI base unit (the SI base
 * unit is the ampere; C = A·s is derived); slide 55 uses g ≈ 10 m/s^2.
 *
 * Field reference: quizzes/quiz02-ch08-chemical-bonding/data.js.
 */
(function () {
  const R = String.raw;
  const S3 = 0.006; // ≈ 3 significant figures

  window.QUIZ = {
    id: "chem181-quiz06-ch01-matter-measurement",
    course: "CHEM 181",
    title: "Quiz 6 — Ch. 1: Matter, Energy, and Measurement",
    scoring: "Every question is worth 1 point. Single-choice and numeric questions are all or nothing; match questions are scored per item; the multi-select question is scored right-minus-wrong per option. An unanswered question scores 0.",
    toolsNote: R`Tags show the source slide; "hidden" means the slide is hidden in the deck's slideshow. Typed answers accept scientific notation ($2.70\times10^5$ as <code>2.70e5</code> or <code>2.70x10^5</code>). $E_k = \tfrac12 mv^2$, $E_p = mgh$, $\rho = m/V$, $T/\mathrm{K} = t/^\circ\mathrm{C} + 273.15$, $1\ \text{cal} = 4.184$ J. Drill the prefix table with the <a href="prefix-match.html"><b>Prefix Match game →</b></a>`,
    refs: {
      flow: { label: "Classification of matter flowchart (slide 27)", img: "img/s27_classification.png", alt: "Flowchart: matter → uniform? → heterogeneous mixture or homogeneous → variable composition? → homogeneous mixture or pure substance → more than one kind of atom? → element or compound" },
    },
    questions: [
      // ===================================================== Classifying matter (slides 20–27)
      {
        n: 1, points: 1, type: "multi", src: "Slide 20",
        prompt: R`Most elements exist as atoms, but seven occur naturally as diatomic molecules. Select <strong>all</strong> elements below that occur naturally as diatomic molecules.`,
        options: [
          { text: "Hydrogen", correct: true, why: R`$\ce{H2}$ ("<b>H</b>ave").` },
          { text: "Nitrogen", correct: true, why: R`$\ce{N2}$ ("<b>N</b>o").` },
          { text: "Fluorine", correct: true, why: R`$\ce{F2}$ ("<b>F</b>ear").` },
          { text: "Oxygen", correct: true, why: R`$\ce{O2}$ ("<b>O</b>f").` },
          { text: "Iodine", correct: true, why: R`$\ce{I2}$ ("<b>I</b>ce").` },
          { text: "Chlorine", correct: true, why: R`$\ce{Cl2}$ ("<b>C</b>old").` },
          { text: "Bromine", correct: true, why: R`$\ce{Br2}$ ("<b>B</b>eer"). Mnemonic: <em>Have No Fear Of Ice Cold Beer</em>.` },
          { text: "Helium", correct: false, why: R`Noble gas: monatomic He.` },
          { text: "Carbon", correct: false, why: R`Network solids (graphite, diamond), not a diatomic molecule.` },
          { text: "Sulfur", correct: false, why: R`Elemental sulfur is $\ce{S8}$ rings, not $\ce{S2}$.` },
        ],
      },
      {
        n: 2, points: 1, type: "single", src: "Slide 22 · YOUR TURN",
        prompt: R`Is wood a pure substance?`,
        options: [
          { text: "Yes", correct: false, why: R`Wood has no fixed composition: cellulose, hemicellulose, lignin, water, resins and minerals in proportions that vary from sample to sample.` },
          { text: "No", correct: true, why: R`A pure substance (element or compound) has a composition that does not vary from sample to sample (slide 21). Wood is a heterogeneous mixture.` },
          { text: "Yes if we are talking about a tree; No if it is processed wood", correct: false, why: R`A living tree is a mixture too.` },
          { text: "No if we are talking about a tree; Yes if it is processed wood", correct: false, why: R`Drying, cutting or gluing changes proportions but never makes one compound.` },
        ],
      },
      {
        n: 3, points: 1, type: "match", src: "Slide 23",
        prompt: R`In the figure, which of the molecules are <em>elements</em> and which are <em>compounds</em>?`,
        figure: { img: "img/s23_molecules.png", alt: "Space-filling models: oxygen (two O), water, ethanol, carbon dioxide, ethylene glycol, aspirin; key white = H, red = O, black = C" },
        choices: ["Element", "Compound"],
        items: [
          { label: "Ethylene glycol", answer: "Compound", why: R`$\ce{C2H4(OH)2}$: C, H, O.` },
          { label: "Ethanol", answer: "Compound", why: R`$\ce{C2H5OH}$: C, H, O.` },
          { label: "Water", answer: "Compound", why: R`$\ce{H2O}$: H and O.` },
          { label: "Oxygen", answer: "Element", why: R`$\ce{O2}$: two atoms, but of one kind.` },
          { label: "Carbon dioxide", answer: "Compound", why: R`$\ce{CO2}$: C and O.` },
          { label: "Aspirin", answer: "Compound", why: R`$\ce{C9H8O4}$: C, H, O.` },
        ],
      },
      {
        n: 4, points: 1, type: "single", src: "Slide 25 · YOUR TURN · hidden",
        prompt: R`When water is split into hydrogen and oxygen gases, the resulting volume of oxygen is smaller than that of hydrogen. Why?`,
        options: [
          { text: "Hydrogen atoms are lighter than oxygen atoms.", correct: false, why: R`Mass doesn't set a gas's volume: one mole of any (ideal) gas fills the same volume at the same $T$ and $P$.` },
          { text: "Hydrogen atoms are smaller than oxygen atoms.", correct: false, why: R`In a gas the molecules are tiny compared with the space between them; atom size barely affects the volume.` },
          { text: R`Each $\ce{H2O}$ molecule contains one oxygen atom and two hydrogen atoms, so twice as many $\ce{H2}$ molecules are produced compared to $\ce{O2}$.`, correct: true, why: R`$\ce{2H2O -> 2H2 + O2}$: 2 mol $\ce{H2}$ per 1 mol $\ce{O2}$. At equal $T$ and $P$, $V \propto n$, so $V_{\ce{H2}} : V_{\ce{O2}} = 2:1$. This is the definite composition of slide 24: H:O is always 2:1.` },
        ],
      },
      {
        n: 5, points: 1, type: "match", src: "Added · slides 21, 26–27", refs: ["flow"],
        prompt: R`Classify each sample using the flowchart on slide 27.`,
        choices: ["Element", "Compound", "Homogeneous mixture (solution)", "Heterogeneous mixture"],
        items: [
          { label: R`Table salt, $\ce{NaCl}$`, answer: "Compound", why: R`Two elements in a fixed 1:1 ratio.` },
          { label: "Sand mixed with iron filings", answer: "Heterogeneous mixture", why: R`Not uniform: you can see and separate the parts.` },
          { label: "Gold (Au)", answer: "Element", why: R`One kind of atom.` },
          { label: "Distilled water", answer: "Compound", why: R`$\ce{H2O}$, fixed 2:1 ratio.` },
          { label: R`Oxygen gas, $\ce{O2}$`, answer: "Element", why: R`Diatomic, but one kind of atom.` },
          { label: "Granite", answer: "Heterogeneous mixture", why: R`Visible grains of different minerals.` },
          { label: "Salt water", answer: "Homogeneous mixture (solution)", why: R`Uniform throughout, but the salt-to-water ratio can vary.` },
          { label: "Air", answer: "Homogeneous mixture (solution)", why: R`A gas solution (slide 26: not all solutions are liquid): mostly $\ce{N2}$, $\ce{O2}$, Ar, variable composition.` },
        ],
      },

      // ===================================================== Properties and changes (slides 29–37)
      {
        n: 6, points: 1, type: "match", src: "Added · slide 29",
        prompt: R`Classify each property as <em>intensive</em> (independent of the amount) or <em>extensive</em> (proportional to the amount).`,
        choices: ["Intensive", "Extensive"],
        items: [
          { label: "Temperature", answer: "Intensive", why: R`Splitting a sample in two doesn't halve its temperature.` },
          { label: "Boiling point", answer: "Intensive", why: R`Water boils at 100 °C regardless of the amount (slide 29).` },
          { label: "Energy (heat needed to reach boiling)", answer: "Extensive", why: R`More water needs more heat (slide 29).` },
          { label: "Density", answer: "Intensive", why: R`$\rho = m/V$: the ratio of two extensive quantities is intensive.` },
          { label: "Mass", answer: "Extensive", why: R`Double the sample, double the mass.` },
          { label: "Color", answer: "Intensive", why: R`A drop and a bucket of the same liquid are the same color.` },
          { label: "Volume", answer: "Extensive", why: R`Scales with the amount.` },
        ],
      },
      {
        n: 7, points: 1, type: "single", src: "Slide 31 · YOUR TURN · hidden",
        prompt: R`When we say that lead is a "heavier" (more dense) metal than aluminum, are we talking about an <em>extensive</em> or <em>intensive</em> property?`,
        options: [
          { text: "Extensive", correct: false, why: R`That would be total mass ("this block weighs more"), not "heavier metal".` },
          { text: "Intensive", correct: true, why: R`"Heavier metal" means denser: $\rho_{\ce{Pb}} \approx 11.3$ vs $\rho_{\ce{Al}} \approx 2.70\ \mathrm{g/cm^3}$. A pinch of lead is denser than a truckload of aluminum.` },
          { text: "Neither", correct: false, why: R`Every property is one or the other.` },
          { text: "Both", correct: false, why: R`Density is a ratio of two extensive quantities, so it is intensive only.` },
        ],
      },
      {
        n: 8, points: 1, type: "match", src: "Added · slide 30",
        prompt: R`Classify each property as <em>physical</em> (observed without changing the substance) or <em>chemical</em> (observed only when the substance is changed into another substance).`,
        choices: ["Physical property", "Chemical property"],
        items: [
          { label: "Density", answer: "Physical property", why: R`Mass and volume, no reaction.` },
          { label: "Flammability", answer: "Chemical property", why: R`Only seen by burning it, which makes new substances ($\ce{CO2}$, $\ce{H2O}$, …).` },
          { label: "Hardness", answer: "Physical property", why: R`Measured by scratching or pressing, no new substance.` },
          { label: "Reacts with acid to give a gas", answer: "Chemical property", why: R`Reactivity: the substance is converted into something else.` },
          { label: "Melting point", answer: "Physical property", why: R`Melting is a change of state; the substance is the same.` },
          { label: "Odor", answer: "Physical property", why: R`Smelling a substance doesn't change it.` },
        ],
      },
      {
        n: 9, points: 1, type: "single", src: "Slide 33 · YOUR TURN",
        prompt: R`Frost forms from water vapor in the air. Is this a <em>physical</em> or <em>chemical</em> change?`,
        options: [
          { text: "A physical change", correct: true, why: R`Deposition, $\ce{H2O(g) -> H2O(s)}$: still $\ce{H2O}$, only the state changes.` },
          { text: "A chemical change", correct: false, why: R`No new substance forms.` },
          { text: "Neither a physical nor a chemical change", correct: false, why: R`A change of state is a physical change.` },
          { text: "Cannot determine without additional information", correct: false, why: R`Gas to solid of the same substance is enough.` },
        ],
      },
      {
        n: 10, points: 1, type: "single", src: "Slide 34 · YOUR TURN",
        prompt: R`Plants make sugar from carbon dioxide and water. Is this a <em>physical</em> or <em>chemical</em> change?`,
        options: [
          { text: "A physical change", correct: false, why: R`New substances form, so it can't be physical.` },
          { text: "A chemical change", correct: true, why: R`Photosynthesis, $\ce{6CO2 + 6H2O -> C6H12O6 + 6O2}$: bonds break and form, giving glucose and oxygen, new substances.` },
          { text: "Neither a physical nor a chemical change", correct: false, why: R`It is a reaction.` },
          { text: "Cannot determine without additional information", correct: false, why: R`Reactants and products are different substances; that settles it.` },
        ],
      },
      {
        n: 11, points: 1, type: "single", src: "Slide 35 · YOUR TURN · hidden",
        prompt: R`A goldsmith melts a nugget of gold and pulls it into a wire. Is this a <em>physical</em> or <em>chemical</em> change?`,
        options: [
          { text: "A chemical change", correct: false, why: R`Gold isn't oxidized or combined with anything.` },
          { text: "Cannot determine without additional information", correct: false, why: R`Melting and reshaping are both clearly physical.` },
          { text: "Neither a physical nor a chemical change", correct: false, why: R`Changes of state and shape are physical changes.` },
          { text: "A physical change", correct: true, why: R`$\ce{Au(s) -> Au(l)}$, then drawn into a wire (gold is ductile): still Au throughout.` },
        ],
      },
      {
        n: 12, points: 1, type: "match", src: "Added · slides 32, 36–37",
        prompt: R`Classify each process as a <em>physical change</em> or a <em>chemical change</em>.`,
        choices: ["Physical change", "Chemical change"],
        items: [
          { label: "Iron rusts", answer: "Chemical change", why: R`Fe is oxidized to iron oxides, a new substance.` },
          { label: "Ice melts", answer: "Physical change", why: R`Still two H and one O in each $\ce{H2O}$ (slide 36).` },
          { label: "Natural gas burns", answer: "Chemical change", why: R`$\ce{CH4 + 2O2 -> CO2 + 2H2O}$ (slide 32).` },
          { label: "A copper penny reacts with nitric acid", answer: "Chemical change", why: R`Gives blue copper(II) nitrate and brown $\ce{NO2}$ gas (slide 37); the color change signals a reaction.` },
          { label: "Water boils", answer: "Physical change", why: R`Liquid water and water vapor are both $\ce{H2O}$ (slide 32).` },
          { label: "Sugar dissolves in water", answer: "Physical change", why: R`The sugar molecules are unchanged; evaporating the water gives the sugar back.` },
        ],
      },

      // ===================================================== Energy and work (slides 39–43)
      {
        n: 13, points: 1, type: "single", src: "Slide 41 · HW 1 (Give It Some Thought 1.5)",
        prompt: R`Which change will lead to a larger change in the kinetic energy of an object, doubling its mass or doubling its speed?`,
        options: [
          { text: "doubling its mass", correct: false, why: R`$\tfrac12(2m)v^2 = 2E_k$: an increase of $E_k$.` },
          { text: "doubling its speed", correct: true, why: R`$E_k = \tfrac12 mv^2$, so $\tfrac12 m(2v)^2 = 4E_k$: an increase of $3E_k$. Speed enters squared.` },
        ],
      },
      {
        n: 14, points: 1, type: "single", src: "Slide 42 · HW & past exams (a)",
        prompt: R`Two positively charged particles are first brought close together and then released. Once released, the repulsion between the particles causes them to fly away from each other.<br>(a) Does the <strong>kinetic energy</strong> increase, decrease, or stay constant as the particles fly apart?`,
        options: [
          { text: "Increases", correct: true, why: R`They start at rest and the repulsive force accelerates them along their motion.` },
          { text: "Decreases", correct: false, why: R`The force points the way they move, so they speed up.` },
          { text: "Stays constant", correct: false, why: R`A net force is acting on each particle.` },
        ],
      },
      {
        n: 15, points: 1, type: "single", src: "Slide 42 · HW & past exams (b)",
        prompt: R`(b) Does the <strong>potential energy</strong> increase, decrease, or stay constant as the particles fly apart?`,
        options: [
          { text: "Increases", correct: false, why: R`That would happen if like charges were pushed <em>together</em>.` },
          { text: "Decreases", correct: true, why: R`$E_p = k\dfrac{q_1q_2}{d}$ with $q_1q_2 > 0$ is positive and falls as $d$ grows. Energy is conserved: $\Delta E_k = -\Delta E_p > 0$.` },
          { text: "Stays constant", correct: false, why: R`$E_p$ depends on the separation $d$, which is changing.` },
        ],
      },
      {
        n: 16, points: 1, type: "single", src: "Slide 43 · HW (a)",
        prompt: R`The two spheres have the same volume, but silver is more dense than aluminum. Which sphere has greater mass?`,
        figure: { img: "img/s43_spheres.png", alt: "A person holds an aluminum sphere (density 2.70 g/cm3, volume 196 cm3) and a silver sphere (density 10.49 g/cm3, volume 196 cm3) at 1.5 m" },
        options: [
          { text: "The aluminum sphere", correct: false, why: R`$m_{\ce{Al}} = 2.70 \times 196 = 529$ g.` },
          { text: "The silver sphere", correct: true, why: R`$m = \rho V$ at equal $V$: $m_{\ce{Ag}} = 10.49 \times 196 = 2056$ g vs $529$ g for Al.` },
          { text: "They have equal mass", correct: false, why: R`Equal volume, not equal mass: the densities differ.` },
        ],
      },
      {
        n: 17, points: 1, type: "single", src: "Slide 43 · HW (b)",
        prompt: R`Does the act of lifting a sphere off the ground increase its potential energy?`,
        options: [
          { text: "Yes", correct: true, why: R`$E_p = mgh$ grows with $h$; the work you do lifting it is stored as potential energy.` },
          { text: "No", correct: false, why: R`$E_p = mgh$ depends on height.` },
        ],
      },
      {
        n: 18, points: 1, type: "single", src: "Slide 43 · HW (c)",
        figure: { img: "img/s43_spheres.png", alt: "Both spheres held at the same height, 1.5 m" },
        prompt: R`Which of the two spheres in the picture has more potential energy? Or are they equal?`,
        options: [
          { text: "The aluminum sphere", correct: false, why: R`Same $h$ and $g$, smaller $m$, so less $E_p$.` },
          { text: "The silver sphere", correct: true, why: R`Same height, so $E_p = mgh$ scales with mass, and silver is ~3.9× heavier.` },
          { text: "They are equal", correct: false, why: R`Equal height but unequal mass.` },
        ],
      },
      {
        n: 19, points: 1, type: "single", src: "Slide 43 · HW (d)",
        prompt: R`If you release the spheres simultaneously, they will hit the ground with the same velocity. Will they have the same kinetic energy? If not, which sphere will have more kinetic energy?`,
        options: [
          { text: "Yes, the same kinetic energy", correct: false, why: R`Same $v$ but different $m$.` },
          { text: "No; the aluminum sphere has more", correct: false, why: R`It has the smaller mass.` },
          { text: "No; the silver sphere has more", correct: true, why: R`$E_k = \tfrac12 mv^2$ at equal $v$ scales with $m$. Equivalently $E_k(\text{ground}) = E_p(\text{initial}) = mgh$, larger for silver.` },
        ],
      },

      // ===================================================== Units (slides 45–54)
      {
        n: 20, points: 1, type: "match", src: "Added · slide 45",
        prompt: R`Match each physical quantity to its unit in the SI table on slide 45.`,
        choices: ["Meter (m)", "Kilogram (kg)", "Kelvin (K)", "Second (s)", "Mole (mol)", "Coulomb (C)"],
        items: [
          { label: "Temperature", answer: "Kelvin (K)", why: R`Kelvin, with no "degree" (slide 57).` },
          { label: "Amount of substance", answer: "Mole (mol)", why: R`$6.022\times10^{23}$ entities.` },
          { label: "Mass", answer: "Kilogram (kg)", why: R`The SI base unit is the <em>kilo</em>gram, not the gram (the gram is the metric-system base, slide 46).` },
          { label: "Time", answer: "Second (s)", why: R`s or sec.` },
          { label: "Electric charge", answer: "Coulomb (C)", why: R`As listed on the slide. Strictly, the SI base unit is the ampere (current); the coulomb is derived, $1\ \text{C} = 1\ \text{A·s}$.` },
          { label: "Length", answer: "Meter (m)", why: R`SI base unit of length.` },
        ],
      },
      {
        n: 21, points: 1, type: "match", src: "Slide 47 · prefix round 1",
        prompt: R`Match each prefix to its meaning (power of ten). Timed practice: <a href="prefix-match.html">Prefix Match game →</a>`,
        choices: ["10¹⁵", "10¹²", "10⁹", "10⁶", "10³", "10⁻¹", "10⁻²", "10⁻³", "10⁻⁶", "10⁻⁹", "10⁻¹²", "10⁻¹⁵", "10⁻¹⁸", "10⁻²¹"],
        items: [
          { label: "tera", answer: "10¹²", why: R`$1\ \text{TW} = 10^{12}$ W.` },
          { label: "milli", answer: "10⁻³", why: R`$1\ \text{mW} = 10^{-3}$ W.` },
          { label: "peta", answer: "10¹⁵", why: R`$1\ \text{PW} = 10^{15}$ W.` },
          { label: "femto", answer: "10⁻¹⁵", why: R`$1\ \text{fW} = 10^{-15}$ W.` },
          { label: "deci", answer: "10⁻¹", why: R`$1\ \text{dW} = 10^{-1}$ W (and $1\ \text{L} = 1\ \text{dm}^3$).` },
          { label: "pico", answer: "10⁻¹²", why: R`$1\ \text{pW} = 10^{-12}$ W.` },
          { label: "atto", answer: "10⁻¹⁸", why: R`$1\ \text{aW} = 10^{-18}$ W.` },
          { label: "centi", answer: "10⁻²", why: R`$1\ \text{cW} = 10^{-2}$ W. <b>Slide 47 typo:</b> its Example column prints $1\times10^{-1}$ watt for centi; the Meaning column ($10^{-2}$) is right.` },
          { label: "kilo", answer: "10³", why: R`$1\ \text{kW} = 10^{3}$ W.` },
          { label: "mega", answer: "10⁶", why: R`$1\ \text{MW} = 10^{6}$ W.` },
          { label: "nano", answer: "10⁻⁹", why: R`$1\ \text{nW} = 10^{-9}$ W.` },
          { label: "giga", answer: "10⁹", why: R`$1\ \text{GW} = 10^{9}$ W.` },
          { label: "zepto", answer: "10⁻²¹", why: R`$1\ \text{zW} = 10^{-21}$ W.` },
          { label: "micro", answer: "10⁻⁶", why: R`$1\ \mu\text{W} = 10^{-6}$ W.` },
        ],
      },
      {
        n: 22, points: 1, type: "match", src: "Slide 47 · prefix round 2",
        prompt: R`Match each prefix to its abbreviation. Case matters: M ≠ m, P ≠ p.`,
        choices: ["P", "T", "G", "M", "k", "d", "c", "m", "μ", "n", "p", "f", "a", "z"],
        items: [
          { label: "micro", answer: "μ", why: R`Greek mu, $\mu$ ($10^{-6}$).` },
          { label: "kilo", answer: "k", why: R`Lowercase k ($10^{3}$); "K" is kelvin.` },
          { label: "peta", answer: "P", why: R`Capital P ($10^{15}$); lowercase p is pico.` },
          { label: "mega", answer: "M", why: R`Capital M ($10^{6}$); lowercase m is milli.` },
          { label: "milli", answer: "m", why: R`Lowercase m ($10^{-3}$).` },
          { label: "zepto", answer: "z", why: R`$10^{-21}$.` },
          { label: "pico", answer: "p", why: R`Lowercase p ($10^{-12}$).` },
          { label: "femto", answer: "f", why: R`$10^{-15}$.` },
          { label: "atto", answer: "a", why: R`$10^{-18}$.` },
          { label: "tera", answer: "T", why: R`$10^{12}$.` },
          { label: "deci", answer: "d", why: R`$10^{-1}$.` },
          { label: "nano", answer: "n", why: R`$10^{-9}$.` },
          { label: "centi", answer: "c", why: R`$10^{-2}$.` },
          { label: "giga", answer: "G", why: R`$10^{9}$.` },
        ],
      },
      {
        n: 23, points: 1, type: "numeric", src: "Slide 49 · YOUR TURN",
        prompt: R`How many milliliters are there in $1\ \mathrm{m^3}$?`,
        answer: 1e6, rtol: 1e-9, unit: "mL", answerText: R`$10^{6}$ mL`,
        why: R`$1\ \mathrm{m^3} = (100\ \mathrm{cm})^3 = (10^2\ \mathrm{cm})^3 = 10^6\ \mathrm{cm^3} = 10^6$ mL, since $1\ \text{mL} = 1\ \mathrm{cm^3}$.`,
      },
      {
        n: 24, points: 1, type: "numeric", src: "Slide 48",
        prompt: R`Express $1$ L in cubic meters.`,
        answer: 1e-3, rtol: 1e-9, unit: "m³", answerText: R`$10^{-3}\ \mathrm{m^3}$`,
        why: R`$1\ \text{L} = 1\ \mathrm{dm^3} = (0.1\ \mathrm{m})^3 = 10^{-3}\ \mathrm{m^3}$.`,
      },
      {
        n: 25, points: 1, type: "numeric", src: "Slide 50",
        prompt: R`The density of water is $1\ \mathrm{g/cm^3}$. What is the mass of $1\ \mathrm{m^3}$ of water, in kg?`,
        answer: 1000, rtol: 1e-9, unit: "kg", answerText: "1000 kg (one metric ton)",
        why: R`$1\ \mathrm{m^3} = 10^6\ \mathrm{cm^3}$, so $10^6$ g $= 10^3$ kg: a metric ton.`,
      },
      {
        n: 26, points: 1, type: "numeric", src: "Slide 51 · HW",
        prompt: R`Earth's gravitational acceleration constant is $9.81\ \mathrm{m/s^2}$. Express it in $\mathrm{mm/ms^2}$.`,
        answer: 9.81e-3, rtol: S3, unit: "mm/ms²", answerText: R`$9.81\times10^{-3}\ \mathrm{mm/ms^2}$`,
        why: R`$9.81\ \dfrac{\text{m}}{\text{s}^2} = 9.81\ \dfrac{10^3\ \text{mm}}{(10^3\ \text{ms})^2} = 9.81\ \dfrac{10^3}{10^6}\ \dfrac{\text{mm}}{\text{ms}^2} = 9.81\times10^{-3}\ \mathrm{mm/ms^2}$. The time unit is squared, so its factor is squared too.`,
      },
      {
        n: 27, points: 1, type: "numeric", src: "Slide 51 · HW (as asked)",
        prompt: R`Mars' gravitational acceleration constant is $3.71\ \mathrm{m/s^2}$. Express it in $\mathrm{cm/ms^2}$.`,
        answer: 3.71e-4, rtol: S3, unit: "cm/ms²", answerText: R`$3.71\times10^{-4}\ \mathrm{cm/ms^2}$`,
        why: R`$3.71\ \dfrac{10^2\ \text{cm}}{(10^3\ \text{ms})^2} = 3.71\times10^{-4}\ \mathrm{cm/ms^2}$. <b>Note:</b> the slide asks for cm/ms² but its worked solution converts to cm/µs² (next question).`,
      },
      {
        n: 28, points: 1, type: "numeric", src: "Slide 51 · worked solution",
        prompt: R`Express Mars' $3.71\ \mathrm{m/s^2}$ in $\mathrm{cm/\mu s^2}$ (the conversion the slide's worked solution actually does).`,
        answer: 3.71e-10, rtol: S3, unit: "cm/µs²", answerText: R`$3.71\times10^{-10}\ \mathrm{cm/\mu s^2}$`,
        why: R`$3.71\ \dfrac{10^2\ \text{cm}}{(10^6\ \mu\text{s})^2} = 3.71\ \dfrac{10^2}{10^{12}} = 3.71\times10^{-10}\ \mathrm{cm/\mu s^2}$.`,
      },
      {
        n: 29, points: 1, type: "numeric", src: "Slide 54",
        prompt: R`A food label says one serving contains 230 Calories (Cal). Express this energy in kJ. ($1\ \text{cal} = 4.184$ J.)`,
        answer: 962, rtol: S3, unit: "kJ",
        why: R`Food "Calories" are kilocalories: $230\ \text{Cal} = 230\ \text{kcal} = 230{,}000\ \text{cal} \times 4.184\ \text{J/cal} = 962{,}320\ \text{J} \approx 962$ kJ.`,
      },
      {
        n: 30, points: 1, type: "numeric", src: "Slide 55 · HW (a)",
        prompt: R`The silver sphere has density $10\ \mathrm{g/cm^3}$ and volume $200\ \mathrm{cm^3}$ (the slide-55 values). What is its mass in kg?`,
        answer: 2, rtol: 1e-6, unit: "kg",
        why: R`$m = \rho V = 10\ \mathrm{g/cm^3} \times 200\ \mathrm{cm^3} = 2000$ g $= 2$ kg.`,
      },
      {
        n: 31, points: 1, type: "numeric", src: "Slide 55 · HW (b)",
        prompt: R`The force of gravity acting on an object is $F = mg$. How much work do you do on the 2 kg silver sphere if you raise it from the floor to a height of $h = 1.5$ m?`,
        answer: 30, rtol: 0.03, unit: "J",
        why: R`$w = F \times h = mgh = 2\ \text{kg} \times 10\ \mathrm{m/s^2} \times 1.5\ \text{m} = 30$ J. The slide rounds $g$ to $10\ \mathrm{m/s^2}$; with $9.81$ it's $29.4$ J (both accepted).`,
      },
      {
        n: 32, points: 1, type: "numeric", src: "Slide 55 · HW (c)",
        prompt: R`What is the kinetic energy of the silver sphere when it hits the ground (released from 1.5 m)?`,
        answer: 30, rtol: 0.03, unit: "J",
        why: R`Energy conservation: $E_k(\text{ground}) = E_p(\text{initial}) = mgh = 30$ J, the same as the work done lifting it.`,
      },
      {
        n: 33, points: 1, type: "numeric", src: "Slide 55 · HW (d)",
        prompt: R`What is the velocity of the silver sphere when it hits the ground?`,
        answer: 5.48, rtol: 0.03, unit: "m/s",
        why: R`$E_k = \tfrac12 mv^2 \Rightarrow v = \sqrt{\dfrac{2E_k}{m}} = \sqrt{\dfrac{2 \times 30\ \text{J}}{2\ \text{kg}}} = \sqrt{30}\ \text{m/s} \approx 5.5$ m/s. (Mass cancels: $v = \sqrt{2gh}$, the same for both spheres.)`,
      },

      // ===================================================== Temperature (slides 56–59)
      {
        n: 34, points: 1, type: "single", src: "Slide 57",
        prompt: R`Which is the correct way to report room temperature, 25 °C, on the Kelvin scale?`,
        options: [
          { text: "298 K", correct: true, why: R`$25 + 273.15 = 298$ K. The unit is the kelvin, with no "degree".` },
          { text: "298 °K", correct: false, why: R`There are no degrees on the Kelvin scale.` },
          { text: "−248 K", correct: false, why: R`Subtracted instead of added; and there are no negative kelvin temperatures.` },
          { text: "77 K", correct: false, why: R`That is 25 °C converted to °F (77 °F) with the wrong unit.` },
        ],
      },
      {
        n: 35, points: 1, type: "numeric", src: "Slide 58 · example",
        prompt: R`$t = 36.60$ °C. What is it in kelvins?`,
        answer: 309.75, tol: 0.005, unit: "K",
        why: R`$T/\mathrm{K} = t/{}^\circ\mathrm{C} + 273.15 = 36.60 + 273.15 = 309.75$ K (two decimal places, the addition rule).`,
      },
      {
        n: 36, points: 1, type: "single", src: "Slide 59 · HW 1 Q22 · hidden",
        prompt: R`"Absolute zero" refers to ________.`,
        options: [
          { text: R`°C + 9/5(°F − 32)`, correct: false, why: R`A garbled conversion formula, not a temperature.` },
          { text: "0 Kelvin", correct: true, why: R`$T = 0$ K is the lowest possible temperature (slide 57), $-273.15$ °C.` },
          { text: "273.15 °C", correct: false, why: R`Sign wrong: absolute zero is $-273.15$ °C. ($273.15$ K is 0 °C.)` },
          { text: "0° Celsius", correct: false, why: R`The freezing point of water, 273.15 K.` },
          { text: "0° Fahrenheit", correct: false, why: R`About $-17.8$ °C = 255 K.` },
        ],
      },

      // ===================================================== Exact numbers, significant figures (slides 60–71)
      {
        n: 37, points: 1, type: "single", src: "Slide 61 · YOUR TURN",
        prompt: R`Which of the following is <strong>not</strong> an exact quantity?`,
        options: [
          { text: "The number of people in your chemistry class", correct: false, why: R`Counted: exact.` },
          { text: "The mass of a penny", correct: true, why: R`Measured with an instrument, so it carries uncertainty.` },
          { text: "The number of grams in a kilogram", correct: false, why: R`1000 by definition: exact.` },
          { text: "The number of days in a week", correct: false, why: R`7 by definition: exact.` },
        ],
      },
      {
        n: 38, points: 1, type: "match", src: "Slide 64 · examples",
        prompt: R`How many significant figures does each measurement have?`,
        choices: ["2", "3", "4", "5"],
        items: [
          { label: "2.0700 g", answer: "5", why: R`Trailing zeros after a decimal point count.` },
          { label: "710 kg", answer: "2", why: R`Trailing zero with no decimal point: not significant ($7.1\times10^2$).` },
          { label: "710. kg", answer: "3", why: R`The decimal point makes the trailing zero significant ($7.10\times10^2$).` },
          { label: "71 kg", answer: "2", why: R`All nonzero.` },
          { label: "0.002070 kg", answer: "4", why: R`Leading zeros never count; the trailing zero after the decimal does: 2, 0, 7, 0.` },
          { label: "2.07 g", answer: "3", why: R`Zero between nonzero digits counts.` },
        ],
      },
      {
        n: 39, points: 1, type: "single", src: "Slide 65 · YOUR TURN · hidden",
        prompt: R`A sample that has a mass of somewhere between 20 and 25 g is weighed on a balance that has a precision of 0.001 g. How many significant figures should be reported for this measurement?`,
        options: [
          { text: "It depends on the outcome of the measurement.", correct: false, why: R`Any mass from 20 to 25 g has two digits before the decimal point, so the count is fixed.` },
          { text: "Two significant figures, e.g. 24 g.", correct: false, why: R`Throws away three digits the balance resolves.` },
          { text: "Four significant figures, e.g. 24.40 g.", correct: false, why: R`Stops at 0.01 g; the balance resolves 0.001 g.` },
          { text: "Five significant figures, e.g. 24.403 g.", correct: true, why: R`Two digits before the decimal point + three after (to 0.001 g) = 5.` },
        ],
      },
      {
        n: 40, points: 1, type: "single", src: "Slide 66",
        prompt: R`How should $43.678 \times 64.1$ be reported?`,
        options: [
          { text: "2799.7598", correct: false, why: R`The calculator display: overstates the precision.` },
          { text: "2800", correct: false, why: R`Ambiguous: "2800" with no decimal point shows only 2 significant figures.` },
          { text: R`$2.80\times10^3$`, correct: true, why: R`Multiplication: round to the fewest sig figs, 3 (from 64.1). Scientific notation keeps the trailing zero significant.` },
          { text: R`$2.7998\times10^3$`, correct: false, why: R`5 sig figs; 64.1 limits it to 3.` },
        ],
      },
      {
        n: 41, points: 1, type: "single", src: "Slide 66",
        prompt: R`How should $1.678 / 0.42$ be reported?`,
        options: [
          { text: "3.9952381", correct: false, why: R`The calculator display.` },
          { text: "4", correct: false, why: R`1 sig fig; 0.42 has 2.` },
          { text: "4.0", correct: true, why: R`Division: 2 sig figs (from 0.42). $3.995 \to 4.0$.` },
          { text: "4.00", correct: false, why: R`3 sig figs; one too many.` },
        ],
      },
      {
        n: 42, points: 1, type: "single", src: "Slide 67 · HW · hidden",
        prompt: R`In which one of the following numbers are <u>none</u> of the zeros significant?`,
        options: [
          { text: "10.0", correct: false, why: R`Both zeros count (decimal point present).` },
          { text: "0.10", correct: false, why: R`The trailing zero counts.` },
          { text: "0.07", correct: true, why: R`Both zeros are leading zeros: never significant. Only the 7 counts.` },
          { text: "103", correct: false, why: R`A zero between nonzero digits counts.` },
          { text: "69.00", correct: false, why: R`Trailing zeros after the decimal count.` },
        ],
      },
      {
        n: 43, points: 1, type: "single", src: "Slide 68 · HW",
        prompt: R`The width, length, and height of a large, custom-made shipping crate are 1.22 m, 3.22 m, and 0.54 m, respectively. The volume of the box using the correct number of significant figures is ______ $\mathrm{m^3}$.`,
        options: [
          { text: "2.1213", correct: false, why: R`5 sig figs.` },
          { text: "2.12134", correct: false, why: R`The calculator display.` },
          { text: "2.1", correct: true, why: R`$1.22 \times 3.22 \times 0.54 = 2.1213$; 0.54 has 2 sig figs, so 2.1 $\mathrm{m^3}$.` },
          { text: "2.12", correct: false, why: R`3 sig figs; 0.54 limits to 2.` },
          { text: "2.121", correct: false, why: R`4 sig figs.` },
        ],
      },
      {
        n: 44, points: 1, type: "single", src: "Slide 69 · HW",
        prompt: R`Round the following number to four significant figures and express the result in standard exponential notation: $25.6623\times10^5$`,
        options: [
          { text: R`$2.566\times10^6$`, correct: true, why: R`$25.6623\times10^5 = 2.56623\times10^6 \to 2.566\times10^6$ (standard form: one nonzero digit before the decimal point).` },
          { text: R`$0.2566\times10^3$`, correct: false, why: R`Wrong exponent and not standard form.` },
          { text: R`$2.566\times10^4$`, correct: false, why: R`Exponent off by $10^2$.` },
          { text: R`$0.2566\times10^7$`, correct: false, why: R`Equal in value, but not standard form (the leading digit must be 1–9).` },
          { text: R`$25.66\times10^5$`, correct: false, why: R`Equal in value, but not standard form.` },
        ],
      },
      {
        n: 45, points: 1, type: "single", src: "Slide 70 · YOUR TURN",
        prompt: R`The mass of a beaker is 25.1 g. Some water is added, and the mass of the beaker with the water in it is measured on an analytical balance to be 30.427 g. How should you report the mass of the water based on this measurement?`,
        options: [
          { text: "5 g", correct: false, why: R`Rounded to the ones place; 25.1 is known to tenths.` },
          { text: "5.3 g", correct: true, why: R`Subtraction: keep the fewest decimal places. $30.427 - 25.1 = 5.327 \to 5.3$ g (tenths, from 25.1).` },
          { text: "5.33 g", correct: false, why: R`Hundredths are not known in 25.1.` },
          { text: "5.327 g", correct: false, why: R`The calculator result; overstates precision.` },
        ],
      },
      {
        n: 46, points: 1, type: "numeric", src: "Slide 71 · HW 1 Problem 1.25 (A)",
        prompt: R`Calculate the kinetic energy, in joules, of a 1350-kg automobile moving at 20.0 m/s. Express the answer in joules to three significant figures.`,
        answer: 2.70e5, rtol: S3, unit: "J", answerText: R`$2.70\times10^5$ J`,
        why: R`$E_k = \tfrac12 mv^2 = \tfrac12 (1350\ \text{kg})(20.0\ \text{m/s})^2 = 270{,}000\ \text{J} = 2.70\times10^5$ J.`,
      },
      {
        n: 47, points: 1, type: "numeric", src: "Slide 71 · HW 1 Problem 1.25 (B)",
        prompt: R`Convert this energy, $2.70\times10^5$ J, to calories. Express the answer to three significant figures.`,
        answer: 6.45e4, rtol: S3, unit: "cal", answerText: R`$6.45\times10^4$ cal`,
        why: R`$1\ \text{cal} = 4.184$ J, so $2.70\times10^5\ \text{J} \times \dfrac{1\ \text{cal}}{4.184\ \text{J}} = 6.45\times10^4$ cal.`,
      },

      // ===================================================== Density and dimensional analysis (slides 72–75)
      {
        n: 48, points: 1, type: "numeric", src: "Slide 72 · hidden",
        prompt: R`Calculate the density of mercury if $1.00\times10^2$ g occupies a volume of $7.36\ \mathrm{cm^3}$.`,
        answer: 13.6, rtol: S3, unit: "g/cm³",
        why: R`$\rho = m/V = 100.\ \text{g} / 7.36\ \mathrm{cm^3} = 13.59 \to 13.6\ \mathrm{g/cm^3}$ (3 sig figs).`,
      },
      {
        n: 49, points: 1, type: "numeric", src: "Slide 72 · hidden",
        prompt: R`Calculate the volume of 65.0 g of liquid methanol (wood alcohol) if its density is 0.791 g/mL.`,
        answer: 82.2, rtol: S3, unit: "mL",
        why: R`$V = m/\rho = 65.0\ \text{g} / 0.791\ \text{g/mL} = 82.18 \to 82.2$ mL.`,
      },
      {
        n: 50, points: 1, type: "numeric", src: "Slide 72 · hidden",
        prompt: R`What is the mass in grams of a cube of gold (density $= 19.32\ \mathrm{g/cm^3}$) if the length of the cube is 2.00 cm?`,
        answer: 155, rtol: S3, unit: "g",
        why: R`$V = (2.00\ \text{cm})^3 = 8.00\ \mathrm{cm^3}$; $m = \rho V = 19.32 \times 8.00 = 154.56 \to 155$ g (3 sig figs, from 2.00).`,
      },
      {
        n: 51, points: 1, type: "single", src: "Slide 73 · HW 1 Q13 · hidden",
        prompt: R`The length of the side of a cube having a density of 12.6 g/ml and a mass of 7.65 g is ______ cm.`,
        options: [
          { text: "0.584", correct: false, why: R`Not the cube root of $V$.` },
          { text: "1.32", correct: false, why: R`Inverted the density relation.` },
          { text: "0.847", correct: true, why: R`$V = m/\rho = 7.65/12.6 = 0.607\ \mathrm{cm^3}$; side $= \sqrt[3]{0.607} = 0.847$ cm.` },
          { text: "1.02", correct: false, why: R`Not from these numbers.` },
          { text: "3.20", correct: false, why: R`Not from these numbers.` },
        ],
      },
      {
        n: 52, points: 1, type: "numeric", src: "Slide 74 · hidden",
        prompt: R`Convert the Earth's first escape velocity, $v = 11.2$ km/s, into miles per hour (mph). ($1\ \text{mile} = 1.60934$ km; $1\ \text{hr} = 3600$ s exactly.)`,
        answer: 2.51e4, rtol: S3, unit: "mph", answerText: R`$2.51\times10^4$ mph`,
        why: R`$11.2\ \dfrac{\text{km}}{\text{s}} \times \dfrac{1\ \text{mile}}{1.60934\ \text{km}} \times \dfrac{3600\ \text{s}}{1\ \text{hr}} = 25{,}053.7$ (calculator) $\to 2.51\times10^4$ mph (3 sig figs, from 11.2).`,
      },
      {
        n: 53, points: 1, type: "single", src: "Slide 75 · YOUR TURN · hidden",
        prompt: R`Which of the following conversion factors may potentially change the number of significant figures in a calculation?`,
        options: [
          { text: "1000 m = 1 km", correct: false, why: R`Exact by definition: infinitely many sig figs, never limits a result.` },
          { text: R`1 mL = 1 $\mathrm{cm^3}$`, correct: false, why: R`Exact by definition.` },
          { text: "1 lb = 453.59 g", correct: true, why: R`Written to 5 sig figs (the exact value is 453.59237 g), so it can limit a result measured to more than 5.` },
          { text: "All of the above", correct: false, why: R`The first two are exact definitions.` },
        ],
      },
    ],
  };
})();

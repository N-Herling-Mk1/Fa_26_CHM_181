/* Practice Exam — CHEM 181 Mid-term exam #2, October 20, 2023 (form C), with the answer key.
 * All 28 multiple-choice questions, verbatim, in exam order. Keys are the circled answers on the
 * key; each was re-derived and all 28 agree.
 *
 * Reference figure: the exam's information page (constants, formulas, periodic table).
 * Field reference: quizzes/quiz02-ch08-chemical-bonding/data.js.
 */
(function () {
  const R = String.raw;

  window.QUIZ = {
    id: "chem181-exam02-mt2-f23-formC",
    course: "CHEM 181",
    title: "Practice Exam — Mid-term #2 (Fall 2023, form C)",
    scoring: "28 multiple-choice questions, 1 point each, all or nothing, as on the exam. An unanswered question scores 0.",
    toolsNote: R`The exam's information page opens from the drawer under each question. $\nu\lambda = c$, $E = h\nu = hc/\lambda$, $\lambda = h/p$, $E_n = -\dfrac{13.6\ \text{eV}}{n^2}$, $1\ \text{eV} = 1.602\times10^{-19}$ J, $c = 3.00\times10^{8}$ m/s.`,
    refs: {
      pt: { label: "Constants, formulas and periodic table (exam p. 1)", img: "img/ref_constants_periodic_table.png", alt: "Physical constants, light and H-atom formulas, and the periodic table" },
    },
    questions: [
      // ===================================================== Light and photons (1–4)
      {
        n: 1, points: 1, type: "single", src: "Exam Q1",
        prompt: R`What is the frequency of 300 nm light?`,
        options: [
          { text: R`(A) $3.0\times10^{15}$ Hz`, correct: false, why: R`Off by 3: multiplied instead of divided somewhere.` },
          { text: R`(B) $1.0\times10^{15}$ Hz`, correct: true, why: R`$\nu = c/\lambda = 3.00\times10^{8} / 300\times10^{-9} = 1.0\times10^{15}$ Hz.` },
          { text: R`(C) $1.0\times10^{17}$ Hz`, correct: false, why: R`Unit slip: used $\lambda$ in units 100× too small.` },
          { text: R`(D) $1.0\times10^{6}$ Hz`, correct: false, why: R`Used $\lambda = 300$ m (forgot nm → m).` },
          { text: R`(E) $3.0\times10^{6}$ Hz`, correct: false, why: R`Not $c/\lambda$.` },
        ],
      },
      {
        n: 2, points: 1, type: "single", src: "Exam Q2",
        prompt: R`What is the energy of a 410 nm photon in Joules?`,
        options: [
          { text: R`(A) $3.0\times10^{-28}$ J`, correct: false, why: R`Not $hc/\lambda$.` },
          { text: R`(B) $4.8\times10^{-28}$ J`, correct: false, why: R`Right digits, exponent off by $10^9$: $\lambda$ left in nm.` },
          { text: R`(C) $3.0\times10^{-19}$ J`, correct: false, why: R`That is ~660 nm light.` },
          { text: R`(D) $4.8\times10^{-19}$ J`, correct: true, why: R`$E = hc/\lambda = 1.988\times10^{-25}\ \text{J·m} / 410\times10^{-9}\ \text{m} = 4.85\times10^{-19}$ J.` },
          { text: "(E) 3.0 J", correct: false, why: R`That is the energy in eV (next question), not in J.` },
        ],
      },
      {
        n: 3, points: 1, type: "single", src: "Exam Q3",
        prompt: R`What is the energy of a 410 nm photon in electron-volts?`,
        options: [
          { text: R`(A) $1.6\times10^{-19}$ eV`, correct: false, why: R`That is the J-per-eV factor, not an energy in eV.` },
          { text: R`(B) $3.0\times10^{-19}$ eV`, correct: false, why: R`Converted in the wrong direction.` },
          { text: R`(C) $4.1\times10^{-19}$ eV`, correct: false, why: R`Kept joule-sized numbers with eV units.` },
          { text: "(D) 1.6 eV", correct: false, why: R`Not $4.85\times10^{-19}/1.602\times10^{-19}$.` },
          { text: "(E) 3.0 eV", correct: true, why: R`$4.85\times10^{-19}\ \text{J} / 1.602\times10^{-19}\ \text{J/eV} = 3.0$ eV. (Shortcut: $E[\text{eV}] \approx 1240/\lambda[\text{nm}]$.)` },
        ],
      },
      {
        n: 4, points: 1, type: "single", src: "Exam Q4",
        prompt: R`As part of an investigation of the photoelectric effect, a student attempts to measure the kinetic energy of electrons emitted from the surface of a metal irradiated by 410 nm laser light (same wavelength as in the previous two questions). The work function of the metal is known to be $\Phi = 2.60$ eV. Predict the outcome of the experiment.`,
        options: [
          { text: "(A) Electrons are emitted with a kinetic energy of 0.4 eV.", correct: true, why: R`$E_k = h\nu - \Phi = 3.0 - 2.60 = 0.4$ eV. The photon (3.0 eV) exceeds the work function, so electrons come out.` },
          { text: "(B) Electrons are emitted with a kinetic energy of 2.6 eV.", correct: false, why: R`That is $\Phi$, the energy spent freeing the electron.` },
          { text: "(C) Electrons are emitted with a kinetic energy of 3.0 eV.", correct: false, why: R`That is the whole photon energy; $\Phi$ must be subtracted.` },
          { text: "(D) Electrons are emitted with a kinetic energy of 5.6 eV.", correct: false, why: R`Added $\Phi$ instead of subtracting it.` },
          { text: "(E) No electrons are emitted.", correct: false, why: R`Only if $h\nu < \Phi$; here $3.0 > 2.6$.` },
        ],
      },

      // ===================================================== Uncertainty, H atom, de Broglie (5–8)
      {
        n: 5, points: 1, type: "single", src: "Exam Q5",
        prompt: R`The Heisenberg uncertainty principle is stated mathematically as $\Delta x \Delta p \ge \tfrac12 \hbar$.<br>A group of scientists claims to have developed a microscope capable of measuring the position ($x$) of an electron with an uncertainty $\Delta x = 5$ Å. What can be said about the momentum ($p$) of an electron whose position is determined with the above uncertainty?`,
        options: [
          { text: "(A) The momentum cannot be determined at all.", correct: false, why: R`It can be determined, just with a lower bound on its uncertainty.` },
          { text: "(B) Since the position is uncertain, the momentum can be determined exactly.", correct: false, why: R`$\Delta p = 0$ would require $\Delta x = \infty$.` },
          { text: R`(C) The momentum can be determined with an uncertainty $\Delta p \approx \Delta x$.`, correct: false, why: R`Units don't even match (kg·m/s vs m).` },
          { text: R`(D) The momentum can be determined with an uncertainty $\Delta p \le 10^{-25}$ kg·m/s.`, correct: false, why: R`Inequality backwards: the principle sets a <em>minimum</em> uncertainty.` },
          { text: R`(E) The momentum can be determined with an uncertainty $\Delta p \ge 10^{-25}$ kg·m/s.`, correct: true, why: R`$\Delta p \ge \dfrac{\hbar}{2\Delta x} = \dfrac{1.055\times10^{-34}}{2 \times 5\times10^{-10}} = 1.05\times10^{-25}$ kg·m/s.` },
        ],
      },
      {
        n: 6, points: 1, type: "single", src: "Exam Q6",
        prompt: R`The H-atom energy levels are given by the famous formula: $E_n = -\dfrac{13.6\ \text{eV}}{n^2}$. Which one of the following transitions accounts for the absorption of a 10.2 eV photon by a Hydrogen atom?`,
        options: [
          { text: R`(A) $n = 1 \to n = 2$`, correct: true, why: R`$\Delta E = 13.6\left(1 - \tfrac14\right) = 10.2$ eV, upward (absorption).` },
          { text: R`(B) $n = 2 \to n = 1$`, correct: false, why: R`Right energy, but downward: that <em>emits</em> a 10.2 eV photon.` },
          { text: R`(C) $n = 2 \to n = 3$`, correct: false, why: R`$13.6\left(\tfrac14 - \tfrac19\right) = 1.89$ eV.` },
          { text: R`(D) $n = 3 \to n = 2$`, correct: false, why: R`Emission of 1.89 eV.` },
          { text: R`(E) $n = 1 \to n = \infty$`, correct: false, why: R`Ionization: 13.6 eV.` },
        ],
      },
      {
        n: 7, points: 1, type: "single", src: "Exam Q7",
        prompt: R`The H-atom energy levels are given by the formula: $E_n = -\dfrac{13.6\ \text{eV}}{n^2}$. What is the minimum photon energy required for the $\ce{H -> H+ + e-}$ ionization transition?`,
        options: [
          { text: R`(A) $-13.6$ eV`, correct: false, why: R`That is $E_1$, the energy of the ground state. A photon energy is positive.` },
          { text: R`(B) $-10.2$ eV`, correct: false, why: R`Negative, and that is the $1 \to 2$ gap.` },
          { text: "(C) 3.4 eV", correct: false, why: R`Ionization from $n = 2$, not from the ground state.` },
          { text: "(D) 10.2 eV", correct: false, why: R`Only reaches $n = 2$.` },
          { text: "(E) 13.6 eV", correct: true, why: R`From $n = 1$ ($-13.6$ eV) to $n = \infty$ (0 eV): $\Delta E = +13.6$ eV.` },
        ],
      },
      {
        n: 8, points: 1, type: "single", src: "Exam Q8",
        prompt: R`Calculate the de Broglie wavelength ($\lambda$) of a soccer ball (mass 0.4 kg) moving at a speed of 30 m/s and determine how it compares to the characteristic scales included below.`,
        options: [
          { text: R`(A) $\lambda$ is larger than the ball diameter (0.2 m)`, correct: false, why: R`$\lambda \approx 10^{-34}$ m, nowhere near 0.2 m.` },
          { text: R`(B) $\lambda$ is approximately equal to the ball diameter`, correct: false, why: R`Off by ~33 orders of magnitude.` },
          { text: R`(C) $\lambda$ is smaller than the ball diameter, but larger than an atom (about 1 Å)`, correct: false, why: R`$10^{-34}$ m $\ll 10^{-10}$ m.` },
          { text: R`(D) $\lambda$ is smaller than an atom, but larger than an atomic nucleus (about $10^{-5}$ Å)`, correct: false, why: R`A nucleus is $\sim10^{-15}$ m; $\lambda$ is ~$10^{19}$ times smaller still.` },
          { text: R`(E) $\lambda$ is smaller than an atomic nucleus`, correct: true, why: R`$\lambda = \dfrac{h}{mv} = \dfrac{6.626\times10^{-34}}{0.4 \times 30} = 5.5\times10^{-35}$ m, far below a nucleus ($10^{-5}$ Å $= 10^{-15}$ m). That's why baseballs show no wave behavior.` },
        ],
      },

      // ===================================================== Quantum numbers and orbitals (9–16)
      {
        n: 9, points: 1, type: "single", src: "Exam Q9",
        prompt: R`What values of the orbital angular momentum quantum number $l$ are allowed in the $n = 3$ shell?`,
        options: [
          { text: R`(A) $l = -2, -1, 0, 1, 2$`, correct: false, why: R`Those are $m_l$ values for $l = 2$; $l$ is never negative.` },
          { text: R`(B) $l = -3, -2, -1, 0, 1, 2, 3$`, correct: false, why: R`$l$ is never negative and can't reach $n$.` },
          { text: R`(C) $l = 0, 1, 2$`, correct: true, why: R`$l = 0, 1, \dots, n-1$: for $n = 3$, $l = 0, 1, 2$ (3s, 3p, 3d).` },
          { text: R`(D) $l = 0, 1, 2, 3$`, correct: false, why: R`$l = 3$ needs $n \ge 4$.` },
          { text: R`(E) $l = 1, 2, 3$`, correct: false, why: R`$l$ starts at 0 and stops at $n - 1$.` },
        ],
      },
      {
        n: 10, points: 1, type: "single", src: "Exam Q10",
        prompt: R`What types of atomic orbitals are included in the $n = 3$ shell?`,
        options: [
          { text: "(A) 1s, 2p, 3d", correct: false, why: R`The leading number is $n$; all must be 3.` },
          { text: "(B) 3s, 2p, 1d", correct: false, why: R`2p is in $n = 2$, and "1d" doesn't exist.` },
          { text: "(C) 3s, 3p, 3d", correct: true, why: R`$l = 0, 1, 2$ in $n = 3$: 3s, 3p, 3d.` },
          { text: "(D) 1s, 3p, 5d", correct: false, why: R`Mixed shells.` },
          { text: "(E) 3s, 3p", correct: false, why: R`Missing 3d ($l = 2$ is allowed).` },
        ],
      },
      {
        n: 11, points: 1, type: "single", src: "Exam Q11",
        prompt: R`What values of the magnetic quantum number $m_l$ are allowed in the 3d sub-shell?`,
        options: [
          { text: R`(A) $m_l = -1, 0, 1$`, correct: false, why: R`That is a p sub-shell ($l = 1$).` },
          { text: R`(B) $m_l = -2, -1, 0, 1, 2$`, correct: true, why: R`d means $l = 2$; $m_l = -l, \dots, +l$: five values (five d orbitals).` },
          { text: R`(C) $m_l = 0, 1, 2$`, correct: false, why: R`Missing the negative values.` },
          { text: R`(D) $m_l = 0, 1, 2, 3$`, correct: false, why: R`$|m_l|$ can't exceed $l = 2$.` },
          { text: R`(E) $m_l = 1, 2, 3$`, correct: false, why: R`No zero and too large.` },
        ],
      },
      {
        n: 12, points: 1, type: "single", src: "Exam Q12",
        prompt: R`How many distinct orbitals are there in the 3s and 3d sub-shells, respectively?`,
        options: [
          { text: "(A) 1 and 1, respectively", correct: false, why: R`d has 5 orbitals.` },
          { text: "(B) 1 and 3, respectively", correct: false, why: R`3 is the p count.` },
          { text: "(C) 1 and 5, respectively", correct: true, why: R`Orbitals per sub-shell $= 2l + 1$: s ($l = 0$) 1, d ($l = 2$) 5.` },
          { text: "(D) 3 and 1, respectively", correct: false, why: R`Swapped and wrong.` },
          { text: "(E) 3 and 3, respectively", correct: false, why: R`Those are p counts.` },
        ],
      },
      {
        n: 13, points: 1, type: "single", src: "Exam Q13",
        prompt: R`What is the total number of orbitals in the $n = 2$ shell?`,
        options: [
          { text: "(A) 3", correct: false, why: R`Only the 2p orbitals.` },
          { text: "(B) 4", correct: true, why: R`$n^2 = 4$: one 2s + three 2p.` },
          { text: "(C) 5", correct: false, why: R`Not $n^2$.` },
          { text: "(D) 9", correct: false, why: R`That is $n = 3$.` },
          { text: "(E) 18", correct: false, why: R`That is the electron capacity of $n = 3$ ($2n^2$).` },
        ],
      },
      {
        n: 14, points: 1, type: "single", src: "Exam Q14",
        prompt: R`What is the maximum number of 4d electrons that can be present in the same atom?`,
        options: [
          { text: "(A) 2", correct: false, why: R`That is one orbital's capacity (or an s sub-shell).` },
          { text: "(B) 3", correct: false, why: R`Not a capacity of any sub-shell.` },
          { text: "(C) 4", correct: false, why: R`Not a d capacity.` },
          { text: "(D) 5", correct: false, why: R`That is the number of d orbitals; each holds 2 electrons.` },
          { text: "(E) 10", correct: true, why: R`5 orbitals × 2 electrons (Pauli) = 10.` },
        ],
      },
      {
        n: 15, points: 1, type: "single", src: "Exam Q15",
        prompt: R`Which one of the following H atom transitions requires the <u>absorption</u> of a photon with <u>the longest wavelength</u>?`,
        options: [
          { text: R`(A) $1s \to 2p$`, correct: false, why: R`10.2 eV: large gap, short wavelength (122 nm).` },
          { text: R`(B) $2p \to 3s$`, correct: true, why: R`In H, energy depends only on $n$: $13.6\left(\tfrac14 - \tfrac19\right) = 1.89$ eV, the smallest upward gap, so the longest wavelength (656 nm). The $l$ change doesn't matter for H's energy.` },
          { text: R`(C) $3s \to 2p$`, correct: false, why: R`Downward: emission, not absorption.` },
          { text: R`(D) $2p \to 1s$`, correct: false, why: R`Downward: emission.` },
          { text: R`(E) $1s \to 3p$`, correct: false, why: R`12.1 eV: the largest gap here.` },
        ],
      },
      {
        n: 16, points: 1, type: "single", src: "Exam Q16",
        prompt: R`Consider H, He, and N. In which of these atoms do the $2s$ and $2p$ orbitals have the same energy?`,
        options: [
          { text: "(A) None of these atoms", correct: false, why: R`They are degenerate in H.` },
          { text: "(B) H only", correct: true, why: R`With one electron there's no shielding, so energy depends only on $n$. In any multi-electron atom, 2s penetrates closer to the nucleus than 2p and sits lower.` },
          { text: "(C) H and He only", correct: false, why: R`He has two electrons: shielding splits 2s and 2p.` },
          { text: "(D) N only", correct: false, why: R`N is multi-electron: $E_{2s} < E_{2p}$.` },
          { text: "(E) All three", correct: false, why: R`Only the one-electron atom.` },
        ],
      },

      // ===================================================== Orbital diagrams (17–19)
      {
        n: 17, points: 1, type: "single", src: "Exam Q17",
        prompt: R`<em>In questions 17–19, consider diagrams I–V representing various electron configurations of the same atom:</em>`,
        figure: { img: "img/q17_configs.png", alt: "Five orbital diagrams. I: 1s2 2s1 2p3 (three up). II: 1s2 2s2, 2p up up in two boxes. III: 1s2 2s2, 2p up and down in two separate boxes. IV: 1s2 2s2, 2p two up arrows in one box. V: 1s2 2s2, 2p one paired box." },
        prompt2: "Which one of these configurations is forbidden?",
        options: [
          { text: "(A) I", correct: false, why: R`$1s^2 2s^1 2p^3$: an excited state (2s electron promoted), but allowed.` },
          { text: "(B) II", correct: false, why: R`The ground state.` },
          { text: "(C) III", correct: false, why: R`Opposite spins in separate 2p orbitals: breaks Hund's rule (so excited), but not Pauli.` },
          { text: "(D) IV", correct: true, why: R`Two electrons with the same spin in one orbital: same $n, l, m_l, m_s$, which violates the Pauli exclusion principle.` },
          { text: "(E) V", correct: false, why: R`Paired in one 2p orbital: higher energy than II, but allowed.` },
        ],
      },
      {
        n: 18, points: 1, type: "single", src: "Exam Q18",
        prompt: R`Which of these diagrams represents the ground state of the atom?`,
        figure: { img: "img/q17_configs.png", alt: "The five orbital diagrams I–V from question 17" },
        options: [
          { text: "(A) I", correct: false, why: R`2s is half-empty while 2p is filled: not aufbau order.` },
          { text: "(B) II", correct: true, why: R`$1s^2 2s^2 2p^2$ with the two 2p electrons in separate orbitals, spins parallel (Hund's rule).` },
          { text: "(C) III", correct: false, why: R`Antiparallel spins in separate orbitals: Hund says parallel is lower.` },
          { text: "(D) IV", correct: false, why: R`Forbidden (Pauli).` },
          { text: "(E) V", correct: false, why: R`Pairing costs energy when an empty degenerate orbital is available.` },
        ],
      },
      {
        n: 19, points: 1, type: "single", src: "Exam Q19",
        prompt: R`What atom does the electron configuration from the previous question correspond to?`,
        options: [
          { text: "(A) Neon, Ne", correct: false, why: R`Ne has 10 electrons ($2p^6$).` },
          { text: "(B) Fluorine, F", correct: false, why: R`F has 9 ($2p^5$).` },
          { text: "(C) Oxygen, O", correct: false, why: R`O has 8 ($2p^4$).` },
          { text: "(D) Nitrogen, N", correct: false, why: R`N has 7 ($2p^3$).` },
          { text: "(E) Carbon, C", correct: true, why: R`$1s^2 2s^2 2p^2$: 6 electrons, so C (the diagrams are all of the same 6-electron atom).` },
        ],
      },

      // ===================================================== Configurations and periodic trends (20–28)
      {
        n: 20, points: 1, type: "single", src: "Exam Q20",
        prompt: R`What atom does the electron configuration $[\ce{Ne}]3s^2 3p^5$ correspond to?`,
        options: [
          { text: "(A) F", correct: false, why: R`F is $[\ce{He}]2s^22p^5$: same group, one period up.` },
          { text: "(B) Ne", correct: false, why: R`Ne is the core.` },
          { text: "(C) S", correct: false, why: R`S is $3p^4$.` },
          { text: "(D) Cl", correct: true, why: R`$10 + 7 = 17$ electrons: chlorine.` },
          { text: "(E) Br", correct: false, why: R`Br is $[\ce{Ar}]4s^23d^{10}4p^5$.` },
        ],
      },
      {
        n: 21, points: 1, type: "single", src: "Exam Q21",
        prompt: R`What is the ground-state electron configuration of Nitrogen (N)?`,
        options: [
          { text: R`(A) $2p^7$`, correct: false, why: R`A p sub-shell holds at most 6.` },
          { text: R`(B) $1s^22s^22p^5$`, correct: false, why: R`That is F (9 electrons).` },
          { text: R`(C) $1s^22s^22p^4$`, correct: false, why: R`That is O (8 electrons).` },
          { text: R`(D) $1s^22s^22p^3$`, correct: true, why: R`7 electrons, filled in aufbau order.` },
          { text: R`(E) $1s^22s^23s^3$`, correct: false, why: R`Skips 2p, and an s sub-shell holds only 2.` },
        ],
      },
      {
        n: 22, points: 1, type: "single", src: "Exam Q22",
        prompt: R`Electrons in which atomic orbital of a K atom experience the largest effective nuclear charge?`,
        options: [
          { text: "(A) 1s", correct: true, why: R`The 1s electrons sit closest to the nucleus with almost nothing shielding them: $Z_\text{eff} \approx 18$ (of $Z = 19$).` },
          { text: "(B) 2s", correct: false, why: R`Shielded by the 1s pair.` },
          { text: "(C) 3s", correct: false, why: R`Shielded by $n = 1, 2$.` },
          { text: "(D) 3p", correct: false, why: R`Shielded by $n = 1, 2$ and penetrates less than 3s.` },
          { text: "(E) 4s", correct: false, why: R`The valence electron: the most shielded, $Z_\text{eff} \approx 2$–3.` },
        ],
      },
      {
        n: 23, points: 1, type: "single", src: "Exam Q23",
        prompt: R`In which of the following atoms do the valence electrons experience the largest effective nuclear charge?`,
        options: [
          { text: "(A) B", correct: false, why: R`Lowest $Z$ in this period-2 set.` },
          { text: "(B) C", correct: false, why: R`$Z_\text{eff}$ still rising across the period.` },
          { text: "(C) N", correct: false, why: R`Further right is larger.` },
          { text: "(D) O", correct: false, why: R`F is one step further right.` },
          { text: "(E) F", correct: true, why: R`Across a period, $Z$ rises by 1 per step while same-shell electrons shield poorly, so $Z_\text{eff}$ of the valence electrons increases left to right.` },
        ],
      },
      {
        n: 24, points: 1, type: "single", src: "Exam Q24",
        prompt: R`Which one of the following ions is isoelectronic with the Ne atom?`,
        options: [
          { text: R`(A) $\ce{N+}$`, correct: false, why: R`$7 - 1 = 6$ electrons.` },
          { text: R`(B) $\ce{F+}$`, correct: false, why: R`$9 - 1 = 8$.` },
          { text: R`(C) $\ce{C-}$`, correct: false, why: R`$6 + 1 = 7$.` },
          { text: R`(D) $\ce{O-}$`, correct: false, why: R`$8 + 1 = 9$ ($\ce{O^2-}$ would be 10).` },
          { text: R`(E) $\ce{F-}$`, correct: true, why: R`$9 + 1 = 10$ electrons, same as Ne.` },
        ],
      },
      {
        n: 25, points: 1, type: "single", src: "Exam Q25", refs: ["pt"],
        prompt: R`Antimony is a lustrous gray metalloid. The triply charged (+3) cation of antimony has 48 electrons. What is the atomic symbol for antimony? (Use the Periodic Table on the front page of the exam, even though it does not include the names of the elements.)`,
        options: [
          { text: "(A) Am", correct: false, why: R`Americium, $Z = 95$ (not on this table).` },
          { text: "(B) An", correct: false, why: R`Not an element symbol.` },
          { text: "(C) At", correct: false, why: R`Astatine, $Z = 85$.` },
          { text: "(D) Mn", correct: false, why: R`Manganese, $Z = 25$.` },
          { text: "(E) Sb", correct: true, why: R`The +3 ion lost 3 electrons: $Z = 48 + 3 = 51$, which is Sb (from Latin <em>stibium</em>).` },
        ],
      },
      {
        n: 26, points: 1, type: "single", src: "Exam Q26",
        prompt: R`In which of the following photo-processes does $h\nu$ correspond to the shortest wavelength of light?`,
        options: [
          { text: R`(A) $\ce{S-} + h\nu \longrightarrow \ce{S + e-}$`, correct: false, why: R`Detaching the extra electron: ~2.1 eV (the electron affinity), small.` },
          { text: R`(B) $\ce{S + e-} \longrightarrow \ce{S-} + h\nu$`, correct: false, why: R`Same ~2.1 eV, emitted.` },
          { text: R`(C) $\ce{S+ + e-} \longrightarrow \ce{S} + h\nu$`, correct: false, why: R`Emits $IE_1 \approx 10.4$ eV.` },
          { text: R`(D) $\ce{S} + h\nu \longrightarrow \ce{S+ + e-}$`, correct: false, why: R`$IE_1 \approx 10.4$ eV.` },
          { text: R`(E) $\ce{S+} + h\nu \longrightarrow \ce{S^2+ + e-}$`, correct: true, why: R`Shortest $\lambda$ = largest energy. This is $IE_2 \approx 23$ eV: removing an electron from a cation costs more than from a neutral atom (and far more than from an anion).` },
        ],
      },
      {
        n: 27, points: 1, type: "single", src: "Exam Q27",
        prompt: R`Which of the following atoms has the smallest first ionization energy?`,
        options: [
          { text: "(A) Li", correct: false, why: R`Top of group 1A: the largest $IE_1$ of these.` },
          { text: "(B) Na", correct: false, why: R`$IE_1$ falls further down the group.` },
          { text: "(C) K", correct: false, why: R`Still above Rb and Cs.` },
          { text: "(D) Rb", correct: false, why: R`Cs is lower still.` },
          { text: "(E) Cs", correct: true, why: R`Same group; down the group the valence electron is in a larger, more shielded shell, so it is easiest to remove.` },
        ],
      },
      {
        n: 28, points: 1, type: "single", src: "Exam Q28",
        prompt: R`$\ce{He+}$ is a stable ion, but $\ce{He-}$ is not. What does this imply about the <em>signs</em> of the first ionization energy ($IE_1$) and electron affinity (EA) of He?`,
        options: [
          { text: R`(A) $IE_1(\ce{He}) > 0$, $EA(\ce{He}) > 0$`, correct: true, why: R`$IE_1 > 0$ always: removing an electron costs energy. EA here is the energy change of $\ce{He + e- -> He-}$; $\ce{He-}$ is unstable, so adding the electron costs energy: $EA > 0$. (Convention of the course text: a favorable EA is negative.)` },
          { text: R`(B) $IE_1(\ce{He}) > 0$, $EA(\ce{He}) < 0$`, correct: false, why: R`A negative EA would mean $\ce{He-}$ is lower in energy than He + e⁻, i.e. stable.` },
          { text: R`(C) $IE_1(\ce{He}) < 0$, $EA(\ce{He}) > 0$`, correct: false, why: R`A negative $IE_1$ would mean He ionizes on its own.` },
          { text: R`(D) $IE_1(\ce{He}) < 0$, $EA(\ce{He}) < 0$`, correct: false, why: R`Both signs wrong.` },
          { text: R`(E) $IE_1(\ce{He}) = 0$, $EA(\ce{He}) > 0$`, correct: false, why: R`He has the largest $IE_1$ of any element (24.6 eV).` },
        ],
      },
    ],
  };
  window.QUIZ.questions.forEach((q) => { if (!q.refs) q.refs = ["pt"]; });
})();

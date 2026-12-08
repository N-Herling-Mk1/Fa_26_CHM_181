/* ACS Exams General Chemistry Study Guide — Chapter 2: Electronic Structure (guide pp. 25–35).
 * PERSONAL STUDY COPY of purchased material: question stems and options transcribed from photos of
 * the guide; keys from the guide's answer page (p. 35), every one re-derived. Explanations are
 * written fresh for this site — the guide's own "Thinking it Through" text is not reproduced.
 *
 * Figures redrawn as SVG (img/): SQ-2 energy-level diagram, PQ-6 Bohr model, PQ-16 orbital-diagram
 * pairs. The periodic-table drawer reuses the CHEM 181 Mid-term 1 reference page.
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

  window.QUIZ = {
    id: "chem181-acs-ch02-electronic-structure",
    course: "CHEM 181 · ACS study guide",
    title: "ACS Ch. 2 — Electronic Structure (SQ 1–11, PQ 1–30)",
    scoring: "41 single-answer questions, 1 point each, all or nothing. SQ = the guide's worked study questions; PQ = its practice set.",
    toolsNote: R`Photon: $E = h\nu = \dfrac{hc}{\lambda}$, $h = 6.626\times10^{-34}\ \mathrm{J\,s}$, $c = 2.998\times10^{8}\ \mathrm{m\,s^{-1}}$. Hydrogen: $E_n = -\dfrac{R_H}{n^2}$, $\Delta E = R_H\left(\dfrac{1}{n_i^2} - \dfrac{1}{n_f^2}\right)$, $R_H = 2.18\times10^{-18}\ \mathrm{J}$. Quantum numbers: $n \ge 1$; $\ell = 0 \ldots n-1$; $m_\ell = -\ell \ldots +\ell$; $m_s = \pm\tfrac12$. The periodic table opens from the drawer under the questions that need it.`,
    refs: {
      pt: { label: "Periodic table (CHEM 181 exam reference page)", img: "img/ref_periodic_table.png", alt: "Periodic table with atomic numbers and atomic weights" },
    },
    questions: [
      // ===================================================== Study questions (SQ-1 .. SQ-11)
      Q(sq(1), {
        prompt: R`What is the wavelength of light (in nm) produced by the electronic transition between levels 4 and 2 of a hydrogen atom?`,
        options: [
          { text: "(A) 182 nm", correct: false, why: R`Corresponds to $E = R_H/2$: $n$ not squared, and a single level instead of a difference.` },
          { text: "(B) 364 nm", correct: false, why: R`Corresponds to $E = R_H/4$: the energy of the $n=2$ level alone (or $\tfrac12 - \tfrac14$ with $n$ unsquared), not the $4 \to 2$ gap.` },
          { text: "(C) 486 nm", correct: true, why: R`$\Delta E = R_H\left(\tfrac{1}{4} - \tfrac{1}{16}\right) = 2.18\times10^{-18}(0.1875) = 4.09\times10^{-19}\ \mathrm{J}$. $\lambda = \dfrac{hc}{\Delta E} = \dfrac{1.986\times10^{-25}}{4.09\times10^{-19}} = 4.86\times10^{-7}\ \mathrm{m} = 486\ \mathrm{nm}$ (the blue-green Balmer line).` },
          { text: "(D) 1450 nm", correct: false, why: R`Corresponds to $E = R_H/16$: the energy of the $n=4$ level alone.` },
        ],
      }),
      Q(sq(2, C), {
        prompt: R`In the energy diagram, transitions between energy levels are denoted by arrows. Which transition corresponds to the absorption of the shortest wavelength of light?`,
        figure: { img: "img/sq02_energy.svg", alt: "Energy-level diagram, energy increasing upward: levels E1 (bottom), E2 (middle), E3 (top). Arrows: E1 up to E3, E2 up to E3, E3 down to E2, E2 down to E1. The E2–E1 gap is larger than the E3–E2 gap." },
        options: [
          { text: R`(A) $E_2$ to $E_1$`, correct: false, why: R`Downward arrow: emission, not absorption.` },
          { text: R`(B) $E_2$ to $E_3$`, correct: false, why: R`Absorption, but across the smallest gap: lowest energy, longest wavelength of the choices.` },
          { text: R`(C) $E_3$ to $E_2$`, correct: false, why: R`Downward: emission.` },
          { text: R`(D) $E_1$ to $E_3$`, correct: true, why: R`Absorption is upward. $\lambda = hc/\Delta E$, so shortest $\lambda$ = largest upward gap: $E_1 \to E_3$.` },
        ],
      }),
      Q(sq(3), {
        prompt: R`Which set is <b>NOT</b> an allowed set of quantum numbers?
<table class="data"><tr><th></th><th>$n$</th><th>$\ell$</th><th>$m_\ell$</th><th>$m_s$</th></tr>
<tr><td>(A)</td><td>3</td><td>2</td><td>$-1$</td><td>$+\tfrac12$</td></tr>
<tr><td>(B)</td><td>4</td><td>0</td><td>$-1$</td><td>$+\tfrac12$</td></tr>
<tr><td>(C)</td><td>3</td><td>1</td><td>$-1$</td><td>$-\tfrac12$</td></tr>
<tr><td>(D)</td><td>4</td><td>0</td><td>0</td><td>$-\tfrac12$</td></tr></table>`,
        options: [
          { text: R`(A) $3,\ 2,\ -1,\ +\tfrac12$`, correct: false, why: R`$\ell = 2 \le n-1 = 2$; $m_\ell = -1$ lies in $-2\ldots+2$. Allowed (a 3d electron).` },
          { text: R`(B) $4,\ 0,\ -1,\ +\tfrac12$`, correct: true, why: R`$\ell = 0$ forces $m_\ell = 0$ (an s orbital has one orientation). $m_\ell = -1$ is impossible.` },
          { text: R`(C) $3,\ 1,\ -1,\ -\tfrac12$`, correct: false, why: R`$\ell = 1$ allows $m_\ell = -1, 0, +1$. Allowed (3p).` },
          { text: R`(D) $4,\ 0,\ 0,\ -\tfrac12$`, correct: false, why: R`A 4s electron. Allowed.` },
        ],
      }),
      Q(sq(4), {
        prompt: R`Which type of electron is described by the quantum numbers $n = 3$, $\ell = 2$, $m_\ell = 1$, and $m_s = +\tfrac12$?`,
        options: [
          { text: "(A) 2p", correct: false, why: R`2p is $n = 2$, $\ell = 1$.` },
          { text: "(B) 3p", correct: false, why: R`p is $\ell = 1$, not 2.` },
          { text: "(C) 3d", correct: true, why: R`$n = 3$; $\ell = 2$ is d ($\ell = 0,1,2,3 \to$ s, p, d, f). $m_\ell = 1$ is allowed for $\ell = 2$.` },
          { text: "(D) 3f", correct: false, why: R`f needs $\ell = 3$, which requires $n \ge 4$: there is no 3f.` },
        ],
      }),
      Q(sq(5), {
        refs: ["pt"],
        prompt: R`What is the electron configuration of the valence electrons for a ground-state Ge atom?`,
        options: [
          { text: R`(A) $4p^2$`, correct: false, why: R`Drops the $4s^2$ electrons, which are also in the outermost shell.` },
          { text: R`(B) $4s^2 3d^{10} 4p^2$`, correct: false, why: R`The filled $3d^{10}$ is core for a p-block element, not valence.` },
          { text: R`(C) $3d^{10} 4p^2$`, correct: false, why: R`Includes the core 3d and omits the valence 4s.` },
          { text: R`(D) $4s^2 4p^2$`, correct: true, why: R`Ge ($Z = 32$) $= [\mathrm{Ar}]\,4s^2 3d^{10} 4p^2$. Valence = highest-$n$ shell, $n = 4$: $4s^2 4p^2$, four electrons, group 14.` },
        ],
      }),
      Q(sq(6), {
        refs: ["pt"],
        prompt: R`What is the ground state electron configuration for the $\ce{Zr^2+}$ ion?`,
        options: [
          { text: R`(A) $[\mathrm{Kr}]\,5s^2$`, correct: false, why: R`Removed the 4d electrons. Cations lose the highest-$n$ electrons (5s) first.` },
          { text: R`(B) $[\mathrm{Kr}]\,4d^2$`, correct: true, why: R`Zr ($Z = 40$) $= [\mathrm{Kr}]\,5s^2 4d^2$. Ionization removes the two 5s electrons first: $\ce{Zr^2+} = [\mathrm{Kr}]\,4d^2$ (38 electrons).` },
          { text: R`(C) $[\mathrm{Kr}]\,5s^2 4d^2$`, correct: false, why: R`That is neutral Zr (40 electrons).` },
          { text: R`(D) $[\mathrm{Kr}]\,5s^2 4d^4$`, correct: false, why: R`42 electrons: added two instead of removing them ($\ce{Zr^2-}$).` },
        ],
      }),
      Q(sq(7), {
        refs: ["pt"],
        prompt: R`Which atom or ion is paramagnetic in the ground state?`,
        options: [
          { text: R`(A) $\ce{Fe^3+}$`, correct: true, why: R`Fe $= [\mathrm{Ar}]\,4s^2 3d^6$; lose 4s² then one 3d: $\ce{Fe^3+} = [\mathrm{Ar}]\,3d^5$. Hund's rule: five singly occupied d orbitals, 5 unpaired electrons.` },
          { text: R`(B) $\ce{Sc^3+}$`, correct: false, why: R`$[\mathrm{Ar}]$: all paired. Diamagnetic.` },
          { text: R`(C) $\ce{Zn^2+}$`, correct: false, why: R`$[\mathrm{Ar}]\,3d^{10}$: full d subshell, all paired.` },
          { text: "(D) Ca", correct: false, why: R`$[\mathrm{Ar}]\,4s^2$: all paired.` },
        ],
      }),
      Q(sq(8), {
        refs: ["pt"],
        prompt: R`In which atom does a 2p electron experience the greatest effective nuclear charge, $Z_\text{eff}$?`,
        options: [
          { text: "(A) B", correct: false, why: R`$Z = 5$: smallest nuclear charge of the four.` },
          { text: "(B) C", correct: false, why: R`$Z = 6$.` },
          { text: "(C) F", correct: true, why: R`All four are period 2 with the same $1s^2$ core shielding. $Z_\text{eff} \approx Z - S$ rises with $Z$ across the period; F ($Z = 9$) is the highest.` },
          { text: "(D) N", correct: false, why: R`$Z = 7$: less than F.` },
        ],
      }),
      Q(sq(9), {
        refs: ["pt"],
        prompt: R`Which atom has the largest atomic radius?`,
        options: [
          { text: "(A) K", correct: false, why: R`Group 1, but period 4: one shell fewer than Rb.` },
          { text: "(B) I", correct: false, why: R`Period 5 but far right: high $Z_\text{eff}$, small.` },
          { text: "(C) Rb", correct: true, why: R`Radius grows down a group (more shells) and shrinks across a period ($Z_\text{eff}$ rises). Rb is lowest-left of the four: period 5, group 1.` },
          { text: "(D) Sn", correct: false, why: R`Period 5, group 14: smaller than Rb (higher $Z_\text{eff}$), larger than I.` },
        ],
      }),
      Q(sq(10), {
        prompt: R`Which pair correctly shows the size difference between the species?`,
        options: [
          { text: R`(A) $\ce{Li+} > \ce{Be^2+}$`, correct: true, why: R`Isoelectronic ($1s^2$). Be²⁺ has 4 protons pulling on 2 electrons vs 3 for Li⁺, so it is smaller.` },
          { text: R`(B) $\ce{Li+} > \ce{Na+}$`, correct: false, why: R`Na⁺ ($[\mathrm{He}]\,2s^2 2p^6$) has an extra shell: $\ce{Na+} > \ce{Li+}$.` },
          { text: R`(C) $\ce{Li+} > \ce{Li}$`, correct: false, why: R`Li loses its whole 2s shell on ionizing: cation ≪ atom.` },
          { text: R`(D) $\ce{S} > \ce{S^2-}$`, correct: false, why: R`Adding electrons to the same nucleus increases repulsion and expands the cloud: $\ce{S^2-} > \ce{S}$.` },
        ],
      }),
      Q(sq(11), {
        refs: ["pt"],
        prompt: R`Arrange the elements Li, Ne, Na, and Ar in increasing order of first ionization energy.`,
        options: [
          { text: "(A) Na < Li < Ar < Ne", correct: true, why: R`IE rises across a period, falls down a group. Group 1 (low): Na below Li, so Na < Li. Noble gases (high): Ar below Ne, so Ar < Ne. Values: 496, 520, 1521, 2081 kJ/mol.` },
          { text: "(B) Li < Na < Ar < Ne", correct: false, why: R`Li/Na reversed: the larger Na holds its 3s electron more weakly.` },
          { text: "(C) Na < Li < Ne < Ar", correct: false, why: R`Ne/Ar reversed: Ne's valence electrons are closer to the nucleus.` },
          { text: "(D) Ar < Ne < Na < Li", correct: false, why: R`Ordered backwards in the period direction: noble gases have the highest IEs.` },
        ],
      }),

      // ===================================================== Practice questions (PQ-1 .. PQ-30)
      Q(pq(1), {
        prompt: R`What is the energy of a photon with a wavelength ($\lambda$) of 656 nm?`,
        options: [
          { text: R`(A) $3.03\times10^{-19}$ J`, correct: true, why: R`$E = \dfrac{hc}{\lambda} = \dfrac{(6.626\times10^{-34})(2.998\times10^{8})}{656\times10^{-9}\ \mathrm{m}} = 3.03\times10^{-19}\ \mathrm{J}$.` },
          { text: R`(B) $3.03\times10^{-28}$ J`, correct: false, why: R`$\lambda$ left in nm (656 instead of $656\times10^{-9}$ m): off by $10^9$.` },
          { text: R`(C) $4.35\times10^{-31}$ J`, correct: false, why: R`$h \times 656$: multiplied by $\lambda$ (in nm) instead of computing $hc/\lambda$.` },
          { text: R`(D) $4.35\times10^{-40}$ J`, correct: false, why: R`$h\lambda$ with $\lambda$ in m: wrong formula.` },
        ],
      }),
      Q(pq(2), {
        prompt: R`What is the wavelength of a photon with an energy of $6.51\times10^{-19}$ J?`,
        options: [
          { text: R`(A) $3.05\times10^{-9}$ nm`, correct: false, why: R`Right digits, wrong unit conversion: $3.05\times10^{-7}$ m is 305 nm.` },
          { text: "(B) 305 nm", correct: true, why: R`$\lambda = \dfrac{hc}{E} = \dfrac{1.986\times10^{-25}\ \mathrm{J\,m}}{6.51\times10^{-19}\ \mathrm{J}} = 3.05\times10^{-7}\ \mathrm{m} = 305\ \mathrm{nm}$ (UV).` },
          { text: R`(C) $1.00\times10^{15}$ nm`, correct: false, why: R`$10^{15}$ nm $= 10^{6}$ m: a radio wave, with energy far below $10^{-19}$ J.` },
          { text: R`(D) $4.52\times10^{26}$ nm`, correct: false, why: R`Physically absurd length; the inputs were combined in the wrong arrangement.` },
        ],
      }),
      Q(pq(3), {
        prompt: R`When excited, a sodium atom emits a photon of frequency $5.090\times10^{14}\ \mathrm{s^{-1}}$. What is the energy associated with this emission?`,
        options: [
          { text: R`(A) $3.90\times10^{-50}$ J`, correct: false, why: R`Far too small; $E = h\nu$ is a product, not a quotient.` },
          { text: R`(B) $3.90\times10^{-48}$ J`, correct: false, why: R`Same problem: $h$ divided by $\nu$ (order of magnitude ~$10^{-48}$).` },
          { text: R`(C) $3.37\times10^{-28}$ J`, correct: false, why: R`Right digits, exponent off by $10^9$: a stray nm↔m factor.` },
          { text: R`(D) $3.37\times10^{-19}$ J`, correct: true, why: R`$E = h\nu = (6.626\times10^{-34})(5.090\times10^{14}) = 3.37\times10^{-19}\ \mathrm{J}$. Check: $\lambda = c/\nu = 589$ nm, the sodium D line.` },
        ],
      }),
      Q(pq(4, C), {
        prompt: R`Which electronic transition in a hydrogen atom is associated with the largest <em>emission</em> of energy?`,
        options: [
          { text: R`(A) $n = 2$ to $n = 1$`, correct: true, why: R`Emission = downward. $\Delta E \propto \tfrac{1}{1^2} - \tfrac{1}{2^2} = 0.75$ vs $\tfrac{1}{4} - \tfrac{1}{9} = 0.139$ for $3 \to 2$. Levels crowd together at high $n$, so the drop to $n = 1$ is by far the biggest.` },
          { text: R`(B) $n = 2$ to $n = 3$`, correct: false, why: R`Upward: absorption.` },
          { text: R`(C) $n = 2$ to $n = 4$`, correct: false, why: R`Upward: absorption.` },
          { text: R`(D) $n = 3$ to $n = 2$`, correct: false, why: R`Emission, but $0.139\,R_H$ vs $0.75\,R_H$ for $2 \to 1$.` },
        ],
      }),
      Q(pq(5, C), {
        prompt: R`Which emission line in the hydrogen spectrum occurs at the highest frequency?`,
        options: [
          { text: R`(A) $n = 3$ to $n = 1$`, correct: true, why: R`$\nu \propto \Delta E \propto \tfrac{1}{n_f^2} - \tfrac{1}{n_i^2}$: $1 - \tfrac19 = 0.889$. Others: $0.188$ (4→2), $0.0196$ (7→5), $0.0056$ (10→8).` },
          { text: R`(B) $n = 4$ to $n = 2$`, correct: false, why: R`$\tfrac14 - \tfrac1{16} = 0.188$: lower energy than landing on $n = 1$.` },
          { text: R`(C) $n = 7$ to $n = 5$`, correct: false, why: R`$\tfrac1{25} - \tfrac1{49} = 0.0196$: closely spaced upper levels.` },
          { text: R`(D) $n = 10$ to $n = 8$`, correct: false, why: R`$\tfrac1{64} - \tfrac1{100} = 0.0056$: the smallest. A big jump in $n$ high up is a small energy gap.` },
        ],
      }),
      Q(pq(6, C), {
        prompt: R`The picture is an early model for the atom. This model differs from the current model because in the current model`,
        figure: { img: "img/pq06_bohr.svg", alt: "Bohr model: a small nucleus at the center surrounded by three concentric circular orbits labeled n = 1, n = 2, n = 3." },
        options: [
          { text: "(A) electrons do not move in orbits.", correct: true, why: R`Quantum mechanics replaces fixed paths with orbitals: probability distributions $|\psi|^2$. An electron has no definite trajectory.` },
          { text: "(B) energy levels are not quantized.", correct: false, why: R`Both models quantize energy; that is the part Bohr got right.` },
          { text: "(C) electron orbits are ellipses, not circles.", correct: false, why: R`That is Sommerfeld's refinement of Bohr, still an orbit model, not the current one.` },
          { text: "(D) electrons exhibit only particle-like behavior.", correct: false, why: R`The current model treats electrons as waves too (de Broglie, Schrödinger). Particle-only describes Bohr's picture, not today's.` },
        ],
      }),
      Q(pq(7), {
        prompt: R`Which set of quantum numbers is correct and consistent with $n = 4$?`,
        options: [
          { text: R`(A) $\ell = 3$, $m_\ell = -3$, $m_s = +\tfrac12$`, correct: true, why: R`$\ell = 3 \le n - 1$; $m_\ell = -3$ is in $-3\ldots+3$; $m_s = +\tfrac12$. A 4f electron.` },
          { text: R`(B) $\ell = 4$, $m_\ell = +2$, $m_s = -\tfrac12$`, correct: false, why: R`$\ell$ maxes at $n - 1 = 3$.` },
          { text: R`(C) $\ell = 2$, $m_\ell = +3$, $m_s = +\tfrac12$`, correct: false, why: R`$|m_\ell| \le \ell = 2$.` },
          { text: R`(D) $\ell = 3$, $m_\ell = -3$, $m_s = +1$`, correct: false, why: R`$m_s$ is only $\pm\tfrac12$.` },
        ],
      }),
      Q(pq(8), {
        prompt: R`Which ground state electron configuration is possible for an atom in the second period?`,
        options: [
          { text: R`(A) $1s^2 2s^1 2p^1$`, correct: false, why: R`Possible configuration, but excited: 2s must fill before 2p. Ground-state Be is $1s^2 2s^2$.` },
          { text: R`(B) $1s^2 2s^2 2d^1$`, correct: false, why: R`No 2d subshell: $n = 2$ allows only $\ell = 0, 1$.` },
          { text: R`(C) $1s^2 2s^1$`, correct: true, why: R`Lithium's ground state.` },
          { text: R`(D) $1s^2 2p^4$`, correct: false, why: R`Skips 2s: excited state.` },
        ],
      }),
      Q(pq(9), {
        refs: ["pt"],
        prompt: R`What is the valence electron configuration for the element in Period 5, Group 3A?`,
        options: [
          { text: R`(A) $5s^2 5p^1$`, correct: true, why: R`Period 5 → $n = 5$; group 3A (13) → three valence electrons, $ns^2 np^1$. Indium.` },
          { text: R`(B) $3s^2 3p^5$`, correct: false, why: R`Period 3, group 7A (Cl).` },
          { text: R`(C) $3s^2 3p^3$`, correct: false, why: R`Period 3, group 5A (P).` },
          { text: R`(D) $5s^2 5p^3$`, correct: false, why: R`Group 5A (Sb).` },
        ],
      }),
      Q(pq(10), {
        refs: ["pt"],
        prompt: R`Which species has this ground-state electron arrangement? $1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10}$`,
        options: [
          { text: "(A) Ni", correct: false, why: R`Also 28 electrons, but neutral Ni is $[\mathrm{Ar}]\,4s^2 3d^8$.` },
          { text: R`(B) $\ce{Ni^2+}$`, correct: false, why: R`26 electrons: $[\mathrm{Ar}]\,3d^8$.` },
          { text: "(C) Zn", correct: false, why: R`30 electrons: $[\mathrm{Ar}]\,4s^2 3d^{10}$.` },
          { text: R`(D) $\ce{Zn^2+}$`, correct: true, why: R`28 electrons, no 4s: a cation that lost its 4s pair. $\ce{Zn^2+} = 30 - 2 = 28$, $[\mathrm{Ar}]\,3d^{10}$.` },
        ],
      }),
      Q(pq(11), {
        prompt: R`Which electron configuration is <b>impossible</b>?`,
        options: [
          { text: R`(A) $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 4d^5$`, correct: false, why: R`Excited (3d skipped), but every subshell exists: $n = 4$ allows $\ell = 2$.` },
          { text: R`(B) $1s^2 2s^2 2p^6 2d^2$`, correct: true, why: R`2d does not exist: d needs $\ell = 2$, and $\ell \le n - 1 = 1$.` },
          { text: R`(C) $1s^2 2s^2 2p^6 3s^2 3p^6$`, correct: false, why: R`Argon's ground state.` },
          { text: R`(D) $1s^2 2s^2 2p^5 3s^1$`, correct: false, why: R`An excited neon atom (one 2p electron promoted). Allowed.` },
        ],
      }),
      Q(pq(12), {
        refs: ["pt"],
        prompt: R`What is the ground-state electron configuration of the manganese atom, Mn?`,
        options: [
          { text: R`(A) $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 4d^5$`, correct: false, why: R`After 4s comes 3d, not 4d.` },
          { text: R`(B) $1s^2 2s^2 2p^6 3s^2 3p^6 3d^7$`, correct: false, why: R`25 electrons, but 4s fills before 3d in the neutral atom.` },
          { text: R`(C) $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 4p^5$`, correct: false, why: R`Skips the 3d block: that pattern would be a halogen.` },
          { text: R`(D) $1s^2 2s^2 2p^6 3s^2 3p^6 3d^5 4s^2$`, correct: true, why: R`Mn ($Z = 25$): $[\mathrm{Ar}]\,4s^2 3d^5$, 7th element of period 4. Order written doesn't matter.` },
        ],
      }),
      Q(pq(13), {
        prompt: R`What is the maximum number of electrons that can occupy an orbital labeled $d_{xy}$?`,
        options: [
          { text: "(A) 1", correct: false, why: R`One orbital holds a pair.` },
          { text: "(B) 2", correct: true, why: R`Any single orbital holds at most 2 electrons, opposite spins (Pauli).` },
          { text: "(C) 3", correct: false, why: R`Only two $m_s$ values exist.` },
          { text: "(D) 4", correct: false, why: R`That would need four distinct $m_s$ values.` },
        ],
      }),
      Q(pq(14), {
        prompt: R`An atom of Fe has two 4s electrons and six 3d electrons. How many unpaired electrons would there be in a $\ce{Fe^2+}$ ion?`,
        options: [
          { text: "(A) one", correct: false, why: R`Ignores Hund's rule.` },
          { text: "(B) two", correct: false, why: R`Would be $3d^8$ (Ni²⁺-like).` },
          { text: "(C) three", correct: false, why: R`Would be $3d^3$ or $3d^7$.` },
          { text: "(D) four", correct: true, why: R`Remove the two 4s electrons: $\ce{Fe^2+} = [\mathrm{Ar}]\,3d^6$. Five d orbitals get one each, the sixth electron pairs: 4 unpaired.` },
        ],
      }),
      Q(pq(15), {
        refs: ["pt"],
        prompt: R`Which of these species (is/are) paramagnetic? &nbsp; $\ce{Ti^4+}$ &nbsp; $\ce{Fe^2+}$ &nbsp; Zn`,
        options: [
          { text: R`(A) $\ce{Fe^2+}$ only`, correct: true, why: R`$\ce{Ti^4+} = [\mathrm{Ar}]$, all paired. $\ce{Fe^2+} = [\mathrm{Ar}]\,3d^6$, 4 unpaired. Zn $= [\mathrm{Ar}]\,4s^2 3d^{10}$, all paired.` },
          { text: "(B) Zn only", correct: false, why: R`Zn's subshells are all full.` },
          { text: R`(C) $\ce{Ti^4+}$ and $\ce{Fe^2+}$ only`, correct: false, why: R`$\ce{Ti^4+}$ has lost all four valence electrons: argon core, diamagnetic.` },
          { text: R`(D) $\ce{Fe^2+}$ and Zn only`, correct: false, why: R`Zn is diamagnetic.` },
        ],
      }),
      Q(pq(16, C), {
        prompt: R`Which of these orbital diagram pairs are equivalent for the ground state $p$ valence electrons of carbon?`,
        options: [
          { img: "img/pq16_a.svg", alt: "(A) Top: two electrons paired in the first p orbital. Bottom: two parallel up arrows in the first p orbital.", correct: false, why: R`(A) Top pairs both electrons in one orbital (violates Hund). Bottom puts two same-spin electrons in one orbital (violates Pauli).` },
          { img: "img/pq16_b.svg", alt: "(B) Top: one up arrow and one down arrow in separate p orbitals. Bottom: two parallel up arrows in the first p orbital.", correct: false, why: R`(B) Top: separate orbitals but opposite spins, not the ground state. Bottom violates Pauli.` },
          { img: "img/pq16_c.svg", alt: "(C) Top: two down arrows in separate p orbitals. Bottom: two up arrows in separate p orbitals.", correct: true, why: R`(C) Both diagrams have one electron in each of two orbitals with parallel spins (Hund). All-down vs all-up is the same state flipped: equivalent.` },
          { img: "img/pq16_d.svg", alt: "(D) Top: two up arrows in separate p orbitals. Bottom: two electrons paired in the first p orbital.", correct: false, why: R`(D) Top is correct; bottom is paired (violates Hund), so the pair isn't equivalent.` },
        ],
      }),
      Q(pq(17), {
        prompt: R`The size of metal atoms`,
        options: [
          { text: "(A) generally increases progressively from top to bottom in a group in the periodic table.", correct: true, why: R`Each row down adds a shell; the extra shielding offsets the higher $Z$.` },
          { text: "(B) generally increases progressively from left to right in a period.", correct: false, why: R`$Z_\text{eff}$ rises across a period: size decreases.` },
          { text: "(C) are smaller than those of the corresponding ions.", correct: false, why: R`Metals form cations, which are smaller than their atoms.` },
          { text: "(D) do not change upon losing electrons.", correct: false, why: R`Losing electrons (often a whole shell) shrinks them sharply.` },
        ],
      }),
      Q(pq(18), {
        refs: ["pt"],
        prompt: R`Which of these elements has the <em>smallest</em> atomic radius?`,
        options: [
          { text: "(A) fluorine", correct: true, why: R`All are group 17; radius grows down the group. F (period 2) is smallest.` },
          { text: "(B) chlorine", correct: false, why: R`One shell more than F.` },
          { text: "(C) bromine", correct: false, why: R`Period 4.` },
          { text: "(D) iodine", correct: false, why: R`Period 5: the largest.` },
        ],
      }),
      Q(pq(19), {
        prompt: R`The radii of the ions in this series decreases because
<table class="data"><tr><th>Ion</th><th>Ionic Radii</th></tr>
<tr><td>$\ce{Na+}$</td><td>0.095 nm</td></tr><tr><td>$\ce{Mg^2+}$</td><td>0.065 nm</td></tr><tr><td>$\ce{Al^3+}$</td><td>0.050 nm</td></tr></table>`,
        options: [
          { text: "(A) the elements are in the same period.", correct: false, why: R`True, but it is a location, not a cause.` },
          { text: "(B) the effective nuclear charge is increasing.", correct: true, why: R`All three are isoelectronic (10 electrons, $[\mathrm{Ne}]$). Protons go 11 → 12 → 13, so the same cloud is pulled harder and contracts.` },
          { text: "(C) the atomic radius of Na decreases from Na to Al.", correct: false, why: R`Atomic radii also shrink across the period, but the ions have a different (Ne) configuration; the cause is the nuclear charge on a fixed electron count.` },
          { text: "(D) the first ionization energies increase from Na to Al.", correct: false, why: R`IE doesn't even increase monotonically here (Al < Mg), and it is a parallel effect of $Z_\text{eff}$, not the cause.` },
        ],
      }),
      Q(pq(20, C), {
        refs: ["pt"],
        prompt: R`Which of these atoms will be the <em>smallest</em>?`,
        options: [
          { text: R`(A) Si ($Z = 14$)`, correct: false, why: R`Period 3, but left of P: lower $Z_\text{eff}$, larger.` },
          { text: R`(B) P ($Z = 15$)`, correct: true, why: R`Two in period 3, two in period 4. The smaller-period pair wins, and P is right of Si (higher $Z_\text{eff}$).` },
          { text: R`(C) Ge ($Z = 32$)`, correct: false, why: R`Period 4: an extra shell.` },
          { text: R`(D) As ($Z = 33$)`, correct: false, why: R`Period 4: larger than P, its group-15 neighbor above.` },
        ],
      }),
      Q(pq(21), {
        prompt: R`The species $\ce{F-}$, $\ce{Mg^2+}$, and $\ce{Na+}$ all have the same number of electrons. Which is the predicted order when they are arranged in order of decreasing size (largest first)?`,
        options: [
          { text: R`(A) $\ce{F-} > \ce{Mg^2+} > \ce{Na+}$`, correct: false, why: R`$\ce{Mg^2+}$ (12 p) is smaller than $\ce{Na+}$ (11 p).` },
          { text: R`(B) $\ce{Na+} > \ce{Mg^2+} > \ce{F-}$`, correct: false, why: R`$\ce{F-}$ has the fewest protons: it is the largest, not smallest.` },
          { text: R`(C) $\ce{Mg^2+} > \ce{F-} > \ce{Na+}$`, correct: false, why: R`Most protons → smallest; $\ce{Mg^2+}$ can't be first.` },
          { text: R`(D) $\ce{F-} > \ce{Na+} > \ce{Mg^2+}$`, correct: true, why: R`Isoelectronic (10 e⁻): more protons, smaller ion. 9 < 11 < 12 protons, so F⁻ (133 pm) > Na⁺ (102) > Mg²⁺ (72).` },
        ],
      }),
      Q(pq(22), {
        prompt: R`Which ion is the <em>smallest</em>?`,
        options: [
          { text: R`(A) $\ce{Al^3+}$`, correct: true, why: R`All four are isoelectronic with Ne (10 e⁻). Al³⁺ has the most protons (13): smallest.` },
          { text: R`(B) $\ce{Na+}$`, correct: false, why: R`11 protons: larger than Al³⁺.` },
          { text: R`(C) $\ce{F-}$`, correct: false, why: R`9 protons: an anion, large.` },
          { text: R`(D) $\ce{O^2-}$`, correct: false, why: R`8 protons: the largest of the set.` },
        ],
      }),
      Q(pq(23, C), {
        prompt: R`What happens when a bromine atom becomes a bromide ion?`,
        options: [
          { text: "(A) A positive ion is formed.", correct: false, why: R`Bromide is $\ce{Br-}$: an anion.` },
          { text: "(B) The bromine nucleus acquires a negative charge.", correct: false, why: R`The electron joins the cloud; the nucleus is unchanged.` },
          { text: "(C) The atomic number of bromine is decreased by one.", correct: false, why: R`$Z$ = protons; gaining an electron doesn't change it.` },
          { text: "(D) The bromide ion is then larger than the bromine atom.", correct: true, why: R`$\ce{Br + e- -> Br-}$: same 35 protons, one more electron, more repulsion, bigger cloud.` },
        ],
      }),
      Q(pq(24), {
        refs: ["pt"],
        prompt: R`Which ion has the largest radius?`,
        options: [
          { text: R`(A) $\ce{Cl-}$`, correct: true, why: R`Cl⁻ and K⁺ both have 18 e⁻; Cl⁻ has fewer protons (17 vs 19), so it's larger. F⁻ is one shell smaller. ≈181 pm vs K⁺ 138, F⁻ 133, Cu²⁺ 73.` },
          { text: R`(B) $\ce{F-}$`, correct: false, why: R`Same charge as Cl⁻ but one shell fewer.` },
          { text: R`(C) $\ce{K+}$`, correct: false, why: R`Isoelectronic with Cl⁻ but two more protons: smaller.` },
          { text: R`(D) $\ce{Cu^2+}$`, correct: false, why: R`A 2+ transition-metal cation ($[\mathrm{Ar}]\,3d^9$): small.` },
        ],
      }),
      Q(pq(25), {
        refs: ["pt"],
        prompt: R`Which element has the highest electronegativity?`,
        options: [
          { text: "(A) cesium", correct: false, why: R`Bottom of group 1: among the lowest (0.79).` },
          { text: "(B) iodine", correct: false, why: R`Halogen but period 5: 2.66.` },
          { text: "(C) oxygen", correct: true, why: R`Electronegativity rises up and to the right. O (period 2, group 16) is the farthest up-right: 3.44.` },
          { text: "(D) lithium", correct: false, why: R`Group 1: 0.98.` },
        ],
      }),
      Q(pq(26), {
        refs: ["pt"],
        prompt: R`Which element is more electronegative than arsenic and less electronegative than sulfur?`,
        options: [
          { text: "(A) chlorine", correct: false, why: R`3.16: more electronegative than S.` },
          { text: "(B) phosphorous", correct: true, why: R`P sits above As (higher EN) and left of S (lower EN), so it falls between by trend. Pauling: As 2.18 < P 2.19 < S 2.58 (the P/As gap is tiny, but the trend decides it).` },
          { text: "(C) tin", correct: false, why: R`1.96: below As (left of it and lower).` },
          { text: "(D) oxygen", correct: false, why: R`3.44: above S.` },
        ],
      }),
      Q(pq(27), {
        prompt: R`Which equation corresponds to the electron affinity of chlorine?`,
        options: [
          { text: R`(A) $\ce{Cl-(g) -> Cl(g) + e-}$`, correct: false, why: R`The reverse: removing the electron from the anion.` },
          { text: R`(B) $\ce{Cl2(g) + e- -> Cl2^-(g)}$`, correct: false, why: R`Electron affinity is defined per gaseous atom, not the diatomic molecule.` },
          { text: R`(C) $\ce{Cl(g) -> Cl+(g) + e-}$`, correct: false, why: R`First ionization energy.` },
          { text: R`(D) $\ce{Cl(g) + e- -> Cl-(g)}$`, correct: true, why: R`Electron affinity: the energy change when a gaseous atom gains one electron to form a gaseous 1− ion.` },
        ],
      }),
      Q(pq(28), {
        refs: ["pt"],
        prompt: R`Which pair of elements is listed in order of decreasing first ionization energy?`,
        options: [
          { text: "(A) Na, Mg", correct: false, why: R`496 → 738 kJ/mol: increasing.` },
          { text: "(B) Mg, Al", correct: true, why: R`738 → 578 kJ/mol. One of the two exceptions across a period: Al's 3p electron sits higher in energy than Mg's 3s and is shielded by it, so it's easier to remove.` },
          { text: "(C) Al, Si", correct: false, why: R`578 → 787: increasing (normal trend).` },
          { text: "(D) Si, P", correct: false, why: R`787 → 1012: increasing. (The other exception is P → S.)` },
        ],
      }),
      Q(pq(29), {
        prompt: R`When the species $\ce{F-}$, $\ce{Na+}$, and Ne are arranged in order of increasing energy for the removal of an electron, what is the correct order?`,
        options: [
          { text: R`(A) $\ce{F-} < \ce{Na+} < \ce{Ne}$`, correct: false, why: R`Na⁺ is the hardest, not the middle.` },
          { text: R`(B) $\ce{Na+} < \ce{Ne} < \ce{F-}$`, correct: false, why: R`Reversed.` },
          { text: R`(C) $\ce{F-} < \ce{Ne} < \ce{Na+}$`, correct: true, why: R`Isoelectronic (10 e⁻), so removal energy tracks protons: 9 < 10 < 11. F⁻ ≈ 328 kJ/mol (the electron affinity of F), Ne 2081, Na⁺ 4562 (Na's second IE).` },
          { text: R`(D) $\ce{Ne} < \ce{F-} < \ce{Na+}$`, correct: false, why: R`The anion's extra electron is the easiest of all to remove.` },
        ],
      }),
      Q(pq(30, C), {
        prompt: R`The first three ionization energies of an element X are 590, 1145, and 4912 $\mathrm{kJ\,mol^{-1}}$. What is the most likely formula for the stable ion of X?`,
        options: [
          { text: R`(A) $\ce{X+}$`, correct: false, why: R`IE₂ is only ~2× IE₁: the second electron is also a valence electron.` },
          { text: R`(B) $\ce{X^2+}$`, correct: true, why: R`The big jump is IE₂ → IE₃ (1145 → 4912, ×4.3): the third electron would come from the core. Two valence electrons → $\ce{X^2+}$. (These are calcium's values.)` },
          { text: R`(C) $\ce{X^3+}$`, correct: false, why: R`Would need IE₃ to be modest; 4912 means breaking into the noble-gas core.` },
          { text: R`(D) $\ce{X-}$`, correct: false, why: R`Low, smoothly rising first two IEs are metal behavior: X loses electrons.` },
        ],
      }),
    ],
  };
})();

/* Quiz 9 — Significant figures drill (Ch. 1, slides 60–71).
 * Written for this site, not taken from the deck: counting, rounding, ×/÷ and +/− rules, mixed operations,
 * exact numbers. Course conventions (from the Ch. 1 deck): trailing zeros without a decimal point are NOT
 * significant ("710 kg" = 2); a written decimal point makes them significant ("710. kg" = 3); round up when
 * the first dropped digit is 5 or more. No question here lands on an exact tie.
 *
 * Question types used
 *   numeric : typed integer (sig-fig counts), exact
 *   sigfig  : typed number graded on BOTH the value and how it is written. `answer` = the correctly rounded value,
 *             `sf` = the required number of significant figures, `key` = one accepted spelling (checked by the
 *             self-test in the commit that added this quiz). "1500" (2 sf) is not accepted where 3 sf are needed:
 *             write 1.50e3, 1.50x10^3 or "1500." for 4.
 *   single  : radio buttons, one correct option
 */
(function () {
  const R = String.raw;
  const cnt = (n, src, prompt, answer, why) => ({ n, points: 1, type: "numeric", src: "Counting · " + src, prompt, answer, unit: "sig figs", why });
  const sf = (n, src, prompt, answer, sfN, key, answerText, why) =>
    ({ n, points: 1, type: "sigfig", src, prompt, answer, sf: sfN, key, answerText, why });

  window.QUIZ = {
    id: "chem181-quiz09-sig-figs",
    course: "CHEM 181 · Ch. 1 drill",
    title: "Quiz 9 — Significant Figures",
    scoring: "45 questions, 1 point each, all or nothing. Typed sig-fig answers are graded on the value AND on how many significant figures you wrote: 2.5 is wrong where 2.50 is asked for.",
    toolsNote: R`Rules: (1) nonzero digits count; (2) zeros between nonzero digits count; (3) leading zeros never count; (4) trailing zeros count only if a decimal point is written ($710 \to 2$, $710. \to 3$, $7.10\times10^2 \to 3$). $\times$ and $\div$: keep the fewest <em>significant figures</em>. $+$ and $-$: keep the fewest <em>decimal places</em>. Exact numbers (counts, defined conversions such as $1\ \text{in} = 2.54\ \text{cm}$) never limit. In multistep work, carry an extra digit and round once at the end.`,
    introNote: R`Typing answers: <code>0.0046</code>, <code>4.57e4</code>, <code>4.57x10^4</code> and <code>4.57*10^(4)</code> all work. The side panel tells you separately whether the value and the sig-fig count were right.`,
    questions: [
      // ===================================================== Counting
      cnt(1, "leading zeros", R`How many significant figures are in $0.00450$ g?`, 3,
        R`Leading zeros (0.00) only place the decimal point. The trailing zero after the decimal point counts: 4, 5, 0.`),
      cnt(2, "captive + trailing", R`How many significant figures are in $20.040$ m?`, 5,
        R`2, the captive 0, 0, 4, and the trailing 0 after the decimal point: all five count.`),
      cnt(3, "ambiguous zeros", R`How many significant figures are in $1500$ m (no decimal point)?`, 2,
        R`Trailing zeros with no decimal point are not significant by the course convention: 2 (the 1 and 5). Write $1.50\times10^3$ or $1.500\times10^3$ to show more.`),
      cnt(4, "decimal point", R`How many significant figures are in $1500.$ m (decimal point written)?`, 4,
        R`The written decimal point makes both trailing zeros significant: 4.`),
      cnt(5, "scientific notation", R`How many significant figures are in $1.500\times10^3$ m?`, 4,
        R`In scientific notation only the mantissa counts: 1.500 has 4.`),
      cnt(6, "captive zero", R`How many significant figures are in $0.0802$ L?`, 3,
        R`The two leading zeros don't count; the zero between 8 and 2 does: 8, 0, 2.`),
      cnt(7, "trailing after decimal", R`How many significant figures are in $100.0$ °C?`, 4,
        R`Decimal point written: every zero after the 1 counts, including the one after the point: 4.`),
      cnt(8, "captive zeros", R`How many significant figures are in $3{,}000{,}001$?`, 7,
        R`All five zeros are captive (between nonzero digits): 7.`),
      cnt(9, "Avogadro", R`How many significant figures are in $6.02214\times10^{23}$?`, 6,
        R`Mantissa 6.02214: 6 digits, the 0 is captive.`),
      cnt(10, "leading + trailing", R`How many significant figures are in $0.000600$ s?`, 3,
        R`Four leading zeros don't count. 6 and the two trailing zeros after the decimal point do: 3.`),
      {
        n: 11, points: 1, type: "single", src: "Counting · exact numbers",
        prompt: R`A lab section has exactly 24 students. How many significant figures does the number 24 have in a calculation?`,
        options: [
          { text: "1", correct: false, why: R`Counts aren't measurements.` },
          { text: "2", correct: false, why: R`That would be true if 24 were measured. It was counted.` },
          { text: "Unlimited: it is exact", correct: true, why: R`Counted quantities (and defined conversions) are exact, so they never limit the sig figs of a result.` },
          { text: "It depends on the other numbers in the calculation", correct: false, why: R`The other numbers set the result's precision; the exact 24 never does.` },
        ],
      },
      {
        n: 12, points: 1, type: "single", src: "Counting · pick one",
        prompt: R`Which number has exactly three significant figures?`,
        options: [
          { text: "0.030", correct: false, why: R`Leading 0.0 don't count; 3 and the trailing 0 do: 2.` },
          { text: "300", correct: false, why: R`No decimal point: trailing zeros don't count: 1.` },
          { text: "3.010", correct: false, why: R`3, captive 0, 1, trailing 0: 4.` },
          { text: "0.0301", correct: true, why: R`Leading zeros don't count; 3, captive 0, 1: 3.` },
        ],
      },
      {
        n: 13, points: 1, type: "single", src: "Counting · which zeros",
        prompt: R`In $0.05040$, which zeros are significant?`,
        options: [
          { text: "All four zeros", correct: false, why: R`The first two are leading zeros.` },
          { text: "Only the final zero", correct: false, why: R`The zero between 5 and 4 is captive, so it counts too.` },
          { text: "The zero between 5 and 4, and the final zero", correct: true, why: R`Leading zeros (0.0) never count; captive and post-decimal trailing zeros do. 4 sig figs: 5, 0, 4, 0.` },
          { text: "None of them", correct: false, why: R`Captive zeros always count.` },
        ],
      },
      // ===================================================== Rounding
      sf(14, "Rounding", R`Round $3.14159$ to 3 significant figures.`, 3.14, 3, "3.14", "3.14",
        R`Keep 3.14; the first dropped digit is 1 (< 5), so leave it.`),
      sf(15, "Rounding", R`Round $0.0045651$ to 2 significant figures.`, 0.0046, 2, "0.0046", "0.0046",
        R`Significant digits start at 4: 4, 5 | 651. The first dropped digit is 6 ≥ 5, so 45 → 46: 0.0046.`),
      sf(16, "Rounding", R`Round $2.4351$ to 3 significant figures.`, 2.44, 3, "2.44", "2.44",
        R`2.43 | 51: the dropped part starts with 5 (followed by 1), so round up: 2.44.`),
      sf(17, "Rounding · zeros as placeholders", R`Round $1499$ to 2 significant figures.`, 1500, 2, "1500", R`$1500$ or $1.5\times10^3$`,
        R`14 | 99 → 15, then zeros hold the place: 1500 (2 sig figs by the no-decimal-point rule) $= 1.5\times10^3$.`),
      sf(18, "Rounding · needs sci. notation", R`Round $1499$ to 3 significant figures.`, 1500, 3, "1.50e3", R`$1.50\times10^3$`,
        R`149 | 9 → 150. Written as "1500" it shows only 2 sig figs, so use scientific notation: $1.50\times10^3$. (Typing 1500 is graded wrong on purpose.)`),
      sf(19, "Rounding · carry", R`Round $0.09996$ to 3 significant figures.`, 0.1, 3, "0.100", "0.100",
        R`999 | 6 → rounds up through every 9: 0.100. The trailing zeros after the decimal point show the 3 sig figs.`),
      sf(20, "Rounding · carry", R`Round $9.9951$ to 3 significant figures.`, 10, 3, "10.0", "10.0",
        R`9.99 | 51 → 10.00 → 3 sig figs: 10.0.`),
      sf(21, "Rounding · no double rounding", R`Round $8.0449$ to 2 significant figures.`, 8.0, 2, "8.0", "8.0",
        R`Look only at the first dropped digit: 8.0 | 449 → 4 < 5 → 8.0. Rounding in stages (8.045 → 8.05 → 8.1) is wrong.`),
      sf(22, "Rounding", R`Round $45{,}678$ to 3 significant figures.`, 45700, 3, "4.57e4", R`$4.57\times10^4$ (or 45,700)`,
        R`456 | 78 → 457, zeros hold the place: 45,700 $= 4.57\times10^4$.`),
      sf(23, "Rounding · sci. notation", R`Round $6.0251\times10^{-3}$ to 3 significant figures.`, 6.03e-3, 3, "6.03e-3", R`$6.03\times10^{-3}$`,
        R`6.02 | 51 → 6.03; the exponent is unchanged.`),
      sf(24, "Rounding", R`The speed of light is $299{,}792{,}458$ m/s. Round it to 4 significant figures.`, 2.998e8, 4, "2.998e8", R`$2.998\times10^8$ m/s`,
        R`2997 | 92458 → 2998: $2.998\times10^8$ m/s.`),
      // ===================================================== × and ÷
      sf(25, "× ÷", R`$4.56 \times 1.4 = \ ?$`, 6.4, 2, "6.4", "6.4",
        R`Calculator: 6.384. Fewest sig figs: 1.4 has 2 → 6.4.`),
      sf(26, "× ÷", R`$12.00 \div 3.0 = \ ?$`, 4.0, 2, "4.0", "4.0",
        R`Calculator: 4. Fewest sig figs: 3.0 has 2, so write 4.0 (not 4).`),
      sf(27, "× ÷", R`$0.0250 \times 3.141 = \ ?$`, 0.0785, 3, "0.0785", "0.0785",
        R`Calculator: 0.078525. 0.0250 has 3 sig figs → 0.0785.`),
      sf(28, "× ÷", R`How many molecules are in $0.0300$ mol? ($N_A = 6.022\times10^{23}\ \mathrm{mol^{-1}}$)`, 1.81e22, 3, "1.81e22", R`$1.81\times10^{22}$`,
        R`$0.0300 \times 6.022\times10^{23} = 1.8066\times10^{22}$. 0.0300 has 3 → $1.81\times10^{22}$.`),
      sf(29, "× ÷", R`Density of a sample: $25.0\ \text{g} \div 9.2\ \text{mL} = \ ?$ g/mL`, 2.7, 2, "2.7", "2.7 g/mL",
        R`Calculator: 2.717. 9.2 has 2 sig figs → 2.7 g/mL.`),
      sf(30, "× ÷", R`$1.2 \times 3.45 \times 6.789 = \ ?$`, 28, 2, "28", "28",
        R`Calculator: 28.106. The weakest link, 1.2, has 2 sig figs → 28.`),
      sf(31, "× ÷ · trailing zero", R`$7.0 \times 2.00 \div 0.700 = \ ?$`, 20, 2, "2.0e1", R`$2.0\times10^1$ (or "20.")`,
        R`Calculator: 20. 7.0 limits it to 2 sig figs, but "20" alone shows only 1. Write $2.0\times10^1$, or "20." with the decimal point.`),
      // ===================================================== + and −
      sf(32, "+ −", R`$12.11 + 18.0 + 1.013 = \ ?$`, 31.1, 3, "31.1", "31.1",
        R`Calculator: 31.123. Fewest decimal places: 18.0 (tenths) → 31.1.`),
      sf(33, "+ −", R`$101.0 - 0.512 = \ ?$`, 100.5, 4, "100.5", "100.5",
        R`Calculator: 100.488. 101.0 is known to tenths → 100.5 (4 sig figs, more than 0.512 has: addition counts places, not sig figs).`),
      sf(34, "+ −", R`$0.0123 + 0.00047 = \ ?$`, 0.0128, 3, "0.0128", "0.0128",
        R`Calculator: 0.01277. 0.0123 stops at the 4th decimal place → 0.0128.`),
      sf(35, "+ − · sci. notation", R`$5.00\times10^3 + 2.1\times10^2 = \ ?$`, 5210, 3, "5.21e3", R`$5.21\times10^3$`,
        R`Write both as plain numbers: 5000 (known to the tens place: 5.00 × 10³) + 210 (tens place) = 5210, known to the tens → $5.21\times10^3$.`),
      sf(36, "+ − · lost precision", R`$1.0023 - 1.0012 = \ ?$`, 0.0011, 2, "0.0011", "0.0011",
        R`Both have 4 decimal places, so the answer does too: 0.0011. That is only 2 sig figs: subtracting close numbers loses significant figures.`),
      sf(37, "+ −", R`$0.75 + 12.3 + 102 = \ ?$`, 115, 3, "115", "115",
        R`Calculator: 115.05. 102 is known only to the ones place → 115.`),
      // ===================================================== Mixed
      sf(38, "Mixed", R`$(12.0 - 11.2) \times 3.456 = \ ?$`, 3, 1, "3", "3",
        R`Parentheses first: 12.0 − 11.2 = 0.8 (tenths → 1 sig fig). Then 0.8 × 3.456 = 2.7648 → 1 sig fig → 3.`),
      sf(39, "Mixed", R`$(4.06 + 0.5) \div 2.1415 = \ ?$`, 2.1, 2, "2.1", "2.1",
        R`Parentheses first: 4.06 + 0.5 = 4.56, known to tenths → 2 sig figs (4.6; carry 4.56). Then 4.56 ÷ 2.1415 = 2.129 → 2 sig figs → 2.1.`),
      sf(40, "Mixed · density", R`A metal piece has mass $15.36$ g and displaces $8.2$ mL of water. Density = ? g/mL`, 1.9, 2, "1.9", "1.9 g/mL",
        R`15.36 / 8.2 = 1.873 → 8.2 has 2 sig figs → 1.9 g/mL.`),
      sf(41, "Mixed · exact conversion", R`Convert $12.50$ in to cm ($1\ \text{in} = 2.54\ \text{cm}$ exactly).`, 31.75, 4, "31.75", "31.75 cm",
        R`$12.50 \times 2.54 = 31.75$. 2.54 is exact by definition, so 12.50 (4 sig figs) sets the result: 31.75 cm.`),
      sf(42, "Mixed · average", R`Three measurements: $10.2$, $10.25$, $10.214$ g. Report the average.`, 10.2, 3, "10.2", "10.2 g",
        R`Sum: 30.664 → tenths (from 10.2) → 30.7 (3 sig figs; carry 30.664). Divide by the exact count 3: 10.221 → 3 sig figs → 10.2 g.`),
      sf(43, "Mixed · molar mass", R`Mass of $2.50$ mol of water ($M = 18.015$ g/mol)?`, 45.0, 3, "45.0", "45.0 g",
        R`$2.50 \times 18.015 = 45.0375$ → 2.50 has 3 sig figs → 45.0 g.`),
      {
        n: 44, points: 1, type: "single", src: "Concept · multistep",
        prompt: R`In a multistep calculation, when should you round to the correct number of significant figures?`,
        options: [
          { text: "After every step", correct: false, why: R`Rounding at each step piles up rounding error and can change the last digit.` },
          { text: "Once, at the end, carrying at least one extra digit through the intermediate steps", correct: true, why: R`Track how many sig figs each step allows, but keep a guard digit and round only the final answer.` },
          { text: "Never: report the calculator display", correct: false, why: R`That claims precision the measurements don't have.` },
          { text: "Only after additions", correct: false, why: R`The rule is the same for every operation: round once at the end.` },
        ],
      },
      {
        n: 45, points: 1, type: "single", src: "Concept · what a zero means",
        prompt: R`A balance displays $0.0350$ g. What does the final zero tell you?`,
        options: [
          { text: "Nothing: trailing zeros are placeholders", correct: false, why: R`A trailing zero after the decimal point is measured, not a placeholder.` },
          { text: "The balance resolved the mass to the 0.0001 g place, and that digit was 0", correct: true, why: R`It is a measured digit: the mass is $0.0350 \pm 0.0001$ g, 3 sig figs. "0.035 g" would claim only 0.001 g.` },
          { text: "The mass is exactly 0.035 g", correct: false, why: R`No measurement is exact.` },
          { text: "The value has 5 significant figures", correct: false, why: R`The leading 0.0 don't count: 3, 5, 0 → 3.` },
        ],
      },
    ],
  };
})();

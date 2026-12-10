/* Lecture 1: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(1, [
 {
  variantOf: "L01-1",
  question: `<p>Write each quantity in engineering notation with a standard prefix:</p>
<p>(a) 0.000 005 6 F &nbsp;&nbsp; (b) 680 000 Ω &nbsp;&nbsp; (c) 2.2×10<sup>−8</sup> s</p><p>Which line is correct?</p>`,
  choices: [`56 µF · 680 MΩ · 2.2 ns`, `5.6 µF · 680 kΩ · 22 ns`, `5.6 mF · 0.68 MΩ · 22 ps`, `5600 nF · 680 kΩ · 0.022 µs`],
  correct: ["B"],
  steps: [
   [`Scientific notation`, `One non-zero digit before the decimal point.`,
    `<p>(a) 5.6×10<sup>−6</sup> F &nbsp; (b) 6.8×10<sup>5</sup> Ω &nbsp; (c) 2.2×10<sup>−8</sup> s</p>`],
   [`Exponents that are multiples of 3`, `Lower the exponent to the next multiple of 3 and raise the mantissa to match.`,
    `<p>(a) already 10<sup>−6</sup> &nbsp; (b) 680×10<sup>3</sup> &nbsp; (c) 22×10<sup>−9</sup></p>`],
   [`Prefixes`, `10<sup>−6</sup> = µ, 10<sup>3</sup> = k, 10<sup>−9</sup> = n.`,
    `<p>5.6 µF, 680 kΩ, 22 ns. Line D has the right values but 5600 and 0.022 are not between 1 and 1000.</p>`]
  ],
  answer: `<b>B: 5.6 µF · 680 kΩ · 22 ns</b>`
 },
 {
  variantOf: "L01-2",
  question: `<p>The current entering terminal 1 of an element is i = 0 for t &lt; 0 and</p>
<p class="mono">i = 15 e<sup>−2500t</sup> mA, &nbsp; t ≥ 0.</p>
<p>How much charge enters terminal 1 in the first 0.4 ms?</p>`,
  input: { kind: "num", accept: [3.793], unit: "µC", label: "Charge in the first 0.4 ms" },
  steps: [
   [`Set up the integral`, `q = ∫ i dt; use amperes.`,
    `<p>q = ∫<sub>0</sub><sup>t</sup> 15×10<sup>−3</sup> e<sup>−2500τ</sup> dτ</p>`],
   [`Integrate`, `∫ e<sup>−aτ</sup> dτ = −e<sup>−aτ</sup>/a.`,
    `<p>q(t) = (15×10<sup>−3</sup>/2500)(1 − e<sup>−2500t</sup>) = 6(1 − e<sup>−2500t</sup>) µC</p>`],
   [`Evaluate at 0.4 ms`, `2500 × 0.0004 = 1.`,
    `<p>q = 6(1 − e<sup>−1</sup>) = <b>3.79 µC</b></p>`]
  ],
  answer: `<b>q ≈ 3.79 µC</b> (of 6 µC total)`
 },
 {
  variantOf: "L01-3",
  question: `<p>The charge entering the upper terminal of an element is</p>
<p class="mono">q(t) = 6t e<sup>−250t</sup> mC, &nbsp; t ≥ 0.</p>
<p>How much charge has entered when the current is zero?</p>`,
  input: { kind: "num", accept: [8.829], unit: "µC", label: "Charge when i = 0" },
  steps: [
   [`Differentiate`, `Product rule; mC/s = mA.`,
    `<p>i = 6(1 − 250t) e<sup>−250t</sup> mA</p>`],
   [`Find when i = 0`, `Set the bracket to zero.`,
    `<p>t = 1/250 = 4 ms</p>`],
   [`Charge at that instant`, `q(0.004).`,
    `<p>q = 6(0.004)e<sup>−1</sup> mC = 8.83×10<sup>−3</sup> mC = <b>8.83 µC</b></p>`]
  ],
  answer: `<b>t = 4 ms; q ≈ 8.83 µC</b>`
 },
 {
  variantOf: "L01-4",
  question: `<p>For each element, decide whether it <b>absorbs</b> power. Select all that absorb.</p>
<div class="ckt-row">${ENES205.elem({ name: "A", v: "−10 V", i: "2 A" })}${ENES205.elem({ name: "B", v: "4 V", i: "5 A", iDown: false })}${ENES205.elem({ name: "C", v: "−3 V", i: "−6 A", plusTop: false, iDown: false })}${ENES205.elem({ name: "D", v: "−7 V", i: "2 A", plusTop: false })}</div>`,
  multi: true,
  choices: [`Element A`, `Element B`, `Element C`, `Element D`],
  correct: ["C", "D"],
  steps: [
   [`Does i enter the + terminal?`, `Follow each arrow to the terminal it points into.`,
    `<p>A: yes (down into +). B: no (up into −). C: yes (up into + at the bottom). D: no (down into −).</p>`],
   [`Substitute with signs`, `p = +vi when i enters +, otherwise p = −vi.`,
    `<p>A: (−10)(2) = −20 W<br>B: −(4)(5) = −20 W<br>C: (−3)(−6) = +18 W<br>D: −(−7)(2) = +14 W</p>`],
   [`Interpret`, `p &gt; 0 absorbs.`,
    `<p>C absorbs 18 W and D absorbs 14 W; A and B each deliver 20 W.</p>`]
  ],
  answer: `<b>C and D</b> absorb power`
 },
 {
  variantOf: "L01-5",
  question: `<p>For t ≥ 0, an element has v = 60 e<sup>−200t</sup> V and i = 2 e<sup>−200t</sup> A, with i entering the + terminal (both zero for t &lt; 0).</p>${ENES205.elem({ v: "v(t)", i: "i(t)" })}
<p>How much energy is delivered to the element in the first 2.5 ms?</p>`,
  input: { kind: "num", accept: [189.6], unit: "mJ", label: "Energy in the first 2.5 ms" },
  steps: [
   [`Power`, `p = +vi; exponents add.`,
    `<p>p = 120 e<sup>−400t</sup> W</p>`],
   [`Integrate`, `w(t) = ∫<sub>0</sub><sup>t</sup> p dτ.`,
    `<p>w(t) = (120/400)(1 − e<sup>−400t</sup>) = 0.3(1 − e<sup>−400t</sup>) J</p>`],
   [`Evaluate`, `400 × 0.0025 = 1.`,
    `<p>w = 0.3(1 − e<sup>−1</sup>) = <b>190 mJ</b></p>`]
  ],
  answer: `<b>w ≈ 190 mJ</b> (of 300 mJ total)`
 },
 {
  variantOf: "L01-6",
  question: `<p>A phone battery is charged for 4 h with a constant 1 A entering its + terminal. Its voltage rises linearly from 3.4 V to 4.2 V. How much energy is delivered, in watt-hours?</p>`,
  input: { kind: "num", accept: [15.2], unit: "Wh", label: "Energy delivered" },
  steps: [
   [`Power at the start and end`, `p = vi with i = 1 A.`,
    `<p>p(0) = 3.4 W, &nbsp; p(4 h) = 4.2 W</p>`],
   [`Average power`, `p(t) is linear, so the average is the midpoint.`,
    `<p>p<sub>avg</sub> = 3.8 W</p>`],
   [`Energy`, `w = p<sub>avg</sub> × t.`,
    `<p>w = 3.8 × 4 = <b>15.2 Wh</b> = 54.7 kJ</p>`]
  ],
  answer: `<b>15.2 Wh</b>`
 },
 {
  variantOf: "L01-7",
  question: `<p>The same four-element circuit, with new measurements:</p>${ENES205.figs.l01balance}
<table><tr><th>Element</th><th>v (V)</th><th>i (A)</th></tr>
<tr><td>a</td><td>40</td><td>5</td></tr><tr><td>b</td><td>15</td><td>5</td></tr>
<tr><td>c</td><td>25</td><td>2</td></tr><tr><td>d</td><td>25</td><td>?</td></tr></table>
<p>Use power balance to find i<sub>d</sub>.</p>`,
  input: { kind: "num", accept: [3], unit: "A", label: "i<sub>d</sub>" },
  steps: [
   [`Read the references from the drawing`, `i<sub>a</sub> enters a at its − terminal; i<sub>b</sub>, i<sub>c</sub>, i<sub>d</sub> enter at +.`,
    `<p>p<sub>a</sub> = −v<sub>a</sub>i<sub>a</sub>; the others are +vi.</p>`],
   [`Known powers`, `Substitute.`,
    `<p>p<sub>a</sub> = −200 W, p<sub>b</sub> = 75 W, p<sub>c</sub> = 50 W</p>`],
   [`Power balance and current`, `Σp = 0, then i<sub>d</sub> = p<sub>d</sub>/v<sub>d</sub>.`,
    `<p>p<sub>d</sub> = 200 − 75 − 50 = 75 W, &nbsp; i<sub>d</sub> = 75/25 = <b>3 A</b>. KCL: 5 = 2 + 3 ✔</p>`]
  ],
  answer: `<b>i<sub>d</sub> = 3 A</b>`
 }
]);

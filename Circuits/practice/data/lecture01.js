/* Lecture 1 practice problems: Circuit Variables (Nilsson & Riedel §1.1–1.6). */
ENES205.figs = ENES205.figs || {};
ENES205.figs.l01balance = ENES205.ckt({ w: 4.5, h: 2.6, alt: "Element a on the left, b along the top, c and d in parallel on the right", parts: [
  ["Z", 0, 0, 0, 2.6, "", { inside: "a" }], ["Z", 0, 0, 2.6, 0, "", { inside: "b" }], ["Z", 2.6, 0, 2.6, 2.6, "", { inside: "c" }], ["Z", 4.2, 0, 4.2, 2.6, "", { inside: "d" }],
  ["w", 2.6, 0, 4.2, 0], ["w", 0, 2.6, 4.2, 2.6], ["dot", 2.6, 0], ["dot", 2.6, 2.6],
  ["pm", 0.3, 0.85, 0.3, 1.75, "v_a"], ["arr", -0.3, 2.45, -0.3, 1.95, "i_a", "l"],
  ["pm", 0.85, 0.35, 1.75, 0.35, "v_b"], ["arr", 0.15, -0.3, 0.6, -0.3, "i_b", "a"],
  ["pm", 2.9, 0.85, 2.9, 1.75, "v_c"], ["arr", 2.3, 0.15, 2.3, 0.6, "i_c", "l"],
  ["pm", 4.5, 0.85, 4.5, 1.75, "v_d"], ["arr", 3.9, 0.15, 3.9, 0.6, "i_d", "l"]] });

ENES205.addQuestions(1, [
 {
  topic: `SI prefixes and engineering notation`, ref: `Lecture 1 §1.2 — Example 1, converting with prefixes`, slide: 6, difficulty: 1,
  question: `<p>Write each quantity in engineering notation with a standard prefix:</p>
<p>(a) 0.000 82 H &nbsp;&nbsp; (b) 3 300 000 Ω &nbsp;&nbsp; (c) 4.7×10<sup>−11</sup> s</p><p>Which line is correct?</p>`,
  choices: [`820 µH · 3.3 MΩ · 47 ps`, `82 mH · 3.3 GΩ · 4.7 ns`, `0.82 mH · 3 300 kΩ · 0.047 ns`, `820 mH · 33 MΩ · 470 ps`],
  correct: ["A"],
  steps: [
   [`Scientific notation`, `Move the decimal point until there is one non-zero digit in front of it.`,
    `<p>(a) 8.2×10<sup>−4</sup> H &nbsp; (b) 3.3×10<sup>6</sup> Ω &nbsp; (c) 4.7×10<sup>−11</sup> s</p>`],
   [`Make each exponent a multiple of 3`, `Lowering the exponent by one raises the mantissa ×10. Keep 1 ≤ mantissa &lt; 1000.`,
    `<p>(a) 8.2×10<sup>−4</sup> = 820×10<sup>−6</sup> &nbsp; (b) already 10<sup>6</sup> &nbsp; (c) 4.7×10<sup>−11</sup> = 47×10<sup>−12</sup></p>`],
   [`Replace the power of 10 with its prefix`, `10<sup>−6</sup> = µ, 10<sup>6</sup> = M, 10<sup>−12</sup> = p.`,
    `<p>(a) 820 µH &nbsp; (b) 3.3 MΩ &nbsp; (c) 47 ps</p><p>Line C is numerically equal but not in engineering notation (mantissas 0.82, 3300 and 0.047 are outside 1–1000).</p>`]
  ],
  answer: `<b>A: 820 µH · 3.3 MΩ · 47 ps</b>`
 },
 {
  topic: `Charge from current`, ref: `Lecture 1 §1.4 — Example 2, q = ∫ i dt`, slide: 11, difficulty: 2,
  question: `<p>The current entering terminal 1 of an element is i = 0 for t &lt; 0 and</p>
<p class="mono">i = 20 e<sup>−5000t</sup> mA, &nbsp; t ≥ 0.</p>
<p>How much charge enters terminal 1 in the first 0.2 ms?</p>`,
  input: { kind: "num", accept: [2.528], unit: "µC", label: "Charge in the first 0.2 ms" },
  steps: [
   [`Set up the integral`, `i = dq/dt, so q is the area under i(t). Convert mA to A first.`,
    `<p>q = ∫<sub>0</sub><sup>t</sup> 20×10<sup>−3</sup> e<sup>−5000τ</sup> dτ</p>`],
   [`Integrate`, `∫ e<sup>−aτ</sup> dτ = −e<sup>−aτ</sup>/a.`,
    `<p>q(t) = (20×10<sup>−3</sup>/5000)(1 − e<sup>−5000t</sup>) = 4(1 − e<sup>−5000t</sup>) µC</p><p>As t → ∞ the total charge is 4 µC.</p>`],
   [`Evaluate at 0.2 ms`, `5000 × 0.0002 = 1.`,
    `<p>q = 4(1 − e<sup>−1</sup>) = 4(0.632) = <b>2.53 µC</b> (63% of the total)</p>`]
  ],
  answer: `<b>q ≈ 2.53 µC</b>`
 },
 {
  topic: `Current from charge`, ref: `Lecture 1 §1.4 — Your turn 2, i = dq/dt`, slide: 12, difficulty: 2,
  question: `<p>The charge entering the upper terminal of an element is</p>
<p class="mono">q(t) = 4t e<sup>−500t</sup> mC, &nbsp; t ≥ 0.</p>
<p>At what instant is the current zero, and how much charge has entered by then? Give the charge.</p>`,
  input: { kind: "num", accept: [2.943], unit: "µC", label: "Charge when i = 0" },
  steps: [
   [`Differentiate`, `Product rule: d(uv)/dt = u′v + uv′. mC/s = mA.`,
    `<p>i = 4e<sup>−500t</sup> + 4t(−500)e<sup>−500t</sup> = 4(1 − 500t) e<sup>−500t</sup> mA</p>`],
   [`Find when i = 0`, `The exponential is never zero.`,
    `<p>1 − 500t = 0 ⇒ t = 2 ms</p>`],
   [`Charge at that instant`, `Substitute t = 0.002 s into q(t).`,
    `<p>q = 4(0.002) e<sup>−1</sup> mC = 2.94×10<sup>−3</sup> mC = <b>2.94 µC</b></p><p>The current changes sign here, so this is the largest charge.</p>`]
  ],
  answer: `<b>i = 0 at t = 2 ms; q = 2.94 µC</b>`
 },
 {
  topic: `The passive sign convention`, ref: `Lecture 1 §1.6 — Example 3 and Your turn 4`, slide: 18, difficulty: 1,
  question: `<p>For each element, decide whether it <b>absorbs</b> power. Select all that absorb.</p>
<div class="ckt-row">${ENES205.elem({ name: "A", v: "12 V", i: "3 A" })}${ENES205.elem({ name: "B", v: "−5 V", i: "2 A", plusTop: false, iDown: false })}${ENES205.elem({ name: "C", v: "8 V", i: "−4 A", iDown: false })}${ENES205.elem({ name: "D", v: "−6 V", i: "−3 A", plusTop: false })}</div>`,
  multi: true,
  choices: [`Element A`, `Element B`, `Element C`, `Element D`],
  correct: ["A", "C"],
  steps: [
   [`Pick the formula from the drawing`, `If the current arrow enters the + terminal, p = +vi; otherwise p = −vi.`,
    `<p>A, B: p = +vi. &nbsp; C, D: p = −vi.</p>`],
   [`Substitute with signs`, `Keep the signs of the given numbers.`,
    `<p>A: (12)(3) = +36 W<br>B: (−5)(2) = −10 W<br>C: −(8)(−4) = +32 W<br>D: −(−6)(−3) = −18 W</p>`],
   [`Interpret`, `p &gt; 0 absorbs, p &lt; 0 delivers.`,
    `<p>A absorbs 36 W, B delivers 10 W, C absorbs 32 W, D delivers 18 W.</p>`]
  ],
  answer: `<b>A and C</b> absorb power`
 },
 {
  topic: `Energy delivered to an element`, ref: `Lecture 1 §1.6 — Example 4, w = ∫ p dt`, slide: 22, difficulty: 2,
  question: `<p>For t ≥ 0 (both zero for t &lt; 0), an element has v = 40 e<sup>−500t</sup> V and i = 5 e<sup>−500t</sup> A, with i entering the + terminal.</p>${ENES205.elem({ v: "v(t)", i: "i(t)" })}
<p>How much energy is delivered to the element in the first 1 ms?</p>`,
  input: { kind: "num", accept: [126.4], unit: "mJ", label: "Energy in the first 1 ms" },
  steps: [
   [`Power`, `i enters the + terminal, so p = +vi. Exponents add when you multiply.`,
    `<p>p = (40e<sup>−500t</sup>)(5e<sup>−500t</sup>) = 200 e<sup>−1000t</sup> W</p>`],
   [`Integrate`, `w = ∫ p dt from 0 to t.`,
    `<p>w(t) = (200/1000)(1 − e<sup>−1000t</sup>) = 0.2(1 − e<sup>−1000t</sup>) J; the total is 200 mJ.</p>`],
   [`Evaluate at 1 ms`, `1000 × 0.001 = 1.`,
    `<p>w = 0.2(1 − e<sup>−1</sup>) = <b>126 mJ</b></p>`]
  ],
  answer: `<b>w ≈ 126 mJ</b> (of 200 mJ total)`
 },
 {
  topic: `Charging a battery`, ref: `Lecture 1 §1.6 — Your turn 5, energy in J and Wh`, slide: 23, difficulty: 2,
  question: `<p>A battery is charged for 3 h with a constant 2 A entering its + terminal. Its voltage rises linearly from 12.0 V to 12.8 V over the charge.</p>
<p>How much energy is delivered to the battery, in watt-hours?</p>`,
  input: { kind: "num", accept: [74.4], unit: "Wh", label: "Energy delivered" },
  steps: [
   [`Power at the start and end`, `p = +vi because i enters the + terminal.`,
    `<p>p(0) = 12.0 × 2 = 24.0 W, &nbsp; p(3 h) = 12.8 × 2 = 25.6 W</p>`],
   [`Area under a linear p(t)`, `When p is linear in time, the area is a trapezoid: average power × time.`,
    `<p>p<sub>avg</sub> = (24.0 + 25.6)/2 = 24.8 W</p>`],
   [`Energy`, `Wh = W × h. 1 Wh = 3600 J.`,
    `<p>w = 24.8 W × 3 h = <b>74.4 Wh</b> = 74.4 × 3600 = 268 kJ</p>`]
  ],
  answer: `<b>74.4 Wh</b> (≈ 268 kJ)`
 },
 {
  topic: `Using power balance`, ref: `Lecture 1 §1.6 — Your turn 7, power balance`, slide: 29, difficulty: 3,
  question: `<p>Four elements form a circuit:</p>${ENES205.figs.l01balance}
<table><tr><th>Element</th><th>v (V)</th><th>i (A)</th><th>Does i enter the + terminal?</th></tr>
<tr><td>a</td><td>30</td><td>6</td><td>No</td></tr><tr><td>b</td><td>10</td><td>6</td><td>Yes</td></tr>
<tr><td>c</td><td>20</td><td>4</td><td>Yes</td></tr><tr><td>d</td><td>20</td><td>?</td><td>Yes</td></tr></table>
<p>The current in element d was not measured. Use power balance to find i<sub>d</sub>.</p>`,
  input: { kind: "num", accept: [2], unit: "A", label: "i<sub>d</sub>" },
  steps: [
   [`Power of the known elements`, `Choose +vi or −vi from the last column, then substitute.`,
    `<p>p<sub>a</sub> = −(30)(6) = −180 W (delivers)<br>p<sub>b</sub> = +(10)(6) = 60 W<br>p<sub>c</sub> = +(20)(4) = 80 W</p>`],
   [`Power balance`, `Energy is conserved: Σp = 0.`,
    `<p>p<sub>d</sub> = 180 − 60 − 80 = +40 W (absorbs)</p>`],
   [`Current`, `i<sub>d</sub> enters +, so p<sub>d</sub> = +v<sub>d</sub> i<sub>d</sub>.`,
    `<p>i<sub>d</sub> = 40/20 = <b>2 A</b>. KCL check at the right node: 6 A arrives through b, 4 A leaves through c and 2 A through d ✔</p>`]
  ],
  answer: `<b>i<sub>d</sub> = 2 A</b> (p<sub>d</sub> = 40 W absorbed)`
 }
]);

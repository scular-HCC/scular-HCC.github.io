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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  topic: `Converting between prefixes`, ref: `Lecture 1 §1.2 — Example 1(d) and Your turn 1(d), the prefix ladder`, slide: 7, difficulty: 1,
  question: `<p>Express 0.25 mA in µA.</p>${ENES205.ckt({"w": 7, "h": 1.1, "alt": "Prefix ladder: p (10^−12), n (10^−9), µ (10^−6), m (10^−3), none (10^0), k (10^3), M (10^6), G (10^9); each step right is 1000 times larger", "parts": [["w", 0, 0.5, 7, 0.5], ["dot", 0, 0.5], ["t", 0, 0.05, "p"], ["t", 0, 1.0, "10^{−12}"], ["dot", 1, 0.5], ["t", 1, 0.05, "n"], ["t", 1, 1.0, "10^{−9}"], ["dot", 2, 0.5], ["t", 2, 0.05, "µ"], ["t", 2, 1.0, "10^{−6}"], ["dot", 3, 0.5], ["t", 3, 0.05, "m"], ["t", 3, 1.0, "10^{−3}"], ["dot", 4, 0.5], ["t", 4, 0.05, "—"], ["t", 4, 1.0, "10^0"], ["dot", 5, 0.5], ["t", 5, 0.05, "k"], ["t", 5, 1.0, "10^3"], ["dot", 6, 0.5], ["t", 6, 0.05, "M"], ["t", 6, 1.0, "10^6"], ["dot", 7, 0.5], ["t", 7, 0.05, "G"], ["t", 7, 1.0, "10^9"], ["box", 1.65, -0.25, 1.7, 1.55, ""]], "y0": -0.3, "scale": 0.85})}`,
  choices: [`250 µA`, `0.00025 µA`, `250000 µA`, `0.25 µA`],
  correct: ["A"],
  steps: [
   [`Count the steps on the ladder`, `Each step between neighbouring prefixes is a factor of 1000.`,
    `<p>m → µ is 1 step to the left: the unit gets smaller by 1000.</p>`],
   [`Adjust the number the opposite way`, `A smaller unit needs a bigger number for the same quantity.`,
    `<p>0.25 × 1000 = <b>250 µA</b></p>`],
   [`Check with powers of 10`, `Write both in scientific notation.`,
    `<p>0.25×10<sup>−3</sup> A = 250×10<sup>−6</sup> A ✔</p>`]
  ],
  answer: `<b>250 µA</b>`
 },
 {
  topic: `Equal quantities with different prefixes`, ref: `Lecture 1 — concept check 3, prefixes`, slide: 31, difficulty: 1,
  question: `<p>Which of these are equal to <b>7.5 µC</b>? Select all that apply.</p>${ENES205.ckt({"w": 7, "h": 1.1, "alt": "Prefix ladder: p (10^−12), n (10^−9), µ (10^−6), m (10^−3), none (10^0), k (10^3), M (10^6), G (10^9); each step right is 1000 times larger", "parts": [["w", 0, 0.5, 7, 0.5], ["dot", 0, 0.5], ["t", 0, 0.05, "p"], ["t", 0, 1.0, "10^{−12}"], ["dot", 1, 0.5], ["t", 1, 0.05, "n"], ["t", 1, 1.0, "10^{−9}"], ["dot", 2, 0.5], ["t", 2, 0.05, "µ"], ["t", 2, 1.0, "10^{−6}"], ["dot", 3, 0.5], ["t", 3, 0.05, "m"], ["t", 3, 1.0, "10^{−3}"], ["dot", 4, 0.5], ["t", 4, 0.05, "—"], ["t", 4, 1.0, "10^0"], ["dot", 5, 0.5], ["t", 5, 0.05, "k"], ["t", 5, 1.0, "10^3"], ["dot", 6, 0.5], ["t", 6, 0.05, "M"], ["t", 6, 1.0, "10^6"], ["dot", 7, 0.5], ["t", 7, 0.05, "G"], ["t", 7, 1.0, "10^9"]], "y0": -0.3, "scale": 0.85})}`,
  multi: true,
  choices: [`7500 nC`, `7.5×10<sup>−3</sup> C`, `0.0075 mC`, `7.5×10<sup>6</sup> pC`],
  correct: ["A", "C", "D"],
  steps: [
   [`Write the target in base units`, `Replace the prefix with its power of 10.`,
    `<p>7.5 µC = 7.5×10<sup>−6</sup> C</p>`],
   [`Convert each choice`, `Do the same for every choice and compare exponents.`,
    `<p>A: 7500 nC = 7500×10<sup>−9</sup> C = 7.5×10<sup>−6</sup> C ✔<br>B: 7.5×10<sup>−3</sup> C = 7.5 mC, a thousand times too large ✘<br>C: 0.0075 mC = 0.0075×10<sup>−3</sup> C = 7.5×10<sup>−6</sup> C ✔<br>D: 7.5×10<sup>6</sup> pC = 7.5×10<sup>6</sup>×10<sup>−12</sup> C = 7.5×10<sup>−6</sup> C ✔</p>`]
  ],
  answer: `<b>A, C and D</b>`
 },
 {
  topic: `Total charge delivered`, ref: `Lecture 1 §1.4 — Example 2(a), q = ∫ i dt`, slide: 11, difficulty: 1,
  question: `<p>The current entering terminal 1 of an element is 0 for t &lt; 0 and i = 30 e<sup>−4000t</sup> mA for t ≥ 0. How much charge enters terminal 1 in total?</p>${ENES205.plot({"alt": "Current i(t) = 30 e^(−4000t) mA, decaying from 30 mA at t = 0; the area under the curve is shaded", "x": [0, 1.25], "y": [0, 34.5], "lines": [[[0.0, 30.0], [0.025, 27.1451], [0.05, 24.5619], [0.075, 22.2245], [0.1, 20.1096], [0.125, 18.1959], [0.15, 16.4643], [0.175, 14.8976], [0.2, 13.4799], [0.225, 12.1971], [0.25, 11.0364], [0.275, 9.9861], [0.3, 9.0358], [0.325, 8.176], [0.35, 7.3979], [0.375, 6.6939], [0.4, 6.0569], [0.425, 5.4805], [0.45, 4.959], [0.475, 4.4871], [0.5, 4.0601], [0.525, 3.6737], [0.55, 3.3241], [0.575, 3.0078], [0.6, 2.7215], [0.625, 2.4625], [0.65, 2.2282], [0.675, 2.0162], [0.7, 1.8243], [0.725, 1.6507], [0.75, 1.4936], [0.775, 1.3515], [0.8, 1.2229], [0.825, 1.1065], [0.85, 1.0012], [0.875, 0.9059], [0.9, 0.8197], [0.925, 0.7417], [0.95, 0.6711], [0.975, 0.6073], [1.0, 0.5495], [1.025, 0.4972], [1.05, 0.4499], [1.075, 0.4071], [1.1, 0.3683], [1.125, 0.3333], [1.15, 0.3016], [1.175, 0.2729], [1.2, 0.2469], [1.225, 0.2234], [1.25, 0.2021]]], "xt": [0, 0.625, 1.25], "yt": [0, 30], "xl": "t [ms]", "yl": "i [mA]", "fill": [[0, 0], [0.0, 30.0], [0.025, 27.1451], [0.05, 24.5619], [0.075, 22.2245], [0.1, 20.1096], [0.125, 18.1959], [0.15, 16.4643], [0.175, 14.8976], [0.2, 13.4799], [0.225, 12.1971], [0.25, 11.0364], [0.275, 9.9861], [0.3, 9.0358], [0.325, 8.176], [0.35, 7.3979], [0.375, 6.6939], [0.4, 6.0569], [0.425, 5.4805], [0.45, 4.959], [0.475, 4.4871], [0.5, 4.0601], [0.525, 3.6737], [0.55, 3.3241], [0.575, 3.0078], [0.6, 2.7215], [0.625, 2.4625], [0.65, 2.2282], [0.675, 2.0162], [0.7, 1.8243], [0.725, 1.6507], [0.75, 1.4936], [0.775, 1.3515], [0.8, 1.2229], [0.825, 1.1065], [0.85, 1.0012], [0.875, 0.9059], [0.9, 0.8197], [0.925, 0.7417], [0.95, 0.6711], [0.975, 0.6073], [1.0, 0.5495], [1.025, 0.4972], [1.05, 0.4499], [1.075, 0.4071], [1.1, 0.3683], [1.125, 0.3333], [1.15, 0.3016], [1.175, 0.2729], [1.2, 0.2469], [1.225, 0.2234], [1.25, 0.2021], [1.25, 0]]})}`,
  input: {kind: "num", accept: [7.5], unit: "µC", label: "Total charge"},
  steps: [
   [`Charge is the area under i(t)`, `q = ∫<sub>0</sub><sup>∞</sup> i dt. Convert mA to A.`,
    `<p>q = ∫<sub>0</sub><sup>∞</sup> 30×10<sup>−3</sup> e<sup>−4000t</sup> dt</p>`],
   [`Integrate`, `∫<sub>0</sub><sup>∞</sup> e<sup>−at</sup> dt = 1/a.`,
    `<p>q = 30×10<sup>−3</sup> / 4000 = 7.5 µC</p>`],
   [`Sanity check`, `Peak current × time constant.`,
    `<p>30 mA × 250 µs = <b>7.5 µC</b>: the same as a rectangle of height I and width 1/a.</p>`]
  ],
  answer: `<b>q = 7.5 µC</b>`
 },
 {
  topic: `Charge from a current graph`, ref: `Lecture 1 §1.4 — Your turn 3(a), charge = area`, slide: 14, difficulty: 1,
  question: `<p>The current entering an element is shown (zero for t &lt; 0). How much net charge enters between 0 and 8 s?</p>${ENES205.plot({"alt": "Piecewise-linear current: (0 s, 0 mA), (2 s, 8 mA), (5 s, 8 mA), (6 s, 0 mA), (6 s, −4 mA), (8 s, −4 mA), (8 s, 0 mA)", "x": [0, 9], "y": [-5, 9.5], "lines": [[[0, 0], [2, 8], [5, 8], [6, 0], [6, -4], [8, -4], [8, 0]]], "xt": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], "yt": [-4, 0, 8], "xl": "t [s]", "yl": "i [mA]", "fill": [[0, 0], [2, 8], [5, 8], [6, 0], [6, -4], [8, -4], [8, 0], [8, 0]]})}`,
  input: {kind: "num", accept: [28.0], unit: "mC", label: "Net charge"},
  steps: [
   [`Charge = area`, `mA × s = mC. Split the graph into triangles and rectangles.`,
    `<p>0–2 s (triangle): 8 mC<br>2–5 s (rectangle): 24 mC<br>5–6 s (triangle): 4 mC<br>6–8 s (rectangle): −8 mC</p>`],
   [`Add with signs`, `Area below the axis is negative charge.`,
    `<p>q = 8 + 24 + 4 − 8 = <b>28 mC</b></p>`]
  ],
  answer: `<b>q = 28 mC</b>`
 },
 {
  topic: `Largest accumulated charge`, ref: `Lecture 1 §1.4 — Your turn 3(b), where q(t) peaks`, slide: 15, difficulty: 2,
  question: `<p>The current entering an element is shown (zero for t &lt; 0, no charge stored at t = 0). What is the largest charge that has entered at any instant?</p>${ENES205.plot({"alt": "Piecewise-linear current: (0 s, 0 mA), (1 s, 4 mA), (3 s, 4 mA), (4 s, 0 mA), (4 s, −2 mA), (7 s, −2 mA), (7 s, 0 mA)", "x": [0, 8], "y": [-3, 5.5], "lines": [[[0, 0], [1, 4], [3, 4], [4, 0], [4, -2], [7, -2], [7, 0]]], "xt": [0, 1, 2, 3, 4, 5, 6, 7, 8], "yt": [-2, 0, 4], "xl": "t [s]", "yl": "i [mA]", "fill": [[0, 0], [1, 4], [3, 4], [4, 0], [4, -2], [7, -2], [7, 0], [7, 0]]})}`,
  input: {kind: "num", accept: [12.0], unit: "mC", label: "Largest accumulated charge"},
  steps: [
   [`When is q(t) largest?`, `dq/dt = i. q grows while i &gt; 0 and falls once i &lt; 0.`,
    `<p>i changes sign at t = 4 s, so q peaks there.</p>`],
   [`Area up to that instant`, `Add the areas above the axis.`,
    `<p>0–1 s (triangle): 2 mC<br>1–3 s (rectangle): 8 mC<br>3–4 s (triangle): 2 mC</p>`],
   [`Result`, `Sum them.`,
    `<p>q<sub>max</sub> = 2 + 8 + 2 = <b>12 mC</b> at t = 4 s</p>`]
  ],
  answer: `<b>q<sub>max</sub> = 12 mC</b> (at t = 4 s)`
 },
 {
  topic: `Current from a charging curve`, ref: `Lecture 1 §1.4 — Your turn 2(a–b), i = dq/dt`, slide: 12, difficulty: 2,
  question: `<p>The charge that has entered terminal 1 is q(t) = 5(1 − e<sup>−400t</sup>) mC for t ≥ 0.</p>${ENES205.elem({"name": "", "v": "v", "i": "i = dq/dt"})}<p>Find the current at t = 2.5 ms.</p>`,
  input: {kind: "num", accept: [0.735759], unit: "A", label: "i(2.5 ms)"},
  steps: [
   [`Differentiate`, `i = dq/dt; d/dt(1 − e<sup>−at</sup>) = a e<sup>−at</sup>.`,
    `<p>i = 5(400) e<sup>−400t</sup> mC/s = 2 e<sup>−400t</sup> A</p>`],
   [`Evaluate`, `400 × 0.0025 s = 1.`,
    `<p>i = 2 e<sup>−1</sup> = <b>0.736 A</b></p>`]
  ],
  answer: `<b>i = 0.736 A</b>`
 },
 {
  topic: `Absorbing, then delivering`, ref: `Lecture 1 §1.6 — Your turn 6(a–b), the sign of p(t)`, slide: 25, difficulty: 2,
  question: `<p>For 0 ≤ t ≤ 4 s an element has v = 12 − 4t V and i = 3 A, with i entering the + terminal.</p>${ENES205.elem({"name": "", "v": "v(t)", "i": "3 A"})}<p>How much energy does the element absorb before it starts delivering power?</p>`,
  input: {kind: "num", accept: [54.0], unit: "J", label: "Energy absorbed"},
  steps: [
   [`Power`, `i enters +, so p = +vi.`,
    `<p>p = 3(12 − 4t) = 36 − 12t W</p>${ENES205.plot({"alt": "Power p(t) = 36 − 12t W, a straight line from 36 W at t = 0 to −12 W at t = 4 s", "x": [0, 4], "y": [-17, 41], "lines": [[[0, 36], [4, -12]]], "xt": [0, 1, 2, 3, 4], "yt": [0, 36], "xl": "t [s]", "yl": "p [W]"})}`],
   [`When does p change sign?`, `p &gt; 0 absorbs, p &lt; 0 delivers.`,
    `<p>p = 0 at t = 12/4 = 3 s</p>`],
   [`Energy = area under p(t)`, `A triangle from 0 to the zero crossing.`,
    `<p>w = ½(36 W)(3 s) = <b>54 J</b></p>`]
  ],
  answer: `<b>54 J</b> (absorbing until t = 3 s)`
 },
 {
  topic: `Net energy over an interval`, ref: `Lecture 1 §1.6 — Your turn 6(c), w = ∫ p dt`, slide: 26, difficulty: 2,
  question: `<p>For 0 ≤ t ≤ 4 s an element has v = 12 − 4t V and i = 3 A entering the + terminal.</p>${ENES205.plot({"alt": "Power p(t) = 36 − 12t W, a straight line from 36 W at t = 0 to −12 W at t = 4 s", "x": [0, 4], "y": [-17, 41], "lines": [[[0, 36], [4, -12]]], "xt": [0, 1, 2, 3, 4], "yt": [0, 36], "xl": "t [s]", "yl": "p [W]"})}<p>Find the net energy absorbed from t = 0 to t = 4 s.</p>`,
  input: {kind: "num", accept: [48.0], unit: "J", label: "Net energy"},
  steps: [
   [`Power`, `p = +vi.`,
    `<p>p = 36 − 12t W</p>`],
   [`Integrate`, `∫(A − Bt) dt = At − Bt²/2.`,
    `<p>w = [36t − 6t²]<sub>0</sub><sup>4</sup> = 144 − 96 = <b>48 J</b></p>`],
   [`Interpret`, `The part after the zero crossing is returned.`,
    `<p>The element absorbs 54 J up to t = 3 s and returns 6 J afterwards.</p>`]
  ],
  answer: `<b>w = 48 J</b> net absorbed`
 },
 {
  topic: `Energy from a battery`, ref: `Lecture 1 §1.6 — quick check, p = vi and w = pt`, slide: 17, difficulty: 1,
  question: `<p>A 12 V battery supplies a steady 5 A for 2 h.</p>${ENES205.ckt({"w": 3.2, "h": 2.2, "alt": "12 V battery driving a load resistor; 5 A leaves the battery + terminal", "parts": [["V", 0, 0, 0, 2.2, "12 V", {"side": "l"}], ["w", 0, 0, 2.6, 0], ["R", 2.6, 0, 2.6, 2.2, "load"], ["w", 0, 2.2, 2.6, 2.2], ["arr", 0.6, -0.3, 1.6, -0.3, "5 A", "a"]]})}<p>How much energy does it deliver, in kJ?</p>`,
  input: {kind: "num", accept: [432.0], unit: "kJ", label: "Energy delivered"},
  steps: [
   [`Power`, `p = vi.`,
    `<p>p = 12 × 5 = 60 W</p>`],
   [`Energy`, `Constant power: w = p × t, with t in seconds.`,
    `<p>w = 60 W × 7200 s = <b>432 kJ</b></p>`],
   [`In kWh`, `1 kWh = 3.6 MJ.`,
    `<p>60 W × 2 h = 0.12 kWh</p>`]
  ],
  answer: `<b>432 kJ</b> (0.12 kWh)`
 },
 {
  topic: `Energy in kWh and MJ`, ref: `Lecture 1 — concept check 4, 1 kWh = 3.6 MJ`, slide: 31, difficulty: 1,
  question: `<p>A 60 W lamp is left on for 10 h.</p>${ENES205.ckt({"w": 3.2, "h": 2.2, "alt": "120 V outlet driving a 60 W lamp", "parts": [["V", 0, 0, 0, 2.2, "120 V", {"side": "l"}], ["w", 0, 0, 2.6, 0], ["R", 2.6, 0, 2.6, 2.2, "lamp, 60 W"], ["w", 0, 2.2, 2.6, 2.2]]})}<p>How much energy does it use, in MJ?</p>`,
  input: {kind: "num", accept: [2.16], unit: "MJ", label: "Energy"},
  steps: [
   [`Energy in kWh`, `w = pt with p in kW and t in h.`,
    `<p>w = 0.06 kW × 10 h = 0.6 kWh</p>`],
   [`Convert`, `1 kWh = 1000 W × 3600 s = 3.6 MJ.`,
    `<p>w = 0.6 × 3.6 = <b>2.16 MJ</b></p>`]
  ],
  answer: `<b>2.16 MJ</b> (0.6 kWh)`
 },
 {
  topic: `Which elements deliver power?`, ref: `Lecture 1 §1.6 — Example 5, power in a complete circuit`, slide: 27, difficulty: 2,
  question: `<p>Five elements of one circuit are drawn with their reference directions (the + mark is on top). Which elements <b>deliver</b> power? Select all that apply.</p><div class="ckt-row">${ENES205.elem({"name": "a", "v": "v_a", "i": "i_a", "iDown": true})}${ENES205.elem({"name": "b", "v": "v_b", "i": "i_b", "iDown": false})}${ENES205.elem({"name": "c", "v": "v_c", "i": "i_c", "iDown": true})}${ENES205.elem({"name": "d", "v": "v_d", "i": "i_d", "iDown": false})}${ENES205.elem({"name": "e", "v": "v_e", "i": "i_e", "iDown": false})}</div><table><tr><th>Element</th><th>v (V)</th><th>i (A)</th></tr><tr><td>a</td><td>20</td><td>−5</td></tr><tr><td>b</td><td>−8</td><td>5</td></tr><tr><td>c</td><td>12</td><td>3</td></tr><tr><td>d</td><td>−6</td><td>−2</td></tr><tr><td>e</td><td>−18</td><td>2</td></tr></table>`,
  multi: true,
  choices: [`Element a`, `Element b`, `Element c`, `Element d`, `Element e`],
  correct: ["A", "D"],
  steps: [
   [`Pick each formula from the drawing`, `Ask only: does the i arrow enter the + terminal?`,
    `<p>a: i enters + → p = +vi = −100 W (delivers)<br>b: i enters − → p = −vi = 40 W (absorbs)<br>c: i enters + → p = +vi = 36 W (absorbs)<br>d: i enters − → p = −vi = −12 W (delivers)<br>e: i enters − → p = −vi = 36 W (absorbs)</p>`],
   [`Check the power balance`, `Σp = 0.`,
    `<p>−100 + 40 + 36 − 12 + 36 = 0 ✔ (delivered 112 W = absorbed 112 W)</p>`]
  ],
  answer: `<b>a and d</b> deliver power`
 },
 {
  topic: `Absorbing or delivering?`, ref: `Lecture 1 §1.6 — concept check 2 and Example 3`, slide: 19, difficulty: 1,
  question: `<p>An element has v = 5 V and i = −2 A with the references shown. What does it do?</p>${ENES205.elem({"name": "", "v": "5 V", "i": "−2 A", "iDown": true})}`,
  choices: [`Absorbs 10 W`, `Delivers 10 W`, `Delivers 20 W`, `Neither: p = 0`],
  correct: ["B"],
  steps: [
   [`Does i enter the + terminal?`, `Look only at the drawing: the + mark is on top.`,
    `<p>The arrow points down into +: use p = +vi.</p>`],
   [`Substitute with signs`, `Keep the signs of the given values.`,
    `<p>p = (5)(−2) = −10 W</p>`],
   [`Interpret`, `p &gt; 0 absorbs, p &lt; 0 delivers.`,
    `<p><b>Delivers 10 W</b></p>`]
  ],
  answer: `<b>Delivers 10 W</b>`
 },
 {
  topic: `Voltage as energy per charge`, ref: `Lecture 1 §1.4 — voltage, v = dw/dq`, slide: 9, difficulty: 1,
  question: `<p>Moving a charge of 0.2 C from terminal 2 to terminal 1 of the element takes 2.4 J of energy.</p>${ENES205.elem({"name": "", "v": "v = ?", "i": "q = 0.2 C"})}<p>What is the voltage v between the terminals?</p>`,
  input: {kind: "num", accept: [12.0], unit: "V", label: "v"},
  steps: [
   [`Definition`, `Voltage is energy per unit charge: v = dw/dq, 1 V = 1 J/C.`,
    `<p>v = w/q for a fixed voltage</p>`],
   [`Divide`, `The prefixes cancel when both are milli.`,
    `<p>v = 2.4 J / 0.2 C = <b>12 V</b></p>`]
  ],
  answer: `<b>v = 12 V</b>`
 },
 {
  topic: `Is the circuit lumped?`, ref: `Lecture 1 §1.1 — the lumped-circuit assumption, λ = c/f`, slide: 4, difficulty: 1,
  question: `<p>A circuit is <i>lumped</i> when it is small compared with the wavelength of its signals. Find the wavelength λ = c/f of a 60 Hz signal (c = 3×10<sup>8</sup> m/s).</p>${ENES205.plot({"alt": "One wavelength of a sinusoid along a line: the pattern repeats after a distance λ", "x": [0, 1.1], "y": [-1.3, 1.3], "lines": [[[0.0, 0.0], [0.020833, 0.1305], [0.041667, 0.2588], [0.0625, 0.3827], [0.083333, 0.5], [0.104167, 0.6088], [0.125, 0.7071], [0.145833, 0.7934], [0.166667, 0.866], [0.1875, 0.9239], [0.208333, 0.9659], [0.229167, 0.9914], [0.25, 1.0], [0.270833, 0.9914], [0.291667, 0.9659], [0.3125, 0.9239], [0.333333, 0.866], [0.354167, 0.7934], [0.375, 0.7071], [0.395833, 0.6088], [0.416667, 0.5], [0.4375, 0.3827], [0.458333, 0.2588], [0.479167, 0.1305], [0.5, 0.0], [0.520833, -0.1305], [0.541667, -0.2588], [0.5625, -0.3827], [0.583333, -0.5], [0.604167, -0.6088], [0.625, -0.7071], [0.645833, -0.7934], [0.666667, -0.866], [0.6875, -0.9239], [0.708333, -0.9659], [0.729167, -0.9914], [0.75, -1.0], [0.770833, -0.9914], [0.791667, -0.9659], [0.8125, -0.9239], [0.833333, -0.866], [0.854167, -0.7934], [0.875, -0.7071], [0.895833, -0.6088], [0.916667, -0.5], [0.9375, -0.3827], [0.958333, -0.2588], [0.979167, -0.1305], [1.0, -0.0]]], "xt": [0, [1, "λ"]], "yt": [], "xl": "distance", "yl": "v"})}`,
  input: {kind: "num", accept: [5000.0], unit: "km", label: "λ"},
  steps: [
   [`Wavelength`, `λ = c/f.`,
    `<p>λ = 3×10<sup>8</sup> / 60 = 5000000 m</p>`],
   [`Convert`, `1 km = 1000 m.`,
    `<p>λ = <b>5000 km</b></p>`],
   [`Interpret`, `Compare with the size of the circuit.`,
    `<p>Any circuit on a bench is tiny compared with 5000 km, so the lumped model is excellent at 60 Hz.</p>`]
  ],
  answer: `<b>λ = 5000 km</b>`
 }
]);

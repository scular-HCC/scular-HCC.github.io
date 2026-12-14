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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  variantOf: "L01-8",
  question: `<p>Express 0.0012 MW in kW.</p>${ENES205.ckt({"w": 7, "h": 1.1, "alt": "Prefix ladder: p (10^−12), n (10^−9), µ (10^−6), m (10^−3), none (10^0), k (10^3), M (10^6), G (10^9); each step right is 1000 times larger", "parts": [["w", 0, 0.5, 7, 0.5], ["dot", 0, 0.5], ["t", 0, 0.05, "p"], ["t", 0, 1.0, "10^{−12}"], ["dot", 1, 0.5], ["t", 1, 0.05, "n"], ["t", 1, 1.0, "10^{−9}"], ["dot", 2, 0.5], ["t", 2, 0.05, "µ"], ["t", 2, 1.0, "10^{−6}"], ["dot", 3, 0.5], ["t", 3, 0.05, "m"], ["t", 3, 1.0, "10^{−3}"], ["dot", 4, 0.5], ["t", 4, 0.05, "—"], ["t", 4, 1.0, "10^0"], ["dot", 5, 0.5], ["t", 5, 0.05, "k"], ["t", 5, 1.0, "10^3"], ["dot", 6, 0.5], ["t", 6, 0.05, "M"], ["t", 6, 1.0, "10^6"], ["dot", 7, 0.5], ["t", 7, 0.05, "G"], ["t", 7, 1.0, "10^9"], ["box", 4.65, -0.25, 1.7, 1.55, ""]], "y0": -0.3, "scale": 0.85})}`,
  choices: [`0.0000012 kW`, `1200 kW`, `0.0012 kW`, `1.2 kW`],
  correct: ["D"],
  steps: [
   [`Count the steps on the ladder`, `Each step between neighbouring prefixes is a factor of 1000.`,
    `<p>M → k is 1 step to the left: the unit gets smaller by 1000.</p>`],
   [`Adjust the number the opposite way`, `A smaller unit needs a bigger number for the same quantity.`,
    `<p>0.0012 × 1000 = <b>1.2 kW</b></p>`],
   [`Check with powers of 10`, `Write both in scientific notation.`,
    `<p>0.0012×10<sup>6</sup> W = 1.2×10<sup>3</sup> W ✔</p>`]
  ],
  answer: `<b>1.2 kW</b>`
 },
 {
  variantOf: "L01-9",
  question: `<p>Which of these are equal to <b>4.7 nF</b>? Select all that apply.</p>${ENES205.ckt({"w": 7, "h": 1.1, "alt": "Prefix ladder: p (10^−12), n (10^−9), µ (10^−6), m (10^−3), none (10^0), k (10^3), M (10^6), G (10^9); each step right is 1000 times larger", "parts": [["w", 0, 0.5, 7, 0.5], ["dot", 0, 0.5], ["t", 0, 0.05, "p"], ["t", 0, 1.0, "10^{−12}"], ["dot", 1, 0.5], ["t", 1, 0.05, "n"], ["t", 1, 1.0, "10^{−9}"], ["dot", 2, 0.5], ["t", 2, 0.05, "µ"], ["t", 2, 1.0, "10^{−6}"], ["dot", 3, 0.5], ["t", 3, 0.05, "m"], ["t", 3, 1.0, "10^{−3}"], ["dot", 4, 0.5], ["t", 4, 0.05, "—"], ["t", 4, 1.0, "10^0"], ["dot", 5, 0.5], ["t", 5, 0.05, "k"], ["t", 5, 1.0, "10^3"], ["dot", 6, 0.5], ["t", 6, 0.05, "M"], ["t", 6, 1.0, "10^6"], ["dot", 7, 0.5], ["t", 7, 0.05, "G"], ["t", 7, 1.0, "10^9"]], "y0": -0.3, "scale": 0.85})}`,
  multi: true,
  choices: [`0.47 µF`, `4700 pF`, `4.7×10<sup>−9</sup> F`, `0.0047 mF`],
  correct: ["B", "C"],
  steps: [
   [`Write the target in base units`, `Replace the prefix with its power of 10.`,
    `<p>4.7 nF = 4.7×10<sup>−9</sup> F</p>`],
   [`Convert each choice`, `Do the same for every choice and compare exponents.`,
    `<p>A: 0.47 µF = 470 nF ✘<br>B: 4700 pF = 4700×10<sup>−12</sup> F = 4.7×10<sup>−9</sup> F ✔<br>C: 4.7×10<sup>−9</sup> F is the definition of 4.7 nF ✔<br>D: 0.0047 mF = 4.7 µF ✘</p>`]
  ],
  answer: `<b>B and C</b>`
 },
 {
  variantOf: "L01-10",
  question: `<p>The current entering terminal 1 of an element is 0 for t &lt; 0 and i = 24 e<sup>−6000t</sup> mA for t ≥ 0. How much charge enters terminal 1 in total?</p>${ENES205.plot({"alt": "Current i(t) = 24 e^(−6000t) mA, decaying from 24 mA at t = 0; the area under the curve is shaded", "x": [0, 0.833], "y": [0, 27.599999999999998], "lines": [[[0.0, 24.0], [0.01666, 21.717], [0.03332, 19.6511], [0.04998, 17.7818], [0.06664, 16.0903], [0.0833, 14.5596], [0.09996, 13.1746], [0.11662, 11.9214], [0.13328, 10.7873], [0.14994, 9.7612], [0.1666, 8.8326], [0.18326, 7.9924], [0.19992, 7.2321], [0.21658, 6.5442], [0.23324, 5.9216], [0.2499, 5.3583], [0.26656, 4.8486], [0.28322, 4.3874], [0.29988, 3.97], [0.31654, 3.5924], [0.3332, 3.2506], [0.34986, 2.9414], [0.36652, 2.6616], [0.38318, 2.4084], [0.39984, 2.1793], [0.4165, 1.972], [0.43316, 1.7844], [0.44982, 1.6147], [0.46648, 1.4611], [0.48314, 1.3221], [0.4998, 1.1963], [0.51646, 1.0825], [0.53312, 0.9795], [0.54978, 0.8864], [0.56644, 0.802], [0.5831, 0.7258], [0.59976, 0.6567], [0.61642, 0.5942], [0.63308, 0.5377], [0.64974, 0.4866], [0.6664, 0.4403], [0.68306, 0.3984], [0.69972, 0.3605], [0.71638, 0.3262], [0.73304, 0.2952], [0.7497, 0.2671], [0.76636, 0.2417], [0.78302, 0.2187], [0.79968, 0.1979], [0.81634, 0.1791], [0.833, 0.162]]], "xt": [0, 0.416, 0.833], "yt": [0, 24], "xl": "t [ms]", "yl": "i [mA]", "fill": [[0, 0], [0.0, 24.0], [0.01666, 21.717], [0.03332, 19.6511], [0.04998, 17.7818], [0.06664, 16.0903], [0.0833, 14.5596], [0.09996, 13.1746], [0.11662, 11.9214], [0.13328, 10.7873], [0.14994, 9.7612], [0.1666, 8.8326], [0.18326, 7.9924], [0.19992, 7.2321], [0.21658, 6.5442], [0.23324, 5.9216], [0.2499, 5.3583], [0.26656, 4.8486], [0.28322, 4.3874], [0.29988, 3.97], [0.31654, 3.5924], [0.3332, 3.2506], [0.34986, 2.9414], [0.36652, 2.6616], [0.38318, 2.4084], [0.39984, 2.1793], [0.4165, 1.972], [0.43316, 1.7844], [0.44982, 1.6147], [0.46648, 1.4611], [0.48314, 1.3221], [0.4998, 1.1963], [0.51646, 1.0825], [0.53312, 0.9795], [0.54978, 0.8864], [0.56644, 0.802], [0.5831, 0.7258], [0.59976, 0.6567], [0.61642, 0.5942], [0.63308, 0.5377], [0.64974, 0.4866], [0.6664, 0.4403], [0.68306, 0.3984], [0.69972, 0.3605], [0.71638, 0.3262], [0.73304, 0.2952], [0.7497, 0.2671], [0.76636, 0.2417], [0.78302, 0.2187], [0.79968, 0.1979], [0.81634, 0.1791], [0.833, 0.162], [0.833, 0]]})}`,
  input: {kind: "num", accept: [4.0], unit: "µC", label: "Total charge"},
  steps: [
   [`Charge is the area under i(t)`, `q = ∫<sub>0</sub><sup>∞</sup> i dt. Convert mA to A.`,
    `<p>q = ∫<sub>0</sub><sup>∞</sup> 24×10<sup>−3</sup> e<sup>−6000t</sup> dt</p>`],
   [`Integrate`, `∫<sub>0</sub><sup>∞</sup> e<sup>−at</sup> dt = 1/a.`,
    `<p>q = 24×10<sup>−3</sup> / 6000 = 4 µC</p>`],
   [`Sanity check`, `Peak current × time constant.`,
    `<p>24 mA × 167 µs = <b>4 µC</b>: the same as a rectangle of height I and width 1/a.</p>`]
  ],
  answer: `<b>q = 4 µC</b>`
 },
 {
  variantOf: "L01-11",
  question: `<p>The current entering an element is shown (zero for t &lt; 0). How much net charge enters between 0 and 9 s?</p>${ENES205.plot({"alt": "Piecewise-linear current: (0 s, 0 mA), (1 s, 6 mA), (4 s, 6 mA), (6 s, 0 mA), (6 s, −3 mA), (9 s, −3 mA), (9 s, 0 mA)", "x": [0, 10], "y": [-4, 7.5], "lines": [[[0, 0], [1, 6], [4, 6], [6, 0], [6, -3], [9, -3], [9, 0]]], "xt": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "yt": [-3, 0, 6], "xl": "t [s]", "yl": "i [mA]", "fill": [[0, 0], [1, 6], [4, 6], [6, 0], [6, -3], [9, -3], [9, 0], [9, 0]]})}`,
  input: {kind: "num", accept: [18.0], unit: "mC", label: "Net charge"},
  steps: [
   [`Charge = area`, `mA × s = mC. Split the graph into triangles and rectangles.`,
    `<p>0–1 s (triangle): 3 mC<br>1–4 s (rectangle): 18 mC<br>4–6 s (triangle): 6 mC<br>6–9 s (rectangle): −9 mC</p>`],
   [`Add with signs`, `Area below the axis is negative charge.`,
    `<p>q = 3 + 18 + 6 − 9 = <b>18 mC</b></p>`]
  ],
  answer: `<b>q = 18 mC</b>`
 },
 {
  variantOf: "L01-12",
  question: `<p>The current entering an element is shown (zero for t &lt; 0, no charge stored at t = 0). What is the largest charge that has entered at any instant?</p>${ENES205.plot({"alt": "Piecewise-linear current: (0 s, 0 mA), (2 s, 10 mA), (4 s, 10 mA), (5 s, 0 mA), (5 s, −5 mA), (8 s, −5 mA), (8 s, 0 mA)", "x": [0, 9], "y": [-6, 11.5], "lines": [[[0, 0], [2, 10], [4, 10], [5, 0], [5, -5], [8, -5], [8, 0]]], "xt": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], "yt": [-5, 0, 10], "xl": "t [s]", "yl": "i [mA]", "fill": [[0, 0], [2, 10], [4, 10], [5, 0], [5, -5], [8, -5], [8, 0], [8, 0]]})}`,
  input: {kind: "num", accept: [35.0], unit: "mC", label: "Largest accumulated charge"},
  steps: [
   [`When is q(t) largest?`, `dq/dt = i. q grows while i &gt; 0 and falls once i &lt; 0.`,
    `<p>i changes sign at t = 5 s, so q peaks there.</p>`],
   [`Area up to that instant`, `Add the areas above the axis.`,
    `<p>0–2 s (triangle): 10 mC<br>2–4 s (rectangle): 20 mC<br>4–5 s (triangle): 5 mC</p>`],
   [`Result`, `Sum them.`,
    `<p>q<sub>max</sub> = 10 + 20 + 5 = <b>35 mC</b> at t = 5 s</p>`]
  ],
  answer: `<b>q<sub>max</sub> = 35 mC</b> (at t = 5 s)`
 },
 {
  variantOf: "L01-13",
  question: `<p>The charge that has entered terminal 1 is q(t) = 8(1 − e<sup>−250t</sup>) µC for t ≥ 0.</p>${ENES205.elem({"name": "", "v": "v", "i": "i = dq/dt"})}<p>Find the current at t = 2 ms.</p>`,
  input: {kind: "num", accept: [1.21306], unit: "mA", label: "i(2 ms)"},
  steps: [
   [`Differentiate`, `i = dq/dt; d/dt(1 − e<sup>−at</sup>) = a e<sup>−at</sup>.`,
    `<p>i = 8(250) e<sup>−250t</sup> µC/s = 2 e<sup>−250t</sup> mA</p>`],
   [`Evaluate`, `250 × 0.002 s = 0.5.`,
    `<p>i = 2 e<sup>−0.5</sup> = <b>1.21 mA</b></p>`]
  ],
  answer: `<b>i = 1.21 mA</b>`
 },
 {
  variantOf: "L01-14",
  question: `<p>For 0 ≤ t ≤ 6 s an element has v = 20 − 5t V and i = 2 A, with i entering the + terminal.</p>${ENES205.elem({"name": "", "v": "v(t)", "i": "2 A"})}<p>How much energy does the element absorb before it starts delivering power?</p>`,
  input: {kind: "num", accept: [80.0], unit: "J", label: "Energy absorbed"},
  steps: [
   [`Power`, `i enters +, so p = +vi.`,
    `<p>p = 2(20 − 5t) = 40 − 10t W</p>${ENES205.plot({"alt": "Power p(t) = 40 − 10t W, a straight line from 40 W at t = 0 to −20 W at t = 6 s", "x": [0, 6], "y": [-25, 45], "lines": [[[0, 40], [6, -20]]], "xt": [0, 1, 2, 3, 4, 5, 6], "yt": [0, 40], "xl": "t [s]", "yl": "p [W]"})}`],
   [`When does p change sign?`, `p &gt; 0 absorbs, p &lt; 0 delivers.`,
    `<p>p = 0 at t = 20/5 = 4 s</p>`],
   [`Energy = area under p(t)`, `A triangle from 0 to the zero crossing.`,
    `<p>w = ½(40 W)(4 s) = <b>80 J</b></p>`]
  ],
  answer: `<b>80 J</b> (absorbing until t = 4 s)`
 },
 {
  variantOf: "L01-15",
  question: `<p>For 0 ≤ t ≤ 7 s an element has v = 10 − 2t V and i = 4 A entering the + terminal.</p>${ENES205.plot({"alt": "Power p(t) = 40 − 8t W, a straight line from 40 W at t = 0 to −16 W at t = 7 s", "x": [0, 7], "y": [-21, 45], "lines": [[[0, 40], [7, -16]]], "xt": [0, 1, 2, 3, 4, 5, 6, 7], "yt": [0, 40], "xl": "t [s]", "yl": "p [W]"})}<p>Find the net energy absorbed from t = 0 to t = 7 s.</p>`,
  input: {kind: "num", accept: [84.0], unit: "J", label: "Net energy"},
  steps: [
   [`Power`, `p = +vi.`,
    `<p>p = 40 − 8t W</p>`],
   [`Integrate`, `∫(A − Bt) dt = At − Bt²/2.`,
    `<p>w = [40t − 4t²]<sub>0</sub><sup>7</sup> = 280 − 196 = <b>84 J</b></p>`],
   [`Interpret`, `The part after the zero crossing is returned.`,
    `<p>The element absorbs 100 J up to t = 5 s and returns 16 J afterwards.</p>`]
  ],
  answer: `<b>w = 84 J</b> net absorbed`
 },
 {
  variantOf: "L01-16",
  question: `<p>A 9 V battery supplies a steady 0.2 A for 5 h.</p>${ENES205.ckt({"w": 3.2, "h": 2.2, "alt": "9 V battery driving a load resistor; 0.2 A leaves the battery + terminal", "parts": [["V", 0, 0, 0, 2.2, "9 V", {"side": "l"}], ["w", 0, 0, 2.6, 0], ["R", 2.6, 0, 2.6, 2.2, "load"], ["w", 0, 2.2, 2.6, 2.2], ["arr", 0.6, -0.3, 1.6, -0.3, "0.2 A", "a"]]})}<p>How much energy does it deliver, in kJ?</p>`,
  input: {kind: "num", accept: [32.4], unit: "kJ", label: "Energy delivered"},
  steps: [
   [`Power`, `p = vi.`,
    `<p>p = 9 × 0.2 = 1.8 W</p>`],
   [`Energy`, `Constant power: w = p × t, with t in seconds.`,
    `<p>w = 1.8 W × 18000 s = <b>32.4 kJ</b></p>`],
   [`In kWh`, `1 kWh = 3.6 MJ.`,
    `<p>1.8 W × 5 h = 0.009 kWh</p>`]
  ],
  answer: `<b>32.4 kJ</b> (0.009 kWh)`
 },
 {
  variantOf: "L01-17",
  question: `<p>A 1500 W heater is left on for 3 h.</p>${ENES205.ckt({"w": 3.2, "h": 2.2, "alt": "120 V outlet driving a 1500 W heater", "parts": [["V", 0, 0, 0, 2.2, "120 V", {"side": "l"}], ["w", 0, 0, 2.6, 0], ["R", 2.6, 0, 2.6, 2.2, "heater, 1500 W"], ["w", 0, 2.2, 2.6, 2.2]]})}<p>How much energy does it use, in MJ?</p>`,
  input: {kind: "num", accept: [16.2], unit: "MJ", label: "Energy"},
  steps: [
   [`Energy in kWh`, `w = pt with p in kW and t in h.`,
    `<p>w = 1.5 kW × 3 h = 4.5 kWh</p>`],
   [`Convert`, `1 kWh = 1000 W × 3600 s = 3.6 MJ.`,
    `<p>w = 4.5 × 3.6 = <b>16.2 MJ</b></p>`]
  ],
  answer: `<b>16.2 MJ</b> (4.5 kWh)`
 },
 {
  variantOf: "L01-18",
  question: `<p>Five elements of one circuit are drawn with their reference directions (the + mark is on top). Which elements <b>deliver</b> power? Select all that apply.</p><div class="ckt-row">${ENES205.elem({"name": "a", "v": "v_a", "i": "i_a", "iDown": false})}${ENES205.elem({"name": "b", "v": "v_b", "i": "i_b", "iDown": true})}${ENES205.elem({"name": "c", "v": "v_c", "i": "i_c", "iDown": true})}${ENES205.elem({"name": "d", "v": "v_d", "i": "i_d", "iDown": false})}${ENES205.elem({"name": "e", "v": "v_e", "i": "i_e", "iDown": false})}</div><table><tr><th>Element</th><th>v (V)</th><th>i (A)</th></tr><tr><td>a</td><td>10</td><td>−3</td></tr><tr><td>b</td><td>−5</td><td>−2</td></tr><tr><td>c</td><td>−15</td><td>4</td></tr><tr><td>d</td><td>−10</td><td>4</td></tr><tr><td>e</td><td>4</td><td>5</td></tr></table>`,
  multi: true,
  choices: [`Element a`, `Element b`, `Element c`, `Element d`, `Element e`],
  correct: ["C", "E"],
  steps: [
   [`Pick each formula from the drawing`, `Ask only: does the i arrow enter the + terminal?`,
    `<p>a: i enters − → p = −vi = 30 W (absorbs)<br>b: i enters + → p = +vi = 10 W (absorbs)<br>c: i enters + → p = +vi = −60 W (delivers)<br>d: i enters − → p = −vi = 40 W (absorbs)<br>e: i enters − → p = −vi = −20 W (delivers)</p>`],
   [`Check the power balance`, `Σp = 0.`,
    `<p>30 + 10 − 60 + 40 − 20 = 0 ✔ (delivered 80 W = absorbed 80 W)</p>`]
  ],
  answer: `<b>c and e</b> deliver power`
 },
 {
  variantOf: "L01-19",
  question: `<p>An element has v = −9 V and i = −3 A with the references shown. What does it do?</p>${ENES205.elem({"name": "", "v": "−9 V", "i": "−3 A", "iDown": false})}`,
  choices: [`Delivers 27 W`, `Absorbs 27 W`, `Delivers 54 W`, `Neither: p = 0`],
  correct: ["A"],
  steps: [
   [`Does i enter the + terminal?`, `Look only at the drawing: the + mark is on top.`,
    `<p>The arrow points up into −: use p = −vi.</p>`],
   [`Substitute with signs`, `Keep the signs of the given values.`,
    `<p>p = −(−9)(−3) = −27 W</p>`],
   [`Interpret`, `p &gt; 0 absorbs, p &lt; 0 delivers.`,
    `<p><b>Delivers 27 W</b></p>`]
  ],
  answer: `<b>Delivers 27 W</b>`
 },
 {
  variantOf: "L01-20",
  question: `<p>Moving a charge of 1.5 mC from terminal 2 to terminal 1 of the element takes 45 mJ of energy.</p>${ENES205.elem({"name": "", "v": "v = ?", "i": "q = 1.5 mC"})}<p>What is the voltage v between the terminals?</p>`,
  input: {kind: "num", accept: [30.0], unit: "V", label: "v"},
  steps: [
   [`Definition`, `Voltage is energy per unit charge: v = dw/dq, 1 V = 1 J/C.`,
    `<p>v = w/q for a fixed voltage</p>`],
   [`Divide`, `The prefixes cancel when both are milli.`,
    `<p>v = 45 mJ / 1.5 mC = <b>30 V</b></p>`]
  ],
  answer: `<b>v = 30 V</b>`
 },
 {
  variantOf: "L01-21",
  question: `<p>A circuit is <i>lumped</i> when it is small compared with the wavelength of its signals. Find the wavelength λ = c/f of a 2.4 GHz signal (c = 3×10<sup>8</sup> m/s).</p>${ENES205.plot({"alt": "One wavelength of a sinusoid along a line: the pattern repeats after a distance λ", "x": [0, 1.1], "y": [-1.3, 1.3], "lines": [[[0.0, 0.0], [0.020833, 0.1305], [0.041667, 0.2588], [0.0625, 0.3827], [0.083333, 0.5], [0.104167, 0.6088], [0.125, 0.7071], [0.145833, 0.7934], [0.166667, 0.866], [0.1875, 0.9239], [0.208333, 0.9659], [0.229167, 0.9914], [0.25, 1.0], [0.270833, 0.9914], [0.291667, 0.9659], [0.3125, 0.9239], [0.333333, 0.866], [0.354167, 0.7934], [0.375, 0.7071], [0.395833, 0.6088], [0.416667, 0.5], [0.4375, 0.3827], [0.458333, 0.2588], [0.479167, 0.1305], [0.5, 0.0], [0.520833, -0.1305], [0.541667, -0.2588], [0.5625, -0.3827], [0.583333, -0.5], [0.604167, -0.6088], [0.625, -0.7071], [0.645833, -0.7934], [0.666667, -0.866], [0.6875, -0.9239], [0.708333, -0.9659], [0.729167, -0.9914], [0.75, -1.0], [0.770833, -0.9914], [0.791667, -0.9659], [0.8125, -0.9239], [0.833333, -0.866], [0.854167, -0.7934], [0.875, -0.7071], [0.895833, -0.6088], [0.916667, -0.5], [0.9375, -0.3827], [0.958333, -0.2588], [0.979167, -0.1305], [1.0, -0.0]]], "xt": [0, [1, "λ"]], "yt": [], "xl": "distance", "yl": "v"})}`,
  input: {kind: "num", accept: [12.5], unit: "cm", label: "λ"},
  steps: [
   [`Wavelength`, `λ = c/f.`,
    `<p>λ = 3×10<sup>8</sup> / 2.4×10<sup>9</sup> = 0.125 m</p>`],
   [`Convert`, `1 cm = 0.01 m.`,
    `<p>λ = <b>12.5 cm</b></p>`],
   [`Interpret`, `Compare with the size of the circuit.`,
    `<p>A circuit board several cm across is not small compared with 12.5 cm: at 2.4 GHz the lumped model breaks down.</p>`]
  ],
  answer: `<b>λ = 12.5 cm</b>`
 }
]);

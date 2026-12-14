/* Lecture 6: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(6, [
 {
  variantOf: "L06-1",
  question: `<p>A 50 mH inductor carries i = 0 for t &lt; 0 and i = 5t e<sup>−100t</sup> A for t ≥ 0.</p>
<p>(a) Find v(t). (b) Find the largest current, in mA.</p>${ENES205.figs.lc("L", "50 mH")}`,
  input: { kind: "num", accept: [18.39], unit: "mA", label: "i<sub>max</sub>" },
  steps: [
   [`Voltage`, `v = L di/dt; product rule.`, `<p>di/dt = 5(1 − 100t)e<sup>−100t</sup>, &nbsp; v = 0.25(1 − 100t)e<sup>−100t</sup> V</p>`],
   [`When is i largest?`, `Set di/dt = 0.`, `<p>1 − 100t = 0 ⇒ t = 10 ms</p>`],
   [`Peak value`, `Substitute t = 0.01 s.`, `<p>i<sub>max</sub> = 5(0.01)e<sup>−1</sup> = <b>18.4 mA</b></p>`]
  ],
  answer: `<b>i<sub>max</sub> ≈ 18.4 mA</b> at t = 10 ms`
 },
 {
  variantOf: "L06-2",
  question: `<p>A 0.2 H inductor has i(0) = 0 and v = 6 e<sup>−30t</sup> V for t ≥ 0. How much energy is stored in it as t → ∞?</p>${ENES205.figs.lc("L", "0.2 H")}`,
  input: { kind: "num", accept: [0.1], unit: "J", label: "w(∞)" },
  steps: [
   [`Integrate`, `i(t) = (1/L)∫<sub>0</sub><sup>t</sup> v dτ + i(0).`, `<p>i = (1/0.2)(6/30)(1 − e<sup>−30t</sup>) = 1 − e<sup>−30t</sup> A</p>`],
   [`Final current`, `t → ∞.`, `<p>i(∞) = 1 A</p>`],
   [`Stored energy`, `w = ½Li<sup>2</sup>.`, `<p>w = ½(0.2)(1)<sup>2</sup> = <b>0.1 J</b></p>`]
  ],
  answer: `<b>0.1 J</b>`
 },
 {
  variantOf: "L06-3",
  question: `<p>A 2 µF capacitor has v = 0 for t &lt; 0 and v = 50(1 − e<sup>−5000t</sup>) V for t ≥ 0. Find i(0<sup>+</sup>).</p>${ENES205.figs.lc("C", "2 µF")}`,
  input: { kind: "num", accept: [500], unit: "mA", label: "i(0<sup>+</sup>)" },
  steps: [
   [`Differentiate`, `i = C dv/dt.`, `<p>i = (2×10<sup>−6</sup>)(50)(5000)e<sup>−5000t</sup> = 0.5 e<sup>−5000t</sup> A</p>`],
   [`At t = 0⁺`, `The exponential is 1.`, `<p>i(0<sup>+</sup>) = <b>500 mA</b>; v(0<sup>+</sup>) = 0 ✔ (continuous)</p>`]
  ],
  answer: `<b>i(0<sup>+</sup>) = 500 mA</b>`
 },
 {
  variantOf: "L06-4",
  question: `<p>Just before t = 0, a capacitor has v<sub>C</sub>(0<sup>−</sup>) = 5 V and an inductor has i<sub>L</sub>(0<sup>−</sup>) = 0. Which expressions for t ≥ 0 are physically possible? Select all that apply.</p>`,
  multi: true,
  choices: [`v<sub>C</sub> = 5 e<sup>−100t</sup> V`, `v<sub>C</sub> = 10t e<sup>−100t</sup> V`,
            `i<sub>L</sub> = 3 e<sup>−200t</sup> A`, `i<sub>L</sub> = 1 − e<sup>−50t</sup> A`,
            `the capacitor current jumps from 0 to 1 A at t = 0`],
  correct: ["A", "D", "E"],
  steps: [
   [`Capacitor voltage`, `v<sub>C</sub>(0<sup>+</sup>) must be 5 V.`, `<p>A starts at 5 V ✔. B starts at 0: impossible.</p>`],
   [`Inductor current`, `i<sub>L</sub>(0<sup>+</sup>) must be 0.`, `<p>C starts at 3 A: impossible. D starts at 0 ✔.</p>`],
   [`Capacitor current`, `Which capacitor quantity may jump?`, `<p>E ✔: i<sub>C</sub> can jump; only v<sub>C</sub> must be continuous.</p>`]
  ],
  answer: `<b>A, D and E</b>`
 },
 {
  variantOf: "L06-5",
  question: `<p>An uncharged 0.5 µF capacitor receives the current pulse shown, then i = 0. What voltage is left on it?</p>${ENES205.figs.pulse(3, 2, "0.5 µF")}`,
  input: { kind: "num", accept: [12], unit: "V", label: "v" },
  steps: [
   [`Integral form`, `A constant current gives a ramp: v = I t / C.`, `<p>v = (0.003/0.5×10<sup>−6</sup>) t = 6000t V</p>`],
   [`At 2 ms`, `Then i = 0 and v holds.`, `<p>v = 6000(0.002) = <b>12 V</b></p>`]
  ],
  answer: `<b>12 V</b>`
 },
 {
  variantOf: "L06-6",
  question: `<p>Find L<sub>eq</sub> at a–b in (a), and C<sub>eq</sub> and the equivalent initial voltage v<sub>ab</sub>(0) in (b).</p>${ENES205.figs.lcNet("10 mH", "30 mH", "60 mH", "6 µF", "4 V", "1 µF", "2 µF", "3 V")}`,
  choices: [`30 mH · 2 µF · 7 V`, `100 mH · 9 µF · 7 V`, `30 mH · 9 µF · 1 V`, `8 mH · 2 µF · −1 V`],
  correct: ["A"],
  steps: [
   [`Inductors`, `Parallel: product over sum; series: add.`, `<p>30 ∥ 60 = 20 mH; &nbsp; L<sub>eq</sub> = 10 + 20 = 30 mH</p>`],
   [`Capacitors`, `Parallel: add; series: product over sum.`, `<p>1 + 2 = 3 µF; &nbsp; C<sub>eq</sub> = (6)(3)/9 = 2 µF</p>`],
   [`Initial voltage`, `Series voltages add (both + toward a).`, `<p>v<sub>ab</sub>(0) = 4 + 3 = 7 V</p>`]
  ],
  answer: `<b>L<sub>eq</sub> = 30 mH, C<sub>eq</sub> = 2 µF, v(0) = 7 V</b>`
 },
 {
  variantOf: "L06-7",
  question: `<p>Two coupled coils have L<sub>1</sub> = 18 mH, L<sub>2</sub> = 50 mH and k = 0.8. Find the stored energy when i<sub>1</sub> = 2 A and i<sub>2</sub> = 1 A, as shown. Note where the dot on coil 2 is.</p>${ENES205.figs.coupled("18 mH", "50 mH", "0.8", "bottom")}`,
  input: { kind: "num", accept: [13], unit: "mJ", label: "w" },
  steps: [
   [`Mutual inductance`, `M = k√(L<sub>1</sub>L<sub>2</sub>).`, `<p>M = 0.8√(18 × 50) = 0.8 × 30 = 24 mH</p>`],
   [`Sign of the mutual term`, `i<sub>1</sub> enters a dot; i<sub>2</sub> enters the undotted end of coil 2.`, `<p>One in, one out of the dots ⇒ −M i<sub>1</sub>i<sub>2</sub></p>`],
   [`Evaluate`, `Use henries.`, `<p>w = ½(0.018)(4) + ½(0.05)(1) − (0.024)(2)(1) = 0.036 + 0.025 − 0.048 = <b>13 mJ</b></p>`]
  ],
  answer: `<b>w = 13 mJ</b> (M = 24 mH)`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  variantOf: "L06-8",
  question: `<p>How much energy does a 470 µF capacitor store at 25 V?</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "Capacitor 470 µF: current i enters the + terminal of voltage 25 V", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["C", 0.6, 0, 0.6, 2.4, "470 µF", {"side": "l"}], ["pm", 1.15, 0.6, 1.15, 1.8, "25 V"], ["arr", 0.25, -0.15, 0.25, 0.35, "i", "l"]], "x0": -0.6, "scale": 0.85})}`,
  input: {kind: "num", accept: [146.875], unit: "mJ", label: "Stored energy"},
  steps: [
   [`Formula`, `w = ½Cv², C in farads.`,
    `<p>w = ½ × 470×10<sup>−6</sup> × 25²</p>`],
   [`Evaluate`, ``,
    `<p>w = 147 mJ = <b>147 mJ</b></p>`]
  ],
  answer: `<b>147 mJ</b>`
 },
 {
  variantOf: "L06-9",
  question: `<p>The current in a 5 mH inductor (passive sign convention) is shown. Find the inductor voltage for 3 &lt; t &lt; 4 ms.</p>${ENES205.plot({"alt": "Inductor current: (0 ms, 0 A), (1 ms, 3 A), (3 ms, 3 A), (4 ms, 0 A)", "x": [0, 5], "y": [-0.5, 3.75], "lines": [[[0, 0], [1, 3], [3, 3], [4, 0]]], "xt": [0, 1, 3, 4], "yt": [0, 3], "xl": "t [ms]", "yl": "i [A]"})}`,
  input: {kind: "num", accept: [-15.0], unit: "V", label: "v"},
  steps: [
   [`Slope of i(t)`, `di/dt on that straight segment.`,
    `<p>di/dt = (0 − 3) A / (1 ms) = −3000 A/s</p>`],
   [`v = L di/dt`, ``,
    `<p>v = 0.005 × −3000 = <b>−15 V</b></p>`],
   [`Where the current is flat`, `di/dt = 0 means v = 0: the inductor acts as a short for constant current.`,
    `<p>v = 0 on the flat part</p>`]
  ],
  answer: `<b>v = −15 V</b>`
 },
 {
  variantOf: "L06-10",
  question: `<p>A 0.5 H inductor with i(0) = 0 has v = 10e<sup>−50t</sup> V for t ≥ 0. What is the largest power it absorbs?</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "Inductor 0.5 H: current i enters the + terminal of voltage v", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["L", 0.6, 0, 0.6, 2.4, "0.5 H", {"side": "l"}], ["pm", 1.15, 0.6, 1.15, 1.8, "v"], ["arr", 0.25, -0.15, 0.25, 0.35, "i", "l"]], "x0": -0.6, "scale": 0.85})}`,
  input: {kind: "num", accept: [1.0], unit: "W", label: "p<sub>max</sub>"},
  steps: [
   [`Current`, `i = (1/L)∫v dt + i(0).`,
    `<p>i = (1/0.5)(10/50)(1 − e<sup>−50t</sup>) = 0.4(1 − e<sup>−50t</sup>) A</p>`],
   [`Power`, `Let x = e<sup>−50t</sup>.`,
    `<p>p = vi = 4 x(1 − x) W</p>`],
   [`Maximize`, `x(1 − x) peaks at x = ½.`,
    `<p>t = ln2/50 = 13.9 ms, p<sub>max</sub> = 4 × ¼ = <b>1 W</b></p>`]
  ],
  answer: `<b>p<sub>max</sub> = 1 W</b>`
 },
 {
  variantOf: "L06-11",
  question: `<p>A 0.25 H inductor with i(0) = 0 has v = 30e<sup>−40t</sup> V for t ≥ 0. How much energy is stored as t → ∞?</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "Inductor 0.25 H: current i enters the + terminal of voltage v", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["L", 0.6, 0, 0.6, 2.4, "0.25 H", {"side": "l"}], ["pm", 1.15, 0.6, 1.15, 1.8, "v"], ["arr", 0.25, -0.15, 0.25, 0.35, "i", "l"]], "x0": -0.6, "scale": 0.85})}`,
  input: {kind: "num", accept: [1.125], unit: "J", label: "w(∞)"},
  steps: [
   [`Final current`, `i(∞) = (1/L)∫<sub>0</sub><sup>∞</sup> v dt.`,
    `<p>i(∞) = (1/0.25)(30/40) = 3 A</p>`],
   [`Energy`, `w = ½Li².`,
    `<p>w = ½(0.25)(3)² = <b>1.12 J</b>, stored for good once v = 0.</p>`]
  ],
  answer: `<b>1.12 J</b>`
 },
 {
  variantOf: "L06-12",
  question: `<p>An uncharged 0.5 µF capacitor receives the current pulse shown (i enters its + terminal). Find v at t = 25 µs.</p>${ENES205.plot({"alt": "Triangular current pulse: rises linearly from 0 to 0.2 A at t = 25 µs, falls back to 0 at 50 µs", "x": [0, 75], "y": [0, 0.26], "lines": [[[0, 0], [25, 0.2], [50, 0], [75, 0]]], "xt": [0, 25, 50], "yt": [0, 0.2], "xl": "t [µs]", "yl": "i [A]", "fill": [[0, 0], [25, 0.2], [25, 0]]})}`,
  input: {kind: "num", accept: [5.0], unit: "V", label: "v(25 µs)"},
  steps: [
   [`Charge delivered`, `q = area under i(t) up to that instant (the shaded triangle).`,
    `<p>q = ½(0.2 A)(25 µs) = 2.5 µC</p>`],
   [`Voltage`, `v = q/C + v(0), v(0) = 0.`,
    `<p>v = 2.5 µC / 0.5 µF = <b>5 V</b></p>`],
   [`At the end of the pulse`, `Twice the area.`,
    `<p>v(50 µs) = 10 V, then constant: the capacitor keeps its charge.</p>`]
  ],
  answer: `<b>v = 5 V</b>`
 },
 {
  variantOf: "L06-13",
  question: `<p>A 4.7 µF capacitor has v = 0 for t &lt; 0 and v = 12(1 − e<sup>−2000t</sup>) V for t ≥ 0. Find i(0<sup>+</sup>).</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "Capacitor 4.7 µF: current i enters the + terminal of voltage v", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["C", 0.6, 0, 0.6, 2.4, "4.7 µF", {"side": "l"}], ["pm", 1.15, 0.6, 1.15, 1.8, "v"], ["arr", 0.25, -0.15, 0.25, 0.35, "i", "l"]], "x0": -0.6, "scale": 0.85})}`,
  input: {kind: "num", accept: [112.8], unit: "mA", label: "i(0<sup>+</sup>)"},
  steps: [
   [`Differentiate`, `i = C dv/dt.`,
    `<p>i = 4.7×10<sup>−6</sup> × 12 × 2000 e<sup>−2000t</sup> = 0.113 e<sup>−2000t</sup> A</p>`],
   [`At 0<sup>+</sup>`, ``,
    `<p>i(0<sup>+</sup>) = <b>113 mA</b>, while i(0<sup>−</sup>) = 0</p>`],
   [`Is that allowed?`, `Only the capacitor voltage must be continuous.`,
    `<p>Yes: v(0<sup>+</sup>) = 0 = v(0<sup>−</sup>), and a capacitor's current may jump.</p>`]
  ],
  answer: `<b>113 mA</b>`
 },
 {
  variantOf: "L06-14",
  question: `<p>Just before t = 0 a capacitor has v(0<sup>−</sup>) = 5 V. Which of these could be its voltage for t ≥ 0? Select all that apply.</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "Capacitor C: current i enters the + terminal of voltage v", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["C", 0.6, 0, 0.6, 2.4, "C", {"side": "l"}], ["pm", 1.15, 0.6, 1.15, 1.8, "v"], ["arr", 0.25, -0.15, 0.25, 0.35, "i", "l"]], "x0": -0.6, "scale": 0.85})}`,
  multi: true,
  choices: [`5e<sup>−100t</sup> V`, `5t e<sup>−100t</sup> V`, `10 − 5e<sup>−100t</sup> V`, `5 cos 100t V`],
  correct: ["A", "C", "D"],
  steps: [
   [`The rule`, `A capacitor voltage cannot jump (that would need infinite current).`,
    `<p>Any valid v(t) must start at v(0<sup>+</sup>) = 5 V.</p>`],
   [`Evaluate each at t = 0`, ``,
    `<p>A: v(0<sup>+</sup>) = 5 V ✔<br>B: v(0<sup>+</sup>) = 0 ✘<br>C: v(0<sup>+</sup>) = 5 V ✔<br>D: v(0<sup>+</sup>) = 5 V ✔</p>`]
  ],
  answer: `<b>A, C and D</b>`
 },
 {
  variantOf: "L06-15",
  question: `<p>Find the equivalent inductance seen from a, b.</p>${ENES205.ckt({"w": 3.8, "h": 2.2, "alt": "25 mH from terminal a along the top to a node; 30 mH and 60 mH in parallel from that node to the bottom rail (terminal b)", "parts": [["term", 0, 0, "a", "l"], ["L", 0, 0, 2, 0, "25 mH"], ["dot", 2, 0], ["L", 2, 0, 2, 2.2, "30 mH", {"side": "l"}], ["w", 2, 0, 3.6, 0], ["L", 3.6, 0, 3.6, 2.2, "60 mH"], ["w", 0, 2.2, 3.6, 2.2], ["dot", 2, 2.2], ["term", 0, 2.2, "b", "l"]]})}`,
  input: {kind: "num", accept: [45.0], unit: "mH", label: "L<sub>eq</sub>"},
  steps: [
   [`Parallel pair`, `Like resistors: product over sum.`,
    `<p>30 ∥ 60 = 1800/90 = 20 mH</p>`],
   [`Series`, `Inductances in series add.`,
    `<p>L<sub>eq</sub> = 25 + 20 = <b>45 mH</b></p>`]
  ],
  answer: `<b>45 mH</b>`
 },
 {
  variantOf: "L06-16",
  question: `<p>Find the equivalent capacitance seen from a, b.</p>${ENES205.ckt({"w": 3.8, "h": 2.2, "alt": "10 µF from terminal a along the top to a node; 12 µF and 3 µF in parallel from that node to the bottom rail (terminal b)", "parts": [["term", 0, 0, "a", "l"], ["C", 0, 0, 2, 0, "10 µF"], ["dot", 2, 0], ["C", 2, 0, 2, 2.2, "12 µF", {"side": "l"}], ["w", 2, 0, 3.6, 0], ["C", 3.6, 0, 3.6, 2.2, "3 µF"], ["w", 0, 2.2, 3.6, 2.2], ["dot", 2, 2.2], ["term", 0, 2.2, "b", "l"]]})}`,
  input: {kind: "num", accept: [6.0], unit: "µF", label: "C<sub>eq</sub>"},
  steps: [
   [`Parallel capacitors add`, `Opposite of resistors.`,
    `<p>12 + 3 = 15 µF</p>`],
   [`Series: product over sum`, ``,
    `<p>C<sub>eq</sub> = 10·15/(10 + 15) = <b>6 µF</b></p>`]
  ],
  answer: `<b>6 µF</b>`
 },
 {
  variantOf: "L06-17",
  question: `<p>The two inductors carry the currents shown at t = 0. How much energy is stored in them in total?</p>${ENES205.ckt({"w": 3.2, "h": 2.2, "alt": "30 mH carrying 1 A downward in parallel with 60 mH carrying 3 A downward", "parts": [["L", 0.8, 0, 0.8, 2.2, "30 mH", {"side": "l"}], ["L", 3.6, 0, 3.6, 2.2, "60 mH", {"side": "l"}], ["w", 0.8, 0, 3.6, 0], ["w", 0.8, 2.2, 3.6, 2.2], ["arr", 1.15, 0.35, 1.15, 0.85, "1 A", "r"], ["arr", 3.95, 0.35, 3.95, 0.85, "3 A", "r"]]})}`,
  input: {kind: "num", accept: [285.0], unit: "mJ", label: "Total energy"},
  steps: [
   [`Energy of each`, `w = ½Li²: the sign of i does not matter.`,
    `<p>½(0.03)(1)² = 15 mJ<br>½(0.06)(3)² = 270 mJ</p>`],
   [`Add`, ``,
    `<p>w = <b>285 mJ</b></p>`]
  ],
  answer: `<b>285 mJ</b>`
 },
 {
  variantOf: "L06-18",
  question: `<p>Find the coupling coefficient k.</p>${ENES205.ckt({"w": 3.4, "h": 2.4, "alt": "Two magnetically coupled coils L_1 = 20 mH and L_2 = 80 mH with mutual inductance M = 32 mH; L_1 has its dot at the top; L_2 has its dot at the top", "parts": [["L", 0.4, 0, 0.4, 2.4, "L_1 = 20 mH", {"side": "l", "dot": 1, "dotSide": "r"}], ["L", 3, 0, 3, 2.4, "L_2 = 80 mH", {"side": "r", "dot": 1, "dotSide": "b"}], ["t", 1.7, 1.2, "M = 32 mH"], ["term", 0.4, 0, ""], ["term", 0.4, 2.4, ""], ["term", 3, 0, ""], ["term", 3, 2.4, ""]], "x0": -0.8, "scale": 0.9})}`,
  input: {kind: "num", accept: [0.8], unit: "", label: "k", help: "k is dimensionless"},
  steps: [
   [`Formula`, `M = k√(L<sub>1</sub>L<sub>2</sub>).`,
    `<p>√(20 × 80) = 40 mH</p>`],
   [`Solve for k`, `0 ≤ k ≤ 1.`,
    `<p>k = 32/40 = <b>0.8</b></p>`]
  ],
  answer: `<b>k = 0.8</b>`
 },
 {
  variantOf: "L06-19",
  question: `<p>L<sub>1</sub> = 9 mH, L<sub>2</sub> = 16 mH and k = 0.75. Find M.</p>${ENES205.ckt({"w": 3.4, "h": 2.4, "alt": "Two magnetically coupled coils L_1 = 9 mH and L_2 = 16 mH with mutual inductance M = M; L_1 has its dot at the top; L_2 has its dot at the top", "parts": [["L", 0.4, 0, 0.4, 2.4, "L_1 = 9 mH", {"side": "l", "dot": 1, "dotSide": "r"}], ["L", 3, 0, 3, 2.4, "L_2 = 16 mH", {"side": "r", "dot": 1, "dotSide": "b"}], ["t", 1.7, 1.2, "M = M"], ["term", 0.4, 0, ""], ["term", 0.4, 2.4, ""], ["term", 3, 0, ""], ["term", 3, 2.4, ""]], "x0": -0.8, "scale": 0.9})}`,
  input: {kind: "num", accept: [9.0], unit: "mH", label: "M"},
  steps: [
   [`Formula`, `M = k√(L<sub>1</sub>L<sub>2</sub>).`,
    `<p>√(9 × 16) = 12 mH</p>`],
   [`Multiply`, ``,
    `<p>M = 0.75 × 12 = <b>9 mH</b>; the most possible (k = 1) is 12 mH.</p>`]
  ],
  answer: `<b>M = 9 mH</b>`
 },
 {
  variantOf: "L06-20",
  question: `<p>i<sub>1</sub> = 5 A enters the dotted terminal of L<sub>1</sub>, but i<sub>2</sub> = 1 A <b>leaves</b> the dotted terminal of L<sub>2</sub>. Find the stored energy.</p>${ENES205.ckt({"w": 3.4, "h": 2.4, "alt": "Two magnetically coupled coils L_1 = 20 mH and L_2 = 80 mH with mutual inductance M = 32 mH; L_1 has its dot at the top; L_2 has its dot at the top", "parts": [["L", 0.4, 0, 0.4, 2.4, "L_1 = 20 mH", {"side": "l", "dot": 1, "dotSide": "r"}], ["L", 3, 0, 3, 2.4, "L_2 = 80 mH", {"side": "r", "dot": 1, "dotSide": "b"}], ["t", 1.7, 1.2, "M = 32 mH"], ["term", 0.4, 0, ""], ["term", 0.4, 2.4, ""], ["term", 3, 0, ""], ["term", 3, 2.4, ""]], "x0": -0.8, "scale": 0.9})}`,
  input: {kind: "num", accept: [0.13], unit: "J", label: "Stored energy"},
  steps: [
   [`Self terms`, `½L<sub>1</sub>i<sub>1</sub>² and ½L<sub>2</sub>i<sub>2</sub>².`,
    `<p>0.25 J + 0.04 J</p>`],
   [`Mutual term sign`, `+M i<sub>1</sub>i<sub>2</sub> when both currents enter (or both leave) dots; − otherwise.`,
    `<p>One enters, one leaves: −M i<sub>1</sub>i<sub>2</sub> = −0.16 J</p>`],
   [`Total`, ``,
    `<p>w = 0.25 + 0.04 − 0.16 = <b>0.13 J</b> (it would be 0.45 J with both entering dots)</p>`]
  ],
  answer: `<b>0.13 J</b>`
 },
 {
  variantOf: "L06-21",
  question: `<p>In the KVL equation for mesh 1 (summing voltage drops clockwise), what is the mutual-inductance term?</p>${ENES205.ckt({"w": 5, "h": 2.4, "alt": "Mesh 1: source v_g, R_1 along the top, coil L_1 down its right side (dot at the top). Mesh 2: coil L_2 down its left side (dot at the bottom), R_2 along the top and down the right. M couples the coils. Both mesh currents are clockwise", "parts": [["V", 0, 0, 0, 2.4, "v_g", {"side": "l"}], ["R", 0, 0, 2, 0, "R_1"], ["L", 2, 0, 2, 2.4, "L_1", {"side": "l", "dot": 1, "dotSide": "r"}], ["w", 0, 2.4, 2, 2.4], ["L", 3, 0, 3, 2.4, "L_2", {"side": "r", "dot": 2, "dotSide": "b"}], ["R", 3, 0, 5, 0, "R_2"], ["w", 5, 0, 5, 2.4], ["w", 3, 2.4, 5, 2.4], ["t", 2.5, -0.3, "M"], ["mesh", 1, 1.2, "i_1"], ["mesh", 4.1, 1.2, "i_2"]]})}`,
  choices: [`+M di<sub>2</sub>/dt`, `−M di<sub>2</sub>/dt`, `+M di<sub>1</sub>/dt`, `−M di<sub>1</sub>/dt`],
  correct: ["A"],
  steps: [
   [`Which current induces the voltage in L<sub>1</sub>?`, `The mutual term in coil 1 comes from the current in coil 2.`,
    `<p>It involves di<sub>2</sub>/dt.</p>`],
   [`Where is its + mark?`, `Current entering a dot makes + at the other coil's dot; entering an undotted end makes + at the undotted end.`,
    `<p>i<sub>2</sub> flows up through L<sub>2</sub>, entering at the bottom, which is dotted: the induced + in L<sub>1</sub> is at its dot (top).</p>`],
   [`Sign in mesh 1`, `+ if i<sub>1</sub> enters L<sub>1</sub> at that + mark.`,
    `<p>i<sub>1</sub> enters L<sub>1</sub> at the top, so the term is <b>+M di<sub>2</sub>/dt</b>.</p>`]
  ],
  answer: `<b>+M di<sub>2</sub>/dt</b>`
 }
]);

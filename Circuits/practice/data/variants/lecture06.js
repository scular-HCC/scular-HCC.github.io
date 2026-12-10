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
 }
]);

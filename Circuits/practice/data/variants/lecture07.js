/* Lecture 7: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(7, [
 {
  variantOf: "L07-1",
  question: `<p>The switch has been closed a long time and opens at t = 0. Find the inductor current i at t = 40 ms.</p>${ENES205.figs.nat("L", "40 V", "8 Ω", "0.5 H", "25 Ω")}`,
  input: { kind: "num", accept: [0.6767], unit: "A", label: "i(40 ms)" },
  steps: [
   [`Initial current`, `Before t = 0 the inductor is a short (and shorts the 25 Ω).`, `<p>I<sub>0</sub> = 40/8 = 5 A</p>`],
   [`Time constant`, `Only L and the 25 Ω remain: τ = L/R.`, `<p>τ = 0.5/25 = 20 ms</p>`],
   [`Evaluate`, `i = I<sub>0</sub>e<sup>−t/τ</sup>; 40 ms is 2τ.`, `<p>i(40 ms) = 5e<sup>−2</sup> = <b>0.677 A</b></p>`]
  ],
  answer: `<b>i(40 ms) ≈ 0.677 A</b>`
 },
 {
  variantOf: "L07-2",
  question: `<p>The switch has been closed a long time and opens at t = 0. When does the capacitor voltage v reach 20 V?</p>${ENES205.figs.nat("C", "120 V", "30 kΩ", "4 µF", "60 kΩ")}`,
  input: { kind: "num", accept: [0.3327], unit: "s", label: "t" },
  steps: [
   [`Initial voltage`, `C is open in dc steady state: a divider.`, `<p>V<sub>0</sub> = 60/90 × 120 = 80 V</p>`],
   [`Time constant`, `C discharges through the 60 kΩ only.`, `<p>τ = (60 k)(4 µ) = 0.24 s</p>`],
   [`Solve`, `80e<sup>−t/τ</sup> = 20.`, `<p>t = 0.24 ln 4 = <b>0.333 s</b></p>`]
  ],
  answer: `<b>t ≈ 0.333 s</b>`
 },
 {
  variantOf: "L07-3",
  question: `<p>The switch closes at t = 0; just before, the capacitor holds −12 V. When does the capacitor voltage v cross zero?</p>${ENES205.figs.rcStep("30 V", "10 kΩ", "15 kΩ", "2 µF", "−12 V")}`,
  input: { kind: "num", accept: [6.13], unit: "ms", label: "t" },
  steps: [
   [`Initial value`, `v<sub>C</sub> is continuous.`, `<p>v(0<sup>+</sup>) = −12 V</p>`],
   [`Thévenin seen by C`, `Divider and 10 ∥ 15.`, `<p>V<sub>Th</sub> = 15/25 × 30 = 18 V, &nbsp; R<sub>Th</sub> = 6 kΩ</p>`],
   [`Final value and τ`, `τ = R<sub>Th</sub>C.`, `<p>v<sub>f</sub> = 18 V, &nbsp; τ = (6 k)(2 µ) = 12 ms</p>`],
   [`General solution`, `x<sub>f</sub> + (x<sub>0</sub> − x<sub>f</sub>)e<sup>−t/τ</sup>.`, `<p>v(t) = 18 − 30e<sup>−t/0.012</sup> V</p>`],
   [`Zero crossing`, `Set v = 0.`, `<p>t = 0.012 ln(30/18) = <b>6.13 ms</b></p>`]
  ],
  answer: `<b>t ≈ 6.13 ms</b>`
 },
 {
  variantOf: "L07-4",
  question: `<p>The inductor has no initial current when the switch closes at t = 0. Find i at t = 25 ms.</p>${ENES205.figs.rlStep("48 V", "12 Ω", "24 Ω", "0.4 H")}`,
  input: { kind: "num", accept: [1.574], unit: "A", label: "i(25 ms)" },
  steps: [
   [`Thévenin seen by L`, `Divider for V<sub>Th</sub>; 12 ∥ 24 for R<sub>Th</sub>.`, `<p>V<sub>Th</sub> = 24/36 × 48 = 32 V, &nbsp; R<sub>Th</sub> = 8 Ω</p>`],
   [`Final value and τ`, `L is a short in dc steady state.`, `<p>i<sub>f</sub> = 32/8 = 4 A, &nbsp; τ = 0.4/8 = 50 ms</p>`],
   [`Evaluate`, `i = 4(1 − e<sup>−t/τ</sup>).`, `<p>i(25 ms) = 4(1 − e<sup>−0.5</sup>) = <b>1.57 A</b></p>`]
  ],
  answer: `<b>i(25 ms) ≈ 1.57 A</b>`
 },
 {
  variantOf: "L07-5",
  question: `<p>The capacitor is uncharged when the switch closes. How long until v reaches 95% of its final value?</p>${ENES205.figs.rcCharge("5 kΩ", "4 µF")}`,
  input: { kind: "num", accept: [59.91], unit: "ms", label: "t<sub>95%</sub>" },
  steps: [
   [`Time constant`, `τ = R<sub>Th</sub>C.`, `<p>τ = (5 k)(4 µ) = 20 ms</p>`],
   [`Step from rest`, `e<sup>−t/τ</sup> = 0.05.`, `<p>t = τ ln 20 = 3.0τ</p>`],
   [`Evaluate`, `Multiply.`, `<p>t = 2.996 × 20 ms = <b>59.9 ms</b></p>`]
  ],
  answer: `<b>t ≈ 59.9 ms</b> (3τ)`
 },
 {
  variantOf: "L07-6",
  question: `<p>The inductor is at rest. S<sub>1</sub> closes at t = 0 and the bypass switch across the 12 Ω opens at t = 25 ms. Find i at t = 50 ms.</p>${ENES205.figs.seq("36 V", "6 Ω", "12 Ω", "0.3 H", "25 ms")}`,
  input: { kind: "num", accept: [2.081], unit: "A", label: "i(50 ms)" },
  steps: [
   [`Interval 1: 0 ≤ t ≤ 25 ms`, `Only the 6 Ω is in the loop.`, `<p>τ<sub>1</sub> = 0.3/6 = 50 ms, i<sub>f</sub> = 6 A: i = 6(1 − e<sup>−20t</sup>) A</p>`],
   [`Carry over`, `i<sub>L</sub> is continuous at 25 ms.`, `<p>i(25 ms) = 6(1 − e<sup>−0.5</sup>) = 2.36 A</p>`],
   [`Interval 2: t ≥ 25 ms`, `Now 6 + 12 = 18 Ω.`, `<p>τ<sub>2</sub> = 0.3/18 = 16.7 ms, i<sub>f</sub> = 2 A<br>i = 2 + 0.36e<sup>−(t − 0.025)/0.0167</sup> A</p>`],
   [`Evaluate at 50 ms`, `25 ms is 1.5τ<sub>2</sub>.`, `<p>i = 2 + 0.36e<sup>−1.5</sup> = <b>2.08 A</b></p>`]
  ],
  answer: `<b>i(50 ms) ≈ 2.08 A</b>`
 },
 {
  variantOf: "L07-7",
  question: `<p>The integrator starts with v<sub>o</sub>(0) = 0 and the input is a constant +0.5 V from t = 0. When does the output saturate?</p>${ENES205.figs.integ("250 kΩ", "0.4 µF", "0.5 V", "±10 V")}`,
  input: { kind: "num", accept: [2], unit: "s", label: "t<sub>sat</sub>" },
  steps: [
   [`Scale factor`, `1/R<sub>s</sub>C<sub>f</sub>.`, `<p>1/[(250 k)(0.4 µ)] = 10 s<sup>−1</sup></p>`],
   [`Ramp`, `v<sub>o</sub> = −(1/R<sub>s</sub>C<sub>f</sub>) v<sub>s</sub> t.`, `<p>v<sub>o</sub> = −10(0.5)t = −5t V (ramps down)</p>`],
   [`Saturation`, `It stops at −10 V.`, `<p>−5t = −10 ⇒ t = <b>2 s</b></p>`]
  ],
  answer: `<b>t = 2 s</b>`
 },
 {
  variantOf: "L07-8",
  question: `<p>Which statements are true? Select all that apply.</p>`,
  multi: true,
  choices: [`A 50 mH inductor with R<sub>Th</sub> = 25 Ω has τ = 2 ms.`,
            `After one time constant, a step response has covered about 63% of its change.`,
            `In an RL circuit the inductor voltage is continuous at a switching instant.`,
            `For an RC circuit, τ = C/R<sub>Th</sub>.`,
            `After 2τ, about 37% of a natural response remains.`],
  correct: ["A", "B"],
  steps: [
   [`Time constants`, `RL: τ = L/R<sub>Th</sub>; RC: τ = R<sub>Th</sub>C.`, `<p>A ✔ (0.05/25 = 2 ms). D is false.</p>`],
   [`How far along`, `1 − e<sup>−1</sup> ≈ 0.632; e<sup>−2</sup> ≈ 0.135.`, `<p>B ✔. E is false (13.5% remains; 37% is after 1τ).</p>`],
   [`Continuity`, `Which inductor quantity cannot jump?`, `<p>C is false: the inductor <b>current</b> is continuous; its voltage can jump.</p>`]
  ],
  answer: `<b>A and B</b>`
 }
]);

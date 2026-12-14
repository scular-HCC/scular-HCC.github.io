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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  variantOf: "L07-9",
  question: `<p>Find the time constant of this circuit after the switch closes.</p>${ENES205.figs.rcCharge("47 kΩ", "100 nF")}`,
  input: {kind: "num", accept: [4.7], unit: "ms", label: "τ"},
  steps: [
   [`Formula`, `τ = R<sub>Th</sub>C, with R in Ω and C in F.`,
    `<p>τ = 47000 × 0.1×10<sup>−6</sup></p>`],
   [`Evaluate`, `kΩ × µF = ms.`,
    `<p>τ = <b>4.7 ms</b>; the transient is essentially over after 5τ = 23.5 ms.</p>`]
  ],
  answer: `<b>τ = 4.7 ms</b>`
 },
 {
  variantOf: "L07-10",
  question: `<p>After 2 time constants, what percentage of a natural response remains?</p>${ENES205.plot({"alt": "Natural response x/x_0 = e^(−t/τ) from 1 at t = 0, decaying toward 0 by 5τ", "x": [0, 5], "y": [0, 1.15], "lines": [[[0.0, 1.0], [0.1, 0.9048], [0.2, 0.8187], [0.3, 0.7408], [0.4, 0.6703], [0.5, 0.6065], [0.6, 0.5488], [0.7, 0.4966], [0.8, 0.4493], [0.9, 0.4066], [1.0, 0.3679], [1.1, 0.3329], [1.2, 0.3012], [1.3, 0.2725], [1.4, 0.2466], [1.5, 0.2231], [1.6, 0.2019], [1.7, 0.1827], [1.8, 0.1653], [1.9, 0.1496], [2.0, 0.1353], [2.1, 0.1225], [2.2, 0.1108], [2.3, 0.1003], [2.4, 0.0907], [2.5, 0.0821], [2.6, 0.0743], [2.7, 0.0672], [2.8, 0.0608], [2.9, 0.055], [3.0, 0.0498], [3.1, 0.045], [3.2, 0.0408], [3.3, 0.0369], [3.4, 0.0334], [3.5, 0.0302], [3.6, 0.0273], [3.7, 0.0247], [3.8, 0.0224], [3.9, 0.0202], [4.0, 0.0183], [4.1, 0.0166], [4.2, 0.015], [4.3, 0.0136], [4.4, 0.0123], [4.5, 0.0111], [4.6, 0.0101], [4.7, 0.0091], [4.8, 0.0082], [4.9, 0.0074], [5.0, 0.0067]]], "xt": [0, [1, "τ"], [2, "2τ"], [3, "3τ"], [4, "4τ"], [5, "5τ"]], "yt": [0, 1], "xl": "t", "yl": "x/x_0", "marks": [[2, 0.1353, "2τ"]]})}`,
  input: {kind: "num", accept: [13.5335], unit: "%", label: "Remaining"},
  steps: [
   [`Natural response`, `x(t) = x<sub>0</sub>e<sup>−t/τ</sup>.`,
    `<p>x/x<sub>0</sub> = e<sup>−2</sup></p>`],
   [`Evaluate`, ``,
    `<p>e<sup>−2</sup> = 0.135 ⇒ <b>13.5%</b> remains</p>`]
  ],
  answer: `<b>13.5%</b>`
 },
 {
  variantOf: "L07-11",
  question: `<p>The switch has been closed a long time and opens at t = 0. What is the magnitude of the voltage across the 15 Ω resistor just after the switch opens?</p>${ENES205.figs.nat("L", "18 V", "3 Ω", "0.2 H", "15 Ω")}`,
  input: {kind: "num", accept: [90.0], unit: "V", label: "|v(0<sup>+</sup>)|"},
  steps: [
   [`Before switching`, `dc steady state: the inductor is a short and also shorts the resistor across it.`,
    `<p>I<sub>0</sub> = 18/3 = 6 A</p>`],
   [`Just after`, `i<sub>L</sub> is continuous; it must now flow through the resistor.`,
    `<p>|v(0<sup>+</sup>)| = 15 × 6 = <b>90 V</b></p>`],
   [`Interpret`, `The resistor voltage jumps, and it can be far larger than the source voltage.`,
    `<p>90 V from a 18 V supply: this is why switches across inductors spark.</p>`]
  ],
  answer: `<b>90 V</b>`
 },
 {
  variantOf: "L07-12",
  question: `<p>The switch has been closed a long time and opens at t = 0. How much energy does the 10 Ω resistor absorb during the first time constant?</p>${ENES205.figs.nat("L", "12 V", "3 Ω", "0.25 H", "10 Ω")}`,
  input: {kind: "num", accept: [1.72933], unit: "J", label: "Energy in the first τ"},
  steps: [
   [`Initial current and τ`, `Before: the inductor shorts the resistor. After: L and R alone.`,
    `<p>I<sub>0</sub> = 4 A, τ = 0.25/10 = 25 ms</p>`],
   [`Energy available`, `All of ½LI<sub>0</sub>² ends up in the resistor.`,
    `<p>w<sub>total</sub> = ½(0.25)(4)² = 2 J</p>`],
   [`First time constant`, `p = Ri², and i² decays with τ/2, so w(t) = w<sub>total</sub>(1 − e<sup>−2t/τ</sup>).`,
    `<p>w(τ) = 2(1 − e<sup>−2</sup>) = <b>1.73 J</b> (86.5%)</p>`]
  ],
  answer: `<b>1.73 J</b>`
 },
 {
  variantOf: "L07-13",
  question: `<p>The switch has been closed a long time and opens at t = 0. How much energy does the capacitor release into the 80 kΩ resistor?</p>${ENES205.figs.nat("C", "100 V", "20 kΩ", "2 µF", "80 kΩ")}`,
  input: {kind: "num", accept: [6.4], unit: "mJ", label: "Energy released"},
  steps: [
   [`Initial voltage`, `dc steady state: the capacitor is open, so the resistors form a divider.`,
    `<p>V<sub>0</sub> = 80000/(20000 + 80000) × 100 = 80 V</p>`],
   [`Energy`, `All of ½CV<sub>0</sub>² is dissipated as v decays to 0.`,
    `<p>w = ½(2 µF)(80)² = <b>6.4 mJ</b></p>`]
  ],
  answer: `<b>6.4 mJ</b>`
 },
 {
  variantOf: "L07-14",
  question: `<p>The switch has been closed a long time and opens at t = 0. What current flows in the 10 kΩ resistor at t = 0<sup>+</sup>?</p>${ENES205.figs.nat("C", "45 V", "5 kΩ", "1 µF", "10 kΩ")}`,
  input: {kind: "num", accept: [3.0], unit: "mA", label: "i(0<sup>+</sup>)"},
  steps: [
   [`Capacitor voltage carries over`, `v<sub>C</sub>(0<sup>+</sup>) = v<sub>C</sub>(0<sup>−</sup>).`,
    `<p>V<sub>0</sub> = 10000/15000 × 45 = 30 V</p>`],
   [`Ohm's law`, `After the switch opens, C and R are alone.`,
    `<p>i(0<sup>+</sup>) = 30/10000 = <b>3 mA</b></p>`],
   [`Before switching`, `The same resistor carried the same current, since it had the same voltage.`,
    `<p>The capacitor current jumps from 0 to 3 mA; the capacitor voltage does not jump.</p>`]
  ],
  answer: `<b>3 mA</b>`
 },
 {
  variantOf: "L07-15",
  question: `<p>The capacitor holds 6 V when the switch closes at t = 0. Find the capacitor current i<sub>C</sub>(0<sup>+</sup>), into its + terminal.</p>${ENES205.figs.rcStep("36 V", "12 kΩ", "24 kΩ", "1 µF", "6 V")}`,
  input: {kind: "num", accept: [2.25], unit: "mA", label: "i<sub>C</sub>(0<sup>+</sup>)"},
  steps: [
   [`Thévenin seen by C`, `Divider for V<sub>Th</sub>; source off for R<sub>Th</sub>.`,
    `<p>V<sub>Th</sub> = 24/36 × 36 = 24 V, R<sub>Th</sub> = 12 ∥ 24 = 8 kΩ</p>`],
   [`At 0<sup>+</sup>`, `The capacitor still has its initial voltage.`,
    `<p>i<sub>C</sub> = (V<sub>Th</sub> − v(0))/R<sub>Th</sub> = (24 − (6))/8 = <b>2.25 mA</b></p>`],
   [`Check with the slope`, `i<sub>C</sub> = C dv/dt at 0<sup>+</sup>.`,
    `<p>dv/dt(0<sup>+</sup>) = (V<sub>f</sub> − V<sub>0</sub>)/τ = 18/8 ms ⇒ C × slope = 2.25 mA ✔</p>`]
  ],
  answer: `<b>2.25 mA</b>`
 },
 {
  variantOf: "L07-16",
  question: `<p>The inductor carries no current before the switch closes at t = 0. Find the inductor voltage v<sub>L</sub>(0<sup>+</sup>).</p>${ENES205.figs.rlStep("60 V", "10 Ω", "30 Ω", "0.2 H")}`,
  input: {kind: "num", accept: [45.0], unit: "V", label: "v<sub>L</sub>(0<sup>+</sup>)"},
  steps: [
   [`Inductor current at 0<sup>+</sup>`, `i<sub>L</sub> is continuous.`,
    `<p>i(0<sup>+</sup>) = 0: the inductor acts as an open circuit for an instant.</p>`],
   [`Voltage at the node`, `With no inductor current, the resistors form a divider.`,
    `<p>v<sub>L</sub>(0<sup>+</sup>) = 30/40 × 60 = <b>45 V</b> = V<sub>Th</sub></p>`],
   [`Afterwards`, `v<sub>L</sub> decays with τ = L/R<sub>Th</sub>.`,
    `<p>v<sub>L</sub> = 45e<sup>−t/τ</sup>, τ = 0.2/7.5 = 26.7 ms</p>`]
  ],
  answer: `<b>45 V</b>`
 },
 {
  variantOf: "L07-17",
  question: `<p>The switch closes at t = 0 (inductor initially at rest). Find the current in the 12 Ω series resistor as t → ∞.</p>${ENES205.figs.rlStep("36 V", "12 Ω", "6 Ω", "0.3 H")}`,
  input: {kind: "num", accept: [3.0], unit: "A", label: "Current as t → ∞"},
  steps: [
   [`Final state`, `dc steady state: the inductor is a short circuit.`,
    `<p>The short also bypasses the 6 Ω.</p>`],
   [`Current`, `Only the series resistor limits it.`,
    `<p>i = 36/12 = <b>3 A</b></p>`],
   [`Compare with 0<sup>+</sup>`, `At 0<sup>+</sup> the inductor carries nothing.`,
    `<p>i(0<sup>+</sup>) = 36/(12 + 6) = 2 A</p>`]
  ],
  answer: `<b>3 A</b>`
 },
 {
  variantOf: "L07-18",
  question: `<p>The switch closes at t = 0 with the inductor at rest. How much energy does the inductor finally store?</p>${ENES205.figs.rlStep("36 V", "12 Ω", "6 Ω", "0.3 H")}`,
  input: {kind: "num", accept: [1.35], unit: "J", label: "Final energy"},
  steps: [
   [`Final current`, `L is a short in dc steady state.`,
    `<p>i<sub>f</sub> = V<sub>Th</sub>/R<sub>Th</sub> = 36/12 = 3 A</p>`],
   [`Energy`, `w = ½Li².`,
    `<p>w = ½(0.3)(3)² = <b>1.35 J</b></p>`]
  ],
  answer: `<b>1.35 J</b>`
 },
 {
  variantOf: "L07-19",
  question: `<p>The capacitor is uncharged when the switch closes at t = 0. Find the source current at t = 0<sup>+</sup>.</p>${ENES205.figs.rcStep("24 V", "4 kΩ", "12 kΩ", "2 µF", "0 V")}`,
  input: {kind: "num", accept: [6.0], unit: "mA", label: "i<sub>s</sub>(0<sup>+</sup>)"},
  steps: [
   [`Capacitor at 0<sup>+</sup>`, `v<sub>C</sub>(0<sup>+</sup>) = v<sub>C</sub>(0<sup>−</sup>) = 0: for an instant it acts like a short.`,
    `<p>The short also bypasses the 12 kΩ.</p>`],
   [`Current`, ``,
    `<p>i<sub>s</sub>(0<sup>+</sup>) = 24/4 = <b>6 mA</b>; as t → ∞ (C open) it falls to 1.5 mA.</p>`]
  ],
  answer: `<b>6 mA</b>`
 },
 {
  variantOf: "L07-20",
  question: `<p>The capacitor is uncharged when the switch closes. How long until v reaches 75% of its final value?</p>${ENES205.figs.rcStep("24 V", "4 kΩ", "12 kΩ", "2 µF", "0 V")}`,
  input: {kind: "num", accept: [8.31777], unit: "ms", label: "Time to 75%"},
  steps: [
   [`Time constant`, `R<sub>Th</sub> seen by the capacitor, source off.`,
    `<p>R<sub>Th</sub> = 4 ∥ 12 = 3 kΩ, τ = 3 × 2 = 6 ms</p>`],
   [`Step from rest`, `v = V<sub>f</sub>(1 − e<sup>−t/τ</sup>) = 0.75V<sub>f</sub>.`,
    `<p>e<sup>−t/τ</sup> = 0.25 ⇒ t = τ ln 4</p>`],
   [`Evaluate`, ``,
    `<p>t = 6 × 1.386 = <b>8.32 ms</b></p>`]
  ],
  answer: `<b>8.32 ms</b>`
 },
 {
  variantOf: "L07-21",
  question: `<p>The inductor is at rest. S<sub>1</sub> closes at t = 0 and the bypass switch across the 15 Ω opens at t = 25 ms. Find i at the instant the bypass opens.</p>${ENES205.figs.seq("20 V", "5 Ω", "15 Ω", "0.25 H", "25 ms")}`,
  input: {kind: "num", accept: [1.57388], unit: "A", label: "i(25 ms)"},
  steps: [
   [`Interval 1 circuit`, `The bypass shorts the 15 Ω: only 5 Ω is in series.`,
    `<p>τ<sub>1</sub> = 0.25/5 = 50 ms, i<sub>f</sub> = 20/5 = 4 A</p>`],
   [`Step response`, `From rest.`,
    `<p>i = 4(1 − e<sup>−t/50 ms</sup>)</p>`],
   [`At the switching instant`, `This value is the initial condition for interval 2.`,
    `<p>i(25 ms) = 4(1 − e<sup>−0.5</sup>) = <b>1.57 A</b></p>`]
  ],
  answer: `<b>1.57 A</b>`
 },
 {
  variantOf: "L07-22",
  question: `<p>Which expression describes the voltage shown?</p>${ENES205.plot({"alt": "Rectangular pulse of height 10 V from t = 2 s to t = 6 s, zero elsewhere", "x": [0, 8], "y": [0, 13.0], "lines": [[[0, 0], [2, 0], [2, 10], [6, 10], [6, 0], [8, 0]]], "xt": [0, 1, 2, 3, 4, 5, 6, 7, 8], "yt": [0, 10], "xl": "t [s]", "yl": "v [V]"})}`,
  choices: [`10[u(t − 6) − u(t − 2)] V`, `10[u(t + 2) − u(t + 6)] V`, `10[u(t − 2) − u(t − 6)] V`, `10u(t − 2) − 10u(t) V`],
  correct: ["C"],
  steps: [
   [`Turn on`, `u(t − t<sub>0</sub>) switches from 0 to 1 at t = t<sub>0</sub>.`,
    `<p>10u(t − 2) turns the pulse on at 2 s.</p>`],
   [`Turn off`, `Subtract a second step.`,
    `<p>−10u(t − 6) cancels it from 6 s on: <b>10[u(t − 2) − u(t − 6)] V</b></p>`]
  ],
  answer: `<b>10[u(t − 2) − u(t − 6)] V</b>`
 },
 {
  variantOf: "L07-23",
  question: `<p>v<sub>o</sub>(0) = 0 and the input is a constant 0.2 V. Find v<sub>o</sub> at t = 50 ms.</p>${ENES205.figs.integ("100 kΩ", "0.1 µF", "0.2 V", "±10 V")}`,
  input: {kind: "num", accept: [-1.0], unit: "V", label: "v<sub>o</sub>(50 ms)"},
  steps: [
   [`Scale factor`, `1/(R<sub>s</sub>C<sub>f</sub>).`,
    `<p>1/(100 kΩ × 0.1 µF) = 100 s<sup>−1</sup></p>`],
   [`Integrate`, `v<sub>o</sub> = −(1/R<sub>s</sub>C<sub>f</sub>)∫v<sub>s</sub> dt; a constant input gives a ramp.`,
    `<p>v<sub>o</sub> = −100(0.2)t = −20t V</p>`],
   [`Evaluate and check saturation`, `Within ±10 V?`,
    `<p>v<sub>o</sub> = −20 × 0.05 = <b>−1 V</b> (inside the supplies)</p>`]
  ],
  answer: `<b>−1 V</b>`
 },
 {
  variantOf: "L07-24",
  question: `<p>For a constant input v<sub>s</sub> = −0.2 V, at what rate does v<sub>o</sub> change (V/s, with sign)?</p>${ENES205.figs.integ("10 kΩ", "0.47 µF", "−0.2 V", "±12 V")}`,
  input: {kind: "num", accept: [42.5532], unit: "V/s", label: "dv<sub>o</sub>/dt"},
  steps: [
   [`KCL at the virtual ground`, `v<sub>s</sub>/R<sub>s</sub> + C<sub>f</sub> dv<sub>o</sub>/dt = 0.`,
    `<p>dv<sub>o</sub>/dt = −v<sub>s</sub>/(R<sub>s</sub>C<sub>f</sub>)</p>`],
   [`Evaluate`, ``,
    `<p>R<sub>s</sub>C<sub>f</sub> = 4.7 ms ⇒ dv<sub>o</sub>/dt = −(−0.2)/0.0047 = <b>42.6 V/s</b></p>`]
  ],
  answer: `<b>42.6 V/s</b>`
 }
]);

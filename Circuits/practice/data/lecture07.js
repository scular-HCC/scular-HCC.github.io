/* Lecture 7 practice problems: First-Order RL and RC Circuits (Nilsson & Riedel §7.1–7.7). */
ENES205.figs = ENES205.figs || {};
/* Lecture 7 figures: switched first-order circuits */
ENES205.figs.nat = function (type, vs, rs, x, rp) {
  /* source + rs, a switch that opens at t = 0, then x (L or C) in parallel with rp */
  var isL = type === "L", p = [["V", 0, 0, 0, 2.2, vs, { side: "l" }], ["R", 0, 0, 1.6, 0, rs], ["S", 1.6, 0, 3, 0, "opens at t = 0", { closed: true }],
    ["dot", 3, 0], [type, 3, 0, 3, 2.2, x, { side: "l" }], ["w", 3, 0, 4.6, 0], ["R", 4.6, 0, 4.6, 2.2, rp], ["w", 0, 2.2, 4.6, 2.2], ["dot", 3, 2.2]];
  if (isL) p.push(["arr", 3.35, 0.7, 3.35, 1.5, "i", "r"]); else p.push(["pm", 3.6, 0.6, 3.6, 1.6, "v"]);
  return ENES205.ckt({ w: 4.6, h: 2.2, alt: vs + " source in series with " + rs + " and a switch that opens at t = 0; after the switch, " + (isL ? "an inductor " : "a capacitor ") + x + " in parallel with " + rp + (isL ? "; i is the inductor current, downward" : "; v is the capacitor voltage, + on top"), parts: p });
};
ENES205.figs.rcStep = function (vs, rs, rp, c, v0) {
  return ENES205.ckt({ w: 4.8, h: 2.2, alt: vs + " source in series with " + rs + " and a switch that closes at t = 0, to a node; from the node to the bottom rail: " + rp + " and a " + c + " capacitor in parallel. Capacitor voltage v, + on top, with v(0−) = " + v0,
    parts: [["V", 0, 0, 0, 2.2, vs, { side: "l" }], ["R", 0, 0, 1.6, 0, rs], ["S", 1.6, 0, 3, 0, "closes at t = 0"], ["dot", 3, 0], ["R", 3, 0, 3, 2.2, rp, { side: "l" }],
            ["w", 3, 0, 4.3, 0], ["C", 4.3, 0, 4.3, 2.2, c, { side: "l" }], ["pm", 4.85, 0.6, 4.85, 1.6, "v"], ["w", 0, 2.2, 4.3, 2.2], ["dot", 3, 2.2],
            ["t", 3.6, 2.65, "v(0^−) = " + v0]] });
};
ENES205.figs.rlStep = function (vs, rs, rp, l) {
  return ENES205.ckt({ w: 5, h: 2.4, alt: vs + " source in series with " + rs + " to a node; " + rp + " from the node to the bottom rail; a switch that closes at t = 0 connects a " + l + " inductor from the node to the bottom rail; i is the inductor current, downward",
    parts: [["V", 0, 0, 0, 2.4, vs, { side: "l" }], ["R", 0, 0, 1.8, 0, rs], ["dot", 1.8, 0], ["R", 1.8, 0, 1.8, 2.4, rp, { side: "l" }], ["w", 1.8, 0, 3.4, 0],
            ["S", 3.4, 0, 3.4, 1.0, "closes at t = 0", { side: "r" }], [ "L", 3.4, 1.0, 3.4, 2.4, l, { side: "r" }], ["arr", 3.05, 1.35, 3.05, 2.05, "i", "l"],
            ["w", 0, 2.4, 3.4, 2.4], ["dot", 1.8, 2.4]] });
};
ENES205.figs.rcCharge = function (r, c) {
  return ENES205.ckt({ w: 3.4, h: 2.2, alt: "Source V_s, a switch that closes at t = 0, R_Th = " + r + " and an uncharged " + c + " capacitor in one series loop; v is the capacitor voltage",
    parts: [["V", 0, 0, 0, 2.2, "V_s", { side: "l" }], ["S", 0, 0, 1.3, 0, "t = 0"], ["R", 1.3, 0, 3, 0, "R_{Th} = " + r], ["C", 3, 0, 3, 2.2, c, { side: "l" }],
            ["pm", 3.55, 0.6, 3.55, 1.6, "v"], ["w", 0, 2.2, 3, 2.2]] });
};
ENES205.figs.seq = function (vs, r1, r2, l, tb) {
  return ENES205.ckt({ w: 5, h: 2.4, y0: -1.2, alt: "Series loop: " + vs + " source, switch S_1 (closes at t = 0), " + r1 + ", " + r2 + " and a " + l + " inductor. A bypass switch across the " + r2 + " is closed and opens at t = " + tb + ". i is the loop current",
    parts: [["V", 0, 0, 0, 2.4, vs, { side: "l" }], ["S", 0, 0, 1.3, 0, "S_1: t = 0", { side: "b" }], ["R", 1.3, 0, 2.7, 0, r1], ["R", 2.7, 0, 4.2, 0, r2, { side: "b" }],
            ["p", [[2.7, 0], [2.7, -0.8], [3.0, -0.8]]], ["S", 3.0, -0.8, 3.9, -0.8, "opens at t = " + tb, { closed: true }], ["p", [[3.9, -0.8], [4.2, -0.8], [4.2, 0]]],
            ["dot", 2.7, 0], ["dot", 4.2, 0], ["w", 4.2, 0, 5, 0], ["L", 5, 0, 5, 2.4, l, { side: "r" }], ["arr", 4.65, 0.8, 4.65, 1.6, "i", "l"], ["w", 0, 2.4, 5, 2.4]] });
};
ENES205.figs.integ = function (rs, cf, vs, sup) {
  return ENES205.ckt({ w: 6.4, h: 2.9, x0: -1.4, y0: -0.4, alt: "Integrating amplifier: v_s = " + vs + " through R_s = " + rs + " to the − input; C_f = " + cf + " from the − input to the output; + input grounded; " + sup + " supplies",
    parts: [["term", 0, 1, "v_s = " + vs, "l"], ["R", 0, 1, 2.2, 1, rs], ["w", 2.2, 1, 3, 1], ["dot", 2.4, 1], ["p", [[2.4, 1], [2.4, -0.2]]],
            ["C", 2.4, -0.2, 5.6, -0.2, cf], ["p", [[5.6, -0.2], [5.6, 1.5]]], ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3],
            ["dot", 5.6, 1.5], ["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"], ["t", 4, 2.75, sup + " supplies"]] });
};


ENES205.addQuestions(7, [
 {
  topic: `Natural response of an RL circuit`, ref: `Lecture 7 §7.1 — Example 1, an inductor discharges`, slide: 6, difficulty: 2,
  question: `<p>The switch has been closed a long time and opens at t = 0. Find the inductor current i at t = 20 ms.</p>${ENES205.figs.nat("L", "30 V", "5 Ω", "0.4 H", "20 Ω")}`,
  input: { kind: "num", accept: [2.207], unit: "A", label: "i(20 ms)" },
  steps: [
   [`Initial current`, `dc steady state: the inductor is a short, and it also shorts the 20 Ω.`,
    `<p>I<sub>0</sub> = 30/5 = 6 A</p>`],
   [`Time constant after switching`, `For t &gt; 0 only L and the 20 Ω remain: τ = L/R.`,
    `<p>τ = 0.4/20 = 20 ms</p>`],
   [`Natural response`, `i(t) = I<sub>0</sub>e<sup>−t/τ</sup>.`,
    `<p>i(t) = 6e<sup>−50t</sup> A, &nbsp; i(20 ms) = 6e<sup>−1</sup> = <b>2.21 A</b> (36.8% of I<sub>0</sub>)</p>`]
  ],
  answer: `<b>i(20 ms) ≈ 2.21 A</b>`
 },
 {
  topic: `Natural response of an RC circuit`, ref: `Lecture 7 §7.2 — Example 2, a capacitor discharges`, slide: 7, difficulty: 2,
  question: `<p>The switch has been closed a long time and opens at t = 0. When does the capacitor voltage v reach 10 V?</p>${ENES205.figs.nat("C", "90 V", "20 kΩ", "10 µF", "40 kΩ")}`,
  input: { kind: "num", accept: [0.7167], unit: "s", label: "t" },
  steps: [
   [`Initial voltage`, `dc steady state: the capacitor is open, so a divider sets its voltage.`,
    `<p>V<sub>0</sub> = 40/(20 + 40) × 90 = 60 V</p>`],
   [`Time constant`, `After switching, C discharges through the 40 kΩ only.`,
    `<p>τ = (40 kΩ)(10 µF) = 0.4 s, &nbsp; v(t) = 60e<sup>−2.5t</sup> V</p>`],
   [`Solve for t`, `Take the natural log of both sides.`,
    `<p>60e<sup>−t/0.4</sup> = 10 ⇒ t = 0.4 ln 6 = <b>0.717 s</b></p>`]
  ],
  answer: `<b>t ≈ 0.717 s</b> (about 1.8τ)`
 },
 {
  topic: `Step response from a nonzero start`, ref: `Lecture 7 §7.3–7.4 — Example 3, general solution`, slide: 9, difficulty: 3,
  question: `<p>The switch closes at t = 0; just before, the capacitor holds −8 V. When does the capacitor voltage v cross zero?</p>${ENES205.figs.rcStep("24 V", "6 kΩ", "12 kΩ", "5 µF", "−8 V")}`,
  input: { kind: "num", accept: [8.109], unit: "ms", label: "t" },
  steps: [
   [`Initial value`, `Capacitor voltage is continuous.`,
    `<p>x<sub>0</sub> = v(0<sup>+</sup>) = −8 V</p>`],
   [`Thévenin seen by C`, `Divider for V<sub>Th</sub>; source off for R<sub>Th</sub>.`,
    `<p>V<sub>Th</sub> = 12/18 × 24 = 16 V, &nbsp; R<sub>Th</sub> = 6 ∥ 12 = 4 kΩ</p>`],
   [`Final value and τ`, `C is open in dc steady state; τ = R<sub>Th</sub>C.`,
    `<p>x<sub>f</sub> = 16 V, &nbsp; τ = (4 k)(5 µ) = 20 ms</p>`],
   [`General solution`, `x(t) = x<sub>f</sub> + (x<sub>0</sub> − x<sub>f</sub>)e<sup>−t/τ</sup>.`,
    `<p>v(t) = 16 − 24e<sup>−50t</sup> V</p>`],
   [`Zero crossing`, `Set v = 0 and take logs.`,
    `<p>e<sup>−50t</sup> = 16/24 ⇒ t = ln(1.5)/50 = <b>8.11 ms</b></p>`]
  ],
  answer: `<b>t ≈ 8.11 ms</b>`
 },
 {
  topic: `RL step response`, ref: `Lecture 7 §7.3 — Your turn 1, an RL step response`, slide: 10, difficulty: 2,
  question: `<p>The inductor has no initial current when the switch closes at t = 0. Find i at t = 10 ms.</p>${ENES205.figs.rlStep("60 V", "30 Ω", "60 Ω", "0.2 H")}`,
  input: { kind: "num", accept: [1.264], unit: "A", label: "i(10 ms)" },
  steps: [
   [`Thévenin seen by L`, `Divider for V<sub>Th</sub>; 30 ∥ 60 for R<sub>Th</sub>.`,
    `<p>V<sub>Th</sub> = 60/90 × 60 = 40 V, &nbsp; R<sub>Th</sub> = 30 ∥ 60 = 20 Ω</p>`],
   [`Initial, final, τ`, `L is a short in dc steady state.`,
    `<p>i<sub>0</sub> = 0, &nbsp; i<sub>f</sub> = 40/20 = 2 A, &nbsp; τ = 0.2/20 = 10 ms</p>`],
   [`Evaluate`, `i(t) = i<sub>f</sub> + (i<sub>0</sub> − i<sub>f</sub>)e<sup>−t/τ</sup>.`,
    `<p>i(t) = 2(1 − e<sup>−100t</sup>) A, &nbsp; i(10 ms) = 2(1 − e<sup>−1</sup>) = <b>1.26 A</b></p><p>v<sub>L</sub>(0<sup>+</sup>) = 40 V; final energy ½(0.2)(2)<sup>2</sup> = 0.4 J.</p>`]
  ],
  answer: `<b>i(10 ms) ≈ 1.26 A</b>`
 },
 {
  topic: `How long to reach 90%?`, ref: `Lecture 7 §7.4 — Your turn 2, how long to 75%`, slide: 13, difficulty: 1,
  question: `<p>The capacitor is uncharged when the switch closes. How long until v reaches 90% of its final value?</p>${ENES205.figs.rcCharge("2 kΩ", "5 µF")}`,
  input: { kind: "num", accept: [23.03], unit: "ms", label: "t<sub>90%</sub>" },
  steps: [
   [`Time constant`, `τ = R<sub>Th</sub>C.`, `<p>τ = (2 kΩ)(5 µF) = 10 ms</p>`],
   [`Step from rest`, `v = V<sub>f</sub>(1 − e<sup>−t/τ</sup>); set the bracket to 0.9.`,
    `<p>e<sup>−t/τ</sup> = 0.1 ⇒ t = τ ln 10 = 2.30τ</p>`],
   [`Evaluate`, `Multiply.`, `<p>t = 2.303 × 10 ms = <b>23.0 ms</b></p>`]
  ],
  answer: `<b>t ≈ 23.0 ms</b> (2.3τ)`
 },
 {
  topic: `Sequential switching`, ref: `Lecture 7 §7.5 — Example 4, sequential switching`, slide: 15, difficulty: 3,
  question: `<p>The inductor is at rest. S<sub>1</sub> closes at t = 0 and the bypass switch across the 8 Ω opens at t = 50 ms. Find i at t = 100 ms.</p>${ENES205.figs.seq("24 V", "4 Ω", "8 Ω", "0.2 H", "50 ms")}`,
  input: { kind: "num", accept: [2.089], unit: "A", label: "i(100 ms)" },
  steps: [
   [`Interval 1: 0 ≤ t ≤ 50 ms`, `Only the 4 Ω is in the loop.`,
    `<p>τ<sub>1</sub> = 0.2/4 = 50 ms, i<sub>f</sub> = 6 A: i = 6(1 − e<sup>−20t</sup>) A</p>`],
   [`Carry over`, `i<sub>L</sub> is continuous at t = 50 ms.`,
    `<p>i(50 ms) = 6(1 − e<sup>−1</sup>) = 3.79 A</p>`],
   [`Interval 2: t ≥ 50 ms`, `Now 4 + 8 = 12 Ω in series. Shift time to start at 50 ms.`,
    `<p>τ<sub>2</sub> = 0.2/12 = 16.7 ms, i<sub>f</sub> = 24/12 = 2 A<br>i = 2 + (3.79 − 2)e<sup>−(t − 0.05)/0.0167</sup> A</p>`],
   [`Evaluate at 100 ms`, `(0.1 − 0.05)/0.0167 = 3.`,
    `<p>i = 2 + 1.79e<sup>−3</sup> = <b>2.09 A</b></p>`]
  ],
  answer: `<b>i(100 ms) ≈ 2.09 A</b>`
 },
 {
  topic: `When does the integrator saturate?`, ref: `Lecture 7 §7.7 — Example 5, the integrating amplifier`, slide: 18, difficulty: 2,
  question: `<p>The integrator starts with v<sub>o</sub>(0) = 0 and the input is a constant −0.4 V from t = 0. When does the output saturate?</p>${ENES205.figs.integ("100 kΩ", "0.5 µF", "−0.4 V", "±12 V")}`,
  input: { kind: "num", accept: [1.5], unit: "s", label: "t<sub>sat</sub>" },
  steps: [
   [`Scale factor`, `v<sub>o</sub> = −(1/R<sub>s</sub>C<sub>f</sub>)∫v<sub>s</sub> dt + v<sub>o</sub>(0).`,
    `<p>1/R<sub>s</sub>C<sub>f</sub> = 1/[(100 k)(0.5 µ)] = 20 s<sup>−1</sup></p>`],
   [`Ramp`, `A constant input gives a ramp of slope −v<sub>s</sub>/(R<sub>s</sub>C<sub>f</sub>).`,
    `<p>v<sub>o</sub> = −20(−0.4)t = 8t V (ramps up)</p>`],
   [`Saturation`, `It stops at the +12 V supply.`,
    `<p>8t = 12 ⇒ t = <b>1.5 s</b></p>`]
  ],
  answer: `<b>t = 1.5 s</b>`
 },
 {
  topic: `First-order concepts`, ref: `Lecture 7 — concept check`, slide: 19, difficulty: 1,
  question: `<p>Which statements are true? Select all that apply.</p>`,
  multi: true,
  choices: [`A 2 kΩ resistor with a 5 µF capacitor has τ = 10 ms.`,
            `After three time constants, about 5% of a natural response remains.`,
            `In an RC circuit the capacitor current is continuous at a switching instant.`,
            `For an RL circuit, τ = R<sub>Th</sub>L.`,
            `After about 5τ the transient is over for practical purposes.`],
  correct: ["A", "B", "E"],
  steps: [
   [`Time constants`, `RC: τ = R<sub>Th</sub>C. RL: τ = L/R<sub>Th</sub>.`,
    `<p>A ✔ (2 k × 5 µ = 10 ms). D is false: τ = L/R<sub>Th</sub>.</p>`],
   [`How much remains`, `e<sup>−3</sup> ≈ 0.050, e<sup>−5</sup> ≈ 0.007.`,
    `<p>B ✔ and E ✔.</p>`],
   [`Continuity`, `Which capacitor quantity cannot jump?`,
    `<p>C is false: the capacitor <b>voltage</b> is continuous; its current can jump.</p>`]
  ],
  answer: `<b>A, B and E</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  topic: `The RC time constant`, ref: `Lecture 7 §7.2 — τ = RC; concept check 1`, slide: 19, difficulty: 1,
  question: `<p>Find the time constant of this circuit after the switch closes.</p>${ENES205.figs.rcCharge("2 kΩ", "5 µF")}`,
  input: {kind: "num", accept: [10.0], unit: "ms", label: "τ"},
  steps: [
   [`Formula`, `τ = R<sub>Th</sub>C, with R in Ω and C in F.`,
    `<p>τ = 2000 × 5×10<sup>−6</sup></p>`],
   [`Evaluate`, `kΩ × µF = ms.`,
    `<p>τ = <b>10 ms</b>; the transient is essentially over after 5τ = 50 ms.</p>`]
  ],
  answer: `<b>τ = 10 ms</b>`
 },
 {
  topic: `What is left after a few time constants?`, ref: `Lecture 7 §7.2 — the table of e<sup>−t/τ</sup>; concept check 2`, slide: 5, difficulty: 1,
  question: `<p>After 3 time constants, what percentage of a natural response remains?</p>${ENES205.plot({"alt": "Natural response x/x_0 = e^(−t/τ) from 1 at t = 0, decaying toward 0 by 5τ", "x": [0, 5], "y": [0, 1.15], "lines": [[[0.0, 1.0], [0.1, 0.9048], [0.2, 0.8187], [0.3, 0.7408], [0.4, 0.6703], [0.5, 0.6065], [0.6, 0.5488], [0.7, 0.4966], [0.8, 0.4493], [0.9, 0.4066], [1.0, 0.3679], [1.1, 0.3329], [1.2, 0.3012], [1.3, 0.2725], [1.4, 0.2466], [1.5, 0.2231], [1.6, 0.2019], [1.7, 0.1827], [1.8, 0.1653], [1.9, 0.1496], [2.0, 0.1353], [2.1, 0.1225], [2.2, 0.1108], [2.3, 0.1003], [2.4, 0.0907], [2.5, 0.0821], [2.6, 0.0743], [2.7, 0.0672], [2.8, 0.0608], [2.9, 0.055], [3.0, 0.0498], [3.1, 0.045], [3.2, 0.0408], [3.3, 0.0369], [3.4, 0.0334], [3.5, 0.0302], [3.6, 0.0273], [3.7, 0.0247], [3.8, 0.0224], [3.9, 0.0202], [4.0, 0.0183], [4.1, 0.0166], [4.2, 0.015], [4.3, 0.0136], [4.4, 0.0123], [4.5, 0.0111], [4.6, 0.0101], [4.7, 0.0091], [4.8, 0.0082], [4.9, 0.0074], [5.0, 0.0067]]], "xt": [0, [1, "τ"], [2, "2τ"], [3, "3τ"], [4, "4τ"], [5, "5τ"]], "yt": [0, 1], "xl": "t", "yl": "x/x_0", "marks": [[3, 0.0498, "3τ"]]})}`,
  input: {kind: "num", accept: [4.97871], unit: "%", label: "Remaining"},
  steps: [
   [`Natural response`, `x(t) = x<sub>0</sub>e<sup>−t/τ</sup>.`,
    `<p>x/x<sub>0</sub> = e<sup>−3</sup></p>`],
   [`Evaluate`, ``,
    `<p>e<sup>−3</sup> = 0.0498 ⇒ <b>4.98%</b> remains</p>`]
  ],
  answer: `<b>4.98%</b>`
 },
 {
  topic: `The inductive kick`, ref: `Lecture 7 §7.1 — Example 1, v(0<sup>+</sup>) across the resistor`, slide: 6, difficulty: 2,
  question: `<p>The switch has been closed a long time and opens at t = 0. What is the magnitude of the voltage across the 25 Ω resistor just after the switch opens?</p>${ENES205.figs.nat("L", "20 V", "2 Ω", "0.5 H", "25 Ω")}`,
  input: {kind: "num", accept: [250.0], unit: "V", label: "|v(0<sup>+</sup>)|"},
  steps: [
   [`Before switching`, `dc steady state: the inductor is a short and also shorts the resistor across it.`,
    `<p>I<sub>0</sub> = 20/2 = 10 A</p>`],
   [`Just after`, `i<sub>L</sub> is continuous; it must now flow through the resistor.`,
    `<p>|v(0<sup>+</sup>)| = 25 × 10 = <b>250 V</b></p>`],
   [`Interpret`, `The resistor voltage jumps, and it can be far larger than the source voltage.`,
    `<p>250 V from a 20 V supply: this is why switches across inductors spark.</p>`]
  ],
  answer: `<b>250 V</b>`
 },
 {
  topic: `Energy dissipated in one time constant`, ref: `Lecture 7 §7.1 — Example 1, energy to the resistor`, slide: 6, difficulty: 2,
  question: `<p>The switch has been closed a long time and opens at t = 0. How much energy does the 12 Ω resistor absorb during the first time constant?</p>${ENES205.figs.nat("L", "24 V", "4 Ω", "0.6 H", "12 Ω")}`,
  input: {kind: "num", accept: [9.33838], unit: "J", label: "Energy in the first τ"},
  steps: [
   [`Initial current and τ`, `Before: the inductor shorts the resistor. After: L and R alone.`,
    `<p>I<sub>0</sub> = 6 A, τ = 0.6/12 = 50 ms</p>`],
   [`Energy available`, `All of ½LI<sub>0</sub>² ends up in the resistor.`,
    `<p>w<sub>total</sub> = ½(0.6)(6)² = 10.8 J</p>`],
   [`First time constant`, `p = Ri², and i² decays with τ/2, so w(t) = w<sub>total</sub>(1 − e<sup>−2t/τ</sup>).`,
    `<p>w(τ) = 10.8(1 − e<sup>−2</sup>) = <b>9.34 J</b> (86.5%)</p>`]
  ],
  answer: `<b>9.34 J</b>`
 },
 {
  topic: `Energy released by a capacitor`, ref: `Lecture 7 §7.2 — Example 2, ½CV<sub>0</sub>²`, slide: 7, difficulty: 1,
  question: `<p>The switch has been closed a long time and opens at t = 0. How much energy does the capacitor release into the 50 kΩ resistor?</p>${ENES205.figs.nat("C", "60 V", "10 kΩ", "4 µF", "50 kΩ")}`,
  input: {kind: "num", accept: [5.0], unit: "mJ", label: "Energy released"},
  steps: [
   [`Initial voltage`, `dc steady state: the capacitor is open, so the resistors form a divider.`,
    `<p>V<sub>0</sub> = 50000/(10000 + 50000) × 60 = 50 V</p>`],
   [`Energy`, `All of ½CV<sub>0</sub>² is dissipated as v decays to 0.`,
    `<p>w = ½(4 µF)(50)² = <b>5 mJ</b></p>`]
  ],
  answer: `<b>5 mJ</b>`
 },
 {
  topic: `Capacitor current just after switching`, ref: `Lecture 7 §7.2 — Example 2, the current can jump`, slide: 7, difficulty: 2,
  question: `<p>The switch has been closed a long time and opens at t = 0. What current flows in the 50 kΩ resistor at t = 0<sup>+</sup>?</p>${ENES205.figs.nat("C", "60 V", "10 kΩ", "4 µF", "50 kΩ")}`,
  input: {kind: "num", accept: [1.0], unit: "mA", label: "i(0<sup>+</sup>)"},
  steps: [
   [`Capacitor voltage carries over`, `v<sub>C</sub>(0<sup>+</sup>) = v<sub>C</sub>(0<sup>−</sup>).`,
    `<p>V<sub>0</sub> = 50000/60000 × 60 = 50 V</p>`],
   [`Ohm's law`, `After the switch opens, C and R are alone.`,
    `<p>i(0<sup>+</sup>) = 50/50000 = <b>1 mA</b></p>`],
   [`Before switching`, `The same resistor carried the same current, since it had the same voltage.`,
    `<p>The capacitor current jumps from 0 to 1 mA; the capacitor voltage does not jump.</p>`]
  ],
  answer: `<b>1 mA</b>`
 },
 {
  topic: `Initial capacitor current, nonzero start`, ref: `Lecture 7 §7.3 — Example 3, check with i<sub>C</sub>(0<sup>+</sup>)`, slide: 9, difficulty: 2,
  question: `<p>The capacitor holds −10 V when the switch closes at t = 0. Find the capacitor current i<sub>C</sub>(0<sup>+</sup>), into its + terminal.</p>${ENES205.figs.rcStep("30 V", "5 kΩ", "20 kΩ", "2 µF", "−10 V")}`,
  input: {kind: "num", accept: [8.5], unit: "mA", label: "i<sub>C</sub>(0<sup>+</sup>)"},
  steps: [
   [`Thévenin seen by C`, `Divider for V<sub>Th</sub>; source off for R<sub>Th</sub>.`,
    `<p>V<sub>Th</sub> = 20/25 × 30 = 24 V, R<sub>Th</sub> = 5 ∥ 20 = 4 kΩ</p>`],
   [`At 0<sup>+</sup>`, `The capacitor still has its initial voltage.`,
    `<p>i<sub>C</sub> = (V<sub>Th</sub> − v(0))/R<sub>Th</sub> = (24 − (−10))/4 = <b>8.5 mA</b></p>`],
   [`Check with the slope`, `i<sub>C</sub> = C dv/dt at 0<sup>+</sup>.`,
    `<p>dv/dt(0<sup>+</sup>) = (V<sub>f</sub> − V<sub>0</sub>)/τ = 34/8 ms ⇒ C × slope = 8.5 mA ✔</p>`]
  ],
  answer: `<b>8.5 mA</b>`
 },
 {
  topic: `Inductor voltage at t = 0<sup>+</sup>`, ref: `Lecture 7 §7.3 — Your turn 1(b), v<sub>L</sub> = L di/dt`, slide: 10, difficulty: 2,
  question: `<p>The inductor carries no current before the switch closes at t = 0. Find the inductor voltage v<sub>L</sub>(0<sup>+</sup>).</p>${ENES205.figs.rlStep("40 V", "20 Ω", "20 Ω", "0.1 H")}`,
  input: {kind: "num", accept: [20.0], unit: "V", label: "v<sub>L</sub>(0<sup>+</sup>)"},
  steps: [
   [`Inductor current at 0<sup>+</sup>`, `i<sub>L</sub> is continuous.`,
    `<p>i(0<sup>+</sup>) = 0: the inductor acts as an open circuit for an instant.</p>`],
   [`Voltage at the node`, `With no inductor current, the resistors form a divider.`,
    `<p>v<sub>L</sub>(0<sup>+</sup>) = 20/40 × 40 = <b>20 V</b> = V<sub>Th</sub></p>`],
   [`Afterwards`, `v<sub>L</sub> decays with τ = L/R<sub>Th</sub>.`,
    `<p>v<sub>L</sub> = 20e<sup>−t/τ</sup>, τ = 0.1/10 = 10 ms</p>`]
  ],
  answer: `<b>20 V</b>`
 },
 {
  topic: `Source current at t → ∞`, ref: `Lecture 7 §7.3 — Your turn 1(c), the inductor becomes a short`, slide: 11, difficulty: 1,
  question: `<p>The switch closes at t = 0 (inductor initially at rest). Find the current in the 20 Ω series resistor as t → ∞.</p>${ENES205.figs.rlStep("40 V", "20 Ω", "20 Ω", "0.1 H")}`,
  input: {kind: "num", accept: [2.0], unit: "A", label: "Current as t → ∞"},
  steps: [
   [`Final state`, `dc steady state: the inductor is a short circuit.`,
    `<p>The short also bypasses the 20 Ω.</p>`],
   [`Current`, `Only the series resistor limits it.`,
    `<p>i = 40/20 = <b>2 A</b></p>`],
   [`Compare with 0<sup>+</sup>`, `At 0<sup>+</sup> the inductor carries nothing.`,
    `<p>i(0<sup>+</sup>) = 40/(20 + 20) = 1 A</p>`]
  ],
  answer: `<b>2 A</b>`
 },
 {
  topic: `Energy finally stored in the inductor`, ref: `Lecture 7 §7.3 — Your turn 1(d)`, slide: 11, difficulty: 1,
  question: `<p>The switch closes at t = 0 with the inductor at rest. How much energy does the inductor finally store?</p>${ENES205.figs.rlStep("40 V", "20 Ω", "20 Ω", "0.1 H")}`,
  input: {kind: "num", accept: [0.2], unit: "J", label: "Final energy"},
  steps: [
   [`Final current`, `L is a short in dc steady state.`,
    `<p>i<sub>f</sub> = V<sub>Th</sub>/R<sub>Th</sub> = 40/20 = 2 A</p>`],
   [`Energy`, `w = ½Li².`,
    `<p>w = ½(0.1)(2)² = <b>0.2 J</b></p>`]
  ],
  answer: `<b>0.2 J</b>`
 },
 {
  topic: `Source current at t = 0<sup>+</sup>`, ref: `Lecture 7 §7.4 — Your turn 2(c)`, slide: 14, difficulty: 1,
  question: `<p>The capacitor is uncharged when the switch closes at t = 0. Find the source current at t = 0<sup>+</sup>.</p>${ENES205.figs.rcStep("18 V", "6 kΩ", "3 kΩ", "10 µF", "0 V")}`,
  input: {kind: "num", accept: [3.0], unit: "mA", label: "i<sub>s</sub>(0<sup>+</sup>)"},
  steps: [
   [`Capacitor at 0<sup>+</sup>`, `v<sub>C</sub>(0<sup>+</sup>) = v<sub>C</sub>(0<sup>−</sup>) = 0: for an instant it acts like a short.`,
    `<p>The short also bypasses the 3 kΩ.</p>`],
   [`Current`, ``,
    `<p>i<sub>s</sub>(0<sup>+</sup>) = 18/6 = <b>3 mA</b>; as t → ∞ (C open) it falls to 2 mA.</p>`]
  ],
  answer: `<b>3 mA</b>`
 },
 {
  topic: `How long to 75%?`, ref: `Lecture 7 §7.4 — Your turn 2(b), t = τ ln 4`, slide: 14, difficulty: 2,
  question: `<p>The capacitor is uncharged when the switch closes. How long until v reaches 75% of its final value?</p>${ENES205.figs.rcStep("18 V", "6 kΩ", "3 kΩ", "10 µF", "0 V")}`,
  input: {kind: "num", accept: [27.7259], unit: "ms", label: "Time to 75%"},
  steps: [
   [`Time constant`, `R<sub>Th</sub> seen by the capacitor, source off.`,
    `<p>R<sub>Th</sub> = 6 ∥ 3 = 2 kΩ, τ = 2 × 10 = 20 ms</p>`],
   [`Step from rest`, `v = V<sub>f</sub>(1 − e<sup>−t/τ</sup>) = 0.75V<sub>f</sub>.`,
    `<p>e<sup>−t/τ</sup> = 0.25 ⇒ t = τ ln 4</p>`],
   [`Evaluate`, ``,
    `<p>t = 20 × 1.386 = <b>27.7 ms</b></p>`]
  ],
  answer: `<b>27.7 ms</b>`
 },
 {
  topic: `Sequential switching: the carry-over value`, ref: `Lecture 7 §7.5 — Example 4, interval 1`, slide: 15, difficulty: 2,
  question: `<p>The inductor is at rest. S<sub>1</sub> closes at t = 0 and the bypass switch across the 12 Ω opens at t = 50 ms. Find i at the instant the bypass opens.</p>${ENES205.figs.seq("36 V", "6 Ω", "12 Ω", "0.3 H", "50 ms")}`,
  input: {kind: "num", accept: [3.79272], unit: "A", label: "i(50 ms)"},
  steps: [
   [`Interval 1 circuit`, `The bypass shorts the 12 Ω: only 6 Ω is in series.`,
    `<p>τ<sub>1</sub> = 0.3/6 = 50 ms, i<sub>f</sub> = 36/6 = 6 A</p>`],
   [`Step response`, `From rest.`,
    `<p>i = 6(1 − e<sup>−t/50 ms</sup>)</p>`],
   [`At the switching instant`, `This value is the initial condition for interval 2.`,
    `<p>i(50 ms) = 6(1 − e<sup>−1</sup>) = <b>3.79 A</b></p>`]
  ],
  answer: `<b>3.79 A</b>`
 },
 {
  topic: `Writing a pulse with step functions`, ref: `Lecture 7 §7.3 — describing switching with u(t)`, slide: 16, difficulty: 1,
  question: `<p>Which expression describes the voltage shown?</p>${ENES205.plot({"alt": "Rectangular pulse of height 5 V from t = 1 s to t = 3 s, zero elsewhere", "x": [0, 5], "y": [0, 6.5], "lines": [[[0, 0], [1, 0], [1, 5], [3, 5], [3, 0], [5, 0]]], "xt": [0, 1, 2, 3, 4, 5], "yt": [0, 5], "xl": "t [s]", "yl": "v [V]"})}`,
  choices: [`5[u(t − 3) − u(t − 1)] V`, `5[u(t + 1) − u(t + 3)] V`, `5[u(t − 1) − u(t − 3)] V`, `5u(t − 1) − 5u(t) V`],
  correct: ["C"],
  steps: [
   [`Turn on`, `u(t − t<sub>0</sub>) switches from 0 to 1 at t = t<sub>0</sub>.`,
    `<p>5u(t − 1) turns the pulse on at 1 s.</p>`],
   [`Turn off`, `Subtract a second step.`,
    `<p>−5u(t − 3) cancels it from 3 s on: <b>5[u(t − 1) − u(t − 3)] V</b></p>`]
  ],
  answer: `<b>5[u(t − 1) − u(t − 3)] V</b>`
 },
 {
  topic: `Integrator output after a constant input`, ref: `Lecture 7 §7.7 — Example 5, the first interval`, slide: 18, difficulty: 2,
  question: `<p>v<sub>o</sub>(0) = 0 and the input is a constant −0.5 V. Find v<sub>o</sub> at t = 100 ms.</p>${ENES205.figs.integ("50 kΩ", "0.2 µF", "−0.5 V", "±10 V")}`,
  input: {kind: "num", accept: [5.0], unit: "V", label: "v<sub>o</sub>(100 ms)"},
  steps: [
   [`Scale factor`, `1/(R<sub>s</sub>C<sub>f</sub>).`,
    `<p>1/(50 kΩ × 0.2 µF) = 100 s<sup>−1</sup></p>`],
   [`Integrate`, `v<sub>o</sub> = −(1/R<sub>s</sub>C<sub>f</sub>)∫v<sub>s</sub> dt; a constant input gives a ramp.`,
    `<p>v<sub>o</sub> = −100(−0.5)t = 50t V</p>`],
   [`Evaluate and check saturation`, `Within ±10 V?`,
    `<p>v<sub>o</sub> = 50 × 0.1 = <b>5 V</b> (inside the supplies)</p>`]
  ],
  answer: `<b>5 V</b>`
 },
 {
  topic: `Slope of the integrator ramp`, ref: `Lecture 7 §7.7 — the integrating amplifier`, slide: 17, difficulty: 1,
  question: `<p>For a constant input v<sub>s</sub> = 0.3 V, at what rate does v<sub>o</sub> change (V/s, with sign)?</p>${ENES205.figs.integ("20 kΩ", "1 µF", "0.3 V", "±12 V")}`,
  input: {kind: "num", accept: [-15.0], unit: "V/s", label: "dv<sub>o</sub>/dt"},
  steps: [
   [`KCL at the virtual ground`, `v<sub>s</sub>/R<sub>s</sub> + C<sub>f</sub> dv<sub>o</sub>/dt = 0.`,
    `<p>dv<sub>o</sub>/dt = −v<sub>s</sub>/(R<sub>s</sub>C<sub>f</sub>)</p>`],
   [`Evaluate`, ``,
    `<p>R<sub>s</sub>C<sub>f</sub> = 20 ms ⇒ dv<sub>o</sub>/dt = −(0.3)/0.02 = <b>−15 V/s</b></p>`]
  ],
  answer: `<b>−15 V/s</b>`
 }
]);

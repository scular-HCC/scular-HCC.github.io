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
 }
]);

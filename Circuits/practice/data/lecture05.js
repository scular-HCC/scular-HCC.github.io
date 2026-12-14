/* Lecture 5 practice problems: Operational Amplifiers (Nilsson & Riedel §5.1–5.7). */
ENES205.figs = ENES205.figs || {};
/* Lecture 5 figures: op-amp circuits. sup = supply text, e.g. "±10 V". */
ENES205.figs.inv = function (ri, rf, vs, sup, load) {
  var p = [["term", 0, 1, "v_s = " + vs, "l"], ["R", 0, 1, 2.2, 1, ri], ["w", 2.2, 1, 3, 1], ["dot", 2.4, 1],
           ["p", [[2.4, 1], [2.4, -0.2]]], ["R", 2.4, -0.2, 5.6, -0.2, rf], ["p", [[5.6, -0.2], [5.6, 1.5]]],
           ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3], ["dot", 5.6, 1.5], ["t", 4, 2.75, sup + " supplies"]];
  if (load) p.push(["w", 5, 1.5, 6.6, 1.5], ["R", 6.6, 1.5, 6.6, 2.9, load], ["dot", 6.6, 1.5], ["gnd", 6.6, 2.9], ["arr", 5.1, 1.5, 5.5, 1.5, "i_o", "a"], ["t", 7.0, 1.3, "v_o", "s"]);
  else p.push(["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"]);
  return ENES205.ckt({ w: load ? 6.6 : 6.4, h: 2.9, x0: -1.4, y0: -0.4, alt: "Inverting amplifier: input v_s = " + vs + " through " + ri + " to the − input; " + rf + " from the − input to the output; + input grounded; " + sup + " supplies" + (load ? "; load " + load + " from the output to ground, i_o out of the op-amp output" : ""), parts: p });
};
ENES205.figs.sum = function (ra, va, rb, vb, rf, sup) {
  return ENES205.ckt({ w: 6.4, h: 2.6, x0: -1.6, y0: -1, alt: "Summing amplifier: v_a = " + va + " through " + ra + " and v_b = " + vb + " through " + rb + " to the − input; " + rf + " feedback; + input grounded; " + sup + " supplies",
    parts: [["term", 0, 0.2, "v_a = " + va, "l"], ["R", 0, 0.2, 2, 0.2, ra], ["p", [[2, 0.2], [2.4, 0.2], [2.4, 1]]],
            ["term", 0, 1, "v_b = " + vb, "l"], ["R", 0, 1, 2, 1, rb, { side: "b" }], ["w", 2, 1, 3, 1], ["dot", 2.4, 1], ["dot", 2.4, 0.2],
            ["p", [[2.4, 0.2], [2.4, -0.6]]], ["R", 2.4, -0.6, 5.6, -0.6, rf], ["p", [[5.6, -0.6], [5.6, 1.5]]], ["dot", 5.6, 1.5],
            ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3], ["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"],
            ["t", 4, 2.75, sup + " supplies"]] });
};
ENES205.figs.noninv = function (vg, rtop, rbot, rs, rf, sup) {
  return ENES205.ckt({ w: 7.2, h: 3.8, alt: "Non-inverting amplifier: a " + vg + " source feeds a divider of " + rtop + " (top) and " + rbot + " (bottom); the midpoint drives the + input. " + rs + " from the − input to ground and " + rf + " from the − input to the output; " + sup + " supplies",
    parts: [["V", 0, 1, 0, 3, vg, { side: "l" }], ["gnd", 0, 3], ["R", 0, 1, 2, 1, rtop], ["dot", 2, 1], ["R", 2, 1, 2, 3, rbot], ["gnd", 2, 3],
            ["w", 2, 1, 4, 1], ["opamp", 4, 1.5, true], ["p", [[4, 2], [3.4, 2], [3.4, 2.7]]], ["dot", 3.4, 2.7],
            ["R", 3.4, 2.7, 3.4, 3.8, rs, { side: "l" }], ["gnd", 3.4, 3.8], ["R", 3.4, 2.7, 6.6, 2.7, rf, { side: "b" }], ["p", [[6.6, 2.7], [6.6, 1.5]]],
            ["w", 6, 1.5, 7.2, 1.5], ["dot", 6.6, 1.5], ["term", 7.2, 1.5, "v_o", "r"], ["t", 5.2, 0.4, sup + " supplies"]] });
};
ENES205.figs.diff = function (ra, rb, rc, rd, va, vb, sup) {
  return ENES205.ckt({ w: 7, h: 3.4, x0: -1.4, alt: "Difference amplifier: v_a = " + va + " through R_a = " + ra + " to the − input, R_b = " + rb + " from the − input to the output; v_b = " + vb + " through R_c = " + rc + " to the + input, R_d = " + rd + " from the + input to ground; " + sup + " supplies",
    parts: [["term", 0, 1, "v_a = " + va, "l"], ["R", 0, 1, 2.2, 1, "R_a = " + ra], ["w", 2.2, 1, 3.6, 1], ["dot", 2.8, 1],
            ["p", [[2.8, 1], [2.8, 0]]], ["R", 2.8, 0, 6.2, 0, "R_b = " + rb], ["p", [[6.2, 0], [6.2, 1.5]]], ["dot", 6.2, 1.5],
            ["term", 0, 2, "v_b = " + vb, "l"], ["R", 0, 2, 2.2, 2, "R_c = " + rc, { side: "b" }], ["w", 2.2, 2, 3.6, 2], ["dot", 2.8, 2],
            ["R", 2.8, 2, 2.8, 3.4, "R_d = " + rd, { side: "r" }], ["gnd", 2.8, 3.4],
            ["opamp", 3.6, 1.5], ["w", 5.6, 1.5, 7, 1.5], ["term", 7, 1.5, "v_o", "r"], ["t", 5.6, 2.6, sup + " supplies", "s"]] });
};
ENES205.figs.gains = function (a, b) {
  /* three small amplifiers for the matching question: a = [rf, ri] inverting, b = [rf, rs] non-inverting */
  function f(kind) {
    if (kind === 1) return ENES205.ckt({ w: 5.4, h: 2.6, x0: -0.6, y0: -0.6, scale: 0.6, alt: "(1) Inverting amplifier, R_f = " + a[0] + ", R_i = " + a[1],
      parts: [["t", -0.8, -0.4, "(1)", "s"], ["term", 0, 1, "v_g", "l"], ["R", 0, 1, 2, 1, a[1]], ["w", 2, 1, 2.6, 1], ["dot", 2.2, 1], ["p", [[2.2, 1], [2.2, -0.2]]],
              ["R", 2.2, -0.2, 5, -0.2, a[0]], ["p", [[5, -0.2], [5, 1.5]]], ["opamp", 2.6, 1.5], ["p", [[2.6, 2], [2.4, 2], [2.4, 2.3]]], ["gnd", 2.4, 2.3], ["w", 4.6, 1.5, 5.4, 1.5], ["term", 5.4, 1.5, "v_o", "r"]] });
    if (kind === 2) return ENES205.ckt({ w: 5.4, h: 3.2, x0: -0.6, scale: 0.6, alt: "(2) Non-inverting amplifier, R_f = " + b[0] + ", R_s = " + b[1],
      parts: [["t", -0.8, -0.4, "(2)", "s"], ["term", 0, 1, "v_g", "l"], ["w", 0, 1, 2.6, 1], ["opamp", 2.6, 1.5, true], ["p", [[2.6, 2], [2.2, 2], [2.2, 2.4]]], ["dot", 2.2, 2.4],
              ["R", 2.2, 2.4, 2.2, 3.2, b[1], { side: "l" }], ["gnd", 2.2, 3.2], ["R", 2.2, 2.4, 5, 2.4, b[0], { side: "b" }], ["p", [[5, 2.4], [5, 1.5]]], ["w", 4.6, 1.5, 5.4, 1.5], ["term", 5.4, 1.5, "v_o", "r"]] });
    return ENES205.ckt({ w: 5.4, h: 2.6, x0: -0.6, scale: 0.6, alt: "(3) Voltage follower: output tied to the − input, v_g on the + input",
      parts: [["t", -0.8, -0.4, "(3)", "s"], ["term", 0, 2, "v_g", "l"], ["w", 0, 2, 2.6, 2], ["opamp", 2.6, 1.5], ["p", [[2.6, 1], [2.2, 1], [2.2, 0.2], [5, 0.2], [5, 1.5]]],
              ["w", 4.6, 1.5, 5.4, 1.5], ["dot", 5, 1.5], ["term", 5.4, 1.5, "v_o", "r"]] });
  }
  return '<div class="ckt-row">' + f(1) + f(2) + f(3) + "</div>";
};


ENES205.addQuestions(5, [
 {
  topic: `The ideal op-amp rules`, ref: `Lecture 5 §5.1–5.2 — the ideal op-amp model`, slide: 7, difficulty: 1,
  question: `<p>Which statements about the ideal op-amp model are true? Select all that apply.</p>`,
  multi: true,
  choices: [`With negative feedback in the linear region, v<sub>p</sub> = v<sub>n</sub>.`,
            `No current enters either input: i<sub>p</sub> = i<sub>n</sub> = 0.`,
            `The output current is also zero.`,
            `The output can never exceed the supply voltages.`,
            `The rules hold even without negative feedback.`],
  correct: ["A", "B", "D"],
  steps: [
   [`Where the rules come from`, `A finite v<sub>o</sub> with A → ∞ forces v<sub>p</sub> − v<sub>n</sub> → 0; infinite input resistance forces zero input current.`,
    `<p>A ✔ and B ✔ (the "virtual short").</p>`],
   [`The output`, `Who supplies the load current?`,
    `<p>C is false: the power supplies provide output current. D ✔: −V<sub>CC</sub> ≤ v<sub>o</sub> ≤ V<sub>CC</sub>.</p>`],
   [`When they are valid`, `What keeps the op amp in its tiny linear region?`,
    `<p>E is false: negative feedback is required, and you must check v<sub>o</sub> is within the supplies.</p>`]
  ],
  answer: `<b>A, B and D</b>`
 },
 {
  topic: `Inverting amplifier and saturation`, ref: `Lecture 5 §5.3 — Example 1, gain and saturation`, slide: 9, difficulty: 2,
  question: `<p>Find v<sub>o</sub> for this inverting amplifier.</p>${ENES205.figs.inv("12 kΩ", "60 kΩ", "2.4 V", "±10 V")}`,
  input: { kind: "num", accept: [-10], unit: "V", label: "v<sub>o</sub>" },
  steps: [
   [`Gain`, `KCL at the virtual ground v<sub>n</sub> = 0 gives v<sub>o</sub> = −(R<sub>f</sub>/R<sub>i</sub>) v<sub>s</sub>.`,
    `<p>Gain = −60/12 = −5</p>`],
   [`Linear range`, `Linear while −10 ≤ −5v<sub>s</sub> ≤ 10.`,
    `<p>−2 V ≤ v<sub>s</sub> ≤ 2 V</p>`],
   [`Output`, `2.4 V is outside the linear range.`,
    `<p>−5 × 2.4 = −12 V would exceed the supply, so the output saturates: v<sub>o</sub> = <b>−10 V</b>.</p>`]
  ],
  answer: `<b>v<sub>o</sub> = −10 V</b> (saturated; the linear range is |v<sub>s</sub>| ≤ 2 V)`
 },
 {
  topic: `Inverting amplifier output current`, ref: `Lecture 5 §5.3 — Your turn 1(d), output current`, slide: 10, difficulty: 3,
  question: `<p>A 3 kΩ load is connected to this inverting amplifier. Find the current i<sub>o</sub> <b>out of</b> the op-amp output terminal.</p>${ENES205.figs.inv("10 kΩ", "120 kΩ", "0.5 V", "±15 V", "3 kΩ")}`,
  input: { kind: "num", accept: [-2.05], unit: "mA", label: "i<sub>o</sub> (out of the output)" },
  steps: [
   [`Output voltage`, `Gain −R<sub>f</sub>/R<sub>i</sub>; check it is within ±15 V.`,
    `<p>v<sub>o</sub> = −12 × 0.5 = −6 V (linear ✔)</p>`],
   [`Currents leaving the output node`, `The load and R<sub>f</sub> both connect to the output; v<sub>n</sub> = 0.`,
    `<p>Load: −6/3 k = −2 mA; &nbsp; R<sub>f</sub>: (−6 − 0)/120 k = −0.05 mA</p>`],
   [`KCL at the output`, `Current out of the op amp = sum of currents leaving through the load and R<sub>f</sub>.`,
    `<p>i<sub>o</sub> = −2 − 0.05 = <b>−2.05 mA</b>: current actually flows into the output terminal.</p>`]
  ],
  answer: `<b>i<sub>o</sub> = −2.05 mA</b>`
 },
 {
  topic: `Summing amplifier`, ref: `Lecture 5 §5.4 — Example 2, a summing amplifier`, slide: 14, difficulty: 2,
  question: `<p>Find v<sub>o</sub> for this summing amplifier.</p>${ENES205.figs.sum("20 kΩ", "1 V", "30 kΩ", "−0.5 V", "60 kΩ", "±12 V")}`,
  input: { kind: "num", accept: [-2], unit: "V", label: "v<sub>o</sub>" },
  steps: [
   [`KCL at the virtual ground`, `Each input sends v<sub>k</sub>/R<sub>k</sub> into the node; R<sub>f</sub> carries it to the output.`,
    `<p>v<sub>o</sub> = −(R<sub>f</sub>/R<sub>a</sub> v<sub>a</sub> + R<sub>f</sub>/R<sub>b</sub> v<sub>b</sub>) = −(3v<sub>a</sub> + 2v<sub>b</sub>)</p>`],
   [`Substitute`, `Keep the sign of v<sub>b</sub>.`,
    `<p>v<sub>o</sub> = −(3 − 1) = <b>−2 V</b>, inside ±12 V ✔</p>`],
   [`Going further`, `With v<sub>b</sub> = −0.5 V, which v<sub>a</sub> saturates the output?`,
    `<p>−(3v<sub>a</sub> − 1) = −12 ⇒ v<sub>a</sub> = 4.33 V</p>`]
  ],
  answer: `<b>v<sub>o</sub> = −2 V</b>`
 },
 {
  topic: `Non-inverting amplifier`, ref: `Lecture 5 §5.5 — Example 3, a non-inverting amplifier`, slide: 16, difficulty: 2,
  question: `<p>Find v<sub>o</sub>.</p>${ENES205.figs.noninv("0.8 V", "30 kΩ", "10 kΩ", "4 kΩ", "36 kΩ", "±15 V")}`,
  input: { kind: "num", accept: [2], unit: "V", label: "v<sub>o</sub>" },
  steps: [
   [`Input voltage`, `No current enters the + input, so the divider is unloaded.`,
    `<p>v<sub>p</sub> = 10/(30 + 10) × 0.8 = 0.2 V</p>`],
   [`Gain`, `Non-inverting gain = 1 + R<sub>f</sub>/R<sub>s</sub>.`,
    `<p>1 + 36/4 = 10</p>`],
   [`Output`, `Check it is within the supplies.`,
    `<p>v<sub>o</sub> = 10 × 0.2 = <b>2 V</b> ✔</p>`]
  ],
  answer: `<b>v<sub>o</sub> = 2 V</b>`
 },
 {
  topic: `Difference amplifier`, ref: `Lecture 5 §5.6 — Example 4, a difference amplifier`, slide: 18, difficulty: 2,
  question: `<p>Find v<sub>o</sub> for this difference amplifier.</p>${ENES205.figs.diff("5 kΩ", "25 kΩ", "5 kΩ", "25 kΩ", "1.2 V", "2 V", "±15 V")}`,
  input: { kind: "num", accept: [4], unit: "V", label: "v<sub>o</sub>" },
  steps: [
   [`Balanced?`, `If R<sub>a</sub>/R<sub>b</sub> = R<sub>c</sub>/R<sub>d</sub> the output is (R<sub>b</sub>/R<sub>a</sub>)(v<sub>b</sub> − v<sub>a</sub>).`,
    `<p>5/25 = 5/25 ✔ &nbsp; v<sub>o</sub> = 5(v<sub>b</sub> − v<sub>a</sub>)</p>`],
   [`Substitute`, `Only the difference is amplified.`,
    `<p>v<sub>o</sub> = 5(2 − 1.2) = <b>4 V</b></p>`],
   [`Linear range`, `−15 ≤ 5(2 − v<sub>a</sub>) ≤ 15.`,
    `<p>−1 V ≤ v<sub>a</sub> ≤ 5 V keeps the op amp linear.</p>`]
  ],
  answer: `<b>v<sub>o</sub> = 4 V</b>`
 },
 {
  topic: `Recognizing the gain`, ref: `Lecture 5 — concept check and key takeaways`, slide: 22, difficulty: 1,
  question: `<p>Give the voltage gain v<sub>o</sub>/v<sub>g</sub> of each circuit, in the order (1), (2), (3).</p>${ENES205.figs.gains(["30 kΩ", "6 kΩ"], ["10 kΩ", "10 kΩ"])}`,
  choices: [`−5, 2, 1`, `5, 1, 1`, `−5, 1, 0`, `−6, 2, 1`],
  correct: ["A"],
  steps: [
   [`Inverting`, `Gain = −R<sub>f</sub>/R<sub>i</sub>.`, `<p>−30/6 = −5</p>`],
   [`Non-inverting`, `Gain = 1 + R<sub>f</sub>/R<sub>s</sub>.`, `<p>1 + 1 = 2</p>`],
   [`Follower`, `R<sub>f</sub> = 0 (or R<sub>s</sub> removed).`, `<p>Gain = 1: v<sub>o</sub> = v<sub>g</sub>, a buffer.</p>`]
  ],
  answer: `<b>−5, 2, 1</b>`
 }
]);

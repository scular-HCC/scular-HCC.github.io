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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  topic: `Input range of an inverting amplifier`, ref: `Lecture 5 §5.3 — Example 1, unequal supplies`, slide: 9, difficulty: 2,
  question: `<p>For what range of v<sub>s</sub> does the op amp stay linear?</p>${ENES205.ckt({"w": 6.4, "h": 2.9, "alt": "Inverting amplifier: input v_s through 5 kΩ to the − input; 20 kΩ from the − input to the output; + input grounded; +10 V / −15 V supplies", "parts": [["term", 0, 1, "v_s", "l"], ["R", 0, 1, 2.2, 1, "5 kΩ"], ["w", 2.2, 1, 3, 1], ["dot", 2.4, 1], ["p", [[2.4, 1], [2.4, -0.2]]], ["R", 2.4, -0.2, 5.6, -0.2, "20 kΩ"], ["p", [[5.6, -0.2], [5.6, 1.5]]], ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3], ["dot", 5.6, 1.5], ["t", 4, 2.75, "+10 V / −15 V supplies"], ["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"]], "x0": -1.4, "y0": -0.4})}`,
  choices: [`−3.75 V ≤ v<sub>s</sub> ≤ 2.5 V`, `−15 V ≤ v<sub>s</sub> ≤ 10 V`, `−2.5 V ≤ v<sub>s</sub> ≤ 3.75 V`, `−40 V ≤ v<sub>s</sub> ≤ 60 V`],
  correct: ["C"],
  steps: [
   [`Gain`, `Virtual ground at the − input: v<sub>o</sub> = −(R<sub>f</sub>/R<sub>i</sub>)v<sub>s</sub>.`,
    `<p>v<sub>o</sub> = −4v<sub>s</sub></p>`],
   [`Keep the output between the supplies`, `−V<sub>neg</sub> ≤ v<sub>o</sub> ≤ +V<sub>pos</sub>.`,
    `<p>−15 ≤ −4v<sub>s</sub> ≤ 10</p>`],
   [`Divide by −4`, `Dividing by a negative number flips the inequalities.`,
    `<p><b>−2.5 V ≤ v<sub>s</sub> ≤ 3.75 V</b>. Unequal supplies give an unequal range.</p>`]
  ],
  answer: `<b>−2.5 V ≤ v<sub>s</sub> ≤ 3.75 V</b>`
 },
 {
  topic: `Designing an inverting amplifier`, ref: `Lecture 5 §5.3 — Your turn 1(a), choose R<sub>i</sub>`, slide: 10, difficulty: 1,
  question: `<p>Choose R<sub>i</sub> so that the gain v<sub>o</sub>/v<sub>s</sub> is −8.</p>${ENES205.ckt({"w": 6.4, "h": 2.9, "alt": "Inverting amplifier: input v_s through R_i to the − input; 80 kΩ from the − input to the output; + input grounded; ±9 V supplies", "parts": [["term", 0, 1, "v_s", "l"], ["R", 0, 1, 2.2, 1, "R_i"], ["w", 2.2, 1, 3, 1], ["dot", 2.4, 1], ["p", [[2.4, 1], [2.4, -0.2]]], ["R", 2.4, -0.2, 5.6, -0.2, "80 kΩ"], ["p", [[5.6, -0.2], [5.6, 1.5]]], ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3], ["dot", 5.6, 1.5], ["t", 4, 2.75, "±9 V supplies"], ["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"]], "x0": -1.4, "y0": -0.4})}`,
  input: {kind: "num", accept: [10.0], unit: "kΩ", label: "R<sub>i</sub>"},
  steps: [
   [`Inverting gain`, `v<sub>o</sub>/v<sub>s</sub> = −R<sub>f</sub>/R<sub>i</sub>.`,
    `<p>R<sub>f</sub>/R<sub>i</sub> = 8</p>`],
   [`Solve`, `R<sub>i</sub> = R<sub>f</sub>/|gain|.`,
    `<p>R<sub>i</sub> = 80/8 = <b>10 kΩ</b></p>`],
   [`Linear range`, `The output must stay within the supplies.`,
    `<p>|v<sub>s</sub>| ≤ 9/8 = 1.12 V</p>`]
  ],
  answer: `<b>R<sub>i</sub> = 10 kΩ</b>`
 },
 {
  topic: `Current in the input resistor`, ref: `Lecture 5 §5.3 — Your turn 1(c), the virtual ground`, slide: 11, difficulty: 1,
  question: `<p>Find the current in R<sub>i</sub>, flowing from the source toward the − input.</p>${ENES205.ckt({"w": 6.4, "h": 2.9, "alt": "Inverting amplifier: input v_s = 0.5 V through 10 kΩ to the − input; 80 kΩ from the − input to the output; + input grounded; ±9 V supplies", "parts": [["term", 0, 1, "v_s = 0.5 V", "l"], ["R", 0, 1, 2.2, 1, "10 kΩ"], ["w", 2.2, 1, 3, 1], ["dot", 2.4, 1], ["p", [[2.4, 1], [2.4, -0.2]]], ["R", 2.4, -0.2, 5.6, -0.2, "80 kΩ"], ["p", [[5.6, -0.2], [5.6, 1.5]]], ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3], ["dot", 5.6, 1.5], ["t", 4, 2.75, "±9 V supplies"], ["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"]], "x0": -1.4, "y0": -0.4})}`,
  input: {kind: "num", accept: [50.0], unit: "µA", label: "Current in R<sub>i</sub>"},
  steps: [
   [`Voltage at the − input`, `v<sub>n</sub> = v<sub>p</sub> = 0 (virtual ground).`,
    `<p>v<sub>n</sub> = 0</p>`],
   [`Ohm's law across R<sub>i</sub>`, `i = (v<sub>s</sub> − 0)/R<sub>i</sub>.`,
    `<p>i = 0.5 V / 10 kΩ = <b>50 µA</b></p>`],
   [`Where it goes`, `No current enters the input, so it all continues through R<sub>f</sub>.`,
    `<p>v<sub>o</sub> = 0 − R<sub>f</sub>i = −80 kΩ × 50 µA = −4 V</p>`]
  ],
  answer: `<b>50 µA</b>`
 },
 {
  topic: `Which input saturates a summer?`, ref: `Lecture 5 §5.4 — Example 2(b)`, slide: 14, difficulty: 2,
  question: `<p>With v<sub>b</sub> = 1 V, what positive v<sub>a</sub> drives the output to −12 V?</p>${ENES205.figs.sum("4 kΩ", "v_a", "10 kΩ", "1 V", "40 kΩ", "±12 V")}`,
  input: {kind: "num", accept: [0.8], unit: "V", label: "v<sub>a</sub>"},
  steps: [
   [`Output equation`, `KCL at the virtual ground.`,
    `<p>v<sub>o</sub> = −(40/4 v<sub>a</sub> + 40/10 v<sub>b</sub>) = −10v<sub>a</sub> − 4v<sub>b</sub></p>`],
   [`Set v<sub>o</sub> = −12 V`, `Substitute v<sub>b</sub>.`,
    `<p>−10v<sub>a</sub> − 4 = −12</p>`],
   [`Solve`, ``,
    `<p><b>v<sub>a</sub> = 0.8 V</b>; any larger value clips the output at −12 V.</p>`]
  ],
  answer: `<b>v<sub>a</sub> = 0.8 V</b>`
 },
 {
  topic: `Largest feedback resistor`, ref: `Lecture 5 §5.4 — Example 2(c)`, slide: 14, difficulty: 2,
  question: `<p>The inputs are v<sub>a</sub> = 0.5 V and v<sub>b</sub> = 1 V. What is the largest R<sub>f</sub> that keeps the op amp linear?</p>${ENES205.figs.sum("4 kΩ", "0.5 V", "10 kΩ", "1 V", "R_f", "±12 V")}`,
  input: {kind: "num", accept: [53.3333], unit: "kΩ", label: "R<sub>f</sub>"},
  steps: [
   [`Output in terms of R<sub>f</sub>`, `v<sub>o</sub> = −R<sub>f</sub>(v<sub>a</sub>/R<sub>a</sub> + v<sub>b</sub>/R<sub>b</sub>); kΩ and mA.`,
    `<p>v<sub>o</sub> = −R<sub>f</sub>(0.5/4 + 1/10) = −0.225R<sub>f</sub></p>`],
   [`Limit`, `v<sub>o</sub> ≥ −12 V.`,
    `<p>0.225R<sub>f</sub> ≤ 12 ⇒ <b>R<sub>f</sub> ≤ 53.3 kΩ</b></p>`]
  ],
  answer: `<b>R<sub>f</sub> = 53.3 kΩ</b>`
 },
 {
  topic: `When does a non-inverting amplifier saturate?`, ref: `Lecture 5 §5.5 — Example 3, a divider on the + input`, slide: 16, difficulty: 3,
  question: `<p>What value of R<sub>x</sub> drives the output to +5 V?</p>${ENES205.figs.noninv("0.6 V", "10 kΩ", "R_x", "5 kΩ", "45 kΩ", "±5 V")}`,
  input: {kind: "num", accept: [50.0], unit: "kΩ", label: "R<sub>x</sub>"},
  steps: [
   [`Voltage at the + input`, `No current enters the input, so the divider is unloaded.`,
    `<p>v<sub>p</sub> = R<sub>x</sub>/(R<sub>x</sub> + 10) × 0.6</p>`],
   [`Gain`, `1 + R<sub>f</sub>/R<sub>s</sub>.`,
    `<p>G = 1 + 45/5 = 10</p>`],
   [`Saturation`, `Set G·v<sub>p</sub> = 5 V.`,
    `<p>10 × 0.6 R<sub>x</sub> = 5(R<sub>x</sub> + 10) ⇒ <b>R<sub>x</sub> = 50 kΩ</b>; larger R<sub>x</sub> keeps v<sub>o</sub> stuck at 5 V.</p>`]
  ],
  answer: `<b>R<sub>x</sub> = 50 kΩ</b>`
 },
 {
  topic: `Input range of a non-inverting amplifier`, ref: `Lecture 5 §5.5 — Your turn 2(a)`, slide: 19, difficulty: 1,
  question: `<p>What is the largest positive v<sub>g</sub> for which the output is still linear?</p>${ENES205.ckt({"w": 6.4, "h": 3.8, "alt": "Non-inverting amplifier: v_g drives the + input directly; 2 kΩ from the − input to ground and 10 kΩ from the − input to the output; ±15 V supplies", "parts": [["term", 0, 1, "v_g", "l"], ["w", 0, 1, 3.2, 1], ["opamp", 3.2, 1.5, true], ["p", [[3.2, 2], [2.6, 2], [2.6, 2.7]]], ["dot", 2.6, 2.7], ["R", 2.6, 2.7, 2.6, 3.8, "2 kΩ", {"side": "l"}], ["gnd", 2.6, 3.8], ["R", 2.6, 2.7, 5.8, 2.7, "10 kΩ", {"side": "b"}], ["p", [[5.8, 2.7], [5.8, 1.5]]], ["w", 5.2, 1.5, 6.4, 1.5], ["dot", 5.8, 1.5], ["term", 6.4, 1.5, "v_o", "r"], ["t", 4.4, 0.4, "±15 V supplies"]], "x0": -1.2})}`,
  input: {kind: "num", accept: [2.5], unit: "V", label: "Largest v<sub>g</sub>"},
  steps: [
   [`Gain`, `v<sub>o</sub> = (1 + R<sub>f</sub>/R<sub>s</sub>)v<sub>g</sub>.`,
    `<p>G = 1 + 10/2 = 6</p>`],
   [`Limit`, `v<sub>o</sub> ≤ +15 V.`,
    `<p>v<sub>g</sub> ≤ 15/6 = <b>2.5 V</b> (and ≥ −2.5 V)</p>`]
  ],
  answer: `<b>2.5 V</b>`
 },
 {
  topic: `The voltage follower as a buffer`, ref: `Lecture 5 §5.5 — the voltage follower`, slide: 15, difficulty: 2,
  question: `<p>How much current does the 1 kΩ load draw?</p>${ENES205.ckt({"w": 6.4, "h": 3.2, "alt": "A 2 V source with 10 kΩ internal resistance drives the + input of a voltage follower (output tied to the − input); a 1 kΩ load is connected from the output to ground", "parts": [["V", 0, 1.5, 0, 3, "2 V", {"side": "l"}], ["gnd", 0, 3], ["p", [[0, 1.5], [0, 2]]], ["R", 0, 2, 2.6, 2, "10 kΩ", {"side": "b"}], ["opamp", 2.6, 1.5], ["p", [[2.6, 1], [2.2, 1], [2.2, 0.2], [5, 0.2], [5, 1.5]]], ["w", 4.6, 1.5, 5.8, 1.5], ["dot", 5, 1.5], ["R", 5.8, 1.5, 5.8, 3, "1 kΩ"], ["gnd", 5.8, 3], ["dot", 5.8, 1.5], ["t", 6.4, 1.2, "v_o", "s"]]})}`,
  input: {kind: "num", accept: [2.0], unit: "mA", label: "Load current"},
  steps: [
   [`No input current`, `i<sub>p</sub> = 0, so nothing flows in the source resistance.`,
    `<p>v<sub>p</sub> = 2 V (no drop across 10 kΩ)</p>`],
   [`Follower`, `v<sub>n</sub> = v<sub>p</sub> and the output is tied to v<sub>n</sub>.`,
    `<p>v<sub>o</sub> = 2 V</p>`],
   [`Load current`, `Supplied by the op amp's power supplies, not by the source.`,
    `<p>i = 2 V / 1 kΩ = <b>2 mA</b>. Connected directly, the load would see only 0.182 V.</p>`]
  ],
  answer: `<b>2 mA</b>`
 },
 {
  topic: `Input range of a difference amplifier`, ref: `Lecture 5 §5.6 — Example 4`, slide: 18, difficulty: 2,
  question: `<p>v<sub>b</sub> = 3 V. For what range of v<sub>a</sub> is the op amp linear?</p>${ENES205.figs.diff("2 kΩ", "10 kΩ", "2 kΩ", "10 kΩ", "v_a", "3 V", "±10 V")}`,
  choices: [`−2 V ≤ v<sub>a</sub> ≤ 2 V`, `−7 V ≤ v<sub>a</sub> ≤ 13 V`, `−1 V ≤ v<sub>a</sub> ≤ 3 V`, `1 V ≤ v<sub>a</sub> ≤ 5 V`],
  correct: ["D"],
  steps: [
   [`Balanced?`, `R<sub>a</sub>/R<sub>b</sub> = R<sub>c</sub>/R<sub>d</sub>.`,
    `<p>2/10 = 2/10 ✔ ⇒ v<sub>o</sub> = 5(v<sub>b</sub> − v<sub>a</sub>)</p>`],
   [`Inequality`, `Keep the output within the supplies.`,
    `<p>−10 ≤ 5(3 − v<sub>a</sub>) ≤ 10 ⇒ 3 − 2 ≤ v<sub>a</sub> ≤ 3 + 2</p>`],
   [`Result`, ``,
    `<p><b>1 V ≤ v<sub>a</sub> ≤ 5 V</b></p>`]
  ],
  answer: `<b>1 V ≤ v<sub>a</sub> ≤ 5 V</b>`
 },
 {
  topic: `Driving a difference amplifier to saturation`, ref: `Lecture 5 §5.6 — Your turn 2(b)`, slide: 20, difficulty: 2,
  question: `<p>With v<sub>a</sub> = 1 V, what v<sub>b</sub> drives the output to +15 V?</p>${ENES205.figs.diff("5 kΩ", "20 kΩ", "5 kΩ", "20 kΩ", "1 V", "v_b", "±15 V")}`,
  input: {kind: "num", accept: [4.75], unit: "V", label: "v<sub>b</sub>"},
  steps: [
   [`Balanced gain`, `R<sub>a</sub>/R<sub>b</sub> = R<sub>c</sub>/R<sub>d</sub>.`,
    `<p>v<sub>o</sub> = (20/5)(v<sub>b</sub> − v<sub>a</sub>) = 4(v<sub>b</sub> − 1)</p>`],
   [`Set the output to +15 V`, ``,
    `<p>4(v<sub>b</sub> − 1) = 15 ⇒ <b>v<sub>b</sub> = 4.75 V</b></p>`]
  ],
  answer: `<b>v<sub>b</sub> = 4.75 V</b>`
 },
 {
  topic: `An unbalanced difference amplifier`, ref: `Lecture 5 §5.6 — the general difference-amplifier equation`, slide: 17, difficulty: 3,
  question: `<p>The resistor ratios are <i>not</i> balanced. Find v<sub>o</sub>.</p>${ENES205.figs.diff("5 kΩ", "20 kΩ", "10 kΩ", "30 kΩ", "1 V", "2 V", "±15 V")}`,
  input: {kind: "num", accept: [3.5], unit: "V", label: "v<sub>o</sub>"},
  steps: [
   [`Voltage at the + input`, `Unloaded divider R<sub>c</sub>, R<sub>d</sub>.`,
    `<p>v<sub>p</sub> = 30/(10 + 30) × 2 = 1.5 V = v<sub>n</sub></p>`],
   [`KCL at the − input`, `(v<sub>n</sub> − v<sub>a</sub>)/R<sub>a</sub> + (v<sub>n</sub> − v<sub>o</sub>)/R<sub>b</sub> = 0.`,
    `<p>(1.5 − 1)/5 + (1.5 − v<sub>o</sub>)/20 = 0</p>`],
   [`Solve`, ``,
    `<p><b>v<sub>o</sub> = 3.5 V</b> (balanced-formula shortcut does not apply)</p>`]
  ],
  answer: `<b>v<sub>o</sub> = 3.5 V</b>`
 },
 {
  topic: `How narrow is the linear region?`, ref: `Lecture 5 §5.1–5.2 — transfer characteristic and open-loop gain`, slide: 6, difficulty: 1,
  question: `<p>An op amp has open-loop gain A = 200000 and ±15 V supplies. How wide (in each direction) is the input range v<sub>p</sub> − v<sub>n</sub> of its linear region?</p>${ENES205.plot({"alt": "Op-amp transfer characteristic: v_o = A(v_p − v_n) in a very narrow linear region, saturating at ±15 V", "x": [-2, 2], "y": [-19.5, 19.5], "lines": [[[-2, -15], [-0.6, -15], [0.6, 15], [2, 15]]], "xt": [[-0.6, "−75 µV"], [0.6, "75 µV"]], "yt": [-15, 15], "xl": "v_p − v_n", "yl": "v_o [V]"})}`,
  input: {kind: "num", accept: [75.0], unit: "µV", label: "Edge of the linear region"},
  steps: [
   [`Linear region`, `v<sub>o</sub> = A(v<sub>p</sub> − v<sub>n</sub>) until v<sub>o</sub> reaches a supply.`,
    `<p>|v<sub>p</sub> − v<sub>n</sub>| ≤ 15/200000</p>`],
   [`Evaluate`, ``,
    `<p>= <b>75 µV</b></p>`],
   [`Why it matters`, `This is why negative feedback is needed.`,
    `<p>Such a tiny window justifies the ideal rule v<sub>p</sub> = v<sub>n</sub>: with feedback, the output adjusts to keep the inputs within microvolts of each other.</p>`]
  ],
  answer: `<b>±75 µV</b>`
 },
 {
  topic: `A saturated output`, ref: `Lecture 5 — concept check 4, check the supplies`, slide: 22, difficulty: 1,
  question: `<p>Find v<sub>o</sub>.</p>${ENES205.ckt({"w": 6.4, "h": 2.9, "alt": "Inverting amplifier: input v_s = 2 V through 10 kΩ to the − input; 100 kΩ from the − input to the output; + input grounded; ±12 V supplies", "parts": [["term", 0, 1, "v_s = 2 V", "l"], ["R", 0, 1, 2.2, 1, "10 kΩ"], ["w", 2.2, 1, 3, 1], ["dot", 2.4, 1], ["p", [[2.4, 1], [2.4, -0.2]]], ["R", 2.4, -0.2, 5.6, -0.2, "100 kΩ"], ["p", [[5.6, -0.2], [5.6, 1.5]]], ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3], ["dot", 5.6, 1.5], ["t", 4, 2.75, "±12 V supplies"], ["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"]], "x0": -1.4, "y0": -0.4})}`,
  input: {kind: "num", accept: [-12.0], unit: "V", label: "v<sub>o</sub>"},
  steps: [
   [`Linear formula`, `v<sub>o</sub> = −(R<sub>f</sub>/R<sub>i</sub>)v<sub>s</sub>.`,
    `<p>−10 × 2 = −20 V</p>`],
   [`Check the supplies`, `The output cannot go beyond ±12 V.`,
    `<p>|−20| &gt; 12: the op amp saturates, <b>v<sub>o</sub> = −12 V</b></p>`]
  ],
  answer: `<b>v<sub>o</sub> = −12 V</b> (saturated)`
 },
 {
  topic: `A three-input summing amplifier`, ref: `Lecture 5 §5.4 — add more inputs the same way`, slide: 13, difficulty: 2,
  question: `<p>Find v<sub>o</sub>.</p>${ENES205.ckt({"w": 6.4, "h": 2.6, "alt": "Three-input summing amplifier: inputs 0.4 V through 10 kΩ, −1 V through 20 kΩ, 2 V through 40 kΩ to the − input; feedback 40 kΩ; + input grounded; ±15 V supplies", "parts": [["term", 0, -0.2, "v_1 = 0.4 V", "l"], ["R", 0, -0.2, 2, -0.2, "10 kΩ", {"side": "a"}], ["w", 2, -0.2, 2.4, -0.2], ["dot", 2.4, -0.2], ["term", 0, 0.6, "v_2 = −1 V", "l"], ["R", 0, 0.6, 2, 0.6, "20 kΩ", {"side": "a"}], ["w", 2, 0.6, 2.4, 0.6], ["dot", 2.4, 0.6], ["term", 0, 1.4, "v_3 = 2 V", "l"], ["R", 0, 1.4, 2, 1.4, "40 kΩ", {"side": "b"}], ["w", 2, 1.4, 2.4, 1.4], ["dot", 2.4, 1.4], ["p", [[2.4, -0.2], [2.4, 1.4]]], ["w", 2.4, 1, 3, 1], ["p", [[2.4, -0.2], [2.4, -0.9]]], ["R", 2.4, -0.9, 5.6, -0.9, "40 kΩ"], ["p", [[5.6, -0.9], [5.6, 1.5]]], ["dot", 5.6, 1.5], ["opamp", 3, 1.5], ["p", [[3, 2], [2.8, 2], [2.8, 2.3]]], ["gnd", 2.8, 2.3], ["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"], ["t", 4.2, 2.75, "±15 V supplies"]], "x0": -1.8, "y0": -1.3})}`,
  input: {kind: "num", accept: [-1.6], unit: "V", label: "v<sub>o</sub>"},
  steps: [
   [`KCL at the virtual ground`, `Each input contributes v<sub>k</sub>/R<sub>k</sub>; the sum flows through R<sub>f</sub>.`,
    `<p>v<sub>o</sub> = −R<sub>f</sub>(v<sub>1</sub>/R<sub>1</sub> + v<sub>2</sub>/R<sub>2</sub> + v<sub>3</sub>/R<sub>3</sub>)</p>`],
   [`Each gain`, `R<sub>f</sub>/R<sub>k</sub>.`,
    `<p>4×(0.4) = 1.6 V , 2×(−1) = −2 V , 1×(2) = 2 V</p>`],
   [`Add and invert`, `Check it is within ±15 V.`,
    `<p>v<sub>o</sub> = −(1.6 − 2 + 2) = <b>−1.6 V</b></p>`]
  ],
  answer: `<b>v<sub>o</sub> = −1.6 V</b>`
 }
]);

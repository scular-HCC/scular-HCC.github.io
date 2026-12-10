/* Lecture 3 practice problems: Simple Resistive Circuits (Nilsson & Riedel §3.1–3.7). */
ENES205.figs = ENES205.figs || {};
/* Lecture 3 figures */
ENES205.figs.rab = function (r1, rp, ra, rb, r2) {
  return ENES205.ckt({ w: 3.8, h: 2.2, alt: "From terminal a, " + r1 + " to node x; from x to node y, " + rp + " in parallel with " + ra + " in series with " + rb + "; from y, " + r2 + " to terminal b",
    parts: [["term", 0, 0, "a", "l"], ["R", 0, 0, 2, 0, r1], ["dot", 2, 0], ["t", 2, -0.35, "x"], ["R", 2, 0, 2, 2.2, rp, { side: "l" }], ["R", 2, 0, 3.8, 0, ra],
            ["R", 3.8, 0, 3.8, 2.2, rb], ["w", 3.8, 2.2, 2, 2.2], ["dot", 2, 2.2], ["t", 2, 2.55, "y"], ["R", 2, 2.2, 0, 2.2, r2, { side: "b" }], ["term", 0, 2.2, "b", "l"]] });
};
ENES205.figs.par3 = function (a, b, c) {
  return ENES205.ckt({ w: 3.6, h: 2, scale: 0.9, alt: "Three resistors, " + a + ", " + b + " and " + c + ", in parallel between terminals a and b",
    parts: [["term", 0, 0, "a", "l"], ["term", 0, 2, "b", "l"], ["w", 0, 0, 3.4, 0], ["w", 0, 2, 3.4, 2], ["R", 1, 0, 1, 2, a], ["R", 2.2, 0, 2.2, 2, b], ["R", 3.4, 0, 3.4, 2, c],
            ["dot", 1, 0], ["dot", 2.2, 0], ["dot", 1, 2], ["dot", 2.2, 2]] });
};
ENES205.figs.divider = function (vs, r1, r2, rl) {
  return ENES205.ckt({ w: 4, h: 2.4, alt: vs + " source, " + r1 + " in series, " + r2 + " to ground with v_o across it, and a load " + rl + " (dashed) across " + r2,
    parts: [["V", 0, 0, 0, 2.4, vs, { side: "l" }], ["R", 0, 0, 2, 0, r1], ["R", 2, 0, 2, 2.4, r2, { side: "l" }], ["w", 0, 2.4, 3.4, 2.4], ["dot", 2, 0], ["dot", 2, 2.4],
            ["w", 2, 0, 3.4, 0, "", { dashed: true }], ["R", 3.4, 0, 3.4, 2.4, rl, { dashed: true, side: "l" }], ["t", 3.4, 2.75, "load"], ["pm", 4.1, 0.6, 4.1, 1.8, "v_o"]] });
};
ENES205.figs.cdiv = function (is, a, b, c) {
  return ENES205.ckt({ w: 4.4, h: 2.2, alt: "Current source " + is + " pointing up, in parallel with " + a + ", " + b + " and " + c,
    parts: [["I", 0, 2.2, 0, 0, is, { side: "l" }], ["w", 0, 0, 4.2, 0], ["w", 0, 2.2, 4.2, 2.2], ["R", 1.6, 0, 1.6, 2.2, a], ["R", 2.9, 0, 2.9, 2.2, b],
            ["R", 4.2, 0, 4.2, 2.2, c], ["arr", 1.35, 0.25, 1.35, 0.7, "i_1", "l"], ["arr", 2.65, 0.25, 2.65, 0.7, "i_2", "l"], ["arr", 3.95, 0.25, 3.95, 0.7, "i_3", "l"],
            ["dot", 1.6, 0], ["dot", 2.9, 0], ["dot", 1.6, 2.2], ["dot", 2.9, 2.2], ["pm", 0.7, 0.7, 0.7, 1.7, "v"]] });
};
ENES205.figs.reduce = function (vs, rs, ra, rm, rb1, rb2) {
  return ENES205.ckt({ w: 7, h: 2.6, alt: vs + " source, " + rs + " to node A, " + ra + " from A to ground, " + rm + " from A to node B, then " + rb1 + " and " + rb2 + " in parallel from B to ground; i_o flows down through " + rb2,
    parts: [["V", 0, 0, 0, 2.6, vs, { side: "l" }], ["R", 0, 0, 2, 0, rs], ["arr", 0.25, 0.35, 0.75, 0.35, "i_s", "b"], ["dot", 2, 0], ["t", 2, -0.38, "A"], ["R", 2, 0, 2, 2.6, ra, { side: "l" }],
            ["R", 2, 0, 4.4, 0, rm], ["dot", 4.4, 0], ["t", 4.4, -0.38, "B"], ["R", 4.4, 0, 4.4, 2.6, rb1, { side: "l" }], ["w", 4.4, 0, 6.6, 0], ["R", 6.6, 0, 6.6, 2.6, rb2],
            ["arr", 6.3, 1.0, 6.3, 1.6, "i_o", "l"], ["w", 0, 2.6, 6.6, 2.6], ["dot", 2, 2.6], ["dot", 4.4, 2.6], ["pm", 4.75, 0.6, 4.75, 2.0, "v_o"]] });
};
ENES205.figs.meter = function (rating) {
  return ENES205.ckt({ w: 4, h: 0.6, scale: 0.9, alt: "Voltmeter: series resistor R_v and the meter movement (" + rating + ") between the + and − terminals",
    parts: [["term", 0, 0, "+", "l"], ["R", 0, 0, 1.8, 0, "R_v"], ["G", 1.8, 0, 3.8, 0, ""], ["t", 1.9, 0.55, "movement: " + rating], ["term", 3.8, 0, "−", "r"], ["box", -0.25, -0.8, 4.3, 1.75, "voltmeter"]] });
};
ENES205.figs.bridge = function (r1, r2, r3) {
  return ENES205.ckt({ w: 6.4, h: 3.6, alt: "Wheatstone bridge: source across top and bottom nodes; " + r1 + " top-left, " + r2 + " top-right, " + r3 + " bottom-left, R_x bottom-right; galvanometer G between the left and right nodes",
    parts: [["R", 4, 0, 2.4, 1.5, "R_1 = " + r1, { side: "l" }], ["R", 4, 0, 5.6, 1.5, "R_2 = " + r2, { side: "r" }], ["R", 2.4, 1.5, 4, 3, "R_3 = " + r3, { side: "l" }], ["R", 5.6, 1.5, 4, 3, "R_x", { side: "r" }],
            ["G", 2.4, 1.5, 5.6, 1.5, ""], ["dot", 4, 0], ["dot", 4, 3], ["dot", 2.4, 1.5], ["dot", 5.6, 1.5],
            ["p", [[4, 0], [4, -0.4], [0, -0.4]]], ["V", 0, -0.4, 0, 3.4, "v_s", { side: "l" }], ["p", [[0, 3.4], [4, 3.4], [4, 3]]]] });
};
ENES205.figs.delta = function (ab, bc, ca) {
  return ENES205.ckt({ w: 3.2, h: 2.6, scale: 0.9, alt: "Delta network: " + ab + " between a and b, " + bc + " between b and c, " + ca + " between c and a",
    parts: [["R", 0, 0, 3.2, 0, ab], ["R", 3.2, 0, 1.6, 2.6, bc, { side: "r" }], ["R", 1.6, 2.6, 0, 0, ca, { side: "l" }], ["term", 0, 0, "a", "l"], ["term", 3.2, 0, "b", "r"], ["term", 1.6, 2.6, "c", "b"]] });
};

ENES205.addQuestions(3, [
 {
  topic: `Equivalent resistance of a network`, ref: `Lecture 3 §3.1–3.2 — Example 1, reducing a network`, slide: 7, difficulty: 1,
  question: `<p>Find R<sub>ab</sub> for this network:</p>${ENES205.figs.rab("4 Ω", "12 Ω", "2 Ω", "4 Ω", "2 Ω")}`,
  input: { kind: "num", accept: [10], unit: "Ω", label: "R<sub>ab</sub>" },
  steps: [
   [`Start farthest from the terminals`, `The 2 Ω and 4 Ω carry the same current: series.`,
    `<p>2 + 4 = 6 Ω</p>`],
   [`Parallel pair`, `Product over sum for two resistors.`,
    `<p>12 ∥ 6 = 72/18 = 4 Ω</p>`],
   [`Series to the terminals`, `Now 4 Ω, 4 Ω and 2 Ω are in series.`,
    `<p>R<sub>ab</sub> = 4 + 4 + 2 = <b>10 Ω</b></p>`]
  ],
  answer: `<b>R<sub>ab</sub> = 10 Ω</b>`
 },
 {
  topic: `Three resistors in parallel`, ref: `Lecture 3 §3.1–3.2 — Your turn 1(b), conductances add`, slide: 8, difficulty: 1,
  question: `<p>Find the equivalent resistance seen at a–b.</p>${ENES205.figs.par3("12 Ω", "24 Ω", "8 Ω")}`,
  input: { kind: "num", accept: [4], unit: "Ω", label: "R<sub>eq</sub>" },
  steps: [
   [`Add conductances`, `1/R<sub>eq</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub>. Use a common denominator of 24.`,
    `<p>1/R<sub>eq</sub> = 2/24 + 1/24 + 3/24 = 6/24</p>`],
   [`Invert`, `Do not forget to flip the fraction.`,
    `<p>R<sub>eq</sub> = 24/6 = <b>4 Ω</b>, smaller than the smallest resistor (8 Ω) ✔</p>`]
  ],
  answer: `<b>4 Ω</b>`
 },
 {
  topic: `A loaded voltage divider`, ref: `Lecture 3 §3.3–3.4 — Example 2, divider under load`, slide: 11, difficulty: 2,
  question: `<p>Find v<sub>o</sub> with the 20 kΩ load connected (no-load v<sub>o</sub> is 19.2 V).</p>${ENES205.figs.divider("48 V", "30 kΩ", "20 kΩ", "20 kΩ")}`,
  input: { kind: "num", accept: [12], unit: "V", label: "v<sub>o</sub> (loaded)" },
  steps: [
   [`No-load reference`, `Voltage divider: v<sub>o</sub> = R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>) · v<sub>s</sub>.`,
    `<p>v<sub>o</sub> = 20/50 × 48 = 19.2 V</p>`],
   [`Combine the load first`, `The load is in parallel with R<sub>2</sub>, not with the whole divider.`,
    `<p>20 ∥ 20 = 10 kΩ</p>`],
   [`Divide again`, `Use the combined resistance in the divider.`,
    `<p>v<sub>o</sub> = 10/(30 + 10) × 48 = <b>12 V</b>: the load pulls the output down from 19.2 V.</p>`]
  ],
  answer: `<b>v<sub>o</sub> = 12 V</b> (19.2 V with no load)`
 },
 {
  topic: `Current division`, ref: `Lecture 3 §3.3–3.4 — Example 3, splitting a current three ways`, slide: 13, difficulty: 1,
  question: `<p>Find the current i<sub>1</sub> in the 6 kΩ resistor.</p>${ENES205.figs.cdiv("18 mA", "6 kΩ", "12 kΩ", "12 kΩ")}`,
  input: { kind: "num", accept: [9], unit: "mA", label: "i<sub>6k</sub>" },
  steps: [
   [`Equivalent resistance`, `Conductances add.`,
    `<p>1/R<sub>eq</sub> = 1/6 + 1/12 + 1/12 = 4/12 ⇒ R<sub>eq</sub> = 3 kΩ</p>`],
   [`Common voltage`, `v = R<sub>eq</sub> i<sub>s</sub>.`,
    `<p>v = (3 kΩ)(18 mA) = 54 V</p>`],
   [`Branch current`, `i<sub>k</sub> = v/R<sub>k</sub>, or i<sub>k</sub> = (R<sub>eq</sub>/R<sub>k</sub>) i<sub>s</sub>.`,
    `<p>i<sub>6k</sub> = 54/6 = <b>9 mA</b>; each 12 kΩ takes 4.5 mA. KCL: 9 + 4.5 + 4.5 = 18 ✔</p>`]
  ],
  answer: `<b>9 mA</b>`
 },
 {
  topic: `Reduce, then back-substitute`, ref: `Lecture 3 §3.1–3.4 — Example 4 and Your turn 3`, slide: 17, difficulty: 3,
  question: `<p>Find i<sub>o</sub>, then check the power balance.</p>${ENES205.figs.reduce("48 V", "3 Ω", "12 Ω", "2 Ω", "6 Ω", "3 Ω")}`,
  input: { kind: "num", accept: [4], unit: "A", label: "i<sub>o</sub>" },
  steps: [
   [`Reduce from the far end`, `6 ∥ 3, then add the 2 Ω, then combine with 12 Ω.`,
    `<p>6 ∥ 3 = 2 Ω; 2 + 2 = 4 Ω; 12 ∥ 4 = 3 Ω</p>`],
   [`Source current`, `Add the 3 Ω series resistor.`,
    `<p>R<sub>eq</sub> = 3 + 3 = 6 Ω, &nbsp; i<sub>s</sub> = 48/6 = 8 A</p>`],
   [`Voltage at A`, `Voltage division between the 3 Ω and the 3 Ω equivalent.`,
    `<p>v<sub>A</sub> = 3/6 × 48 = 24 V</p>`],
   [`Right branch`, `The right branch is 4 Ω total; divide again to get v<sub>o</sub>.`,
    `<p>i<sub>right</sub> = 24/4 = 6 A, &nbsp; v<sub>o</sub> = (2 Ω)(6 A) = 12 V</p>`],
   [`Ohm's law and power check`, `i<sub>o</sub> = v<sub>o</sub>/3.`,
    `<p>i<sub>o</sub> = 12/3 = <b>4 A</b> (and 2 A in the 6 Ω).<br>Power: 48 × 8 = 384 W = 192 + 48 + 72 + 24 + 48 ✔</p>`]
  ],
  answer: `<b>i<sub>o</sub> = 4 A</b>`
 },
 {
  topic: `Designing a voltmeter`, ref: `Lecture 3 §3.5 — Your turn 4, voltmeter design`, slide: 23, difficulty: 2,
  question: `<p>A d'Arsonval movement is rated 50 mV, 1 mA full scale. What series resistor R<sub>v</sub> turns it into a voltmeter that reads 20 V full scale?</p>${ENES205.figs.meter("50 mV, 1 mA")}`,
  input: { kind: "num", accept: [19950], unit: "Ω", label: "R<sub>v</sub>" },
  steps: [
   [`Movement resistance`, `R<sub>m</sub> = (rated voltage)/(rated current).`,
    `<p>R<sub>m</sub> = 0.05/0.001 = 50 Ω</p>`],
   [`Total meter resistance`, `At full scale, 20 V across the meter drives exactly 1 mA.`,
    `<p>R<sub>v</sub> + R<sub>m</sub> = 20/0.001 = 20 kΩ</p>`],
   [`Series resistor`, `Subtract the movement.`,
    `<p>R<sub>v</sub> = 20 000 − 50 = <b>19 950 Ω</b></p><p>The meter looks like 20 kΩ: it reads accurately only across resistances much smaller than 20 kΩ.</p>`]
  ],
  answer: `<b>R<sub>v</sub> = 19.95 kΩ</b>`
 },
 {
  topic: `The Wheatstone bridge`, ref: `Lecture 3 §3.6 — Wheatstone bridge balance`, slide: 25, difficulty: 1,
  question: `<p>The galvanometer reads zero when the adjustable arm is set to R<sub>3</sub> = 250 Ω. Find R<sub>x</sub>.</p>${ENES205.figs.bridge("100 Ω", "1000 Ω", "250 Ω")}`,
  input: { kind: "num", accept: [2500], unit: "Ω", label: "R<sub>x</sub>" },
  steps: [
   [`Balance condition`, `No current in G and no voltage across it: R<sub>1</sub>i<sub>1</sub> = R<sub>2</sub>i<sub>2</sub> and R<sub>3</sub>i<sub>1</sub> = R<sub>x</sub>i<sub>2</sub>. Divide.`,
    `<p>R<sub>x</sub> = (R<sub>2</sub>/R<sub>1</sub>) R<sub>3</sub></p>`],
   [`Substitute`, `R<sub>2</sub>/R<sub>1</sub> = 10.`,
    `<p>R<sub>x</sub> = 10 × 250 = <b>2500 Ω</b></p>`]
  ],
  answer: `<b>R<sub>x</sub> = 2.5 kΩ</b>`
 },
 {
  topic: `Δ–Y conversion`, ref: `Lecture 3 §3.7 — Δ–Y equivalents, Example 6`, slide: 26, difficulty: 2,
  question: `<p>Find the equivalent Y resistors R<sub>a</sub>, R<sub>b</sub>, R<sub>c</sub> (each connects its terminal to a centre node) for this Δ:</p>${ENES205.figs.delta("20 Ω", "30 Ω", "50 Ω")}`,
  choices: [`R<sub>a</sub> = 10 Ω, R<sub>b</sub> = 6 Ω, R<sub>c</sub> = 15 Ω`, `R<sub>a</sub> = 6 Ω, R<sub>b</sub> = 15 Ω, R<sub>c</sub> = 10 Ω`,
            `R<sub>a</sub> = 15 Ω, R<sub>b</sub> = 10 Ω, R<sub>c</sub> = 6 Ω`, `R<sub>a</sub> = R<sub>b</sub> = R<sub>c</sub> = 33.3 Ω`],
  correct: ["A"],
  steps: [
   [`Δ → Y rule`, `Each Y resistor = (product of the two Δ resistors touching that terminal) ÷ (sum of all three).`,
    `<p>Sum = 20 + 30 + 50 = 100 Ω</p>`],
   [`Terminal a`, `R<sub>ab</sub> and R<sub>ca</sub> touch terminal a.`,
    `<p>R<sub>a</sub> = (20)(50)/100 = 10 Ω</p>`],
   [`Terminals b and c`, `b touches R<sub>ab</sub>, R<sub>bc</sub>; c touches R<sub>bc</sub>, R<sub>ca</sub>.`,
    `<p>R<sub>b</sub> = (20)(30)/100 = 6 Ω, &nbsp; R<sub>c</sub> = (30)(50)/100 = 15 Ω</p>`]
  ],
  answer: `<b>R<sub>a</sub> = 10 Ω, R<sub>b</sub> = 6 Ω, R<sub>c</sub> = 15 Ω</b>`
 }
]);

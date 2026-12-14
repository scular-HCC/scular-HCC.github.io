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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  topic: `Series and parallel together`, ref: `Lecture 3 §3.1–3.2 — Your turn 1(a), which resistors share both nodes?`, slide: 8, difficulty: 1,
  question: `<p>Find R<sub>ab</sub>.</p>${ENES205.ckt({"w": 3.6, "h": 2.2, "alt": "From terminal a: 10 Ω along the top to a node; 30 Ω and 60 Ω both connect that node to a lower node; 5 Ω runs from the lower node back along the bottom to terminal b", "parts": [["term", 0, 0, "a", "l"], ["R", 0, 0, 2, 0, "10 Ω"], ["dot", 2, 0], ["R", 2, 0, 2, 2.2, "30 Ω", {"side": "l"}], ["w", 2, 0, 3.6, 0], ["R", 3.6, 0, 3.6, 2.2, "60 Ω"], ["w", 2, 2.2, 3.6, 2.2], ["dot", 2, 2.2], ["R", 2, 2.2, 0, 2.2, "5 Ω", {"side": "b"}], ["term", 0, 2.2, "b", "l"]]})}`,
  input: {kind: "num", accept: [35.0], unit: "Ω", label: "R<sub>ab</sub>"},
  steps: [
   [`Find the parallel pair`, `Parallel resistors connect the same two nodes.`,
    `<p>30 Ω and 60 Ω share both nodes: 30 ∥ 60 = 1800/90 = 20 Ω</p>`],
   [`Series path`, `What is left carries one current from a to b.`,
    `<p>R<sub>ab</sub> = 10 + 20 + 5 = <b>35 Ω</b></p>`]
  ],
  answer: `<b>R<sub>ab</sub> = 35 Ω</b>`
 },
 {
  topic: `Equal resistors in parallel`, ref: `Lecture 3 §3.1–3.2 — Your turn 1(c), R/n`, slide: 8, difficulty: 1,
  question: `<p>Find R<sub>ab</sub>.</p>${ENES205.ckt({"w": 5.3999999999999995, "h": 2.2, "alt": "4 resistors of 8 Ω each, all connected between the top rail (terminal a) and the bottom rail (terminal b)", "parts": [["term", 0, 0, "a", "l"], ["term", 0, 2.2, "b", "l"], ["w", 0, 0, 4.8, 0], ["w", 0, 2.2, 4.8, 2.2], ["R", 1.2, 0, 1.2, 2.2, "8 Ω"], ["dot", 1.2, 0], ["dot", 1.2, 2.2], ["R", 2.4, 0, 2.4, 2.2, "8 Ω"], ["dot", 2.4, 0], ["dot", 2.4, 2.2], ["R", 3.5999999999999996, 0, 3.5999999999999996, 2.2, "8 Ω"], ["dot", 3.5999999999999996, 0], ["dot", 3.5999999999999996, 2.2], ["R", 4.8, 0, 4.8, 2.2, "8 Ω"], ["dot", 4.8, 0], ["dot", 4.8, 2.2]]})}`,
  input: {kind: "num", accept: [2.0], unit: "Ω", label: "R<sub>ab</sub>"},
  steps: [
   [`Recognize the connection`, `Every resistor connects rail a to rail b: all in parallel.`,
    `<p>4 equal resistors in parallel</p>`],
   [`Conductances add`, `n equal resistors: R<sub>eq</sub> = R/n.`,
    `<p>R<sub>ab</sub> = 8/4 = <b>2 Ω</b></p>`]
  ],
  answer: `<b>R<sub>ab</sub> = 2 Ω</b>`
 },
 {
  topic: `Reducing a network from the far end`, ref: `Lecture 3 §3.1–3.2 — Example 1, start farthest from the terminals`, slide: 7, difficulty: 2,
  question: `<p>Find the equivalent resistance between terminals a and b.</p>${ENES205.ckt({"w": 4, "h": 2.2, "alt": "Terminal a, 6 Ω along the top to node x; 12 Ω from x down to node y; from x, 4 Ω along the top then 8 Ω down to the bottom wire, which joins node y; 3 Ω from y back to terminal b", "parts": [["term", 0, 0, "a", "l"], ["R", 0, 0, 2, 0, "6 Ω"], ["dot", 2, 0], ["R", 2, 0, 2, 2.2, "12 Ω", {"side": "l"}], ["R", 2, 0, 4, 0, "4 Ω"], ["R", 4, 0, 4, 2.2, "8 Ω"], ["w", 2, 2.2, 4, 2.2], ["dot", 2, 2.2], ["R", 2, 2.2, 0, 2.2, "3 Ω", {"side": "b"}], ["term", 0, 2.2, "b", "l"]]})}`,
  input: {kind: "num", accept: [15.0], unit: "Ω", label: "R<sub>ab</sub>"},
  steps: [
   [`Farthest from the terminals`, `4 Ω and 8 Ω carry the same current.`,
    `<p>Series: 4 + 8 = 12 Ω</p>`],
   [`Parallel with the middle resistor`, `Both connect node x to node y.`,
    `<p>12 ∥ 12 = 144/24 = 6 Ω</p>`],
   [`Series to the terminals`, `Add what remains.`,
    `<p>R<sub>ab</sub> = 6 + 6 + 3 = <b>15 Ω</b></p>`]
  ],
  answer: `<b>R<sub>ab</sub> = 15 Ω</b>`
 },
 {
  topic: `Designing a voltage divider`, ref: `Lecture 3 §3.3–3.4 — Your turn 2(d), choose R<sub>2</sub>`, slide: 14, difficulty: 1,
  question: `<p>Choose R<sub>2</sub> so that the unloaded divider gives v<sub>o</sub> = 3 V.</p>${ENES205.ckt({"w": 3.4, "h": 2.4, "alt": "Voltage divider: 12 V source, 9 kΩ on top, R_2 from the middle node to the bottom; v_o across the lower resistor", "parts": [["V", 0, 0, 0, 2.4, "12 V", {"side": "l"}], ["R", 0, 0, 2, 0, "9 kΩ"], ["dot", 2, 0], ["R", 2, 0, 2, 2.4, "R_2", {"side": "l"}], ["w", 0, 2.4, 2, 2.4], ["w", 2, 0, 3, 0], ["term", 3, 0, ""], ["w", 2, 2.4, 3, 2.4], ["term", 3, 2.4, ""], ["pm", 3, 0.7, 3, 1.7, "v_o"]]})}`,
  input: {kind: "num", accept: [3.0], unit: "kΩ", label: "R<sub>2</sub>"},
  steps: [
   [`Divider equation`, `v<sub>o</sub> = R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>) · v<sub>s</sub>.`,
    `<p>R<sub>2</sub>/(9 + R<sub>2</sub>) × 12 = 3</p>`],
   [`Solve`, `Multiply out.`,
    `<p>12R<sub>2</sub> = 3(9 + R<sub>2</sub>) ⇒ 9R<sub>2</sub> = 27 ⇒ <b>R<sub>2</sub> = 3 kΩ</b></p>`],
   [`Check`, `Each resistor's share is proportional to its resistance.`,
    `<p>3/12 × 12 = 3 V ✔</p>`]
  ],
  answer: `<b>R<sub>2</sub> = 3 kΩ</b>`
 },
 {
  topic: `How heavy a load?`, ref: `Lecture 3 §3.3–3.4 — Example 2, loading a divider`, slide: 11, difficulty: 2,
  question: `<p>Unloaded, this divider gives 90 V. What load R<sub>L</sub> pulls v<sub>o</sub> down to 72 V?</p>${ENES205.ckt({"w": 4.6, "h": 2.4, "alt": "Voltage divider: 120 V source, 20 kΩ on top, 60 kΩ from the middle node to the bottom, load R_L across 60 kΩ; v_o across the lower resistor", "parts": [["V", 0, 0, 0, 2.4, "120 V", {"side": "l"}], ["R", 0, 0, 2, 0, "20 kΩ"], ["dot", 2, 0], ["R", 2, 0, 2, 2.4, "60 kΩ", {"side": "l"}], ["w", 0, 2.4, 2, 2.4], ["w", 2, 0, 3.4, 0], ["R", 3.4, 0, 3.4, 2.4, "R_L"], ["w", 2, 2.4, 3.4, 2.4], ["dot", 2, 2.4], ["pm", 4.4, 0.7, 4.4, 1.7, "v_o"]]})}`,
  input: {kind: "num", accept: [60.0], unit: "kΩ", label: "R<sub>L</sub>"},
  steps: [
   [`Lower half of the divider`, `The load is in parallel with the lower resistor; call the combination R<sub>p</sub>.`,
    `<p>R<sub>p</sub>/(20 + R<sub>p</sub>) × 120 = 72 ⇒ R<sub>p</sub> = 20·72/48 = 30 kΩ</p>`],
   [`Undo the parallel combination`, `1/R<sub>L</sub> = 1/R<sub>p</sub> − 1/R<sub>2</sub>.`,
    `<p>R<sub>L</sub> = 30·60/(60 − 30) = <b>60 kΩ</b></p>`],
   [`Interpret`, `A load comparable to R<sub>2</sub> loads the divider heavily.`,
    `<p>Check: 60 ∥ 60 = 30 kΩ ✔</p>`]
  ],
  answer: `<b>R<sub>L</sub> = 60 kΩ</b>`
 },
 {
  topic: `Two-way current division`, ref: `Lecture 3 §3.3–3.4 — Your turn 2(c), the other resistor on top`, slide: 15, difficulty: 1,
  question: `<p>Find i<sub>x</sub>.</p>${ENES205.ckt({"w": 4.5, "h": 2.2, "alt": "Current source 6 A pointing up, feeding 2 Ω, 4 Ω in parallel; i_x is the current down through 2 Ω; v across all of them", "parts": [["I", 0, 2.2, 0, 0, "6 A", {"side": "l"}], ["R", 1.6, 0, 1.6, 2.2, "2 Ω"], ["dot", 1.6, 0], ["dot", 1.6, 2.2], ["arr", 1.25, 0.55, 1.25, 1.05, "i_x", "l"], ["R", 3.2, 0, 3.2, 2.2, "4 Ω"], ["dot", 3.2, 0], ["dot", 3.2, 2.2], ["w", 0, 0, 3.2, 0], ["w", 0, 2.2, 3.2, 2.2], ["pm", 4.300000000000001, 0.6, 4.300000000000001, 1.6, "v"]]})}`,
  input: {kind: "num", accept: [4.0], unit: "A", label: "i<sub>x</sub>"},
  steps: [
   [`Current divider`, `For two resistors, the <i>other</i> resistor goes on top.`,
    `<p>i<sub>x</sub> = 4/(2 + 4) × 6</p>`],
   [`Evaluate`, `The smaller resistance takes the larger share.`,
    `<p>i<sub>x</sub> = <b>4 A</b>; the other branch takes 2 A</p>`]
  ],
  answer: `<b>i<sub>x</sub> = 4 A</b>`
 },
 {
  topic: `Voltage across a parallel group`, ref: `Lecture 3 §3.3–3.4 — Example 3, v = R<sub>eq</sub> i<sub>s</sub>`, slide: 13, difficulty: 1,
  question: `<p>Find v (resistances in kΩ, current in mA).</p>${ENES205.ckt({"w": 6.1000000000000005, "h": 2.2, "alt": "Current source 30 mA pointing up, feeding 10 kΩ, 15 kΩ, 30 kΩ in parallel; v across all of them", "parts": [["I", 0, 2.2, 0, 0, "30 mA", {"side": "l"}], ["R", 1.6, 0, 1.6, 2.2, "10 kΩ"], ["dot", 1.6, 0], ["dot", 1.6, 2.2], ["R", 3.2, 0, 3.2, 2.2, "15 kΩ"], ["dot", 3.2, 0], ["dot", 3.2, 2.2], ["R", 4.800000000000001, 0, 4.800000000000001, 2.2, "30 kΩ"], ["dot", 4.800000000000001, 0], ["dot", 4.800000000000001, 2.2], ["w", 0, 0, 4.800000000000001, 0], ["w", 0, 2.2, 4.800000000000001, 2.2], ["pm", 5.9, 0.6, 5.9, 1.6, "v"]]})}`,
  input: {kind: "num", accept: [150.0], unit: "V", label: "v"},
  steps: [
   [`Conductances add`, `1/R<sub>eq</sub> = Σ 1/R.`,
    `<p>1/R<sub>eq</sub> = 1/10 + 1/15 + 1/30 ⇒ R<sub>eq</sub> = 5 kΩ</p>`],
   [`Voltage`, `kΩ × mA = V.`,
    `<p>v = 5 × 30 = <b>150 V</b></p>`],
   [`Branch currents`, `Each is v/R; they must add to the source.`,
    `<p>15 + 10 + 5 = 30 mA ✔</p>`]
  ],
  answer: `<b>v = 150 V</b>`
 },
 {
  topic: `Power from the source after reduction`, ref: `Lecture 3 §3.1–3.4 — Your turn 3, reduce and back-substitute`, slide: 19, difficulty: 2,
  question: `<p>How much power does the source deliver?</p>${ENES205.ckt({"w": 5.2, "h": 2.4, "alt": "36 V source, 2 Ω along the top to node A; 6 Ω from A to the bottom rail; 1 Ω along the top from A to a second node; 6 Ω and 3 Ω in parallel from that node to the bottom rail", "parts": [["V", 0, 0, 0, 2.4, "36 V", {"side": "l"}], ["R", 0, 0, 1.8, 0, "2 Ω"], ["dot", 1.8, 0], ["t", 1.8, -0.45, "A"], ["R", 1.8, 0, 1.8, 2.4, "6 Ω", {"side": "l"}], ["R", 1.8, 0, 3.6, 0, "1 Ω"], ["dot", 3.6, 0], ["R", 3.6, 0, 3.6, 2.4, "6 Ω", {"side": "l"}], ["w", 3.6, 0, 5.0, 0], ["R", 5.0, 0, 5.0, 2.4, "3 Ω"], ["w", 0, 2.4, 5.0, 2.4], ["dot", 1.8, 2.4], ["dot", 3.6, 2.4]]})}`,
  input: {kind: "num", accept: [324.0], unit: "W", label: "Power delivered"},
  steps: [
   [`Reduce from the far end`, `Parallel, then series, then parallel.`,
    `<p>6 ∥ 3 = 2 Ω; 1 + 2 = 3 Ω; 6 ∥ 3 = 2 Ω</p>`],
   [`Source current`, `Add the series resistor.`,
    `<p>R<sub>eq</sub> = 2 + 2 = 4 Ω, i<sub>s</sub> = 36/4 = 9 A</p>`],
   [`Power`, `p = v<sub>s</sub> i<sub>s</sub> (delivered).`,
    `<p>p = 36 × 9 = <b>324 W</b>, which the five resistors absorb.</p>`]
  ],
  answer: `<b>324 W</b>`
 },
 {
  topic: `Designing an ammeter`, ref: `Lecture 3 §3.5 — Example 5, the shunt resistor`, slide: 22, difficulty: 2,
  question: `<p>A 100 mV, 2 mA movement is to read 50 mA at full scale. Find the shunt R<sub>A</sub>.</p>${ENES205.ckt({"w": 3, "h": 2.2, "alt": "Ammeter: a shunt resistor R_A in parallel with a 100 mV, 2 mA meter movement, between two terminals", "parts": [["term", 0, 0, "+", "l"], ["w", 0, 0, 0.8, 0], ["R", 0.8, 0, 2.6, 0, "R_A"], ["w", 2.6, 0, 3.2, 0], ["term", 3.2, 0, "−", "r"], ["w", 0.8, 0, 0.8, 1.4], ["G", 0.8, 1.4, 2.6, 1.4, "100 mV, 2 mA", {"side": "b"}], ["w", 2.6, 1.4, 2.6, 0], ["dot", 0.8, 0], ["dot", 2.6, 0]]})}`,
  input: {kind: "num", accept: [2.08333], unit: "Ω", label: "R<sub>A</sub>"},
  steps: [
   [`Split the full-scale current`, `At full scale the movement takes its rated current.`,
    `<p>Shunt current = 50 − 2 = 48 mA</p>`],
   [`Same voltage across both`, `The shunt is in parallel with the movement.`,
    `<p>R<sub>A</sub> = 100 mV / 48 mA = <b>2.083 Ω</b></p>`],
   [`Meter resistance`, `R<sub>A</sub> ∥ R<sub>movement</sub> = full-scale V / full-scale I.`,
    `<p>100 mV / 50 mA = 2 Ω</p>`]
  ],
  answer: `<b>R<sub>A</sub> = 2.083 Ω</b>`
 },
 {
  topic: `Ammeter loading`, ref: `Lecture 3 §3.5 — Example 5, a real ammeter reads low`, slide: 22, difficulty: 2,
  question: `<p>The ammeter has an internal resistance of 2 Ω. What does it read?</p>${ENES205.ckt({"w": 3.4, "h": 2.2, "alt": "1 V source in series with 48 Ω and an ammeter whose resistance is 2 Ω", "parts": [["V", 0, 0, 0, 2.2, "1 V", {"side": "l"}], ["R", 0, 0, 3, 0, "48 Ω"], ["AM", 3, 0, 3, 2.2, "R_m = 2 Ω"], ["w", 0, 2.2, 3, 2.2]]})}`,
  input: {kind: "num", accept: [20.0], unit: "mA", label: "Reading"},
  steps: [
   [`True current`, `Without the meter (ideal ammeter = short).`,
    `<p>i = 1/48 = 20.8 mA</p>`],
   [`With the meter`, `The meter adds its resistance in series.`,
    `<p>i = 1/(48 + 2) = <b>20 mA</b></p>`],
   [`Error`, `Compare.`,
    `<p>4% low</p>`]
  ],
  answer: `<b>20 mA</b> (true value 20.8 mA)`
 },
 {
  topic: `Voltmeter loading`, ref: `Lecture 3 §3.5 — Your turn 4(b), a real voltmeter reads low`, slide: 23, difficulty: 2,
  question: `<p>What does the voltmeter read?</p>${ENES205.ckt({"w": 4.6, "h": 2.4, "alt": "10 V source with two 5 kΩ resistors in series; a voltmeter with internal resistance 5 kΩ measures the voltage across the lower resistor", "parts": [["V", 0, 0, 0, 2.4, "10 V", {"side": "l"}], ["R", 0, 0, 2, 0, "5 kΩ"], ["dot", 2, 0], ["R", 2, 0, 2, 2.4, "5 kΩ", {"side": "l"}], ["w", 0, 2.4, 2, 2.4], ["w", 2, 0, 3.4, 0], ["VM", 3.4, 0, 3.4, 2.4, "5 kΩ"], ["w", 2, 2.4, 3.4, 2.4], ["dot", 2, 2.4]]})}`,
  input: {kind: "num", accept: [3.33333], unit: "V", label: "Reading"},
  steps: [
   [`True value`, `An ideal voltmeter is an open circuit.`,
    `<p>v = 10/2 = 5 V</p>`],
   [`The meter is in parallel with the lower resistor`, `Combine first, then divide.`,
    `<p>5 ∥ 5 = 2.5 kΩ</p>`],
   [`Reading`, `Voltage divider.`,
    `<p>v = 2.5/(5 + 2.5) × 10 = <b>3.33 V</b>, 33% low</p>`]
  ],
  answer: `<b>3.33 V</b>`
 },
 {
  topic: `Designing a voltmeter`, ref: `Lecture 3 §3.5 — Your turn 4(a), the series resistor`, slide: 23, difficulty: 1,
  question: `<p>A 100 mV, 2 mA movement is to read 10 V at full scale. Find the series resistor R<sub>v</sub>.</p>${ENES205.ckt({"w": 4.2, "h": 1, "alt": "Voltmeter: a series resistor R_v and a 100 mV, 2 mA meter movement between two terminals", "parts": [["term", 0, 0, "+", "l"], ["R", 0, 0, 1.8, 0, "R_v"], ["G", 1.8, 0, 3.6, 0, "100 mV, 2 mA"], ["term", 4.2, 0, "−", "r"], ["w", 3.6, 0, 4.2, 0]], "y0": -0.6})}`,
  input: {kind: "num", accept: [4950.0], unit: "Ω", label: "R<sub>v</sub>"},
  steps: [
   [`Total meter resistance`, `At full scale the movement carries its rated current.`,
    `<p>R<sub>v</sub> + R<sub>m</sub> = 10 V / 2 mA = 5000 Ω</p>`],
   [`Movement resistance`, `R<sub>m</sub> = rated V / rated I.`,
    `<p>R<sub>m</sub> = 100 mV / 2 mA = 50 Ω</p>`],
   [`Series resistor`, `Subtract.`,
    `<p>R<sub>v</sub> = 5000 − 50 = <b>4950 Ω</b></p>`]
  ],
  answer: `<b>R<sub>v</sub> = 4950 Ω</b>`
 },
 {
  topic: `Balancing a Wheatstone bridge`, ref: `Lecture 3 §3.6 — the bridge balance condition`, slide: 25, difficulty: 1,
  question: `<p>To what value must R<sub>3</sub> be set for the bridge to balance (i<sub>G</sub> = 0)?</p>${ENES205.ckt({"w": 4, "h": 3, "alt": "Wheatstone bridge: source v on the left; left arm R_1 = 200 Ω on top and adjustable R_3 below; right arm R_2 = 500 Ω on top and R_x = 850 Ω below; galvanometer G between the two midpoints", "parts": [["V", 0, 0, 0, 3, "v", {"side": "l"}], ["w", 0, 0, 4.2, 0], ["w", 0, 3, 4.2, 3], ["R", 1.2, 0, 1.2, 1.5, "R_1 = 200 Ω", {"side": "r"}], ["R", 1.2, 1.5, 1.2, 3, "R_3", {"side": "r"}], ["R", 4.2, 0, 4.2, 1.5, "R_2 = 500 Ω"], ["R", 4.2, 1.5, 4.2, 3, "R_x = 850 Ω"], ["G", 1.2, 1.5, 4.2, 1.5, ""], ["dot", 1.2, 0], ["dot", 1.2, 3], ["dot", 1.2, 1.5], ["dot", 4.2, 1.5]]})}`,
  input: {kind: "num", accept: [340.0], unit: "Ω", label: "R<sub>3</sub>"},
  steps: [
   [`Balance condition`, `No current and no voltage across G.`,
    `<p>R<sub>x</sub> = (R<sub>2</sub>/R<sub>1</sub>) R<sub>3</sub></p>`],
   [`Solve for R<sub>3</sub>`, `Rearrange.`,
    `<p>R<sub>3</sub> = R<sub>1</sub>R<sub>x</sub>/R<sub>2</sub> = 200·850/500 = <b>340 Ω</b></p>`]
  ],
  answer: `<b>R<sub>3</sub> = 340 Ω</b>`
 },
 {
  topic: `Δ → Y conversion`, ref: `Lecture 3 §3.7 — Δ–Y equivalents, product of the adjacent resistors over the sum`, slide: 26, difficulty: 2,
  question: `<p>Convert the Δ to an equivalent Y. Find the Y resistor connected to node <b>a</b>.</p>${ENES205.ckt({"w": 3.4, "h": 2.6, "alt": "Δ network: R_ab = 30 Ω between nodes a and b, R_bc = 90 Ω between b and c, R_ca = 60 Ω between c and a", "parts": [["R", 0, 0, 3.4, 0, "30 Ω"], ["R", 3.4, 0, 1.7, 2.6, "90 Ω", {"side": "r"}], ["R", 1.7, 2.6, 0, 0, "60 Ω", {"side": "l"}], ["term", 0, 0, "a", "l"], ["term", 3.4, 0, "b", "r"], ["term", 1.7, 2.6, "c", "b"]], "y0": -0.2})}`,
  input: {kind: "num", accept: [10.0], unit: "Ω", label: "Y resistor at a"},
  steps: [
   [`Δ → Y rule`, `Each Y resistor = product of the two Δ resistors touching that node ÷ sum of all three.`,
    `<p>Σ = 30 + 90 + 60 = 180 Ω</p>`],
   [`Node a`, `R<sub>ab</sub> and R<sub>ca</sub> touch node a.`,
    `<p>R<sub>a</sub> = 30·60/180 = <b>10 Ω</b></p>`],
   [`The other two`, `Same rule.`,
    `<p>R<sub>b</sub> = 30·90/180 = 15 Ω, R<sub>c</sub> = 90·60/180 = 30 Ω</p>`]
  ],
  answer: `<b>10 Ω</b>`
 },
 {
  topic: `Y → Δ conversion`, ref: `Lecture 3 §3.7 — Y → Δ, sum of products over the opposite resistor`, slide: 26, difficulty: 2,
  question: `<p>Convert the Y to an equivalent Δ. Find the Δ resistor R<sub>ab</sub> between nodes a and b.</p>${ENES205.ckt({"w": 3.4, "h": 2.6, "alt": "Y network: R_1 = 10 Ω from node a to the centre, R_2 = 15 Ω from b to the centre, R_3 = 30 Ω from c to the centre", "parts": [["R", 0, 0, 1.7, 1.1, "10 Ω", {"side": "l"}], ["R", 3.4, 0, 1.7, 1.1, "15 Ω", {"side": "r"}], ["R", 1.7, 1.1, 1.7, 2.6, "30 Ω", {"side": "r"}], ["dot", 1.7, 1.1], ["term", 0, 0, "a", "l"], ["term", 3.4, 0, "b", "r"], ["term", 1.7, 2.6, "c", "b"]], "y0": -0.2})}`,
  input: {kind: "num", accept: [30.0], unit: "Ω", label: "R<sub>ab</sub>"},
  steps: [
   [`Sum of products`, `Multiply the Y resistors in pairs and add.`,
    `<p>10·15 + 15·30 + 30·10 = 900 Ω²</p>`],
   [`Divide by the opposite Y resistor`, `The Y resistor not touching a or b is R<sub>3</sub> (at c).`,
    `<p>R<sub>ab</sub> = 900/30 = <b>30 Ω</b></p>`]
  ],
  answer: `<b>R<sub>ab</sub> = 30 Ω</b>`
 },
 {
  topic: `Connecting ideal meters`, ref: `Lecture 3 §3.5 — ammeters and voltmeters; concept check 3`, slide: 21, difficulty: 1,
  question: `<p>How is an ideal <b>ammeter</b> connected, and what does it look like to the rest of the circuit?</p>${ENES205.ckt({"w": 4.6, "h": 2.4, "alt": "Source v_s in series with R_1 and an ammeter A, then R_2 to the bottom rail; a voltmeter V is connected across R_2", "parts": [["V", 0, 0, 0, 2.4, "v_s", {"side": "l"}], ["R", 0, 0, 1.6, 0, "R_1"], ["AM", 1.6, 0, 3, 0, ""], ["dot", 3, 0], ["R", 3, 0, 3, 2.4, "R_2", {"side": "l"}], ["w", 0, 2.4, 3, 2.4], ["w", 3, 0, 4.4, 0], ["VM", 4.4, 0, 4.4, 2.4, ""], ["w", 3, 2.4, 4.4, 2.4], ["dot", 3, 2.4]]})}`,
  choices: [`In series; it looks like a short circuit (0 Ω)`, `In series; it looks like an open circuit (∞ Ω)`, `In parallel; it looks like an open circuit (∞ Ω)`, `In parallel; it looks like a short circuit (0 Ω)`],
  correct: ["A"],
  steps: [
   [`Where it goes`, `An ammeter must carry the current it measures; a voltmeter must see the voltage it measures.`,
    `<p>The ammeter is in series with R<sub>1</sub>.</p>`],
   [`Why ideal means invisible`, `It must not change what it measures.`,
    `<p>In series, any resistance would reduce the current: an ideal ammeter has 0 Ω, a short circuit.</p>`]
  ],
  answer: `<b>In series; it looks like a short circuit (0 Ω)</b>`
 }
]);

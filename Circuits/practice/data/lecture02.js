/* Lecture 2 practice problems: Circuit Elements (Nilsson & Riedel §2.1–2.5). */
ENES205.figs = ENES205.figs || {};
/* Lecture 2 figures: functions so the second problems can reuse them with new values. */
ENES205.figs.dep = function (type, lab) {
  return ENES205.ckt({ w: 1.2, h: 2, scale: 0.9, alt: "Dependent " + (type === "VD" ? "voltage" : "current") + " source labelled " + lab,
    parts: [["term", 0.4, 0], ["term", 0.4, 2], [type, 0.4, type === "VD" ? 0 : 2, 0.4, type === "VD" ? 2 : 0, lab]] });
};
/* pair of ideal sources: kind "VV" (parallel), "II" (series loop), "VI" (parallel). a, b = labels;
   flip makes the second source point the other way. */
ENES205.figs.pair = function (name, kind, a, b, flip) {
  var p = [["w", 0, 0, 2, 0], ["w", 0, 2, 2, 2], ["t", 1, 1, name, "m"]];
  if (kind === "VV") p.push(["V", 0, 0, 0, 2, a, { side: "l" }], flip ? ["V", 2, 2, 2, 0, b] : ["V", 2, 0, 2, 2, b]);
  if (kind === "II") p.push(["I", 0, 2, 0, 0, a, { side: "l" }], flip ? ["I", 2, 2, 2, 0, b] : ["I", 2, 0, 2, 2, b]);
  if (kind === "VI") p.push(["V", 0, 0, 0, 2, a, { side: "l" }], ["I", 2, 2, 2, 0, b]);
  if (kind === "IV") p.push(["I", 0, 2, 0, 0, a, { side: "l" }], ["V", 2, 0, 2, 2, b]);
  return ENES205.ckt({ w: 2, h: 2, scale: 0.8, alt: "Interconnection " + name + ": " + a + " and " + b, parts: p });
};
/* four branches at a node: labels for left (in), top (out), right (out), bottom (out) */
ENES205.figs.node4 = function (l, t, r, b) {
  return ENES205.ckt({ w: 4, h: 3, alt: "Four branches meet at a node; reference arrows: " + l + " in from the left, " + t + " out the top, " + r + " out to the right, " + b + " out the bottom",
    parts: [["w", 0, 1.5, 4, 1.5], ["w", 2, 0, 2, 3], ["dot", 2, 1.5], ["term", 0, 1.5], ["term", 4, 1.5], ["term", 2, 0], ["term", 2, 3],
            ["arr", 0.5, 1.75, 1.4, 1.75, l, "b"], ["arr", 2.25, 1.1, 2.25, 0.35, t, "r"], ["arr", 2.6, 1.75, 3.5, 1.75, r, "b"], ["arr", 2.25, 1.9, 2.25, 2.65, b, "r"]] });
};
/* single loop: source and three resistors (top, right, bottom) */
ENES205.figs.loop3 = function (vs, r1, r2, r3) {
  return ENES205.ckt({ w: 3, h: 2.2, alt: "Single loop: " + vs + " source, " + r1 + ", " + r2 + " and " + r3 + " in series",
    parts: [["V", 0, 0, 0, 2.2, vs, { side: "l" }], ["R", 0, 0, 3, 0, r1], ["R", 3, 0, 3, 2.2, r2], ["R", 3, 2.2, 0, 2.2, r3, { side: "b" }], ["arr", 0.4, 0.3, 1, 0.3, "i", "b"]] });
};
/* source, series Rx, then two resistors in parallel with a measured voltage */
ENES205.figs.findRx = function (vs, ra, rb, vp) {
  return ENES205.ckt({ w: 4.4, h: 2.4, alt: "A " + vs + " source drives R_x in series with " + ra + " in parallel with " + rb + "; the parallel pair has " + vp + " across it",
    parts: [["V", 0, 0, 0, 2.4, vs, { side: "l" }], ["R", 0, 0, 2.6, 0, "R_x"], ["pm", 0.8, 0.4, 1.8, 0.4, "v_x"], ["arr", 0.2, -0.35, 0.7, -0.35, "i_x", "a"],
            ["R", 2.6, 0, 2.6, 2.4, ra, { side: "l" }], ["w", 2.6, 0, 4.2, 0], ["R", 4.2, 0, 4.2, 2.4, rb, { side: "l" }], ["w", 0, 2.4, 4.2, 2.4],
            ["dot", 2.6, 0], ["dot", 2.6, 2.4], ["pm", 4.65, 0.6, 4.65, 1.8, vp]] });
};
/* loop with a CCVS on the right side (+ on top) */
ENES205.figs.depLoop = function (vs, r1, dep, r2) {
  return ENES205.ckt({ w: 3, h: 2.2, alt: "Single loop: " + vs + " source on the left, " + r1 + " on top, dependent source " + dep + " on the right with + on top, " + r2 + " on the bottom",
    parts: [["V", 0, 0, 0, 2.2, vs, { side: "l" }], ["R", 0, 0, 3, 0, r1], ["VD", 3, 0, 3, 2.2, dep], ["R", 3, 2.2, 0, 2.2, r2, { side: "b" }], ["arr", 0.4, 0.3, 1, 0.3, "i", "b"]] });
};
/* amplifier: left loop vs + R, right CCCS into a resistor */
ENES205.figs.depAmp = function (vs, r1, dep, r2) {
  return ENES205.ckt({ w: 5.4, h: 2.2, alt: "Left loop: " + vs + " source and " + r1 + " carrying i_Δ. Right: current source " + dep + " pointing up, in parallel with " + r2 + " across which v_o is taken",
    parts: [["V", 0, 0, 0, 2.2, vs, { side: "l" }], ["R", 0, 0, 1.8, 0, r1], ["w", 1.8, 0, 1.8, 2.2], ["w", 0, 2.2, 1.8, 2.2], ["arr", 0.3, 0.3, 0.9, 0.3, "i_Δ", "b"],
            ["ID", 3.2, 2.2, 3.2, 0, dep, { side: "l" }], ["w", 3.2, 0, 4.8, 0], ["R", 4.8, 0, 4.8, 2.2, r2, { side: "l" }], ["w", 3.2, 2.2, 4.8, 2.2], ["pm", 5.3, 0.5, 5.3, 1.7, "v_o"]] });
};

ENES205.addQuestions(2, [
 {
  topic: `Reading a dependent source`, ref: `Lecture 2 §2.1 — dependent sources, Example 1`, slide: 5, difficulty: 1,
  question: `<p>A dependent source has the label <span class="mono">25 v<sub>x</sub></span>, where v<sub>x</sub> = 0.4 V is a voltage elsewhere in the circuit.</p>${ENES205.figs.dep("VD", "25 v_x")}
<p>What kind of source is it, what are the units of its gain, and what is its value?</p>`,
  choices: [`VCVS · V/V (dimensionless) · 10 V`, `VCCS · A/V (siemens) · 10 A`, `CCVS · V/A (ohms) · 10 V`, `VCVS · V/V (dimensionless) · 62.5 V`],
  correct: ["A"],
  steps: [
   [`What does it produce?`, `A diamond with ± marks is a voltage source; a diamond with an arrow is a current source.`,
    `<p>± marks: it is a <b>voltage</b> source.</p>`],
   [`What controls it?`, `Look at the controlling variable: a voltage v<sub>x</sub> or a current i<sub>x</sub>.`,
    `<p>Controlled by v<sub>x</sub>: a voltage-controlled voltage source (VCVS). Gain = output/control = V/V, dimensionless.</p>`],
   [`Value`, `Multiply the gain by the controlling variable.`,
    `<p>v<sub>s</sub> = 25(0.4) = <b>10 V</b></p>`]
  ],
  answer: `<b>VCVS, gain in V/V, v<sub>s</sub> = 10 V</b>`
 },
 {
  topic: `Valid interconnections of ideal sources`, ref: `Lecture 2 §2.1 — interconnecting ideal sources, Your turn 1`, slide: 7, difficulty: 1,
  question: `<p>Which interconnections of ideal sources are <b>valid</b>? Select all that apply.</p>
<div class="ckt-row">${ENES205.figs.pair("A", "VV", "9 V", "9 V")}${ENES205.figs.pair("B", "II", "2 A", "2 A")}${ENES205.figs.pair("C", "VV", "5 V", "12 V")}${ENES205.figs.pair("D", "II", "3 A", "3 A", true)}${ENES205.figs.pair("E", "VI", "10 V", "4 A")}</div>`,
  multi: true,
  choices: [`Two 9 V sources in parallel, both with + on the top node`,
            `Two 2 A sources in series, both driving current clockwise around the loop`,
            `A 5 V source in parallel with a 12 V source, both with + on top`,
            `Two 3 A sources in series, one driving clockwise and one counter-clockwise`,
            `A 10 V source in parallel with a 4 A current source`],
  correct: ["A", "B", "E"],
  steps: [
   [`Parallel voltage sources`, `KVL: sources in parallel must have the same voltage with the same polarity.`,
    `<p>A: 9 V and 9 V, same polarity → valid. C: 5 V ≠ 12 V → invalid.</p>`],
   [`Series current sources`, `KCL: sources in series carry one current, so they must agree in size and direction.`,
    `<p>B: both 2 A clockwise → valid. D: one loop current cannot be +3 A and −3 A → invalid.</p>`],
   [`Mixed sources`, `A voltage source fixes v; a current source fixes i. Do they conflict?`,
    `<p>E: the 10 V source fixes the voltage, the 4 A source fixes the current → no conflict, valid.</p>`]
  ],
  answer: `<b>A, B and E</b> are valid`
 },
 {
  topic: `Ohm's law and resistor power`, ref: `Lecture 2 §2.2 — power in a resistor, Your turn 2`, slide: 12, difficulty: 1,
  question: `<p>A resistor absorbs 0.72 W when 6 mA flows through it. Find its resistance.</p>`,
  input: { kind: "num", accept: [20], unit: "kΩ", label: "R" },
  steps: [
   [`Pick the power formula`, `p = i<sup>2</sup>R = v<sup>2</sup>/R. You know p and i.`,
    `<p>R = p / i<sup>2</sup></p>`],
   [`Substitute`, `Use base units: 6 mA = 0.006 A.`,
    `<p>R = 0.72 / (0.006)<sup>2</sup> = 0.72 / 36×10<sup>−6</sup> = 20 000 Ω = <b>20 kΩ</b></p>`],
   [`Check`, `Find v and confirm p = vi.`,
    `<p>v = iR = 0.006 × 20 000 = 120 V; vi = 120 × 0.006 = 0.72 W ✔</p>`]
  ],
  answer: `<b>R = 20 kΩ</b>`
 },
 {
  topic: `KCL at a node`, ref: `Lecture 2 §2.4 — Kirchhoff's current law, Your turn 3(a)`, slide: 17, difficulty: 1,
  question: `<p>Four branches meet at a node, with these reference arrows and values: i<sub>1</sub> = 6 A, i<sub>2</sub> = −2 A, i<sub>3</sub> = 1.5 A.</p>${ENES205.figs.node4("i_1", "i_2", "i_3", "i_x")}<p>Find i<sub>x</sub>.</p>`,
  input: { kind: "num", accept: [6.5], unit: "A", label: "i<sub>x</sub>" },
  steps: [
   [`Choose a sign convention`, `Use "leaving = +" for every branch. i<sub>1</sub> points in; the other three point out.`,
    `<p>−i<sub>1</sub> + i<sub>2</sub> + i<sub>3</sub> + i<sub>x</sub> = 0</p>`],
   [`Substitute with signs`, `i<sub>2</sub> is negative: keep its sign.`,
    `<p>−6 + (−2) + 1.5 + i<sub>x</sub> = 0</p>`],
   [`Solve`, `Collect the numbers.`,
    `<p>i<sub>x</sub> = 6 + 2 − 1.5 = <b>6.5 A</b></p>`]
  ],
  answer: `<b>i<sub>x</sub> = 6.5 A</b>`
 },
 {
  topic: `Solving a single loop`, ref: `Lecture 2 §2.4 — Example 4, solving the loop`, slide: 19, difficulty: 1,
  question: `<p>How much power does the 6 kΩ resistor absorb?</p>${ENES205.figs.loop3("36 V", "2 kΩ", "4 kΩ", "6 kΩ")}`,
  input: { kind: "num", accept: [54], unit: "mW", label: "p<sub>6k</sub>" },
  steps: [
   [`KCL`, `In a single loop every element carries the same current.`,
    `<p>One unknown current i.</p>`],
   [`KVL with Ohm's law`, `Walk clockwise: −36 + 2000i + 4000i + 6000i = 0.`,
    `<p>12 000 i = 36 ⇒ i = 3 mA</p>`],
   [`Power in the 6 kΩ`, `p = i<sup>2</sup>R.`,
    `<p>p = (0.003)<sup>2</sup>(6000) = <b>54 mW</b>. Check: the source delivers 36 × 3 mA = 108 mW = 18 + 36 + 54 mW ✔</p>`]
  ],
  answer: `<b>54 mW</b>`
 },
 {
  topic: `Finding an unknown resistance`, ref: `Lecture 2 §2.4 — Example 6 and Your turn 4`, slide: 25, difficulty: 2,
  question: `<p>The voltage across the parallel pair is measured as 36 V. Find R<sub>x</sub>.</p>${ENES205.figs.findRx("60 V", "10 Ω", "15 Ω", "36 V")}`,
  input: { kind: "num", accept: [4], unit: "Ω", label: "R<sub>x</sub>" },
  steps: [
   [`KVL around the outer loop`, `The source voltage is shared by R<sub>x</sub> and the parallel pair.`,
    `<p>−60 + v<sub>x</sub> + 36 = 0 ⇒ v<sub>x</sub> = 24 V</p>`],
   [`Currents in the pair`, `Both resistors have 36 V across them.`,
    `<p>i<sub>10</sub> = 36/10 = 3.6 A, &nbsp; i<sub>15</sub> = 36/15 = 2.4 A</p>`],
   [`KCL, then Ohm's law`, `All of R<sub>x</sub>'s current splits into the pair.`,
    `<p>i<sub>x</sub> = 3.6 + 2.4 = 6 A, &nbsp; R<sub>x</sub> = 24/6 = <b>4 Ω</b></p>`],
   [`Power check`, `The source should deliver what the resistors absorb.`,
    `<p>Source: 60 × 6 = 360 W. Resistors: 144 + 129.6 + 86.4 = 360 W ✔</p>`]
  ],
  answer: `<b>R<sub>x</sub> = 4 Ω</b>`
 },
 {
  topic: `A dependent source in a loop`, ref: `Lecture 2 §2.5 — Your turn 5, CCVS in a loop`, slide: 29, difficulty: 2,
  question: `<p>The loop contains a current-controlled voltage source (CCVS) of value <span class="mono">3000 i</span>.</p>${ENES205.figs.depLoop("15 V", "1 kΩ", "3000 i", "1 kΩ")}
<p>(a) Find i. (b) Is the dependent source absorbing or delivering power, and how much? Enter the current i.</p>`,
  input: { kind: "num", accept: [3], unit: "mA", label: "i" },
  steps: [
   [`KVL`, `Walk clockwise with i. You enter the 15 V source at − and the dependent source at +.`,
    `<p>−15 + 1000i + 3000i + 1000i = 0</p>`],
   [`Solve`, `i appears in three terms; collect them.`,
    `<p>5000 i = 15 ⇒ i = <b>3 mA</b></p>`],
   [`Dependent source power`, `i enters its + terminal, so p = +vi.`,
    `<p>v = 3000(0.003) = 9 V, &nbsp; p = (9)(0.003) = +27 mW: it <b>absorbs</b> 27 mW.</p>`],
   [`Power balance`, `Only the 15 V source should deliver.`,
    `<p>−45 + 9 + 9 + 27 = 0 mW ✔</p>`]
  ],
  answer: `<b>i = 3 mA</b>; the dependent source absorbs 27 mW`
 },
 {
  topic: `A dependent source as an amplifier`, ref: `Lecture 2 §2.5 — Example 7, dependent source as amplifier`, slide: 28, difficulty: 2,
  question: `<p>The CCCS on the right is controlled by the current i<sub>Δ</sub> in the left loop. Find v<sub>o</sub>.</p>${ENES205.figs.depAmp("5 V", "2 kΩ", "40 i_Δ", "500 Ω")}`,
  input: { kind: "num", accept: [50], unit: "V", label: "v<sub>o</sub>" },
  steps: [
   [`Left loop`, `KVL: the 5 V appears across the 2 kΩ.`,
    `<p>i<sub>Δ</sub> = 5 / 2000 = 2.5 mA</p>`],
   [`Dependent source`, `i<sub>s</sub> = 40 i<sub>Δ</sub>.`,
    `<p>i<sub>s</sub> = 40(0.0025) = 0.1 A</p>`],
   [`Output`, `All of i<sub>s</sub> flows through the 500 Ω.`,
    `<p>v<sub>o</sub> = (0.1)(500) = <b>50 V</b>: a voltage gain of 50/5 = 10.</p>`]
  ],
  answer: `<b>v<sub>o</sub> = 50 V</b>`
 }
]);

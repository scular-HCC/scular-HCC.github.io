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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  topic: `Units of a dependent-source gain`, ref: `Lecture 2 §2.1 — the four dependent sources and their gains`, slide: 5, difficulty: 1,
  question: `<p>The diamond source shown is a CCVS: v<sub>s</sub> = ρ i<sub>x</sub>. What are the units of its gain?</p>${ENES205.ckt({"w": 2.4, "h": 2.2, "alt": "A diamond-shaped dependent voltage source labelled ρ ix", "parts": [["w", 0, 0, 1.6, 0], ["VD", 0, 0, 0, 2.2, "ρ i_x", {"side": "r"}], ["term", 1.6, 0, "", "r"], ["w", 0, 2.2, 1.6, 2.2], ["term", 1.6, 2.2, "", "r"]]})}`,
  choices: [`A/V, which is siemens (S)`, `V/A, which is ohms (Ω)`, `V/V (dimensionless)`, `A/A (dimensionless)`],
  correct: ["B"],
  steps: [
   [`What the source produces`, `A ± inside the diamond: voltage source; an arrow: current source.`,
    `<p>A CCVS produces a voltage, controlled by a current.</p>`],
   [`Units of the gain`, `gain = output / controlling quantity.`,
    `<p>gain units = V / A = <b>V/A, which is ohms (Ω)</b></p>`]
  ],
  answer: `<b>V/A, which is ohms (Ω)</b>`
 },
 {
  topic: `Making an interconnection valid`, ref: `Lecture 2 §2.1 — Example 2, find v<sub>g</sub>`, slide: 10, difficulty: 2,
  question: `<p>Find the value of v<sub>g</sub> that makes this interconnection of ideal sources valid.</p>${ENES205.ckt({"w": 3.6, "h": 2.2, "alt": "Left: voltage source v_g, + on top. Middle: dependent voltage source 3 i_b, + on top. Right: current source 6 A pointing up. All share the top and bottom wires; i_b is the current in the top wire between the middle and right branches, pointing right", "parts": [["V", 0, 0, 0, 2.2, "v_g", {"side": "l"}], ["VD", 1.6, 0, 1.6, 2.2, "3i_b"], ["I", 3.6, 2.2, 3.6, 0, "6 A"], ["w", 0, 0, 3.6, 0], ["w", 0, 2.2, 3.6, 2.2], ["dot", 1.6, 0], ["dot", 1.6, 2.2], ["arr", 2.2, -0.3, 3.0, -0.3, "i_b", "a"]]})}`,
  input: {kind: "num", accept: [-18.0], unit: "V", label: "v<sub>g</sub>"},
  steps: [
   [`KCL at the top-right node`, `The 6 A source pushes current up the right branch; it can only leave along the top wire.`,
    `<p>The current in the top wire flows left, opposite the i<sub>b</sub> arrow: i<sub>b</sub> = −6 A</p>`],
   [`Value of the dependent source`, `v = 3 i<sub>b</sub>.`,
    `<p>v = 3(−6) = −18 V</p>`],
   [`Parallel voltage sources must agree`, `Same nodes, same polarity: equal voltages (KVL).`,
    `<p><b>v<sub>g</sub> = −18 V</b></p>`]
  ],
  answer: `<b>v<sub>g</sub> = −18 V</b>`
 },
 {
  topic: `Power of a current source`, ref: `Lecture 2 §2.1 — Example 2, a source can absorb power`, slide: 10, difficulty: 2,
  question: `<p>With v<sub>g</sub> chosen so that the interconnection is valid, find the power <b>absorbed</b> by the 6 A current source (negative if it delivers).</p>${ENES205.ckt({"w": 3.6, "h": 2.2, "alt": "Left: voltage source v_g, + on top. Middle: dependent voltage source 3 i_b, + on top. Right: current source 6 A pointing up. All share the top and bottom wires; i_b is the current in the top wire between the middle and right branches, pointing right", "parts": [["V", 0, 0, 0, 2.2, "v_g", {"side": "l"}], ["VD", 1.6, 0, 1.6, 2.2, "3i_b"], ["I", 3.6, 2.2, 3.6, 0, "6 A"], ["w", 0, 0, 3.6, 0], ["w", 0, 2.2, 3.6, 2.2], ["dot", 1.6, 0], ["dot", 1.6, 2.2], ["arr", 2.2, -0.3, 3.0, -0.3, "i_b", "a"]]})}`,
  input: {kind: "num", accept: [108.0], unit: "W", label: "Power absorbed by the current source"},
  steps: [
   [`Voltage across the current source`, `All three sources share the top and bottom nodes.`,
    `<p>i<sub>b</sub> = −6 A, so the common voltage (+ on top) is 3(−6) = −18 V</p>`],
   [`Sign convention`, `The source current flows up through it, entering its bottom (−) terminal.`,
    `<p>p = −vi</p>`],
   [`Substitute`, `Keep the sign of v.`,
    `<p>p = −(−18)(6) = <b>+108 W</b>: this current source absorbs power.</p>`]
  ],
  answer: `<b>108 W absorbed</b>`
 },
 {
  topic: `A source driving a resistor`, ref: `Lecture 2 §2.2 — Example 3(a), Ohm's law and p = i²R`, slide: 13, difficulty: 1,
  question: `<p>v<sub>g</sub> = 24 V and i<sub>g</sub> = 3 mA. Find R.</p>${ENES205.ckt({"w": 3, "h": 2.2, "alt": "Source v_g = 24 V driving a resistor R; i_g leaves the source + terminal and flows into the top of R", "parts": [["V", 0, 0, 0, 2.2, "24 V", {"side": "l"}], ["w", 0, 0, 2.4, 0], ["R", 2.4, 0, 2.4, 2.2, "R"], ["w", 0, 2.2, 2.4, 2.2], ["arr", 0.7, -0.3, 1.7, -0.3, "3 mA", "a"]]})}`,
  input: {kind: "num", accept: [8.0], unit: "kΩ", label: "R"},
  steps: [
   [`Ohm's law`, `R has the source voltage across it and i<sub>g</sub> enters its + end.`,
    `<p>R = 24 / 0.003 = <b>8 kΩ</b></p>`],
   [`Power check`, `p = i²R = vi.`,
    `<p>p<sub>R</sub> = (0.003)²(8000) = 72 mW, all supplied by the source.</p>`]
  ],
  answer: `<b>R = 8 kΩ</b> (absorbing 72 mW)`
 },
 {
  topic: `Resistance from the source power`, ref: `Lecture 2 §2.2 — Example 3(b), p<sub>g</sub> = −v<sub>g</sub>i<sub>g</sub>`, slide: 13, difficulty: 2,
  question: `<p>i<sub>g</sub> = 50 mA and the source power is p<sub>g</sub> = −2 W. Find R.</p>${ENES205.ckt({"w": 3, "h": 2.2, "alt": "Source v_g = None driving a resistor R; i_g leaves the source + terminal and flows into the top of R", "parts": [["V", 0, 0, 0, 2.2, "v_g", {"side": "l"}], ["w", 0, 0, 2.4, 0], ["R", 2.4, 0, 2.4, 2.2, "R"], ["w", 0, 2.2, 2.4, 2.2], ["arr", 0.7, -0.3, 1.7, -0.3, "i_g", "a"]]})}`,
  input: {kind: "num", accept: [800.0], unit: "Ω", label: "R"},
  steps: [
   [`Sign convention for the source`, `i<sub>g</sub> leaves the source's + terminal.`,
    `<p>p<sub>g</sub> = −v<sub>g</sub>i<sub>g</sub></p>`],
   [`Source voltage`, `Solve for v<sub>g</sub>.`,
    `<p>v<sub>g</sub> = −p<sub>g</sub>/i<sub>g</sub> = −(−2)/0.05 = 40 V</p>`],
   [`Ohm's law`, `R carries i<sub>g</sub> with v<sub>g</sub> across it.`,
    `<p>R = 40/0.05 = <b>800 Ω</b>; p<sub>R</sub> = 2 W = −p<sub>g</sub> ✔</p>`]
  ],
  answer: `<b>R = 800 Ω</b>`
 },
 {
  topic: `Ohm's law with the opposite reference`, ref: `Lecture 2 §2.2 — Your turn 2(e), v = −iR`, slide: 15, difficulty: 1,
  question: `<p>For the resistor shown, v = 6 V and R = 3 Ω. Find i (mind the reference directions).</p>${ENES205.elem({"name": "R", "v": "6 V", "i": "i", "iDown": false})}`,
  input: {kind: "num", accept: [-2.0], unit: "A", label: "i"},
  steps: [
   [`Compare the references`, `Does the i arrow enter the + terminal?`,
    `<p>The arrow points up into the − terminal, so Ohm's law takes a minus sign: v = −iR.</p>`],
   [`Solve`, `i = −v/R.`,
    `<p>i = −6/3 = <b>−2 A</b></p>`],
   [`Interpret`, `A negative answer means the actual current is opposite the arrow.`,
    `<p>2 A actually flows down, into the + terminal; the resistor absorbs i²R = 12 W.</p>`]
  ],
  answer: `<b>i = −2 A</b>`
 },
 {
  topic: `Conductance`, ref: `Lecture 2 §2.2 — Your turn 2(d), G = 1/R and i = Gv`, slide: 14, difficulty: 1,
  question: `<p>Find the conductance of the resistor, then the current i.</p>${ENES205.ckt({"w": 3, "h": 2.2, "alt": "12 V source across a 250 Ω resistor carrying current i", "parts": [["V", 0, 0, 0, 2.2, "12 V", {"side": "l"}], ["w", 0, 0, 2.4, 0], ["R", 2.4, 0, 2.4, 2.2, "250 Ω"], ["w", 0, 2.2, 2.4, 2.2], ["arr", 2.75, 0.5, 2.75, 1.0, "i", "r"]]})}<p>Give i.</p>`,
  input: {kind: "num", accept: [48.0], unit: "mA", label: "i"},
  steps: [
   [`Conductance`, `G = 1/R, in siemens.`,
    `<p>G = 1/250 = 4 mS</p>`],
   [`Current`, `i = Gv.`,
    `<p>i = (0.004)(12) = <b>48 mA</b></p>`]
  ],
  answer: `<b>G = 4 mS, i = 48 mA</b>`
 },
 {
  topic: `Resistance from power and voltage`, ref: `Lecture 2 §2.2 — Your turn 2(c), p = v²/R`, slide: 14, difficulty: 1,
  question: `<p>A resistor absorbs 0.5 W with 25 V across it. Find R.</p>${ENES205.ckt({"w": 3, "h": 2.2, "alt": "25 V source across a resistor R that absorbs 0.5 W", "parts": [["V", 0, 0, 0, 2.2, "25 V", {"side": "l"}], ["w", 0, 0, 2.4, 0], ["R", 2.4, 0, 2.4, 2.2, "R, 0.5 W"], ["w", 0, 2.2, 2.4, 2.2]]})}`,
  input: {kind: "num", accept: [1250.0], unit: "Ω", label: "R"},
  steps: [
   [`Pick the power formula`, `You know v and p: use p = v²/R.`,
    `<p>R = v²/p</p>`],
   [`Solve`, `Square first.`,
    `<p>R = 625/0.5 = <b>1250 Ω</b>, and i = v/R = 20 mA</p>`]
  ],
  answer: `<b>R = 1250 Ω</b>`
 },
 {
  topic: `KVL around a loop`, ref: `Lecture 2 §2.4 — Your turn 3(b), the walking rule`, slide: 21, difficulty: 1,
  question: `<p>Use KVL to find v<sub>x</sub>.</p>${ENES205.ckt({"w": 2.6, "h": 2.4, "alt": "One loop of four elements. Top: A = 8 V, + on the left. Right side: B = v_x, + at the top. Bottom: C = 3 V, + on the right. Left side: D = 20 V, + at the top", "parts": [["Z", 0, 0, 2.6, 0, "", {"inside": "A"}], ["Z", 2.6, 0, 2.6, 2.4, "", {"inside": "B"}], ["Z", 2.6, 2.4, 0, 2.4, "", {"inside": "C"}], ["Z", 0, 2.4, 0, 0, "", {"inside": "D"}], ["pm", 0.75, -0.35, 1.85, -0.35, "8 V"], ["pm", 2.95, 0.7, 2.95, 1.7, "v_x"], ["pm", 1.85, 2.75, 0.75, 2.75, "3 V"], ["pm", -0.75, 0.7, -0.75, 1.7, ""], ["t", -0.55, 1.2, "20 V", "s"]], "x0": -0.9})}`,
  input: {kind: "num", accept: [9.0], unit: "V", label: "v<sub>x</sub>"},
  steps: [
   [`Walk clockwise from the top-left corner`, `Write +v when you enter an element at its + mark, −v at its − mark.`,
    `<p>A: enter at + → +(8); B: enter at + → +v<sub>x</sub>; C: enter at + → +(3); D: enter at − → −(20)</p>`],
   [`Sum to zero`, `Σv = 0 around the loop.`,
    `<p>8 + v<sub>x</sub> + (3) − 20 = 0 ⇒ <b>v<sub>x</sub> = 9 V</b></p>`]
  ],
  answer: `<b>v<sub>x</sub> = 9 V</b>`
 },
 {
  topic: `How many KCL equations?`, ref: `Lecture 2 §2.3–2.4 — nodes and the n − 1 rule; concept check 1`, slide: 17, difficulty: 1,
  question: `<p>How many <b>independent</b> KCL equations can you write for this circuit?</p>${ENES205.ckt({"w": 3.2, "h": 2.4, "alt": "Series loop: 30 V source, then 3 kΩ, 6 kΩ and 1 kΩ around the loop; nodes a, b, c, d at the four corners", "parts": [["V", 0, 0, 0, 2.4, "30 V", {"side": "l"}], ["R", 0, 0, 3.2, 0, "3 kΩ"], ["R", 3.2, 0, 3.2, 2.4, "6 kΩ"], ["R", 3.2, 2.4, 0, 2.4, "1 kΩ", {"side": "b"}], ["t", -0.3, -0.3, "a"], ["t", 3.5, -0.3, "b"], ["t", 3.5, 2.7, "c"], ["t", -0.3, 2.7, "d"]]})}`,
  choices: [`4`, `2`, `5`, `3`],
  correct: ["D"],
  steps: [
   [`Count the nodes`, `A node is a point where two or more elements connect; a wire with no element on it is part of one node.`,
    `<p>Four nodes a, b, c, d (each a junction of two elements).</p>`],
   [`Apply the n − 1 rule`, `The KCL equation at the last node is the sum of the others.`,
    `<p>n = 4 ⇒ <b>3</b> independent KCL equations</p>`]
  ],
  answer: `<b>3</b>`
 },
 {
  topic: `A circuit with two sources`, ref: `Lecture 2 §2.4 — Example 5, KCL + KVL + Ohm's law`, slide: 23, difficulty: 2,
  question: `<p>Find i<sub>o</sub>.</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "90 V source, + on top, in series with 5 Ω (current i_o, to the right) to node b; 20 Ω from node b down to the bottom rail; a 2 A current source pointing up from the bottom rail into node b", "parts": [["V", 0, 0, 0, 2.4, "90 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "5 Ω"], ["dot", 2.2, 0], ["t", 2.2, -0.45, "b"], ["R", 2.2, 0, 2.2, 2.4, "20 Ω", {"side": "l"}], ["w", 2.2, 0, 4.4, 0], ["I", 4.4, 2.4, 4.4, 0, "2 A"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 2.4], ["arr", 0.5, 0.35, 1.3, 0.35, "i_o", "b"]]})}`,
  input: {kind: "num", accept: [2.0], unit: "A", label: "i<sub>o</sub>"},
  steps: [
   [`KCL at b`, `Both i<sub>o</sub> and the 2 A flow into b; they leave through the 20 Ω.`,
    `<p>i<sub>20</sub> = i<sub>o</sub> + 2</p>`],
   [`KVL, left loop`, `Source rise = drops on the two resistors.`,
    `<p>−90 + 5i<sub>o</sub> + 20(i<sub>o</sub> + 2) = 0</p>`],
   [`Solve`, `Collect i<sub>o</sub>.`,
    `<p>25i<sub>o</sub> = 50 ⇒ <b>i<sub>o</sub> = 2 A</b></p>`]
  ],
  answer: `<b>i<sub>o</sub> = 2 A</b>`
 },
 {
  topic: `Power of the current source`, ref: `Lecture 2 §2.4 — Example 5, power balance`, slide: 24, difficulty: 2,
  question: `<p>How much power does the 2 A source <b>deliver</b>?</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "90 V source, + on top, in series with 5 Ω (current i_o, to the right) to node b; 20 Ω from node b down to the bottom rail; a 2 A current source pointing up from the bottom rail into node b", "parts": [["V", 0, 0, 0, 2.4, "90 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "5 Ω"], ["dot", 2.2, 0], ["t", 2.2, -0.45, "b"], ["R", 2.2, 0, 2.2, 2.4, "20 Ω", {"side": "l"}], ["w", 2.2, 0, 4.4, 0], ["I", 4.4, 2.4, 4.4, 0, "2 A"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 2.4], ["arr", 0.5, 0.35, 1.3, 0.35, "i_o", "b"]]})}`,
  input: {kind: "num", accept: [160.0], unit: "W", label: "Power delivered"},
  steps: [
   [`Solve the circuit`, `KCL at b, KVL around the left loop.`,
    `<p>i<sub>o</sub> = (90 − 20·2)/25 = 2 A, so the 20 Ω carries 4 A</p>`],
   [`Voltage across the current source`, `KVL around the right loop: it has the same voltage as the resistor.`,
    `<p>v = 20 × 4 = 80 V (+ on top)</p>`],
   [`Power`, `The source current leaves its + terminal: p = −vi.`,
    `<p>p = −(80)(2) = −160 W ⇒ <b>delivers 160 W</b></p>`],
   [`Check the balance`, `Delivered = absorbed.`,
    `<p>Sources deliver 180 + 160 = 340 W; resistors absorb 20 + 320 = 340 W ✔</p>`]
  ],
  answer: `<b>160 W delivered</b>`
 },
 {
  topic: `Who delivers power?`, ref: `Lecture 2 §2.5 — Your turn 5, a dependent source in a loop`, slide: 29, difficulty: 2,
  question: `<p>Which elements <b>deliver</b> power? Select all that apply.</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "Series loop: 12 V source (+ on top) on the left, 1 kΩ along the top, a dependent voltage source 2000 i on the right side with its + terminal at the top, 3 kΩ along the bottom; i flows clockwise", "parts": [["V", 0, 0, 0, 2.4, "12 V", {"side": "l"}], ["R", 0, 0, 4.4, 0, "1 kΩ"], ["VD", 4.4, 0, 4.4, 2.4, "2000 i"], ["R", 4.4, 2.4, 0, 2.4, "3 kΩ", {"side": "b"}], ["arr", 1.6, 0.4, 2.6, 0.4, "i", "b"]]})}`,
  multi: true,
  choices: [`12 V source`, `1 kΩ`, `Dependent source`, `3 kΩ`],
  correct: ["A"],
  steps: [
   [`KVL clockwise`, `Enter the dependent source at its + mark.`,
    `<p>−12 + 1000i + 2000i + 3000i = 0 ⇒ i = 12/6000 = 2 mA</p>`],
   [`Powers`, `Source: i leaves +, p = −vi. Dependent source: i enters +, p = +vi.`,
    `<p>12 V source: −24 mW<br>1 kΩ: 4 mW<br>Dependent source: 8 mW<br>3 kΩ: 12 mW</p>`],
   [`Balance`, `Σp = 0.`,
    `<p>−24 + 4 + 8 + 12 = 0 ✔</p>`]
  ],
  answer: `<b>12 V source</b> delivers`
 },
 {
  topic: `Power of a dependent source`, ref: `Lecture 2 §2.5 — Example 7, power balance of an amplifier`, slide: 28, difficulty: 2,
  question: `<p>How much power does the dependent source <b>deliver</b>?</p>${ENES205.ckt({"w": 7.3, "h": 2.4, "alt": "Left loop: 10 V source and 5 kΩ carrying i_Δ. Right loop: dependent current source 50 i_Δ pointing up, feeding 200 Ω with voltage v_o (+ on top); the loops share only the bottom wire", "parts": [["V", 0, 0, 0, 2.4, "10 V", {"side": "l"}], ["w", 0, 2.4, 1.8, 2.4], ["R", 0, 0, 1.8, 0, "5 kΩ"], ["w", 1.8, 0, 1.8, 2.4], ["arr", 0.5, 0.4, 1.3, 0.4, "i_Δ", "b"], ["w", 1.8, 2.4, 5.4, 2.4], ["ID", 3.4, 2.4, 3.4, 0, "50 i_Δ", {"side": "r"}], ["w", 3.4, 0, 5.4, 0], ["R", 5.4, 0, 5.4, 2.4, "200 Ω", {"side": "r"}], ["pm", 7.1, 0.7, 7.1, 1.7, "v_o"]]})}`,
  input: {kind: "num", accept: [2.0], unit: "W", label: "Power delivered by the dependent source"},
  steps: [
   [`Controlling current`, `Left loop KVL.`,
    `<p>i<sub>Δ</sub> = 10/5000 = 2 mA</p>`],
   [`Dependent source and v<sub>o</sub>`, `All of its current flows through the load resistor.`,
    `<p>i<sub>s</sub> = 50(0.002) = 100 mA, v<sub>o</sub> = 0.1 × 200 = 20 V</p>`],
   [`Power`, `Its current leaves the + end of v<sub>o</sub>: p = −v<sub>o</sub>i<sub>s</sub>.`,
    `<p>p = −(20)(0.1) = −2 W ⇒ <b>delivers 2 W</b>, far more than the 20 mW from the 10 V source.</p>`]
  ],
  answer: `<b>2 W delivered</b>`
 },
 {
  topic: `A voltage-controlled current source`, ref: `Lecture 2 §2.5 — dependent sources in a circuit (VCCS)`, slide: 27, difficulty: 2,
  question: `<p>The dependent source is i<sub>s</sub> = 0.02 v<sub>x</sub> (gain in A/V). Find v<sub>o</sub>.</p>${ENES205.ckt({"w": 7.3, "h": 2.4, "alt": "Left loop: 5 V source, 1 kΩ and 4 kΩ in series; v_x is across the 4 kΩ. Right loop: dependent current source 0.02 v_x pointing up, feeding 100 Ω with voltage v_o; the loops share only the bottom wire", "parts": [["V", 0, 0, 0, 2.4, "5 V", {"side": "l"}], ["w", 0, 2.4, 1.8, 2.4], ["R", 0, 0, 1.8, 0, "1 kΩ"], ["R", 1.8, 0, 1.8, 2.4, "4 kΩ", {"side": "l"}], ["pm", 2.15, 0.7, 2.15, 1.7, "v_x"], ["w", 1.8, 2.4, 5.4, 2.4], ["ID", 3.4, 2.4, 3.4, 0, "0.02 v_x", {"side": "r"}], ["w", 3.4, 0, 5.4, 0], ["R", 5.4, 0, 5.4, 2.4, "100 Ω", {"side": "r"}], ["pm", 7.1, 0.7, 7.1, 1.7, "v_o"]]})}`,
  input: {kind: "num", accept: [8.0], unit: "V", label: "v<sub>o</sub>"},
  steps: [
   [`Controlling voltage`, `The left loop is a voltage divider.`,
    `<p>v<sub>x</sub> = 4000/(1000 + 4000) × 5 = 4 V</p>`],
   [`Dependent source`, `i<sub>s</sub> = αv<sub>x</sub>.`,
    `<p>i<sub>s</sub> = 0.02 × 4 = 80 mA</p>`],
   [`Output`, `Ohm's law on the load.`,
    `<p>v<sub>o</sub> = 0.08 × 100 = <b>8 V</b></p>`]
  ],
  answer: `<b>v<sub>o</sub> = 8 V</b>`
 },
 {
  topic: `Power balance in a single loop`, ref: `Lecture 2 §2.4 — Example 4, solving the loop`, slide: 19, difficulty: 1,
  question: `<p>How much power does the 6 kΩ resistor absorb?</p>${ENES205.ckt({"w": 3.2, "h": 2.4, "alt": "Series loop: 30 V source, then 3 kΩ, 6 kΩ, 1 kΩ", "parts": [["V", 0, 0, 0, 2.4, "30 V", {"side": "l"}], ["R", 0, 0, 3.2, 0, "3 kΩ"], ["R", 3.2, 0, 3.2, 2.4, "6 kΩ"], ["R", 3.2, 2.4, 0, 2.4, "1 kΩ", {"side": "b"}], ["arr", 1.1, 0.4, 2.1, 0.4, "i", "b"]]})}`,
  input: {kind: "num", accept: [54.0], unit: "mW", label: "Power in 6 kΩ"},
  steps: [
   [`One current everywhere`, `KCL: series elements share i. KVL: the drops add to the source.`,
    `<p>i = 30/10000 = 3 mA</p>`],
   [`Power in the resistor`, `p = i²R.`,
    `<p>p = (0.003)² × 6000 = <b>54 mW</b></p>`],
   [`Balance`, `The source delivers vi.`,
    `<p>27 + 54 + 9 = 90 mW = 30 × 3 mA ✔</p>`]
  ],
  answer: `<b>54 mW</b>`
 }
]);

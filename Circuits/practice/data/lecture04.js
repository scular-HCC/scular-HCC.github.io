/* Lecture 4 practice problems: Techniques of Circuit Analysis (Nilsson & Riedel §4.1–4.13). */
ENES205.figs = ENES205.figs || {};
/* Lecture 4 figures */
ENES205.figs.node2 = function (vs, rs, r1, r12, r2, is) {
  return ENES205.ckt({ w: 5.4, h: 2.4, alt: vs + " source through " + rs + " to node 1; " + r1 + " from node 1 to the reference; " + r12 + " between nodes 1 and 2; " + r2 + " from node 2 to the reference; current source " + is + " into node 2",
    parts: [["V", 0, 0, 0, 2.4, vs, { side: "l" }], ["R", 0, 0, 1.8, 0, rs], ["dot", 1.8, 0], ["t", 1.8, -0.4, "v_1"], ["R", 1.8, 0, 1.8, 2.4, r1, { side: "l" }],
            ["R", 1.8, 0, 3.8, 0, r12], ["dot", 3.8, 0], ["t", 3.8, -0.4, "v_2"], ["R", 3.8, 0, 3.8, 2.4, r2, { side: "l" }], ["w", 3.8, 0, 5.2, 0],
            ["I", 5.2, 2.4, 5.2, 0, is], ["w", 0, 2.4, 5.2, 2.4], ["dot", 1.8, 2.4], ["dot", 3.8, 2.4], ["gnd", 2.8, 2.4]] });
};
ENES205.figs.supernode = function (is, r1, vs, r2) {
  return ENES205.ckt({ w: 4.6, h: 2.4, alt: "Current source " + is + " into node 1; " + r1 + " from node 1 to reference; " + vs + " source from node 1 (+) to node 2 (−); " + r2 + " from node 2 to reference",
    parts: [["I", 0, 2.4, 0, 0, is, { side: "l" }], ["w", 0, 0, 1.4, 0], ["dot", 1.4, 0], ["t", 1.4, -0.4, "v_1"], ["R", 1.4, 0, 1.4, 2.4, r1, { side: "l" }],
            ["V", 1.4, 0, 3.6, 0, vs], ["dot", 3.6, 0], ["t", 3.6, -0.4, "v_2"], ["R", 3.6, 0, 3.6, 2.4, r2], ["w", 0, 2.4, 3.6, 2.4], ["dot", 1.4, 2.4], ["gnd", 2.5, 2.4],
            ["box", 1.1, -0.75, 2.8, 1.25, ""]] });
};
ENES205.figs.mesh2 = function (v1, ra, rm, rb, v2) {
  return ENES205.ckt({ w: 4.4, h: 2.4, alt: "Two meshes: " + v1 + " source and " + ra + " in mesh 1, " + rm + " shared, " + rb + " and a " + v2 + " source (+ on top) in mesh 2",
    parts: [["V", 0, 0, 0, 2.4, v1, { side: "l" }], ["R", 0, 0, 2.2, 0, ra], ["R", 2.2, 0, 2.2, 2.4, rm, { side: "l" }], ["R", 2.2, 0, 4.4, 0, rb], ["V", 4.4, 0, 4.4, 2.4, v2],
            ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 0.95, 1.2, "i_1"], ["mesh", 3.3, 1.2, "i_2"]] });
};
ENES205.figs.supermesh = function (v1, r1, is, r2, r3) {
  return ENES205.ckt({ w: 4.4, h: 2.4, alt: "Two meshes: " + v1 + " source and " + r1 + " in mesh 1, a " + is + " current source pointing down in the shared branch, " + r2 + " and " + r3 + " in mesh 2",
    parts: [["V", 0, 0, 0, 2.4, v1, { side: "l" }], ["R", 0, 0, 2.2, 0, r1], ["I", 2.2, 0, 2.2, 2.4, is, { side: "l" }], ["R", 2.2, 0, 4.4, 0, r2], ["R", 4.4, 0, 4.4, 2.4, r3],
            ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 1.0, 1.2, "i_1"], ["mesh", 3.3, 1.2, "i_2"]] });
};
ENES205.figs.thev = function (vs, r1, r2, r3, load) {
  var p = [["V", 0, 0, 0, 2.2, vs, { side: "l" }], ["R", 0, 0, 2, 0, r1], ["dot", 2, 0], ["R", 2, 0, 2, 2.2, r2, { side: "l" }], ["R", 2, 0, 4, 0, r3],
           ["term", 4, 0, "a", "a"], ["w", 0, 2.2, 4, 2.2], ["dot", 2, 2.2], ["term", 4, 2.2, "b", "b"]];
  if (load) p.push(["w", 4, 0, 5, 0, "", { dashed: true }], ["R", 5, 0, 5, 2.2, load, { dashed: true }], ["w", 4, 2.2, 5, 2.2, "", { dashed: true }]);
  return ENES205.ckt({ w: load ? 5 : 4, h: 2.2, alt: vs + " source, " + r1 + " in series to a node, " + r2 + " from that node to the bottom rail, " + r3 + " from the node to terminal a; terminal b is the bottom rail" + (load ? "; a load " + load + " across a–b" : ""), parts: p });
};
ENES205.figs.srcT = function (vs, rs, is, rp, rl) {
  return ENES205.ckt({ w: 5, h: 2.6, alt: "Between the top and bottom rails: " + vs + " source in series with " + rs + ", a " + is + " current source pointing up, " + rp + ", and a load " + rl + " with voltage v",
    parts: [["R", 0, 0, 0, 1.3, rs, { side: "l" }], ["V", 0, 1.3, 0, 2.6, vs, { side: "l" }], ["I", 1.6, 2.6, 1.6, 0, is, { side: "l" }], ["R", 3.1, 0, 3.1, 2.6, rp, { side: "l" }],
            ["R", 4.6, 0, 4.6, 2.6, rl, { side: "l" }], ["w", 0, 0, 4.6, 0], ["w", 0, 2.6, 4.6, 2.6], ["dot", 1.6, 0], ["dot", 3.1, 0], ["dot", 1.6, 2.6], ["dot", 3.1, 2.6],
            ["pm", 5.0, 0.7, 5.0, 1.9, "v"]] });
};
ENES205.figs.superpos = function (vs, rs, rp, is) {
  return ENES205.ckt({ w: 3.8, h: 2.4, alt: vs + " source in series with " + rs + " feeding the top node; " + rp + " from the top node to the bottom rail; current source " + is + " pointing up into the top node",
    parts: [["V", 0, 0, 0, 2.4, vs, { side: "l" }], ["R", 0, 0, 2, 0, rs], ["dot", 2, 0], ["R", 2, 0, 2, 2.4, rp, { side: "l" }], ["w", 2, 0, 3.6, 0], ["I", 3.6, 2.4, 3.6, 0, is],
            ["w", 0, 2.4, 3.6, 2.4], ["dot", 2, 2.4], ["pm", 2.5, 0.6, 2.5, 1.8, "v"]] });
};

ENES205.addQuestions(4, [
 {
  topic: `Two node voltages`, ref: `Lecture 4 §4.2–4.4 — Example 1 and Your turn 1`, slide: 6, difficulty: 2,
  question: `<p>The bottom rail is the reference. Find v<sub>2</sub>.</p>${ENES205.figs.node2("48 V", "10 Ω", "4 Ω", "8 Ω", "20 Ω", "3 A")}`,
  input: { kind: "num", accept: [30], unit: "V", label: "v<sub>2</sub>" },
  steps: [
   [`KCL at node 1`, `Write every term as current leaving: (this node − other node)/R.`,
    `<p>(v<sub>1</sub> − 48)/10 + v<sub>1</sub>/4 + (v<sub>1</sub> − v<sub>2</sub>)/8 = 0</p>`],
   [`KCL at node 2`, `The 3 A source drives current in, so it enters the "leaving" sum as −3.`,
    `<p>(v<sub>2</sub> − v<sub>1</sub>)/8 + v<sub>2</sub>/20 − 3 = 0</p>`],
   [`Clear fractions`, `Multiply the first equation by 40 and the second by 40.`,
    `<p>19v<sub>1</sub> − 5v<sub>2</sub> = 192, &nbsp; −5v<sub>1</sub> + 7v<sub>2</sub> = 120</p>`],
   [`Solve`, `Elimination or Cramer's rule.`,
    `<p>v<sub>1</sub> = 18 V, &nbsp; v<sub>2</sub> = <b>30 V</b></p><p>Check node 1: −3 + 4.5 − 1.5 = 0 ✔</p>`]
  ],
  answer: `<b>v<sub>1</sub> = 18 V, v<sub>2</sub> = 30 V</b>`
 },
 {
  topic: `A supernode`, ref: `Lecture 4 §4.2–4.4 — Example 2, a supernode`, slide: 10, difficulty: 2,
  question: `<p>Find v<sub>1</sub>. (The dashed outline marks the supernode.)</p>${ENES205.figs.supernode("12 A", "3 Ω", "6 V", "6 Ω")}`,
  input: { kind: "num", accept: [26], unit: "V", label: "v<sub>1</sub>" },
  steps: [
   [`Form the supernode`, `A voltage source between two non-reference nodes: one KCL for both, plus a constraint.`,
    `<p>Constraint: v<sub>1</sub> − v<sub>2</sub> = 6</p>`],
   [`KCL for the supernode`, `The source current stays inside the boundary and never appears.`,
    `<p>−12 + v<sub>1</sub>/3 + v<sub>2</sub>/6 = 0</p>`],
   [`Substitute and solve`, `Replace v<sub>1</sub> by v<sub>2</sub> + 6.`,
    `<p>(v<sub>2</sub> + 6)/3 + v<sub>2</sub>/6 = 12 ⇒ 3v<sub>2</sub> + 12 = 72 ⇒ v<sub>2</sub> = 20 V</p><p>v<sub>1</sub> = <b>26 V</b>. Check: 26/3 + 20/6 = 8.67 + 3.33 = 12 A ✔</p>`]
  ],
  answer: `<b>v<sub>1</sub> = 26 V</b> (v<sub>2</sub> = 20 V)`
 },
 {
  topic: `Two mesh currents`, ref: `Lecture 4 §4.5–4.7 — Example 3, two mesh currents`, slide: 12, difficulty: 2,
  question: `<p>Find the current in the shared 4 Ω resistor (downward).</p>${ENES205.figs.mesh2("40 V", "2 Ω", "4 Ω", "6 Ω", "12 V")}`,
  input: { kind: "num", accept: [6], unit: "A", label: "Current in 4 Ω (down)" },
  steps: [
   [`Mesh 1`, `Shared branch: own current minus the neighbour's.`,
    `<p>−40 + 2i<sub>1</sub> + 4(i<sub>1</sub> − i<sub>2</sub>) = 0 ⇒ 6i<sub>1</sub> − 4i<sub>2</sub> = 40</p>`],
   [`Mesh 2`, `i<sub>2</sub> enters the 12 V source at + : +12.`,
    `<p>4(i<sub>2</sub> − i<sub>1</sub>) + 6i<sub>2</sub> + 12 = 0 ⇒ −4i<sub>1</sub> + 10i<sub>2</sub> = −12</p>`],
   [`Solve`, `Multiply the first by 2.5 and add.`,
    `<p>i<sub>1</sub> = 8 A, &nbsp; i<sub>2</sub> = 2 A</p>`],
   [`Branch current and power check`, `The shared branch carries i<sub>1</sub> − i<sub>2</sub> downward.`,
    `<p>i<sub>4Ω</sub> = 8 − 2 = <b>6 A</b> down.<br>40 V delivers 320 W; 12 V absorbs 24 W; resistors 128 + 144 + 24 = 296 W ✔</p>`]
  ],
  answer: `<b>6 A</b> downward (i<sub>1</sub> = 8 A, i<sub>2</sub> = 2 A)`
 },
 {
  topic: `A supermesh`, ref: `Lecture 4 §4.5–4.7 — Example 4, a supermesh`, slide: 14, difficulty: 3,
  question: `<p>Find the power of the 2 A source. Use + for absorbed, − for delivered.</p>${ENES205.figs.supermesh("48 V", "4 Ω", "2 A", "2 Ω", "4 Ω")}`,
  input: { kind: "num", accept: [48], unit: "W", label: "p<sub>2A</sub>" },
  steps: [
   [`Constraint`, `The source points down, the same way i<sub>1</sub> flows in that branch.`,
    `<p>i<sub>1</sub> − i<sub>2</sub> = 2</p>`],
   [`Supermesh KVL`, `Walk the outer loop that avoids the current source.`,
    `<p>−48 + 4i<sub>1</sub> + 2i<sub>2</sub> + 4i<sub>2</sub> = 0</p>`],
   [`Solve`, `Substitute i<sub>1</sub> = i<sub>2</sub> + 2.`,
    `<p>4i<sub>2</sub> + 8 + 6i<sub>2</sub> = 48 ⇒ i<sub>2</sub> = 4 A, &nbsp; i<sub>1</sub> = 6 A</p>`],
   [`Source voltage`, `KVL around mesh 1 with the source voltage v (+ on top) as the unknown.`,
    `<p>−48 + 4(6) + v = 0 ⇒ v = 24 V</p>`],
   [`Power`, `2 A enters the + (top) terminal: p = +vi.`,
    `<p>p = (24)(2) = <b>+48 W</b> (absorbs). Check: −288 + 144 + 32 + 64 + 48 = 0 ✔</p>`]
  ],
  answer: `<b>+48 W</b> (the current source absorbs power)`
 },
 {
  topic: `Thévenin and Norton equivalents`, ref: `Lecture 4 §4.10–4.11 — Example 6`, slide: 22, difficulty: 2,
  question: `<p>Find the Thévenin and Norton equivalents at a–b.</p>${ENES205.figs.thev("30 V", "10 Ω", "15 Ω", "4 Ω")}`,
  choices: [`V<sub>Th</sub> = 18 V, R<sub>Th</sub> = 10 Ω, I<sub>N</sub> = 1.8 A`, `V<sub>Th</sub> = 12 V, R<sub>Th</sub> = 29 Ω, I<sub>N</sub> = 0.41 A`,
            `V<sub>Th</sub> = 18 V, R<sub>Th</sub> = 6 Ω, I<sub>N</sub> = 3 A`, `V<sub>Th</sub> = 30 V, R<sub>Th</sub> = 10 Ω, I<sub>N</sub> = 3 A`],
  correct: ["A"],
  steps: [
   [`Open-circuit voltage`, `With a–b open, no current flows in the 4 Ω: use a divider.`,
    `<p>V<sub>Th</sub> = 15/(10 + 15) × 30 = 18 V</p>`],
   [`Turn off the source`, `No dependent sources: a voltage source becomes a short. Look in from a–b.`,
    `<p>R<sub>Th</sub> = 4 + 10 ∥ 15 = 4 + 6 = 10 Ω</p>`],
   [`Norton current`, `I<sub>N</sub> = V<sub>Th</sub>/R<sub>Th</sub>.`,
    `<p>I<sub>N</sub> = 18/10 = 1.8 A</p>`]
  ],
  answer: `<b>V<sub>Th</sub> = 18 V, R<sub>Th</sub> = 10 Ω, I<sub>N</sub> = 1.8 A</b>`
 },
 {
  topic: `Maximum power transfer`, ref: `Lecture 4 §4.12 — maximum power transfer`, slide: 26, difficulty: 2,
  question: `<p>A load resistor R<sub>L</sub> is connected to a–b of the circuit in the previous problem (V<sub>Th</sub> = 18 V, R<sub>Th</sub> = 10 Ω). What is the maximum power the load can absorb?</p>${ENES205.figs.thev("30 V", "10 Ω", "15 Ω", "4 Ω", "R_L")}`,
  input: { kind: "num", accept: [8.1], unit: "W", label: "p<sub>max</sub>" },
  steps: [
   [`Best load`, `Maximum power transfer: R<sub>L</sub> = R<sub>Th</sub>.`,
    `<p>R<sub>L</sub> = 10 Ω</p>`],
   [`Maximum power`, `p<sub>max</sub> = V<sub>Th</sub><sup>2</sup>/(4R<sub>Th</sub>).`,
    `<p>p<sub>max</sub> = 18<sup>2</sup>/(4 × 10) = 324/40 = <b>8.1 W</b></p><p>Check: i = 18/20 = 0.9 A, i<sup>2</sup>R<sub>L</sub> = 0.81 × 10 = 8.1 W ✔</p>`]
  ],
  answer: `<b>8.1 W</b> at R<sub>L</sub> = 10 Ω`
 },
 {
  topic: `Source transformations`, ref: `Lecture 4 §4.9 — Example 5, source transformations`, slide: 20, difficulty: 2,
  question: `<p>Use source transformations to find the voltage v across the 12 Ω load.</p>${ENES205.figs.srcT("20 V", "5 Ω", "2 A", "20 Ω", "12 Ω")}`,
  input: { kind: "num", accept: [18], unit: "V", label: "v" },
  steps: [
   [`Transform the voltage source`, `v<sub>s</sub> with series R ⇄ i<sub>s</sub> = v<sub>s</sub>/R in parallel with R, arrow toward +.`,
    `<p>20 V with 5 Ω → 4 A (up) in parallel with 5 Ω</p>`],
   [`Combine parallel elements`, `Parallel current sources add; parallel resistors combine.`,
    `<p>4 + 2 = 6 A; &nbsp; 5 ∥ 20 = 4 Ω</p>`],
   [`Load voltage`, `6 A into 4 Ω ∥ 12 Ω.`,
    `<p>4 ∥ 12 = 3 Ω, &nbsp; v = 6 × 3 = <b>18 V</b></p>`]
  ],
  answer: `<b>v = 18 V</b>`
 },
 {
  topic: `Superposition`, ref: `Lecture 4 §4.13 — superposition, Example 9`, slide: 27, difficulty: 2,
  question: `<p>Use superposition to find v.</p>${ENES205.figs.superpos("24 V", "4 Ω", "12 Ω", "2 A")}`,
  input: { kind: "num", accept: [24], unit: "V", label: "v" },
  steps: [
   [`24 V source alone`, `Turn the current source off: it becomes an open circuit.`,
    `<p>v′ = 12/(4 + 12) × 24 = 18 V</p>`],
   [`2 A source alone`, `Turn the voltage source off: it becomes a short circuit.`,
    `<p>v″ = 2 × (4 ∥ 12) = 2 × 3 = 6 V</p>`],
   [`Add`, `Superposition works for voltages and currents, not for power.`,
    `<p>v = 18 + 6 = <b>24 V</b>. Check by KCL: (24 − 24)/4 + 24/12 − 2 = 0 ✔</p>`]
  ],
  answer: `<b>v = 24 V</b>`
 },
 {
  topic: `Choosing a method; dependent sources`, ref: `Lecture 4 §4.8, §4.10–4.11 — node vs mesh; Example 7`, slide: 23, difficulty: 2,
  question: `<p>Which statements are true? Select all that apply.</p>`,
  multi: true,
  choices: [`A circuit with 4 essential nodes and no voltage sources needs 3 node-voltage equations.`,
            `When a current source is shared by two meshes, you form a supernode.`,
            `To find R<sub>Th</sub> of a circuit with a dependent source, turn off the independent sources but leave the dependent source on, then apply a test source.`,
            `Power can be found by superposition: add the powers from each source acting alone.`,
            `R<sub>Th</sub> = v<sub>oc</sub>/i<sub>sc</sub> always works, with or without dependent sources.`],
  correct: ["A", "C", "E"],
  steps: [
   [`Counting equations`, `Node-voltage: n<sub>e</sub> − 1 KCL equations.`,
    `<p>A: 4 − 1 = 3 ✔</p>`],
   [`Supermesh vs supernode`, `A voltage source between two nodes → supernode; a current source between two meshes → ?`,
    `<p>B is false: a shared current source makes a <b>supermesh</b>.</p>`],
   [`Dependent sources and linearity`, `Dependent sources stay on. Power is not linear in the sources.`,
    `<p>C ✔ (turning off a dependent source gives the wrong R<sub>Th</sub>). D is false: power does not superpose. E ✔</p>`]
  ],
  answer: `<b>A, C and E</b>`
 }
]);

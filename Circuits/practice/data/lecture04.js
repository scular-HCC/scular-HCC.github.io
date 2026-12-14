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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  topic: `Counting node-voltage equations`, ref: `Lecture 4 §4.1 — essential nodes; concept check 1`, slide: 4, difficulty: 1,
  question: `<p>How many node-voltage (KCL) equations does the node-voltage method need for this circuit?</p>${ENES205.ckt({"w": 5.4, "h": 2.4, "alt": "60 V source through 10 Ω to node v_1; 10 Ω from v_1 to the reference; 5 Ω between v_1 and v_2; 25 Ω from v_2 to the reference; a 4 A source pointing up into v_2", "parts": [["V", 0, 0, 0, 2.4, "60 V", {"side": "l"}], ["R", 0, 0, 1.8, 0, "10 Ω"], ["dot", 1.8, 0], ["t", 1.8, -0.4, "v_1"], ["R", 1.8, 0, 1.8, 2.4, "10 Ω", {"side": "l"}], ["R", 1.8, 0, 3.8, 0, "5 Ω"], ["dot", 3.8, 0], ["t", 3.8, -0.4, "v_2"], ["R", 3.8, 0, 3.8, 2.4, "25 Ω", {"side": "l"}], ["w", 3.8, 0, 5.2, 0], ["I", 5.2, 2.4, 5.2, 0, "4 A"], ["w", 0, 2.4, 5.2, 2.4], ["dot", 1.8, 2.4], ["dot", 3.8, 2.4], ["gnd", 2.8, 2.4]]})}`,
  choices: [`3`, `1`, `2`, `4`],
  correct: ["C"],
  steps: [
   [`Count essential nodes`, `An essential node joins three or more elements.`,
    `<p>v<sub>1</sub>, v<sub>2</sub> and the bottom rail join three or more elements; the node between the 60 V source and its 10 Ω joins only two. n<sub>e</sub> = 3</p>`],
   [`Equations`, `One node is the reference: n<sub>e</sub> − 1 KCL equations.`,
    `<p><b>2</b> equations</p>`]
  ],
  answer: `<b>2</b>`
 },
 {
  topic: `Two node voltages`, ref: `Lecture 4 §4.2–4.4 — Your turn 1, node equations`, slide: 7, difficulty: 2,
  question: `<p>Find v<sub>1</sub>.</p>${ENES205.ckt({"w": 5.6, "h": 2.4, "alt": "11 A source pointing up into node v_1; 5 Ω from v_1 to the reference; 2 Ω between v_1 and v_2; 10 Ω from v_2 to the reference; 4 Ω from v_2 to the + terminal of a 8 V source whose − terminal is on the reference", "parts": [["I", 0, 2.4, 0, 0, "11 A", {"side": "l"}], ["w", 0, 0, 1.4, 0], ["dot", 1.4, 0], ["t", 1.4, -0.4, "v_1"], ["R", 1.4, 0, 1.4, 2.4, "5 Ω", {"side": "l"}], ["R", 1.4, 0, 3.4, 0, "2 Ω"], ["dot", 3.4, 0], ["t", 3.4, -0.4, "v_2"], ["R", 3.4, 0, 3.4, 2.4, "10 Ω", {"side": "l"}], ["R", 3.4, 0, 5.4, 0, "4 Ω"], ["V", 5.4, 0, 5.4, 2.4, "8 V"], ["w", 0, 2.4, 5.4, 2.4], ["dot", 1.4, 2.4], ["dot", 3.4, 2.4], ["gnd", 2.4, 2.4]]})}`,
  input: {kind: "num", accept: [30.0], unit: "V", label: "v<sub>1</sub>"},
  steps: [
   [`KCL at node 1 (leaving = +)`, `(this node − other node)/R for every resistor; the source current enters.`,
    `<p>v<sub>1</sub>/5 + (v<sub>1</sub> − v<sub>2</sub>)/2 − 11 = 0</p>`],
   [`KCL at node 2`, `The 4 Ω branch current is (v<sub>2</sub> − 8)/4.`,
    `<p>(v<sub>2</sub> − v<sub>1</sub>)/2 + v<sub>2</sub>/10 + (v<sub>2</sub> − 8)/4 = 0</p>`],
   [`Solve`, `Two equations, two unknowns.`,
    `<p><b>v<sub>1</sub> = 30 V</b>, v<sub>2</sub> = 20 V</p>`]
  ],
  answer: `<b>v<sub>1</sub> = 30 V</b>`
 },
 {
  topic: `Power of a voltage source from node voltages`, ref: `Lecture 4 §4.2–4.4 — Your turn 1, is the source absorbing?`, slide: 8, difficulty: 2,
  question: `<p>Find the power <b>absorbed</b> by the 6 V source (negative if it delivers).</p>${ENES205.ckt({"w": 5.6, "h": 2.4, "alt": "8 A source pointing up into node v_1; 4 Ω from v_1 to the reference; 2 Ω between v_1 and v_2; 12 Ω from v_2 to the reference; 3 Ω from v_2 to the + terminal of a 6 V source whose − terminal is on the reference", "parts": [["I", 0, 2.4, 0, 0, "8 A", {"side": "l"}], ["w", 0, 0, 1.4, 0], ["dot", 1.4, 0], ["t", 1.4, -0.4, "v_1"], ["R", 1.4, 0, 1.4, 2.4, "4 Ω", {"side": "l"}], ["R", 1.4, 0, 3.4, 0, "2 Ω"], ["dot", 3.4, 0], ["t", 3.4, -0.4, "v_2"], ["R", 3.4, 0, 3.4, 2.4, "12 Ω", {"side": "l"}], ["R", 3.4, 0, 5.4, 0, "3 Ω"], ["V", 5.4, 0, 5.4, 2.4, "6 V"], ["w", 0, 2.4, 5.4, 2.4], ["dot", 1.4, 2.4], ["dot", 3.4, 2.4], ["gnd", 2.4, 2.4]]})}`,
  input: {kind: "num", accept: [13.1429], unit: "W", label: "Power absorbed by the 6 V source"},
  steps: [
   [`Node equations`, `KCL at v<sub>1</sub> and v<sub>2</sub>.`,
    `<p>v<sub>1</sub>/4 + (v<sub>1</sub> − v<sub>2</sub>)/2 = 8<br>(v<sub>2</sub> − v<sub>1</sub>)/2 + v<sub>2</sub>/12 + (v<sub>2</sub> − 6)/3 = 0</p><p>v<sub>1</sub> = 19 V, v<sub>2</sub> = 12.6 V</p>`],
   [`Current into the source's + terminal`, `Through the 3 Ω, from v<sub>2</sub> toward the source.`,
    `<p>i = (12.6 − 6)/3 = 2.19 A</p>`],
   [`Power`, `Current entering + : p = +vi.`,
    `<p>p = 6 × 2.19 = <b>13.1 W</b> (absorbs)</p>`]
  ],
  answer: `<b>13.1 W</b> absorbed`
 },
 {
  topic: `A known node voltage`, ref: `Lecture 4 §4.2–4.4 — special case: a voltage source to the reference`, slide: 9, difficulty: 1,
  question: `<p>Find v<sub>2</sub>.</p>${ENES205.ckt({"w": 4.2, "h": 2.4, "alt": "20 V source from the reference up to node v_1; 4 Ω from v_1 to v_2; 12 Ω from v_2 to the reference; 3 A source pointing up into v_2", "parts": [["V", 0, 0, 0, 2.4, "20 V", {"side": "l"}], ["dot", 0, 0], ["t", 0, -0.4, "v_1"], ["R", 0, 0, 2.2, 0, "4 Ω"], ["dot", 2.2, 0], ["t", 2.2, -0.4, "v_2"], ["R", 2.2, 0, 2.2, 2.4, "12 Ω", {"side": "l"}], ["w", 2.2, 0, 4, 0], ["I", 4, 2.4, 4, 0, "3 A"], ["w", 0, 2.4, 4, 2.4], ["dot", 2.2, 2.4], ["gnd", 1.1, 2.4]]})}`,
  input: {kind: "num", accept: [24.0], unit: "V", label: "v<sub>2</sub>"},
  steps: [
   [`Node 1 is known`, `A voltage source between a node and the reference fixes that node voltage: no KCL needed there.`,
    `<p>v<sub>1</sub> = 20 V</p>`],
   [`KCL at node 2`, `Leaving = +.`,
    `<p>(v<sub>2</sub> − 20)/4 + v<sub>2</sub>/12 − 3 = 0</p>`],
   [`Solve`, `One equation, one unknown.`,
    `<p>v<sub>2</sub>(0.3333) = 8 ⇒ <b>v<sub>2</sub> = 24 V</b></p>`]
  ],
  answer: `<b>v<sub>2</sub> = 24 V</b>`
 },
 {
  topic: `Power of a source inside a supernode`, ref: `Lecture 4 §4.2–4.4 — Example 2, a supernode`, slide: 10, difficulty: 2,
  question: `<p>Find the power <b>absorbed</b> by the 10 V source.</p>${ENES205.ckt({"w": 4.6, "h": 2.4, "alt": "11 A source pointing up into node 1; 2 Ω from node 1 to the reference; 10 V source from node 1 (+) to node 2 (−); 4 Ω from node 2 to the reference", "parts": [["I", 0, 2.4, 0, 0, "11 A", {"side": "l"}], ["w", 0, 0, 1.4, 0], ["dot", 1.4, 0], ["t", 1.4, -0.4, "v_1"], ["R", 1.4, 0, 1.4, 2.4, "2 Ω", {"side": "l"}], ["V", 1.4, 0, 3.6, 0, "10 V"], ["dot", 3.6, 0], ["t", 3.6, -0.4, "v_2"], ["R", 3.6, 0, 3.6, 2.4, "4 Ω"], ["w", 0, 2.4, 3.6, 2.4], ["dot", 1.4, 2.4], ["gnd", 2.5, 2.4]]})}`,
  input: {kind: "num", accept: [20.0], unit: "W", label: "Power absorbed by the 10 V source"},
  steps: [
   [`Supernode`, `The source joins nodes 1 and 2: one KCL for both, plus the constraint.`,
    `<p>v<sub>1</sub> − v<sub>2</sub> = 10; &nbsp; −11 + v<sub>1</sub>/2 + v<sub>2</sub>/4 = 0</p>`],
   [`Solve`, `Substitute v<sub>1</sub> = v<sub>2</sub> + 10.`,
    `<p>v<sub>2</sub> = 8 V, v<sub>1</sub> = 18 V</p>`],
   [`Source current and power`, `KCL at node 2: all of the 4 Ω current comes through the source, entering its + terminal.`,
    `<p>i = 8/4 = 2 A, p = +10 × 2 = <b>20 W</b></p>`]
  ],
  answer: `<b>20 W</b> absorbed`
 },
 {
  topic: `A current source on the outside of a mesh`, ref: `Lecture 4 §4.5–4.7 — Your turn 2, a known mesh current`, slide: 15, difficulty: 2,
  question: `<p>Find the mesh current i<sub>1</sub>.</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "Mesh 1: 20 V source and 2 Ω; 3 Ω shared between the meshes; mesh 2: 4 Ω along the top and a 5 A current source on the right side pointing down (clockwise for mesh 2)", "parts": [["V", 0, 0, 0, 2.4, "20 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "2 Ω"], ["R", 2.2, 0, 2.2, 2.4, "3 Ω", {"side": "l"}], ["R", 2.2, 0, 4.4, 0, "4 Ω"], ["I", 4.4, 0, 4.4, 2.4, "5 A"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 0.8, 1.2, "i_1"], ["mesh", 3.5, 1.2, "i_2"]]})}`,
  input: {kind: "num", accept: [7.0], unit: "A", label: "i<sub>1</sub>"},
  steps: [
   [`Mesh 2 is known`, `The current source is in mesh 2 only and points clockwise.`,
    `<p>i<sub>2</sub> = 5 A</p>`],
   [`KVL, mesh 1`, `Shared resistor: own current minus the neighbour's.`,
    `<p>−20 + 2i<sub>1</sub> + 3(i<sub>1</sub> − 5) = 0</p>`],
   [`Solve`, `One equation.`,
    `<p>5i<sub>1</sub> = 35 ⇒ <b>i<sub>1</sub> = 7 A</b></p>`]
  ],
  answer: `<b>i<sub>1</sub> = 7 A</b>`
 },
 {
  topic: `Power of a current source in a mesh`, ref: `Lecture 4 §4.5–4.7 — Your turn 2, the source voltage from mesh 2`, slide: 16, difficulty: 2,
  question: `<p>Find the power <b>absorbed</b> by the 5 A source (negative if it delivers).</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "Mesh 1: 20 V source and 2 Ω; 3 Ω shared between the meshes; mesh 2: 4 Ω along the top and a 5 A current source on the right side pointing down (clockwise for mesh 2)", "parts": [["V", 0, 0, 0, 2.4, "20 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "2 Ω"], ["R", 2.2, 0, 2.2, 2.4, "3 Ω", {"side": "l"}], ["R", 2.2, 0, 4.4, 0, "4 Ω"], ["I", 4.4, 0, 4.4, 2.4, "5 A"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 0.8, 1.2, "i_1"], ["mesh", 3.5, 1.2, "i_2"]]})}`,
  input: {kind: "num", accept: [-70.0], unit: "W", label: "Power absorbed"},
  steps: [
   [`Mesh currents`, `i<sub>2</sub> is fixed by the source; KVL around mesh 1 gives i<sub>1</sub>.`,
    `<p>i<sub>2</sub> = 5 A, i<sub>1</sub> = (20 + 3·5)/5 = 7 A</p>`],
   [`Voltage across the source`, `Label v as a drop in the mesh-2 direction (+ at the top) and write KVL around mesh 2.`,
    `<p>4(5) + v + 3(5 − 7) = 0 ⇒ v = −14 V</p>`],
   [`Power`, `The source current enters the + of v: p = +vi.`,
    `<p>p = (−14)(5) = <b>−70 W</b> (delivers)</p>`]
  ],
  answer: `<b>−70 W</b> absorbed`
 },
 {
  topic: `Two mesh currents: the second source`, ref: `Lecture 4 §4.5–4.7 — Example 3, power of each source`, slide: 12, difficulty: 2,
  question: `<p>Find the power <b>absorbed</b> by the 25 V source (negative if it delivers).</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "Mesh 1: 50 V source and 5 Ω; 10 Ω shared; mesh 2: 5 Ω and a 25 V source on the right with + on top", "parts": [["V", 0, 0, 0, 2.4, "50 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "5 Ω"], ["R", 2.2, 0, 2.2, 2.4, "10 Ω", {"side": "l"}], ["R", 2.2, 0, 4.4, 0, "5 Ω"], ["V", 4.4, 0, 4.4, 2.4, "25 V"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 0.8, 1.2, "i_1"], ["mesh", 3.5, 1.2, "i_2"]]})}`,
  input: {kind: "num", accept: [25.0], unit: "W", label: "Power absorbed by the 25 V source"},
  steps: [
   [`Mesh equations`, `Clockwise; shared resistor uses own minus neighbour.`,
    `<p>Mesh 1: 15i<sub>1</sub> − 10i<sub>2</sub> = 50<br>Mesh 2: −10i<sub>1</sub> + 15i<sub>2</sub> = −25</p>`],
   [`Solve`, `Two equations.`,
    `<p>i<sub>1</sub> = 4 A, i<sub>2</sub> = 1 A</p>`],
   [`Power`, `i<sub>2</sub> flows down the right side, into the source's + terminal: p = +vi.`,
    `<p>p = 25 × 1 = <b>25 W</b> (absorbs)</p>`]
  ],
  answer: `<b>25 W</b> absorbed`
 },
 {
  topic: `Voltage across a shared current source`, ref: `Lecture 4 §4.5–4.7 — Example 4, a supermesh`, slide: 14, difficulty: 3,
  question: `<p>Find the voltage v across the current source.</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "Mesh 1: 36 V source and 4 Ω; a 4 A current source pointing down in the shared branch; mesh 2: 4 Ω along the top and 2 Ω on the right; v is the voltage across the current source, + on top", "parts": [["V", 0, 0, 0, 2.4, "36 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "4 Ω"], ["I", 2.2, 0, 2.2, 2.4, "4 A", {"side": "l"}], ["R", 2.2, 0, 4.4, 0, "4 Ω"], ["R", 4.4, 0, 4.4, 2.4, "2 Ω"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 0.8, 1.2, "i_1"], ["mesh", 3.5, 1.2, "i_2"], ["pm", 2.6, 0.75, 2.6, 1.65, "v"]]})}`,
  input: {kind: "num", accept: [12.0], unit: "V", label: "v"},
  steps: [
   [`Supermesh`, `The source sits between the meshes and points down, like i<sub>1</sub>.`,
    `<p>i<sub>1</sub> − i<sub>2</sub> = 4; KVL around the outside: −36 + 4i<sub>1</sub> + 6i<sub>2</sub> = 0</p>`],
   [`Solve`, `Substitute i<sub>1</sub> = i<sub>2</sub> + 4.`,
    `<p>i<sub>2</sub> = 2 A, i<sub>1</sub> = 6 A</p>`],
   [`Source voltage`, `KVL around mesh 1 alone, through the source.`,
    `<p>−36 + 4(6) + v = 0 ⇒ <b>v = 12 V</b></p>`]
  ],
  answer: `<b>v = 12 V</b>`
 },
 {
  topic: `Source transformation`, ref: `Lecture 4 §4.9 — source transformations; concept check 3`, slide: 19, difficulty: 1,
  question: `<p>Which circuit is equivalent at terminals a, b?</p>${ENES205.ckt({"w": 2.6, "h": 2.2, "alt": "10 V source in series with 5 Ω between terminals a and b", "parts": [["V", 0, 0, 0, 2.2, "10 V", {"side": "l"}], ["R", 0, 0, 2.4, 0, "5 Ω"], ["term", 2.4, 0, "a", "r"], ["w", 0, 2.2, 2.4, 2.2], ["term", 2.4, 2.2, "b", "r"]]})}`,
  choices: [`2 A source in parallel with 5 Ω, arrow toward b`, `50 A source in parallel with 5 Ω, arrow toward a`, `2 A source in series with 5 Ω`, `2 A source in parallel with 5 Ω, arrow toward a`],
  correct: ["D"],
  steps: [
   [`Same R, related sources`, `v<sub>s</sub> = R i<sub>s</sub>; a series R becomes a parallel R and vice versa.`,
    `<p>i<sub>s</sub> = v<sub>s</sub>/R = 10/5 = 2 A</p>`],
   [`Direction`, `The current arrow points toward the + terminal.`,
    `<p><b>2 A source in parallel with 5 Ω, arrow toward a</b></p>`]
  ],
  answer: `<b>2 A source in parallel with 5 Ω, arrow toward a</b>`
 },
 {
  topic: `Thévenin voltage with a current source`, ref: `Lecture 4 §4.10–4.11 — Your turn 3(a), v<sub>oc</sub>`, slide: 24, difficulty: 2,
  question: `<p>Find the Thévenin voltage V<sub>Th</sub> at a, b.</p>${ENES205.ckt({"w": 4.4, "h": 2.2, "alt": "6 A source pointing up, in parallel with 12 Ω; then 4 Ω along the top to terminal a; 16 Ω from a to the bottom rail (terminal b)", "parts": [["I", 0, 2.2, 0, 0, "6 A", {"side": "l"}], ["w", 0, 0, 1.4, 0], ["R", 1.4, 0, 1.4, 2.2, "12 Ω", {"side": "l"}], ["dot", 1.4, 0], ["R", 1.4, 0, 3.4, 0, "4 Ω"], ["dot", 3.4, 0], ["R", 3.4, 0, 3.4, 2.2, "16 Ω", {"side": "l"}], ["w", 3.4, 0, 4.4, 0], ["term", 4.4, 0, "a", "r"], ["w", 0, 2.2, 4.4, 2.2], ["dot", 1.4, 2.2], ["dot", 3.4, 2.2], ["term", 4.4, 2.2, "b", "r"]]})}`,
  input: {kind: "num", accept: [36.0], unit: "V", label: "V<sub>Th</sub>"},
  steps: [
   [`Open terminals`, `With a, b open, 4 Ω and 16 Ω form one branch in parallel with 12 Ω.`,
    `<p>Branch resistance 20 Ω</p>`],
   [`Current division`, `Other resistance on top.`,
    `<p>i = 12/(12 + 20) × 6 = 2.25 A</p>`],
   [`Open-circuit voltage`, `Across the 16 Ω.`,
    `<p>V<sub>Th</sub> = 16 × 2.25 = <b>36 V</b></p>`]
  ],
  answer: `<b>V<sub>Th</sub> = 36 V</b>`
 },
 {
  topic: `Norton current from a short circuit`, ref: `Lecture 4 §4.10–4.11 — Your turn 3(c), I<sub>N</sub> = i<sub>sc</sub>`, slide: 25, difficulty: 2,
  question: `<p>Find the Norton current I<sub>N</sub> at a, b.</p>${ENES205.ckt({"w": 4.4, "h": 2.2, "alt": "9 A source pointing up, in parallel with 6 Ω; then 3 Ω along the top to terminal a; 18 Ω from a to the bottom rail (terminal b)", "parts": [["I", 0, 2.2, 0, 0, "9 A", {"side": "l"}], ["w", 0, 0, 1.4, 0], ["R", 1.4, 0, 1.4, 2.2, "6 Ω", {"side": "l"}], ["dot", 1.4, 0], ["R", 1.4, 0, 3.4, 0, "3 Ω"], ["dot", 3.4, 0], ["R", 3.4, 0, 3.4, 2.2, "18 Ω", {"side": "l"}], ["w", 3.4, 0, 4.4, 0], ["term", 4.4, 0, "a", "r"], ["w", 0, 2.2, 4.4, 2.2], ["dot", 1.4, 2.2], ["dot", 3.4, 2.2], ["term", 4.4, 2.2, "b", "r"]]})}`,
  input: {kind: "num", accept: [6.0], unit: "A", label: "I<sub>N</sub>"},
  steps: [
   [`Short a to b`, `The short bypasses the 18 Ω.`,
    `<p>The source current divides between 6 Ω and the 3 Ω path to the short.</p>`],
   [`Current division`, `Other resistance on top.`,
    `<p>I<sub>N</sub> = 6/(6 + 3) × 9 = <b>6 A</b></p>`],
   [`Check`, `V<sub>Th</sub>/R<sub>Th</sub> must agree.`,
    `<p>V<sub>Th</sub> = 36 V, R<sub>Th</sub> = 18 ∥ 9 = 6 Ω, ratio 6 A ✔</p>`]
  ],
  answer: `<b>I<sub>N</sub> = 6 A</b>`
 },
 {
  topic: `Thévenin resistance with a dependent source`, ref: `Lecture 4 §4.10–4.11 — Example 7, R<sub>Th</sub> = v<sub>oc</sub>/i<sub>sc</sub>`, slide: 23, difficulty: 3,
  question: `<p>Find R<sub>Th</sub> at a, b.</p>${ENES205.ckt({"w": 5, "h": 2.2, "alt": "12 V source in series with 2 Ω to terminal a; 4 Ω from a to the bottom rail; a dependent current source 0.25 v pointing down from a to the bottom rail; v is the voltage at a, terminal b is the bottom rail", "parts": [["V", 0, 0, 0, 2.2, "12 V", {"side": "l"}], ["R", 0, 0, 1.8, 0, "2 Ω"], ["dot", 1.8, 0], ["R", 1.8, 0, 1.8, 2.2, "4 Ω", {"side": "l"}], ["w", 1.8, 0, 3, 0], ["ID", 3, 0, 3, 2.2, "0.25 v", {"side": "r"}], ["w", 3, 0, 5, 0], ["term", 5, 0, "a", "r"], ["w", 0, 2.2, 5, 2.2], ["term", 5, 2.2, "b", "r"], ["dot", 3, 0], ["dot", 3, 2.2], ["dot", 1.8, 2.2], ["pm", 4.7, 0.6, 4.7, 1.6, "v"]]})}`,
  input: {kind: "num", accept: [1.0], unit: "Ω", label: "R<sub>Th</sub>"},
  steps: [
   [`Open circuit`, `KCL at a, leaving = +.`,
    `<p>(v − 12)/2 + v/4 + 0.25v = 0 ⇒ v<sub>oc</sub> = 6 V</p>`],
   [`Short circuit`, `v = 0 turns the dependent source off.`,
    `<p>i<sub>sc</sub> = 12/2 = 6 A</p>`],
   [`Ratio`, `Dependent sources stay on: don't just combine resistors.`,
    `<p>R<sub>Th</sub> = 6/6 = <b>1 Ω</b> (not 2 ∥ 4 = 1.33 Ω)</p>`]
  ],
  answer: `<b>R<sub>Th</sub> = 1 Ω</b>`
 },
 {
  topic: `Maximum power to a load`, ref: `Lecture 4 §4.12 — maximum power transfer; concept check 4`, slide: 26, difficulty: 1,
  question: `<p>Which load resistor R<sub>L</sub> receives the most power, and how much is it? Give the power.</p>${ENES205.ckt({"w": 3.6, "h": 2.2, "alt": "Thévenin equivalent: 20 V source in series with 5 Ω, connected to a load R_L", "parts": [["V", 0, 0, 0, 2.2, "20 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "5 Ω"], ["w", 2.2, 0, 3.4, 0], ["R", 3.4, 0, 3.4, 2.2, "R_L"], ["w", 0, 2.2, 3.4, 2.2], ["term", 2.2, 0, "a", "a"], ["term", 2.2, 2.2, "b", "b"]]})}`,
  input: {kind: "num", accept: [20.0], unit: "W", label: "p<sub>max</sub>"},
  steps: [
   [`Matching condition`, `dp<sub>L</sub>/dR<sub>L</sub> = 0 gives R<sub>L</sub> = R<sub>Th</sub>.`,
    `<p>R<sub>L</sub> = 5 Ω</p>`],
   [`Maximum power`, `p<sub>max</sub> = V<sub>Th</sub>²/(4R<sub>Th</sub>).`,
    `<p>p = 20²/(4 × 5) = <b>20 W</b></p>`]
  ],
  answer: `<b>R<sub>L</sub> = 5 Ω, p = 20 W</b>`
 },
 {
  topic: `Power to a mismatched load`, ref: `Lecture 4 §4.12 — Example 8, the p<sub>L</sub>(R<sub>L</sub>) curve`, slide: 26, difficulty: 2,
  question: `<p>How much power does R<sub>L</sub> = 12 Ω absorb?</p>${ENES205.ckt({"w": 3.6, "h": 2.2, "alt": "Thévenin equivalent: 8 V source in series with 4 Ω, connected to a load 12 Ω", "parts": [["V", 0, 0, 0, 2.2, "8 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "4 Ω"], ["w", 2.2, 0, 3.4, 0], ["R", 3.4, 0, 3.4, 2.2, "12 Ω"], ["w", 0, 2.2, 3.4, 2.2], ["term", 2.2, 0, "a", "a"], ["term", 2.2, 2.2, "b", "b"]]})}${ENES205.plot({"alt": "Load power versus R_L for V_Th = 8 V and R_Th = 4 Ω; maximum 4 W at R_L = 4 Ω", "x": [0, 20], "y": [0, 4.8], "lines": [[[0.0, 0.0], [0.4, 1.3223], [0.8, 2.2222], [1.2, 2.8402], [1.6, 3.2653], [2.0, 3.5556], [2.4, 3.75], [2.8, 3.8754], [3.2, 3.9506], [3.6, 3.9889], [4.0, 4.0], [4.4, 3.9909], [4.8, 3.9669], [5.2, 3.9319], [5.6, 3.8889], [6.0, 3.84], [6.4, 3.787], [6.8, 3.7311], [7.2, 3.6735], [7.6, 3.6147], [8.0, 3.5556], [8.4, 3.4964], [8.8, 3.4375], [9.2, 3.3792], [9.6, 3.3218], [10.0, 3.2653], [10.4, 3.2099], [10.8, 3.1556], [11.2, 3.1025], [11.6, 3.0506], [12.0, 3.0], [12.4, 2.9506], [12.8, 2.9025], [13.2, 2.8556], [13.6, 2.8099], [14.0, 2.7654], [14.4, 2.7221], [14.8, 2.6799], [15.2, 2.6389], [15.6, 2.5989], [16.0, 2.56], [16.4, 2.5221], [16.8, 2.4852], [17.2, 2.4493], [17.6, 2.4143], [18.0, 2.3802], [18.4, 2.3469], [18.8, 2.3146], [19.2, 2.283], [19.6, 2.2522], [20.0, 2.2222]]], "xt": [0, 4, 8, 12, 16, 20], "yt": [0, 4.0], "xl": "R_L [Ω]", "yl": "p_L [W]", "marks": [[4, 4.0, "max"]]})}`,
  input: {kind: "num", accept: [3.0], unit: "W", label: "p<sub>L</sub>"},
  steps: [
   [`Load current`, `One series loop.`,
    `<p>i = 8/(4 + 12) = 0.5 A</p>`],
   [`Load power`, `p = i²R<sub>L</sub>.`,
    `<p>p = 0.5² × 12 = <b>3 W</b></p>`],
   [`Compare`, `Matched load: R<sub>L</sub> = R<sub>Th</sub>.`,
    `<p>The best possible is 4 W, so this load gets 75% of it.</p>`]
  ],
  answer: `<b>3 W</b>`
 },
 {
  topic: `Superposition: one source at a time`, ref: `Lecture 4 §4.13 — Example 9, the current source alone`, slide: 27, difficulty: 1,
  question: `<p>Using superposition, find v″, the part of v produced by the 3 A source alone.</p>${ENES205.ckt({"w": 3.8, "h": 2.4, "alt": "30 V source in series with 6 Ω to the top node; 3 Ω from the top node to the bottom rail; a 3 A source pointing up into the top node; v across 3 Ω, + on top", "parts": [["V", 0, 0, 0, 2.4, "30 V", {"side": "l"}], ["R", 0, 0, 2, 0, "6 Ω"], ["dot", 2, 0], ["R", 2, 0, 2, 2.4, "3 Ω", {"side": "l"}], ["w", 2, 0, 3.6, 0], ["I", 3.6, 2.4, 3.6, 0, "3 A"], ["w", 0, 2.4, 3.6, 2.4], ["dot", 2, 2.4], ["pm", 2.4, 0.7, 2.4, 1.7, "v"]]})}`,
  input: {kind: "num", accept: [6.0], unit: "V", label: "v″"},
  steps: [
   [`Turn the other source off`, `A voltage source off is a short circuit.`,
    `<p>The 6 Ω now goes straight to the bottom rail, in parallel with 3 Ω.</p>`],
   [`Response`, `v″ = I × (parallel resistance).`,
    `<p>v″ = 3 × (6 ∥ 3) = 3 × 2 = <b>6 V</b></p>`]
  ],
  answer: `<b>v″ = 6 V</b>`
 },
 {
  topic: `Superposition: the total response`, ref: `Lecture 4 §4.13 — Example 9, v = v′ + v″`, slide: 27, difficulty: 2,
  question: `<p>Use superposition to find v.</p>${ENES205.ckt({"w": 3.8, "h": 2.4, "alt": "45 V source in series with 10 Ω to the top node; 5 Ω from the top node to the bottom rail; a 3 A source pointing up into the top node; v across 5 Ω, + on top", "parts": [["V", 0, 0, 0, 2.4, "45 V", {"side": "l"}], ["R", 0, 0, 2, 0, "10 Ω"], ["dot", 2, 0], ["R", 2, 0, 2, 2.4, "5 Ω", {"side": "l"}], ["w", 2, 0, 3.6, 0], ["I", 3.6, 2.4, 3.6, 0, "3 A"], ["w", 0, 2.4, 3.6, 2.4], ["dot", 2, 2.4], ["pm", 2.4, 0.7, 2.4, 1.7, "v"]]})}`,
  input: {kind: "num", accept: [25.0], unit: "V", label: "v"},
  steps: [
   [`Voltage source alone`, `Current source off = open circuit: a divider.`,
    `<p>v′ = 5/(10 + 5) × 45 = 15 V</p>`],
   [`Current source alone`, `Voltage source off = short circuit.`,
    `<p>v″ = 3 × (10 ∥ 5) = 10 V</p>`],
   [`Add`, `Only voltages and currents superpose, not power.`,
    `<p>v = 15 + 10 = <b>25 V</b>. Check: (v − 45)/10 + v/5 − 3 = 0 ✔</p>`]
  ],
  answer: `<b>v = 25 V</b>`
 },
 {
  topic: `One node instead of two meshes`, ref: `Lecture 4 §4.8 — node voltages or mesh currents?`, slide: 18, difficulty: 2,
  question: `<p>Find the current down through the 10 Ω resistor. (Hint: count the equations each method needs first.)</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "Mesh 1: 50 V source and 5 Ω; 10 Ω shared; mesh 2: 5 Ω and a 25 V source on the right with + on top", "parts": [["V", 0, 0, 0, 2.4, "50 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "5 Ω"], ["R", 2.2, 0, 2.2, 2.4, "10 Ω", {"side": "l"}], ["R", 2.2, 0, 4.4, 0, "5 Ω"], ["V", 4.4, 0, 4.4, 2.4, "25 V"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 0.8, 1.2, "i_1"], ["mesh", 3.5, 1.2, "i_2"]]})}`,
  input: {kind: "num", accept: [3.0], unit: "A", label: "Current in 10 Ω"},
  steps: [
   [`Choose the method`, `Two meshes, but only one essential node besides the reference.`,
    `<p>Node-voltage needs one equation; mesh-current needs two.</p>`],
   [`KCL at the top-middle node`, `Leaving = +.`,
    `<p>(v − 50)/5 + v/10 + (v − 25)/5 = 0 ⇒ v = 30 V</p>`],
   [`Current`, `Ohm's law.`,
    `<p>i = 30/10 = <b>3 A</b></p>`]
  ],
  answer: `<b>3 A</b>`
 }
]);

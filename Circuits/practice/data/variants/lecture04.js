/* Lecture 4: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(4, [
 {
  variantOf: "L04-1",
  question: `<p>The bottom rail is the reference. Find v<sub>2</sub>.</p>${ENES205.figs.node2("30 V", "5 Ω", "2 Ω", "6 Ω", "4 Ω", "5 A")}`,
  input: { kind: "num", accept: [16], unit: "V", label: "v<sub>2</sub>" },
  steps: [
   [`KCL at node 1`, `Currents leaving: (this − other)/R.`, `<p>(v<sub>1</sub> − 30)/5 + v<sub>1</sub>/2 + (v<sub>1</sub> − v<sub>2</sub>)/6 = 0</p>`],
   [`KCL at node 2`, `The 5 A source drives current in: −5.`, `<p>(v<sub>2</sub> − v<sub>1</sub>)/6 + v<sub>2</sub>/4 − 5 = 0</p>`],
   [`Clear fractions`, `×30 and ×12.`, `<p>26v<sub>1</sub> − 5v<sub>2</sub> = 180, &nbsp; −2v<sub>1</sub> + 5v<sub>2</sub> = 60</p>`],
   [`Solve`, `Add the equations to eliminate v<sub>2</sub>.`, `<p>24v<sub>1</sub> = 240 ⇒ v<sub>1</sub> = 10 V, &nbsp; v<sub>2</sub> = <b>16 V</b></p>`]
  ],
  answer: `<b>v<sub>1</sub> = 10 V, v<sub>2</sub> = 16 V</b>`
 },
 {
  variantOf: "L04-2",
  question: `<p>Find v<sub>1</sub>.</p>${ENES205.figs.supernode("10 A", "4 Ω", "8 V", "4 Ω")}`,
  input: { kind: "num", accept: [24], unit: "V", label: "v<sub>1</sub>" },
  steps: [
   [`Constraint`, `The source sets the difference.`, `<p>v<sub>1</sub> − v<sub>2</sub> = 8</p>`],
   [`Supernode KCL`, `One equation for the whole dashed region.`, `<p>−10 + v<sub>1</sub>/4 + v<sub>2</sub>/4 = 0</p>`],
   [`Solve`, `Substitute v<sub>1</sub> = v<sub>2</sub> + 8.`, `<p>2v<sub>2</sub> + 8 = 40 ⇒ v<sub>2</sub> = 16 V, &nbsp; v<sub>1</sub> = <b>24 V</b></p>`]
  ],
  answer: `<b>v<sub>1</sub> = 24 V</b>`
 },
 {
  variantOf: "L04-3",
  question: `<p>Find the current in the shared 6 Ω resistor (downward).</p>${ENES205.figs.mesh2("30 V", "2 Ω", "6 Ω", "4 Ω", "6 V")}`,
  input: { kind: "num", accept: [3], unit: "A", label: "Current in 6 Ω (down)" },
  steps: [
   [`Mesh 1`, `Own minus neighbour in the shared branch.`, `<p>−30 + 2i<sub>1</sub> + 6(i<sub>1</sub> − i<sub>2</sub>) = 0 ⇒ 8i<sub>1</sub> − 6i<sub>2</sub> = 30</p>`],
   [`Mesh 2`, `i<sub>2</sub> enters the 6 V source at +.`, `<p>6(i<sub>2</sub> − i<sub>1</sub>) + 4i<sub>2</sub> + 6 = 0 ⇒ −6i<sub>1</sub> + 10i<sub>2</sub> = −6</p>`],
   [`Solve`, `Elimination.`, `<p>i<sub>1</sub> = 6 A, &nbsp; i<sub>2</sub> = 3 A</p>`],
   [`Shared branch`, `i<sub>1</sub> − i<sub>2</sub>.`, `<p><b>3 A</b> downward. Power: 180 W delivered = 72 + 54 + 36 + 18 ✔</p>`]
  ],
  answer: `<b>3 A</b> downward`
 },
 {
  variantOf: "L04-4",
  question: `<p>Find the power of the 2 A source (+ absorbed, − delivered).</p>${ENES205.figs.supermesh("60 V", "6 Ω", "2 A", "2 Ω", "4 Ω")}`,
  input: { kind: "num", accept: [48], unit: "W", label: "p<sub>2A</sub>" },
  steps: [
   [`Constraint`, `The source points down, like i<sub>1</sub>.`, `<p>i<sub>1</sub> − i<sub>2</sub> = 2</p>`],
   [`Supermesh KVL`, `Go around the outside.`, `<p>−60 + 6i<sub>1</sub> + 2i<sub>2</sub> + 4i<sub>2</sub> = 0</p>`],
   [`Solve`, `Substitute.`, `<p>6i<sub>2</sub> + 12 + 6i<sub>2</sub> = 60 ⇒ i<sub>2</sub> = 4 A, i<sub>1</sub> = 6 A</p>`],
   [`Source voltage and power`, `KVL around mesh 1, + on top.`,
    `<p>−60 + 36 + v = 0 ⇒ v = 24 V; current enters +: p = <b>+48 W</b>. Check: 360 = 216 + 32 + 64 + 48 ✔</p>`]
  ],
  answer: `<b>+48 W</b> (absorbs)`
 },
 {
  variantOf: "L04-5",
  question: `<p>Find the Thévenin and Norton equivalents at a–b.</p>${ENES205.figs.thev("24 V", "6 Ω", "12 Ω", "2 Ω")}`,
  choices: [`V<sub>Th</sub> = 16 V, R<sub>Th</sub> = 6 Ω, I<sub>N</sub> = 2.67 A`, `V<sub>Th</sub> = 8 V, R<sub>Th</sub> = 20 Ω, I<sub>N</sub> = 0.4 A`,
            `V<sub>Th</sub> = 16 V, R<sub>Th</sub> = 4 Ω, I<sub>N</sub> = 4 A`, `V<sub>Th</sub> = 24 V, R<sub>Th</sub> = 6 Ω, I<sub>N</sub> = 4 A`],
  correct: ["A"],
  steps: [
   [`Open-circuit voltage`, `No current in the 2 Ω.`, `<p>V<sub>Th</sub> = 12/18 × 24 = 16 V</p>`],
   [`Source off`, `Short the 24 V and look in.`, `<p>R<sub>Th</sub> = 2 + 6 ∥ 12 = 2 + 4 = 6 Ω</p>`],
   [`Norton`, `I<sub>N</sub> = V<sub>Th</sub>/R<sub>Th</sub>.`, `<p>I<sub>N</sub> = 2.67 A</p>`]
  ],
  answer: `<b>V<sub>Th</sub> = 16 V, R<sub>Th</sub> = 6 Ω, I<sub>N</sub> = 2.67 A</b>`
 },
 {
  variantOf: "L04-6",
  question: `<p>For the circuit of the previous problem (V<sub>Th</sub> = 16 V, R<sub>Th</sub> = 6 Ω), what is the maximum power a load resistor can absorb?</p>${ENES205.figs.thev("24 V", "6 Ω", "12 Ω", "2 Ω", "R_L")}`,
  input: { kind: "num", accept: [10.67], unit: "W", label: "p<sub>max</sub>" },
  steps: [
   [`Best load`, `R<sub>L</sub> = R<sub>Th</sub>.`, `<p>R<sub>L</sub> = 6 Ω</p>`],
   [`Maximum power`, `V<sub>Th</sub><sup>2</sup>/(4R<sub>Th</sub>).`, `<p>256/24 = <b>10.7 W</b></p>`]
  ],
  answer: `<b>10.7 W</b> at R<sub>L</sub> = 6 Ω`
 },
 {
  variantOf: "L04-7",
  question: `<p>Find v across the 4 Ω load.</p>${ENES205.figs.srcT("30 V", "6 Ω", "1 A", "12 Ω", "4 Ω")}`,
  input: { kind: "num", accept: [12], unit: "V", label: "v" },
  steps: [
   [`Transform`, `30 V with 6 Ω → 5 A in parallel with 6 Ω.`, `<p>5 A up, 6 Ω</p>`],
   [`Combine`, `Add parallel sources; combine resistors.`, `<p>5 + 1 = 6 A; 6 ∥ 12 = 4 Ω</p>`],
   [`Load voltage`, `6 A into 4 Ω ∥ 4 Ω.`, `<p>v = 6 × 2 = <b>12 V</b></p>`]
  ],
  answer: `<b>v = 12 V</b>`
 },
 {
  variantOf: "L04-8",
  question: `<p>Use superposition to find v.</p>${ENES205.figs.superpos("36 V", "3 Ω", "6 Ω", "1 A")}`,
  input: { kind: "num", accept: [26], unit: "V", label: "v" },
  steps: [
   [`36 V alone`, `Current source → open.`, `<p>v′ = 6/9 × 36 = 24 V</p>`],
   [`1 A alone`, `Voltage source → short.`, `<p>v″ = 1 × (3 ∥ 6) = 2 V</p>`],
   [`Add`, `Sum the responses.`, `<p>v = <b>26 V</b>. Check: (26 − 36)/3 + 26/6 − 1 = 0 ✔</p>`]
  ],
  answer: `<b>v = 26 V</b>`
 },
 {
  variantOf: "L04-9",
  question: `<p>Which statements are true? Select all that apply.</p>`,
  multi: true,
  choices: [`The mesh-current method needs b<sub>e</sub> − (n<sub>e</sub> − 1) equations.`,
            `A voltage source between two non-reference nodes is handled with a supernode.`,
            `A source transformation works for an ideal voltage source with no series resistor.`,
            `At maximum power transfer, half of the source power reaches the load.`,
            `With dependent sources, R<sub>Th</sub> can be found by turning every source off and reducing.`],
  correct: ["A", "B", "D"],
  steps: [
   [`Counting`, `Mesh equations = essential branches − (essential nodes − 1).`, `<p>A ✔</p>`],
   [`Special cases`, `Supernode for a voltage source between nodes; a transformation needs a series/parallel R.`, `<p>B ✔. C is false.</p>`],
   [`Thévenin`, `Dependent sources stay on.`, `<p>D ✔ (50% efficiency). E is false: use v<sub>oc</sub>/i<sub>sc</sub> or a test source.</p>`]
  ],
  answer: `<b>A, B and D</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  variantOf: "L04-10",
  question: `<p>How many node-voltage (KCL) equations does the node-voltage method need for this circuit?</p>${ENES205.ckt({"w": 5.6, "h": 2.4, "alt": "Current source pointing up into node 1; R_1 from node 1 to the bottom rail; R_2 along the top to node 2; R_3 from node 2 to the bottom; R_4 along the top to node 3; R_5 and R_6 from node 3 to the bottom", "parts": [["I", 0, 2.4, 0, 0, "i_s", {"side": "l"}], ["w", 0, 0, 1.4, 0], ["dot", 1.4, 0], ["R", 1.4, 0, 1.4, 2.4, "R_1", {"side": "l"}], ["R", 1.4, 0, 3, 0, "R_2"], ["dot", 3, 0], ["R", 3, 0, 3, 2.4, "R_3", {"side": "l"}], ["R", 3, 0, 4.4, 0, "R_4"], ["dot", 4.4, 0], ["R", 4.4, 0, 4.4, 2.4, "R_5", {"side": "l"}], ["w", 4.4, 0, 5.6, 0], ["R", 5.6, 0, 5.6, 2.4, "R_6"], ["w", 0, 2.4, 5.6, 2.4], ["dot", 1.4, 2.4], ["dot", 3, 2.4], ["dot", 4.4, 2.4]]})}`,
  choices: [`3`, `4`, `2`, `5`],
  correct: ["A"],
  steps: [
   [`Count essential nodes`, `An essential node joins three or more elements.`,
    `<p>Nodes 1, 2, 3 and the bottom rail each join three or more elements. n<sub>e</sub> = 4</p>`],
   [`Equations`, `One node is the reference: n<sub>e</sub> − 1 KCL equations.`,
    `<p><b>3</b> equations</p>`]
  ],
  answer: `<b>3</b>`
 },
 {
  variantOf: "L04-11",
  question: `<p>Find v<sub>1</sub>.</p>${ENES205.ckt({"w": 5.6, "h": 2.4, "alt": "6 A source pointing up into node v_1; 10 Ω from v_1 to the reference; 5 Ω between v_1 and v_2; 20 Ω from v_2 to the reference; 4 Ω from v_2 to the + terminal of a 12 V source whose − terminal is on the reference", "parts": [["I", 0, 2.4, 0, 0, "6 A", {"side": "l"}], ["w", 0, 0, 1.4, 0], ["dot", 1.4, 0], ["t", 1.4, -0.4, "v_1"], ["R", 1.4, 0, 1.4, 2.4, "10 Ω", {"side": "l"}], ["R", 1.4, 0, 3.4, 0, "5 Ω"], ["dot", 3.4, 0], ["t", 3.4, -0.4, "v_2"], ["R", 3.4, 0, 3.4, 2.4, "20 Ω", {"side": "l"}], ["R", 3.4, 0, 5.4, 0, "4 Ω"], ["V", 5.4, 0, 5.4, 2.4, "12 V"], ["w", 0, 2.4, 5.4, 2.4], ["dot", 1.4, 2.4], ["dot", 3.4, 2.4], ["gnd", 2.4, 2.4]]})}`,
  input: {kind: "num", accept: [32.7273], unit: "V", label: "v<sub>1</sub>"},
  steps: [
   [`KCL at node 1 (leaving = +)`, `(this node − other node)/R for every resistor; the source current enters.`,
    `<p>v<sub>1</sub>/10 + (v<sub>1</sub> − v<sub>2</sub>)/5 − 6 = 0</p>`],
   [`KCL at node 2`, `The 4 Ω branch current is (v<sub>2</sub> − 12)/4.`,
    `<p>(v<sub>2</sub> − v<sub>1</sub>)/5 + v<sub>2</sub>/20 + (v<sub>2</sub> − 12)/4 = 0</p>`],
   [`Solve`, `Two equations, two unknowns.`,
    `<p><b>v<sub>1</sub> = 32.7 V</b>, v<sub>2</sub> = 19.1 V</p>`]
  ],
  answer: `<b>v<sub>1</sub> = 32.7 V</b>`
 },
 {
  variantOf: "L04-12",
  question: `<p>Find the power <b>absorbed</b> by the 16 V source (negative if it delivers).</p>${ENES205.ckt({"w": 5.6, "h": 2.4, "alt": "2 A source pointing up into node v_1; 20 Ω from v_1 to the reference; 4 Ω between v_1 and v_2; 8 Ω from v_2 to the reference; 2 Ω from v_2 to the + terminal of a 16 V source whose − terminal is on the reference", "parts": [["I", 0, 2.4, 0, 0, "2 A", {"side": "l"}], ["w", 0, 0, 1.4, 0], ["dot", 1.4, 0], ["t", 1.4, -0.4, "v_1"], ["R", 1.4, 0, 1.4, 2.4, "20 Ω", {"side": "l"}], ["R", 1.4, 0, 3.4, 0, "4 Ω"], ["dot", 3.4, 0], ["t", 3.4, -0.4, "v_2"], ["R", 3.4, 0, 3.4, 2.4, "8 Ω", {"side": "l"}], ["R", 3.4, 0, 5.4, 0, "2 Ω"], ["V", 5.4, 0, 5.4, 2.4, "16 V"], ["w", 0, 2.4, 5.4, 2.4], ["dot", 1.4, 2.4], ["dot", 3.4, 2.4], ["gnd", 2.4, 2.4]]})}`,
  input: {kind: "num", accept: [-12.0], unit: "W", label: "Power absorbed by the 16 V source"},
  steps: [
   [`Node equations`, `KCL at v<sub>1</sub> and v<sub>2</sub>.`,
    `<p>v<sub>1</sub>/20 + (v<sub>1</sub> − v<sub>2</sub>)/4 = 2<br>(v<sub>2</sub> − v<sub>1</sub>)/4 + v<sub>2</sub>/8 + (v<sub>2</sub> − 16)/2 = 0</p><p>v<sub>1</sub> = 18.8 V, v<sub>2</sub> = 14.5 V</p>`],
   [`Current into the source's + terminal`, `Through the 2 Ω, from v<sub>2</sub> toward the source.`,
    `<p>i = (14.5 − 16)/2 = −0.75 A</p>`],
   [`Power`, `Current entering + : p = +vi.`,
    `<p>p = 16 × −0.75 = <b>−12 W</b> (delivers)</p>`]
  ],
  answer: `<b>−12 W</b> absorbed`
 },
 {
  variantOf: "L04-13",
  question: `<p>Find v<sub>2</sub>.</p>${ENES205.ckt({"w": 4.2, "h": 2.4, "alt": "30 V source from the reference up to node v_1; 10 Ω from v_1 to v_2; 15 Ω from v_2 to the reference; 2 A source pointing up into v_2", "parts": [["V", 0, 0, 0, 2.4, "30 V", {"side": "l"}], ["dot", 0, 0], ["t", 0, -0.4, "v_1"], ["R", 0, 0, 2.2, 0, "10 Ω"], ["dot", 2.2, 0], ["t", 2.2, -0.4, "v_2"], ["R", 2.2, 0, 2.2, 2.4, "15 Ω", {"side": "l"}], ["w", 2.2, 0, 4, 0], ["I", 4, 2.4, 4, 0, "2 A"], ["w", 0, 2.4, 4, 2.4], ["dot", 2.2, 2.4], ["gnd", 1.1, 2.4]]})}`,
  input: {kind: "num", accept: [30.0], unit: "V", label: "v<sub>2</sub>"},
  steps: [
   [`Node 1 is known`, `A voltage source between a node and the reference fixes that node voltage: no KCL needed there.`,
    `<p>v<sub>1</sub> = 30 V</p>`],
   [`KCL at node 2`, `Leaving = +.`,
    `<p>(v<sub>2</sub> − 30)/10 + v<sub>2</sub>/15 − 2 = 0</p>`],
   [`Solve`, `One equation, one unknown.`,
    `<p>v<sub>2</sub>(0.1667) = 5 ⇒ <b>v<sub>2</sub> = 30 V</b></p>`]
  ],
  answer: `<b>v<sub>2</sub> = 30 V</b>`
 },
 {
  variantOf: "L04-14",
  question: `<p>Find the power <b>absorbed</b> by the 12 V source.</p>${ENES205.ckt({"w": 4.6, "h": 2.4, "alt": "9 A source pointing up into node 1; 6 Ω from node 1 to the reference; 12 V source from node 1 (+) to node 2 (−); 3 Ω from node 2 to the reference", "parts": [["I", 0, 2.4, 0, 0, "9 A", {"side": "l"}], ["w", 0, 0, 1.4, 0], ["dot", 1.4, 0], ["t", 1.4, -0.4, "v_1"], ["R", 1.4, 0, 1.4, 2.4, "6 Ω", {"side": "l"}], ["V", 1.4, 0, 3.6, 0, "12 V"], ["dot", 3.6, 0], ["t", 3.6, -0.4, "v_2"], ["R", 3.6, 0, 3.6, 2.4, "3 Ω"], ["w", 0, 2.4, 3.6, 2.4], ["dot", 1.4, 2.4], ["gnd", 2.5, 2.4]]})}`,
  input: {kind: "num", accept: [56.0], unit: "W", label: "Power absorbed by the 12 V source"},
  steps: [
   [`Supernode`, `The source joins nodes 1 and 2: one KCL for both, plus the constraint.`,
    `<p>v<sub>1</sub> − v<sub>2</sub> = 12; &nbsp; −9 + v<sub>1</sub>/6 + v<sub>2</sub>/3 = 0</p>`],
   [`Solve`, `Substitute v<sub>1</sub> = v<sub>2</sub> + 12.`,
    `<p>v<sub>2</sub> = 14 V, v<sub>1</sub> = 26 V</p>`],
   [`Source current and power`, `KCL at node 2: all of the 3 Ω current comes through the source, entering its + terminal.`,
    `<p>i = 14/3 = 4.67 A, p = +12 × 4.67 = <b>56 W</b></p>`]
  ],
  answer: `<b>56 W</b> absorbed`
 },
 {
  variantOf: "L04-15",
  question: `<p>Find the mesh current i<sub>1</sub>.</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "Mesh 1: 30 V source and 4 Ω; 6 Ω shared between the meshes; mesh 2: 2 Ω along the top and a 2 A current source on the right side pointing down (clockwise for mesh 2)", "parts": [["V", 0, 0, 0, 2.4, "30 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "4 Ω"], ["R", 2.2, 0, 2.2, 2.4, "6 Ω", {"side": "l"}], ["R", 2.2, 0, 4.4, 0, "2 Ω"], ["I", 4.4, 0, 4.4, 2.4, "2 A"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 0.8, 1.2, "i_1"], ["mesh", 3.5, 1.2, "i_2"]]})}`,
  input: {kind: "num", accept: [4.2], unit: "A", label: "i<sub>1</sub>"},
  steps: [
   [`Mesh 2 is known`, `The current source is in mesh 2 only and points clockwise.`,
    `<p>i<sub>2</sub> = 2 A</p>`],
   [`KVL, mesh 1`, `Shared resistor: own current minus the neighbour's.`,
    `<p>−30 + 4i<sub>1</sub> + 6(i<sub>1</sub> − 2) = 0</p>`],
   [`Solve`, `One equation.`,
    `<p>10i<sub>1</sub> = 42 ⇒ <b>i<sub>1</sub> = 4.2 A</b></p>`]
  ],
  answer: `<b>i<sub>1</sub> = 4.2 A</b>`
 },
 {
  variantOf: "L04-16",
  question: `<p>Find the power <b>absorbed</b> by the 2 A source (negative if it delivers).</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "Mesh 1: 40 V source and 5 Ω; 10 Ω shared between the meshes; mesh 2: 5 Ω along the top and a 2 A current source on the right side pointing down (clockwise for mesh 2)", "parts": [["V", 0, 0, 0, 2.4, "40 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "5 Ω"], ["R", 2.2, 0, 2.2, 2.4, "10 Ω", {"side": "l"}], ["R", 2.2, 0, 4.4, 0, "5 Ω"], ["I", 4.4, 0, 4.4, 2.4, "2 A"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 0.8, 1.2, "i_1"], ["mesh", 3.5, 1.2, "i_2"]]})}`,
  input: {kind: "num", accept: [20.0], unit: "W", label: "Power absorbed"},
  steps: [
   [`Mesh currents`, `i<sub>2</sub> is fixed by the source; KVL around mesh 1 gives i<sub>1</sub>.`,
    `<p>i<sub>2</sub> = 2 A, i<sub>1</sub> = (40 + 10·2)/15 = 4 A</p>`],
   [`Voltage across the source`, `Label v as a drop in the mesh-2 direction (+ at the top) and write KVL around mesh 2.`,
    `<p>5(2) + v + 10(2 − 4) = 0 ⇒ v = 10 V</p>`],
   [`Power`, `The source current enters the + of v: p = +vi.`,
    `<p>p = (10)(2) = <b>20 W</b> (absorbs)</p>`]
  ],
  answer: `<b>20 W</b> absorbed`
 },
 {
  variantOf: "L04-17",
  question: `<p>Find the power <b>absorbed</b> by the 10 V source (negative if it delivers).</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "Mesh 1: 40 V source and 2 Ω; 8 Ω shared; mesh 2: 4 Ω and a 10 V source on the right with + on top", "parts": [["V", 0, 0, 0, 2.4, "40 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "2 Ω"], ["R", 2.2, 0, 2.2, 2.4, "8 Ω", {"side": "l"}], ["R", 2.2, 0, 4.4, 0, "4 Ω"], ["V", 4.4, 0, 4.4, 2.4, "10 V"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 0.8, 1.2, "i_1"], ["mesh", 3.5, 1.2, "i_2"]]})}`,
  input: {kind: "num", accept: [39.2857], unit: "W", label: "Power absorbed by the 10 V source"},
  steps: [
   [`Mesh equations`, `Clockwise; shared resistor uses own minus neighbour.`,
    `<p>Mesh 1: 10i<sub>1</sub> − 8i<sub>2</sub> = 40<br>Mesh 2: −8i<sub>1</sub> + 12i<sub>2</sub> = −10</p>`],
   [`Solve`, `Two equations.`,
    `<p>i<sub>1</sub> = 7.14 A, i<sub>2</sub> = 3.93 A</p>`],
   [`Power`, `i<sub>2</sub> flows down the right side, into the source's + terminal: p = +vi.`,
    `<p>p = 10 × 3.93 = <b>39.3 W</b> (absorbs)</p>`]
  ],
  answer: `<b>39.3 W</b> absorbed`
 },
 {
  variantOf: "L04-18",
  question: `<p>Find the voltage v across the current source.</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "Mesh 1: 60 V source and 6 Ω; a 3 A current source pointing down in the shared branch; mesh 2: 4 Ω along the top and 2 Ω on the right; v is the voltage across the current source, + on top", "parts": [["V", 0, 0, 0, 2.4, "60 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "6 Ω"], ["I", 2.2, 0, 2.2, 2.4, "3 A", {"side": "l"}], ["R", 2.2, 0, 4.4, 0, "4 Ω"], ["R", 4.4, 0, 4.4, 2.4, "2 Ω"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 0.8, 1.2, "i_1"], ["mesh", 3.5, 1.2, "i_2"], ["pm", 2.6, 0.75, 2.6, 1.65, "v"]]})}`,
  input: {kind: "num", accept: [21.0], unit: "V", label: "v"},
  steps: [
   [`Supermesh`, `The source sits between the meshes and points down, like i<sub>1</sub>.`,
    `<p>i<sub>1</sub> − i<sub>2</sub> = 3; KVL around the outside: −60 + 6i<sub>1</sub> + 6i<sub>2</sub> = 0</p>`],
   [`Solve`, `Substitute i<sub>1</sub> = i<sub>2</sub> + 3.`,
    `<p>i<sub>2</sub> = 3.5 A, i<sub>1</sub> = 6.5 A</p>`],
   [`Source voltage`, `KVL around mesh 1 alone, through the source.`,
    `<p>−60 + 6(6.5) + v = 0 ⇒ <b>v = 21 V</b></p>`]
  ],
  answer: `<b>v = 21 V</b>`
 },
 {
  variantOf: "L04-19",
  question: `<p>Which circuit is equivalent at terminals a, b?</p>${ENES205.ckt({"w": 2.6, "h": 2.2, "alt": "3 A current source pointing up toward terminal a, in parallel with 4 Ω", "parts": [["I", 0, 2.2, 0, 0, "3 A", {"side": "l"}], ["w", 0, 0, 2.4, 0], ["R", 1.2, 0, 1.2, 2.2, "4 Ω"], ["dot", 1.2, 0], ["dot", 1.2, 2.2], ["term", 2.4, 0, "a", "r"], ["w", 0, 2.2, 2.4, 2.2], ["term", 2.4, 2.2, "b", "r"]]})}`,
  choices: [`12 V source in series with 4 Ω, + toward b`, `12 V source in series with 4 Ω, + toward a`, `0.75 V source in series with 4 Ω, + toward a`, `12 V source in parallel with 4 Ω`],
  correct: ["B"],
  steps: [
   [`Same R, related sources`, `v<sub>s</sub> = R i<sub>s</sub>; a series R becomes a parallel R and vice versa.`,
    `<p>v<sub>s</sub> = R i<sub>s</sub> = 4 × 3 = 12 V</p>`],
   [`Direction`, `The current arrow points toward the + terminal.`,
    `<p><b>12 V source in series with 4 Ω, + toward a</b></p>`]
  ],
  answer: `<b>12 V source in series with 4 Ω, + toward a</b>`
 },
 {
  variantOf: "L04-20",
  question: `<p>Find the Thévenin voltage V<sub>Th</sub> at a, b.</p>${ENES205.ckt({"w": 4.4, "h": 2.2, "alt": "10 A source pointing up, in parallel with 6 Ω; then 6 Ω along the top to terminal a; 12 Ω from a to the bottom rail (terminal b)", "parts": [["I", 0, 2.2, 0, 0, "10 A", {"side": "l"}], ["w", 0, 0, 1.4, 0], ["R", 1.4, 0, 1.4, 2.2, "6 Ω", {"side": "l"}], ["dot", 1.4, 0], ["R", 1.4, 0, 3.4, 0, "6 Ω"], ["dot", 3.4, 0], ["R", 3.4, 0, 3.4, 2.2, "12 Ω", {"side": "l"}], ["w", 3.4, 0, 4.4, 0], ["term", 4.4, 0, "a", "r"], ["w", 0, 2.2, 4.4, 2.2], ["dot", 1.4, 2.2], ["dot", 3.4, 2.2], ["term", 4.4, 2.2, "b", "r"]]})}`,
  input: {kind: "num", accept: [30.0], unit: "V", label: "V<sub>Th</sub>"},
  steps: [
   [`Open terminals`, `With a, b open, 6 Ω and 12 Ω form one branch in parallel with 6 Ω.`,
    `<p>Branch resistance 18 Ω</p>`],
   [`Current division`, `Other resistance on top.`,
    `<p>i = 6/(6 + 18) × 10 = 2.5 A</p>`],
   [`Open-circuit voltage`, `Across the 12 Ω.`,
    `<p>V<sub>Th</sub> = 12 × 2.5 = <b>30 V</b></p>`]
  ],
  answer: `<b>V<sub>Th</sub> = 30 V</b>`
 },
 {
  variantOf: "L04-21",
  question: `<p>Find the Norton current I<sub>N</sub> at a, b.</p>${ENES205.ckt({"w": 4.4, "h": 2.2, "alt": "8 A source pointing up, in parallel with 20 Ω; then 5 Ω along the top to terminal a; 10 Ω from a to the bottom rail (terminal b)", "parts": [["I", 0, 2.2, 0, 0, "8 A", {"side": "l"}], ["w", 0, 0, 1.4, 0], ["R", 1.4, 0, 1.4, 2.2, "20 Ω", {"side": "l"}], ["dot", 1.4, 0], ["R", 1.4, 0, 3.4, 0, "5 Ω"], ["dot", 3.4, 0], ["R", 3.4, 0, 3.4, 2.2, "10 Ω", {"side": "l"}], ["w", 3.4, 0, 4.4, 0], ["term", 4.4, 0, "a", "r"], ["w", 0, 2.2, 4.4, 2.2], ["dot", 1.4, 2.2], ["dot", 3.4, 2.2], ["term", 4.4, 2.2, "b", "r"]]})}`,
  input: {kind: "num", accept: [6.4], unit: "A", label: "I<sub>N</sub>"},
  steps: [
   [`Short a to b`, `The short bypasses the 10 Ω.`,
    `<p>The source current divides between 20 Ω and the 5 Ω path to the short.</p>`],
   [`Current division`, `Other resistance on top.`,
    `<p>I<sub>N</sub> = 20/(20 + 5) × 8 = <b>6.4 A</b></p>`],
   [`Check`, `V<sub>Th</sub>/R<sub>Th</sub> must agree.`,
    `<p>V<sub>Th</sub> = 45.7 V, R<sub>Th</sub> = 10 ∥ 25 = 7.14 Ω, ratio 6.4 A ✔</p>`]
  ],
  answer: `<b>I<sub>N</sub> = 6.4 A</b>`
 },
 {
  variantOf: "L04-22",
  question: `<p>Find R<sub>Th</sub> at a, b.</p>${ENES205.ckt({"w": 5, "h": 2.2, "alt": "20 V source in series with 4 Ω to terminal a; 4 Ω from a to the bottom rail; a dependent current source 0.25 v pointing down from a to the bottom rail; v is the voltage at a, terminal b is the bottom rail", "parts": [["V", 0, 0, 0, 2.2, "20 V", {"side": "l"}], ["R", 0, 0, 1.8, 0, "4 Ω"], ["dot", 1.8, 0], ["R", 1.8, 0, 1.8, 2.2, "4 Ω", {"side": "l"}], ["w", 1.8, 0, 3, 0], ["ID", 3, 0, 3, 2.2, "0.25 v", {"side": "r"}], ["w", 3, 0, 5, 0], ["term", 5, 0, "a", "r"], ["w", 0, 2.2, 5, 2.2], ["term", 5, 2.2, "b", "r"], ["dot", 3, 0], ["dot", 3, 2.2], ["dot", 1.8, 2.2], ["pm", 4.7, 0.6, 4.7, 1.6, "v"]]})}`,
  input: {kind: "num", accept: [1.33333], unit: "Ω", label: "R<sub>Th</sub>"},
  steps: [
   [`Open circuit`, `KCL at a, leaving = +.`,
    `<p>(v − 20)/4 + v/4 + 0.25v = 0 ⇒ v<sub>oc</sub> = 6.67 V</p>`],
   [`Short circuit`, `v = 0 turns the dependent source off.`,
    `<p>i<sub>sc</sub> = 20/4 = 5 A</p>`],
   [`Ratio`, `Dependent sources stay on: don't just combine resistors.`,
    `<p>R<sub>Th</sub> = 6.67/5 = <b>1.33 Ω</b> (not 4 ∥ 4 = 2 Ω)</p>`]
  ],
  answer: `<b>R<sub>Th</sub> = 1.33 Ω</b>`
 },
 {
  variantOf: "L04-23",
  question: `<p>Which load resistor R<sub>L</sub> receives the most power, and how much is it? Give the power.</p>${ENES205.ckt({"w": 3.6, "h": 2.2, "alt": "Thévenin equivalent: 36 V source in series with 8 Ω, connected to a load R_L", "parts": [["V", 0, 0, 0, 2.2, "36 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "8 Ω"], ["w", 2.2, 0, 3.4, 0], ["R", 3.4, 0, 3.4, 2.2, "R_L"], ["w", 0, 2.2, 3.4, 2.2], ["term", 2.2, 0, "a", "a"], ["term", 2.2, 2.2, "b", "b"]]})}`,
  input: {kind: "num", accept: [40.5], unit: "W", label: "p<sub>max</sub>"},
  steps: [
   [`Matching condition`, `dp<sub>L</sub>/dR<sub>L</sub> = 0 gives R<sub>L</sub> = R<sub>Th</sub>.`,
    `<p>R<sub>L</sub> = 8 Ω</p>`],
   [`Maximum power`, `p<sub>max</sub> = V<sub>Th</sub>²/(4R<sub>Th</sub>).`,
    `<p>p = 36²/(4 × 8) = <b>40.5 W</b></p>`]
  ],
  answer: `<b>R<sub>L</sub> = 8 Ω, p = 40.5 W</b>`
 },
 {
  variantOf: "L04-24",
  question: `<p>How much power does R<sub>L</sub> = 2.5 Ω absorb?</p>${ENES205.ckt({"w": 3.6, "h": 2.2, "alt": "Thévenin equivalent: 30 V source in series with 10 Ω, connected to a load 2.5 Ω", "parts": [["V", 0, 0, 0, 2.2, "30 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "10 Ω"], ["w", 2.2, 0, 3.4, 0], ["R", 3.4, 0, 3.4, 2.2, "2.5 Ω"], ["w", 0, 2.2, 3.4, 2.2], ["term", 2.2, 0, "a", "a"], ["term", 2.2, 2.2, "b", "b"]]})}${ENES205.plot({"alt": "Load power versus R_L for V_Th = 30 V and R_Th = 10 Ω; maximum 22.5 W at R_L = 10 Ω", "x": [0, 50], "y": [0, 27.0], "lines": [[[0.0, 0.0], [1.0, 7.438], [2.0, 12.5], [3.0, 15.9763], [4.0, 18.3673], [5.0, 20.0], [6.0, 21.0938], [7.0, 21.7993], [8.0, 22.2222], [9.0, 22.4377], [10.0, 22.5], [11.0, 22.449], [12.0, 22.314], [13.0, 22.1172], [14.0, 21.875], [15.0, 21.6], [16.0, 21.3018], [17.0, 20.9877], [18.0, 20.6633], [19.0, 20.3329], [20.0, 20.0], [21.0, 19.667], [22.0, 19.3359], [23.0, 19.0083], [24.0, 18.6851], [25.0, 18.3673], [26.0, 18.0556], [27.0, 17.7502], [28.0, 17.4515], [29.0, 17.1598], [30.0, 16.875], [31.0, 16.5973], [32.0, 16.3265], [33.0, 16.0627], [34.0, 15.8058], [35.0, 15.5556], [36.0, 15.3119], [37.0, 15.0747], [38.0, 14.8438], [39.0, 14.6189], [40.0, 14.4], [41.0, 14.1869], [42.0, 13.9793], [43.0, 13.7771], [44.0, 13.5802], [45.0, 13.3884], [46.0, 13.2015], [47.0, 13.0194], [48.0, 12.8419], [49.0, 12.6688], [50.0, 12.5]]], "xt": [0, 10, 20, 30, 40, 50], "yt": [0, 22.5], "xl": "R_L [Ω]", "yl": "p_L [W]", "marks": [[10, 22.5, "max"]]})}`,
  input: {kind: "num", accept: [14.4], unit: "W", label: "p<sub>L</sub>"},
  steps: [
   [`Load current`, `One series loop.`,
    `<p>i = 30/(10 + 2.5) = 2.4 A</p>`],
   [`Load power`, `p = i²R<sub>L</sub>.`,
    `<p>p = 2.4² × 2.5 = <b>14.4 W</b></p>`],
   [`Compare`, `Matched load: R<sub>L</sub> = R<sub>Th</sub>.`,
    `<p>The best possible is 22.5 W, so this load gets 64% of it.</p>`]
  ],
  answer: `<b>14.4 W</b>`
 },
 {
  variantOf: "L04-25",
  question: `<p>Using superposition, find v″, the part of v produced by the 5 A source alone.</p>${ENES205.ckt({"w": 3.8, "h": 2.4, "alt": "24 V source in series with 4 Ω to the top node; 12 Ω from the top node to the bottom rail; a 5 A source pointing up into the top node; v across 12 Ω, + on top", "parts": [["V", 0, 0, 0, 2.4, "24 V", {"side": "l"}], ["R", 0, 0, 2, 0, "4 Ω"], ["dot", 2, 0], ["R", 2, 0, 2, 2.4, "12 Ω", {"side": "l"}], ["w", 2, 0, 3.6, 0], ["I", 3.6, 2.4, 3.6, 0, "5 A"], ["w", 0, 2.4, 3.6, 2.4], ["dot", 2, 2.4], ["pm", 2.4, 0.7, 2.4, 1.7, "v"]]})}`,
  input: {kind: "num", accept: [15.0], unit: "V", label: "v″"},
  steps: [
   [`Turn the other source off`, `A voltage source off is a short circuit.`,
    `<p>The 4 Ω now goes straight to the bottom rail, in parallel with 12 Ω.</p>`],
   [`Response`, `v″ = I × (parallel resistance).`,
    `<p>v″ = 5 × (4 ∥ 12) = 5 × 3 = <b>15 V</b></p>`]
  ],
  answer: `<b>v″ = 15 V</b>`
 },
 {
  variantOf: "L04-26",
  question: `<p>Use superposition to find v.</p>${ENES205.ckt({"w": 3.8, "h": 2.4, "alt": "24 V source in series with 8 Ω to the top node; 8 Ω from the top node to the bottom rail; a 2 A source pointing up into the top node; v across 8 Ω, + on top", "parts": [["V", 0, 0, 0, 2.4, "24 V", {"side": "l"}], ["R", 0, 0, 2, 0, "8 Ω"], ["dot", 2, 0], ["R", 2, 0, 2, 2.4, "8 Ω", {"side": "l"}], ["w", 2, 0, 3.6, 0], ["I", 3.6, 2.4, 3.6, 0, "2 A"], ["w", 0, 2.4, 3.6, 2.4], ["dot", 2, 2.4], ["pm", 2.4, 0.7, 2.4, 1.7, "v"]]})}`,
  input: {kind: "num", accept: [20.0], unit: "V", label: "v"},
  steps: [
   [`Voltage source alone`, `Current source off = open circuit: a divider.`,
    `<p>v′ = 8/(8 + 8) × 24 = 12 V</p>`],
   [`Current source alone`, `Voltage source off = short circuit.`,
    `<p>v″ = 2 × (8 ∥ 8) = 8 V</p>`],
   [`Add`, `Only voltages and currents superpose, not power.`,
    `<p>v = 12 + 8 = <b>20 V</b>. Check: (v − 24)/8 + v/8 − 2 = 0 ✔</p>`]
  ],
  answer: `<b>v = 20 V</b>`
 },
 {
  variantOf: "L04-27",
  question: `<p>Find the current down through the 12 Ω resistor. (Hint: count the equations each method needs first.)</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "Mesh 1: 40 V source and 4 Ω; 12 Ω shared; mesh 2: 6 Ω and a 20 V source on the right with + on top", "parts": [["V", 0, 0, 0, 2.4, "40 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "4 Ω"], ["R", 2.2, 0, 2.2, 2.4, "12 Ω", {"side": "l"}], ["R", 2.2, 0, 4.4, 0, "6 Ω"], ["V", 4.4, 0, 4.4, 2.4, "20 V"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 0.8, 1.2, "i_1"], ["mesh", 3.5, 1.2, "i_2"]]})}`,
  input: {kind: "num", accept: [2.22222], unit: "A", label: "Current in 12 Ω"},
  steps: [
   [`Choose the method`, `Two meshes, but only one essential node besides the reference.`,
    `<p>Node-voltage needs one equation; mesh-current needs two.</p>`],
   [`KCL at the top-middle node`, `Leaving = +.`,
    `<p>(v − 40)/4 + v/12 + (v − 20)/6 = 0 ⇒ v = 26.7 V</p>`],
   [`Current`, `Ohm's law.`,
    `<p>i = 26.7/12 = <b>2.22 A</b></p>`]
  ],
  answer: `<b>2.22 A</b>`
 }
]);

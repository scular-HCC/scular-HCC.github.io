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
 }
]);

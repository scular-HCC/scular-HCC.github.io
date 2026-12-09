/* Lecture 7 practice problems: NAND, NOR and XOR Implementations (Mano & Ciletti §3.6–3.9). */
ENES246.addQuestions(7, [
 {
  topic: `AND-OR to NAND-NAND`, ref: `Lecture 7 §3.6 — Example 1, two-level NAND`, slide: 7, difficulty: 1,
  question: `<p>F = AB + CD. Which NAND-only circuit implements F?</p>`,
  choices: [`NAND( NAND(A,B), NAND(C,D) )`, `NAND( NOR(A,B), NOR(C,D) )`, `NOR( NAND(A,B), NAND(C,D) )`, `NAND( A, B, C, D )`],
  correct: ["A"],
  steps: [
   [`Start from AND-OR`, `Two ANDs feed one OR.`, `<p>F = AB + CD</p>`],
   [`Double complement`, `F = ((F)′)′, then DeMorgan the inner complement.`, `<p>F = ((AB + CD)′)′ = ((AB)′ · (CD)′)′</p>`],
   [`Read the gates`, `(xy)′ is a NAND.`, `<p>(AB)′ and (CD)′ are first-level NANDs; the outer ( · )′ is a second-level NAND.</p>`]
  ],
  answer: `<b>F = ((AB)′(CD)′)′</b>: NAND-NAND`
 },
 {
  topic: `NAND-NAND from a minimal SOP`, ref: `Lecture 7 §3.6 — Your turn 1, NAND conversion`, slide: 9, difficulty: 2,
  question: `<p>F(x,y,z) = Σm(1, 3, 4, 5). Find the minimal SOP (you will build it as a NAND-NAND circuit). How many 2-input NAND gates are needed if x′ and y′ are <i>not</i> available?</p>` + ENES246.kmap("xyz", [1, 3, 4, 5]),
  choices: [`5`, `3`, `4`, `6`],
  correct: ["A"],
  steps: [
   [`Minimize`, `Group the map.`, `<p>{1, 3}: x′z; {4, 5}: xy′. F = x′z + xy′</p>`],
   [`Two-level NANDs`, `One NAND per product term, plus one output NAND.`, `<p>NAND(x′, z), NAND(x, y′), then NAND of the two: 3 gates.</p>`],
   [`Inverters`, `A NAND with both inputs tied together is an inverter.`, `<p>x′ and y′ need 2 more NANDs. Total = 3 + 2 = 5.</p>`]
  ],
  answer: `<b>5 NAND gates</b>: F = ((x′z)′(xy′)′)′ plus two inverters`
 },
 {
  topic: `NOR-NOR from POS`, ref: `Lecture 7 §3.6 — NOR is universal too: NOR-NOR`, slide: 12, difficulty: 2,
  question: `<p>F = (A + B)(C + D). Which NOR-only circuit implements F?</p>`,
  choices: [`NOR( NOR(A,B), NOR(C,D) )`, `NOR( NAND(A,B), NAND(C,D) )`, `NAND( NOR(A,B), NOR(C,D) )`, `NOR( A, B, C, D )`],
  correct: ["A"],
  steps: [
   [`Start from OR-AND`, `POS = ORs feeding an AND.`, `<p>F = (A + B)(C + D)</p>`],
   [`Double complement`, `DeMorgan: (PQ)′ = P′ + Q′.`, `<p>F = ((A + B)′ + (C + D)′)′</p>`],
   [`Read the gates`, `(x + y)′ is a NOR.`, `<p>Two first-level NORs feed a second-level NOR.</p>`]
  ],
  answer: `<b>F = ((A + B)′ + (C + D)′)′</b>: NOR-NOR`
 },
 {
  topic: `Degenerate and nondegenerate forms`, ref: `Lecture 7 §3.7 — other two-level forms`, slide: 14, difficulty: 2,
  question: `<p>Which two-level form implements the AND-OR-INVERT function F = (AB + CD)′?</p>`,
  multi: true,
  choices: [`AND-NOR`, `NAND-AND`, `NOR-OR`, `NAND-NAND`],
  correct: ["A", "B"],
  steps: [
   [`AND-NOR`, `ANDs feed a NOR: (AB + CD)′ directly.`, `<p>AND-NOR = AND-OR-INVERT ✔</p>`],
   [`NAND-AND`, `DeMorgan: (AB + CD)′ = (AB)′(CD)′.`, `<p>NAND gates feeding an AND: NAND-AND is also AOI ✔</p>`],
   [`The others`, `NOR-OR gives (A+B)′ + (C+D)′ = ((A+B)(C+D))′: OR-AND-INVERT. NAND-NAND is plain SOP.`, `<p>NOR-OR is OAI; NAND-NAND is AND-OR.</p>`]
  ],
  answer: `<b>AND-NOR and NAND-AND</b>`
 },
 {
  topic: `XOR identities`, ref: `Lecture 7 §3.8 — the exclusive-OR`, slide: 15, difficulty: 1,
  question: `<p>Which identities are true?</p>`,
  multi: true,
  choices: [`x ⊕ 1 = x′`, `x ⊕ x = 1`, `x ⊕ x′ = 1`, `(x ⊕ y)′ = x′ ⊕ y′`],
  correct: ["A", "C"],
  steps: [
   [`Definition`, `x ⊕ y = xy′ + x′y: 1 when the inputs differ.`, `<p>Test each identity with the definition.</p>`],
   [`A, B, C`, `Substitute.`, `<p>x ⊕ 1 = x·0 + x′·1 = x′ ✔. x ⊕ x = 0, not 1 ✗. x ⊕ x′: inputs always differ → 1 ✔.</p>`],
   [`D`, `Complementing both inputs does not change whether they differ.`, `<p>x′ ⊕ y′ = x ⊕ y, so (x ⊕ y)′ ≠ x′ ⊕ y′ ✗. (In fact (x ⊕ y)′ = x′ ⊕ y = x ⊕ y′.)</p>`]
  ],
  answer: `<b>A and C</b>`
 },
 {
  topic: `Parity generator and checker`, ref: `Lecture 7 §3.8 — Example 4, parity: generate, check`, slide: 17, difficulty: 2,
  question: `<p>A 3-bit message xyz is sent with an even-parity bit P = x ⊕ y ⊕ z. The receiver computes C = x ⊕ y ⊕ z ⊕ P. It receives x y z P = 1 0 1 1. What is C, and what does it mean?</p>`,
  choices: [`C = 1: error detected`, `C = 0: no error`, `C = 1: no error`, `C = 0: error detected`],
  correct: ["A"],
  steps: [
   [`What was sent?`, `For data 101, P = 1 ⊕ 0 ⊕ 1.`, `<p>P should be 0; the word sent was 1010.</p>`],
   [`Checker`, `XOR all four received bits.`, `<p>C = 1 ⊕ 0 ⊕ 1 ⊕ 1 = 1</p>`],
   [`Interpret`, `The four bits should have an even number of 1s; C = 1 says it is odd.`, `<p>C = 1 → an (odd number of) bit error occurred.</p>`]
  ],
  answer: `<b>C = 1</b>: error detected`
 },
 {
  topic: `Gate-level Verilog with delays`, ref: `Lecture 7 §3.9 — gate-level Verilog with delays`, slide: 20, difficulty: 2,
  question: `<p>All inputs change at t = 0. How long until output D is valid (in ns)?</p>
<pre class="pp-code">and #(30) G1 (w1, A, B);
not #(10) G2 (E, C);
or  #(20) G3 (D, w1, E);</pre>`,
  input: { kind: "num", accept: [50], unit: "ns", label: "Settling time (ns)" },
  steps: [
   [`Paths to D`, `Each gate's delay is in #( ).`, `<p>A, B → G1 (30) → G3 (20); C → G2 (10) → G3 (20)</p>`],
   [`Add delays`, `Sum along each path.`, `<p>30 + 20 = 50 ns; 10 + 20 = 30 ns</p>`],
   [`Longest path`, `D is valid only after the slowest path.`, `<p>50 ns</p>`]
  ],
  answer: `<b>50 ns</b>`
 }
]);

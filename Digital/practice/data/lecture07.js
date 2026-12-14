/* Lecture 7 practice problems: NAND, NOR and XOR Implementations (Mano & Ciletti §3.6–3.9). */
ENES246.addQuestions(7, [
 {
  topic: `AND-OR to NAND-NAND`, ref: `Lecture 7 §3.6 — Example 1, two-level NAND`, slide: 7, difficulty: 1,
  question: `<p>F = AB + CD. Which NAND-only circuit implements F?</p>`,
  choices: [`NAND( A, B, C, D )`, `NAND( NOR(A,B), NOR(C,D) )`, `NOR( NAND(A,B), NAND(C,D) )`, `NAND( NAND(A,B), NAND(C,D) )`],
  correct: ["D"],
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
  choices: [`NOR( NAND(A,B), NAND(C,D) )`, `NOR( NOR(A,B), NOR(C,D) )`, `NAND( NOR(A,B), NOR(C,D) )`, `NOR( A, B, C, D )`],
  correct: ["B"],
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
  choices: [`x ⊕ x = 1`, `x ⊕ 1 = x′`, `x ⊕ x′ = 1`, `(x ⊕ y)′ = x′ ⊕ y′`],
  correct: ["B", "C"],
  steps: [
   [`Definition`, `x ⊕ y = xy′ + x′y: 1 when the inputs differ.`, `<p>Test each identity with the definition.</p>`],
   [`A, B, C`, `Substitute.`, `<p>x ⊕ 1 = x·0 + x′·1 = x′ ✔. x ⊕ x = 0, not 1 ✗. x ⊕ x′: inputs always differ → 1 ✔.</p>`],
   [`D`, `Complementing both inputs does not change whether they differ.`, `<p>x′ ⊕ y′ = x ⊕ y, so (x ⊕ y)′ ≠ x′ ⊕ y′ ✗. (In fact (x ⊕ y)′ = x′ ⊕ y = x ⊕ y′.)</p>`]
  ],
  answer: `<b>B and C</b>`
 },
 {
  topic: `Parity generator and checker`, ref: `Lecture 7 §3.8 — Example 4, parity: generate, check`, slide: 17, difficulty: 2,
  question: `<p>A 3-bit message xyz is sent with an even-parity bit P = x ⊕ y ⊕ z. The receiver computes C = x ⊕ y ⊕ z ⊕ P. It receives x y z P = 1 0 1 1. What is C, and what does it mean?</p>`,
  choices: [`C = 1: no error`, `C = 0: no error`, `C = 1: error detected`, `C = 0: error detected`],
  correct: ["C"],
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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Read a NAND-NAND circuit`, ref: `Lecture 7 §3.6 — Your turn 1(b), count the bubbles`, slide: 9, difficulty: 2,
  question: `<p>Write F for this NAND circuit as a sum of products.</p>${ENES246.gates({"alt": "Two NAND gates and an inverter feeding a three-input NAND", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "NAND", "in": ["x'", "y'"], "col": 1}, {"id": "b", "t": "NAND", "in": ["x", "y"], "col": 1}, {"id": "c", "t": "NOT", "in": ["z"], "col": 1}, {"id": "f", "t": "NAND", "in": ["a", "b", "c"], "col": 2}], "outs": [{"from": "f", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [0, 1, 3, 5, 6, 7], label: "F =", lits: 5},
  steps: [
   [`Write each gate output`, `A NAND gives (ab)′ = a′ + b′; a NOR gives (a + b)′ = a′b′.`,
    `<p>The inverter gives (z)′; F = [(x′y′)′ (xy)′ (z)′]′ = x′y′ + xy + z</p>`],
   [`Simplify`, `Apply DeMorgan at the last gate, then simplify.`,
    `<p>Minterms: Σm(0, 1, 3, 5, 6, 7)</p>`],
   [`Result`, ``,
    `<p><b>F = xy + x′y′ + z</b></p>`]
  ],
  answer: `<b>F = xy + x′y′ + z</b>`
 },
 {
  topic: `Read a multilevel NAND circuit`, ref: `Lecture 7 §3.6 — Example 2, multilevel NAND`, slide: 8, difficulty: 3,
  question: `<p>Find F for this multilevel NAND circuit as a minimal sum of products.</p>${ENES246.gates({"alt": "Multilevel NAND circuit", "inputs": ["A", "B", "C", "D"], "gates": [{"id": "a", "t": "NAND", "in": ["A", "B"], "col": 1}, {"id": "n", "t": "NOT", "in": ["C"], "col": 1}, {"id": "b", "t": "NAND", "in": ["a", "n"], "col": 2}, {"id": "c", "t": "NAND", "in": ["b", "D"], "col": 3}], "outs": [{"from": "c", "name": "F"}]})}`,
  input: {kind: "expr", vars: "ABCD", m: [0, 1, 2, 4, 5, 6, 8, 9, 10, 12, 14], label: "F =", lits: 5},
  steps: [
   [`Write F level by level`, `Every odd level from the output acts as OR with inverted inputs.`,
    `<p>F = [(((AB)′C′)′ D)]′ = (AB)′C′ + D′ = A′C′ + B′C′ + D′</p>`],
   [`Check with minterms`, ``,
    `<p>F = Σm(0, 1, 2, 4, 5, 6, 8, 9, 10, 12, 14)</p>`],
   [`Result`, ``,
    `<p><b>F = A′C′ + B′C′ + D′</b></p>`]
  ],
  answer: `<b>F = A′C′ + B′C′ + D′</b>`
 },
 {
  topic: `NOR-NOR from the map`, ref: `Lecture 7 §3.6 — Example 3, NOR-NOR from the map`, slide: 13, difficulty: 2,
  question: `<p>F(x, y, z) = Σm(0, 1, 3, 5). How is the NOR-NOR circuit for F built?</p>${ENES246.kmap("xyz", [0, 1, 3, 5], [])}`,
  choices: [`First level: NOR of each product in F = x′y′ + x′z + y′z`, `First level: NOR of each sum in F′ = xy + xz + yz`, `First level: NOR of each sum in F = (x′ + y′)(x′ + z)(y′ + z)`, `First level: NAND of each sum in F = (x′ + y′)(x′ + z)(y′ + z)`],
  correct: ["C"],
  steps: [
   [`Group the 0s`, `F′ from the 0 cells.`,
    `<p>F′ = xy + xz′ + yz′</p>`],
   [`DeMorgan`, `F is a product of sums.`,
    `<p>F = (x′ + y′)(x′ + z)(y′ + z)</p>`],
   [`NOR-NOR`, `Each OR becomes a NOR; the AND becomes a NOR with inverted inputs.`,
    `<p><b>First level: NOR of each sum in F = (x′ + y′)(x′ + z)(y′ + z)</b></p>`]
  ],
  answer: `<b>First level: NOR of each sum in F = (x′ + y′)(x′ + z)(y′ + z)</b>`
 },
 {
  topic: `Read a NOR-NOR circuit`, ref: `Lecture 7 §3.6 — NOR is universal too: NOR-NOR`, slide: 12, difficulty: 2,
  question: `<p>Write F for this NOR-NOR circuit, then give a minimal sum of products.</p>${ENES246.gates({"alt": "Two NOR gates feeding a NOR gate", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "NOR", "in": ["x", "y'"], "col": 1}, {"id": "b", "t": "NOR", "in": ["y", "z"], "col": 1}, {"id": "f", "t": "NOR", "in": ["a", "b"], "col": 2}], "outs": [{"from": "f", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [1, 5, 6, 7], label: "F =", lits: 4},
  steps: [
   [`Write each gate output`, `A NAND gives (ab)′ = a′ + b′; a NOR gives (a + b)′ = a′b′.`,
    `<p>F = [(x + y′)′ + (y + z)′]′ = (x + y′)(y + z)</p>`],
   [`Simplify`, `Apply DeMorgan at the last gate, then simplify.`,
    `<p>Minterms: Σm(1, 5, 6, 7)</p>`],
   [`Result`, ``,
    `<p><b>F = xy + y′z</b></p>`]
  ],
  answer: `<b>F = (x + y′)(y + z) = xy + y′z</b>`
 },
 {
  topic: `AND-OR-INVERT`, ref: `Lecture 7 §3.7 — other two-level forms`, slide: 14, difficulty: 2,
  question: `<p>This AND-OR-INVERT circuit gives F = (xy + y′z)′. Write F as a minimal sum of products.</p>${ENES246.gates({"alt": "Two AND gates feeding a NOR gate (AND-OR-INVERT)", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "AND", "in": ["x", "y"], "col": 1}, {"id": "b", "t": "AND", "in": ["y'", "z"], "col": 1}, {"id": "f", "t": "NOR", "in": ["a", "b"], "col": 2}], "outs": [{"from": "f", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [0, 2, 3, 4], label: "F =", lits: 4},
  steps: [
   [`What the circuit gives`, `AOI = complement of an SOP: it implements F′ = sum of the AND terms.`,
    `<p>F′ = xy + y′z</p>`],
   [`Complement`, `F = 1 exactly where F′ = 0.`,
    `<p>F = Σm(0, 2, 3, 4)</p>`],
   [`Simplify`, ``,
    `<p><b>F = x′y + y′z′</b></p>`]
  ],
  answer: `<b>F = x′y + y′z′</b>`
 },
 {
  topic: `Parity checker`, ref: `Lecture 7 §3.8 — Your turn 2(c), odd parity check`, slide: 18, difficulty: 2,
  question: `<p>A message wxyz with odd parity bit P arrives as wxyz P = <span class="mono">1101 0</span>. What does the checker output, and is an error detected? (C = 1 flags an error.)</p>${ENES246.gates({"alt": "Odd-parity checker: XOR tree over w, x, y, z, then XNOR with P gives the error flag C", "inputs": [], "gates": [{"id": "a", "t": "XOR", "in": ["w", "x"], "col": 1}, {"id": "b", "t": "XOR", "in": ["y", "z"], "col": 1}, {"id": "c", "t": "XOR", "in": ["a", "b"], "col": 2}, {"id": "d", "t": "XNOR", "in": ["c", "P"], "col": 3}], "outs": [{"from": "d", "name": "C"}], "rails": false})}`,
  choices: [`C = 0: no error detected`, `C = 1: no error detected`, `C = 1: error detected`, `C = 0: error detected`],
  correct: ["A"],
  steps: [
   [`Count the 1s`, `Include the parity bit.`,
    `<p>11010 has 3 ones</p>`],
   [`Compare with the rule`, `With odd parity the count must be odd.`,
    `<p>3 is odd → correct</p>`],
   [`Checker output`, `The XOR tree gives 1 when an odd number of its inputs are 1.`,
    `<p><b>C = 0: no error detected</b></p>`]
  ],
  answer: `<b>C = 0: no error detected</b>`
 },
 {
  topic: `Settling time from a Verilog netlist`, ref: `Lecture 7 §3.9 — gate-level Verilog with delays`, slide: 20, difficulty: 2,
  question: `<p>The netlist below is drawn beside it. After an input change, what is the longest time (in time units) before F settles?</p><pre class="pp-code">module ex (input x, y, z, output F);
  wire xn, t1, t2;
  not  #5 (xn, x);
  nand #10 g1 (t1, xn, y);
  nand #10 g2 (t2, x, z);
  nand #8 g3 (F, t1, t2);
endmodule</pre>${ENES246.gates({"alt": "Circuit of the netlist with delays", "inputs": ["x", "y", "z"], "gates": [{"id": "n", "t": "NOT", "in": ["x"], "col": 1, "delay": "5"}, {"id": "g1", "t": "NAND", "in": ["n", "y"], "col": 2, "delay": "10"}, {"id": "g2", "t": "NAND", "in": ["x", "z"], "col": 2, "delay": "10"}, {"id": "g3", "t": "NAND", "in": ["g1", "g2"], "col": 3, "delay": "8"}], "outs": [{"from": "g3", "name": "F"}]})}`,
  input: {kind: "num", accept: [23], label: "Settling time (time units)"},
  steps: [
   [`Paths`, `Add the #delays along every path to F.`,
    `<p>x → not → g1 → g3: 5 + 10 + 8 = 23<br>y → g1 → g3: 18; x, z → g2 → g3: 18</p>`],
   [`Longest`, `Until then F may show the old value or a glitch.`,
    `<p><b>23</b> time units</p>`]
  ],
  answer: `<b>23</b> time units`
 }
]);

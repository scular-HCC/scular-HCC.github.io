/* Lecture 7, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(7, [
 {
  variantOf: "L07-8",
  question: `<p>Write F for this NAND circuit as a sum of products.</p>${ENES246.gates({"alt": "Two NAND gates and an inverter feeding a three-input NAND", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "NAND", "in": ["x", "y'"], "col": 1}, {"id": "b", "t": "NAND", "in": ["x'", "y"], "col": 1}, {"id": "c", "t": "NOT", "in": ["z'"], "col": 1}, {"id": "f", "t": "NAND", "in": ["a", "b", "c"], "col": 2}], "outs": [{"from": "f", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [0, 2, 3, 4, 5, 6], label: "F =", lits: 5},
  steps: [
   [`Write each gate output`, `A NAND gives (ab)′ = a′ + b′; a NOR gives (a + b)′ = a′b′.`,
    `<p>The inverter gives (z′)′; F = [(xy′)′ (x′y)′ (z′)′]′ = xy′ + x′y + z′</p>`],
   [`Simplify`, `Apply DeMorgan at the last gate, then simplify.`,
    `<p>Minterms: Σm(0, 2, 3, 4, 5, 6)</p>`],
   [`Result`, ``,
    `<p><b>F = xy′ + x′y + z′</b></p>`]
  ],
  answer: `<b>F = xy′ + x′y + z′</b>`
 },
 {
  variantOf: "L07-9",
  question: `<p>Find F for this multilevel NAND circuit as a minimal sum of products.</p>${ENES246.gates({"alt": "Multilevel NAND circuit", "inputs": ["A", "B", "C", "D"], "gates": [{"id": "a", "t": "NAND", "in": ["A", "B'"], "col": 1}, {"id": "b", "t": "NAND", "in": ["a", "C"], "col": 2}, {"id": "c", "t": "NAND", "in": ["b", "D"], "col": 3}], "outs": [{"from": "c", "name": "F"}]})}`,
  input: {kind: "expr", vars: "ABCD", m: [0, 2, 3, 4, 6, 7, 8, 10, 12, 14, 15], label: "F =", lits: 5},
  steps: [
   [`Write F level by level`, `Every odd level from the output acts as OR with inverted inputs.`,
    `<p>F = [((AB′)′C)′ D]′ = (AB′)′C + D′ = A′C + BC + D′</p>`],
   [`Check with minterms`, ``,
    `<p>F = Σm(0, 2, 3, 4, 6, 7, 8, 10, 12, 14, 15)</p>`],
   [`Result`, ``,
    `<p><b>F = A′C + BC + D′</b></p>`]
  ],
  answer: `<b>F = A′C + BC + D′</b>`
 },
 {
  variantOf: "L07-10",
  question: `<p>F(x, y, z) = Σm(2, 3, 4, 6, 7). How is the NOR-NOR circuit for F built?</p>${ENES246.kmap("xyz", [2, 3, 4, 6, 7], [])}`,
  choices: [`First level: NOR of each product in F = xz′ + y`, `First level: NOR of each sum in F′ = xy + yz`, `First level: NOR of each sum in F = (x + y)(y + z′)`, `First level: NAND of each sum in F = (x + y)(y + z′)`],
  correct: ["C"],
  steps: [
   [`Group the 0s`, `F′ from the 0 cells.`,
    `<p>F′ = x′y′ + y′z</p>`],
   [`DeMorgan`, `F is a product of sums.`,
    `<p>F = (x + y)(y + z′)</p>`],
   [`NOR-NOR`, `Each OR becomes a NOR; the AND becomes a NOR with inverted inputs.`,
    `<p><b>First level: NOR of each sum in F = (x + y)(y + z′)</b></p>`]
  ],
  answer: `<b>First level: NOR of each sum in F = (x + y)(y + z′)</b>`
 },
 {
  variantOf: "L07-11",
  question: `<p>Write F for this NOR-NOR circuit, then give a minimal sum of products.</p>${ENES246.gates({"alt": "Two NOR gates feeding a NOR gate", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "NOR", "in": ["x'", "z"], "col": 1}, {"id": "b", "t": "NOR", "in": ["x", "y'"], "col": 1}, {"id": "f", "t": "NOR", "in": ["a", "b"], "col": 2}], "outs": [{"from": "f", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [0, 1, 5, 7], label: "F =", lits: 4},
  steps: [
   [`Write each gate output`, `A NAND gives (ab)′ = a′ + b′; a NOR gives (a + b)′ = a′b′.`,
    `<p>F = [(x′ + z)′ + (x + y′)′]′ = (x′ + z)(x + y′)</p>`],
   [`Simplify`, `Apply DeMorgan at the last gate, then simplify.`,
    `<p>Minterms: Σm(0, 1, 5, 7)</p>`],
   [`Result`, ``,
    `<p><b>F = xz + x′y′</b></p>`]
  ],
  answer: `<b>F = (x′ + z)(x + y′) = xz + x′y′</b>`
 },
 {
  variantOf: "L07-12",
  question: `<p>This AND-OR-INVERT circuit gives F = (x′z′ + xy)′. Write F as a minimal sum of products.</p>${ENES246.gates({"alt": "Two AND gates feeding a NOR gate (AND-OR-INVERT)", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "AND", "in": ["x'", "z'"], "col": 1}, {"id": "b", "t": "AND", "in": ["x", "y"], "col": 1}, {"id": "f", "t": "NOR", "in": ["a", "b"], "col": 2}], "outs": [{"from": "f", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [1, 3, 4, 5], label: "F =", lits: 4},
  steps: [
   [`What the circuit gives`, `AOI = complement of an SOP: it implements F′ = sum of the AND terms.`,
    `<p>F′ = x′z′ + xy</p>`],
   [`Complement`, `F = 1 exactly where F′ = 0.`,
    `<p>F = Σm(1, 3, 4, 5)</p>`],
   [`Simplify`, ``,
    `<p><b>F = xy′ + x′z</b></p>`]
  ],
  answer: `<b>F = xy′ + x′z</b>`
 },
 {
  variantOf: "L07-13",
  question: `<p>A message wxyz with even parity bit P arrives as wxyz P = <span class="mono">0110 1</span>. What does the checker output, and is an error detected? (C = 1 flags an error.)</p>${ENES246.gates({"alt": "Even-parity checker: XOR tree over w, x, y, z, then XOR with P gives the error flag C", "inputs": [], "gates": [{"id": "a", "t": "XOR", "in": ["w", "x"], "col": 1}, {"id": "b", "t": "XOR", "in": ["y", "z"], "col": 1}, {"id": "c", "t": "XOR", "in": ["a", "b"], "col": 2}, {"id": "d", "t": "XOR", "in": ["c", "P"], "col": 3}], "outs": [{"from": "d", "name": "C"}], "rails": false})}`,
  choices: [`C = 0: error detected`, `C = 0: no error detected`, `C = 1: no error detected`, `C = 1: error detected`],
  correct: ["D"],
  steps: [
   [`Count the 1s`, `Include the parity bit.`,
    `<p>01101 has 3 ones</p>`],
   [`Compare with the rule`, `With even parity the count must be even.`,
    `<p>3 is odd → error</p>`],
   [`Checker output`, `The XOR tree gives 1 when an odd number of its inputs are 1.`,
    `<p><b>C = 1: error detected</b></p>`]
  ],
  answer: `<b>C = 1: error detected</b>`
 },
 {
  variantOf: "L07-14",
  question: `<p>The netlist below is drawn beside it. After an input change, what is the longest time (in time units) before F settles?</p><pre class="pp-code">module ex (input x, y, z, output F);
  wire xn, t1, t2;
  not  #3 (xn, x);
  nand #7 g1 (t1, xn, y);
  nand #7 g2 (t2, x, z);
  nand #12 g3 (F, t1, t2);
endmodule</pre>${ENES246.gates({"alt": "Circuit of the netlist with delays", "inputs": ["x", "y", "z"], "gates": [{"id": "n", "t": "NOT", "in": ["x"], "col": 1, "delay": "3"}, {"id": "g1", "t": "NAND", "in": ["n", "y"], "col": 2, "delay": "7"}, {"id": "g2", "t": "NAND", "in": ["x", "z"], "col": 2, "delay": "7"}, {"id": "g3", "t": "NAND", "in": ["g1", "g2"], "col": 3, "delay": "12"}], "outs": [{"from": "g3", "name": "F"}]})}`,
  input: {kind: "num", accept: [22], label: "Settling time (time units)"},
  steps: [
   [`Paths`, `Add the #delays along every path to F.`,
    `<p>x → not → g1 → g3: 3 + 7 + 12 = 22<br>y → g1 → g3: 19; x, z → g2 → g3: 19</p>`],
   [`Longest`, `Until then F may show the old value or a glitch.`,
    `<p><b>22</b> time units</p>`]
  ],
  answer: `<b>22</b> time units`
 }
]);

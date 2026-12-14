/* Lecture 9, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(9, [
 {
  variantOf: "L09-8",
  question: `<p>Convert <span class="mono">(3D.8)<sub>16</sub></span> to decimal. Weights are above each digit; the decimal value of each digit is below.</p>${ENES246.bits({"alt": "Hex digits 3, D, 8 with weights 16, 1, 1/16", "rows": [{"bits": "3D8", "point": 2, "top": ["16", "1", "1/16"], "bottom": ["3", "13", "8"]}], "cw": 40})}`,
  input: {kind: "num", accept: [61.5], label: "Decimal value", tol: 1e-06},
  steps: [
   [`Digit values`, `A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.`,
    `<p>3 = 3, D = 13, 8 = 8</p>`],
   [`Multiply by the weights`, `Right of the point the weights are 1/16, 1/256, …`,
    `<p>3·16 + 13·1 + 8·1/16</p>`],
   [`Add`, `Convert the fraction to a decimal.`,
    `<p>= <b>61.5</b></p>`]
  ],
  answer: `<b>(3D.8)<sub>16</sub> = (61.5)<sub>10</sub></b>`
 },
 {
  variantOf: "L09-9",
  question: `<p>Write −20 and −64 in 8-bit signed 2's complement and add them as the hardware does. What 8-bit result is produced, and does overflow occur?</p>${ENES246.bits({"alt": "8-bit registers holding −20 and −64 in 2's complement (to find) and their sum", "rows": [{"label": "−20", "bits": "????????", "top": ["7", "6", "5", "4", "3", "2", "1", "0"]}, {"label": "−64", "bits": "????????"}, {"label": "sum", "bits": "????????"}], "lw": 50})}`,
  choices: [`10101100, overflow`, `00101100, no overflow`, `10101100, no overflow`, `01010011, no overflow`],
  correct: ["C"],
  steps: [
   [`Encode`, `Write the magnitude in binary, invert every bit, add 1.`,
    `<p>−20 = 11101100; −64 = 11000000</p>`],
   [`Add and keep 8 bits`, `Discard the carry out of bit 7.`,
    `<p>11101100 + 11000000 = 1 10101100 → <b>10101100</b> = −84</p>`],
   [`Overflow?`, `Two negatives must give a negative; equivalently V = carry into the sign bit ⊕ carry out of it.`,
    `<p>True sum −84 is inside −128 … +127, so <b>no overflow</b>.</p>`]
  ],
  answer: `<b>10101100, no overflow</b>`
 },
 {
  variantOf: "L09-10",
  question: `<p>ASCII 'Z' = <span class="mono">101 1010</span>. Give the 8-bit word with <b>odd</b> parity, parity bit on the left.</p>${ENES246.bits({"alt": "An 8-bit word: parity bit P (to find) on the left, then the 7-bit ASCII code of Z, 1011010", "rows": [{"bits": "?1011010", "top": ["P", "b6", "b5", "b4", "b3", "b2", "b1", "b0"], "hl": [0]}]})}`,
  input: {kind: "text", accept: ["11011010", "1101 1010"], label: "8-bit word", placeholder: "xxxx xxxx"},
  steps: [
   [`Count the 1s`, `Count only the 7 data bits.`,
    `<p>1011010 has 4 ones.</p>`],
   [`Choose P`, `With odd parity the total number of 1s, P included, must be odd.`,
    `<p>P = 1 → total 5 ones</p>`],
   [`Write the word`, `P goes in the leftmost position.`,
    `<p><b>1101 1010</b></p>`]
  ],
  answer: `<b>1101 1010</b>`
 },
 {
  variantOf: "L09-11",
  question: `<p>Find the complement F′ of the function shown, F = (x′ + z′)(y + z).</p>${ENES246.gates({"alt": "Circuit for F = (x′ + z′)(y + z)", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "OR", "in": ["x'", "z'"], "col": 1}, {"id": "b", "t": "OR", "in": ["y", "z"], "col": 1}, {"id": "p", "t": "AND", "in": ["a", "b"], "col": 2}], "outs": [{"from": "p", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [0, 4, 5, 7], label: "F′ ="},
  steps: [
   [`Take the dual`, `F′ is the dual of F with every literal complemented.`,
    `<p>F = (x′ + z′)(y + z)</p>`],
   [`Complement each literal`, `AND ↔ OR, x ↔ x′.`,
    `<p>F′ = <b>xz + y′z′</b></p>`],
   [`Check`, `F′ must be 1 exactly where F is 0.`,
    `<p>F = Σm(1, 2, 3, 6), F′ = Σm(0, 4, 5, 7) ✔</p>`]
  ],
  answer: `<b>F′ = xz + y′z′</b>`
 },
 {
  variantOf: "L09-12",
  question: `<p>Simplify F(A, B, C, D) = Σm(1, 5, 9, 11) with don't cares d(A, B, C, D) = Σ(3, 7, 13). Use an X as 1 only if it makes a group larger.</p>${ENES246.kmap("ABCD", [1, 5, 9, 11], [3, 7, 13])}`,
  input: {kind: "expr", vars: "ABCD", m: [1, 5, 9, 11], label: "F =", dc: [3, 7, 13], lits: 4},
  steps: [
   [`Plot the map`, `Put a 1 in each minterm cell and an X in each don't-care cell.`,
    `<p>Σm(1, 5, 9, 11) + dΣ(3, 7, 13)</p>`],
   [`Find the largest groups`, `Groups of 1, 2, 4, 8 adjacent cells; the map wraps around its edges.`,
    `<p>Prime implicants: C′D, B′D, A′D</p>`],
   [`Pick a minimum cover`, `Take the essential primes first, then the fewest others to cover the rest.`,
    `<p>Essential: B′D</p><p><b>F = B′D + C′D</b> (4 literals)</p>`]
  ],
  answer: `<b>F = B′D + C′D</b>`
 },
 {
  variantOf: "L09-13",
  question: `<p>F(A, B, C, D) = Σm(1, 3, 5, 7, 9, 11, 14). Find a minimal <b>product of sums</b> by grouping the 0s.</p>${ENES246.kmap("ABCD", [1, 3, 5, 7, 9, 11, 14], [])}`,
  input: {kind: "expr", vars: "ABCD", m: [1, 3, 5, 7, 9, 11, 14], label: "F =", lits: 9},
  steps: [
   [`Group the 0s`, `The 0s are F′.`,
    `<p>F′ = Σm(0, 2, 4, 6, 8, 10, 12, 13, 15)</p>`],
   [`Minimal SOP of F′`, `Group the 0 cells like 1s.`,
    `<p>F′ = ABD + A′D′ + B′D′ + C′D′</p>`],
   [`Complement with DeMorgan`, `Each product of F′ becomes a sum in F.`,
    `<p><b>F = (A + D)(A′ + B′ + D′)(B + D)(C + D)</b></p>`]
  ],
  answer: `<b>F = (A + D)(A′ + B′ + D′)(B + D)(C + D)</b>`
 },
 {
  variantOf: "L09-14",
  question: `<p>Write F for this NAND circuit as a sum of products.</p>${ENES246.gates({"alt": "Two NAND gates and an inverter feeding a three-input NAND", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "NAND", "in": ["x", "y"], "col": 1}, {"id": "b", "t": "NAND", "in": ["y'", "z'"], "col": 1}, {"id": "c", "t": "NOT", "in": ["x'"], "col": 1}, {"id": "f", "t": "NAND", "in": ["a", "b", "c"], "col": 2}], "outs": [{"from": "f", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [0, 1, 2, 3, 4, 6, 7], label: "F =", lits: 3},
  steps: [
   [`Write each gate output`, `A NAND gives (ab)′ = a′ + b′; a NOR gives (a + b)′ = a′b′.`,
    `<p>The inverter gives (x′)′; F = [(xy)′ (y′z′)′ (x′)′]′ = xy + y′z′ + x′</p>`],
   [`Simplify`, `Apply DeMorgan at the last gate, then simplify.`,
    `<p>Minterms: Σm(0, 1, 2, 3, 4, 6, 7)</p>`],
   [`Result`, ``,
    `<p><b>F = x′ + y + z′</b></p>`]
  ],
  answer: `<b>F = x′ + y + z′</b>`
 }
]);

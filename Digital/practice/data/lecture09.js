/* Lecture 9 practice problems: Review for Exam 1 (mixed, Chapters 1–3). */
ENES246.addQuestions(9, [
 {
  topic: `Negative number in 2's complement`, ref: `Lecture 9 Review 2 — signed arithmetic (§1.6)`, slide: 7, difficulty: 1,
  question: `<p>Write −45 as an 8-bit signed 2's-complement number.</p>`,
  input: { kind: "text", accept: ["11010011"], label: "8-bit pattern", placeholder: "xxxx xxxx" },
  steps: [
   [`Magnitude in binary`, `45 = 32 + 8 + 4 + 1.`, `<p>+45 = 0010 1101</p>`],
   [`2's complement`, `Invert, then add 1.`, `<p>1101 0010 + 1 = 1101 0011</p>`],
   [`Check`, `The MSB has weight −128 in 2's complement.`, `<p>−128 + 64 + 16 + 2 + 1 = −45 ✔</p>`]
  ],
  answer: `<b>1101 0011</b>`
 },
 {
  topic: `Reading a signed pattern`, ref: `Lecture 9 Review 2 — signed arithmetic (§1.6)`, slide: 7, difficulty: 1,
  question: `<p>What decimal value does the 8-bit 2's-complement pattern <span class="mono">1110 1011</span> represent?</p>`,
  input: { kind: "num", accept: [-21], label: "Decimal value" },
  steps: [
   [`Sign`, `MSB = 1 means negative.`, `<p>Negative number.</p>`],
   [`Magnitude`, `Take the 2's complement to find the magnitude.`, `<p>0001 0100 + 1 = 0001 0101 = 21</p>`],
   [`Check with weights`, `MSB weight is −128.`, `<p>−128 + 64 + 32 + 8 + 2 + 1 = −21 ✔</p>`]
  ],
  answer: `<b>−21</b>`
 },
 {
  topic: `Binary fraction to decimal`, ref: `Lecture 9 Review 1 — base conversion (§1.3)`, slide: 6, difficulty: 1,
  question: `<p>Convert <span class="mono">(101.101)<sub>2</sub></span> to decimal.</p>`,
  input: { kind: "num", accept: [5.625], tol: 1e-6, label: "Decimal value" },
  steps: [
   [`Integer part`, `Weights 4, 2, 1.`, `<p>4 + 0 + 1 = 5</p>`],
   [`Fraction part`, `Weights 1/2, 1/4, 1/8.`, `<p>0.5 + 0 + 0.125 = 0.625</p>`],
   [`Join`, ``, `<p>5.625</p>`]
  ],
  answer: `<b>5.625</b>`
 },
 {
  topic: `K-map: corners and centre`, ref: `Lecture 9 Review 6 — K-map (§3.3–3.5)`, slide: 12, difficulty: 2,
  question: `<p>Simplify <span class="mono">F(A,B,C,D) = Σm(0, 2, 5, 7, 8, 10, 13, 15)</span>.</p>` + ENES246.kmap("ABCD", [0, 2, 5, 7, 8, 10, 13, 15]),
  input: { kind: "expr", vars: "ABCD", m: [0, 2, 5, 7, 8, 10, 13, 15], lits: 4, label: "Minimal SOP for F" },
  steps: [
   [`The four corners`, `All four corners of a 4-variable map are adjacent.`, `<p>m<sub>0</sub>, m<sub>2</sub>, m<sub>8</sub>, m<sub>10</sub>: B = 0, D = 0 → B′D′</p>`],
   [`The centre square`, `Rows AB = 01, 11 and columns CD = 01, 11.`, `<p>m<sub>5</sub>, m<sub>7</sub>, m<sub>13</sub>, m<sub>15</sub>: B = 1, D = 1 → BD</p>`],
   [`Write F`, `What function is 1 when B = D?`, `<p>F = BD + B′D′ = (B ⊕ D)′ (XNOR)</p>`]
  ],
  answer: `<b>F = BD + B′D′</b>`
 },
 {
  topic: `Complement with DeMorgan`, ref: `Lecture 9 Review 4 — algebra and complements (§2.4)`, slide: 9, difficulty: 2,
  question: `<p>Find the complement of <span class="mono">F = (A + B′C)D′</span>.</p>`,
  input: { kind: "expr", vars: "ABCD", m: [0, 1, 3, 4, 5, 6, 7, 9, 11, 13, 15], label: "F′" },
  steps: [
   [`Outer DeMorgan`, `(PQ)′ = P′ + Q′.`, `<p>F′ = (A + B′C)′ + D</p>`],
   [`Inner DeMorgan`, `(P + Q)′ = P′Q′, then (B′C)′ = B + C′.`, `<p>(A + B′C)′ = A′(B + C′)</p>`],
   [`Combine`, ``, `<p>F′ = A′(B + C′) + D = A′B + A′C′ + D</p>`]
  ],
  answer: `<b>F′ = A′(B + C′) + D</b>`
 },
 {
  topic: `Canonical forms from a function`, ref: `Lecture 9 Review 5 — canonical forms (§2.6)`, slide: 10, difficulty: 2,
  question: `<p>F(x,y,z) = xz + x′y′. Which pair is correct?</p>`,
  choices: [`Σm(1, 3, 5, 7) = ΠM(0, 2, 4, 6)`, `Σm(0, 1, 5, 7) = ΠM(0, 1, 5, 7)`, `Σm(0, 1, 5, 7) = ΠM(2, 3, 4, 6)`, `Σm(0, 1, 4, 6) = ΠM(2, 3, 5, 7)`],
  correct: ["C"],
  steps: [
   [`Expand xz`, `y is missing.`, `<p>1x1 → 101, 111 = 5, 7</p>`],
   [`Expand x′y′`, `z is missing.`, `<p>00x → 000, 001 = 0, 1</p>`],
   [`Maxterms`, `The maxterms are the remaining row numbers.`, `<p>Σm(0, 1, 5, 7) = ΠM(2, 3, 4, 6)</p>`]
  ],
  answer: `<b>Σm(0, 1, 5, 7) = ΠM(2, 3, 4, 6)</b>`
 },
 {
  topic: `Overflow detection`, ref: `Lecture 9 Review 2 — signed arithmetic (§1.6)`, slide: 7, difficulty: 2,
  question: `<p>Add the 8-bit signed numbers <span class="mono">0110 0100</span> (+100) and <span class="mono">0011 0010</span> (+50). What is the 8-bit result and is there overflow?</p>`,
  choices: [`0110 0110, no overflow`, `1001 0110, no overflow`, `0001 0110, overflow`, `1001 0110, overflow`],
  correct: ["D"],
  steps: [
   [`Add`, `Add as unsigned binary.`, `<p>0110 0100 + 0011 0010 = 1001 0110</p>`],
   [`Look at the sign bit`, `Two positives should give a positive.`, `<p>The result's MSB is 1: it reads as −106.</p>`],
   [`Conclusion`, `+150 is outside −128 … +127.`, `<p>Overflow. (Carry into the MSB = 1, carry out = 0; they differ.)</p>`]
  ],
  answer: `<b>1001 0110, overflow</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Hex with a fraction to decimal`, ref: `Lecture 9 Review 1 — base conversion (§1.2–1.4)`, slide: 6, difficulty: 1,
  question: `<p>Convert <span class="mono">(B7.E)<sub>16</sub></span> to decimal. Weights are above each digit; the decimal value of each digit is below.</p>${ENES246.bits({"alt": "Hex digits B, 7, E with weights 16, 1, 1/16", "rows": [{"bits": "B7E", "point": 2, "top": ["16", "1", "1/16"], "bottom": ["11", "7", "14"]}], "cw": 40})}`,
  input: {kind: "num", accept: [183.875], label: "Decimal value", tol: 1e-06},
  steps: [
   [`Digit values`, `A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.`,
    `<p>B = 11, 7 = 7, E = 14</p>`],
   [`Multiply by the weights`, `Right of the point the weights are 1/16, 1/256, …`,
    `<p>11·16 + 7·1 + 14·1/16</p>`],
   [`Add`, `Convert the fraction to a decimal.`,
    `<p>= <b>183.875</b></p>`]
  ],
  answer: `<b>(B7.E)<sub>16</sub> = (183.875)<sub>10</sub></b>`
 },
 {
  topic: `Signed sum and overflow`, ref: `Lecture 9 Review 2 — signed arithmetic (§1.6)`, slide: 7, difficulty: 2,
  question: `<p>Write −100 and −45 in 8-bit signed 2's complement and add them as the hardware does. What 8-bit result is produced, and does overflow occur?</p>${ENES246.bits({"alt": "8-bit registers holding −100 and −45 in 2's complement (to find) and their sum", "rows": [{"label": "−100", "bits": "????????", "top": ["7", "6", "5", "4", "3", "2", "1", "0"]}, {"label": "−45", "bits": "????????"}, {"label": "sum", "bits": "????????"}], "lw": 50})}`,
  choices: [`01101111, no overflow`, `01101111, overflow`, `11101111, overflow`, `10010000, no overflow`],
  correct: ["B"],
  steps: [
   [`Encode`, `Write the magnitude in binary, invert every bit, add 1.`,
    `<p>−100 = 10011100; −45 = 11010011</p>`],
   [`Add and keep 8 bits`, `Discard the carry out of bit 7.`,
    `<p>10011100 + 11010011 = 1 01101111 → <b>01101111</b> = +111</p>`],
   [`Overflow?`, `Two negatives must give a negative; equivalently V = carry into the sign bit ⊕ carry out of it.`,
    `<p>True sum −145 is outside −128 … +127, so <b>overflow</b>.</p>`]
  ],
  answer: `<b>01101111, overflow</b>`
 },
 {
  topic: `Parity bit for an ASCII character`, ref: `Lecture 9 Review 3 — codes and parity (§1.7)`, slide: 8, difficulty: 1,
  question: `<p>ASCII 'G' = <span class="mono">100 0111</span>. Give the 8-bit word with <b>even</b> parity, parity bit on the left.</p>${ENES246.bits({"alt": "An 8-bit word: parity bit P (to find) on the left, then the 7-bit ASCII code of G, 1000111", "rows": [{"bits": "?1000111", "top": ["P", "b6", "b5", "b4", "b3", "b2", "b1", "b0"], "hl": [0]}]})}`,
  input: {kind: "text", accept: ["01000111", "0100 0111"], label: "8-bit word", placeholder: "xxxx xxxx"},
  steps: [
   [`Count the 1s`, `Count only the 7 data bits.`,
    `<p>1000111 has 4 ones.</p>`],
   [`Choose P`, `With even parity the total number of 1s, P included, must be even.`,
    `<p>P = 0 → total 4 ones</p>`],
   [`Write the word`, `P goes in the leftmost position.`,
    `<p><b>0100 0111</b></p>`]
  ],
  answer: `<b>0100 0111</b>`
 },
 {
  topic: `Complement of a function`, ref: `Lecture 9 Review 4 — algebra and complements (§2.4)`, slide: 9, difficulty: 2,
  question: `<p>Find the complement F′ of the function shown, F = y(xy′ + x′z).</p>${ENES246.gates({"alt": "Circuit for F = y(xy′ + x′z)", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "AND", "in": ["x", "y'"], "col": 1}, {"id": "b", "t": "AND", "in": ["x'", "z"], "col": 1}, {"id": "o", "t": "OR", "in": ["a", "b"], "col": 2}, {"id": "p", "t": "AND", "in": ["o", "y"], "col": 3}], "outs": [{"from": "p", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [0, 1, 2, 4, 5, 6, 7], label: "F′ ="},
  steps: [
   [`Take the dual`, `F′ is the dual of F with every literal complemented.`,
    `<p>F = y(xy′ + x′z)</p>`],
   [`Complement each literal`, `AND ↔ OR, x ↔ x′.`,
    `<p>F′ = <b>y′ + (x′ + y)(x + z′)</b></p>`],
   [`Check`, `F′ must be 1 exactly where F is 0.`,
    `<p>F = Σm(3), F′ = Σm(0, 1, 2, 4, 5, 6, 7) ✔</p>`]
  ],
  answer: `<b>F′ = y′ + (x′ + y)(x + z′)</b>`
 },
 {
  topic: `K-map with don't cares`, ref: `Lecture 9 Review 6 — K-map with don't cares (§3.5)`, slide: 12, difficulty: 2,
  question: `<p>Simplify F(A, B, C, D) = Σm(4, 5, 6, 7, 13) with don't cares d(A, B, C, D) = Σ(12, 14, 15). Use an X as 1 only if it makes a group larger.</p>${ENES246.kmap("ABCD", [4, 5, 6, 7, 13], [12, 14, 15])}`,
  input: {kind: "expr", vars: "ABCD", m: [4, 5, 6, 7, 13], label: "F =", dc: [12, 14, 15], lits: 1},
  steps: [
   [`Plot the map`, `Put a 1 in each minterm cell and an X in each don't-care cell.`,
    `<p>Σm(4, 5, 6, 7, 13) + dΣ(12, 14, 15)</p>`],
   [`Find the largest groups`, `Groups of 1, 2, 4, 8 adjacent cells; the map wraps around its edges.`,
    `<p>Prime implicants: B</p>`],
   [`Pick a minimum cover`, `Take the essential primes first, then the fewest others to cover the rest.`,
    `<p>Essential: B</p><p><b>F = B</b> (1 literals)</p>`]
  ],
  answer: `<b>F = B</b>`
 },
 {
  topic: `The same function in POS`, ref: `Lecture 9 Review 7 — the same function in POS (§3.4)`, slide: 13, difficulty: 2,
  question: `<p>F(A, B, C, D) = Σm(0, 2, 4, 5, 6, 7, 8, 10, 13, 15). Find a minimal <b>product of sums</b> by grouping the 0s.</p>${ENES246.kmap("ABCD", [0, 2, 4, 5, 6, 7, 8, 10, 13, 15], [])}`,
  input: {kind: "expr", vars: "ABCD", m: [0, 2, 4, 5, 6, 7, 8, 10, 13, 15], label: "F =", lits: 5},
  steps: [
   [`Group the 0s`, `The 0s are F′.`,
    `<p>F′ = Σm(1, 3, 9, 11, 12, 14)</p>`],
   [`Minimal SOP of F′`, `Group the 0 cells like 1s.`,
    `<p>F′ = ABD′ + B′D</p>`],
   [`Complement with DeMorgan`, `Each product of F′ becomes a sum in F.`,
    `<p><b>F = (A′ + B′ + D)(B + D′)</b></p>`]
  ],
  answer: `<b>F = (A′ + B′ + D)(B + D′)</b>`
 },
 {
  topic: `NAND implementation`, ref: `Lecture 9 Review 9 — NAND implementation (§3.6)`, slide: 15, difficulty: 2,
  question: `<p>Write F for this NAND circuit as a sum of products.</p>${ENES246.gates({"alt": "Two NAND gates and an inverter feeding a three-input NAND", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "NAND", "in": ["x'", "z"], "col": 1}, {"id": "b", "t": "NAND", "in": ["y", "z'"], "col": 1}, {"id": "c", "t": "NOT", "in": ["x"], "col": 1}, {"id": "f", "t": "NAND", "in": ["a", "b", "c"], "col": 2}], "outs": [{"from": "f", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [1, 2, 3, 4, 5, 6, 7], label: "F =", lits: 3},
  steps: [
   [`Write each gate output`, `A NAND gives (ab)′ = a′ + b′; a NOR gives (a + b)′ = a′b′.`,
    `<p>The inverter gives (x)′; F = [(x′z)′ (yz′)′ (x)′]′ = x′z + yz′ + x</p>`],
   [`Simplify`, `Apply DeMorgan at the last gate, then simplify.`,
    `<p>Minterms: Σm(1, 2, 3, 4, 5, 6, 7)</p>`],
   [`Result`, ``,
    `<p><b>F = x + y + z</b></p>`]
  ],
  answer: `<b>F = x + y + z</b>`
 }
]);

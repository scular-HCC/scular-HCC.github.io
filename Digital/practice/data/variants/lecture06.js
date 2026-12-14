/* Lecture 6, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(6, [
 {
  variantOf: "L06-8",
  question: `<p>Simplify F(x, y, z) = Σm(1, 2, 3, 6, 7) using the map.</p>${ENES246.kmap("xyz", [1, 2, 3, 6, 7], [])}`,
  input: {kind: "expr", vars: "xyz", m: [1, 2, 3, 6, 7], label: "F =", lits: 3},
  steps: [
   [`Plot the map`, `Put a 1 in each minterm cell.`,
    `<p>Σm(1, 2, 3, 6, 7)</p>`],
   [`Find the largest groups`, `Groups of 1, 2, 4, 8 adjacent cells; the map wraps around its edges.`,
    `<p>Prime implicants: y, x′z</p>`],
   [`Pick a minimum cover`, `Take the essential primes first, then the fewest others to cover the rest.`,
    `<p>Essential: y, x′z</p><p><b>F = x′z + y</b> (3 literals)</p>`]
  ],
  answer: `<b>F = x′z + y</b>`
 },
 {
  variantOf: "L06-9",
  question: `<p>Simplify F(A, B, C, D) = Σm(1, 3, 4, 6, 9, 11). Remember that the map wraps left to right and top to bottom.</p>${ENES246.kmap("ABCD", [1, 3, 4, 6, 9, 11], [])}`,
  input: {kind: "expr", vars: "ABCD", m: [1, 3, 4, 6, 9, 11], label: "F =", lits: 5},
  steps: [
   [`Plot the map`, `Put a 1 in each minterm cell.`,
    `<p>Σm(1, 3, 4, 6, 9, 11)</p>`],
   [`Find the largest groups`, `Groups of 1, 2, 4, 8 adjacent cells; the map wraps around its edges.`,
    `<p>Prime implicants: B′D, A′BD′</p>`],
   [`Pick a minimum cover`, `Take the essential primes first, then the fewest others to cover the rest.`,
    `<p>Essential: B′D, A′BD′</p><p><b>F = A′BD′ + B′D</b> (5 literals)</p>`]
  ],
  answer: `<b>F = A′BD′ + B′D</b>`
 },
 {
  variantOf: "L06-10",
  question: `<p>The circuit implements F = A′BD + ABC′D + BCD + A′B′CD. Plot F on a map and give a minimal sum of products.</p>${ENES246.gates({"alt": "AND-OR circuit for F = A′BD + ABC′D + BCD + A′B′CD", "inputs": ["A", "B", "C", "D"], "gates": [{"id": "a0", "t": "AND", "in": ["A'", "B", "D"], "col": 1}, {"id": "a1", "t": "AND", "in": ["A", "B", "C'", "D"], "col": 1}, {"id": "a2", "t": "AND", "in": ["B", "C", "D"], "col": 1}, {"id": "a3", "t": "AND", "in": ["A'", "B'", "C", "D"], "col": 1}, {"id": "o", "t": "OR", "in": ["a0", "a1", "a2", "a3"], "col": 2}], "outs": [{"from": "o", "name": "F"}], "rails": true})}`,
  input: {kind: "expr", vars: "ABCD", m: [3, 5, 7, 13, 15], label: "F =", lits: 5},
  steps: [
   [`Plot each term`, `A term with k literals covers 2<sup>4−k</sup> cells.`,
    `<p>F = Σm(3, 5, 7, 13, 15)</p>${ENES246.kmap("ABCD", [3, 5, 7, 13, 15], [])}`],
   [`Find the largest groups`, `Groups of 1, 2, 4, 8 adjacent cells; the map wraps around its edges.`,
    `<p>Prime implicants: BD, A′CD</p>`],
   [`Pick a minimum cover`, `Take the essential primes first, then the fewest others to cover the rest.`,
    `<p>Essential: A′CD, BD</p><p><b>F = A′CD + BD</b> (5 literals)</p>`]
  ],
  answer: `<b>F = A′CD + BD</b>`
 },
 {
  variantOf: "L06-11",
  question: `<p>For F(A, B, C, D) = Σm(1, 5, 6, 7, 11, 12, 13, 15), how many prime implicants are <b>essential</b>?</p>${ENES246.kmap("ABCD", [1, 5, 6, 7, 11, 12, 13, 15], [])}`,
  input: {kind: "num", accept: [4], label: "Essential prime implicants"},
  steps: [
   [`All prime implicants`, `A prime implicant is a group that cannot be enlarged.`,
    `<p>BD, A′C′D, A′BC, ACD, ABC′ (5 in all)</p>`],
   [`Essential ones`, `A prime is essential if some 1 is covered by it alone.`,
    `<p>A′C′D (only cover of m1), A′BC (only cover of m6), ACD (only cover of m11), ABC′ (only cover of m12)</p>`],
   [`Count`, ``,
    `<p><b>4</b> essential. Minimum: F = ABC′ + ACD + A′BC + A′C′D</p>`]
  ],
  answer: `<b>4</b> essential prime implicants`
 },
 {
  variantOf: "L06-12",
  question: `<p>F(A, B, C, D) = Σm(2, 3, 6, 7, 10, 11, 12, 14). Find a minimal <b>product of sums</b> by grouping the 0s.</p>${ENES246.kmap("ABCD", [2, 3, 6, 7, 10, 11, 12, 14], [])}`,
  input: {kind: "expr", vars: "ABCD", m: [2, 3, 6, 7, 10, 11, 12, 14], label: "F =", lits: 7},
  steps: [
   [`Group the 0s`, `The 0s are F′.`,
    `<p>F′ = Σm(0, 1, 4, 5, 8, 9, 13, 15)</p>`],
   [`Minimal SOP of F′`, `Group the 0 cells like 1s.`,
    `<p>F′ = ABD + A′C′ + B′C′</p>`],
   [`Complement with DeMorgan`, `Each product of F′ becomes a sum in F.`,
    `<p><b>F = (A + C)(A′ + B′ + D′)(B + C)</b></p>`]
  ],
  answer: `<b>F = (A + C)(A′ + B′ + D′)(B + C)</b>`
 },
 {
  variantOf: "L06-13",
  question: `<p>Simplify F(A, B, C, D) = Σm(0, 4, 6, 8, 14) with don't cares d(A, B, C, D) = Σ(2, 10, 12). Use an X as 1 only if it makes a group larger.</p>${ENES246.kmap("ABCD", [0, 4, 6, 8, 14], [2, 10, 12])}`,
  input: {kind: "expr", vars: "ABCD", m: [0, 4, 6, 8, 14], label: "F =", dc: [2, 10, 12], lits: 1},
  steps: [
   [`Plot the map`, `Put a 1 in each minterm cell and an X in each don't-care cell.`,
    `<p>Σm(0, 4, 6, 8, 14) + dΣ(2, 10, 12)</p>`],
   [`Find the largest groups`, `Groups of 1, 2, 4, 8 adjacent cells; the map wraps around its edges.`,
    `<p>Prime implicants: D′</p>`],
   [`Pick a minimum cover`, `Take the essential primes first, then the fewest others to cover the rest.`,
    `<p>Essential: D′</p><p><b>F = D′</b> (1 literals)</p>`]
  ],
  answer: `<b>F = D′</b>`
 },
 {
  variantOf: "L06-14",
  question: `<p>The input ABCD is a BCD digit (A = MSB). F = 1 when the digit is prime (2, 3, 5 or 7). Codes 1010–1111 never occur. Find a minimal SOP for F.</p>${ENES246.block({"alt": "A box with BCD inputs A, B, C, D (A is the MSB) and output F", "w": 260, "h": 140, "boxes": [{"x": 80, "y": 15, "w": 100, "h": 110, "title": "F", "sub": "digit is prime", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}, {"p": "", "x": "D"}], "R": [{"p": "", "x": "F"}]}]})}`,
  input: {kind: "expr", vars: "ABCD", m: [2, 3, 5, 7], label: "F =", dc: [10, 11, 12, 13, 14, 15], lits: 4},
  steps: [
   [`Minterms and don't cares`, `Codes 10–15 are don't cares.`,
    `<p>F = Σm(2, 3, 5, 7), d = Σ(10, 11, 12, 13, 14, 15)</p>${ENES246.kmap("ABCD", [2, 3, 5, 7], [10, 11, 12, 13, 14, 15])}`],
   [`Find the largest groups`, `Groups of 1, 2, 4, 8 adjacent cells; the map wraps around its edges.`,
    `<p>Prime implicants: CD, B′C, BD</p>`],
   [`Pick a minimum cover`, `Take the essential primes first, then the fewest others to cover the rest.`,
    `<p>Essential: B′C, BD</p><p><b>F = BD + B′C</b> (4 literals)</p>`]
  ],
  answer: `<b>F = BD + B′C</b>`
 }
]);

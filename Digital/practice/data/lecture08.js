/* Lecture 8 practice problems: Tabular (Quine–McCluskey) Minimization. */
ENES246.addQuestions(8, [
 {
  topic: `Grouping by number of 1s`, ref: `Lecture 8 — Example 1, list by number of 1s`, slide: 6, difficulty: 1,
  question: `<p>For F(A,B,C,D) = Σm(0, 1, 2, 8, 10, 11, 14, 15), which minterms are in the group with exactly <b>two</b> 1s?</p>`,
  choices: [`10 only`, `10 and 11`, `1, 2 and 8`, `11 and 14`],
  correct: ["A"],
  steps: [
   [`Write each minterm in binary`, `Four bits each.`, `<p>0 = 0000, 1 = 0001, 2 = 0010, 8 = 1000, 10 = 1010, 11 = 1011, 14 = 1110, 15 = 1111</p>`],
   [`Count the 1s`, `Index = number of 1s.`, `<p>Group 0: 0. Group 1: 1, 2, 8. Group 2: 10. Group 3: 11, 14. Group 4: 15.</p>`],
   [`Why group?`, `Only terms in neighbouring groups can differ in exactly one bit.`, `<p>Group 2 contains only minterm 10.</p>`]
  ],
  answer: `<b>10 only</b>`
 },
 {
  topic: `Combining terms`, ref: `Lecture 8 — implicants in dash notation`, slide: 5, difficulty: 2,
  question: `<p>Which pairs can be combined in the tabular method?</p>`,
  multi: true,
  choices: [`0101 and 0111`, `0101 and 0110`, `01-1 and 00-1`, `01-1 and 1-01`],
  correct: ["A", "C"],
  steps: [
   [`The rule`, `Two terms combine when their dashes are in the same positions and they differ in exactly one other bit.`, `<p>Check dashes first, then count differing bits.</p>`],
   [`Minterm pairs`, `Compare bit by bit.`, `<p>A: 0101/0111 differ only in bit 1 → 01-1 ✔. B: 0101/0110 differ in two bits ✗.</p>`],
   [`Dashed pairs`, `Dashes must line up.`, `<p>C: 01-1/00-1, dashes aligned, differ in one bit → 0--1 ✔. D: dashes in different places ✗.</p>`]
  ],
  answer: `<b>A and C</b>`
 },
 {
  topic: `Dash notation`, ref: `Lecture 8 — implicants in dash notation`, slide: 5, difficulty: 1,
  question: `<p>The implicant <span class="mono">1-0-</span> (variables ABCD) covers which minterms, and what product term is it?</p>`,
  choices: [`8, 9, 12, 13 — AC′`, `8, 10, 12, 14 — AD′`, `9, 11, 13, 15 — AD`, `4, 5, 12, 13 — BC′`],
  correct: ["A"],
  steps: [
   [`Fill the dashes`, `Each dash takes both values.`, `<p>1000, 1001, 1100, 1101</p>`],
   [`Decimal`, `Convert each.`, `<p>8, 9, 12, 13</p>`],
   [`Product term`, `Fixed bits give literals; dashes drop out. A = 1, C = 0.`, `<p>AC′</p>`]
  ],
  answer: `<b>Minterms 8, 9, 12, 13; term AC′</b>`
 },
 {
  topic: `Finding the prime implicants`, ref: `Lecture 8 — Example 1, size-4 and the primes`, slide: 8, difficulty: 3,
  question: `<p>Use the tabular method on F(A,B,C,D) = Σm(0, 1, 2, 8, 10, 11, 14, 15). Give the minimal SOP.</p>`,
  input: { kind: "expr", vars: "ABCD", m: [0, 1, 2, 8, 10, 11, 14, 15], lits: 7, label: "Minimal SOP for F" },
  steps: [
   [`Size-2 implicants`, `Combine neighbouring groups.`, `<p>0,1 (000-) · 0,2 (00-0) · 0,8 (-000) · 2,10 (-010) · 8,10 (10-0) · 10,11 (101-) · 10,14 (1-10) · 11,15 (1-11) · 14,15 (111-)</p>`],
   [`Size-4 implicants`, `Combine size-2 terms with dashes in the same place.`, `<p>0,2,8,10 → -0-0; 10,11,14,15 → 1-1-. Term 0,1 (000-) combines with nothing.</p>`],
   [`Prime implicants`, `Terms that were never checked off.`, `<p>B′D′ (-0-0), AC (1-1-), A′B′C′ (000-)</p>`],
   [`Cover`, `Look for minterms covered by only one PI.`, `<p>m<sub>1</sub> is only in 000-, m<sub>8</sub> only in -0-0, m<sub>15</sub> only in 1-1-: all three PIs are essential. F = B′D′ + AC + A′B′C′</p>`]
  ],
  answer: `<b>F = B′D′ + AC + A′B′C′</b>`
 },
 {
  topic: `Cyclic chart and Petrick's method`, ref: `Lecture 8 — Example 2, Petrick's method`, slide: 18, difficulty: 3,
  question: `<p>F(x,y,z) = Σm(0, 1, 2, 5, 6, 7) has six prime implicants: a = x′y′ (0,1), b = x′z′ (0,2), c = y′z (1,5), d = yz′ (2,6), e = xz (5,7), f = xy (6,7). No PI is essential. Which covers are minimal?</p>`,
  multi: true,
  choices: [`a + d + e`, `b + c + f`, `a + b + e`, `a + c + d + f`],
  correct: ["A", "B"],
  steps: [
   [`Petrick's product`, `For each minterm, OR the PIs that cover it; AND these sums.`, `<p>P = (a+b)(a+c)(b+d)(c+e)(d+f)(e+f)</p>`],
   [`Expand pairs`, `(a+b)(a+c) = a + bc, and so on.`, `<p>(a+bc)(d+bf)(e+cf)… the 3-term products that make P = 1 are ade and bcf.</p>`],
   [`Check the candidates`, `Each cover must include every minterm.`, `<p>a+d+e covers 0,1 · 2,6 · 5,7 ✔. b+c+f covers 0,2 · 1,5 · 6,7 ✔. a+b+e misses 6 ✗. a+c+d+f works but uses 4 terms.</p>`]
  ],
  answer: `<b>a + d + e</b> (x′y′ + yz′ + xz) and <b>b + c + f</b> (x′z′ + y′z + xy)`
 },
 {
  topic: `Tabular method or K-map?`, ref: `Lecture 8 — tabular method or K-map?`, slide: 20, difficulty: 1,
  question: `<p>Why is the tabular (Quine–McCluskey) method preferred over K-maps for a 7-variable function?</p>`,
  choices: [`It is systematic and can be programmed; K-maps beyond 4–5 variables are hard to read by eye`, `It always gives a smaller result than a K-map`, `It does not need prime implicants`, `It works only with don't cares`],
  correct: ["A"],
  steps: [
   [`K-map limits`, `Adjacency must be seen by eye.`, `<p>A 7-variable map has 128 cells; adjacent cells are no longer side by side.</p>`],
   [`Tabular strength`, `Every step is a mechanical comparison.`, `<p>The method is an algorithm: a computer can run it for any number of variables.</p>`],
   [`Same answer`, `Both find prime implicants and a minimal cover.`, `<p>The result is not smaller; it is just found reliably.</p>`]
  ],
  answer: `<b>A</b>`
 }
]);

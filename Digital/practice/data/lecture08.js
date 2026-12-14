/* Lecture 8 practice problems: Tabular (Quine–McCluskey) Minimization. */
ENES246.addQuestions(8, [
 {
  topic: `Grouping by number of 1s`, ref: `Lecture 8 — Example 1, list by number of 1s`, slide: 6, difficulty: 1,
  question: `<p>For F(A,B,C,D) = Σm(0, 1, 2, 8, 10, 11, 14, 15), which minterms are in the group with exactly <b>two</b> 1s?</p>`,
  choices: [`11 and 14`, `10 and 11`, `1, 2 and 8`, `10 only`],
  correct: ["D"],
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
  choices: [`a + c + d + f`, `b + c + f`, `a + b + e`, `a + d + e`],
  correct: ["B", "D"],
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
  choices: [`It always gives a smaller result than a K-map`, `It is systematic and can be programmed; K-maps beyond 4–5 variables are hard to read by eye`, `It does not need prime implicants`, `It works only with don't cares`],
  correct: ["B"],
  steps: [
   [`K-map limits`, `Adjacency must be seen by eye.`, `<p>A 7-variable map has 128 cells; adjacent cells are no longer side by side.</p>`],
   [`Tabular strength`, `Every step is a mechanical comparison.`, `<p>The method is an algorithm: a computer can run it for any number of variables.</p>`],
   [`Same answer`, `Both find prime implicants and a minimal cover.`, `<p>The result is not smaller; it is just found reliably.</p>`]
  ],
  answer: `<b>B</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Listing by number of 1s`, ref: `Lecture 8 — Example 1, list by number of 1s`, slide: 6, difficulty: 1,
  question: `<p>The minterms of F = Σm(3, 5, 6, 9, 12, 13, 14, 15) are written in binary below. In the first column of the tabular method, how many minterms go in the group with exactly <b>2</b> ones?</p>${ENES246.bits({"alt": "Each minterm written as a 4-bit pattern ABCD", "rows": [{"bits": "0011", "label": "m3"}, {"bits": "0101", "label": "m5"}, {"bits": "0110", "label": "m6"}, {"bits": "1001", "label": "m9"}, {"bits": "1100", "label": "m12"}, {"bits": "1101", "label": "m13"}, {"bits": "1110", "label": "m14"}, {"bits": "1111", "label": "m15"}], "lw": 40, "cw": 24})}`,
  input: {kind: "num", accept: [5], label: "Minterms with 2 ones"},
  steps: [
   [`Count the 1s of each pattern`, `Only neighbouring groups can combine, since terms must differ in exactly one bit.`,
    `<p>m3: 2, m5: 2, m6: 2, m9: 2, m12: 2, m13: 3, m14: 3, m15: 4</p>`],
   [`Group`, ``,
    `<p>2 ones: m3, m5, m6, m9, m12 → <b>5</b></p>`]
  ],
  answer: `<b>5</b>`
 },
 {
  topic: `Combining two implicants`, ref: `Lecture 8 — implicants in dash notation; Example 1, size-2 and size-4`, slide: 7, difficulty: 1,
  question: `<p>Combine the implicants <span class="mono">0-01</span> (m1, m5) and <span class="mono">1-01</span> (m9, m13). Give the result in dash notation.</p>${ENES246.bits({"alt": "Two implicants in dash notation, one above the other", "rows": [{"bits": "0-01", "label": "first", "top": ["A", "B", "C", "D"]}, {"bits": "1-01", "label": "second"}, {"bits": "????", "label": "result"}], "lw": 74})}`,
  input: {kind: "text", accept: ["--01"], label: "Pattern", placeholder: "e.g. --01"},
  steps: [
   [`Same dashes?`, `Two implicants combine only if their dashes are in the same positions and they differ in exactly one other bit.`,
    `<p>Dashes match; the patterns differ in one bit.</p>`],
   [`Replace that bit by a dash`, ``,
    `<p><b>--01</b> = C′D, covering m1, m5, m9, m13</p>`]
  ],
  answer: `<b>--01</b> (C′D)`
 },
 {
  topic: `How many prime implicants?`, ref: `Lecture 8 — Your turn, a full problem (a)`, slide: 12, difficulty: 2,
  question: `<p>Run the combining columns of the tabular method on F = Σm(0, 1, 2, 5, 6, 7, 8, 9, 10, 14) (map shown for checking). How many prime implicants are there?</p>${ENES246.kmap("ABCD", [0, 1, 2, 5, 6, 7, 8, 9, 10, 14], [])}`,
  input: {kind: "num", accept: [6], label: "Prime implicants"},
  steps: [
   [`Combine column by column`, `Join terms in neighbouring groups that differ in one bit; check off every term used.`,
    `<p>Keep going until nothing combines.</p>`],
   [`Unchecked terms are prime`, ``,
    `<p>--10 = CD′, -0-0 = B′D′, -00- = B′C′, 0-01 = A′C′D, 01-1 = A′BD, 011- = A′BC</p><p><b>6</b> prime implicants</p>`]
  ],
  answer: `<b>6</b> prime implicants`
 },
 {
  topic: `Essentials from the chart`, ref: `Lecture 8 — the prime implicant chart; Your turn (b)`, slide: 10, difficulty: 2,
  question: `<p>Below is the prime implicant chart for F = Σm(0, 2, 3, 5, 7, 8, 10, 11, 13). Which prime implicants are <b>essential</b>? Select all that apply.</p><table><tr><th>Prime</th><th>Term</th><th>0</th><th>2</th><th>3</th><th>5</th><th>7</th><th>8</th><th>10</th><th>11</th><th>13</th></tr><tr><td>-0-0</td><td>B′D′</td><td>×</td><td>×</td><td></td><td></td><td></td><td>×</td><td>×</td><td></td><td></td></tr><tr><td>-01-</td><td>B′C</td><td></td><td>×</td><td>×</td><td></td><td></td><td></td><td>×</td><td>×</td><td></td></tr><tr><td>-101</td><td>BC′D</td><td></td><td></td><td></td><td>×</td><td></td><td></td><td></td><td></td><td>×</td></tr><tr><td>0-11</td><td>A′CD</td><td></td><td></td><td>×</td><td></td><td>×</td><td></td><td></td><td></td><td></td></tr><tr><td>01-1</td><td>A′BD</td><td></td><td></td><td></td><td>×</td><td>×</td><td></td><td></td><td></td><td></td></tr></table>${ENES246.kmap("ABCD", [0, 2, 3, 5, 7, 8, 10, 11, 13], [])}`,
  multi: true,
  choices: [`B′D′`, `B′C`, `BC′D`, `A′CD`, `A′BD`],
  correct: ["A", "B", "C"],
  steps: [
   [`Find single-× columns`, `A minterm covered by only one prime makes that prime essential.`,
    `<p>m0, m8, m11, m13</p>`],
   [`Essential primes`, ``,
    `<p><b>B′D′, B′C, BC′D</b></p>`]
  ],
  answer: `<b>B′D′, B′C, BC′D</b>`
 },
 {
  topic: `Counting minimum covers of a cyclic chart`, ref: `Lecture 8 — Example 2, a cyclic chart; the two covers`, slide: 19, difficulty: 3,
  question: `<p>F = Σm(0, 1, 2, 5, 6, 7) has no essential prime implicants (a cyclic chart). Using Petrick's method, how many different minimum covers are there?</p><table><tr><th>Prime</th><th>Term</th><th>0</th><th>1</th><th>2</th><th>5</th><th>6</th><th>7</th></tr><tr><td>-01</td><td>B′C</td><td></td><td>×</td><td></td><td>×</td><td></td><td></td></tr><tr><td>-10</td><td>BC′</td><td></td><td></td><td>×</td><td></td><td>×</td><td></td></tr><tr><td>0-0</td><td>A′C′</td><td>×</td><td></td><td>×</td><td></td><td></td><td></td></tr><tr><td>00-</td><td>A′B′</td><td>×</td><td>×</td><td></td><td></td><td></td><td></td></tr><tr><td>1-1</td><td>AC</td><td></td><td></td><td></td><td>×</td><td></td><td>×</td></tr><tr><td>11-</td><td>AB</td><td></td><td></td><td></td><td></td><td>×</td><td>×</td></tr></table>${ENES246.kmap("ABC", [0, 1, 2, 5, 6, 7], [])}`,
  input: {kind: "num", accept: [2], label: "Minimum covers"},
  steps: [
   [`Primes`, `Name them P1, P2, …`,
    `<p>P1 = B′C, P2 = BC′, P3 = A′C′, P4 = A′B′, P5 = AC, P6 = AB</p>`],
   [`Petrick's method`, `Write one sum per minterm (the primes covering it), multiply out and keep the smallest products.`,
    `<p>(P3 + P4) (P1 + P4) (P2 + P3) (P1 + P5) (P2 + P6) (P5 + P6)</p>`],
   [`Minimum covers`, ``,
    `<p>F = AB + A′C′ + B′C<br>F = AC + A′B′ + BC′</p><p><b>2</b> minimum covers</p>`]
  ],
  answer: `<b>2</b>`
 },
 {
  topic: `A full tabular problem`, ref: `Lecture 8 — Your turn, a full problem (c)`, slide: 15, difficulty: 2,
  question: `<p>Minimize F(A, B, C, D) = Σm(2, 4, 5, 6, 7, 10, 12, 13) + d(8) by the tabular method; the map is for checking.</p>${ENES246.kmap("ABCD", [2, 4, 5, 6, 7, 10, 12, 13], [8])}`,
  input: {kind: "expr", vars: "ABCD", m: [2, 4, 5, 6, 7, 10, 12, 13], label: "F =", dc: [8], lits: 7},
  steps: [
   [`Prime implicants`, `Include the don't cares when combining.`,
    `<p>B′CD′, BC′, A′CD′, A′B, AC′D′, AB′D′</p>`],
   [`Chart and cover`, `Columns are the required minterms only; don't cares need no cover.`,
    `<table><tr><th>Prime</th><th>Term</th><th>2</th><th>4</th><th>5</th><th>6</th><th>7</th><th>10</th><th>12</th><th>13</th></tr><tr><td>-010</td><td>B′CD′</td><td>×</td><td></td><td></td><td></td><td></td><td>×</td><td></td><td></td></tr><tr><td>-10-</td><td>BC′</td><td></td><td>×</td><td>×</td><td></td><td></td><td></td><td>×</td><td>×</td></tr><tr><td>0-10</td><td>A′CD′</td><td>×</td><td></td><td></td><td>×</td><td></td><td></td><td></td><td></td></tr><tr><td>01--</td><td>A′B</td><td></td><td>×</td><td>×</td><td>×</td><td>×</td><td></td><td></td><td></td></tr><tr><td>1-00</td><td>AC′D′</td><td></td><td></td><td></td><td></td><td></td><td></td><td>×</td><td></td></tr><tr><td>10-0</td><td>AB′D′</td><td></td><td></td><td></td><td></td><td></td><td>×</td><td></td><td></td></tr></table>`],
   [`Minimum SOP`, ``,
    `<p><b>F = A′B + BC′ + B′CD′</b> (7 literals)</p>`]
  ],
  answer: `<b>F = A′B + BC′ + B′CD′</b>`
 }
]);

/* Lecture 6 practice problems: Karnaugh Maps (Mano & Ciletti §3.1–3.5). */
ENES246.addQuestions(6, [
 {
  topic: `A three-variable map`, ref: `Lecture 6 §3.1–3.2 — Example 1, a three-variable map`, slide: 7, difficulty: 1,
  question: `<p>Simplify <span class="mono">F(x,y,z) = Σm(2, 3, 4, 5)</span> with a K-map.</p>` + ENES246.kmap("xyz", [2, 3, 4, 5]),
  input: { kind: "expr", vars: "xyz", m: [2, 3, 4, 5], lits: 4, label: "Minimal SOP for F" },
  steps: [
   [`Place the 1s`, `Columns are in Gray order 00, 01, 11, 10, so m<sub>2</sub> sits in the last column of row 0.`,
    `<p>Row x = 0: m<sub>3</sub> (col 11) and m<sub>2</sub> (col 10). Row x = 1: m<sub>4</sub> (col 00) and m<sub>5</sub> (col 01).</p>`],
   [`Group pairs`, `Each group must be a rectangle of 1, 2, 4 or 8 adjacent cells.`,
    `<p>{m<sub>2</sub>, m<sub>3</sub>}: x = 0, y = 1, z changes → x′y.<br>{m<sub>4</sub>, m<sub>5</sub>}: x = 1, y = 0, z changes → xy′.</p>`],
   [`Write F`, `OR the group terms.`, `<p>F = x′y + xy′ (= x ⊕ y)</p>`]
  ],
  answer: `<b>F = x′y + xy′</b>`
 },
 {
  topic: `A wrap-around group`, ref: `Lecture 6 §3.1–3.2 — Example 2, a wrap-around group`, slide: 8, difficulty: 2,
  question: `<p>Simplify <span class="mono">F(x,y,z) = Σm(0, 2, 4, 5, 6)</span>.</p>` + ENES246.kmap("xyz", [0, 2, 4, 5, 6]),
  input: { kind: "expr", vars: "xyz", m: [0, 2, 4, 5, 6], lits: 3, label: "Minimal SOP for F" },
  steps: [
   [`Wrap the edges`, `The left column (yz = 00) and the right column (yz = 10) are adjacent.`,
    `<p>m<sub>0</sub>, m<sub>2</sub>, m<sub>4</sub>, m<sub>6</sub> form a group of four: z = 0 in all → z′.</p>`],
   [`Cover the last 1`, `m<sub>5</sub> = 101 pairs with m<sub>4</sub> = 100.`, `<p>{m<sub>4</sub>, m<sub>5</sub>}: x = 1, y = 0 → xy′.</p>`],
   [`Write F`, `Reusing m<sub>4</sub> is allowed and makes the group bigger.`, `<p>F = z′ + xy′</p>`]
  ],
  answer: `<b>F = z′ + xy′</b>`
 },
 {
  topic: `Four-variable map`, ref: `Lecture 6 §3.3 — Example 3, eleven minterms`, slide: 13, difficulty: 2,
  question: `<p>Simplify <span class="mono">F(A,B,C,D) = Σm(0, 1, 2, 4, 5, 6, 8, 9, 12, 13, 14)</span>.</p>` + ENES246.kmap("ABCD", [0, 1, 2, 4, 5, 6, 8, 9, 12, 13, 14]),
  input: { kind: "expr", vars: "ABCD", m: [0, 1, 2, 4, 5, 6, 8, 9, 12, 13, 14], lits: 5, label: "Minimal SOP for F" },
  steps: [
   [`Group of eight`, `Look at the two left columns (CD = 00, 01).`, `<p>All eight cells with C = 0 are 1 → C′.</p>`],
   [`Corners and edges`, `The top and bottom rows are adjacent, and so are the left and right columns.`,
    `<p>m<sub>0</sub>, m<sub>2</sub>, m<sub>4</sub>, m<sub>6</sub> (A = 0, D = 0) → A′D′.</p>`],
   [`Cover m<sub>14</sub>`, `m<sub>14</sub> = 1110. Find the biggest group containing it.`,
    `<p>m<sub>4</sub>, m<sub>6</sub>, m<sub>12</sub>, m<sub>14</sub> (B = 1, D = 0) → BD′.</p>`],
   [`Write F`, `Check every 1 is covered.`, `<p>F = C′ + A′D′ + BD′ (5 literals)</p>`]
  ],
  answer: `<b>F = C′ + A′D′ + BD′</b>`
 },
 {
  topic: `Essential prime implicants`, ref: `Lecture 6 §3.3 — Example 4, essential prime implicants`, slide: 16, difficulty: 3,
  question: `<p>For <span class="mono">F(A,B,C,D) = Σm(0, 2, 3, 5, 7, 8, 9, 10, 11, 13, 15)</span>, which prime implicants are <b>essential</b>?</p>` + ENES246.kmap("ABCD", [0, 2, 3, 5, 7, 8, 9, 10, 11, 13, 15]),
  multi: true,
  choices: [`BD`, `B′D′`, `CD`, `AD`],
  correct: ["A", "B"],
  steps: [
   [`List the prime implicants`, `Find every largest group.`, `<p>BD (5,7,13,15), B′D′ (0,2,8,10), CD (3,7,11,15), B′C (2,3,10,11), AD (9,11,13,15), AB′ (8,9,10,11).</p>`],
   [`Find 1s covered only once`, `A PI is essential if it alone covers some minterm.`,
    `<p>m<sub>5</sub> only by BD; m<sub>0</sub> only by B′D′. So BD and B′D′ are essential.</p>`],
   [`Finish the cover`, `m<sub>3</sub> and m<sub>9</sub> are still uncovered; choose as few PIs as possible.`,
    `<p>m<sub>3</sub>: CD or B′C; m<sub>9</sub>: AD or AB′. F = BD + B′D′ + CD + AD (one of four equally minimal covers).</p>`]
  ],
  answer: `<b>BD and B′D′</b> are essential`
 },
 {
  topic: `Product of sums from the map`, ref: `Lecture 6 §3.4 — Example 5, product of sums`, slide: 17, difficulty: 3,
  question: `<p>Find the minimal <b>product-of-sums</b> form of <span class="mono">F(A,B,C,D) = Σm(0, 1, 2, 5, 8, 9, 10)</span>.</p>` + ENES246.kmap("ABCD", [0, 1, 2, 5, 8, 9, 10]),
  input: { kind: "expr", vars: "ABCD", m: [0, 1, 2, 5, 8, 9, 10], lits: 6, label: "Minimal POS for F" },
  steps: [
   [`Group the 0s`, `Grouping 0s gives F′ in SOP.`, `<p>0s: AB (12,13,14,15), CD (3,7,11,15), BD′ (4,6,12,14). F′ = AB + CD + BD′</p>`],
   [`Complement with DeMorgan`, `(P + Q + R)′ = P′Q′R′, and (xy)′ = x′ + y′.`, `<p>F = (AB)′(CD)′(BD′)′</p>`],
   [`Write the sums`, `Complement each literal in each term.`, `<p>F = (A′ + B′)(C′ + D′)(B′ + D) — 6 literals (the SOP form B′D′ + B′C′ + A′C′D needs 7).</p>`]
  ],
  answer: `<b>F = (A′ + B′)(C′ + D′)(B′ + D)</b>`
 },
 {
  topic: `Don't-care conditions`, ref: `Lecture 6 §3.5 — Example 6, don't-care conditions`, slide: 18, difficulty: 2,
  question: `<p>Simplify <span class="mono">F(A,B,C,D) = Σm(1, 3, 7, 11, 15)</span> with don't cares <span class="mono">d(0, 2, 5)</span>.</p>` + ENES246.kmap("ABCD", [1, 3, 7, 11, 15], [0, 2, 5]),
  input: { kind: "expr", vars: "ABCD", m: [1, 3, 7, 11, 15], dc: [0, 2, 5], lits: 4, label: "Minimal SOP for F" },
  steps: [
   [`Column of four`, `Look at CD = 11.`, `<p>m<sub>3</sub>, m<sub>7</sub>, m<sub>11</sub>, m<sub>15</sub> → CD.</p>`],
   [`Cover m<sub>1</sub> with don't cares`, `Treat an X as 1 only if it makes a group bigger.`,
    `<p>m<sub>0</sub>, m<sub>1</sub>, m<sub>2</sub>, m<sub>3</sub> (X, 1, X, 1) → A′B′. Or m<sub>1</sub>, m<sub>3</sub>, m<sub>5</sub>, m<sub>7</sub> → A′D.</p>`],
   [`Write F`, `Both choices give 4 literals.`, `<p>F = CD + A′B′ (or CD + A′D). They differ only on don't-care inputs.</p>`]
  ],
  answer: `<b>F = CD + A′B′</b> or <b>F = CD + A′D</b>`
 },
 {
  topic: `A BCD function`, ref: `Lecture 6 §3.5 — Your turn 3, a BCD function`, slide: 19, difficulty: 2,
  question: `<p>A BCD digit ABCD (A = MSB) drives F = 1 when the digit is 5 or more. Inputs 10–15 never occur. Find the minimal SOP.</p>`,
  input: { kind: "expr", vars: "ABCD", m: [5, 6, 7, 8, 9], dc: [10, 11, 12, 13, 14, 15], lits: 5, label: "Minimal SOP for F" },
  steps: [
   [`Minterms and don't cares`, `Digits 5–9 are 1; 10–15 are X.`, `<p>F = Σm(5, 6, 7, 8, 9) + d(10, 11, 12, 13, 14, 15)</p>`],
   [`Big groups`, `The whole A = 1 half is 1s and Xs.`, `<p>8, 9 with 10–15 → A (group of 8).</p>`],
   [`Remaining 1s`, `m<sub>5</sub>, m<sub>6</sub>, m<sub>7</sub> with Xs at 13, 14, 15.`, `<p>5, 7, 13, 15 → BD; 6, 7, 14, 15 → BC.</p>`],
   [`Write F`, ``, `<p>F = A + BD + BC (5 literals)</p>`]
  ],
  answer: `<b>F = A + BC + BD</b>`
 }
]);

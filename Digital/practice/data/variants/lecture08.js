/* Lecture 8, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(8, [
 {
  variantOf: "L08-7",
  question: `<p>The minterms of F = Σm(0, 2, 4, 7, 8, 10, 11, 13) are written in binary below. In the first column of the tabular method, how many minterms go in the group with exactly <b>1</b> one?</p>${ENES246.bits({"alt": "Each minterm written as a 4-bit pattern ABCD", "rows": [{"bits": "0000", "label": "m0"}, {"bits": "0010", "label": "m2"}, {"bits": "0100", "label": "m4"}, {"bits": "0111", "label": "m7"}, {"bits": "1000", "label": "m8"}, {"bits": "1010", "label": "m10"}, {"bits": "1011", "label": "m11"}, {"bits": "1101", "label": "m13"}], "lw": 40, "cw": 24})}`,
  input: {kind: "num", accept: [3], label: "Minterms with 1 ones"},
  steps: [
   [`Count the 1s of each pattern`, `Only neighbouring groups can combine, since terms must differ in exactly one bit.`,
    `<p>m0: 0, m2: 1, m4: 1, m7: 3, m8: 1, m10: 2, m11: 3, m13: 3</p>`],
   [`Group`, ``,
    `<p>1 ones: m2, m4, m8 → <b>3</b></p>`]
  ],
  answer: `<b>3</b>`
 },
 {
  variantOf: "L08-8",
  question: `<p>Combine the implicants <span class="mono">-010</span> (m2, m10) and <span class="mono">-110</span> (m6, m14). Give the result in dash notation.</p>${ENES246.bits({"alt": "Two implicants in dash notation, one above the other", "rows": [{"bits": "-010", "label": "first", "top": ["A", "B", "C", "D"]}, {"bits": "-110", "label": "second"}, {"bits": "????", "label": "result"}], "lw": 74})}`,
  input: {kind: "text", accept: ["--10"], label: "Pattern", placeholder: "e.g. --01"},
  steps: [
   [`Same dashes?`, `Two implicants combine only if their dashes are in the same positions and they differ in exactly one other bit.`,
    `<p>Dashes match; the patterns differ in one bit.</p>`],
   [`Replace that bit by a dash`, ``,
    `<p><b>--10</b> = CD′, covering m2, m6, m10, m14</p>`]
  ],
  answer: `<b>--10</b> (CD′)`
 },
 {
  variantOf: "L08-9",
  question: `<p>Run the combining columns of the tabular method on F = Σm(1, 3, 4, 5, 9, 11, 12, 13, 15) (map shown for checking). How many prime implicants are there?</p>${ENES246.kmap("ABCD", [1, 3, 4, 5, 9, 11, 12, 13, 15], [])}`,
  input: {kind: "num", accept: [4], label: "Prime implicants"},
  steps: [
   [`Combine column by column`, `Join terms in neighbouring groups that differ in one bit; check off every term used.`,
    `<p>Keep going until nothing combines.</p>`],
   [`Unchecked terms are prime`, ``,
    `<p>--01 = C′D, -0-1 = B′D, -10- = BC′, 1--1 = AD</p><p><b>4</b> prime implicants</p>`]
  ],
  answer: `<b>4</b> prime implicants`
 },
 {
  variantOf: "L08-10",
  question: `<p>Below is the prime implicant chart for F = Σm(4, 8, 9, 10, 11, 12, 14, 15). Which prime implicants are <b>essential</b>? Select all that apply.</p><table><tr><th>Prime</th><th>Term</th><th>4</th><th>8</th><th>10</th><th>11</th><th>12</th><th>15</th><th>9</th><th>14</th></tr><tr><td>-100</td><td>BC′D′</td><td>×</td><td></td><td></td><td></td><td>×</td><td></td><td></td><td></td></tr><tr><td>1--0</td><td>AD′</td><td></td><td>×</td><td>×</td><td></td><td>×</td><td></td><td></td><td>×</td></tr><tr><td>1-1-</td><td>AC</td><td></td><td></td><td>×</td><td>×</td><td></td><td>×</td><td></td><td>×</td></tr><tr><td>10--</td><td>AB′</td><td></td><td>×</td><td>×</td><td>×</td><td></td><td></td><td>×</td><td></td></tr></table>${ENES246.kmap("ABCD", [4, 8, 9, 10, 11, 12, 14, 15], [])}`,
  multi: true,
  choices: [`BC′D′`, `AD′`, `AC`, `AB′`],
  correct: ["A", "C", "D"],
  steps: [
   [`Find single-× columns`, `A minterm covered by only one prime makes that prime essential.`,
    `<p>m4, m15, m9</p>`],
   [`Essential primes`, ``,
    `<p><b>BC′D′, AC, AB′</b></p>`]
  ],
  answer: `<b>BC′D′, AC, AB′</b>`
 },
 {
  variantOf: "L08-11",
  question: `<p>F = Σm(0, 1, 2, 6, 9, 11, 14, 15) has no essential prime implicants (a cyclic chart). Using Petrick's method, how many different minimum covers are there?</p><table><tr><th>Prime</th><th>Term</th><th>0</th><th>1</th><th>2</th><th>6</th><th>9</th><th>11</th><th>14</th><th>15</th></tr><tr><td>-001</td><td>B′C′D</td><td></td><td>×</td><td></td><td></td><td>×</td><td></td><td></td><td></td></tr><tr><td>-110</td><td>BCD′</td><td></td><td></td><td></td><td>×</td><td></td><td></td><td>×</td><td></td></tr><tr><td>0-10</td><td>A′CD′</td><td></td><td></td><td>×</td><td>×</td><td></td><td></td><td></td><td></td></tr><tr><td>00-0</td><td>A′B′D′</td><td>×</td><td></td><td>×</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>000-</td><td>A′B′C′</td><td>×</td><td>×</td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>1-11</td><td>ACD</td><td></td><td></td><td></td><td></td><td></td><td>×</td><td></td><td>×</td></tr><tr><td>10-1</td><td>AB′D</td><td></td><td></td><td></td><td></td><td>×</td><td>×</td><td></td><td></td></tr><tr><td>111-</td><td>ABC</td><td></td><td></td><td></td><td></td><td></td><td></td><td>×</td><td>×</td></tr></table>${ENES246.kmap("ABCD", [0, 1, 2, 6, 9, 11, 14, 15], [])}`,
  input: {kind: "num", accept: [2], label: "Minimum covers"},
  steps: [
   [`Primes`, `Name them P1, P2, …`,
    `<p>P1 = B′C′D, P2 = BCD′, P3 = A′CD′, P4 = A′B′D′, P5 = A′B′C′, P6 = ACD, P7 = AB′D, P8 = ABC</p>`],
   [`Petrick's method`, `Write one sum per minterm (the primes covering it), multiply out and keep the smallest products.`,
    `<p>(P4 + P5) (P1 + P5) (P3 + P4) (P2 + P3) (P1 + P7) (P6 + P7) (P2 + P8) (P6 + P8)</p>`],
   [`Minimum covers`, ``,
    `<p>F = ACD + A′B′D′ + BCD′ + B′C′D<br>F = ABC + AB′D + A′B′C′ + A′CD′</p><p><b>2</b> minimum covers</p>`]
  ],
  answer: `<b>2</b>`
 },
 {
  variantOf: "L08-12",
  question: `<p>Minimize F(A, B, C, D) = Σm(2, 3, 7, 9, 11, 13) + d(1, 10, 15) by the tabular method; the map is for checking.</p>${ENES246.kmap("ABCD", [2, 3, 7, 9, 11, 13], [1, 10, 15])}`,
  input: {kind: "expr", vars: "ABCD", m: [2, 3, 7, 9, 11, 13], label: "F =", dc: [1, 10, 15], lits: 6},
  steps: [
   [`Prime implicants`, `Include the don't cares when combining.`,
    `<p>CD, B′D, B′C, AD</p>`],
   [`Chart and cover`, `Columns are the required minterms only; don't cares need no cover.`,
    `<table><tr><th>Prime</th><th>Term</th><th>2</th><th>3</th><th>7</th><th>9</th><th>11</th><th>13</th></tr><tr><td>--11</td><td>CD</td><td></td><td>×</td><td>×</td><td></td><td>×</td><td></td></tr><tr><td>-0-1</td><td>B′D</td><td></td><td>×</td><td></td><td>×</td><td>×</td><td></td></tr><tr><td>-01-</td><td>B′C</td><td>×</td><td>×</td><td></td><td></td><td>×</td><td></td></tr><tr><td>1--1</td><td>AD</td><td></td><td></td><td></td><td>×</td><td>×</td><td>×</td></tr></table>`],
   [`Minimum SOP`, ``,
    `<p><b>F = AD + B′C + CD</b> (6 literals)</p>`]
  ],
  answer: `<b>F = AD + B′C + CD</b>`
 }
]);

/* Lecture 16 practice problems: Review for Exam 2 (Chapter 4). */
ENES246.addQuestions(16, [
 {
  topic: `Design a squarer`, ref: `Lecture 16 Review 2 — design a squarer (§4.4)`, slide: 6, difficulty: 2,
  question: `<p>A circuit squares a 3-bit number A<sub>2</sub>A<sub>1</sub>A<sub>0</sub>, giving a 6-bit result B<sub>5</sub>…B<sub>0</sub>. Which outputs need no gates at all?</p>`,
  multi: true,
  choices: [`B<sub>0</sub> = A<sub>0</sub>`, `B<sub>1</sub> = 0`, `B<sub>2</sub> = A<sub>1</sub>`, `B<sub>5</sub> = A<sub>2</sub>`],
  correct: ["A", "B"],
  steps: [
   [`Tabulate the squares`, `0, 1, 4, 9, 16, 25, 36, 49.`, `<p>000000, 000001, 000100, 001001, 010000, 011001, 100100, 110001</p>`],
   [`B<sub>0</sub> and B<sub>1</sub>`, `Look down the last two columns.`, `<p>B<sub>0</sub> matches A<sub>0</sub> (odd squares are odd). B<sub>1</sub> is always 0 (squares are 0 or 1 mod 4).</p>`],
   [`Check C and D`, `Test A = 3 for B<sub>2</sub> and A = 4 for B<sub>5</sub>.`, `<p>3² = 001001: B<sub>2</sub> = 0 but A<sub>1</sub> = 1 ✗. 4² = 010000: B<sub>5</sub> = 0 but A<sub>2</sub> = 1 ✗.</p>`]
  ],
  answer: `<b>A and B</b>`
 },
 {
  topic: `Active-low decoder function`, ref: `Lecture 16 Review 3 — active-low decoder (§4.9)`, slide: 7, difficulty: 2,
  question: `<p>A 74138-style 3-to-8 decoder has active-LOW outputs. F(A,B,C) = Σm(0, 3, 5) is formed by one gate. Which gate and inputs?</p>`,
  choices: [`3-input AND of outputs 0, 3, 5`, `3-input OR of outputs 0, 3, 5`, `3-input NAND of outputs 0, 3, 5`, `5-input NAND of outputs 1, 2, 4, 6, 7`],
  correct: ["C"],
  steps: [
   [`Active-low outputs`, `Each output is m<sub>i</sub>′.`, `<p>Outputs 0, 3, 5 carry m<sub>0</sub>′, m<sub>3</sub>′, m<sub>5</sub>′.</p>`],
   [`DeMorgan`, `OR of minterms = NAND of their complements.`, `<p>F = (m<sub>0</sub>′m<sub>3</sub>′m<sub>5</sub>′)′</p>`],
   [`Note`, `An AND of outputs 0, 3, 5 gives F′.`, `<p>NAND of outputs 0, 3, 5.</p>`]
  ],
  answer: `<b>NAND of outputs 0, 3, 5</b>`
 },
 {
  topic: `Function on an 8-to-1 MUX`, ref: `Lecture 16 Review 4 — function on an 8-to-1 MUX (§4.11)`, slide: 8, difficulty: 3,
  question: `<p>F(A,B,C,D) = Σm(0, 1, 5, 6, 7, 9, 10, 14, 15) on an 8-to-1 MUX with ABC on the selects. Give I<sub>0</sub> … I<sub>7</sub>.</p>`,
  input: { kind: "text", accept: ["1,0,D,1,D,D',0,1", "10D1DD'01"], label: "I0 … I7", placeholder: "1, 0, D, …", help: "Use 0, 1, D and D' (for D′). Commas and spaces are ignored." },
  steps: [
   [`Pairs`, `Select k covers minterms 2k (D = 0) and 2k+1 (D = 1).`, `<p>(0,1) (2,3) (4,5) (6,7) (8,9) (10,11) (12,13) (14,15)</p>`],
   [`Residuals`, `11 → 1, 00 → 0, 01 → D, 10 → D′.`, `<p>(1,1)→1, (0,0)→0, (0,1)→D, (1,1)→1, (0,1)→D, (1,0)→D′, (0,0)→0, (1,1)→1</p>`],
   [`Result`, ``, `<p>I = 1, 0, D, 1, D, D′, 0, 1</p>`]
  ],
  answer: `<b>1, 0, D, 1, D, D′, 0, 1</b>`
 },
 {
  topic: `Adder-subtractor with a negative result`, ref: `Lecture 16 Review 5 — adder-subtractor (§4.5)`, slide: 10, difficulty: 2,
  question: `<p>A 4-bit adder-subtractor computes A − B with A = 0011 and B = 0110 (M = 1). Give the 4-bit result and C<sub>4</sub>.</p>`,
  choices: [`1011, C<sub>4</sub> = 0`, `1101, C<sub>4</sub> = 1`, `0011, C<sub>4</sub> = 0`, `1101, C<sub>4</sub> = 0`],
  correct: ["D"],
  steps: [
   [`Form A + B′ + 1`, `B′ = 1001.`, `<p>0011 + 1001 + 1</p>`],
   [`Add`, ``, `<p>= 1101, no carry out: C<sub>4</sub> = 0</p>`],
   [`Interpret`, `Signed: 1101 is −3. Unsigned: C<sub>4</sub> = 0 means a borrow (A < B).`, `<p>3 − 6 = −3 ✔</p>`]
  ],
  answer: `<b>1101 (−3), C<sub>4</sub> = 0</b>`
 },
 {
  topic: `BCD with a carry in`, ref: `Lecture 16 Review 6 — BCD with a carry in (§4.6)`, slide: 11, difficulty: 2,
  question: `<p>A one-digit BCD adder adds 0101 + 0111 with carry in 1. Give the output carry and BCD digit.</p>`,
  input: { kind: "text", accept: ["10011", "00010011"], label: "Carry and digit", placeholder: "C dddd" },
  steps: [
   [`Binary sum`, `5 + 7 + 1.`, `<p>= 13 = 0 1101 (K = 0)</p>`],
   [`Correction`, `Z<sub>8</sub>Z<sub>4</sub> = 1 → C = 1, add 0110.`, `<p>1101 + 0110 = 1 0011 → digit 0011, carry 1</p>`],
   [`Read`, ``, `<p>1 0011 = 13 ✔</p>`]
  ],
  answer: `<b>Carry 1, digit 0011</b> (13)`
 },
 {
  topic: `Carry lookahead values`, ref: `Lecture 16 Review 7 — carry lookahead (§4.5)`, slide: 12, difficulty: 2,
  question: `<p>For A = 1011 and B = 0110 (C<sub>0</sub> = 0), find G<sub>3</sub>G<sub>2</sub>G<sub>1</sub>G<sub>0</sub> and P<sub>3</sub>P<sub>2</sub>P<sub>1</sub>P<sub>0</sub>, then C<sub>2</sub> = G<sub>1</sub> + P<sub>1</sub>G<sub>0</sub> + P<sub>1</sub>P<sub>0</sub>C<sub>0</sub>.</p>`,
  choices: [`G = 0010, P = 1101, C<sub>2</sub> = 1`, `G = 0010, P = 1101, C<sub>2</sub> = 0`, `G = 1111, P = 0010, C<sub>2</sub> = 1`, `G = 0110, P = 1011, C<sub>2</sub> = 1`],
  correct: ["A"],
  steps: [
   [`Generate`, `G<sub>i</sub> = A<sub>i</sub>B<sub>i</sub>.`, `<p>1011 AND 0110 = 0010</p>`],
   [`Propagate`, `P<sub>i</sub> = A<sub>i</sub> ⊕ B<sub>i</sub>.`, `<p>1011 XOR 0110 = 1101</p>`],
   [`C<sub>2</sub>`, `G<sub>1</sub> = 1 already.`, `<p>C<sub>2</sub> = 1 + … = 1 (matches the ripple trace).</p>`]
  ],
  answer: `<b>G = 0010, P = 1101, C<sub>2</sub> = 1</b>`
 },
 {
  topic: `Magnitude comparison output`, ref: `Lecture 16 Review 8 — magnitude comparison (§4.8)`, slide: 13, difficulty: 1,
  question: `<p>A 4-bit comparator receives A = 0111 and B = 1000. Which output is 1?</p>`,
  choices: [`(A > B)`, `(A < B)`, `(A = B)`, `None of them`],
  correct: ["B"],
  steps: [
   [`Start at the MSB`, `The first differing bit decides.`, `<p>A<sub>3</sub> = 0, B<sub>3</sub> = 1</p>`],
   [`Term`, `(A < B) includes A<sub>3</sub>′B<sub>3</sub>.`, `<p>A<sub>3</sub>′B<sub>3</sub> = 1</p>`],
   [`Check`, ``, `<p>7 < 8 ✔</p>`]
  ],
  answer: `<b>(A < B) = 1</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Analyze a circuit for one input`, ref: `Lecture 16 Review 1 — analyze a circuit (§4.3)`, slide: 5, difficulty: 1,
  question: `<p>Apply ABC = <span class="mono">111</span>. What are the outputs XYZ? Type three bits.</p>${ENES246.gates({"alt": "Circuit with NAND, NOR, XOR, OR and AND gates; outputs X, Y and Z", "inputs": ["A", "B", "C"], "gates": [{"id": "n", "t": "NAND", "in": ["A", "B"], "col": 1}, {"id": "o", "t": "NOR", "in": ["B", "C"], "col": 1}, {"id": "x", "t": "XOR", "in": ["n", "C"], "col": 2}, {"id": "y", "t": "OR", "in": ["n", "o"], "col": 2}, {"id": "z", "t": "AND", "in": ["x", "y"], "col": 3}], "outs": [{"from": "x", "name": "X"}, {"from": "y", "name": "Y"}, {"from": "z", "name": "Z"}]})}`,
  input: {kind: "text", accept: ["100"], label: "XYZ", placeholder: "3 bits"},
  steps: [
   [`First level`, `Evaluate the gates fed only by inputs.`,
    `<p>NAND(A, B) = 0; NOR(B, C) = 0</p>`],
   [`Second level`, ``,
    `<p>X = 0 ⊕ 1 = 1; Y = 0 + 0 = 0</p>`],
   [`Output`, ``,
    `<p>Z = X·Y = 0 → <b>XYZ = 100</b></p>`]
  ],
  answer: `<b>XYZ = 100</b>`
 },
 {
  topic: `Design from a statement`, ref: `Lecture 16 Review 2 — the design procedure (§4.4)`, slide: 6, difficulty: 2,
  question: `<p>Design the circuit below: F = 1 when the square of the 3-bit number xyz has a 1 in its bit 2 (weight 4). Give a minimal sum of products.</p>${ENES246.block({"alt": "Box with inputs x, y, z and output F", "w": 300, "h": 132, "boxes": [{"x": 90, "y": 10, "w": 120, "h": 112, "title": "F", "sub": "", "L": [{"p": "", "x": "x"}, {"p": "", "x": "y"}, {"p": "", "x": "z"}], "R": [{"p": "", "x": "F"}]}]})}`,
  input: {kind: "expr", vars: "xyz", m: [2, 6], label: "F =", lits: 2},
  steps: [
   [`Truth table`, `List the rows where F = 1.`,
    `<table><tr><th>x</th><th>y</th><th>z</th><th>F</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td></tr></table>`],
   [`Map`, ``,
    `${ENES246.kmap("xyz", [2, 6], [])}`],
   [`Simplify`, ``,
    `<p><b>F = yz′</b></p>`]
  ],
  answer: `<b>F = yz′</b>`
 },
 {
  topic: `Active-low decoder function`, ref: `Lecture 16 Review 3 — active-low decoder (§4.9)`, slide: 7, difficulty: 2,
  question: `<p>The decoder outputs are active-low. List the minterms of F.</p>${ENES246.block({"alt": "3-to-8 decoder with active-low outputs; D2, D5, D6 feed a NAND gate whose output is F", "w": 420, "h": 226, "boxes": [{"x": 40, "y": 10, "w": 130, "h": 196, "title": "3-to-8", "sub": "decoder", "L": [{"p": "A_2", "x": "x"}, {"p": "A_1", "x": "y"}, {"p": "A_0", "x": "z"}], "R": [{"p": "D_0", "bub": true, "x": ""}, {"p": "D_1", "bub": true, "x": ""}, {"p": "D_2", "bub": true, "x": ""}, {"p": "D_3", "bub": true, "x": ""}, {"p": "D_4", "bub": true, "x": ""}, {"p": "D_5", "bub": true, "x": ""}, {"p": "D_6", "bub": true, "x": ""}, {"p": "D_7", "bub": true, "x": ""}]}], "wires": [[196, 75.33333333333333, 236, 75.33333333333333, 236, 83.0, 324, 83.0], [196, 140.66666666666666, 243, 140.66666666666666, 243, 98.0, 324, 98.0], [196, 162.44444444444446, 250, 162.44444444444446, 250, 113.0, 324, 113.0]], "gates": [{"id": "g", "in": ["", "", ""], "x": 320, "y": 98.0, "t": "NAND"}], "text": [[388.0, 98.0, "F", "s"]]})}`,
  input: {kind: "text", accept: ["2, 5, 6", "Σm(2, 5, 6)", "(2, 5, 6)", "Σ(2, 5, 6)"], label: "Minterms of F", placeholder: "e.g. 1, 3"},
  steps: [
   [`Active-low outputs`, `Each output is the complement of its minterm: D<sub>j</sub> = m<sub>j</sub>′.`,
    `<p>An output is 0 only when its minterm is selected.</p>`],
   [`The gate`, `NAND of complements = OR of the minterms (DeMorgan); AND of complements = NOR = F′ of those minterms.`,
    `<p>NAND: F = m2 + m5 + m6</p><p><b>F = Σm(2, 5, 6)</b></p>`]
  ],
  answer: `<b>F = Σm(2, 5, 6)</b>`
 },
 {
  topic: `Residual on an 8-to-1 MUX`, ref: `Lecture 16 Review 4 — function on an 8-to-1 MUX (§4.11)`, slide: 8, difficulty: 2,
  question: `<p>F(A, B, C, D) = Σm(1, 2, 5, 6, 8, 11, 13, 14) on an 8-to-1 MUX with selects A, B, C. What is input I<sub>4</sub>?</p>${ENES246.block({"alt": "8-to-1 MUX with selects A, B, C; input I4 is to be found", "w": 300, "h": 276, "boxes": [{"x": 110, "y": 10, "w": 100, "h": 216, "title": "8-to-1", "sub": "MUX", "L": [{"p": "I_0", "x": ""}, {"p": "I_1", "x": ""}, {"p": "I_2", "x": ""}, {"p": "I_3", "x": ""}, {"p": "I_4", "x": "?"}, {"p": "I_5", "x": ""}, {"p": "I_6", "x": ""}, {"p": "I_7", "x": ""}], "B": [{"p": "S_2", "x": "A"}, {"p": "S_1", "x": "B"}, {"p": "S_0", "x": "C"}], "R": [{"p": "Y", "x": "F"}]}]})}`,
  choices: [`0`, `D′`, `1`, `D`],
  correct: ["B"],
  steps: [
   [`Rows with ABC = 100`, `Look at m(2j) and m(2j + 1).`,
    `<p>D = 0: m8 → 1; D = 1: m9 → 0</p>`],
   [`Residual`, ``,
    `<p><b>I<sub>4</sub> = D′</b> (all: D, D′, D, D′, D′, D, D, D′)</p>`]
  ],
  answer: `<b>I<sub>4</sub> = D′</b>`
 },
 {
  topic: `Adder-subtractor`, ref: `Lecture 16 Review 5 — adder-subtractor (§4.5)`, slide: 10, difficulty: 2,
  question: `<p>With M = 1 the circuit computes A − B for the unsigned numbers A = 1001, B = 0100. What are S and C4?</p>${ENES246.block({"alt": "4-bit adder-subtractor with M = 1: each B bit passes an XOR with M; M is also the carry in", "w": 420, "h": 170, "boxes": [{"x": 120, "y": 60, "w": 200, "h": 50, "title": "4-bit adder", "T": [{"p": "A", "x": "1001"}, {"p": "B ⊕ M", "x": "B = 0100"}], "B": [{"p": "S", "x": "S"}], "L": [{"p": "C_4", "x": "C4"}], "R": [{"p": "C_0", "x": "M = 1"}]}]})}`,
  choices: [`S = 0101, C4 = 1`, `S = 0100, C4 = 1`, `S = 0101, C4 = 0`, `S = 1101, C4 = 0`],
  correct: ["A"],
  steps: [
   [`XOR with M = 1 inverts B`, `B ⊕ 1 = B′; C0 = M = 1 adds the 1 of the 2's complement.`,
    `<p>1001 + 1011 + 1</p>`],
   [`Add`, ``,
    `<p>= 1 0101</p>`],
   [`Interpret`, `Unsigned: C4 = 1 means A ≥ B (no borrow); C4 = 0 means the result is negative, in 2's complement.`,
    `<p><b>S = 0101, C4 = 1</b>: 9 − 4 = 5</p>`]
  ],
  answer: `<b>S = 0101, C4 = 1</b>`
 },
 {
  topic: `BCD digit sum with a carry in`, ref: `Lecture 16 Review 6 — BCD with a carry in (§4.6)`, slide: 11, difficulty: 1,
  question: `<p>Add the BCD digits 6 and 5 with a carry in of 1. Give the result as two BCD digits (8 bits).</p>${ENES246.bits({"alt": "BCD digits 6 = 0110 and 5 = 0101 with carry in 1", "rows": [{"label": "6", "bits": "0110"}, {"label": "+ 5", "bits": "0101", "note": "+ carry 1"}, {"label": "BCD sum", "bits": "????????", "gaps": [4]}], "lw": 76})}`,
  input: {kind: "text", accept: ["0001 0010", "00010010"], label: "BCD result", placeholder: "xxxx xxxx"},
  steps: [
   [`Binary sum`, `Add as ordinary 4-bit binary numbers.`,
    `<p>0110 + 0101 + 1 = 01100 = 12</p>`],
   [`Correct?`, `If the sum exceeds 9 (or a carry occurs), add 6 = 0110 to skip the six unused codes.`,
    `<p>12 &gt; 9: add 0110 → 10010</p>`],
   [`BCD result`, ``,
    `<p><b>0001 0010</b> = 12</p>`]
  ],
  answer: `<b>0001 0010</b> (12)`
 },
 {
  topic: `Magnitude comparison`, ref: `Lecture 16 Review 8 — magnitude comparison (§4.8)`, slide: 13, difficulty: 2,
  question: `<p>The comparator forms x<sub>i</sub> = (A<sub>i</sub> ⊕ B<sub>i</sub>)′ and scans from the MSB. Which line is right?</p>${ENES246.bits({"alt": "A = 1100, B = 1010 and the equality bits x3..x0 to find", "rows": [{"label": "A", "bits": "1100", "top": ["3", "2", "1", "0"]}, {"label": "B", "bits": "1010"}, {"label": "x", "bits": "????"}], "lw": 30})}`,
  choices: [`x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 0110; A > B, decided at bit 2`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1001; A < B, decided at bit 2`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1001; A > B, decided at bit 2`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1001; A > B, decided at bit 1`],
  correct: ["C"],
  steps: [
   [`Equality bits`, `x<sub>i</sub> = 1 when the bits match.`,
    `<p>x = 1001</p>`],
   [`First difference from the MSB`, `(A &gt; B) = A3B3′ + x3A2B2′ + x3x2A1B1′ + x3x2x1A0B0′.`,
    `<p>Bit 2: A2 = 1, B2 = 0 → <b>A > B</b></p>`]
  ],
  answer: `<b>x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1001; A > B, decided at bit 2</b>`
 }
]);

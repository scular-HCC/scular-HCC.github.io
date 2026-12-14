/* Lecture 16, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(16, [
 {
  variantOf: "L16-8",
  question: `<p>Apply ABC = <span class="mono">000</span>. What are the outputs XYZ? Type three bits.</p>${ENES246.gates({"alt": "Circuit with NAND, NOR, XOR, OR and AND gates; outputs X, Y and Z", "inputs": ["A", "B", "C"], "gates": [{"id": "n", "t": "NAND", "in": ["A", "B"], "col": 1}, {"id": "o", "t": "NOR", "in": ["B", "C"], "col": 1}, {"id": "x", "t": "XOR", "in": ["n", "C"], "col": 2}, {"id": "y", "t": "OR", "in": ["n", "o"], "col": 2}, {"id": "z", "t": "AND", "in": ["x", "y"], "col": 3}], "outs": [{"from": "x", "name": "X"}, {"from": "y", "name": "Y"}, {"from": "z", "name": "Z"}]})}`,
  input: {kind: "text", accept: ["111"], label: "XYZ", placeholder: "3 bits"},
  steps: [
   [`First level`, `Evaluate the gates fed only by inputs.`,
    `<p>NAND(A, B) = 1; NOR(B, C) = 1</p>`],
   [`Second level`, ``,
    `<p>X = 1 ⊕ 0 = 1; Y = 1 + 1 = 1</p>`],
   [`Output`, ``,
    `<p>Z = X·Y = 1 → <b>XYZ = 111</b></p>`]
  ],
  answer: `<b>XYZ = 111</b>`
 },
 {
  variantOf: "L16-9",
  question: `<p>Design the circuit below: F = 1 when at least two adjacent inputs (xy or yz) are both 1. Give a minimal sum of products.</p>${ENES246.block({"alt": "Box with inputs x, y, z and output F", "w": 300, "h": 132, "boxes": [{"x": 90, "y": 10, "w": 120, "h": 112, "title": "F", "sub": "", "L": [{"p": "", "x": "x"}, {"p": "", "x": "y"}, {"p": "", "x": "z"}], "R": [{"p": "", "x": "F"}]}]})}`,
  input: {kind: "expr", vars: "xyz", m: [3, 6, 7], label: "F =", lits: 4},
  steps: [
   [`Truth table`, `List the rows where F = 1.`,
    `<table><tr><th>x</th><th>y</th><th>z</th><th>F</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td></tr></table>`],
   [`Map`, ``,
    `${ENES246.kmap("xyz", [3, 6, 7], [])}`],
   [`Simplify`, ``,
    `<p><b>F = xy + yz</b></p>`]
  ],
  answer: `<b>F = xy + yz</b>`
 },
 {
  variantOf: "L16-10",
  question: `<p>The decoder outputs are active-low. List the minterms of F.</p>${ENES246.block({"alt": "3-to-8 decoder with active-low outputs; D1, D4, D7 feed a AND gate whose output is F", "w": 420, "h": 226, "boxes": [{"x": 40, "y": 10, "w": 130, "h": 196, "title": "3-to-8", "sub": "decoder", "L": [{"p": "A_2", "x": "x"}, {"p": "A_1", "x": "y"}, {"p": "A_0", "x": "z"}], "R": [{"p": "D_0", "bub": true, "x": ""}, {"p": "D_1", "bub": true, "x": ""}, {"p": "D_2", "bub": true, "x": ""}, {"p": "D_3", "bub": true, "x": ""}, {"p": "D_4", "bub": true, "x": ""}, {"p": "D_5", "bub": true, "x": ""}, {"p": "D_6", "bub": true, "x": ""}, {"p": "D_7", "bub": true, "x": ""}]}], "wires": [[196, 53.55555555555556, 236, 53.55555555555556, 236, 83.0, 324, 83.0], [196, 118.88888888888889, 243, 118.88888888888889, 243, 98.0, 324, 98.0], [196, 184.22222222222223, 250, 184.22222222222223, 250, 113.0, 324, 113.0]], "gates": [{"id": "g", "in": ["", "", ""], "x": 320, "y": 98.0, "t": "AND"}], "text": [[380.0, 98.0, "F", "s"]]})}`,
  input: {kind: "text", accept: ["0, 2, 3, 5, 6", "Σm(0, 2, 3, 5, 6)", "(0, 2, 3, 5, 6)", "Σ(0, 2, 3, 5, 6)"], label: "Minterms of F", placeholder: "e.g. 1, 3"},
  steps: [
   [`Active-low outputs`, `Each output is the complement of its minterm: D<sub>j</sub> = m<sub>j</sub>′.`,
    `<p>An output is 0 only when its minterm is selected.</p>`],
   [`The gate`, `NAND of complements = OR of the minterms (DeMorgan); AND of complements = NOR = F′ of those minterms.`,
    `<p>AND: F = (m1 + m4 + m7)′</p><p><b>F = Σm(0, 2, 3, 5, 6)</b></p>`]
  ],
  answer: `<b>F = Σm(0, 2, 3, 5, 6)</b>`
 },
 {
  variantOf: "L16-11",
  question: `<p>F(A, B, C, D) = Σm(0, 3, 4, 9, 10, 14, 15) on an 8-to-1 MUX with selects A, B, C. What is input I<sub>7</sub>?</p>${ENES246.block({"alt": "8-to-1 MUX with selects A, B, C; input I7 is to be found", "w": 300, "h": 276, "boxes": [{"x": 110, "y": 10, "w": 100, "h": 216, "title": "8-to-1", "sub": "MUX", "L": [{"p": "I_0", "x": ""}, {"p": "I_1", "x": ""}, {"p": "I_2", "x": ""}, {"p": "I_3", "x": ""}, {"p": "I_4", "x": ""}, {"p": "I_5", "x": ""}, {"p": "I_6", "x": ""}, {"p": "I_7", "x": "?"}], "B": [{"p": "S_2", "x": "A"}, {"p": "S_1", "x": "B"}, {"p": "S_0", "x": "C"}], "R": [{"p": "Y", "x": "F"}]}]})}`,
  choices: [`0`, `D`, `D′`, `1`],
  correct: ["D"],
  steps: [
   [`Rows with ABC = 111`, `Look at m(2j) and m(2j + 1).`,
    `<p>D = 0: m14 → 1; D = 1: m15 → 1</p>`],
   [`Residual`, ``,
    `<p><b>I<sub>7</sub> = 1</b> (all: D′, D, D′, 0, D, D′, 0, 1)</p>`]
  ],
  answer: `<b>I<sub>7</sub> = 1</b>`
 },
 {
  variantOf: "L16-12",
  question: `<p>With M = 1 the circuit computes A − B for the unsigned numbers A = 0011, B = 1000. What are S and C4?</p>${ENES246.block({"alt": "4-bit adder-subtractor with M = 1: each B bit passes an XOR with M; M is also the carry in", "w": 420, "h": 170, "boxes": [{"x": 120, "y": 60, "w": 200, "h": 50, "title": "4-bit adder", "T": [{"p": "A", "x": "0011"}, {"p": "B ⊕ M", "x": "B = 1000"}], "B": [{"p": "S", "x": "S"}], "L": [{"p": "C_4", "x": "C4"}], "R": [{"p": "C_0", "x": "M = 1"}]}]})}`,
  choices: [`S = 1010, C4 = 0`, `S = 1011, C4 = 1`, `S = 1011, C4 = 0`, `S = 0011, C4 = 1`],
  correct: ["C"],
  steps: [
   [`XOR with M = 1 inverts B`, `B ⊕ 1 = B′; C0 = M = 1 adds the 1 of the 2's complement.`,
    `<p>0011 + 0111 + 1</p>`],
   [`Add`, ``,
    `<p>= 0 1011</p>`],
   [`Interpret`, `Unsigned: C4 = 1 means A ≥ B (no borrow); C4 = 0 means the result is negative, in 2's complement.`,
    `<p><b>S = 1011, C4 = 0</b>: 3 − 8 = -5</p>`]
  ],
  answer: `<b>S = 1011, C4 = 0</b>`
 },
 {
  variantOf: "L16-13",
  question: `<p>Add the BCD digits 4 and 3 with a carry in of 1. Give the result as two BCD digits (8 bits).</p>${ENES246.bits({"alt": "BCD digits 4 = 0100 and 3 = 0011 with carry in 1", "rows": [{"label": "4", "bits": "0100"}, {"label": "+ 3", "bits": "0011", "note": "+ carry 1"}, {"label": "BCD sum", "bits": "????????", "gaps": [4]}], "lw": 76})}`,
  input: {kind: "text", accept: ["0000 1000", "00001000"], label: "BCD result", placeholder: "xxxx xxxx"},
  steps: [
   [`Binary sum`, `Add as ordinary 4-bit binary numbers.`,
    `<p>0100 + 0011 + 1 = 01000 = 8</p>`],
   [`Correct?`, `If the sum exceeds 9 (or a carry occurs), add 6 = 0110 to skip the six unused codes.`,
    `<p>8 ≤ 9: no correction</p>`],
   [`BCD result`, ``,
    `<p><b>0000 1000</b> = 8</p>`]
  ],
  answer: `<b>0000 1000</b> (8)`
 },
 {
  variantOf: "L16-14",
  question: `<p>The comparator forms x<sub>i</sub> = (A<sub>i</sub> ⊕ B<sub>i</sub>)′ and scans from the MSB. Which line is right?</p>${ENES246.bits({"alt": "A = 0101, B = 1101 and the equality bits x3..x0 to find", "rows": [{"label": "A", "bits": "0101", "top": ["3", "2", "1", "0"]}, {"label": "B", "bits": "1101"}, {"label": "x", "bits": "????"}], "lw": 30})}`,
  choices: [`x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 0111; A < B, decided at bit 3`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1000; A < B, decided at bit 3`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 0111; A > B, decided at bit 3`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 0111; A < B, decided at bit 0`],
  correct: ["A"],
  steps: [
   [`Equality bits`, `x<sub>i</sub> = 1 when the bits match.`,
    `<p>x = 0111</p>`],
   [`First difference from the MSB`, `(A &gt; B) = A3B3′ + x3A2B2′ + x3x2A1B1′ + x3x2x1A0B0′.`,
    `<p>Bit 3: A3 = 0, B3 = 1 → <b>A < B</b></p>`]
  ],
  answer: `<b>x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 0111; A < B, decided at bit 3</b>`
 }
]);

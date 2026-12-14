/* Lecture 10, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(10, [
 {
  variantOf: "L10-8",
  question: `<p>Analyze the circuit: write <b>F1</b> as a minimal sum of products.</p>${ENES246.gates({"alt": "Two-output circuit: F1 from two XOR gates; F2 from an AND, an OR, an AND with C′ and a final OR", "inputs": ["A", "B", "C"], "gates": [{"id": "a", "t": "AND", "in": ["A", "B"], "col": 1}, {"id": "b", "t": "OR", "in": ["A", "B", "C"], "col": 1}, {"id": "x", "t": "XOR", "in": ["A", "B"], "col": 1}, {"id": "c", "t": "AND", "in": ["b", "C'"], "col": 2}, {"id": "d", "t": "XOR", "in": ["x", "C"], "col": 2}, {"id": "e", "t": "OR", "in": ["a", "c"], "col": 3}], "outs": [{"from": "d", "name": "F1"}, {"from": "e", "name": "F2"}]})}`,
  input: {kind: "expr", vars: "ABC", m: [1, 2, 4, 7], label: "F1 =", lits: 12},
  steps: [
   [`Label the internal nets`, `Write the function at each gate output, starting from the inputs.`,
    `<p>T = A ⊕ B; F1 = T ⊕ C = A ⊕ B ⊕ C</p>`],
   [`Truth table`, `Evaluate for all 8 inputs.`,
    `<p>F1 = Σm(1, 2, 4, 7)</p>`],
   [`Simplify`, ``,
    `<p><b>F1 = ABC + AB′C′ + A′BC′ + A′B′C</b></p>`]
  ],
  answer: `<b>F1 = ABC + AB′C′ + A′BC′ + A′B′C</b>`
 },
 {
  variantOf: "L10-9",
  question: `<p>Design the circuit below: F = 1 when the 3-bit input xyz, read as a binary number, is 2, 3 or 5. Give a minimal sum of products.</p>${ENES246.block({"alt": "Box with inputs x, y, z and output F", "w": 300, "h": 132, "boxes": [{"x": 90, "y": 10, "w": 120, "h": 112, "title": "F", "sub": "", "L": [{"p": "", "x": "x"}, {"p": "", "x": "y"}, {"p": "", "x": "z"}], "R": [{"p": "", "x": "F"}]}]})}`,
  input: {kind: "expr", vars: "xyz", m: [2, 3, 5], label: "F =", lits: 5},
  steps: [
   [`Truth table`, `List the rows where F = 1.`,
    `<table><tr><th>x</th><th>y</th><th>z</th><th>F</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td></tr></table>`],
   [`Map`, ``,
    `${ENES246.kmap("xyz", [2, 3, 5], [])}`],
   [`Simplify`, ``,
    `<p><b>F = xy′z + x′y</b></p>`]
  ],
  answer: `<b>F = xy′z + x′y</b>`
 },
 {
  variantOf: "L10-10",
  question: `<p>The converter takes a BCD digit ABCD and outputs its excess-3 code wxyz. Find a minimal SOP for output <b>x</b> (codes 10–15 are don't cares).</p>${ENES246.block({"alt": "BCD to excess-3 converter: inputs A, B, C, D; outputs w, x, y, z", "w": 300, "h": 158, "boxes": [{"x": 90, "y": 10, "w": 120, "h": 138, "title": "BCD → XS-3", "sub": "", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}, {"p": "", "x": "D"}], "R": [{"p": "", "x": "w"}, {"p": "", "x": "x"}, {"p": "", "x": "y"}, {"p": "", "x": "z"}]}]})}`,
  input: {kind: "expr", vars: "ABCD", m: [1, 2, 3, 4, 9], label: "x =", dc: [10, 11, 12, 13, 14, 15], lits: 7},
  steps: [
   [`Table`, `Excess-3 = digit + 3.`,
    `<table><tr><th>digit</th><th>ABCD</th><th>wxyz</th></tr><tr><td>0</td><td>0000</td><td>0011</td></tr><tr><td>1</td><td>0001</td><td>0100</td></tr><tr><td>2</td><td>0010</td><td>0101</td></tr><tr><td>3</td><td>0011</td><td>0110</td></tr><tr><td>4</td><td>0100</td><td>0111</td></tr><tr><td>5</td><td>0101</td><td>1000</td></tr><tr><td>6</td><td>0110</td><td>1001</td></tr><tr><td>7</td><td>0111</td><td>1010</td></tr><tr><td>8</td><td>1000</td><td>1011</td></tr><tr><td>9</td><td>1001</td><td>1100</td></tr></table>`],
   [`Map the bit`, `x = Σm(1, 2, 3, 4, 9) with d = Σ(10–15).`,
    `${ENES246.kmap("ABCD", [1, 2, 3, 4, 9], [10, 11, 12, 13, 14, 15])}`],
   [`Read the groups`, ``,
    `<p><b>x = BC′D′ + B′C + B′D</b></p>`]
  ],
  answer: `<b>x = BC′D′ + B′C + B′D</b>`
 },
 {
  variantOf: "L10-11",
  question: `<p>A BCD digit ABCD drives the seven-segment display below (6 has its tail a, 9 has its tail d; 7 lights a, b, c). Find a minimal SOP for segment <b>e</b>.</p>${ENES246.block({"alt": "Seven-segment display with segments a (top), b (upper right), c (lower right), d (bottom), e (lower left), f (upper left), g (middle)", "w": 150, "h": 150, "boxes": [], "wires": [[40, 14, 100, 14], [100, 14, 100, 70], [100, 70, 100, 126], [40, 126, 100, 126], [40, 70, 40, 126], [40, 14, 40, 70], [40, 70, 100, 70]], "text": [[70.0, 6, "a"], [110, 42.0, "b"], [110, 98.0, "c"], [70.0, 138, "d"], [30, 98.0, "e"], [30, 42.0, "f"], [70.0, 61, "g"]]})}`,
  input: {kind: "expr", vars: "ABCD", m: [0, 2, 6, 8], label: "e =", dc: [10, 11, 12, 13, 14, 15], lits: 4},
  steps: [
   [`Which digits light the segment?`, `Sketch each digit 0–9.`,
    `<p>e is on for 0, 2, 6, 8</p>`],
   [`Map with don't cares`, `Codes 10–15 never occur.`,
    `${ENES246.kmap("ABCD", [0, 2, 6, 8], [10, 11, 12, 13, 14, 15])}`],
   [`Read the groups`, ``,
    `<p><b>e = B′D′ + CD′</b></p>`]
  ],
  answer: `<b>e = B′D′ + CD′</b>`
 },
 {
  variantOf: "L10-12",
  question: `<p>The converter turns a 4-bit Gray code G3G2G1G0 (inputs A, B, C, D = G3, G2, G1, G0) into binary B3B2B1B0. Write <b>B0</b> as an expression in A, B, C, D (XOR allowed: type ^).</p>${ENES246.block({"alt": "Gray to binary converter: inputs A=G3, B=G2, C=G1, D=G0; outputs B3, B2, B1, B0", "w": 300, "h": 158, "boxes": [{"x": 90, "y": 10, "w": 120, "h": 138, "title": "Gray → binary", "sub": "", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}, {"p": "", "x": "D"}], "R": [{"p": "", "x": "B3"}, {"p": "", "x": "B2"}, {"p": "", "x": "B1"}, {"p": "", "x": "B0"}]}]})}`,
  input: {kind: "expr", vars: "ABCD", m: [1, 2, 4, 7, 8, 11, 13, 14], label: "B0 ="},
  steps: [
   [`Rule`, `Each binary bit is the XOR of the Gray bits from the MSB down to that position.`,
    `<p>B0 = G3 ⊕ G2 ⊕ G1 ⊕ G0</p>`],
   [`Map check`, `XOR functions give a checkerboard; they cannot be grouped.`,
    `${ENES246.kmap("ABCD", [1, 2, 4, 7, 8, 11, 13, 14], [])}`],
   [`Answer`, ``,
    `<p><b>B0 = A ⊕ B ⊕ C ⊕ D</b></p>`]
  ],
  answer: `<b>B0 = A ⊕ B ⊕ C ⊕ D</b>`
 },
 {
  variantOf: "L10-13",
  question: `<p>The circuit outputs P = (xyz + 1) mod 8, with x the MSB. Find a minimal SOP for output <b>P2</b>.</p>${ENES246.block({"alt": "Incrementer: inputs x, y, z; outputs P2, P1, P0", "w": 300, "h": 132, "boxes": [{"x": 90, "y": 10, "w": 120, "h": 112, "title": "+1 mod 8", "sub": "", "L": [{"p": "", "x": "x"}, {"p": "", "x": "y"}, {"p": "", "x": "z"}], "R": [{"p": "", "x": "P2"}, {"p": "", "x": "P1"}, {"p": "", "x": "P0"}]}]})}`,
  input: {kind: "expr", vars: "xyz", m: [3, 4, 5, 6], label: "P2 =", lits: 7},
  steps: [
   [`Truth table`, `Add 1; 7 + 1 wraps to 0.`,
    `<table><tr><th>xyz</th><th>P</th></tr><tr><td>000</td><td>001</td></tr><tr><td>001</td><td>010</td></tr><tr><td>010</td><td>011</td></tr><tr><td>011</td><td>100</td></tr><tr><td>100</td><td>101</td></tr><tr><td>101</td><td>110</td></tr><tr><td>110</td><td>111</td></tr><tr><td>111</td><td>000</td></tr></table>`],
   [`Map`, ``,
    `${ENES246.kmap("xyz", [3, 4, 5, 6], [])}`],
   [`Simplify`, ``,
    `<p><b>P2 = xy′ + xz′ + x′yz</b></p>`]
  ],
  answer: `<b>P2 = xy′ + xz′ + x′yz</b>`
 },
 {
  variantOf: "L10-14",
  question: `<p>Apply ABC = <span class="mono">110</span>. What are the outputs XYZ? Type three bits.</p>${ENES246.gates({"alt": "Circuit with NAND, NOR, XOR, OR and AND gates; outputs X, Y and Z", "inputs": ["A", "B", "C"], "gates": [{"id": "n", "t": "NAND", "in": ["A", "B"], "col": 1}, {"id": "o", "t": "NOR", "in": ["B", "C"], "col": 1}, {"id": "x", "t": "XOR", "in": ["n", "C"], "col": 2}, {"id": "y", "t": "OR", "in": ["n", "o"], "col": 2}, {"id": "z", "t": "AND", "in": ["x", "y"], "col": 3}], "outs": [{"from": "x", "name": "X"}, {"from": "y", "name": "Y"}, {"from": "z", "name": "Z"}]})}`,
  input: {kind: "text", accept: ["000"], label: "XYZ", placeholder: "3 bits"},
  steps: [
   [`First level`, `Evaluate the gates fed only by inputs.`,
    `<p>NAND(A, B) = 0; NOR(B, C) = 0</p>`],
   [`Second level`, ``,
    `<p>X = 0 ⊕ 0 = 0; Y = 0 + 0 = 0</p>`],
   [`Output`, ``,
    `<p>Z = X·Y = 0 → <b>XYZ = 000</b></p>`]
  ],
  answer: `<b>XYZ = 000</b>`
 }
]);

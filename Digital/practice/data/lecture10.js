/* Lecture 10 practice problems: Combinational Analysis and Design (Mano & Ciletti §4.1–4.4). */
ENES246.addQuestions(10, [
 {
  topic: `Combinational or sequential?`, ref: `Lecture 10 §4.1–4.2 — combinational versus sequential`, slide: 4, difficulty: 1,
  question: `<p>Which circuits are <b>combinational</b>?</p>`,
  multi: true,
  choices: [`A 4-bit adder`, `A 3-to-8 decoder`, `A 4-bit counter`, `A shift register`],
  correct: ["A", "B"],
  steps: [
   [`Definition`, `Combinational: outputs depend only on the present inputs. Sequential: outputs also depend on stored state.`, `<p>Ask: does the circuit need memory?</p>`],
   [`Adder and decoder`, `Same inputs always give the same outputs.`, `<p>Combinational ✔</p>`],
   [`Counter and shift register`, `Their next output depends on what they hold now.`, `<p>Both contain flip-flops: sequential ✗</p>`]
  ],
  answer: `<b>A and B</b>`
 },
 {
  topic: `Analyze a circuit`, ref: `Lecture 10 §4.3 — Example 1, analyze this circuit`, slide: 6, difficulty: 2,
  question: `<p>Gate T1 = A′B (an AND with A inverted), gate T2 = BC (AND), and F = T1 + T2 (OR). Write F as a sum of minterms of (A, B, C).</p>`,
  choices: [`Σm(2, 3, 7)`, `Σm(2, 3, 6, 7)`, `Σm(3, 6, 7)`, `Σm(1, 3, 7)`],
  correct: ["A"],
  steps: [
   [`Label gate outputs`, `Write each gate output in terms of the inputs.`, `<p>T1 = A′B, T2 = BC, F = A′B + BC</p>`],
   [`Expand to minterms`, `A′B = 01x; BC = x11.`, `<p>A′B → 010, 011 = 2, 3; BC → 011, 111 = 3, 7</p>`],
   [`Combine`, `List each once.`, `<p>F = Σm(2, 3, 7)</p>`]
  ],
  answer: `<b>F = Σm(2, 3, 7)</b>`
 },
 {
  topic: `A majority circuit`, ref: `Lecture 10 §4.4 — Example 2, a majority circuit`, slide: 12, difficulty: 1,
  question: `<p>Design a 3-input <b>majority</b> function F(A,B,C): F = 1 when two or more inputs are 1. Give the minimal SOP.</p>`,
  input: { kind: "expr", vars: "ABC", m: [3, 5, 6, 7], lits: 6, label: "Minimal SOP for F" },
  steps: [
   [`Truth table`, `Rows with two or more 1s.`, `<p>011, 101, 110, 111 → F = Σm(3, 5, 6, 7)</p>`],
   [`Map`, `Each pair shares m<sub>7</sub>.`, `<p>{3,7}: BC, {5,7}: AC, {6,7}: AB</p>`],
   [`Write F`, ``, `<p>F = AB + AC + BC (this is also the full-adder carry).</p>`]
  ],
  answer: `<b>F = AB + AC + BC</b>`
 },
 {
  topic: `BCD to excess-3: bit y`, ref: `Lecture 10 §4.4 — Example 3, BCD to excess-3`, slide: 14, difficulty: 3,
  question: `<p>A BCD-to-excess-3 converter has inputs ABCD (BCD digit) and outputs wxyz = digit + 3. Inputs 10–15 are don't cares. Find the minimal SOP for output <b>y</b>.</p>`,
  input: { kind: "expr", vars: "ABCD", m: [0, 3, 4, 7, 8], dc: [10, 11, 12, 13, 14, 15], lits: 4, label: "Minimal SOP for y" },
  steps: [
   [`Truth table column y`, `Excess-3 codes: 0→0011, 1→0100, 2→0101, 3→0110, 4→0111, 5→1000, 6→1001, 7→1010, 8→1011, 9→1100.`,
    `<p>y (third bit) is 1 for digits 0, 3, 4, 7, 8.</p>`],
   [`Map with don't cares`, `Place 1s at 0, 3, 4, 7, 8 and X at 10–15.`, `<p>0, 4, 8, 12 (C′D′) and 3, 7, 11, 15 (CD).</p>`],
   [`Write y`, `What is CD + C′D′?`, `<p>y = CD + C′D′ = (C ⊕ D)′</p>`]
  ],
  answer: `<b>y = CD + C′D′</b>`
 },
 {
  topic: `BCD to excess-3: bit z`, ref: `Lecture 10 §4.4 — Example 3, reading the maps`, slide: 15, difficulty: 1,
  question: `<p>For the same BCD-to-excess-3 converter, what is the minimal expression for the LSB <b>z</b>?</p>`,
  input: { kind: "expr", vars: "ABCD", m: [0, 2, 4, 6, 8], dc: [10, 11, 12, 13, 14, 15], lits: 1, label: "Minimal expression for z" },
  steps: [
   [`Adding 3`, `Adding 011 flips the LSB: odd + 3 is even.`, `<p>z = 1 for digits 0, 2, 4, 6, 8 (even inputs).</p>`],
   [`Map`, `All even minterms have D = 0.`, `<p>0, 2, 4, 6, 8 with Xs at 10, 12, 14 → D′</p>`],
   [`Write z`, ``, `<p>z = D′</p>`]
  ],
  answer: `<b>z = D′</b>`
 },
 {
  topic: `Seven-segment segment a`, ref: `Lecture 10 §4.4 — Example 4, seven-segment segment a`, slide: 17, difficulty: 3,
  question: `<p>Segment <b>a</b> (top bar) of a seven-segment display is ON for BCD digits 0, 2, 3, 5, 6, 7, 8, 9 and OFF for 1 and 4. Inputs 10–15 are don't cares. Find the minimal SOP for a(A,B,C,D).</p>`,
  input: { kind: "expr", vars: "ABCD", m: [0, 2, 3, 5, 6, 7, 8, 9], dc: [10, 11, 12, 13, 14, 15], lits: 6, label: "Minimal SOP for a" },
  steps: [
   [`Place 1s and Xs`, `1 at 0, 2, 3, 5, 6, 7, 8, 9; X at 10–15; 0 at 1 and 4.`, ENES246.kmap("ABCD", [0, 2, 3, 5, 6, 7, 8, 9], [10, 11, 12, 13, 14, 15])],
   [`Big groups`, `Use the don't cares.`, `<p>A (8–15); C (2, 3, 6, 7, 10, 11, 14, 15).</p>`],
   [`Cover 0 and 5`, `m<sub>0</sub>: corners. m<sub>5</sub>: centre square.`, `<p>B′D′ (0, 2, 8, 10); BD (5, 7, 13, 15).</p>`],
   [`Write a`, ``, `<p>a = A + C + BD + B′D′</p>`]
  ],
  answer: `<b>a = A + C + BD + B′D′</b>`
 },
 {
  topic: `Binary to Gray converter`, ref: `Lecture 10 §4.4 — Your turn 2, binary to Gray`, slide: 18, difficulty: 2,
  question: `<p>A 4-bit binary-to-Gray converter has inputs B<sub>3</sub>B<sub>2</sub>B<sub>1</sub>B<sub>0</sub>. Which set of equations is correct?</p>`,
  choices: [`G<sub>3</sub> = B<sub>3</sub>, G<sub>2</sub> = G<sub>3</sub> ⊕ B<sub>2</sub>, G<sub>1</sub> = G<sub>2</sub> ⊕ B<sub>1</sub>, G<sub>0</sub> = G<sub>1</sub> ⊕ B<sub>0</sub>`,
            `G<sub>3</sub> = B<sub>3</sub>, G<sub>2</sub> = B<sub>3</sub> ⊕ B<sub>2</sub>, G<sub>1</sub> = B<sub>2</sub> ⊕ B<sub>1</sub>, G<sub>0</sub> = B<sub>1</sub> ⊕ B<sub>0</sub>`,
            `G<sub>i</sub> = B<sub>i</sub>′ for every i`,
            `G<sub>3</sub> = B<sub>0</sub>, G<sub>2</sub> = B<sub>1</sub>, G<sub>1</sub> = B<sub>2</sub>, G<sub>0</sub> = B<sub>3</sub>`],
  correct: ["B"],
  steps: [
   [`From the maps`, `Map G<sub>2</sub> over B<sub>3</sub>B<sub>2</sub>: it is a checkerboard pair.`, `<p>G<sub>2</sub> = B<sub>3</sub>′B<sub>2</sub> + B<sub>3</sub>B<sub>2</sub>′ = B<sub>3</sub> ⊕ B<sub>2</sub></p>`],
   [`Pattern`, `Each Gray bit compares two neighbouring binary bits.`, `<p>G<sub>i</sub> = B<sub>i+1</sub> ⊕ B<sub>i</sub>; G<sub>3</sub> = B<sub>3</sub>.</p>`],
   [`Trap`, `Choice A chains each Gray output into the next XOR. Is that the binary-to-Gray rule?`, `<p>No: G<sub>i</sub> uses two BINARY bits. Chaining belongs to the Gray-to-binary direction. The converter is three XOR gates and a wire.</p>`]
  ],
  answer: `<b>B</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Analyze a two-output circuit`, ref: `Lecture 10 §4.3 — Example 1 and Your turn 1, analyze this circuit`, slide: 8, difficulty: 2,
  question: `<p>Analyze the circuit: write <b>F2</b> as a minimal sum of products.</p>${ENES246.gates({"alt": "Two-output circuit: F1 from two XOR gates; F2 from an AND, an OR, an AND with C′ and a final OR", "inputs": ["A", "B", "C"], "gates": [{"id": "a", "t": "AND", "in": ["A", "B"], "col": 1}, {"id": "b", "t": "OR", "in": ["A", "B", "C"], "col": 1}, {"id": "x", "t": "XOR", "in": ["A", "B"], "col": 1}, {"id": "c", "t": "AND", "in": ["b", "C'"], "col": 2}, {"id": "d", "t": "XOR", "in": ["x", "C"], "col": 2}, {"id": "e", "t": "OR", "in": ["a", "c"], "col": 3}], "outs": [{"from": "d", "name": "F1"}, {"from": "e", "name": "F2"}]})}`,
  input: {kind: "expr", vars: "ABC", m: [2, 4, 6, 7], label: "F2 =", lits: 6},
  steps: [
   [`Label the internal nets`, `Write the function at each gate output, starting from the inputs.`,
    `<p>T1 = AB; T2 = A + B + C; T3 = T2·C′; F2 = T1 + T3 = AB + AC′ + BC′</p>`],
   [`Truth table`, `Evaluate for all 8 inputs.`,
    `<p>F2 = Σm(2, 4, 6, 7)</p>`],
   [`Simplify`, ``,
    `<p><b>F2 = AB + AC′ + BC′</b></p>`]
  ],
  answer: `<b>F2 = AB + AC′ + BC′</b>`
 },
 {
  topic: `Design from a word statement`, ref: `Lecture 10 §4.4 — the design procedure; Example 2, a majority circuit`, slide: 11, difficulty: 2,
  question: `<p>Design the circuit below: F = 1 when exactly two of the three inputs are 1. Give a minimal sum of products.</p>${ENES246.block({"alt": "Box with inputs x, y, z and output F", "w": 300, "h": 132, "boxes": [{"x": 90, "y": 10, "w": 120, "h": 112, "title": "F", "sub": "", "L": [{"p": "", "x": "x"}, {"p": "", "x": "y"}, {"p": "", "x": "z"}], "R": [{"p": "", "x": "F"}]}]})}`,
  input: {kind: "expr", vars: "xyz", m: [3, 5, 6], label: "F =", lits: 9},
  steps: [
   [`Truth table`, `List the rows where F = 1.`,
    `<table><tr><th>x</th><th>y</th><th>z</th><th>F</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td></tr></table>`],
   [`Map`, ``,
    `${ENES246.kmap("xyz", [3, 5, 6], [])}`],
   [`Simplify`, ``,
    `<p><b>F = xyz′ + xy′z + x′yz</b></p>`]
  ],
  answer: `<b>F = xyz′ + xy′z + x′yz</b>`
 },
 {
  topic: `BCD to excess-3: the upper bits`, ref: `Lecture 10 §4.4 — Example 3, four maps`, slide: 14, difficulty: 2,
  question: `<p>The converter takes a BCD digit ABCD and outputs its excess-3 code wxyz. Find a minimal SOP for output <b>w</b> (codes 10–15 are don't cares).</p>${ENES246.block({"alt": "BCD to excess-3 converter: inputs A, B, C, D; outputs w, x, y, z", "w": 300, "h": 158, "boxes": [{"x": 90, "y": 10, "w": 120, "h": 138, "title": "BCD → XS-3", "sub": "", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}, {"p": "", "x": "D"}], "R": [{"p": "", "x": "w"}, {"p": "", "x": "x"}, {"p": "", "x": "y"}, {"p": "", "x": "z"}]}]})}`,
  input: {kind: "expr", vars: "ABCD", m: [5, 6, 7, 8, 9], label: "w =", dc: [10, 11, 12, 13, 14, 15], lits: 5},
  steps: [
   [`Table`, `Excess-3 = digit + 3.`,
    `<table><tr><th>digit</th><th>ABCD</th><th>wxyz</th></tr><tr><td>0</td><td>0000</td><td>0011</td></tr><tr><td>1</td><td>0001</td><td>0100</td></tr><tr><td>2</td><td>0010</td><td>0101</td></tr><tr><td>3</td><td>0011</td><td>0110</td></tr><tr><td>4</td><td>0100</td><td>0111</td></tr><tr><td>5</td><td>0101</td><td>1000</td></tr><tr><td>6</td><td>0110</td><td>1001</td></tr><tr><td>7</td><td>0111</td><td>1010</td></tr><tr><td>8</td><td>1000</td><td>1011</td></tr><tr><td>9</td><td>1001</td><td>1100</td></tr></table>`],
   [`Map the bit`, `w = Σm(5, 6, 7, 8, 9) with d = Σ(10–15).`,
    `${ENES246.kmap("ABCD", [5, 6, 7, 8, 9], [10, 11, 12, 13, 14, 15])}`],
   [`Read the groups`, ``,
    `<p><b>w = A + BC + BD</b></p>`]
  ],
  answer: `<b>w = A + BC + BD</b>`
 },
 {
  topic: `A seven-segment segment`, ref: `Lecture 10 §4.4 — Example 4, seven-segment segment a`, slide: 17, difficulty: 3,
  question: `<p>A BCD digit ABCD drives the seven-segment display below (6 has its tail a, 9 has its tail d; 7 lights a, b, c). Find a minimal SOP for segment <b>g</b>.</p>${ENES246.block({"alt": "Seven-segment display with segments a (top), b (upper right), c (lower right), d (bottom), e (lower left), f (upper left), g (middle)", "w": 150, "h": 150, "boxes": [], "wires": [[40, 14, 100, 14], [100, 14, 100, 70], [100, 70, 100, 126], [40, 126, 100, 126], [40, 70, 40, 126], [40, 14, 40, 70], [40, 70, 100, 70]], "text": [[70.0, 6, "a"], [110, 42.0, "b"], [110, 98.0, "c"], [70.0, 138, "d"], [30, 98.0, "e"], [30, 42.0, "f"], [70.0, 61, "g"]]})}`,
  input: {kind: "expr", vars: "ABCD", m: [2, 3, 4, 5, 6, 8, 9], label: "g =", dc: [10, 11, 12, 13, 14, 15], lits: 7},
  steps: [
   [`Which digits light the segment?`, `Sketch each digit 0–9.`,
    `<p>g is on for 2, 3, 4, 5, 6, 8, 9</p>`],
   [`Map with don't cares`, `Codes 10–15 never occur.`,
    `${ENES246.kmap("ABCD", [2, 3, 4, 5, 6, 8, 9], [10, 11, 12, 13, 14, 15])}`],
   [`Read the groups`, ``,
    `<p><b>g = A + BC′ + B′C + CD′</b></p>`]
  ],
  answer: `<b>g = A + BC′ + B′C + CD′</b>`
 },
 {
  topic: `Gray to binary converter`, ref: `Lecture 10 §4.4 — Your turn 2, binary to Gray (the reverse direction)`, slide: 18, difficulty: 2,
  question: `<p>The converter turns a 4-bit Gray code G3G2G1G0 (inputs A, B, C, D = G3, G2, G1, G0) into binary B3B2B1B0. Write <b>B1</b> as an expression in A, B, C, D (XOR allowed: type ^).</p>${ENES246.block({"alt": "Gray to binary converter: inputs A=G3, B=G2, C=G1, D=G0; outputs B3, B2, B1, B0", "w": 300, "h": 158, "boxes": [{"x": 90, "y": 10, "w": 120, "h": 138, "title": "Gray → binary", "sub": "", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}, {"p": "", "x": "D"}], "R": [{"p": "", "x": "B3"}, {"p": "", "x": "B2"}, {"p": "", "x": "B1"}, {"p": "", "x": "B0"}]}]})}`,
  input: {kind: "expr", vars: "ABCD", m: [2, 3, 4, 5, 8, 9, 14, 15], label: "B1 ="},
  steps: [
   [`Rule`, `Each binary bit is the XOR of the Gray bits from the MSB down to that position.`,
    `<p>B1 = G3 ⊕ G2 ⊕ G1</p>`],
   [`Map check`, `XOR functions give a checkerboard; they cannot be grouped.`,
    `${ENES246.kmap("ABCD", [2, 3, 4, 5, 8, 9, 14, 15], [])}`],
   [`Answer`, ``,
    `<p><b>B1 = A ⊕ B ⊕ C</b></p>`]
  ],
  answer: `<b>B1 = A ⊕ B ⊕ C</b>`
 },
 {
  topic: `A 3-bit incrementer`, ref: `Lecture 10 §4.4 — the design procedure (code converter)`, slide: 11, difficulty: 2,
  question: `<p>The circuit outputs P = (xyz + 1) mod 8, with x the MSB. Find a minimal SOP for output <b>P1</b>.</p>${ENES246.block({"alt": "Incrementer: inputs x, y, z; outputs P2, P1, P0", "w": 300, "h": 132, "boxes": [{"x": 90, "y": 10, "w": 120, "h": 112, "title": "+1 mod 8", "sub": "", "L": [{"p": "", "x": "x"}, {"p": "", "x": "y"}, {"p": "", "x": "z"}], "R": [{"p": "", "x": "P2"}, {"p": "", "x": "P1"}, {"p": "", "x": "P0"}]}]})}`,
  input: {kind: "expr", vars: "xyz", m: [1, 2, 5, 6], label: "P1 =", lits: 4},
  steps: [
   [`Truth table`, `Add 1; 7 + 1 wraps to 0.`,
    `<table><tr><th>xyz</th><th>P</th></tr><tr><td>000</td><td>001</td></tr><tr><td>001</td><td>010</td></tr><tr><td>010</td><td>011</td></tr><tr><td>011</td><td>100</td></tr><tr><td>100</td><td>101</td></tr><tr><td>101</td><td>110</td></tr><tr><td>110</td><td>111</td></tr><tr><td>111</td><td>000</td></tr></table>`],
   [`Map`, ``,
    `${ENES246.kmap("xyz", [1, 2, 5, 6], [])}`],
   [`Simplify`, ``,
    `<p><b>P1 = yz′ + y′z</b></p>`]
  ],
  answer: `<b>P1 = yz′ + y′z</b>`
 },
 {
  topic: `Outputs for one input combination`, ref: `Lecture 10 §4.3 — the analysis procedure`, slide: 5, difficulty: 1,
  question: `<p>Apply ABC = <span class="mono">101</span>. What are the outputs XYZ? Type three bits.</p>${ENES246.gates({"alt": "Circuit with NAND, NOR, XOR, OR and AND gates; outputs X, Y and Z", "inputs": ["A", "B", "C"], "gates": [{"id": "n", "t": "NAND", "in": ["A", "B"], "col": 1}, {"id": "o", "t": "NOR", "in": ["B", "C"], "col": 1}, {"id": "x", "t": "XOR", "in": ["n", "C"], "col": 2}, {"id": "y", "t": "OR", "in": ["n", "o"], "col": 2}, {"id": "z", "t": "AND", "in": ["x", "y"], "col": 3}], "outs": [{"from": "x", "name": "X"}, {"from": "y", "name": "Y"}, {"from": "z", "name": "Z"}]})}`,
  input: {kind: "text", accept: ["010"], label: "XYZ", placeholder: "3 bits"},
  steps: [
   [`First level`, `Evaluate the gates fed only by inputs.`,
    `<p>NAND(A, B) = 1; NOR(B, C) = 0</p>`],
   [`Second level`, ``,
    `<p>X = 1 ⊕ 1 = 0; Y = 1 + 0 = 1</p>`],
   [`Output`, ``,
    `<p>Z = X·Y = 0 → <b>XYZ = 010</b></p>`]
  ],
  answer: `<b>XYZ = 010</b>`
 }
]);

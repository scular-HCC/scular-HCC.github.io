/* Lecture 4, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(4, [
 {
  variantOf: "L04-8",
  question: `<p>Write F = B′C′ + AC (the circuit below) as a sum of minterms. List the minterm numbers.</p>${ENES246.gates({"alt": "AND-OR circuit for F = B′C′ + AC", "inputs": ["A", "B", "C"], "gates": [{"id": "a0", "t": "AND", "in": ["B'", "C'"], "col": 1}, {"id": "a1", "t": "AND", "in": ["A", "C"], "col": 1}, {"id": "o", "t": "OR", "in": ["a0", "a1"], "col": 2}], "outs": [{"from": "o", "name": "F"}], "rails": true})}`,
  input: {kind: "text", accept: ["0, 4, 5, 7", "Σm(0, 4, 5, 7)", "(0, 4, 5, 7)", "Σ(0, 4, 5, 7)"], label: "Minterms", placeholder: "e.g. 1, 3, 5"},
  steps: [
   [`Expand each term`, `A product missing a variable X covers both X = 0 and X = 1.`,
    `<p>B′C′ covers 000, 100 = m0, m4<br>AC covers 101, 111 = m5, m7</p>`],
   [`Collect`, `Remove duplicates and sort.`,
    `<p><b>F = Σm(0, 4, 5, 7)</b></p>`]
  ],
  answer: `<b>F = Σm(0, 4, 5, 7)</b>`
 },
 {
  variantOf: "L04-9",
  question: `<p>F(A, B, C) = Σm(1, 2, 5, 7), mapped below. Write F as a <b>product of maxterms</b>: list the maxterm numbers.</p><div class="ckt-row">${ENES246.kmap("ABC", [1, 2, 5, 7], [])}</div>`,
  input: {kind: "text", accept: ["0, 3, 4, 6", "ΠM(0, 3, 4, 6)", "(0, 3, 4, 6)", "Π(0, 3, 4, 6)"], label: "Maxterms", placeholder: "e.g. 1, 4, 5"},
  steps: [
   [`F′ collects the missing minterms`, `F′ = 1 exactly where F = 0.`,
    `<p>F′ = Σm(0, 3, 4, 6)</p>`],
   [`Complement with DeMorgan`, `(m<sub>j</sub>)′ = M<sub>j</sub>, so the same numbers become maxterms.`,
    `<p><b>F = ΠM(0, 3, 4, 6)</b></p>`]
  ],
  answer: `<b>F = ΠM(0, 3, 4, 6)</b>`
 },
 {
  variantOf: "L04-10",
  question: `<p>Expand F = B′ + C over the variables A, B, C into a product of maxterms. List the maxterm numbers.</p>${ENES246.gates({"alt": "One OR gate with inputs B′, C: F = B′ + C", "inputs": ["A", "B", "C"], "gates": [{"id": "o", "t": "OR", "in": ["B'", "C"], "col": 1}], "outs": [{"from": "o", "name": "F"}]})}`,
  input: {kind: "text", accept: ["2, 6", "ΠM(2, 6)", "(2, 6)", "Π(2, 6)"], label: "Maxterms", placeholder: "e.g. 0, 2"},
  steps: [
   [`Add the missing variable as XX′`, `The sum lacks A: x + AA′ = (x + A)(x + A′).`,
    `<p>B′ + C = (B′ + C + A)(B′ + C + A′)</p>`],
   [`Number each maxterm`, `In a maxterm a true literal is 0 and a complemented literal is 1.`,
    `<p>F is 0 at 010, 110</p>`],
   [`Result`, ``,
    `<p><b>F = ΠM(2, 6)</b></p>`]
  ],
  answer: `<b>F = ΠM(2, 6)</b>`
 },
 {
  variantOf: "L04-11",
  question: `<p>How many gate levels does this circuit have on its longest path, and what is its two-level sum-of-products form?</p>${ENES246.gates({"alt": "Multilevel circuit for F = (A + B)C + D", "inputs": ["A", "B", "C", "D"], "gates": [{"id": "o", "t": "OR", "in": ["A", "B"], "col": 1}, {"id": "a", "t": "AND", "in": ["o", "C"], "col": 2}, {"id": "f", "t": "OR", "in": ["a", "D"], "col": 3}], "outs": [{"from": "f", "name": "F"}]})}`,
  choices: [`3 levels; AC + BC + D`, `2 levels; AC + BC + D`, `3 levels; ABC + D`, `2 levels; A + BC + D`],
  correct: ["A"],
  steps: [
   [`Longest path`, `Count the gates from an input to F along the longest route.`,
    `<p>F = (A + B)C + D: OR → AND → OR = 3 levels (delay 3t)</p>`],
   [`Distribute`, `x(y + z) = xy + xz.`,
    `<p>F = AC + BC + D: every path is AND → OR = 2 levels</p>`]
  ],
  answer: `<b>3 levels; AC + BC + D</b>`
 },
 {
  variantOf: "L04-12",
  question: `<p>A two-input gate gives the output F shown for inputs x and y. Which gate is it?</p>${ENES246.timing({"alt": "Inputs x = 00110011, y = 01010101 and output F = 10011001", "signals": [{"name": "x", "v": "00110011"}, {"name": "y", "v": "01010101"}, {"name": "F", "v": "10011001"}], "unit": 32})}`,
  choices: [`NAND`, `XNOR`, `XOR`, `NOR`],
  correct: ["B"],
  steps: [
   [`Build the truth table`, `Read one column per interval.`,
    `<table><tr><th>x</th><th>y</th><th>F</th></tr><tr><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td></tr></table>`],
   [`Match`, `NOR is 1 only for 00; XNOR is 1 when the inputs are equal.`,
    `<p><b>XNOR</b></p>`]
  ],
  answer: `<b>XNOR</b>`
 },
 {
  variantOf: "L04-13",
  question: `<p>Write F for this circuit as a simplified sum of products.</p>${ENES246.gates({"alt": "Circuit of two first-level NAND gates feeding a NAND gate", "inputs": ["A", "B", "C", "D", "E"], "gates": [{"id": "a", "t": "NAND", "in": ["A", "B", "C"], "col": 1}, {"id": "b", "t": "NAND", "in": ["D", "E"], "col": 1}, {"id": "c", "t": "NAND", "in": ["a", "b"], "col": 2}], "outs": [{"from": "c", "name": "F"}], "rails": false})}`,
  input: {kind: "expr", vars: "ABCDE", m: [3, 7, 11, 15, 19, 23, 27, 28, 29, 30, 31], label: "F =", lits: 5},
  steps: [
   [`Write the gate outputs`, `A NAND gives the complement of the AND.`,
    `<p>[(ABC)′(DE)′]′</p>`],
   [`Simplify`, `XOR is associative; DeMorgan on NAND-NAND gives AND-OR.`,
    `<p><b>F = ABC + DE</b></p>`]
  ],
  answer: `<b>F = ABC + DE</b>`
 },
 {
  variantOf: "L04-14",
  question: `<p>A chip's data sheet gives this voltage table (H = high, L = low). Which function does it perform in positive logic (H = 1) and in negative logic (H = 0)?</p><div class="ckt-row">${ENES246.block({"alt": "A physical gate box with inputs x and y and output z", "w": 240, "h": 110, "boxes": [{"x": 70, "y": 15, "w": 100, "h": 80, "title": "gate", "L": [{"p": "", "x": "x"}, {"p": "", "x": "y"}], "R": [{"p": "", "x": "z"}]}]})}<table><tr><th>x</th><th>y</th><th>z</th></tr><tr><td>L</td><td>L</td><td>H</td></tr><tr><td>L</td><td>H</td><td>L</td></tr><tr><td>H</td><td>L</td><td>L</td></tr><tr><td>H</td><td>H</td><td>L</td></tr></table></div>`,
  choices: [`NAND in positive logic, NOR in negative logic`, `NOR in positive logic, NOR in negative logic`, `NOR in positive logic, NAND in negative logic`, `NAND in positive logic, NAND in negative logic`],
  correct: ["C"],
  steps: [
   [`Positive logic`, `Replace H by 1 and L by 0.`,
    `<p>z = 1000 for xy = 00, 01, 10, 11 → NOR</p>`],
   [`Negative logic`, `Replace H by 0 and L by 1; the function becomes the dual.`,
    `<p>xy = 11, 10, 01, 00 give z = 0111 → NAND</p>`]
  ],
  answer: `<b>NOR in positive logic, NAND in negative logic</b>`
 }
]);

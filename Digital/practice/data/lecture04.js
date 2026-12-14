/* Lecture 4 practice problems: Canonical and Standard Forms (Mano & Ciletti §2.6–2.8). */
ENES246.addQuestions(4, [
 {
  topic: `Expand to minterms`, ref: `Lecture 4 §2.6 — Example 1, expand to minterms`, slide: 6, difficulty: 1,
  question: `<p>Express <span class="mono">F(A,B,C) = A + B′C</span> as a sum of minterms.</p>`,
  choices: [`Σm(1, 4, 5, 6, 7)`, `Σm(4, 5, 6, 7)`, `Σm(1, 5)`, `Σm(0, 2, 3)`],
  correct: ["A"],
  steps: [
   [`Expand A`, `A term missing a variable covers both values of that variable.`, `<p>A = 1xx → minterms 100, 101, 110, 111 = 4, 5, 6, 7</p>`],
   [`Expand B′C`, `A is missing: A can be 0 or 1.`, `<p>B′C = x01 → 001, 101 = 1, 5</p>`],
   [`Combine`, `List each minterm once.`, `<p>{4,5,6,7} ∪ {1,5} = {1, 4, 5, 6, 7}</p>`]
  ],
  answer: `<b>F = Σm(1, 4, 5, 6, 7)</b>`
 },
 {
  topic: `Product of maxterms`, ref: `Lecture 4 §2.6 — Example 2, expand to maxterms`, slide: 7, difficulty: 2,
  question: `<p>Express <span class="mono">F(x,y,z) = xy + x′z</span> as a product of maxterms.</p>`,
  choices: [`ΠM(1, 3, 6, 7)`, `ΠM(0, 2, 4, 5)`, `ΠM(0, 1, 2, 3)`, `ΠM(2, 4, 5, 7)`],
  correct: ["B"],
  steps: [
   [`Find the minterms`, `xy = 11x; x′z = 0x1.`, `<p>xy → 6, 7; x′z → 1, 3; F = Σm(1, 3, 6, 7)</p>`],
   [`The maxterms are the missing numbers`, `F is 0 on every row not in the minterm list.`, `<p>Missing: 0, 2, 4, 5</p>`],
   [`Write the product`, `M<sub>0</sub> = (x + y + z), M<sub>2</sub> = (x + y′ + z), …`,
    `<p>F = ΠM(0, 2, 4, 5) = (x+y+z)(x+y′+z)(x′+y+z)(x′+y+z′)</p>`]
  ],
  answer: `<b>F = ΠM(0, 2, 4, 5)</b>`
 },
 {
  topic: `Complement of a canonical form`, ref: `Lecture 4 §2.6 — canonical forms`, slide: 5, difficulty: 1,
  question: `<p>F(A,B,C,D) = Σm(0, 3, 5, 9, 12, 15). Write <b>F′</b> as a sum of minterms. (List the numbers separated by commas.)</p>`,
  input: { kind: "text", accept: ["1,2,4,6,7,8,10,11,13,14"], label: "Minterms of F′", placeholder: "1, 2, …", help: "Commas and spaces are ignored; list in increasing order." },
  steps: [
   [`Count the rows`, `Four variables give 16 minterms, 0 … 15.`, `<p>F′ is 1 wherever F is 0.</p>`],
   [`List the missing numbers`, `Cross off 0, 3, 5, 9, 12, 15.`, `<p>F′ = Σm(1, 2, 4, 6, 7, 8, 10, 11, 13, 14)</p>`],
   [`Link to maxterms`, `The same numbers index the maxterms of F.`, `<p>So also F = ΠM(1, 2, 4, 6, 7, 8, 10, 11, 13, 14).</p>`]
  ],
  answer: `<b>F′ = Σm(1, 2, 4, 6, 7, 8, 10, 11, 13, 14)</b>`
 },
 {
  topic: `Counting Boolean functions`, ref: `Lecture 4 §2.7 — the 16 functions of two variables`, slide: 13, difficulty: 1,
  question: `<p>How many different Boolean functions of <b>three</b> variables are there?</p>`,
  input: { kind: "num", accept: [256], label: "Number of functions" },
  steps: [
   [`Rows`, `n variables give 2<sup>n</sup> truth-table rows.`, `<p>3 variables → 8 rows.</p>`],
   [`Output columns`, `Each row's output can be 0 or 1 independently.`, `<p>2<sup>8</sup> different output columns.</p>`],
   [`Result`, `For 2 variables this gives the 16 functions in the lecture.`, `<p>2<sup>2<sup>3</sup></sup> = 256</p>`]
  ],
  answer: `<b>256</b>`
 },
 {
  topic: `Two-level SOP`, ref: `Lecture 4 §2.6 — Example 3, two levels or three?`, slide: 11, difficulty: 2,
  question: `<p>F = AB + C(D + E) needs three gate levels. Which expression implements the same F in two-level sum-of-products form?</p>`,
  choices: [`(A + B)(C + D + E)`, `AB + CDE`, `AB + CD + CE`, `AB + C + D + E`],
  correct: ["C"],
  steps: [
   [`Find the third level`, `Trace from inputs: OR (D+E), then AND with C, then OR with AB.`, `<p>C(D + E) is a product containing a sum.</p>`],
   [`Distribute`, `x(y + z) = xy + xz`, `<p>C(D + E) = CD + CE</p>`],
   [`Two levels`, `Now every term is a product, ORed together.`, `<p>F = AB + CD + CE: three ANDs feeding one OR.</p>`]
  ],
  answer: `<b>F = AB + CD + CE</b>`
 },
 {
  topic: `NOR is not associative`, ref: `Lecture 4 §2.8 — Example 4, NOR is not associative`, slide: 15, difficulty: 2,
  question: `<p>Let ↓ denote NOR. Evaluate <span class="mono">(x↓y)↓z</span> and <span class="mono">x↓(y↓z)</span> for x = 1, y = 0, z = 0.</p>`,
  choices: [`1 and 1`, `0 and 1`, `0 and 0`, `1 and 0`],
  correct: ["D"],
  steps: [
   [`Left grouping`, `NOR is 1 only when both inputs are 0.`, `<p>x↓y = 1↓0 = 0; then 0↓z = 0↓0 = 1</p>`],
   [`Right grouping`, `Evaluate the parenthesis first.`, `<p>y↓z = 0↓0 = 1; then x↓1 = 1↓1 = 0</p>`],
   [`Conclusion`, `This is why a 3-input NOR is defined as (x + y + z)′.`, `<p>1 ≠ 0, so NOR is not associative.</p>`]
  ],
  answer: `<b>(x↓y)↓z = 1, x↓(y↓z) = 0</b>`
 },
 {
  topic: `Positive and negative logic`, ref: `Lecture 4 §2.8 — positive and negative logic`, slide: 17, difficulty: 2,
  question: `<p>A gate's physical table is: LL → L, LH → L, HL → L, HH → H. What is it in positive logic, and in negative logic?</p>`,
  choices: [`AND in positive logic, OR in negative logic`, `OR in positive logic, AND in negative logic`, `AND in both`, `NAND in positive logic, NOR in negative logic`],
  correct: ["A"],
  steps: [
   [`Positive logic: H = 1`, `Rewrite the table with H = 1, L = 0.`, `<p>00→0, 01→0, 10→0, 11→1: AND</p>`],
   [`Negative logic: L = 1`, `Now L = 1, H = 0, for inputs and output.`, `<p>11→1, 10→1, 01→1, 00→0: OR</p>`],
   [`Rule`, `Duality again.`, `<p>Changing the polarity convention turns a function into its dual.</p>`]
  ],
  answer: `<b>Positive-logic AND = negative-logic OR</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Sum of minterms from an SOP`, ref: `Lecture 4 §2.6 — Your turn 1(b), A′C + AB′ as a sum of minterms`, slide: 8, difficulty: 1,
  question: `<p>Write F = A′C + AB′ (the circuit below) as a sum of minterms. List the minterm numbers.</p>${ENES246.gates({"alt": "AND-OR circuit for F = A′C + AB′", "inputs": ["A", "B", "C"], "gates": [{"id": "a0", "t": "AND", "in": ["A'", "C"], "col": 1}, {"id": "a1", "t": "AND", "in": ["A", "B'"], "col": 1}, {"id": "o", "t": "OR", "in": ["a0", "a1"], "col": 2}], "outs": [{"from": "o", "name": "F"}], "rails": true})}`,
  input: {kind: "text", accept: ["1, 3, 4, 5", "Σm(1, 3, 4, 5)", "(1, 3, 4, 5)", "Σ(1, 3, 4, 5)"], label: "Minterms", placeholder: "e.g. 1, 3, 5"},
  steps: [
   [`Expand each term`, `A product missing a variable X covers both X = 0 and X = 1.`,
    `<p>A′C covers 001, 011 = m1, m3<br>AB′ covers 100, 101 = m4, m5</p>`],
   [`Collect`, `Remove duplicates and sort.`,
    `<p><b>F = Σm(1, 3, 4, 5)</b></p>`]
  ],
  answer: `<b>F = Σm(1, 3, 4, 5)</b>`
 },
 {
  topic: `Product of maxterms`, ref: `Lecture 4 §2.6 — Your turn 1(a), F′ as minterms and F as maxterms`, slide: 8, difficulty: 1,
  question: `<p>F(A, B, C) = Σm(0, 2, 3, 6), mapped below. Write F as a <b>product of maxterms</b>: list the maxterm numbers.</p><div class="ckt-row">${ENES246.kmap("ABC", [0, 2, 3, 6], [])}</div>`,
  input: {kind: "text", accept: ["1, 4, 5, 7", "ΠM(1, 4, 5, 7)", "(1, 4, 5, 7)", "Π(1, 4, 5, 7)"], label: "Maxterms", placeholder: "e.g. 1, 4, 5"},
  steps: [
   [`F′ collects the missing minterms`, `F′ = 1 exactly where F = 0.`,
    `<p>F′ = Σm(1, 4, 5, 7)</p>`],
   [`Complement with DeMorgan`, `(m<sub>j</sub>)′ = M<sub>j</sub>, so the same numbers become maxterms.`,
    `<p><b>F = ΠM(1, 4, 5, 7)</b></p>`]
  ],
  answer: `<b>F = ΠM(1, 4, 5, 7)</b>`
 },
 {
  topic: `Expand a sum into maxterms`, ref: `Lecture 4 §2.6 — Your turn 1(c), expand (A + C) over A, B, C`, slide: 8, difficulty: 1,
  question: `<p>Expand F = A + C′ over the variables A, B, C into a product of maxterms. List the maxterm numbers.</p>${ENES246.gates({"alt": "One OR gate with inputs A, C′: F = A + C′", "inputs": ["A", "B", "C"], "gates": [{"id": "o", "t": "OR", "in": ["A", "C'"], "col": 1}], "outs": [{"from": "o", "name": "F"}]})}`,
  input: {kind: "text", accept: ["1, 3", "ΠM(1, 3)", "(1, 3)", "Π(1, 3)"], label: "Maxterms", placeholder: "e.g. 0, 2"},
  steps: [
   [`Add the missing variable as XX′`, `The sum lacks B: x + BB′ = (x + B)(x + B′).`,
    `<p>A + C′ = (A + C′ + B)(A + C′ + B′)</p>`],
   [`Number each maxterm`, `In a maxterm a true literal is 0 and a complemented literal is 1.`,
    `<p>F is 0 at 001, 011</p>`],
   [`Result`, ``,
    `<p><b>F = ΠM(1, 3)</b></p>`]
  ],
  answer: `<b>F = ΠM(1, 3)</b>`
 },
 {
  topic: `Two levels or three?`, ref: `Lecture 4 §2.6 — Example 3, two levels or three?`, slide: 11, difficulty: 2,
  question: `<p>How many gate levels does this circuit have on its longest path, and what is its two-level sum-of-products form?</p>${ENES246.gates({"alt": "Multilevel circuit for F = AB + C(D + E)", "inputs": ["A", "B", "C", "D", "E"], "gates": [{"id": "a", "t": "AND", "in": ["A", "B"], "col": 1}, {"id": "o", "t": "OR", "in": ["D", "E"], "col": 1}, {"id": "c", "t": "AND", "in": ["C", "o"], "col": 2}, {"id": "f", "t": "OR", "in": ["a", "c"], "col": 3}], "outs": [{"from": "f", "name": "F"}]})}`,
  choices: [`2 levels; AB + CD + CE`, `3 levels; AB + CDE`, `3 levels; AB + CD + CE`, `2 levels; AB + C + D + E`],
  correct: ["C"],
  steps: [
   [`Longest path`, `Count the gates from an input to F along the longest route.`,
    `<p>F = AB + C(D + E): OR → AND → OR = 3 levels (delay 3t)</p>`],
   [`Distribute`, `x(y + z) = xy + xz.`,
    `<p>F = AB + CD + CE: every path is AND → OR = 2 levels</p>`]
  ],
  answer: `<b>3 levels; AB + CD + CE</b>`
 },
 {
  topic: `Name the gate from its waveform`, ref: `Lecture 4 §2.8 — the eight standard gates`, slide: 14, difficulty: 1,
  question: `<p>A two-input gate gives the output F shown for inputs x and y. Which gate is it?</p>${ENES246.timing({"alt": "Inputs x = 00110011, y = 01010101 and output F = 10001000", "signals": [{"name": "x", "v": "00110011"}, {"name": "y", "v": "01010101"}, {"name": "F", "v": "10001000"}], "unit": 32})}`,
  choices: [`NAND`, `XOR`, `XNOR`, `NOR`],
  correct: ["D"],
  steps: [
   [`Build the truth table`, `Read one column per interval.`,
    `<table><tr><th>x</th><th>y</th><th>F</th></tr><tr><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td></tr></table>`],
   [`Match`, `NOR is 1 only for 00; XNOR is 1 when the inputs are equal.`,
    `<p><b>NOR</b></p>`]
  ],
  answer: `<b>NOR</b>`
 },
 {
  topic: `Multiple-input gates`, ref: `Lecture 4 §2.8 — multiple-input NAND and XOR`, slide: 16, difficulty: 2,
  question: `<p>Write F for this circuit as a simplified sum of products.</p>${ENES246.gates({"alt": "Circuit of two cascaded 2-input XOR gates", "inputs": ["A", "B", "C"], "gates": [{"id": "a", "t": "XOR", "in": ["A", "B"], "col": 1}, {"id": "b", "t": "XOR", "in": ["a", "C"], "col": 2}], "outs": [{"from": "b", "name": "F"}], "rails": false})}`,
  input: {kind: "expr", vars: "ABC", m: [1, 2, 4, 7], label: "F =", lits: 12},
  steps: [
   [`Write the gate outputs`, `A NAND gives the complement of the AND.`,
    `<p>(A ⊕ B) ⊕ C</p>`],
   [`Simplify`, `XOR is associative; DeMorgan on NAND-NAND gives AND-OR.`,
    `<p><b>the odd function: 1 when an odd number of inputs is 1</b>: F = A′B′C + A′BC′ + AB′C′ + ABC = Σm(1, 2, 4, 7)</p>`]
  ],
  answer: `<b>F = A ⊕ B ⊕ C = Σm(1, 2, 4, 7)</b>`
 },
 {
  topic: `Positive and negative logic`, ref: `Lecture 4 §2.8 — positive and negative logic`, slide: 17, difficulty: 2,
  question: `<p>A chip's data sheet gives this voltage table (H = high, L = low). Which function does it perform in positive logic (H = 1) and in negative logic (H = 0)?</p><div class="ckt-row">${ENES246.block({"alt": "A physical gate box with inputs x and y and output z", "w": 240, "h": 110, "boxes": [{"x": 70, "y": 15, "w": 100, "h": 80, "title": "gate", "L": [{"p": "", "x": "x"}, {"p": "", "x": "y"}], "R": [{"p": "", "x": "z"}]}]})}<table><tr><th>x</th><th>y</th><th>z</th></tr><tr><td>L</td><td>L</td><td>L</td></tr><tr><td>L</td><td>H</td><td>H</td></tr><tr><td>H</td><td>L</td><td>H</td></tr><tr><td>H</td><td>H</td><td>H</td></tr></table></div>`,
  choices: [`OR in positive logic, AND in negative logic`, `AND in positive logic, OR in negative logic`, `OR in positive logic, OR in negative logic`, `AND in positive logic, AND in negative logic`],
  correct: ["A"],
  steps: [
   [`Positive logic`, `Replace H by 1 and L by 0.`,
    `<p>z = 0111 for xy = 00, 01, 10, 11 → OR</p>`],
   [`Negative logic`, `Replace H by 0 and L by 1; the function becomes the dual.`,
    `<p>xy = 11, 10, 01, 00 give z = 1000 → AND</p>`]
  ],
  answer: `<b>OR in positive logic, AND in negative logic</b>`
 }
]);

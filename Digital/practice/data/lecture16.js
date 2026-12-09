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
  choices: [`3-input NAND of outputs 0, 3, 5`, `3-input OR of outputs 0, 3, 5`, `3-input AND of outputs 0, 3, 5`, `5-input NAND of outputs 1, 2, 4, 6, 7`],
  correct: ["A"],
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
  choices: [`1101, C<sub>4</sub> = 0`, `1101, C<sub>4</sub> = 1`, `0011, C<sub>4</sub> = 0`, `1011, C<sub>4</sub> = 0`],
  correct: ["A"],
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
  choices: [`(A < B)`, `(A > B)`, `(A = B)`, `None of them`],
  correct: ["A"],
  steps: [
   [`Start at the MSB`, `The first differing bit decides.`, `<p>A<sub>3</sub> = 0, B<sub>3</sub> = 1</p>`],
   [`Term`, `(A < B) includes A<sub>3</sub>′B<sub>3</sub>.`, `<p>A<sub>3</sub>′B<sub>3</sub> = 1</p>`],
   [`Check`, ``, `<p>7 < 8 ✔</p>`]
  ],
  answer: `<b>(A < B) = 1</b>`
 }
]);

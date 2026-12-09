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
  choices: [`G<sub>3</sub> = B<sub>3</sub>, G<sub>2</sub> = B<sub>3</sub> ⊕ B<sub>2</sub>, G<sub>1</sub> = B<sub>2</sub> ⊕ B<sub>1</sub>, G<sub>0</sub> = B<sub>1</sub> ⊕ B<sub>0</sub>`,
            `G<sub>3</sub> = B<sub>3</sub>, G<sub>2</sub> = G<sub>3</sub> ⊕ B<sub>2</sub>, G<sub>1</sub> = G<sub>2</sub> ⊕ B<sub>1</sub>, G<sub>0</sub> = G<sub>1</sub> ⊕ B<sub>0</sub>`,
            `G<sub>i</sub> = B<sub>i</sub>′ for every i`,
            `G<sub>3</sub> = B<sub>0</sub>, G<sub>2</sub> = B<sub>1</sub>, G<sub>1</sub> = B<sub>2</sub>, G<sub>0</sub> = B<sub>3</sub>`],
  correct: ["A"],
  steps: [
   [`From the maps`, `Map G<sub>2</sub> over B<sub>3</sub>B<sub>2</sub>: it is a checkerboard pair.`, `<p>G<sub>2</sub> = B<sub>3</sub>′B<sub>2</sub> + B<sub>3</sub>B<sub>2</sub>′ = B<sub>3</sub> ⊕ B<sub>2</sub></p>`],
   [`Pattern`, `Each Gray bit compares two neighbouring binary bits.`, `<p>G<sub>i</sub> = B<sub>i+1</sub> ⊕ B<sub>i</sub>; G<sub>3</sub> = B<sub>3</sub>.</p>`],
   [`Trap`, `Choice B chains each Gray output into the next XOR. Is that the binary-to-Gray rule?`, `<p>No: G<sub>i</sub> uses two BINARY bits. Chaining belongs to the Gray-to-binary direction. The converter is three XOR gates and a wire.</p>`]
  ],
  answer: `<b>A</b>`
 }
]);

/* Lecture 14 practice problems: Adders and Subtractors (Mano & Ciletti §4.5, 4.12). */
ENES246.addQuestions(14, [
 {
  topic: `The half adder`, ref: `Lecture 14 §4.5 — Example 1, the half adder`, slide: 4, difficulty: 1,
  question: `<p>A half adder adds bits x and y. Which equations give the sum S and carry C?</p>`,
  choices: [`S = x ⊕ y, C = xy`, `S = x + y, C = xy`, `S = xy, C = x ⊕ y`, `S = (x ⊕ y)′, C = x + y`],
  correct: ["A"],
  steps: [
   [`Truth table`, `0+0 = 00, 0+1 = 01, 1+0 = 01, 1+1 = 10 (C S).`, `<p>S column: 0 1 1 0; C column: 0 0 0 1</p>`],
   [`Sum`, `1 when the inputs differ.`, `<p>S = x′y + xy′ = x ⊕ y</p>`],
   [`Carry`, `1 only when both are 1.`, `<p>C = xy</p>`]
  ],
  answer: `<b>S = x ⊕ y, C = xy</b>`
 },
 {
  topic: `The full adder carry`, ref: `Lecture 14 §4.5 — Example 2, the full adder`, slide: 5, difficulty: 2,
  question: `<p>Write the minimal SOP for the full-adder carry out C(x, y, z), where z is the carry in.</p>`,
  input: { kind: "expr", vars: "xyz", m: [3, 5, 6, 7], lits: 6, label: "Carry C" },
  steps: [
   [`Minterms`, `C = 1 when two or more inputs are 1.`, `<p>C = Σm(3, 5, 6, 7)</p>`],
   [`Map`, `Three pairs around m<sub>7</sub>.`, `<p>xy, xz, yz</p>`],
   [`Two half adders form`, `C can also be written using x ⊕ y.`, `<p>C = xy + xz + yz = xy + z(x ⊕ y)</p>`]
  ],
  answer: `<b>C = xy + xz + yz</b>`
 },
 {
  topic: `Ripple-carry trace`, ref: `Lecture 14 §4.5 — Example 3, ripple-carry adder; Your turn 1`, slide: 8, difficulty: 2,
  question: `<p>A 4-bit ripple-carry adder adds A = 1011 and B = 0110 with C<sub>0</sub> = 0. Give the carries C<sub>4</sub>C<sub>3</sub>C<sub>2</sub>C<sub>1</sub> and the sum S<sub>3</sub>…S<sub>0</sub>.</p>`,
  choices: [`C<sub>4</sub>C<sub>3</sub>C<sub>2</sub>C<sub>1</sub> = 1110, S = 0001`, `C<sub>4</sub>C<sub>3</sub>C<sub>2</sub>C<sub>1</sub> = 0110, S = 0001`, `C<sub>4</sub>C<sub>3</sub>C<sub>2</sub>C<sub>1</sub> = 1110, S = 1101`, `C<sub>4</sub>C<sub>3</sub>C<sub>2</sub>C<sub>1</sub> = 0010, S = 1001`],
  correct: ["A"],
  steps: [
   [`Bit 0`, `A<sub>0</sub> + B<sub>0</sub> + C<sub>0</sub> = 1 + 0 + 0.`, `<p>S<sub>0</sub> = 1, C<sub>1</sub> = 0</p>`],
   [`Bit 1`, `1 + 1 + 0.`, `<p>S<sub>1</sub> = 0, C<sub>2</sub> = 1</p>`],
   [`Bits 2 and 3`, `0 + 1 + 1, then 1 + 0 + 1.`, `<p>S<sub>2</sub> = 0, C<sub>3</sub> = 1; S<sub>3</sub> = 0, C<sub>4</sub> = 1</p>`],
   [`Check`, `11 + 6 = 17 = 16 + 1.`, `<p>C<sub>4</sub> = 1, S = 0001 ✔</p>`]
  ],
  answer: `<b>Carries 1110, S = 0001 (C<sub>4</sub> = 1)</b>`
 },
 {
  topic: `Carry lookahead`, ref: `Lecture 14 §4.5 — carry lookahead; Example 4`, slide: 11, difficulty: 3,
  question: `<p>With G<sub>i</sub> = A<sub>i</sub>B<sub>i</sub> and P<sub>i</sub> = A<sub>i</sub> ⊕ B<sub>i</sub>, which expression is the lookahead carry C<sub>3</sub>?</p>`,
  choices: [`G<sub>2</sub> + P<sub>2</sub>G<sub>1</sub> + P<sub>2</sub>P<sub>1</sub>G<sub>0</sub> + P<sub>2</sub>P<sub>1</sub>P<sub>0</sub>C<sub>0</sub>`,
            `G<sub>2</sub> + P<sub>2</sub>C<sub>2</sub>`,
            `P<sub>2</sub> + G<sub>2</sub>P<sub>1</sub> + G<sub>2</sub>G<sub>1</sub>P<sub>0</sub>`,
            `G<sub>2</sub>G<sub>1</sub>G<sub>0</sub> + P<sub>2</sub>P<sub>1</sub>P<sub>0</sub>C<sub>0</sub>`],
  correct: ["A"],
  steps: [
   [`Carry recursion`, `C<sub>i+1</sub> = G<sub>i</sub> + P<sub>i</sub>C<sub>i</sub>.`, `<p>C<sub>1</sub> = G<sub>0</sub> + P<sub>0</sub>C<sub>0</sub></p>`],
   [`Substitute`, `Expand C<sub>2</sub>, then C<sub>3</sub>.`, `<p>C<sub>2</sub> = G<sub>1</sub> + P<sub>1</sub>G<sub>0</sub> + P<sub>1</sub>P<sub>0</sub>C<sub>0</sub></p>`],
   [`C<sub>3</sub>`, `Choice B is correct algebra but still ripples — it waits for C<sub>2</sub>.`, `<p>C<sub>3</sub> = G<sub>2</sub> + P<sub>2</sub>G<sub>1</sub> + P<sub>2</sub>P<sub>1</sub>G<sub>0</sub> + P<sub>2</sub>P<sub>1</sub>P<sub>0</sub>C<sub>0</sub>: two gate levels from the inputs.</p>`]
  ],
  answer: `<b>A</b>`
 },
 {
  topic: `Adder-subtractor`, ref: `Lecture 14 §4.5 — the adder-subtractor; Example 5`, slide: 14, difficulty: 2,
  question: `<p>A 4-bit adder-subtractor (M = 1 subtracts) has A = 0101 and B = 0011. With M = 1, what are the 4-bit result and C<sub>4</sub>?</p>`,
  choices: [`0010, C<sub>4</sub> = 1`, `0010, C<sub>4</sub> = 0`, `1000, C<sub>4</sub> = 0`, `1110, C<sub>4</sub> = 1`],
  correct: ["A"],
  steps: [
   [`What M = 1 does`, `Each B bit passes through an XOR with M, and C<sub>0</sub> = M.`, `<p>B ⊕ 1111 = 1100, C<sub>0</sub> = 1: the adder computes A + B′ + 1 = A − B.</p>`],
   [`Add`, ``, `<p>0101 + 1100 + 1 = 1 0010</p>`],
   [`Interpret`, `For unsigned numbers, C<sub>4</sub> = 1 means no borrow (A ≥ B).`, `<p>Result 0010 = 2 = 5 − 3 ✔, C<sub>4</sub> = 1</p>`]
  ],
  answer: `<b>0010, C<sub>4</sub> = 1</b>`
 },
 {
  topic: `Overflow flag`, ref: `Lecture 14 §4.5 — Example 6, overflow in four cases`, slide: 15, difficulty: 2,
  question: `<p>The 4-bit signed adder computes 0110 + 0101. What are the sum bits, C<sub>3</sub>, C<sub>4</sub> and V = C<sub>3</sub> ⊕ C<sub>4</sub>?</p>`,
  choices: [`1011, C<sub>3</sub> = 1, C<sub>4</sub> = 0, V = 1`, `1011, C<sub>3</sub> = 0, C<sub>4</sub> = 0, V = 0`, `0011, C<sub>3</sub> = 1, C<sub>4</sub> = 1, V = 0`, `1011, C<sub>3</sub> = 1, C<sub>4</sub> = 1, V = 0`],
  correct: ["A"],
  steps: [
   [`Add`, `+6 + (+5).`, `<p>0110 + 0101 = 1011</p>`],
   [`Carries`, `C<sub>3</sub> is the carry INTO the sign bit; C<sub>4</sub> is the carry OUT.`, `<p>Bits 0–2: 110 + 101 = 1011 → carry into bit 3: C<sub>3</sub> = 1. Bit 3: 0 + 0 + 1 = 1, C<sub>4</sub> = 0.</p>`],
   [`Overflow`, `+11 is outside −8…+7.`, `<p>V = 1 ⊕ 0 = 1: overflow.</p>`]
  ],
  answer: `<b>Sum 1011, C<sub>3</sub> = 1, C<sub>4</sub> = 0, V = 1</b>`
 },
 {
  topic: `Adders in Verilog`, ref: `Lecture 14 §4.12 — adders in Verilog`, slide: 18, difficulty: 1,
  question: `<p>Which dataflow statement describes a 4-bit adder with carry in Cin, sum S[3:0] and carry out Cout?</p>`,
  choices: [`<code>assign {Cout, S} = A + B + Cin;</code>`, `<code>assign S = A + B + Cin; assign Cout = S[4];</code>`, `<code>assign {S, Cout} = A + B + Cin;</code>`, `<code>assign S = A ^ B ^ Cin;</code>`],
  correct: ["A"],
  steps: [
   [`Width`, `The sum of two 4-bit numbers needs 5 bits.`, `<p>Concatenate Cout and S into a 5-bit target.</p>`],
   [`Order`, `In {X, Y}, X is the MSB.`, `<p>{Cout, S}: Cout is bit 4.</p>`],
   [`Others`, `S has no bit 4; ^ is bitwise and ignores carries.`, `<p><code>assign {Cout, S} = A + B + Cin;</code></p>`]
  ],
  answer: `<b>A</b>`
 }
]);

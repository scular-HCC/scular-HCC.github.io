/* Lecture 15 practice problems: Decimal Adders, Multipliers and Comparators (Mano & Ciletti §4.6–4.8). */
ENES246.addQuestions(15, [
 {
  topic: `BCD addition with correction`, ref: `Lecture 15 §4.6 — Example 1, two BCD additions`, slide: 5, difficulty: 1,
  question: `<p>Add the BCD digits 8 and 9. Give the BCD result (carry digit and sum digit).</p>`,
  input: { kind: "text", accept: ["00010111", "10111"], label: "BCD result", placeholder: "0001 0111" },
  steps: [
   [`Binary sum`, `1000 + 1001.`, `<p>= 1 0001 (K = 1)</p>`],
   [`Correct?`, `Add 0110 when the binary sum exceeds 9 (or K = 1).`, `<p>17 > 9 → add 6: 0001 + 0110 = 0111, carry 1.</p>`],
   [`Read`, ``, `<p>0001 0111<sub>BCD</sub> = 17 ✔</p>`]
  ],
  answer: `<b>0001 0111</b> (17)`
 },
 {
  topic: `The BCD correction condition`, ref: `Lecture 15 §4.6 — the BCD adder`, slide: 6, difficulty: 2,
  question: `<p>In a BCD adder, the 4-bit binary adder outputs K Z<sub>8</sub>Z<sub>4</sub>Z<sub>2</sub>Z<sub>1</sub>. Which expression gives the output carry C (= add 6)?</p>`,
  choices: [`C = K + Z<sub>8</sub>Z<sub>4</sub> + Z<sub>8</sub>Z<sub>2</sub>`, `C = K + Z<sub>8</sub> + Z<sub>4</sub>`, `C = Z<sub>8</sub>Z<sub>4</sub>Z<sub>2</sub>Z<sub>1</sub>`, `C = K Z<sub>8</sub>`],
  correct: ["A"],
  steps: [
   [`When to correct`, `Sums 10–19 need +6.`, `<p>K = 1 covers 16–19; Z = 1010…1111 covers 10–15.</p>`],
   [`Map 10–15`, `Z<sub>8</sub> = 1 and (Z<sub>4</sub> = 1 or Z<sub>2</sub> = 1).`, `<p>Z<sub>8</sub>Z<sub>4</sub> covers 12–15; Z<sub>8</sub>Z<sub>2</sub> covers 10, 11, 14, 15.</p>`],
   [`Combine`, ``, `<p>C = K + Z<sub>8</sub>Z<sub>4</sub> + Z<sub>8</sub>Z<sub>2</sub></p>`]
  ],
  answer: `<b>C = K + Z<sub>8</sub>Z<sub>4</sub> + Z<sub>8</sub>Z<sub>2</sub></b>`
 },
 {
  topic: `Multi-digit BCD sum`, ref: `Lecture 15 §4.6 — Your turn 1, BCD sums`, slide: 7, difficulty: 2,
  question: `<p>Add 184 + 576 in BCD. Give the 12-bit BCD result.</p>`,
  input: { kind: "text", accept: ["011101100000"], label: "BCD result", placeholder: "xxxx xxxx xxxx" },
  steps: [
   [`Units`, `4 + 6 = 10 > 9.`, `<p>0100 + 0110 = 1010 → +0110 = 1 0000: digit 0, carry 1</p>`],
   [`Tens`, `8 + 7 + 1.`, `<p>1000 + 0111 + 1 = 1 0000 (K = 1) → +0110 = 0110, carry 1: digit 6</p>`],
   [`Hundreds`, `1 + 5 + 1.`, `<p>0111 = 7, no correction</p>`],
   [`Result`, ``, `<p>0111 0110 0000 = 760 ✔</p>`]
  ],
  answer: `<b>0111 0110 0000</b> (760)`
 },
 {
  topic: `Sizing a binary multiplier`, ref: `Lecture 15 §4.7 — Example 2, multiply and size`, slide: 10, difficulty: 2,
  question: `<p>An array multiplier multiplies a 4-bit number by a 3-bit number. How many AND gates and how many 4-bit adders does it need, and how many product bits?</p>`,
  choices: [`12 AND gates, two 4-bit adders, 7 product bits`, `12 AND gates, three 4-bit adders, 12 product bits`, `7 AND gates, two 4-bit adders, 7 product bits`, `16 AND gates, three 4-bit adders, 8 product bits`],
  correct: ["A"],
  steps: [
   [`Partial products`, `Every multiplicand bit ANDs with every multiplier bit.`, `<p>4 × 3 = 12 AND gates</p>`],
   [`Adders`, `K multiplier bits give K partial products; adding them takes K − 1 adders, each J bits wide.`, `<p>3 − 1 = 2 adders of 4 bits</p>`],
   [`Product width`, `J + K bits.`, `<p>4 + 3 = 7 bits (15 × 7 = 105 < 128 ✔)</p>`]
  ],
  answer: `<b>12 AND gates, two 4-bit adders, 7-bit product</b>`
 },
 {
  topic: `2 × 2 multiplier`, ref: `Lecture 15 §4.7 — a 2 × 2 binary multiplier`, slide: 9, difficulty: 1,
  question: `<p>A 2 × 2 multiplier has inputs B = B<sub>1</sub>B<sub>0</sub> = 11 and A = A<sub>1</sub>A<sub>0</sub> = 10. What is the 4-bit product C<sub>3</sub>C<sub>2</sub>C<sub>1</sub>C<sub>0</sub>?</p>`,
  input: { kind: "text", accept: ["0110"], label: "Product", placeholder: "xxxx" },
  steps: [
   [`C<sub>0</sub>`, `C<sub>0</sub> = A<sub>0</sub>B<sub>0</sub>.`, `<p>0 · 1 = 0</p>`],
   [`C<sub>1</sub> and its carry`, `Half adder on A<sub>0</sub>B<sub>1</sub> and A<sub>1</sub>B<sub>0</sub>.`, `<p>0 + 1 = 1, carry 0 → C<sub>1</sub> = 1</p>`],
   [`C<sub>2</sub>, C<sub>3</sub>`, `Half adder on A<sub>1</sub>B<sub>1</sub> and the carry.`, `<p>1 + 0 = 1 → C<sub>2</sub> = 1, C<sub>3</sub> = 0. Product 0110 = 6 = 3 × 2 ✔</p>`]
  ],
  answer: `<b>0110</b>`
 },
 {
  topic: `Magnitude comparator`, ref: `Lecture 15 §4.8 — Example 3, compare two words`, slide: 13, difficulty: 2,
  question: `<p>A 4-bit comparator compares A = 1011 and B = 1001 using x<sub>i</sub> = A<sub>i</sub>B<sub>i</sub> + A<sub>i</sub>′B<sub>i</sub>′. Which term of (A > B) = A<sub>3</sub>B<sub>3</sub>′ + x<sub>3</sub>A<sub>2</sub>B<sub>2</sub>′ + x<sub>3</sub>x<sub>2</sub>A<sub>1</sub>B<sub>1</sub>′ + x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>A<sub>0</sub>B<sub>0</sub>′ is 1?</p>`,
  choices: [`x<sub>3</sub>x<sub>2</sub>A<sub>1</sub>B<sub>1</sub>′`, `A<sub>3</sub>B<sub>3</sub>′`, `x<sub>3</sub>A<sub>2</sub>B<sub>2</sub>′`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>A<sub>0</sub>B<sub>0</sub>′`],
  correct: ["A"],
  steps: [
   [`Equality bits`, `x<sub>i</sub> = 1 when the bits match.`, `<p>Bit 3: 1,1 → x<sub>3</sub> = 1. Bit 2: 0,0 → x<sub>2</sub> = 1. Bit 1: 1,0 → x<sub>1</sub> = 0. Bit 0: 1,1 → x<sub>0</sub> = 1.</p>`],
   [`First difference`, `Scan from the MSB.`, `<p>Bit 1: A<sub>1</sub> = 1, B<sub>1</sub> = 0 → x<sub>3</sub>x<sub>2</sub>A<sub>1</sub>B<sub>1</sub>′ = 1.</p>`],
   [`Result`, ``, `<p>A > B (11 > 9) ✔</p>`]
  ],
  answer: `<b>x<sub>3</sub>x<sub>2</sub>A<sub>1</sub>B<sub>1</sub>′</b>, so A > B`
 },
 {
  topic: `A 2-bit equality comparator`, ref: `Lecture 15 §4.8 — Your turn 2, a 2-bit comparator`, slide: 14, difficulty: 2,
  question: `<p>Write an expression for (A = B) where A = A<sub>1</sub>A<sub>0</sub>, B = B<sub>1</sub>B<sub>0</sub>. Use variables a = A<sub>1</sub>, b = A<sub>0</sub>, c = B<sub>1</sub>, d = B<sub>0</sub>.</p>`,
  input: { kind: "expr", vars: "abcd", m: [0, 5, 10, 15], label: "(A = B)" },
  steps: [
   [`Bit equality`, `Each bit pair must match: XNOR.`, `<p>x<sub>1</sub> = (a ⊕ c)′, x<sub>0</sub> = (b ⊕ d)′</p>`],
   [`Both bits`, `AND them.`, `<p>(A = B) = (a ⊕ c)′(b ⊕ d)′</p>`],
   [`Minterms`, `abcd = 0000, 0101, 1010, 1111.`, `<p>Σm(0, 5, 10, 15) — no two are adjacent, so the SOP needs four 4-literal terms; the XNOR form is simpler.</p>`]
  ],
  answer: `<b>(A = B) = (a ⊕ c)′ (b ⊕ d)′</b>`
 }
]);

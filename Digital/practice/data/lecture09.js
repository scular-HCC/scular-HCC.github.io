/* Lecture 9 practice problems: Review for Exam 1 (mixed, Chapters 1–3). */
ENES246.addQuestions(9, [
 {
  topic: `Negative number in 2's complement`, ref: `Lecture 9 Review 2 — signed arithmetic (§1.6)`, slide: 7, difficulty: 1,
  question: `<p>Write −45 as an 8-bit signed 2's-complement number.</p>`,
  input: { kind: "text", accept: ["11010011"], label: "8-bit pattern", placeholder: "xxxx xxxx" },
  steps: [
   [`Magnitude in binary`, `45 = 32 + 8 + 4 + 1.`, `<p>+45 = 0010 1101</p>`],
   [`2's complement`, `Invert, then add 1.`, `<p>1101 0010 + 1 = 1101 0011</p>`],
   [`Check`, `The MSB has weight −128 in 2's complement.`, `<p>−128 + 64 + 16 + 2 + 1 = −45 ✔</p>`]
  ],
  answer: `<b>1101 0011</b>`
 },
 {
  topic: `Reading a signed pattern`, ref: `Lecture 9 Review 2 — signed arithmetic (§1.6)`, slide: 7, difficulty: 1,
  question: `<p>What decimal value does the 8-bit 2's-complement pattern <span class="mono">1110 1011</span> represent?</p>`,
  input: { kind: "num", accept: [-21], label: "Decimal value" },
  steps: [
   [`Sign`, `MSB = 1 means negative.`, `<p>Negative number.</p>`],
   [`Magnitude`, `Take the 2's complement to find the magnitude.`, `<p>0001 0100 + 1 = 0001 0101 = 21</p>`],
   [`Check with weights`, `MSB weight is −128.`, `<p>−128 + 64 + 32 + 8 + 2 + 1 = −21 ✔</p>`]
  ],
  answer: `<b>−21</b>`
 },
 {
  topic: `Binary fraction to decimal`, ref: `Lecture 9 Review 1 — base conversion (§1.3)`, slide: 6, difficulty: 1,
  question: `<p>Convert <span class="mono">(101.101)<sub>2</sub></span> to decimal.</p>`,
  input: { kind: "num", accept: [5.625], tol: 1e-6, label: "Decimal value" },
  steps: [
   [`Integer part`, `Weights 4, 2, 1.`, `<p>4 + 0 + 1 = 5</p>`],
   [`Fraction part`, `Weights 1/2, 1/4, 1/8.`, `<p>0.5 + 0 + 0.125 = 0.625</p>`],
   [`Join`, ``, `<p>5.625</p>`]
  ],
  answer: `<b>5.625</b>`
 },
 {
  topic: `K-map: corners and centre`, ref: `Lecture 9 Review 6 — K-map (§3.3–3.5)`, slide: 12, difficulty: 2,
  question: `<p>Simplify <span class="mono">F(A,B,C,D) = Σm(0, 2, 5, 7, 8, 10, 13, 15)</span>.</p>` + ENES246.kmap("ABCD", [0, 2, 5, 7, 8, 10, 13, 15]),
  input: { kind: "expr", vars: "ABCD", m: [0, 2, 5, 7, 8, 10, 13, 15], lits: 4, label: "Minimal SOP for F" },
  steps: [
   [`The four corners`, `All four corners of a 4-variable map are adjacent.`, `<p>m<sub>0</sub>, m<sub>2</sub>, m<sub>8</sub>, m<sub>10</sub>: B = 0, D = 0 → B′D′</p>`],
   [`The centre square`, `Rows AB = 01, 11 and columns CD = 01, 11.`, `<p>m<sub>5</sub>, m<sub>7</sub>, m<sub>13</sub>, m<sub>15</sub>: B = 1, D = 1 → BD</p>`],
   [`Write F`, `What function is 1 when B = D?`, `<p>F = BD + B′D′ = (B ⊕ D)′ (XNOR)</p>`]
  ],
  answer: `<b>F = BD + B′D′</b>`
 },
 {
  topic: `Complement with DeMorgan`, ref: `Lecture 9 Review 4 — algebra and complements (§2.4)`, slide: 9, difficulty: 2,
  question: `<p>Find the complement of <span class="mono">F = (A + B′C)D′</span>.</p>`,
  input: { kind: "expr", vars: "ABCD", m: [0, 1, 3, 4, 5, 6, 7, 9, 11, 13, 15], label: "F′" },
  steps: [
   [`Outer DeMorgan`, `(PQ)′ = P′ + Q′.`, `<p>F′ = (A + B′C)′ + D</p>`],
   [`Inner DeMorgan`, `(P + Q)′ = P′Q′, then (B′C)′ = B + C′.`, `<p>(A + B′C)′ = A′(B + C′)</p>`],
   [`Combine`, ``, `<p>F′ = A′(B + C′) + D = A′B + A′C′ + D</p>`]
  ],
  answer: `<b>F′ = A′(B + C′) + D</b>`
 },
 {
  topic: `Canonical forms from a function`, ref: `Lecture 9 Review 5 — canonical forms (§2.6)`, slide: 10, difficulty: 2,
  question: `<p>F(x,y,z) = xz + x′y′. Which pair is correct?</p>`,
  choices: [`Σm(0, 1, 5, 7) = ΠM(2, 3, 4, 6)`, `Σm(0, 1, 5, 7) = ΠM(0, 1, 5, 7)`, `Σm(1, 3, 5, 7) = ΠM(0, 2, 4, 6)`, `Σm(0, 1, 4, 6) = ΠM(2, 3, 5, 7)`],
  correct: ["A"],
  steps: [
   [`Expand xz`, `y is missing.`, `<p>1x1 → 101, 111 = 5, 7</p>`],
   [`Expand x′y′`, `z is missing.`, `<p>00x → 000, 001 = 0, 1</p>`],
   [`Maxterms`, `The maxterms are the remaining row numbers.`, `<p>Σm(0, 1, 5, 7) = ΠM(2, 3, 4, 6)</p>`]
  ],
  answer: `<b>Σm(0, 1, 5, 7) = ΠM(2, 3, 4, 6)</b>`
 },
 {
  topic: `Overflow detection`, ref: `Lecture 9 Review 2 — signed arithmetic (§1.6)`, slide: 7, difficulty: 2,
  question: `<p>Add the 8-bit signed numbers <span class="mono">0110 0100</span> (+100) and <span class="mono">0011 0010</span> (+50). What is the 8-bit result and is there overflow?</p>`,
  choices: [`1001 0110, overflow`, `1001 0110, no overflow`, `0001 0110, overflow`, `0110 0110, no overflow`],
  correct: ["A"],
  steps: [
   [`Add`, `Add as unsigned binary.`, `<p>0110 0100 + 0011 0010 = 1001 0110</p>`],
   [`Look at the sign bit`, `Two positives should give a positive.`, `<p>The result's MSB is 1: it reads as −106.</p>`],
   [`Conclusion`, `+150 is outside −128 … +127.`, `<p>Overflow. (Carry into the MSB = 1, carry out = 0; they differ.)</p>`]
  ],
  answer: `<b>1001 0110, overflow</b>`
 }
]);

/* Lecture 29 practice problems: Comprehensive Final Review (all chapters). */
ENES246.addQuestions(29, [
 {
  topic: `Signed arithmetic`, ref: `Lecture 29 Review 1 — signed arithmetic (§1.6)`, slide: 4, difficulty: 2,
  question: `<p>In 8-bit 2's complement, compute (−100) + (−50). What 8-bit pattern results, and is there overflow?</p>`,
  choices: [`0110 1010, overflow`, `1001 0110, no overflow`, `0110 1010, no overflow`, `1110 1010, overflow`],
  correct: ["A"],
  steps: [
   [`Encode`, `100 = 0110 0100, 50 = 0011 0010.`, `<p>−100 = 1001 1100, −50 = 1100 1110</p>`],
   [`Add`, `Discard the carry out of bit 7.`, `<p>1001 1100 + 1100 1110 = (1) 0110 1010</p>`],
   [`Overflow`, `Two negatives gave a positive (+106); −150 < −128.`, `<p>Overflow.</p>`]
  ],
  answer: `<b>0110 1010, overflow</b>`
 },
 {
  topic: `K-map with don't cares`, ref: `Lecture 29 Review 2 — K-map with don't cares (§3.5)`, slide: 5, difficulty: 2,
  question: `<p>Simplify F(A,B,C,D) = Σm(0, 2, 8, 10, 13) with d(5, 7, 15).</p>` + ENES246.kmap("ABCD", [0, 2, 8, 10, 13], [5, 7, 15]),
  input: { kind: "expr", vars: "ABCD", m: [0, 2, 8, 10, 13], dc: [5, 7, 15], lits: 4, label: "Minimal SOP for F" },
  steps: [
   [`Corners`, `0, 2, 8, 10.`, `<p>B′D′</p>`],
   [`m<sub>13</sub>`, `Use the don't cares 5, 7, 15.`, `<p>5, 7, 13, 15 → BD</p>`],
   [`Write F`, `A smaller group for 13 (ABC′D or ABD) would cost more literals.`, `<p>F = B′D′ + BD</p>`]
  ],
  answer: `<b>F = B′D′ + BD</b>`
 },
 {
  topic: `Function on a 4-to-1 MUX`, ref: `Lecture 29 Review 3 — function on a MUX (§4.11)`, slide: 6, difficulty: 2,
  question: `<p>Implement F(x,y,z) = Σm(0, 3, 5, 6) on a 4-to-1 MUX with xy on the selects. Give I<sub>0</sub>…I<sub>3</sub>.</p>`,
  input: { kind: "text", accept: ["z',z,z,z'"], label: "I0 … I3", placeholder: "z', …", help: "Write z′ as z'. Commas and spaces are ignored." },
  steps: [
   [`Pairs`, `xy = 00: m<sub>0</sub>, m<sub>1</sub>; 01: m<sub>2</sub>, m<sub>3</sub>; 10: m<sub>4</sub>, m<sub>5</sub>; 11: m<sub>6</sub>, m<sub>7</sub>.`, `<p>(1,0), (0,1), (0,1), (1,0)</p>`],
   [`Residuals`, `(1,0) → z′; (0,1) → z.`, `<p>z′, z, z, z′</p>`],
   [`Recognize`, ``, `<p>F = x ⊕ y ⊕ z′ — the even-parity (XNOR) function of three bits.</p>`]
  ],
  answer: `<b>I<sub>0</sub>…I<sub>3</sub> = z′, z, z, z′</b>`
 },
 {
  topic: `Design a counter`, ref: `Lecture 29 Review 4 — design a counter (§5.8, 6.4)`, slide: 8, difficulty: 3,
  question: `<p>A 2-bit counter AB with D flip-flops counts 00 → 01 → 11 → 10 → 00 (Gray order). Find D<sub>A</sub>.</p>`,
  input: { kind: "expr", vars: "AB", m: [1, 3], lits: 1, label: "D_A" },
  steps: [
   [`Next-state table`, `List each present state and its next.`, `<p>00→01, 01→11, 11→10, 10→00</p>`],
   [`A column`, `A(t+1) for states 00, 01, 10, 11.`, `<p>A(t+1) = 0, 1, 0, 1 for AB = 00, 01, 10, 11 → Σm(1, 3)</p>`],
   [`Simplify`, `Also find D<sub>B</sub>.`, `<p>D<sub>A</sub> = B; D<sub>B</sub> = A′ (B(t+1) = 1, 1, 0, 0).</p>`]
  ],
  answer: `<b>D<sub>A</sub> = B</b> (and D<sub>B</sub> = A′)`
 },
 {
  topic: `Johnson counter decoding`, ref: `Lecture 29 Review 5 — a Johnson counter (§6.5)`, slide: 12, difficulty: 2,
  question: `<p>A 4-bit Johnson counter ABCE (sequence 0000, 1000, 1100, 1110, 1111, 0111, 0011, 0001) needs a decode gate for state 1100. Which 2-input AND works?</p>`,
  choices: [`B·C′`, `A·B`, `A·E′`, `C′·E′`],
  correct: ["A"],
  steps: [
   [`Johnson decoding`, `Each state is identified by one adjacent pair 10 (or the end bits).`, `<p>In 1100 the 1→0 boundary is between B and C.</p>`],
   [`Check uniqueness`, `Is BC′ = 1 in any other state?`, `<p>BC′ = 1 only in 1100 ✔. AB = 1 also in 1110 and 1111 ✗.</p>`],
   [`Others`, ``, `<p>AE′ is 1 in 1000, 1100, 1110 ✗; C′E′ in 0000, 1000, 1100 ✗.</p>`]
  ],
  answer: `<b>B·C′</b>`
 },
 {
  topic: `Memory expansion`, ref: `Lecture 29 Review 6 — memory expansion (§7.3)`, slide: 13, difficulty: 2,
  question: `<p>How many 2K × 4 chips are needed for a 16K × 8 memory, and what size decoder selects the rows?</p>`,
  choices: [`16 chips, 3-to-8 decoder`, `8 chips, 3-to-8 decoder`, `16 chips, 2-to-4 decoder`, `32 chips, 4-to-16 decoder`],
  correct: ["A"],
  steps: [
   [`Width`, `8-bit words from 4-bit chips.`, `<p>2 chips per row</p>`],
   [`Depth`, `16K / 2K.`, `<p>8 rows → 3-to-8 decoder (A<sub>13</sub>A<sub>12</sub>A<sub>11</sub>)</p>`],
   [`Total`, ``, `<p>2 × 8 = 16 chips</p>`]
  ],
  answer: `<b>16 chips, 3-to-8 decoder</b>`
 },
 {
  topic: `Hamming (7,4) encode`, ref: `Lecture 29 Review 7 — Hamming (7,4) (§7.4)`, slide: 14, difficulty: 2,
  question: `<p>Encode data D3 D5 D6 D7 = 1 0 1 1 in a Hamming (7,4) code with even parity. Give positions 1–7.</p>`,
  input: { kind: "text", accept: ["0110011"], label: "Code word", placeholder: "7 bits" },
  steps: [
   [`P1`, `P1 covers 3, 5, 7.`, `<p>1 ⊕ 0 ⊕ 1 = 0</p>`],
   [`P2, P4`, `P2 covers 3, 6, 7; P4 covers 5, 6, 7.`, `<p>P2 = 1 ⊕ 1 ⊕ 1 = 1; P4 = 0 ⊕ 1 ⊕ 1 = 0</p>`],
   [`Assemble`, `P1 P2 D3 P4 D5 D6 D7.`, `<p>0 1 1 0 0 1 1</p>`]
  ],
  answer: `<b>0110011</b>`
 }
]);

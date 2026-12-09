/* Lecture 28 practice problems: Final Exam Preparation — Memory and PLDs (Chapter 7). */
ENES246.addQuestions(28, [
 {
  topic: `Memory expansion`, ref: `Lecture 28 Review 1 — memory expansion (§7.3)`, slide: 4, difficulty: 2,
  question: `<p>A 32K × 8 memory is built from 8K × 8 chips. How many chips, how many address lines in total, and what decoder?</p>`,
  choices: [`4 chips, 15 address lines, 2-to-4 decoder`, `4 chips, 13 address lines, 2-to-4 decoder`, `8 chips, 15 address lines, 3-to-8 decoder`, `4 chips, 15 address lines, 4-to-16 decoder`],
  correct: ["A"],
  steps: [
   [`Chips`, `32K / 8K.`, `<p>4 chips</p>`],
   [`Address lines`, `32K = 2<sup>15</sup>; each chip uses 13 (8K = 2<sup>13</sup>).`, `<p>15 lines: A<sub>12</sub>…A<sub>0</sub> to all chips</p>`],
   [`Decoder`, `The 2 extra bits select a chip.`, `<p>A<sub>14</sub>A<sub>13</sub> → 2-to-4 decoder</p>`]
  ],
  answer: `<b>4 chips, 15 address lines, 2-to-4 decoder</b>`
 },
 {
  topic: `Address range of a chip`, ref: `Lecture 28 Review 1 — memory expansion (§7.3)`, slide: 4, difficulty: 2,
  question: `<p>In that 32K × 8 memory, chip 2 is selected when A<sub>14</sub>A<sub>13</sub> = 10. What is its address range in hexadecimal?</p>`,
  choices: [`4000 – 5FFF`, `2000 – 3FFF`, `4000 – 7FFF`, `8000 – 9FFF`],
  correct: ["A"],
  steps: [
   [`Lowest address`, `A<sub>14</sub>A<sub>13</sub> = 10, all lower bits 0.`, `<p>100 0000 0000 0000 = 4000<sub>16</sub></p>`],
   [`Highest address`, `Lower 13 bits all 1.`, `<p>101 1111 1111 1111 = 5FFF<sub>16</sub></p>`],
   [`Check`, `Range size = 8K = 2000<sub>16</sub>.`, `<p>5FFF − 4000 + 1 = 2000<sub>16</sub> ✔</p>`]
  ],
  answer: `<b>4000<sub>16</sub> – 5FFF<sub>16</sub></b>`
 },
 {
  topic: `Hamming (7,4) check`, ref: `Lecture 28 Review 3 — Hamming code (§7.4)`, slide: 6, difficulty: 3,
  question: `<p>A Hamming (7,4) code word (positions 1–7 = P1 P2 D3 P4 D5 D6 D7, even parity) is received as <span class="mono">1110110</span>. Which position is in error? (0 = no error.)</p>`,
  input: { kind: "num", accept: [3], label: "Error position" },
  steps: [
   [`C1`, `Positions 1, 3, 5, 7.`, `<p>1 ⊕ 1 ⊕ 1 ⊕ 0 = 1</p>`],
   [`C2, C4`, `C2: 2, 3, 6, 7. C4: 4, 5, 6, 7.`, `<p>C2 = 1 ⊕ 1 ⊕ 1 ⊕ 0 = 1. C4 = 0 ⊕ 1 ⊕ 1 ⊕ 0 = 0</p>`],
   [`Locate`, `C4C2C1 as a number.`, `<p>011 = 3: flip bit 3 → 1100110. Data D3D5D6D7 = 0110.</p>`]
  ],
  answer: `<b>Position 3</b>; corrected word 1100110`
 },
 {
  topic: `ROM sizing for a code converter`, ref: `Lecture 28 Review 4 — ROM sizing (§7.5)`, slide: 8, difficulty: 2,
  question: `<p>A ROM converts a two-digit BCD number (00–99) to binary. What ROM size is needed?</p>`,
  choices: [`256 × 7`, `100 × 7`, `256 × 8`, `128 × 7`],
  correct: ["A"],
  steps: [
   [`Inputs`, `Two BCD digits = 8 bits.`, `<p>2<sup>8</sup> = 256 words (only 100 used)</p>`],
   [`Outputs`, `Largest value 99 < 128.`, `<p>7 bits</p>`],
   [`Size`, `ROM word counts are powers of 2.`, `<p>256 × 7</p>`]
  ],
  answer: `<b>256 × 7</b>`
 },
 {
  topic: `PLA with shared terms`, ref: `Lecture 28 Review 5 — PLA with shared terms (§7.6)`, slide: 9, difficulty: 3,
  question: `<p>F<sub>1</sub>(A,B,C) = Σm(3, 5, 6, 7) and F<sub>2</sub>(A,B,C) = Σm(1, 3, 5, 7). Choose forms that share terms. What is the fewest number of product terms the PLA needs?</p>`,
  input: { kind: "num", accept: [4], label: "Product terms" },
  steps: [
   [`Minimize F<sub>1</sub>`, `Majority function.`, `<p>F<sub>1</sub> = AB + AC + BC</p>`],
   [`Minimize F<sub>2</sub>`, `All odd minterms.`, `<p>F<sub>2</sub> = C (a 1-literal product term)</p>`],
   [`Count distinct terms`, `Could F<sub>2</sub> reuse AC and BC? Not alone: it also needs m<sub>1</sub>.`, `<p>AB, AC, BC, C → 4 product terms.</p>`]
  ],
  answer: `<b>4 product terms</b>`
 },
 {
  topic: `Common errors`, ref: `Lecture 28 — common errors in this unit (§7.5)`, slide: 11, difficulty: 1,
  question: `<p>A student says “a 1K × 8 memory has 1000 words and 8 address lines.” What are the correct numbers?</p>`,
  choices: [`1024 words and 10 address lines (8 is the data width)`, `1000 words and 10 address lines`, `1024 words and 8 address lines`, `8192 words and 13 address lines`],
  correct: ["A"],
  steps: [
   [`K`, `In memory sizes K = 2<sup>10</sup>.`, `<p>1K = 1024 words</p>`],
   [`Address lines`, ``, `<p>log<sub>2</sub>(1024) = 10</p>`],
   [`Width`, `The second number is the word length.`, `<p>8 data lines; 8192 is the number of BITS.</p>`]
  ],
  answer: `<b>A</b>`
 }
]);

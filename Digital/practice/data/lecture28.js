/* Lecture 28 practice problems: Final Exam Preparation — Memory and PLDs (Chapter 7). */
ENES246.addQuestions(28, [
 {
  topic: `Memory expansion`, ref: `Lecture 28 Review 1 — memory expansion (§7.3)`, slide: 4, difficulty: 2,
  question: `<p>A 32K × 8 memory is built from 8K × 8 chips. How many chips, how many address lines in total, and what decoder?</p>`,
  choices: [`8 chips, 15 address lines, 3-to-8 decoder`, `4 chips, 13 address lines, 2-to-4 decoder`, `4 chips, 15 address lines, 2-to-4 decoder`, `4 chips, 15 address lines, 4-to-16 decoder`],
  correct: ["C"],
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
  choices: [`8000 – 9FFF`, `2000 – 3FFF`, `4000 – 7FFF`, `4000 – 5FFF`],
  correct: ["D"],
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
  choices: [`1000 words and 10 address lines`, `1024 words and 10 address lines (8 is the data width)`, `1024 words and 8 address lines`, `8192 words and 13 address lines`],
  correct: ["B"],
  steps: [
   [`K`, `In memory sizes K = 2<sup>10</sup>.`, `<p>1K = 1024 words</p>`],
   [`Address lines`, ``, `<p>log<sub>2</sub>(1024) = 10</p>`],
   [`Width`, `The second number is the word length.`, `<p>8 data lines; 8192 is the number of BITS.</p>`]
  ],
  answer: `<b>B</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Memory expansion`, ref: `Lecture 28 Review 1 — memory expansion (§7.3)`, slide: 4, difficulty: 1,
  question: `<p>How many 8K × 8 chips make a 32K × 16 memory, and what decoder selects among the rows of chips?</p>${ENES246.block({"alt": "4 rows of chips selected by a decoder", "w": 420, "h": 220, "boxes": [{"x": 90, "y": 30, "w": 80, "h": 160, "title": "2-to-4", "sub": "decoder", "L": [{"p": "", "x": "high bits", "len": 18}]}, {"x": 240, "y": 34, "w": 150, "h": 32, "title": "row: 2 chips #0"}, {"x": 240, "y": 74, "w": 150, "h": 32, "title": "row: 2 chips #1"}, {"x": 240, "y": 114, "w": 150, "h": 32, "title": "row: 2 chips #2"}, {"x": 240, "y": 154, "w": 150, "h": 32, "title": "row: 2 chips #3"}], "wires": [[170, 50, 240, 50], [170, 90, 240, 90], [170, 130, 240, 130], [170, 170, 240, 170]], "text": [[232, 44, "CS", "e", 10], [232, 84, "CS", "e", 10], [232, 124, "CS", "e", 10], [232, 164, "CS", "e", 10], [230, 210, "low address bits and the data bus go to every chip", "m", 12]]})}`,
  choices: [`6 chips; a 2-to-4 decoder`, `8 chips; a 1-to-2 decoder`, `8 chips; no decoder`, `8 chips; a 2-to-4 decoder`],
  correct: ["D"],
  steps: [
   [`Wider`, `Chips side by side add bits per word.`,
    `<p>16/8 = 2 chips per row</p>`],
   [`Deeper`, `Rows of chips add words; a decoder on the high address bits enables one row.`,
    `<p>32K/8K = 4 rows → 2-to-4 decoder</p>`],
   [`Total`, ``,
    `<p><b>8 chips; a 2-to-4 decoder</b></p>`]
  ],
  answer: `<b>8 chips; a 2-to-4 decoder</b>`
 },
 {
  topic: `Address range of a chip`, ref: `Lecture 28 Review 1 — memory expansion (§7.3)`, slide: 4, difficulty: 1,
  question: `<p>A memory of 4 chips, each 4K words, is decoded as shown (chip #0 at the lowest addresses). Give the hexadecimal address range of chip #3, as LOW-HIGH.</p>${ENES246.block({"alt": "4 chips of 4K words selected by a decoder on the top address bits", "w": 420, "h": 220, "boxes": [{"x": 90, "y": 30, "w": 80, "h": 160, "title": "2-to-4", "sub": "decoder", "L": [{"p": "", "x": "top bits", "len": 18}]}, {"x": 240, "y": 34, "w": 150, "h": 32, "title": "4K #0"}, {"x": 240, "y": 74, "w": 150, "h": 32, "title": "4K #1"}, {"x": 240, "y": 114, "w": 150, "h": 32, "title": "4K #2"}, {"x": 240, "y": 154, "w": 150, "h": 32, "title": "4K #3"}], "wires": [[170, 50, 240, 50], [170, 90, 240, 90], [170, 130, 240, 130], [170, 170, 240, 170]], "text": [[232, 44, "CS", "e", 10], [232, 84, "CS", "e", 10], [232, 124, "CS", "e", 10], [232, 164, "CS", "e", 10], [230, 210, "low address bits and the data bus go to every chip", "m", 12]]})}`,
  input: {kind: "text", accept: ["3000-3FFF", "3000-3FFF", "3000–3FFF"], label: "Range", placeholder: "e.g. 400-7FF"},
  steps: [
   [`Each chip spans its size`, ``,
    `<p>4096 = 1000<sub>16</sub> words per chip</p>`],
   [`Chip 3`, `Start = chip × size.`,
    `<p>3 × 1000 = 3000; end = 3FFF → <b>3000-3FFF</b></p>`]
  ],
  answer: `<b>3000-3FFF</b>`
 },
 {
  topic: `Hamming: find the error`, ref: `Lecture 28 Review 3 — Hamming code (§7.4)`, slide: 6, difficulty: 2,
  question: `<p>The 12-bit Hamming word below is received (even parity). Recompute the checks. Which bit position is in error?</p>${ENES246.bits({"alt": "Received 12-bit word 001100110110 with positions 1 to 12", "rows": [{"bits": "001100110110", "top": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], "bottom": ["P1", "P2", "", "P4", "", "", "", "P8", "", "", "", ""], "hl": []}], "cw": 28})}`,
  input: {kind: "num", accept: [9], label: "Position in error"},
  steps: [
   [`Recompute each check`, `C<sub>k</sub> = parity over its positions, check bit included.`,
    `<p>C8 = 1, C4 = 0, C2 = 0, C1 = 1</p>`],
   [`Syndrome`, `C8 C4 C2 C1 read as a binary number is the error position.`,
    `<p>1001 = <b>9</b>; flip it to correct</p>`]
  ],
  answer: `<b>bit 9</b>`
 },
 {
  topic: `ROM sizing`, ref: `Lecture 28 Review 4 — ROM sizing (§7.5)`, slide: 8, difficulty: 1,
  question: `<p>What size ROM implements a 5-bit × 3-bit unsigned multiplier?</p>${ENES246.block({"alt": "ROM with inputs from both operands and outputs for the product", "w": 360, "h": 236, "boxes": [{"x": 130, "y": 15, "w": 100, "h": 206, "title": "? × ?", "sub": "ROM", "L": [{"p": "", "x": "a4"}, {"p": "", "x": "a3"}, {"p": "", "x": "a2"}, {"p": "", "x": "a1"}, {"p": "", "x": "a0"}, {"p": "", "x": "b2"}, {"p": "", "x": "b1"}, {"p": "", "x": "b0"}], "R": [{"p": "", "x": "P7"}, {"p": "", "x": "P6"}, {"p": "", "x": "P5"}, {"p": "", "x": "P4"}, {"p": "", "x": "P3"}, {"p": "", "x": "P2"}, {"p": "", "x": "P1"}, {"p": "", "x": "P0"}]}]})}`,
  choices: [`256 × 15: 8 address lines, 15 data lines`, `32 × 8: 5 address lines, 8 data lines`, `256 × 8: 8 address lines, 8 data lines`, `8 × 8: 8 address lines, 8 data lines`],
  correct: ["C"],
  steps: [
   [`Inputs = address lines`, `Every operand bit is an input.`,
    `<p>5 + 3 = 8 → 2<sup>8</sup> = 256 words</p>`],
   [`Outputs = word length`, `The largest product needs n + m bits.`,
    `<p>(31)(7) = 217 &lt; 2<sup>8</sup></p><p><b>256 × 8: 8 address lines, 8 data lines</b></p>`]
  ],
  answer: `<b>256 × 8: 8 address lines, 8 data lines</b>`
 },
 {
  topic: `Read a PLA table`, ref: `Lecture 28 Review 5 — PLA with shared terms (§7.6)`, slide: 9, difficulty: 2,
  question: `<p>The PLA is programmed by the table (T = true output, C = complemented output). For ABC = 111, what are F1 and F2?</p><div class="ckt-row">${ENES246.block({"alt": "PLA with inputs A, B, C, four product terms and outputs F1 (true) and F2 (complemented by the output XOR)", "w": 360, "h": 140, "boxes": [{"x": 100, "y": 20, "w": 150, "h": 100, "title": "PLA", "sub": "4 products", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}], "R": [{"p": "T", "x": "F1"}, {"p": "C", "x": "F2"}]}]})}<table><tr><th>Product</th><th>ABC</th><th>F1</th><th>F2</th></tr><tr><td>AB′</td><td>10-</td><td>1</td><td>1</td></tr><tr><td>AC</td><td>1-1</td><td>1</td><td>–</td></tr><tr><td>BC</td><td>-11</td><td>–</td><td>1</td></tr><tr><td>A′B′C′</td><td>000</td><td>–</td><td>1</td></tr><tr><td></td><td></td><td>T</td><td>C</td></tr></table></div>`,
  input: {kind: "text", accept: ["10"], label: "F1 F2", placeholder: "2 bits"},
  steps: [
   [`Active products`, `A product is 1 when every listed literal matches (– is don't care).`,
    `<p>AC, BC active</p>`],
   [`OR, then the output polarity`, `C means the OR is inverted.`,
    `<p>F1 = 1, F2 = 0 → <b>10</b></p>`]
  ],
  answer: `<b>F1 F2 = 10</b>`
 },
 {
  topic: `Wait states`, ref: `Lecture 28 — common errors in this unit: round clock periods up (§7.2)`, slide: 11, difficulty: 1,
  question: `<p>A 250 MHz CPU reads a memory whose cycle time is 10 ns. How many whole clock periods does a read take?</p>${ENES246.timing({"alt": "CPU clock at 250 MHz (period 4 ns) and a memory cycle of 10 ns", "signals": [{"name": "clk", "v": "10101010"}, {"name": "access", "v": "11111000"}], "unit": 26})}`,
  input: {kind: "num", accept: [3], label: "Clock periods"},
  steps: [
   [`Clock period`, `T = 1/f.`,
    `<p>T = 1/250 MHz = 4 ns</p>`],
   [`Periods`, `Always round up.`,
    `<p>10/4 = 2.5 → <b>3</b></p>`]
  ],
  answer: `<b>3 clock periods</b>`
 }
]);

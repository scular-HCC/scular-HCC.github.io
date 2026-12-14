/* Lecture 28, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(28, [
 {
  variantOf: "L28-7",
  question: `<p>How many 1K × 4 chips make a 4K × 8 memory, and what decoder selects among the rows of chips?</p>${ENES246.block({"alt": "4 rows of chips selected by a decoder", "w": 420, "h": 220, "boxes": [{"x": 90, "y": 30, "w": 80, "h": 160, "title": "2-to-4", "sub": "decoder", "L": [{"p": "", "x": "high bits", "len": 18}]}, {"x": 240, "y": 34, "w": 150, "h": 32, "title": "row: 2 chips #0"}, {"x": 240, "y": 74, "w": 150, "h": 32, "title": "row: 2 chips #1"}, {"x": 240, "y": 114, "w": 150, "h": 32, "title": "row: 2 chips #2"}, {"x": 240, "y": 154, "w": 150, "h": 32, "title": "row: 2 chips #3"}], "wires": [[170, 50, 240, 50], [170, 90, 240, 90], [170, 130, 240, 130], [170, 170, 240, 170]], "text": [[232, 44, "CS", "e", 10], [232, 84, "CS", "e", 10], [232, 124, "CS", "e", 10], [232, 164, "CS", "e", 10], [230, 210, "low address bits and the data bus go to every chip", "m", 12]]})}`,
  choices: [`6 chips; a 2-to-4 decoder`, `8 chips; a 2-to-4 decoder`, `8 chips; a 1-to-2 decoder`, `8 chips; no decoder`],
  correct: ["B"],
  steps: [
   [`Wider`, `Chips side by side add bits per word.`,
    `<p>8/4 = 2 chips per row</p>`],
   [`Deeper`, `Rows of chips add words; a decoder on the high address bits enables one row.`,
    `<p>4K/1K = 4 rows → 2-to-4 decoder</p>`],
   [`Total`, ``,
    `<p><b>8 chips; a 2-to-4 decoder</b></p>`]
  ],
  answer: `<b>8 chips; a 2-to-4 decoder</b>`
 },
 {
  variantOf: "L28-8",
  question: `<p>A memory of 8 chips, each 512 words, is decoded as shown (chip #0 at the lowest addresses). Give the hexadecimal address range of chip #6, as LOW-HIGH.</p>${ENES246.block({"alt": "8 chips of 512 words selected by a decoder on the top address bits", "w": 420, "h": 380, "boxes": [{"x": 90, "y": 30, "w": 80, "h": 320, "title": "3-to-8", "sub": "decoder", "L": [{"p": "", "x": "top bits", "len": 18}]}, {"x": 240, "y": 34, "w": 150, "h": 32, "title": "512 #0"}, {"x": 240, "y": 74, "w": 150, "h": 32, "title": "512 #1"}, {"x": 240, "y": 114, "w": 150, "h": 32, "title": "512 #2"}, {"x": 240, "y": 154, "w": 150, "h": 32, "title": "512 #3"}, {"x": 240, "y": 194, "w": 150, "h": 32, "title": "512 #4"}, {"x": 240, "y": 234, "w": 150, "h": 32, "title": "512 #5"}, {"x": 240, "y": 274, "w": 150, "h": 32, "title": "512 #6"}, {"x": 240, "y": 314, "w": 150, "h": 32, "title": "512 #7"}], "wires": [[170, 50, 240, 50], [170, 90, 240, 90], [170, 130, 240, 130], [170, 170, 240, 170], [170, 210, 240, 210], [170, 250, 240, 250], [170, 290, 240, 290], [170, 330, 240, 330]], "text": [[232, 44, "CS", "e", 10], [232, 84, "CS", "e", 10], [232, 124, "CS", "e", 10], [232, 164, "CS", "e", 10], [232, 204, "CS", "e", 10], [232, 244, "CS", "e", 10], [232, 284, "CS", "e", 10], [232, 324, "CS", "e", 10], [230, 370, "low address bits and the data bus go to every chip", "m", 12]]})}`,
  input: {kind: "text", accept: ["C00-DFF", "C00-DFF", "C00–DFF"], label: "Range", placeholder: "e.g. 400-7FF"},
  steps: [
   [`Each chip spans its size`, ``,
    `<p>512 = 200<sub>16</sub> words per chip</p>`],
   [`Chip 6`, `Start = chip × size.`,
    `<p>6 × 200 = C00; end = DFF → <b>C00-DFF</b></p>`]
  ],
  answer: `<b>C00-DFF</b>`
 },
 {
  variantOf: "L28-9",
  question: `<p>The 12-bit Hamming word below is received (even parity). Recompute the checks. Which bit position is in error?</p>${ENES246.bits({"alt": "Received 12-bit word 001111000011 with positions 1 to 12", "rows": [{"bits": "001111000011", "top": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], "bottom": ["P1", "P2", "", "P4", "", "", "", "P8", "", "", "", ""], "hl": []}], "cw": 28})}`,
  input: {kind: "num", accept: [3], label: "Position in error"},
  steps: [
   [`Recompute each check`, `C<sub>k</sub> = parity over its positions, check bit included.`,
    `<p>C8 = 0, C4 = 0, C2 = 1, C1 = 1</p>`],
   [`Syndrome`, `C8 C4 C2 C1 read as a binary number is the error position.`,
    `<p>0011 = <b>3</b>; flip it to correct</p>`]
  ],
  answer: `<b>bit 3</b>`
 },
 {
  variantOf: "L28-10",
  question: `<p>What size ROM implements a 6-bit × 6-bit unsigned multiplier?</p>${ENES246.block({"alt": "ROM with inputs from both operands and outputs for the product", "w": 360, "h": 324, "boxes": [{"x": 130, "y": 15, "w": 100, "h": 294, "title": "? × ?", "sub": "ROM", "L": [{"p": "", "x": "a5"}, {"p": "", "x": "a4"}, {"p": "", "x": "a3"}, {"p": "", "x": "a2"}, {"p": "", "x": "a1"}, {"p": "", "x": "a0"}, {"p": "", "x": "b5"}, {"p": "", "x": "b4"}, {"p": "", "x": "b3"}, {"p": "", "x": "b2"}, {"p": "", "x": "b1"}, {"p": "", "x": "b0"}], "R": [{"p": "", "x": "P11"}, {"p": "", "x": "P10"}, {"p": "", "x": "P9"}, {"p": "", "x": "P8"}, {"p": "", "x": "P7"}, {"p": "", "x": "P6"}, {"p": "", "x": "P5"}, {"p": "", "x": "P4"}, {"p": "", "x": "P3"}, {"p": "", "x": "P2"}, {"p": "", "x": "P1"}, {"p": "", "x": "P0"}]}]})}`,
  choices: [`4096 × 12: 12 address lines, 12 data lines`, `4096 × 36: 12 address lines, 36 data lines`, `64 × 12: 6 address lines, 12 data lines`, `12 × 12: 12 address lines, 12 data lines`],
  correct: ["A"],
  steps: [
   [`Inputs = address lines`, `Every operand bit is an input.`,
    `<p>6 + 6 = 12 → 2<sup>12</sup> = 4096 words</p>`],
   [`Outputs = word length`, `The largest product needs n + m bits.`,
    `<p>(63)(63) = 3969 &lt; 2<sup>12</sup></p><p><b>4096 × 12: 12 address lines, 12 data lines</b></p>`]
  ],
  answer: `<b>4096 × 12: 12 address lines, 12 data lines</b>`
 },
 {
  variantOf: "L28-11",
  question: `<p>The PLA is programmed by the table (T = true output, C = complemented output). For ABC = 000, what are F1 and F2?</p><div class="ckt-row">${ENES246.block({"alt": "PLA with inputs A, B, C, four product terms and outputs F1 (true) and F2 (complemented by the output XOR)", "w": 360, "h": 140, "boxes": [{"x": 100, "y": 20, "w": 150, "h": 100, "title": "PLA", "sub": "4 products", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}], "R": [{"p": "T", "x": "F1"}, {"p": "C", "x": "F2"}]}]})}<table><tr><th>Product</th><th>ABC</th><th>F1</th><th>F2</th></tr><tr><td>AB′</td><td>10-</td><td>1</td><td>1</td></tr><tr><td>AC</td><td>1-1</td><td>1</td><td>–</td></tr><tr><td>BC</td><td>-11</td><td>–</td><td>1</td></tr><tr><td>A′B′C′</td><td>000</td><td>–</td><td>1</td></tr><tr><td></td><td></td><td>T</td><td>C</td></tr></table></div>`,
  input: {kind: "text", accept: ["00"], label: "F1 F2", placeholder: "2 bits"},
  steps: [
   [`Active products`, `A product is 1 when every listed literal matches (– is don't care).`,
    `<p>A′B′C′ active</p>`],
   [`OR, then the output polarity`, `C means the OR is inverted.`,
    `<p>F1 = 0, F2 = 0 → <b>00</b></p>`]
  ],
  answer: `<b>F1 F2 = 00</b>`
 },
 {
  variantOf: "L28-12",
  question: `<p>A 133 MHz CPU reads a memory whose cycle time is 20 ns. How many whole clock periods does a read take?</p>${ENES246.timing({"alt": "CPU clock at 133 MHz (period 7.52 ns) and a memory cycle of 20 ns", "signals": [{"name": "clk", "v": "10101010"}, {"name": "access", "v": "11111100"}], "unit": 26})}`,
  input: {kind: "num", accept: [3], label: "Clock periods"},
  steps: [
   [`Clock period`, `T = 1/f.`,
    `<p>T = 1/133 MHz = 7.52 ns</p>`],
   [`Periods`, `Always round up.`,
    `<p>20/7.52 = 2.66 → <b>3</b></p>`]
  ],
  answer: `<b>3 clock periods</b>`
 }
]);

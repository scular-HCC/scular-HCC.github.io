/* Lecture 26, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(26, [
 {
  variantOf: "L26-8",
  question: `<p>A 64K × 1 DRAM is organised as a 256 × 256 array (figure). How many decoder outputs are needed, and how many address pins if the row and column addresses share pins?</p>${ENES246.block({"alt": "256 × 256 cell array with a row decoder on the left and a column decoder below", "w": 360, "h": 220, "boxes": [{"x": 30, "y": 30, "w": 70, "h": 140, "title": "row", "sub": "8-to-256"}, {"x": 140, "y": 30, "w": 180, "h": 140, "title": "256 × 256", "sub": "cell array"}, {"x": 140, "y": 180, "w": 180, "h": 30, "title": "column 8-to-256"}], "wires": [[100, 100, 140, 100]]})}`,
  choices: [`65,536 decoder outputs; 16 address pins`, `512 decoder outputs instead of 65,536; 16 address pins with row/column multiplexing`, `512 decoder outputs instead of 65,536; 8 address pins with row/column multiplexing`, `512 decoder outputs instead of 65,536; 9 address pins`],
  correct: ["C"],
  steps: [
   [`Two small decoders`, `One selects a row, the other a column; the cell at the crossing is chosen.`,
    `<p>256 + 256 = 512 outputs, versus 65,536 for one big decoder</p>`],
   [`Multiplexed pins`, `Send the row address, then the column address on the same pins.`,
    `<p>16 address bits / 2 = 8 pins</p>`]
  ],
  answer: `<b>512 decoder outputs instead of 65,536; 8 address pins with row/column multiplexing</b>`
 },
 {
  variantOf: "L26-9",
  question: `<p>How many 2K × 8 chips make a 8K × 16 memory, and what decoder selects among the rows of chips?</p>${ENES246.block({"alt": "4 rows of chips selected by a decoder", "w": 420, "h": 220, "boxes": [{"x": 90, "y": 30, "w": 80, "h": 160, "title": "2-to-4", "sub": "decoder", "L": [{"p": "", "x": "high bits", "len": 18}]}, {"x": 240, "y": 34, "w": 150, "h": 32, "title": "row: 2 chips #0"}, {"x": 240, "y": 74, "w": 150, "h": 32, "title": "row: 2 chips #1"}, {"x": 240, "y": 114, "w": 150, "h": 32, "title": "row: 2 chips #2"}, {"x": 240, "y": 154, "w": 150, "h": 32, "title": "row: 2 chips #3"}], "wires": [[170, 50, 240, 50], [170, 90, 240, 90], [170, 130, 240, 130], [170, 170, 240, 170]], "text": [[232, 44, "CS", "e", 10], [232, 84, "CS", "e", 10], [232, 124, "CS", "e", 10], [232, 164, "CS", "e", 10], [230, 210, "low address bits and the data bus go to every chip", "m", 12]]})}`,
  choices: [`8 chips; a 2-to-4 decoder`, `6 chips; a 2-to-4 decoder`, `8 chips; a 1-to-2 decoder`, `8 chips; no decoder`],
  correct: ["A"],
  steps: [
   [`Wider`, `Chips side by side add bits per word.`,
    `<p>16/8 = 2 chips per row</p>`],
   [`Deeper`, `Rows of chips add words; a decoder on the high address bits enables one row.`,
    `<p>8K/2K = 4 rows → 2-to-4 decoder</p>`],
   [`Total`, ``,
    `<p><b>8 chips; a 2-to-4 decoder</b></p>`]
  ],
  answer: `<b>8 chips; a 2-to-4 decoder</b>`
 },
 {
  variantOf: "L26-10",
  question: `<p>In this 4K × 8 memory, which chip (0–3) holds address 5F0<sub>16</sub>?</p>${ENES246.block({"alt": "4K × 8 memory from four 1K × 8 chips; A11 A10 drive a 2-to-4 decoder whose outputs are the chip selects", "w": 420, "h": 220, "boxes": [{"x": 90, "y": 30, "w": 80, "h": 160, "title": "2-to-4", "sub": "decoder", "L": [{"p": "", "x": "A11 A10", "len": 18}]}, {"x": 240, "y": 34, "w": 150, "h": 32, "title": "1K × 8 #0"}, {"x": 240, "y": 74, "w": 150, "h": 32, "title": "1K × 8 #1"}, {"x": 240, "y": 114, "w": 150, "h": 32, "title": "1K × 8 #2"}, {"x": 240, "y": 154, "w": 150, "h": 32, "title": "1K × 8 #3"}], "wires": [[170, 50, 240, 50], [170, 90, 240, 90], [170, 130, 240, 130], [170, 170, 240, 170]], "text": [[232, 44, "CS", "e", 10], [232, 84, "CS", "e", 10], [232, 124, "CS", "e", 10], [232, 164, "CS", "e", 10], [230, 210, "low address bits and the data bus go to every chip", "m", 12]]})}`,
  input: {kind: "num", accept: [1], label: "Chip number"},
  steps: [
   [`Split the address`, `12 bits: A11A10 select the chip, A9–A0 the word inside it.`,
    `<p>5F0<sub>16</sub> = 0101 1111 0000</p>`],
   [`Chip`, ``,
    `<p>A11A10 = 01 → <b>chip #1</b> (range 400–7FF)</p>`]
  ],
  answer: `<b>chip #1</b>`
 },
 {
  variantOf: "L26-11",
  question: `<p>A memory of 8 chips, each 1K words, is decoded as shown (chip #0 at the lowest addresses). Give the hexadecimal address range of chip #5, as LOW-HIGH.</p>${ENES246.block({"alt": "8 chips of 1K words selected by a decoder on the top address bits", "w": 420, "h": 380, "boxes": [{"x": 90, "y": 30, "w": 80, "h": 320, "title": "3-to-8", "sub": "decoder", "L": [{"p": "", "x": "top bits", "len": 18}]}, {"x": 240, "y": 34, "w": 150, "h": 32, "title": "1K #0"}, {"x": 240, "y": 74, "w": 150, "h": 32, "title": "1K #1"}, {"x": 240, "y": 114, "w": 150, "h": 32, "title": "1K #2"}, {"x": 240, "y": 154, "w": 150, "h": 32, "title": "1K #3"}, {"x": 240, "y": 194, "w": 150, "h": 32, "title": "1K #4"}, {"x": 240, "y": 234, "w": 150, "h": 32, "title": "1K #5"}, {"x": 240, "y": 274, "w": 150, "h": 32, "title": "1K #6"}, {"x": 240, "y": 314, "w": 150, "h": 32, "title": "1K #7"}], "wires": [[170, 50, 240, 50], [170, 90, 240, 90], [170, 130, 240, 130], [170, 170, 240, 170], [170, 210, 240, 210], [170, 250, 240, 250], [170, 290, 240, 290], [170, 330, 240, 330]], "text": [[232, 44, "CS", "e", 10], [232, 84, "CS", "e", 10], [232, 124, "CS", "e", 10], [232, 164, "CS", "e", 10], [232, 204, "CS", "e", 10], [232, 244, "CS", "e", 10], [232, 284, "CS", "e", 10], [232, 324, "CS", "e", 10], [230, 370, "low address bits and the data bus go to every chip", "m", 12]]})}`,
  input: {kind: "text", accept: ["1400-17FF", "1400-17FF", "1400–17FF"], label: "Range", placeholder: "e.g. 400-7FF"},
  steps: [
   [`Each chip spans its size`, ``,
    `<p>1024 = 400<sub>16</sub> words per chip</p>`],
   [`Chip 5`, `Start = chip × size.`,
    `<p>5 × 400 = 1400; end = 17FF → <b>1400-17FF</b></p>`]
  ],
  answer: `<b>1400-17FF</b>`
 },
 {
  variantOf: "L26-12",
  question: `<p>Encode the data <span class="mono">01011101</span> with a 12-bit Hamming code (even parity; check bits at 1, 2, 4, 8, data in order at 3, 5, 6, 7, 9, 10, 11, 12). Give the 12-bit word.</p>${ENES246.bits({"alt": "12-bit Hamming word: check bits P1, P2, P4, P8 at positions 1, 2, 4, 8 are to be found; data in the other positions", "rows": [{"bits": "??0?101?1101", "top": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], "bottom": ["P1", "P2", "", "P4", "", "", "", "P8", "", "", "", ""], "hl": [0, 1, 3, 7]}], "cw": 28})}`,
  input: {kind: "text", accept: ["100110111101"], label: "Code word (positions 1–12)", placeholder: "12 bits"},
  steps: [
   [`Place the data`, ``,
    `<p>??0?101?1101</p>`],
   [`Check bits`, `P<sub>k</sub> makes the parity even over every position whose number has bit k set.`,
    `<table><tr><th>Check</th><th>Positions</th><th>Data</th><th>P</th></tr><tr><td>P1</td><td>3, 5, 7, 9, 11</td><td>0⊕1⊕1⊕1⊕0</td><td>1</td></tr><tr><td>P2</td><td>3, 6, 7, 10, 11</td><td>0⊕0⊕1⊕1⊕0</td><td>0</td></tr><tr><td>P4</td><td>5, 6, 7, 12</td><td>1⊕0⊕1⊕1</td><td>1</td></tr><tr><td>P8</td><td>9, 10, 11, 12</td><td>1⊕1⊕0⊕1</td><td>1</td></tr></table>`],
   [`Word`, ``,
    `<p><b>100110111101</b></p>`]
  ],
  answer: `<b>100110111101</b>`
 },
 {
  variantOf: "L26-13",
  question: `<p>The 12-bit Hamming word below is received (even parity). Recompute the checks. Which bit position is in error?</p>${ENES246.bits({"alt": "Received 12-bit word 110001101000 with positions 1 to 12", "rows": [{"bits": "110001101000", "top": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], "bottom": ["P1", "P2", "", "P4", "", "", "", "P8", "", "", "", ""], "hl": []}], "cw": 28})}`,
  input: {kind: "num", accept: [11], label: "Position in error"},
  steps: [
   [`Recompute each check`, `C<sub>k</sub> = parity over its positions, check bit included.`,
    `<p>C8 = 1, C4 = 0, C2 = 1, C1 = 1</p>`],
   [`Syndrome`, `C8 C4 C2 C1 read as a binary number is the error position.`,
    `<p>1011 = <b>11</b>; flip it to correct</p>`]
  ],
  answer: `<b>bit 11</b>`
 },
 {
  variantOf: "L26-14",
  question: `<p>A (7,4) Hamming word with an extra overall even-parity bit P arrives as shown. The syndrome is 101. What should the decoder conclude?</p>${ENES246.bits({"alt": "Received 7-bit Hamming word plus overall parity P: 11000100", "rows": [{"bits": "11000100", "top": ["1", "2", "3", "4", "5", "6", "7", "P"], "hl": [7]}], "cw": 28})}`,
  choices: [`no error`, `single error at position 5: correct it`, `double error: detect, do not correct`, `single error at position 4: correct it`],
  correct: ["B"],
  steps: [
   [`Syndrome`, ``,
    `<p>C4C2C1 = 101</p>`],
   [`Overall parity`, `Even over all 8 bits means an even number of errors.`,
    `<p>odd</p>`],
   [`Rule`, `syndrome 0 & even: none; ≠0 & odd: one, correct; ≠0 & even: two, detect only.`,
    `<p><b>single error at position 5: correct it</b></p>`]
  ],
  answer: `<b>single error at position 5: correct it</b>`
 }
]);

/* Lecture 26 practice problems: Memory Decoding and Error Correction (Mano & Ciletti §7.3–7.4). */
ENES246.addQuestions(26, [
 {
  topic: `Coincident decoding`, ref: `Lecture 26 §7.3 — coincident decoding`, slide: 4, difficulty: 2,
  question: `<p>A 1K-word memory uses coincident (two-dimensional) decoding with the 10 address bits split 5 and 5. How many decoder output lines are needed, compared with a single 10-to-1024 decoder?</p>`,
  choices: [`10 versus 1024`, `32 versus 1024`, `64 versus 1024`, `512 versus 1024`],
  correct: ["C"],
  steps: [
   [`Split`, `Rows use 5 bits, columns use 5 bits.`, `<p>Two 5-to-32 decoders.</p>`],
   [`Count outputs`, ``, `<p>32 + 32 = 64 lines</p>`],
   [`Selection`, `A word is selected where its row and column lines cross.`, `<p>Versus 1024 lines (and 1024 AND gates) for linear decoding.</p>`]
  ],
  answer: `<b>64 versus 1024</b>`
 },
 {
  topic: `Building a 4K × 8 memory`, ref: `Lecture 26 §7.3 — Example 1, a 4K × 8 memory`, slide: 6, difficulty: 2,
  question: `<p>A 4K × 8 memory is built from 1K × 8 chips. How many chips, how many address lines in total, and which decoder drives the chip selects?</p>`,
  choices: [`4 chips, 12 address lines, a 2-to-4 decoder on the bottom 2 bits`, `4 chips, 10 address lines, no decoder`, `8 chips, 12 address lines, a 3-to-8 decoder`, `4 chips, 12 address lines, a 2-to-4 decoder on the top 2 bits`],
  correct: ["D"],
  steps: [
   [`Chips`, `Words grow: 4K / 1K.`, `<p>4 chips (same word width, so no extra chips across)</p>`],
   [`Address`, `4K = 2<sup>12</sup>.`, `<p>12 lines: A<sub>9</sub>…A<sub>0</sub> go to every chip.</p>`],
   [`Chip select`, `The two extra (high) bits pick one chip.`, `<p>A<sub>11</sub>A<sub>10</sub> → 2-to-4 decoder → CS of chips 0–3.</p>`]
  ],
  answer: `<b>4 chips, 12 address lines, 2-to-4 decoder on A<sub>11</sub>A<sub>10</sub></b>`
 },
 {
  topic: `Wider and deeper`, ref: `Lecture 26 §7.3 — building larger memories; Your turn 1`, slide: 7, difficulty: 2,
  question: `<p>How many 1K × 8 chips are needed to build a 2K × 16 memory?</p>`,
  input: { kind: "num", accept: [4], label: "Number of chips" },
  steps: [
   [`Width`, `16-bit words need two 8-bit chips side by side.`, `<p>2 chips per bank</p>`],
   [`Depth`, `2K words need two banks of 1K.`, `<p>2 banks</p>`],
   [`Total`, `Check with bits: 2K×16 / (1K×8).`, `<p>2 × 2 = 4 chips (32 Kbit / 8 Kbit = 4) ✔</p>`]
  ],
  answer: `<b>4 chips</b>`
 },
 {
  topic: `Number of Hamming check bits`, ref: `Lecture 26 §7.4 — the Hamming code`, slide: 10, difficulty: 1,
  question: `<p>How many Hamming check bits are needed to correct single errors in a 16-bit data word?</p>`,
  input: { kind: "num", accept: [5], label: "Check bits k" },
  steps: [
   [`Condition`, `2<sup>k</sup> − 1 ≥ n + k (every single error position, plus "no error", needs its own syndrome).`, `<p>n = 16</p>`],
   [`Try k`, ``, `<p>k = 4: 15 ≥ 20? No. k = 5: 31 ≥ 21 ✔</p>`],
   [`Code length`, ``, `<p>16 + 5 = 21 bits</p>`]
  ],
  answer: `<b>5 check bits</b> (21-bit code word)`
 },
 {
  topic: `Encode 8 data bits`, ref: `Lecture 26 §7.4 — Example 2, encode 8 data bits`, slide: 11, difficulty: 3,
  question: `<p>Encode the data 1100 0100 in a 12-bit Hamming code. Check bits sit at positions 1, 2, 4, 8; data bits fill 3, 5, 6, 7, 9, 10, 11, 12 in order (even parity). Give the 12-bit code word, position 1 first.</p>`,
  input: { kind: "text", accept: ["001110010100"], label: "Code word (positions 1–12)", placeholder: "12 bits" },
  steps: [
   [`Place the data`, `Positions 3, 5, 6, 7, 9, 10, 11, 12 ← 1, 1, 0, 0, 0, 1, 0, 0.`, `<p>Bit 3 = 1, 5 = 1, 6 = 0, 7 = 0, 9 = 0, 10 = 1, 11 = 0, 12 = 0</p>`],
   [`P1 and P2`, `P1 covers positions with bit 0 set (3, 5, 7, 9, 11); P2 covers 3, 6, 7, 10, 11.`, `<p>P1 = 1⊕1⊕0⊕0⊕0 = 0. P2 = 1⊕0⊕0⊕1⊕0 = 0</p>`],
   [`P4 and P8`, `P4 covers 5, 6, 7, 12; P8 covers 9, 10, 11, 12.`, `<p>P4 = 1⊕0⊕0⊕0 = 1. P8 = 0⊕1⊕0⊕0 = 1</p>`],
   [`Assemble`, ``, `<p>0 0 1 1 1 0 0 1 0 1 0 0</p>`]
  ],
  answer: `<b>0011 1001 0100</b>`
 },
 {
  topic: `Find and fix an error`, ref: `Lecture 26 §7.4 — Example 3, find and fix an error`, slide: 12, difficulty: 3,
  question: `<p>The code word 0011 1001 0100 is received as <span class="mono">0011 0001 0100</span>. Compute the syndrome C<sub>8</sub>C<sub>4</sub>C<sub>2</sub>C<sub>1</sub>. Which bit is wrong?</p>`,
  input: { kind: "text", accept: ["0101"], label: "Syndrome C8 C4 C2 C1", placeholder: "4 bits" },
  steps: [
   [`Check equations`, `C<sub>i</sub> = XOR of all positions (check bit included) that P<sub>i</sub> covers.`, `<p>C1: 1,3,5,7,9,11. C2: 2,3,6,7,10,11. C4: 4,5,6,7,12. C8: 8,9,10,11,12.</p>`],
   [`Evaluate`, `Received bits by position: 1:0 2:0 3:1 4:1 5:0 6:0 7:0 8:1 9:0 10:1 11:0 12:0.`, `<p>C1 = 0⊕1⊕0⊕0⊕0⊕0 = 1. C2 = 0⊕1⊕0⊕0⊕1⊕0 = 0. C4 = 1⊕0⊕0⊕0⊕0 = 1. C8 = 1⊕0⊕1⊕0⊕0 = 0.</p>`],
   [`Locate`, `The syndrome read as a number is the error position.`, `<p>C = 0101 = 5 → flip bit 5 back to 1.</p>`]
  ],
  answer: `<b>Syndrome 0101: bit 5 is in error</b>`
 },
 {
  topic: `SEC-DED`, ref: `Lecture 26 §7.4 — SEC-DED: detect two errors`, slide: 15, difficulty: 2,
  question: `<p>A SEC-DED code adds an overall parity bit P to the Hamming code. After receiving a word, the syndrome C ≠ 0 and the overall parity check passes (P = 0). What happened?</p>`,
  choices: [`A double error: detected but not correctable`, `A single error: correct it using C`, `No error`, `An error in the overall parity bit only`],
  correct: ["A"],
  steps: [
   [`Four cases`, `Combine C and the overall parity P.`, `<p>C = 0, P = 0: no error. C ≠ 0, P = 1: single error, correctable.</p>`],
   [`Other cases`, ``, `<p>C ≠ 0, P = 0: double error. C = 0, P = 1: the extra parity bit itself is wrong.</p>`],
   [`This case`, ``, `<p>C ≠ 0 with P = 0 → two errors: detected, not correctable.</p>`]
  ],
  answer: `<b>A</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Coincident decoding`, ref: `Lecture 26 §7.3 — coincident decoding; Your turn 1(b)`, slide: 4, difficulty: 2,
  question: `<p>A 1M × 1 DRAM is organised as a 1024 × 1024 array (figure). How many decoder outputs are needed, and how many address pins if the row and column addresses share pins?</p>${ENES246.block({"alt": "1024 × 1024 cell array with a row decoder on the left and a column decoder below", "w": 360, "h": 220, "boxes": [{"x": 30, "y": 30, "w": 70, "h": 140, "title": "row", "sub": "10-to-1024"}, {"x": 140, "y": 30, "w": 180, "h": 140, "title": "1024 × 1024", "sub": "cell array"}, {"x": 140, "y": 180, "w": 180, "h": 30, "title": "column 10-to-1024"}], "wires": [[100, 100, 140, 100]]})}`,
  choices: [`2048 decoder outputs instead of 1,048,576; 10 address pins with row/column multiplexing`, `1,048,576 decoder outputs; 20 address pins`, `2048 decoder outputs instead of 1,048,576; 20 address pins with row/column multiplexing`, `2048 decoder outputs instead of 1,048,576; 11 address pins`],
  correct: ["A"],
  steps: [
   [`Two small decoders`, `One selects a row, the other a column; the cell at the crossing is chosen.`,
    `<p>1024 + 1024 = 2048 outputs, versus 1,048,576 for one big decoder</p>`],
   [`Multiplexed pins`, `Send the row address, then the column address on the same pins.`,
    `<p>20 address bits / 2 = 10 pins</p>`]
  ],
  answer: `<b>2048 decoder outputs instead of 1,048,576; 10 address pins with row/column multiplexing</b>`
 },
 {
  topic: `How many chips?`, ref: `Lecture 26 §7.3 — building larger memories; Your turn 1(a)`, slide: 5, difficulty: 1,
  question: `<p>How many 4K × 8 chips make a 16K × 32 memory, and what decoder selects among the rows of chips?</p>${ENES246.block({"alt": "4 rows of chips selected by a decoder", "w": 420, "h": 220, "boxes": [{"x": 90, "y": 30, "w": 80, "h": 160, "title": "2-to-4", "sub": "decoder", "L": [{"p": "", "x": "high bits", "len": 18}]}, {"x": 240, "y": 34, "w": 150, "h": 32, "title": "row: 4 chips #0"}, {"x": 240, "y": 74, "w": 150, "h": 32, "title": "row: 4 chips #1"}, {"x": 240, "y": 114, "w": 150, "h": 32, "title": "row: 4 chips #2"}, {"x": 240, "y": 154, "w": 150, "h": 32, "title": "row: 4 chips #3"}], "wires": [[170, 50, 240, 50], [170, 90, 240, 90], [170, 130, 240, 130], [170, 170, 240, 170]], "text": [[232, 44, "CS", "e", 10], [232, 84, "CS", "e", 10], [232, 124, "CS", "e", 10], [232, 164, "CS", "e", 10], [230, 210, "low address bits and the data bus go to every chip", "m", 12]]})}`,
  choices: [`8 chips; a 2-to-4 decoder`, `16 chips; no decoder`, `16 chips; a 2-to-4 decoder`, `32 chips; a 3-to-8 decoder`],
  correct: ["C"],
  steps: [
   [`Wider`, `Chips side by side add bits per word.`,
    `<p>32/8 = 4 chips per row</p>`],
   [`Deeper`, `Rows of chips add words; a decoder on the high address bits enables one row.`,
    `<p>16K/4K = 4 rows → 2-to-4 decoder</p>`],
   [`Total`, ``,
    `<p><b>16 chips; a 2-to-4 decoder</b></p>`]
  ],
  answer: `<b>16 chips; a 2-to-4 decoder</b>`
 },
 {
  topic: `Which chip holds an address?`, ref: `Lecture 26 §7.3 — Example 1, a 4K × 8 memory; Your turn 1(c)`, slide: 6, difficulty: 1,
  question: `<p>In this 4K × 8 memory, which chip (0–3) holds address A7C<sub>16</sub>?</p>${ENES246.block({"alt": "4K × 8 memory from four 1K × 8 chips; A11 A10 drive a 2-to-4 decoder whose outputs are the chip selects", "w": 420, "h": 220, "boxes": [{"x": 90, "y": 30, "w": 80, "h": 160, "title": "2-to-4", "sub": "decoder", "L": [{"p": "", "x": "A11 A10", "len": 18}]}, {"x": 240, "y": 34, "w": 150, "h": 32, "title": "1K × 8 #0"}, {"x": 240, "y": 74, "w": 150, "h": 32, "title": "1K × 8 #1"}, {"x": 240, "y": 114, "w": 150, "h": 32, "title": "1K × 8 #2"}, {"x": 240, "y": 154, "w": 150, "h": 32, "title": "1K × 8 #3"}], "wires": [[170, 50, 240, 50], [170, 90, 240, 90], [170, 130, 240, 130], [170, 170, 240, 170]], "text": [[232, 44, "CS", "e", 10], [232, 84, "CS", "e", 10], [232, 124, "CS", "e", 10], [232, 164, "CS", "e", 10], [230, 210, "low address bits and the data bus go to every chip", "m", 12]]})}`,
  input: {kind: "num", accept: [2], label: "Chip number"},
  steps: [
   [`Split the address`, `12 bits: A11A10 select the chip, A9–A0 the word inside it.`,
    `<p>A7C<sub>16</sub> = 1010 0111 1100</p>`],
   [`Chip`, ``,
    `<p>A11A10 = 10 → <b>chip #2</b> (range 800–BFF)</p>`]
  ],
  answer: `<b>chip #2</b>`
 },
 {
  topic: `Address range of a chip`, ref: `Lecture 26 §7.3 — Example 1, address ranges in hexadecimal`, slide: 6, difficulty: 1,
  question: `<p>A memory of 4 chips, each 2K words, is decoded as shown (chip #0 at the lowest addresses). Give the hexadecimal address range of chip #2, as LOW-HIGH.</p>${ENES246.block({"alt": "4 chips of 2K words selected by a decoder on the top address bits", "w": 420, "h": 220, "boxes": [{"x": 90, "y": 30, "w": 80, "h": 160, "title": "2-to-4", "sub": "decoder", "L": [{"p": "", "x": "top bits", "len": 18}]}, {"x": 240, "y": 34, "w": 150, "h": 32, "title": "2K #0"}, {"x": 240, "y": 74, "w": 150, "h": 32, "title": "2K #1"}, {"x": 240, "y": 114, "w": 150, "h": 32, "title": "2K #2"}, {"x": 240, "y": 154, "w": 150, "h": 32, "title": "2K #3"}], "wires": [[170, 50, 240, 50], [170, 90, 240, 90], [170, 130, 240, 130], [170, 170, 240, 170]], "text": [[232, 44, "CS", "e", 10], [232, 84, "CS", "e", 10], [232, 124, "CS", "e", 10], [232, 164, "CS", "e", 10], [230, 210, "low address bits and the data bus go to every chip", "m", 12]]})}`,
  input: {kind: "text", accept: ["1000-17FF", "1000-17FF", "1000–17FF"], label: "Range", placeholder: "e.g. 400-7FF"},
  steps: [
   [`Each chip spans its size`, ``,
    `<p>2048 = 800<sub>16</sub> words per chip</p>`],
   [`Chip 2`, `Start = chip × size.`,
    `<p>2 × 800 = 1000; end = 17FF → <b>1000-17FF</b></p>`]
  ],
  answer: `<b>1000-17FF</b>`
 },
 {
  topic: `Encode 8 data bits`, ref: `Lecture 26 §7.4 — Example 2, encode 8 data bits`, slide: 11, difficulty: 2,
  question: `<p>Encode the data <span class="mono">10110010</span> with a 12-bit Hamming code (even parity; check bits at 1, 2, 4, 8, data in order at 3, 5, 6, 7, 9, 10, 11, 12). Give the 12-bit word.</p>${ENES246.bits({"alt": "12-bit Hamming word: check bits P1, P2, P4, P8 at positions 1, 2, 4, 8 are to be found; data in the other positions", "rows": [{"bits": "??1?011?0010", "top": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], "bottom": ["P1", "P2", "", "P4", "", "", "", "P8", "", "", "", ""], "hl": [0, 1, 3, 7]}], "cw": 28})}`,
  input: {kind: "text", accept: ["101001110010"], label: "Code word (positions 1–12)", placeholder: "12 bits"},
  steps: [
   [`Place the data`, ``,
    `<p>??1?011?0010</p>`],
   [`Check bits`, `P<sub>k</sub> makes the parity even over every position whose number has bit k set.`,
    `<table><tr><th>Check</th><th>Positions</th><th>Data</th><th>P</th></tr><tr><td>P1</td><td>3, 5, 7, 9, 11</td><td>1⊕0⊕1⊕0⊕1</td><td>1</td></tr><tr><td>P2</td><td>3, 6, 7, 10, 11</td><td>1⊕1⊕1⊕0⊕1</td><td>0</td></tr><tr><td>P4</td><td>5, 6, 7, 12</td><td>0⊕1⊕1⊕0</td><td>0</td></tr><tr><td>P8</td><td>9, 10, 11, 12</td><td>0⊕0⊕1⊕0</td><td>1</td></tr></table>`],
   [`Word`, ``,
    `<p><b>101001110010</b></p>`]
  ],
  answer: `<b>101001110010</b>`
 },
 {
  topic: `Find the bad bit`, ref: `Lecture 26 §7.4 — Example 3, find and fix an error`, slide: 12, difficulty: 2,
  question: `<p>The 12-bit Hamming word below is received (even parity). Recompute the checks. Which bit position is in error?</p>${ENES246.bits({"alt": "Received 12-bit word 001111010100 with positions 1 to 12", "rows": [{"bits": "001111010100", "top": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], "bottom": ["P1", "P2", "", "P4", "", "", "", "P8", "", "", "", ""], "hl": []}], "cw": 28})}`,
  input: {kind: "num", accept: [6], label: "Position in error"},
  steps: [
   [`Recompute each check`, `C<sub>k</sub> = parity over its positions, check bit included.`,
    `<p>C8 = 0, C4 = 1, C2 = 1, C1 = 0</p>`],
   [`Syndrome`, `C8 C4 C2 C1 read as a binary number is the error position.`,
    `<p>0110 = <b>6</b>; flip it to correct</p>`]
  ],
  answer: `<b>bit 6</b>`
 },
 {
  topic: `SEC-DED decision`, ref: `Lecture 26 §7.4 — SEC-DED: detect two errors`, slide: 15, difficulty: 3,
  question: `<p>A (7,4) Hamming word with an extra overall even-parity bit P arrives as shown. The syndrome is 101. What should the decoder conclude?</p>${ENES246.bits({"alt": "Received 7-bit Hamming word plus overall parity P: 10010000", "rows": [{"bits": "10010000", "top": ["1", "2", "3", "4", "5", "6", "7", "P"], "hl": [7]}], "cw": 28})}`,
  choices: [`no error`, `single error at position 5: correct it`, `single error at position 4: correct it`, `double error: detect, do not correct`],
  correct: ["D"],
  steps: [
   [`Syndrome`, ``,
    `<p>C4C2C1 = 101</p>`],
   [`Overall parity`, `Even over all 8 bits means an even number of errors.`,
    `<p>even</p>`],
   [`Rule`, `syndrome 0 & even: none; ≠0 & odd: one, correct; ≠0 & even: two, detect only.`,
    `<p><b>double error: detect, do not correct</b></p>`]
  ],
  answer: `<b>double error: detect, do not correct</b>`
 }
]);

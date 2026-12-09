/* Lecture 26 practice problems: Memory Decoding and Error Correction (Mano & Ciletti §7.3–7.4). */
ENES246.addQuestions(26, [
 {
  topic: `Coincident decoding`, ref: `Lecture 26 §7.3 — coincident decoding`, slide: 4, difficulty: 2,
  question: `<p>A 1K-word memory uses coincident (two-dimensional) decoding with the 10 address bits split 5 and 5. How many decoder output lines are needed, compared with a single 10-to-1024 decoder?</p>`,
  choices: [`64 versus 1024`, `32 versus 1024`, `10 versus 1024`, `512 versus 1024`],
  correct: ["A"],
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
  choices: [`4 chips, 12 address lines, a 2-to-4 decoder on the top 2 bits`, `4 chips, 10 address lines, no decoder`, `8 chips, 12 address lines, a 3-to-8 decoder`, `4 chips, 12 address lines, a 2-to-4 decoder on the bottom 2 bits`],
  correct: ["A"],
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
 }
]);

/* Lecture 2 practice problems: Binary Codes and Binary Logic (Mano & Ciletti §1.7–1.9). */
ENES246.addQuestions(2, [
 {
  topic: `Binary versus BCD`, ref: `Lecture 2 §1.7 — Example 1, binary versus BCD`, slide: 5, difficulty: 1,
  question: `<p>Write (593)<sub>10</sub> in BCD. How many bits does BCD use, compared with straight binary?</p>`,
  choices: [`0101 1001 0011 — 12 bits vs 10 bits`, `10 0101 0001 — 10 bits vs 10 bits`, `0101 1001 0011 — 12 bits vs 12 bits`, `1000 1100 0110 — 12 bits vs 10 bits`],
  correct: ["A"],
  steps: [
   [`One group per digit`, `BCD codes each decimal digit separately with its 4-bit binary value.`,
    `<p>5 → 0101, 9 → 1001, 3 → 0011, so (0101 1001 0011)<sub>BCD</sub>: 12 bits.</p>`],
   [`Straight binary`, `Find the smallest power of 2 above 593.`,
    `<p>2<sup>9</sup> = 512 ≤ 593 < 1024 = 2<sup>10</sup>, so binary needs 10 bits: 593 = (10 0101 0001)<sub>2</sub>.</p>`],
   [`Compare`, `Choice D is excess-3, not BCD.`,
    `<p>BCD costs 2 more bits here but drives decimal displays with no conversion.</p>`]
  ],
  answer: `<b>(0101 1001 0011)<sub>BCD</sub>, 12 bits versus 10 bits in binary</b>`
 },
 {
  topic: `Excess-3 and 2421 codes`, ref: `Lecture 2 §1.7 — four codes for the decimal digits`, slide: 4, difficulty: 1,
  question: `<p>Encode the decimal number 47 in <b>excess-3</b> (8 bits).</p>`,
  input: { kind: "text", accept: ["01111010"], label: "Excess-3 code", placeholder: "xxxx xxxx" },
  steps: [
   [`Add 3 to each digit`, `Excess-3 = BCD + 0011, applied digit by digit.`,
    `<p>4 + 3 = 7, 7 + 3 = 10.</p>`],
   [`Write 4 bits per digit`, `10 is still one 4-bit group in excess-3.`,
    `<p>7 → 0111, 10 → 1010, so 47 → 0111 1010.</p>`],
   [`Compare with 2421`, `2421 is a weighted code: digit = sum of weights of the 1 bits.`,
    `<p>For contrast, in 2421: 4 = 0100, 7 = 1101 (2+4+1 = 7). Excess-3 and 2421 are both self-complementing.</p>`]
  ],
  answer: `<b>47 → 0111 1010</b> (excess-3)`
 },
 {
  topic: `Binary to Gray code`, ref: `Lecture 2 §1.7 — Example 2, Gray code both ways`, slide: 7, difficulty: 2,
  question: `<p>Convert binary <span class="mono">1101 0011</span> to Gray code.</p>`,
  input: { kind: "text", accept: ["10111010"], label: "Gray code", placeholder: "xxxx xxxx" },
  steps: [
   [`Copy the MSB`, `The leftmost Gray bit equals the leftmost binary bit.`, `<p>g<sub>7</sub> = b<sub>7</sub> = 1</p>`],
   [`XOR neighbouring binary bits`, `g<sub>i</sub> = b<sub>i+1</sub> ⊕ b<sub>i</sub>, working left to right.`,
    `<p>1⊕1 = 0, 1⊕0 = 1, 0⊕1 = 1, 1⊕0 = 1, 0⊕0 = 0, 0⊕1 = 1, 1⊕1 = 0</p>`],
   [`Write the result`, `You should have 8 Gray bits.`, `<p>Gray = 1011 1010</p>`]
  ],
  answer: `<b>1011 1010</b>`
 },
 {
  topic: `Gray code to binary`, ref: `Lecture 2 §1.7 — Example 2, Gray code both ways`, slide: 7, difficulty: 2,
  question: `<p>Convert Gray code <span class="mono">1011</span> to binary.</p>`,
  input: { kind: "text", accept: ["1101"], label: "Binary", placeholder: "xxxx" },
  steps: [
   [`Copy the MSB`, `b<sub>3</sub> = g<sub>3</sub>.`, `<p>b<sub>3</sub> = 1</p>`],
   [`XOR with the binary bit just found`, `b<sub>i</sub> = b<sub>i+1</sub> ⊕ g<sub>i</sub> — note: the previous BINARY bit, not the previous Gray bit.`,
    `<p>b<sub>2</sub> = 1⊕0 = 1, b<sub>1</sub> = 1⊕1 = 0, b<sub>0</sub> = 0⊕1 = 1</p>`],
   [`Check`, `Convert back to Gray.`, `<p>1101 → 1, 1⊕1=0, 1⊕0=1, 0⊕1=1 → 1011 ✔</p>`]
  ],
  answer: `<b>1101</b> (decimal 13)`
 },
 {
  topic: `Generating a parity bit`, ref: `Lecture 2 §1.7 — ASCII and the parity bit`, slide: 8, difficulty: 1,
  question: `<p>ASCII ‘C’ is <span class="mono">100 0011</span>. Write the 8-bit word sent with <b>even</b> parity (parity bit in front).</p>`,
  input: { kind: "text", accept: ["11000011"], label: "8-bit word", placeholder: "P xxx xxxx" },
  steps: [
   [`Count the 1s in the data`, `Count only the 7 data bits.`, `<p>1 0 0 0 0 1 1 → three 1s.</p>`],
   [`Choose P`, `Even parity: the TOTAL number of 1s (data + P) must be even.`, `<p>Three is odd, so P = 1.</p>`],
   [`Write the word`, `Put P in the leftmost position.`, `<p>1 100 0011. (With odd parity it would be 0 100 0011.)</p>`]
  ],
  answer: `<b>1100 0011</b>`
 },
 {
  topic: `Checking parity`, ref: `Lecture 2 §1.7 — Example 3, checking parity`, slide: 9, difficulty: 2,
  question: `<p>Words are sent with <b>odd</b> parity. Which received words does the receiver flag as errors?</p>`,
  multi: true,
  choices: [`1010 1100`, `0110 0001`, `1111 0000`, `0000 0001`],
  correct: ["A", "C"],
  steps: [
   [`Rule`, `With odd parity, a correct word has an odd number of 1s in all 8 bits, parity bit included.`, `<p>Count the 1s in each received word; an even count is flagged.</p>`],
   [`Count`, `Write each count down.`,
    `<p>A: 1+0+1+0+1+1+0+0 = 4 (even) → flagged.<br>B: 0+1+1+0+0+0+0+1 = 3 (odd) → passes.<br>C: 1+1+1+1+0+0+0+0 = 4 (even) → flagged.<br>D: 1 (odd) → passes.</p>`],
   [`Limits`, `Can one parity bit catch a two-bit error?`,
    `<p>Parity detects any odd number of bit errors and corrects none. B or D could still hide a two-bit error.</p>`]
  ],
  answer: `<b>A and C</b> are flagged`
 },
 {
  topic: `Timing diagram: AND, OR, XOR`, ref: `Lecture 2 §1.9 — Example 4, reading a timing diagram`, slide: 16, difficulty: 1,
  question: `<p>Inputs A and B take these values in six equal intervals (no gate delay):</p>
<table><tr><th>A</th><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td></tr><tr><th>B</th><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr></table>
<p>Give the 6-interval output of an <b>OR</b> gate.</p>`,
  input: { kind: "text", accept: ["011111"], label: "OR output, six bits", placeholder: "xxxxxx" },
  steps: [
   [`Read one column at a time`, `OR is 0 only when both inputs are 0.`, `<p>Only interval 1 has A = B = 0.</p>`],
   [`OR output`, `All other intervals give 1.`, `<p>OR = 0 1 1 1 1 1</p>`],
   [`For comparison`, `AND is 1 only when both are 1; XOR is 1 where they differ.`,
    `<p>AND = 0 0 1 0 1 0, XOR = 0 1 0 1 0 1</p>`]
  ],
  answer: `<b>OR = 0 1 1 1 1 1</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `BCD and excess-3`, ref: `Lecture 2 §1.7 — Your turn 1(a), (729)₁₀ in BCD and excess-3`, slide: 10, difficulty: 1,
  question: `<p>Write <span class="mono">(846)<sub>10</sub></span> in <b>excess-3</b> code: one 4-bit group per decimal digit.</p>${ENES246.bits({"alt": "Three 4-bit groups, one per decimal digit 8, 4, 6", "rows": [{"bits": "????????????", "gaps": [4, 8], "bottom": ["", "", "", "8", "", "", "", "4", "", "", "", "6"], "label": "XS-3"}], "lw": 50})}`,
  input: {kind: "text", accept: ["1011 0111 1001", "101101111001"], label: "excess-3 (12 bits)", placeholder: "xxxx xxxx xxxx"},
  steps: [
   [`Code digit by digit`, `Decimal codes encode each digit separately; they do not convert the whole number to binary.`,
    `<p>Digits: 8, 4, 6</p>`],
   [`Look up each digit`, `BCD is the 4-bit binary value of the digit; excess-3 is the digit + 3 in binary.`,
    `<p>BCD: 1000 0100 0110<br>Excess-3: 1011 0111 1001</p>`],
   [`Answer`, `Keep the groups in the same order as the digits.`,
    `<p><b>1011 0111 1001</b></p>`]
  ],
  answer: `<b>(846)<sub>10</sub> = 1011 0111 1001</b> in excess-3`
 },
 {
  topic: `Binary versus BCD: bit count`, ref: `Lecture 2 §1.7 — Example 1, binary versus BCD; concept check 1`, slide: 5, difficulty: 1,
  question: `<p>The figure shows 395 stored in straight binary and in BCD. How many <b>more</b> bits does BCD use than binary?</p>${ENES246.bits({"alt": "The number 395 in binary (9 bits) and in BCD (12 bits)", "rows": [{"label": "binary", "bits": "110001011"}, {"label": "BCD", "bits": "001110010101", "gaps": [4, 8]}], "lw": 62, "cw": 22})}`,
  input: {kind: "num", accept: [3], label: "Extra bits"},
  steps: [
   [`Binary bits`, `The smallest n with 2<sup>n</sup> &gt; N.`,
    `<p>2<sup>8</sup> = 256 ≤ 395 &lt; 2<sup>9</sup>: 9 bits</p>`],
   [`BCD bits`, `4 bits for every decimal digit.`,
    `<p>3 digits × 4 = 12 bits</p>`],
   [`Difference`, `BCD wastes 6 of the 16 patterns of every group.`,
    `<p>12 − 9 = <b>3</b></p>`]
  ],
  answer: `<b>3 more bits</b> (12 versus 9)`
 },
 {
  topic: `Gray code both ways`, ref: `Lecture 2 §1.7 — Your turn 1(b), decimal to Gray and back`, slide: 10, difficulty: 1,
  question: `<p>Write 11 in 4-bit Gray code, and find the decimal value of the Gray word <span class="mono">1101</span>.</p>${ENES246.bits({"alt": "Row 1: 11 in binary, Gray cells to fill. Row 2: Gray word 1101, binary cells to fill", "rows": [{"label": "11 binary", "bits": "1011"}, {"label": "Gray", "bits": "????"}, {"label": "Gray", "bits": "1101"}, {"label": "binary", "bits": "????"}], "lw": 86})}`,
  choices: [`1101 and 9`, `1110 and 9`, `1110 and 11`, `0110 and 13`],
  correct: ["B"],
  steps: [
   [`Binary to Gray`, `Copy the MSB; each next Gray bit is the XOR of adjacent binary bits.`,
    `<p>11 = 1011 → Gray 1110</p>`],
   [`Gray to binary`, `Copy the MSB; each next binary bit = previous binary bit ⊕ next Gray bit.`,
    `<p>1101 → binary 1001 = 9</p>`],
   [`Check`, `Convert back.`,
    `<p>Gray of 9 = 1101 ✔</p>`]
  ],
  answer: `<b>1110 and 9</b>`
 },
 {
  topic: `ASCII with a parity bit`, ref: `Lecture 2 §1.7 — Your turn 1(c), parity bit on the left`, slide: 10, difficulty: 1,
  question: `<p>ASCII 'R' = <span class="mono">101 0010</span>. Give the 8-bit word with <b>odd</b> parity, parity bit on the left.</p>${ENES246.bits({"alt": "An 8-bit word: parity bit P (to find) on the left, then the 7-bit ASCII code of R, 1010010", "rows": [{"bits": "?1010010", "top": ["P", "b6", "b5", "b4", "b3", "b2", "b1", "b0"], "hl": [0]}]})}`,
  input: {kind: "text", accept: ["01010010", "0101 0010"], label: "8-bit word", placeholder: "xxxx xxxx"},
  steps: [
   [`Count the 1s`, `Count only the 7 data bits.`,
    `<p>1010010 has 3 ones.</p>`],
   [`Choose P`, `With odd parity the total number of 1s, P included, must be odd.`,
    `<p>P = 0 → total 3 ones</p>`],
   [`Write the word`, `P goes in the leftmost position.`,
    `<p><b>0101 0010</b></p>`]
  ],
  answer: `<b>0101 0010</b>`
 },
 {
  topic: `Draw the output of a gate network`, ref: `Lecture 2 §1.9 — Your turn 2, draw F = (A + B)C′`, slide: 17, difficulty: 2,
  question: `<p>For F = (A + B)C′ and the inputs below (no gate delay), give F in each of the 8 intervals as a string of 8 bits, left to right.</p>${ENES246.timing({"alt": "Waveforms over 8 equal intervals: A = 00111100, B = 01100110, C = 00001111; F is to be found", "signals": [{"name": "A", "v": "00111100"}, {"name": "B", "v": "01100110"}, {"name": "C", "v": "00001111"}, {"name": "F", "v": "????????"}], "marks": [], "unit": 34})}`,
  input: {kind: "text", accept: ["01110000"], label: "F, intervals 1–8", placeholder: "8 bits"},
  steps: [
   [`Read the inputs per interval`, `Write A, B, C as columns, one per interval.`,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><td>A</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>B</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>C</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr></table>`],
   [`Evaluate`, `Apply F = (A + B)C′ column by column.`,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><td>F</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table>`],
   [`Draw`, `F is high exactly in the intervals where it is 1.`,
    `<p>F = <b>01110000</b></p>`]
  ],
  answer: `<b>F = 01110000</b>`
 },
 {
  topic: `Reading a register`, ref: `Lecture 2 §1.8 — binary storage: the code is an interpretation`, slide: 13, difficulty: 2,
  question: `<p>The register below holds <span class="mono">0110 1001 0101 0111</span>. What does it mean as an unsigned binary integer, and as four BCD digits?</p>${ENES246.bits({"alt": "A 16-bit register holding 0110 1001 0101 0111", "rows": [{"bits": "0110100101010111", "gaps": [4, 8, 12], "label": "R"}], "lw": 22, "cw": 24})}`,
  choices: [`6957 as binary, 26967 as BCD`, `26967 as binary, 7596 as BCD`, `59735 as binary, 6957 as BCD`, `26967 as binary, 6957 as BCD`],
  correct: ["D"],
  steps: [
   [`Binary integer`, `Add the weights of the 1 bits, or use hex: each group of 4 is one hex digit.`,
    `<p>0110 1001 0101 0111 = (6957)<sub>16</sub> = 26967</p>`],
   [`BCD`, `Each group of 4 is one decimal digit (0–9).`,
    `<p>0110 | 1001 | 0101 | 0111 → 6 9 5 7</p>`],
   [`Interpretation`, `The register stores bits; the code decides what they mean.`,
    `<p><b>26967 as binary, 6957 as BCD</b></p>`]
  ],
  answer: `<b>26967 as binary, 6957 as BCD</b>`
 },
 {
  topic: `Self-complementing codes`, ref: `Lecture 2 §1.7 — four codes: inverting the bits gives 9 − d`, slide: 4, difficulty: 2,
  question: `<p>The 2421 code word <span class="mono">1101</span> is shown with its weights. Which digit does it encode, and which digit does the word with every bit inverted encode?</p>${ENES246.bits({"alt": "The 2421 code word 1101 with weights 2 4 2 1, and the inverted word below", "rows": [{"label": "word", "bits": "1101", "top": ["2", "4", "2", "1"]}, {"label": "inverted", "bits": "0010"}], "lw": 70})}`,
  choices: [`7; inverted it is 7`, `13; inverted it is 2`, `7; inverted it is 2`, `2; inverted it is 7`],
  correct: ["C"],
  steps: [
   [`Weighted code`, `Digit = sum of the weights of the 1 bits.`,
    `<p>1101: 2 + 4 + 1 = 7</p>`],
   [`Invert`, `Invert every bit and add the weights again.`,
    `<p>0010: 2 = 2</p>`],
   [`Self-complementing`, `Inverting gives the 9's complement of the digit.`,
    `<p>9 − 7 = 2 ✔</p>`]
  ],
  answer: `<b>7; inverted it is 2</b>`
 }
]);

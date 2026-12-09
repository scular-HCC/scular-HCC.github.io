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
 }
]);

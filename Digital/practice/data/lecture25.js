/* Lecture 25 practice problems: Random-Access Memory (Mano & Ciletti §7.1–7.2, 5.6). */
ENES246.addQuestions(25, [
 {
  topic: `Sizing a memory`, ref: `Lecture 25 §7.1 — Example 1, sizing memories`, slide: 5, difficulty: 1,
  question: `<p>A memory is 64K × 16. How many address lines and data lines does it have?</p>`,
  choices: [`16 address lines, 16 data lines`, `64 address lines, 16 data lines`, `16 address lines, 64 data lines`, `20 address lines, 16 data lines`],
  correct: ["A"],
  steps: [
   [`Words`, `64K = 64 × 1024 = 2<sup>6</sup> × 2<sup>10</sup>.`, `<p>2<sup>16</sup> words → 16 address lines</p>`],
   [`Word size`, `The second number is bits per word.`, `<p>16 data lines</p>`],
   [`Capacity`, ``, `<p>2<sup>16</sup> × 16 = 1,048,576 bits = 128 KB</p>`]
  ],
  answer: `<b>16 address lines, 16 data lines</b>`
 },
 {
  topic: `Total capacity`, ref: `Lecture 25 §7.1 — Example 1, sizing memories`, slide: 5, difficulty: 1,
  question: `<p>A memory has 22 address lines and 32 data lines. What is its capacity in <b>bytes</b>? (Answer in MB, with 1 MB = 2<sup>20</sup> bytes.)</p>`,
  input: { kind: "num", accept: [16], unit: "MB", label: "Capacity (MB)" },
  steps: [
   [`Words`, `2<sup>k</sup> words for k address lines.`, `<p>2<sup>22</sup> = 4M words</p>`],
   [`Bytes per word`, `32 bits = 4 bytes.`, `<p>4M × 4 B = 16 MB</p>`],
   [`Notation`, ``, `<p>4M × 32 = 2<sup>24</sup> bytes = 16 MB</p>`]
  ],
  answer: `<b>16 MB</b> (4M × 32)`
 },
 {
  topic: `Address and contents`, ref: `Lecture 25 §7.1 — Example 2, address and contents`, slide: 6, difficulty: 1,
  question: `<p>In a 1K × 16 memory, what is the 10-bit binary address of word 1017?</p>`,
  input: { kind: "text", accept: ["1111111001"], label: "Address", placeholder: "10 bits" },
  steps: [
   [`Width`, `1K = 2<sup>10</sup>, so addresses are 10 bits (0 … 1023).`, `<p>1017 = 1023 − 6</p>`],
   [`Binary`, `1023 = 11 1111 1111; subtract 6 = 110.`, `<p>11 1111 1111 − 110 = 11 1111 1001</p>`],
   [`Check`, ``, `<p>512+256+128+64+32+16+8+1 = 1017 ✔</p>`]
  ],
  answer: `<b>11 1111 1001</b>`
 },
 {
  topic: `Clock periods per access`, ref: `Lecture 25 §7.2 — Example 3, clock periods per access`, slide: 9, difficulty: 2,
  question: `<p>A CPU runs at 50 MHz. Its memory needs 50 ns for a complete read cycle. How many whole CPU clock periods must a memory access take?</p>`,
  input: { kind: "num", accept: [3], label: "Clock periods" },
  steps: [
   [`Clock period`, `T = 1 / f.`, `<p>1 / 50 MHz = 20 ns</p>`],
   [`Divide`, `Round UP: the access cannot finish mid-period.`, `<p>50 / 20 = 2.5 → 3 periods</p>`],
   [`Timing`, ``, `<p>Address and control in T1; data valid by the end of T3 (60 ns ≥ 50 ns).</p>`]
  ],
  answer: `<b>3 clock periods</b>`
 },
 {
  topic: `Read and write control`, ref: `Lecture 25 §7.2 — read and write operations`, slide: 7, difficulty: 1,
  question: `<p>A RAM chip has inputs CS (chip select, active high) and R/W′. What happens when CS = 1 and R/W′ = 0?</p>`,
  choices: [`The word on the data inputs is written to the addressed location`, `The addressed word is read`, `Nothing; the chip is disabled`, `The whole memory is cleared`],
  correct: ["A"],
  steps: [
   [`CS`, `CS = 0 means the chip ignores everything.`, `<p>CS = 1: chip active.</p>`],
   [`R/W′`, `R/W′ = 1 reads; R/W′ = 0 writes (W is active low).`, `<p>R/W′ = 0 → write.</p>`],
   [`Steps of a write`, ``, `<p>Apply address, apply data, then activate write.</p>`]
  ],
  answer: `<b>A — write</b>`
 },
 {
  topic: `SRAM versus DRAM`, ref: `Lecture 25 §7.2 — SRAM and DRAM`, slide: 13, difficulty: 1,
  question: `<p>Which statements about DRAM are true?</p>`,
  multi: true,
  choices: [`Each bit is stored as charge on a capacitor and must be refreshed`, `It is denser and cheaper per bit than SRAM`, `It keeps data when power is removed`, `It is built from latches, so it never needs refresh`],
  correct: ["A", "B"],
  steps: [
   [`DRAM cell`, `One transistor and one capacitor.`, `<p>Charge leaks → periodic refresh. A ✔</p>`],
   [`Density`, `Fewer devices per bit than a 6-transistor SRAM latch.`, `<p>Denser and cheaper. B ✔</p>`],
   [`Volatility`, `Both SRAM and DRAM are volatile.`, `<p>C ✗. D describes SRAM. ✗</p>`]
  ],
  answer: `<b>A and B</b>`
 },
 {
  topic: `Inside a 4 × 4 RAM`, ref: `Lecture 25 §7.2 — Example 4, inside a 4 × 4 RAM`, slide: 15, difficulty: 2,
  question: `<p>A 4 × 4 RAM is built from binary cells and a decoder. How many binary cells and what size decoder does it need?</p>`,
  choices: [`16 cells, 2-to-4 decoder`, `4 cells, 2-to-4 decoder`, `16 cells, 4-to-16 decoder`, `8 cells, 3-to-8 decoder`],
  correct: ["A"],
  steps: [
   [`Cells`, `One binary cell per stored bit.`, `<p>4 words × 4 bits = 16 cells</p>`],
   [`Decoder`, `One decoder output per word.`, `<p>4 words → 2 address bits → 2-to-4 decoder</p>`],
   [`Read path`, ``, `<p>Each bit column is ORed across the 4 words to form a data output.</p>`]
  ],
  answer: `<b>16 cells, 2-to-4 decoder</b>`
 }
]);

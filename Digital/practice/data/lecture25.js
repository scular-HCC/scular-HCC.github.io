/* Lecture 25 practice problems: Random-Access Memory (Mano & Ciletti §7.1–7.2, 5.6). */
ENES246.addQuestions(25, [
 {
  topic: `Sizing a memory`, ref: `Lecture 25 §7.1 — Example 1, sizing memories`, slide: 5, difficulty: 1,
  question: `<p>A memory is 64K × 16. How many address lines and data lines does it have?</p>`,
  choices: [`20 address lines, 16 data lines`, `64 address lines, 16 data lines`, `16 address lines, 64 data lines`, `16 address lines, 16 data lines`],
  correct: ["D"],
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
  choices: [`It keeps data when power is removed`, `It is denser and cheaper per bit than SRAM`, `Each bit is stored as charge on a capacitor and must be refreshed`, `It is built from latches, so it never needs refresh`],
  correct: ["B", "C"],
  steps: [
   [`DRAM cell`, `One transistor and one capacitor.`, `<p>Charge leaks → periodic refresh. C ✔</p>`],
   [`Density`, `Fewer devices per bit than a 6-transistor SRAM latch.`, `<p>Denser and cheaper. B ✔</p>`],
   [`Volatility`, `Both SRAM and DRAM are volatile.`, `<p>A ✗. D describes SRAM. ✗</p>`]
  ],
  answer: `<b>B and C</b>`
 },
 {
  topic: `Inside a 4 × 4 RAM`, ref: `Lecture 25 §7.2 — Example 4, inside a 4 × 4 RAM`, slide: 15, difficulty: 2,
  question: `<p>A 4 × 4 RAM is built from binary cells and a decoder. How many binary cells and what size decoder does it need?</p>`,
  choices: [`4 cells, 2-to-4 decoder`, `16 cells, 2-to-4 decoder`, `16 cells, 4-to-16 decoder`, `8 cells, 3-to-8 decoder`],
  correct: ["B"],
  steps: [
   [`Cells`, `One binary cell per stored bit.`, `<p>4 words × 4 bits = 16 cells</p>`],
   [`Decoder`, `One decoder output per word.`, `<p>4 words → 2 address bits → 2-to-4 decoder</p>`],
   [`Read path`, ``, `<p>Each bit column is ORed across the 4 words to form a data output.</p>`]
  ],
  answer: `<b>16 cells, 2-to-4 decoder</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Sizing a memory`, ref: `Lecture 25 §7.1 — Your turn 1(a), (d): address lines, data lines, capacity`, slide: 10, difficulty: 1,
  question: `<p>For a 8K × 16 memory, how many address lines and data lines does it need, and what is its capacity in bits?</p>${ENES246.block({"alt": "8K × 16 memory with k address lines and n data lines", "w": 440, "h": 200, "boxes": [{"x": 170, "y": 48, "w": 130, "h": 100, "title": "8K × 16", "sub": "memory unit", "L": [{"p": "", "x": "? address lines"}, {"p": "", "x": "Read"}, {"p": "", "x": "Write"}], "T": [{"p": "", "x": "? data in"}], "B": [{"p": "", "x": "? data out"}]}]})}`,
  choices: [`14 address lines, 16 data lines, 131,072 bits`, `13 address lines, 16 data lines, 131,072 bits`, `13 address lines, 16 data lines, 16,384 bits`, `16 address lines, 13 data lines, 131,072 bits`],
  correct: ["B"],
  steps: [
   [`Address lines`, `2<sup>k</sup> = number of words.`,
    `<p>8K = 8,192 = 2<sup>13</sup> → k = 13</p>`],
   [`Data lines and capacity`, `One data line per bit of a word.`,
    `<p>n = 16; 8,192 × 16 = 131,072 bits</p>`]
  ],
  answer: `<b>13 address lines, 16 data lines, 131,072 bits</b>`
 },
 {
  topic: `Address and contents`, ref: `Lecture 25 §7.1 — Example 2, address and contents`, slide: 6, difficulty: 1,
  question: `<p>Word number 725 of a 1K × 16 memory holds the value 3000. Give the 10-bit binary address.</p><div class="ckt-row">${ENES246.block({"alt": "1K × 16 memory", "w": 440, "h": 200, "boxes": [{"x": 170, "y": 48, "w": 130, "h": 100, "title": "1K × 16", "sub": "memory unit", "L": [{"p": "", "x": "10 address lines"}, {"p": "", "x": "Read"}, {"p": "", "x": "Write"}], "T": [{"p": "", "x": "16 data in"}], "B": [{"p": "", "x": "16 data out"}]}]})}${ENES246.bits({"alt": "10-bit address register to fill, with weights", "rows": [{"bits": "??????????", "top": ["512", "256", "128", "64", "32", "16", "8", "4", "2", "1"], "label": "addr"}], "lw": 46, "cw": 26})}</div>`,
  input: {kind: "text", accept: ["1011010101"], label: "10-bit address", placeholder: "binary"},
  steps: [
   [`Address width`, ``,
    `<p>1024 = 2<sup>10</sup>: 10 address bits</p>`],
   [`Convert`, `Subtract the largest powers of 2.`,
    `<p>725 = 512 + 128 + 64 + 16 + 4 + 1 → <b>1011010101</b></p>`],
   [`Contents`, `The value is stored separately, in N bits.`,
    `<p>3000 = 0000101110111000</p>`]
  ],
  answer: `<b>address 1011010101</b>; contents 0000101110111000`
 },
 {
  topic: `Clock periods per access`, ref: `Lecture 25 §7.2 — Example 3; Your turn 1(b)–(c)`, slide: 9, difficulty: 1,
  question: `<p>A 100 MHz CPU reads a memory whose cycle time is 35 ns. How many whole clock periods does a read take?</p>${ENES246.timing({"alt": "CPU clock at 100 MHz (period 10 ns) and a memory cycle of 35 ns", "signals": [{"name": "clk", "v": "1010101010"}, {"name": "access", "v": "1111111000"}], "unit": 26})}`,
  input: {kind: "num", accept: [4], label: "Clock periods"},
  steps: [
   [`Clock period`, `T = 1/f.`,
    `<p>T = 1/100 MHz = 10 ns</p>`],
   [`Periods`, `Always round up.`,
    `<p>35/10 = 3.5 → <b>4</b></p>`]
  ],
  answer: `<b>4 clock periods</b>`
 },
 {
  topic: `Cells and decoder of a RAM`, ref: `Lecture 25 §7.2 — Your turn 2(a), build a memory`, slide: 16, difficulty: 1,
  question: `<p>How many binary cells and what size decoder does a 16 × 8 RAM need?</p>${ENES246.block({"alt": "16 × 8 RAM: a decoder selects one word row; each row has 8 binary cells (BC)", "w": 400, "h": 200, "boxes": [{"x": 60, "y": 50, "w": 80, "h": 100, "title": "4-to-16", "sub": "decoder", "L": [{"p": "", "x": "addr", "len": 14}]}, {"x": 170, "y": 30, "w": 40, "h": 30, "title": "BC"}, {"x": 220, "y": 30, "w": 40, "h": 30, "title": "BC"}, {"x": 270, "y": 30, "w": 40, "h": 30, "title": "BC"}, {"x": 320, "y": 30, "w": 40, "h": 30, "title": "BC"}, {"x": 170, "y": 70, "w": 40, "h": 30, "title": "BC"}, {"x": 220, "y": 70, "w": 40, "h": 30, "title": "BC"}, {"x": 270, "y": 70, "w": 40, "h": 30, "title": "BC"}, {"x": 320, "y": 70, "w": 40, "h": 30, "title": "BC"}, {"x": 170, "y": 110, "w": 40, "h": 30, "title": "BC"}, {"x": 220, "y": 110, "w": 40, "h": 30, "title": "BC"}, {"x": 270, "y": 110, "w": 40, "h": 30, "title": "BC"}, {"x": 320, "y": 110, "w": 40, "h": 30, "title": "BC"}, {"x": 170, "y": 150, "w": 40, "h": 30, "title": "BC"}, {"x": 220, "y": 150, "w": 40, "h": 30, "title": "BC"}, {"x": 270, "y": 150, "w": 40, "h": 30, "title": "BC"}, {"x": 320, "y": 150, "w": 40, "h": 30, "title": "BC"}], "text": [[280, 192, "… 16 rows × 8 columns", "m", 12]]})}`,
  choices: [`128 binary cells and a 4-to-16 decoder`, `128 binary cells and a 4-to-8 decoder`, `24 binary cells and a 4-to-16 decoder`, `128 binary cells and a 8-to-256 decoder`],
  correct: ["A"],
  steps: [
   [`Cells`, `One binary cell per bit.`,
    `<p>16 × 8 = 128</p>`],
   [`Decoder`, `k address lines select one of 2<sup>k</sup> words.`,
    `<p>4-to-16</p>`]
  ],
  answer: `<b>128 binary cells and a 4-to-16 decoder</b>`
 },
 {
  topic: `Writing a word`, ref: `Lecture 25 §7.2 — read and write operations; Your turn 2(b)`, slide: 7, difficulty: 2,
  question: `<p>Which sequence writes 1010 into word 2 of this 4 × 4 RAM?</p>${ENES246.block({"alt": "4 × 4 RAM with address A1 A0, data in In3..In0, data out Out3..Out0, Read and Write", "w": 400, "h": 210, "boxes": [{"x": 130, "y": 45, "w": 170, "h": 120, "title": "4 × 4 RAM", "L": [{"p": "A_1"}, {"p": "A_0"}, {"p": "Read"}, {"p": "Write"}], "T": [{"p": "In", "x": "In3..In0"}], "B": [{"p": "Out", "x": "Out3..Out0"}]}]})}`,
  choices: [`Address 10 on A1A0, data 1010 on Out3..Out0, then Read = 1`, `Data 1010 on A1A0, address 10 on In, then Write = 1`, `Address 01 on A1A0, data 1010 on In3..In0, then Write = 1`, `Address 10 on A1A0, data 1010 on In3..In0, then Write = 1 (Read = 0)`],
  correct: ["D"],
  steps: [
   [`Select the word`, `The address picks one row through the decoder.`,
    `<p>A1A0 = 10</p>`],
   [`Apply data, then write`, `The data must be stable before the write pulse.`,
    `<p><b>Address 10 on A1A0, data 1010 on In3..In0, then Write = 1 (Read = 0)</b></p>`]
  ],
  answer: `<b>Address 10 on A1A0, data 1010 on In3..In0, then Write = 1 (Read = 0)</b>`
 },
 {
  topic: `Read after writes`, ref: `Lecture 25 §7.2 — read and write operations`, slide: 7, difficulty: 1,
  question: `<p>Every word of the RAM holds 0000 at the start. After the operations in the table, what does the last read return?</p><div class="ckt-row">${ENES246.block({"alt": "8 × 4 RAM", "w": 340, "h": 190, "boxes": [{"x": 80, "y": 45, "w": 170, "h": 100, "title": "8 × 4 RAM", "sub": "all words 0000 at start", "L": [{"p": "addr"}, {"p": "R/W"}], "T": [{"p": "in"}], "B": [{"p": "out"}]}]})}<table><tr><th>step</th><th>op</th><th>addr</th><th>data</th></tr><tr><td>1</td><td>write</td><td>5</td><td>1100</td></tr><tr><td>2</td><td>write</td><td>2</td><td>0011</td></tr><tr><td>3</td><td>write</td><td>5</td><td>1010</td></tr><tr><td>4</td><td>read</td><td>5</td><td>—</td></tr></table></div>`,
  input: {kind: "text", accept: ["1010"], label: "Data read", placeholder: "4 bits"},
  steps: [
   [`Writes overwrite`, `A later write to the same address replaces the word; reading does not change it.`,
    ``],
   [`Last read`, ``,
    `<p><b>1010</b></p>`]
  ],
  answer: `<b>1010</b>`
 },
 {
  topic: `Memory in Verilog`, ref: `Lecture 25 §5.6–7.2 — memory in Verilog`, slide: 18, difficulty: 1,
  question: `<p>What memory does this Verilog declare, and how wide must addr be?</p><pre class="pp-code">reg [7:0] mem [0:1023];
always @(posedge clk)
  if (we) mem[addr] <= din;
assign dout = mem[addr];</pre>${ENES246.block({"alt": "Memory block", "w": 440, "h": 200, "boxes": [{"x": 170, "y": 48, "w": 130, "h": 100, "title": "mem", "sub": "memory unit", "L": [{"p": "", "x": "? address lines"}, {"p": "", "x": "Read"}, {"p": "", "x": "Write"}], "T": [{"p": "", "x": "? data in"}], "B": [{"p": "", "x": "? data out"}]}]})}`,
  choices: [`8 words of 1024 bits; addr needs 10 bits`, `1024 words of 8 bits; addr needs 8 bits`, `1024 words of 8 bits; addr needs 10 bits`, `1023 words of 7 bits; addr needs 9 bits`],
  correct: ["C"],
  steps: [
   [`Declaration`, `reg [N−1:0] mem [0:W−1] is W words of N bits.`,
    `<p>1024 × 8</p>`],
   [`Address`, ``,
    `<p>2<sup>10</sup> = 1024: 10 bits</p>`]
  ],
  answer: `<b>1024 words of 8 bits; addr needs 10 bits</b>`
 }
]);

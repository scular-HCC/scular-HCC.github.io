/* Lecture 25, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(25, [
 {
  variantOf: "L25-8",
  question: `<p>For a 2K × 4 memory, how many address lines and data lines does it need, and what is its capacity in bits?</p>${ENES246.block({"alt": "2K × 4 memory with k address lines and n data lines", "w": 440, "h": 200, "boxes": [{"x": 170, "y": 48, "w": 130, "h": 100, "title": "2K × 4", "sub": "memory unit", "L": [{"p": "", "x": "? address lines"}, {"p": "", "x": "Read"}, {"p": "", "x": "Write"}], "T": [{"p": "", "x": "? data in"}], "B": [{"p": "", "x": "? data out"}]}]})}`,
  choices: [`12 address lines, 4 data lines, 8,192 bits`, `11 address lines, 4 data lines, 1,024 bits`, `11 address lines, 4 data lines, 8,192 bits`, `4 address lines, 11 data lines, 8,192 bits`],
  correct: ["C"],
  steps: [
   [`Address lines`, `2<sup>k</sup> = number of words.`,
    `<p>2K = 2,048 = 2<sup>11</sup> → k = 11</p>`],
   [`Data lines and capacity`, `One data line per bit of a word.`,
    `<p>n = 4; 2,048 × 4 = 8,192 bits</p>`]
  ],
  answer: `<b>11 address lines, 4 data lines, 8,192 bits</b>`
 },
 {
  variantOf: "L25-9",
  question: `<p>Word number 300 of a 512 × 8 memory holds the value 200. Give the 9-bit binary address.</p><div class="ckt-row">${ENES246.block({"alt": "512 × 8 memory", "w": 440, "h": 200, "boxes": [{"x": 170, "y": 48, "w": 130, "h": 100, "title": "512 × 8", "sub": "memory unit", "L": [{"p": "", "x": "9 address lines"}, {"p": "", "x": "Read"}, {"p": "", "x": "Write"}], "T": [{"p": "", "x": "8 data in"}], "B": [{"p": "", "x": "8 data out"}]}]})}${ENES246.bits({"alt": "9-bit address register to fill, with weights", "rows": [{"bits": "?????????", "top": ["256", "128", "64", "32", "16", "8", "4", "2", "1"], "label": "addr"}], "lw": 46, "cw": 26})}</div>`,
  input: {kind: "text", accept: ["100101100"], label: "9-bit address", placeholder: "binary"},
  steps: [
   [`Address width`, ``,
    `<p>512 = 2<sup>9</sup>: 9 address bits</p>`],
   [`Convert`, `Subtract the largest powers of 2.`,
    `<p>300 = 256 + 32 + 8 + 4 → <b>100101100</b></p>`],
   [`Contents`, `The value is stored separately, in N bits.`,
    `<p>200 = 11001000</p>`]
  ],
  answer: `<b>address 100101100</b>; contents 11001000`
 },
 {
  variantOf: "L25-10",
  question: `<p>A 200 MHz CPU reads a memory whose cycle time is 12 ns. How many whole clock periods does a read take?</p>${ENES246.timing({"alt": "CPU clock at 200 MHz (period 5 ns) and a memory cycle of 12 ns", "signals": [{"name": "clk", "v": "10101010"}, {"name": "access", "v": "11111000"}], "unit": 26})}`,
  input: {kind: "num", accept: [3], label: "Clock periods"},
  steps: [
   [`Clock period`, `T = 1/f.`,
    `<p>T = 1/200 MHz = 5 ns</p>`],
   [`Periods`, `Always round up.`,
    `<p>12/5 = 2.4 → <b>3</b></p>`]
  ],
  answer: `<b>3 clock periods</b>`
 },
 {
  variantOf: "L25-11",
  question: `<p>How many binary cells and what size decoder does a 64 × 4 RAM need?</p>${ENES246.block({"alt": "64 × 4 RAM: a decoder selects one word row; each row has 4 binary cells (BC)", "w": 400, "h": 200, "boxes": [{"x": 60, "y": 50, "w": 80, "h": 100, "title": "6-to-64", "sub": "decoder", "L": [{"p": "", "x": "addr", "len": 14}]}, {"x": 170, "y": 30, "w": 40, "h": 30, "title": "BC"}, {"x": 220, "y": 30, "w": 40, "h": 30, "title": "BC"}, {"x": 270, "y": 30, "w": 40, "h": 30, "title": "BC"}, {"x": 320, "y": 30, "w": 40, "h": 30, "title": "BC"}, {"x": 170, "y": 70, "w": 40, "h": 30, "title": "BC"}, {"x": 220, "y": 70, "w": 40, "h": 30, "title": "BC"}, {"x": 270, "y": 70, "w": 40, "h": 30, "title": "BC"}, {"x": 320, "y": 70, "w": 40, "h": 30, "title": "BC"}, {"x": 170, "y": 110, "w": 40, "h": 30, "title": "BC"}, {"x": 220, "y": 110, "w": 40, "h": 30, "title": "BC"}, {"x": 270, "y": 110, "w": 40, "h": 30, "title": "BC"}, {"x": 320, "y": 110, "w": 40, "h": 30, "title": "BC"}, {"x": 170, "y": 150, "w": 40, "h": 30, "title": "BC"}, {"x": 220, "y": 150, "w": 40, "h": 30, "title": "BC"}, {"x": 270, "y": 150, "w": 40, "h": 30, "title": "BC"}, {"x": 320, "y": 150, "w": 40, "h": 30, "title": "BC"}], "text": [[280, 192, "… 64 rows × 4 columns", "m", 12]]})}`,
  choices: [`256 binary cells and a 6-to-4 decoder`, `256 binary cells and a 6-to-64 decoder`, `68 binary cells and a 6-to-64 decoder`, `256 binary cells and a 4-to-16 decoder`],
  correct: ["B"],
  steps: [
   [`Cells`, `One binary cell per bit.`,
    `<p>64 × 4 = 256</p>`],
   [`Decoder`, `k address lines select one of 2<sup>k</sup> words.`,
    `<p>6-to-64</p>`]
  ],
  answer: `<b>256 binary cells and a 6-to-64 decoder</b>`
 },
 {
  variantOf: "L25-12",
  question: `<p>Which sequence writes 0110 into word 1 of this 4 × 4 RAM?</p>${ENES246.block({"alt": "4 × 4 RAM with address A1 A0, data in In3..In0, data out Out3..Out0, Read and Write", "w": 400, "h": 210, "boxes": [{"x": 130, "y": 45, "w": 170, "h": 120, "title": "4 × 4 RAM", "L": [{"p": "A_1"}, {"p": "A_0"}, {"p": "Read"}, {"p": "Write"}], "T": [{"p": "In", "x": "In3..In0"}], "B": [{"p": "Out", "x": "Out3..Out0"}]}]})}`,
  choices: [`Address 01 on A1A0, data 0110 on In3..In0, then Write = 1 (Read = 0)`, `Address 01 on A1A0, data 0110 on Out3..Out0, then Read = 1`, `Data 0110 on A1A0, address 01 on In, then Write = 1`, `Address 10 on A1A0, data 0110 on In3..In0, then Write = 1`],
  correct: ["A"],
  steps: [
   [`Select the word`, `The address picks one row through the decoder.`,
    `<p>A1A0 = 01</p>`],
   [`Apply data, then write`, `The data must be stable before the write pulse.`,
    `<p><b>Address 01 on A1A0, data 0110 on In3..In0, then Write = 1 (Read = 0)</b></p>`]
  ],
  answer: `<b>Address 01 on A1A0, data 0110 on In3..In0, then Write = 1 (Read = 0)</b>`
 },
 {
  variantOf: "L25-13",
  question: `<p>Every word of the RAM holds 0101 at the start. After the operations in the table, what does the last read return?</p><div class="ckt-row">${ENES246.block({"alt": "8 × 4 RAM", "w": 340, "h": 190, "boxes": [{"x": 80, "y": 45, "w": 170, "h": 100, "title": "8 × 4 RAM", "sub": "all words 0101 at start", "L": [{"p": "addr"}, {"p": "R/W"}], "T": [{"p": "in"}], "B": [{"p": "out"}]}]})}<table><tr><th>step</th><th>op</th><th>addr</th><th>data</th></tr><tr><td>1</td><td>write</td><td>3</td><td>0111</td></tr><tr><td>2</td><td>read</td><td>6</td><td>—</td></tr><tr><td>3</td><td>write</td><td>6</td><td>1001</td></tr><tr><td>4</td><td>read</td><td>3</td><td>—</td></tr></table></div>`,
  input: {kind: "text", accept: ["0111"], label: "Data read", placeholder: "4 bits"},
  steps: [
   [`Writes overwrite`, `A later write to the same address replaces the word; reading does not change it.`,
    ``],
   [`Last read`, ``,
    `<p><b>0111</b></p>`]
  ],
  answer: `<b>0111</b>`
 },
 {
  variantOf: "L25-14",
  question: `<p>What memory does this Verilog declare, and how wide must addr be?</p><pre class="pp-code">reg [15:0] mem [0:255];
always @(posedge clk)
  if (we) mem[addr] <= din;
assign dout = mem[addr];</pre>${ENES246.block({"alt": "Memory block", "w": 440, "h": 200, "boxes": [{"x": 170, "y": 48, "w": 130, "h": 100, "title": "mem", "sub": "memory unit", "L": [{"p": "", "x": "? address lines"}, {"p": "", "x": "Read"}, {"p": "", "x": "Write"}], "T": [{"p": "", "x": "? data in"}], "B": [{"p": "", "x": "? data out"}]}]})}`,
  choices: [`16 words of 256 bits; addr needs 8 bits`, `256 words of 16 bits; addr needs 16 bits`, `256 words of 16 bits; addr needs 8 bits`, `255 words of 15 bits; addr needs 7 bits`],
  correct: ["C"],
  steps: [
   [`Declaration`, `reg [N−1:0] mem [0:W−1] is W words of N bits.`,
    `<p>256 × 16</p>`],
   [`Address`, ``,
    `<p>2<sup>8</sup> = 256: 8 bits</p>`]
  ],
  answer: `<b>256 words of 16 bits; addr needs 8 bits</b>`
 }
]);

/* Lecture 21, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(21, [
 {
  variantOf: "L21-8",
  question: `<p>The shift-right register holds 0100 (A3 A2 A1 A0). The serial input is 1, 1, 0, 1 on four clocks. Give the contents after each clock.</p>${ENES246.block({"alt": "4-bit shift-right register A3 A2 A1 A0 holding 0100; serial input into A3", "w": 550, "h": 150, "boxes": [{"x": 60, "y": 30, "w": 60, "h": 70, "title": "A3", "L": [{"p": "D", "len": 26, "open": false, "x": "SI"}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "0", "len": 1, "open": true}]}, {"x": 170, "y": 30, "w": 60, "h": 70, "title": "A2", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "1", "len": 1, "open": true}]}, {"x": 280, "y": 30, "w": 60, "h": 70, "title": "A1", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "0", "len": 1, "open": true}]}, {"x": 390, "y": 30, "w": 60, "h": 70, "title": "A0", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "0", "len": 1, "open": true}]}], "wires": [[120, 53, 170, 53], [48, 77, 48, 125], [48, 77, 60, 77], [230, 53, 280, 53], [158, 77, 158, 125], [158, 77, 170, 77], [340, 53, 390, 53], [268, 77, 268, 125], [268, 77, 280, 77], [378, 77, 378, 125], [378, 77, 390, 77], [450, 53, 480, 53], [30, 125, 378, 125]], "text": [[24, 125, "clk", "e"], [486, 53, "SO", "s"]]})}`,
  input: {kind: "text", accept: ["1010 1101 0110 1011", "1010110101101011"], label: "After clocks 1–4", placeholder: "xxxx xxxx xxxx xxxx"},
  steps: [
   [`Each clock`, `SI enters A3; every bit moves one place right; A0 leaves on SO.`,
    `<p>0100 → 1010 → 1101 → 0110 → 1011</p>`],
   [`Answer`, ``,
    `<p><b>1010 1101 0110 1011</b></p>`]
  ],
  answer: `<b>1010 1101 0110 1011</b>`
 },
 {
  variantOf: "L21-9",
  question: `<p>Modes: 00 hold, 01 shift right (R<sub>in</sub> enters A3), 10 shift left (L<sub>in</sub> enters A0), 11 load. Starting at 1001, apply s1s0 = 01, 01, 00, 10. Give the contents after each clock.</p>${ENES246.block({"alt": "Universal shift register with mode inputs s1 s0, right serial input, left serial input and parallel inputs", "w": 420, "h": 180, "boxes": [{"x": 130, "y": 55, "w": 160, "h": 80, "title": "A3 A2 A1 A0", "sub": "now 1001", "L": [{"p": "R_in", "x": "0"}, {"p": "L_in", "x": "1"}], "T": [{"p": "I", "x": "I = 0111"}], "B": [{"p": "s_1 s_0", "x": "s1 s0"}], "R": [{"p": "", "clk": true, "x": "clk"}]}]})}`,
  input: {kind: "text", accept: ["0100 0010 0010 0101", "0100001000100101"], label: "After clocks 1–4", placeholder: "xxxx xxxx xxxx xxxx"},
  steps: [
   [`Trace`, ``,
    `<table><tr><th>clock</th><th>s1s0</th><th>A3A2A1A0</th></tr><tr><td>0</td><td>—</td><td>1001</td></tr><tr><td>1</td><td>01</td><td>0100</td></tr><tr><td>2</td><td>01</td><td>0010</td></tr><tr><td>3</td><td>00</td><td>0010</td></tr><tr><td>4</td><td>10</td><td>0101</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>0100 0010 0010 0101</b></p>`]
  ],
  answer: `<b>0100 0010 0010 0101</b>`
 },
 {
  variantOf: "L21-10",
  question: `<p>The 4-bit register (each bit built as shown) holds 1010. On four clocks, Load = 1, 0, 0, 1 and the inputs I are 0110, 0000, 1111, 0101. Give the contents after each clock.</p>${ENES246.block({"alt": "One bit of the register: a 2-to-1 MUX selects A_i (Load = 0) or I_i (Load = 1) into the D flip-flop", "w": 380, "h": 140, "boxes": [{"x": 100, "y": 20, "w": 60, "h": 80, "title": "MUX", "L": [{"p": "0", "x": "A_i"}, {"p": "1", "x": "I_i"}], "B": [{"p": "", "x": "Load"}]}, {"x": 220, "y": 20, "w": 70, "h": 80, "title": "", "L": [{"p": "D", "len": 1, "open": true}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "A_i"}, {"p": "Q'", "x": ""}]}], "wires": [[160, 60, 220, 47]]})}`,
  input: {kind: "text", accept: ["0110 0110 0110 0101", "0110011001100101"], label: "After clocks 1–4", placeholder: "xxxx xxxx xxxx xxxx"},
  steps: [
   [`Rule`, `Load = 1: D<sub>i</sub> = I<sub>i</sub>; Load = 0: D<sub>i</sub> = A<sub>i</sub> (hold, no clock gating).`,
    ``],
   [`Trace`, ``,
    `<table><tr><th>clock</th><th>Load</th><th>I</th><th>A</th></tr><tr><td>1</td><td>1</td><td>0110</td><td>0110</td></tr><tr><td>2</td><td>0</td><td>0000</td><td>0110</td></tr><tr><td>3</td><td>0</td><td>1111</td><td>0110</td></tr><tr><td>4</td><td>1</td><td>0101</td><td>0101</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>0110 0110 0110 0101</b></p>`]
  ],
  answer: `<b>0110 0110 0110 0101</b>`
 },
 {
  variantOf: "L21-11",
  question: `<p>The serial adder adds A = 0101 and B = 0111 one bit per clock (LSB first), carry flip-flop cleared first. After four clocks, what does A hold, and what is the carry flip-flop?</p>${ENES246.block({"alt": "Serial adder: shift registers A and B feed a full adder with the carry flip-flop; the sum shifts back into A", "w": 440, "h": 190, "boxes": [{"x": 40, "y": 20, "w": 150, "h": 40, "title": "A = 0101", "R": [{"p": "SO", "len": 1, "open": true}]}, {"x": 40, "y": 90, "w": 150, "h": 40, "title": "B = 0111", "R": [{"p": "SO", "len": 1, "open": true}]}, {"x": 250, "y": 30, "w": 60, "h": 90, "title": "FA", "L": [{"p": "x", "len": 1, "open": true}, {"p": "y", "len": 1, "open": true}, {"p": "z", "len": 1, "open": true}], "R": [{"p": "S", "len": 1, "open": true}, {"p": "C", "len": 1, "open": true}]}, {"x": 340, "y": 120, "w": 60, "h": 50, "title": "Q", "sub": "carry"}], "wires": [[190, 40, 220, 40, 220, 53, 250, 53], [190, 110, 220, 110, 220, 75, 250, 75], [310, 60, 330, 60, 330, 8, 20, 8, 20, 40, 40, 40], [310, 90, 370, 90, 370, 120], [370, 170, 370, 180, 230, 180, 230, 98, 250, 98]]})}`,
  input: {kind: "text", accept: ["1100 0", "11000"], label: "A, then carry", placeholder: "xxxx c"},
  steps: [
   [`One full adder, four clocks`, `Each clock adds x, y and the stored carry z; S shifts into A, C goes to the flip-flop.`,
    `<table><tr><th>clock</th><th>x</th><th>y</th><th>z</th><th>S</th><th>C</th></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>2</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>3</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>4</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr></table>`],
   [`Result`, ``,
    `<p>A = <b>1100</b>, carry = 0. Check: 5 + 7 = 12</p>`]
  ],
  answer: `<b>A = 1100, carry 0</b>`
 },
 {
  variantOf: "L21-12",
  question: `<p>The ripple counter (t<sub>pd</sub> = 15 ns per stage) goes from 1011 to 1100. Which sequence of values A3A2A1A0 appears on the outputs?</p>${ENES246.block({"alt": "4-bit ripple counter: T flip-flops with T = 1; each stage is clocked by the falling edge of the previous Q", "w": 590, "h": 130, "boxes": [{"x": 90, "y": 30, "w": 60, "h": 70, "title": "A0", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 210, "y": 30, "w": 60, "h": 70, "title": "A1", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 330, "y": 30, "w": 60, "h": 70, "title": "A2", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 450, "y": 30, "w": 60, "h": 70, "title": "A3", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}], "wires": [[50, 77, 82, 77], [150, 53, 172, 53, 172, 77, 202, 77], [172, 53, 172, 20, 180, 20], [270, 53, 292, 53, 292, 77, 322, 77], [292, 53, 292, 20, 300, 20], [390, 53, 412, 53, 412, 77, 442, 77], [412, 53, 412, 20, 420, 20], [510, 53, 536, 53]], "text": [[184, 20, "A0", "s", 12], [304, 20, "A1", "s", 12], [424, 20, "A2", "s", 12], [540, 53, "", "s"], [46, 77, "clk", "e"], [300, 118, "now A3A2A1A0 = 1011", "m"]]})}`,
  choices: [`1011 → 1100`, `1011 → 1010 → 1000 → 1100`, `1011 → 0011 → 1111 → 1100`, `1011 → 1010 → 1100`],
  correct: ["B"],
  steps: [
   [`Only A0 sees the clock`, `Each 1 → 0 change of a stage clocks the next stage one t<sub>pd</sub> later.`,
    `<p>15 ns: 1010<br>30 ns: 1000<br>45 ns: 1100</p>`],
   [`False counts`, `The intermediate values are glitches a decoder may catch.`,
    `<p><b>1011 → 1010 → 1000 → 1100</b></p>`]
  ],
  answer: `<b>1011 → 1010 → 1000 → 1100</b>`
 },
 {
  variantOf: "L21-13",
  question: `<p>A 6-bit ripple counter has 8 ns per stage. Find the worst-case settling time and the maximum count rate (MHz) so every count is valid before the next clock.</p>${ENES246.block({"alt": "6-stage ripple counter", "w": 590, "h": 130, "boxes": [{"x": 90, "y": 30, "w": 60, "h": 70, "title": "A0", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 210, "y": 30, "w": 60, "h": 70, "title": "A1", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 330, "y": 30, "w": 60, "h": 70, "title": "A2", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 450, "y": 30, "w": 60, "h": 70, "title": "A3", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}], "wires": [[50, 77, 82, 77], [150, 53, 172, 53, 172, 77, 202, 77], [172, 53, 172, 20, 180, 20], [270, 53, 292, 53, 292, 77, 322, 77], [292, 53, 292, 20, 300, 20], [390, 53, 412, 53, 412, 77, 442, 77], [412, 53, 412, 20, 420, 20], [510, 53, 536, 53]], "text": [[184, 20, "A0", "s", 12], [304, 20, "A1", "s", 12], [424, 20, "A2", "s", 12], [540, 53, "…", "s"], [46, 77, "clk", "e"], [300, 118, "6 stages, 8 ns each", "m"]]})}`,
  input: {kind: "num", accept: [20.8333], label: "Maximum count rate (MHz)", tol: 0.01},
  steps: [
   [`Worst case`, `All stages toggle in turn (e.g. 0111…1 → 1000…0).`,
    `<p>6 × 8 = 48 ns</p>`],
   [`Rate`, ``,
    `<p>1/48 ns = <b>20.83 MHz</b></p>`]
  ],
  answer: `<b>48 ns; 20.83 MHz</b>`
 },
 {
  variantOf: "L21-14",
  question: `<p>Each stage of a ripple counter divides the frequency by 2. How many stages bring 32.768 kHz to exactly 1 Hz?</p>${ENES246.block({"alt": "Chain of toggle flip-flops; each stage halves the frequency", "w": 590, "h": 130, "boxes": [{"x": 90, "y": 30, "w": 60, "h": 70, "title": "f/2", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 210, "y": 30, "w": 60, "h": 70, "title": "f/4", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 330, "y": 30, "w": 60, "h": 70, "title": "f/8", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 450, "y": 30, "w": 60, "h": 70, "title": "f/16", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}], "wires": [[50, 77, 82, 77], [150, 53, 172, 53, 172, 77, 202, 77], [172, 53, 172, 20, 180, 20], [270, 53, 292, 53, 292, 77, 322, 77], [292, 53, 292, 20, 300, 20], [390, 53, 412, 53, 412, 77, 442, 77], [412, 53, 412, 20, 420, 20], [510, 53, 536, 53]], "text": [[184, 20, "", "s", 12], [304, 20, "", "s", 12], [424, 20, "", "s", 12], [540, 53, "…", "s"], [46, 77, "32.768 kHz", "e"]]})}`,
  input: {kind: "num", accept: [15], label: "Stages"},
  steps: [
   [`Ratio`, ``,
    `<p>32768/1 = 32768</p>`],
   [`Powers of 2`, `Find n with 2<sup>n</sup> ≥ the ratio.`,
    `<p>2<sup>14</sup> = 16384; 2<sup>15</sup> = 32768 → <b>15</b> stages (1 Hz)</p>`]
  ],
  answer: `<b>15 stages</b>`
 }
]);

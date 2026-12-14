/* Lecture 21 practice problems: Registers and Ripple Counters (Mano & Ciletti §6.1–6.3, 5.6). */
ENES246.addQuestions(21, [
 {
  topic: `Shift register trace`, ref: `Lecture 21 §6.2 — Example 2, a shift register`, slide: 6, difficulty: 1,
  question: `<p>A 4-bit shift-right register holds 1011. Serial input is 0. What does it hold after three clock pulses?</p>`,
  input: { kind: "text", accept: ["0001"], label: "Register contents", placeholder: "xxxx" },
  steps: [
   [`Shift right`, `Each clock, the serial input enters the MSB and every bit moves one place right.`, `<p>1011 → 0101</p>`],
   [`Again`, ``, `<p>0101 → 0010</p>`],
   [`Third`, ``, `<p>0010 → 0001</p>`]
  ],
  answer: `<b>0001</b>`
 },
 {
  topic: `Universal shift register`, ref: `Lecture 21 §6.2 — Example 3, universal shift register`, slide: 7, difficulty: 2,
  question: `<p>A 4-bit universal shift register (modes S<sub>1</sub>S<sub>0</sub>: 00 hold, 01 shift right, 10 shift left, 11 load) holds 0110. With S<sub>1</sub>S<sub>0</sub> = 10 and left serial input 1, what does it hold after one clock?</p>`,
  input: { kind: "text", accept: ["1101"], label: "Register contents", placeholder: "xxxx" },
  steps: [
   [`Mode`, `10 = shift left.`, `<p>Bits move toward the MSB.</p>`],
   [`Where does the input go?`, `Shift left fills the LSB.`, `<p>0110 → 110 + 1</p>`],
   [`Result`, ``, `<p>1101</p>`]
  ],
  answer: `<b>1101</b>`
 },
 {
  topic: `Register with parallel load`, ref: `Lecture 21 §6.1 — Example 1, parallel load`, slide: 5, difficulty: 1,
  question: `<p>In a 4-bit register with parallel load built from D flip-flops and 2-to-1 MUXes, what happens at a clock edge when Load = 0?</p>`,
  choices: [`The register is cleared`, `Each flip-flop's output is fed back to its D input, so the contents are kept`, `The inputs I<sub>3</sub>…I<sub>0</sub> are loaded`, `The contents shift right`],
  correct: ["B"],
  steps: [
   [`MUX per bit`, `Load selects between I<sub>i</sub> and Q<sub>i</sub>.`, `<p>D<sub>i</sub> = Load·I<sub>i</sub> + Load′·Q<sub>i</sub></p>`],
   [`Load = 0`, ``, `<p>D<sub>i</sub> = Q<sub>i</sub>: the same value is clocked back in.</p>`],
   [`Why`, `The clock runs all the time.`, `<p>Feedback holds the data without gating the clock.</p>`]
  ],
  answer: `<b>B</b>`
 },
 {
  topic: `Ripple counter glitches`, ref: `Lecture 21 §6.3 — Example 5, why ripple counters glitch`, slide: 11, difficulty: 2,
  question: `<p>A 4-bit binary ripple counter goes from 0111 to 1000. Each flip-flop has delay t<sub>pd</sub>. How long until the count is valid, and how many false intermediate states appear?</p>`,
  choices: [`4 t<sub>pd</sub>, none`, `t<sub>pd</sub>, none`, `4 t<sub>pd</sub>, 3 false states (0110, 0100, 0000)`, `2 t<sub>pd</sub>, 1 false state`],
  correct: ["C"],
  steps: [
   [`Ripple`, `Each flip-flop is clocked by the one before it.`, `<p>A<sub>0</sub> changes first, then A<sub>1</sub>, A<sub>2</sub>, A<sub>3</sub>.</p>`],
   [`Intermediate states`, `Flip one bit at a time from the right.`, `<p>0111 → 0110 → 0100 → 0000 → 1000</p>`],
   [`Delay`, `Four flip-flops in series.`, `<p>Valid after 4 t<sub>pd</sub>; three false states can glitch a decoder.</p>`]
  ],
  answer: `<b>4 t<sub>pd</sub>, 3 false states</b>`
 },
 {
  topic: `BCD ripple counter`, ref: `Lecture 21 §6.3 — the ripple counter`, slide: 10, difficulty: 2,
  question: `<p>How many flip-flops does a BCD ripple counter need, and what count follows 1001?</p>`,
  choices: [`3 flip-flops; 000`, `4 flip-flops; 1010`, `10 flip-flops; 0000`, `4 flip-flops; 0000`],
  correct: ["D"],
  steps: [
   [`Range`, `BCD counts 0–9.`, `<p>Ten states need 4 bits (2<sup>4</sup> = 16 ≥ 10).</p>`],
   [`After 9`, `A BCD counter is mod-10.`, `<p>1001 → 0000</p>`],
   [`Cascading`, ``, `<p>Its carry from 9→0 clocks the next decade.</p>`]
  ],
  answer: `<b>4 flip-flops; 0000</b>`
 },
 {
  topic: `Serial adder`, ref: `Lecture 21 §6.2 — Example 4, the serial adder`, slide: 9, difficulty: 3,
  question: `<p>A serial adder adds A = 0101 and B = 0111 one bit per clock (LSB first), with a D flip-flop holding the carry (initially 0). What is the carry flip-flop after the first two clocks?</p>`,
  choices: [`1, 1`, `0, 1`, `1, 0`, `0, 0`],
  correct: ["A"],
  steps: [
   [`Clock 1`, `Bits A<sub>0</sub> = 1, B<sub>0</sub> = 1, carry 0.`, `<p>Sum 0, carry 1</p>`],
   [`Clock 2`, `A<sub>1</sub> = 0, B<sub>1</sub> = 1, carry 1.`, `<p>Sum 0, carry 1</p>`],
   [`Finish`, `Continue for all four bits.`, `<p>Clocks 3, 4: 1+1+1 → S=1, C=1; 0+0+1 → S=1, C=0. Sum 1100 = 12 = 5 + 7 ✔</p>`]
  ],
  answer: `<b>1, 1</b>`
 },
 {
  topic: `Registers in Verilog`, ref: `Lecture 21 §5.6 — registers in Verilog`, slide: 14, difficulty: 2,
  question: `<p>Which block describes a 4-bit shift-right register with serial input SI?</p>`,
  choices: [`<code>always @(posedge clk) Q <= {Q[2:0], SI};</code>`, `<code>always @(posedge clk) Q <= {SI, Q[3:1]};</code>`, `<code>always @(*) Q = {SI, Q[3:1]};</code>`, `<code>assign Q = Q >> SI;</code>`],
  correct: ["B"],
  steps: [
   [`Clocked`, `A register updates at the clock edge with nonblocking <=.`, `<p>always @(posedge clk)</p>`],
   [`Shift right`, `SI enters the MSB; old Q[3:1] move down.`, `<p>{SI, Q[3:1]}</p>`],
   [`Choice A`, ``, `<p>{Q[2:0], SI} is a shift LEFT.</p>`]
  ],
  answer: `<b>B</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Shift-register trace`, ref: `Lecture 21 §6.2 — Your turn (a); Example 2, a shift register`, slide: 12, difficulty: 1,
  question: `<p>The shift-right register holds 1011 (A3 A2 A1 A0). The serial input is 0, 1, 1, 0 on four clocks. Give the contents after each clock.</p>${ENES246.block({"alt": "4-bit shift-right register A3 A2 A1 A0 holding 1011; serial input into A3", "w": 550, "h": 150, "boxes": [{"x": 60, "y": 30, "w": 60, "h": 70, "title": "A3", "L": [{"p": "D", "len": 26, "open": false, "x": "SI"}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "1", "len": 1, "open": true}]}, {"x": 170, "y": 30, "w": 60, "h": 70, "title": "A2", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "0", "len": 1, "open": true}]}, {"x": 280, "y": 30, "w": 60, "h": 70, "title": "A1", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "1", "len": 1, "open": true}]}, {"x": 390, "y": 30, "w": 60, "h": 70, "title": "A0", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "1", "len": 1, "open": true}]}], "wires": [[120, 53, 170, 53], [48, 77, 48, 125], [48, 77, 60, 77], [230, 53, 280, 53], [158, 77, 158, 125], [158, 77, 170, 77], [340, 53, 390, 53], [268, 77, 268, 125], [268, 77, 280, 77], [378, 77, 378, 125], [378, 77, 390, 77], [450, 53, 480, 53], [30, 125, 378, 125]], "text": [[24, 125, "clk", "e"], [486, 53, "SO", "s"]]})}`,
  input: {kind: "text", accept: ["0101 1010 1101 0110", "0101101011010110"], label: "After clocks 1–4", placeholder: "xxxx xxxx xxxx xxxx"},
  steps: [
   [`Each clock`, `SI enters A3; every bit moves one place right; A0 leaves on SO.`,
    `<p>1011 → 0101 → 1010 → 1101 → 0110</p>`],
   [`Answer`, ``,
    `<p><b>0101 1010 1101 0110</b></p>`]
  ],
  answer: `<b>0101 1010 1101 0110</b>`
 },
 {
  topic: `Universal shift register`, ref: `Lecture 21 §6.2 — Example 3, universal shift register`, slide: 7, difficulty: 2,
  question: `<p>Modes: 00 hold, 01 shift right (R<sub>in</sub> enters A3), 10 shift left (L<sub>in</sub> enters A0), 11 load. Starting at 0110, apply s1s0 = 10, 01, 11, 10. Give the contents after each clock.</p>${ENES246.block({"alt": "Universal shift register with mode inputs s1 s0, right serial input, left serial input and parallel inputs", "w": 420, "h": 180, "boxes": [{"x": 130, "y": 55, "w": 160, "h": 80, "title": "A3 A2 A1 A0", "sub": "now 0110", "L": [{"p": "R_in", "x": "1"}, {"p": "L_in", "x": "0"}], "T": [{"p": "I", "x": "I = 1010"}], "B": [{"p": "s_1 s_0", "x": "s1 s0"}], "R": [{"p": "", "clk": true, "x": "clk"}]}]})}`,
  input: {kind: "text", accept: ["1100 1110 1010 0100", "1100111010100100"], label: "After clocks 1–4", placeholder: "xxxx xxxx xxxx xxxx"},
  steps: [
   [`Trace`, ``,
    `<table><tr><th>clock</th><th>s1s0</th><th>A3A2A1A0</th></tr><tr><td>0</td><td>—</td><td>0110</td></tr><tr><td>1</td><td>10</td><td>1100</td></tr><tr><td>2</td><td>01</td><td>1110</td></tr><tr><td>3</td><td>11</td><td>1010</td></tr><tr><td>4</td><td>10</td><td>0100</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>1100 1110 1010 0100</b></p>`]
  ],
  answer: `<b>1100 1110 1010 0100</b>`
 },
 {
  topic: `Register with parallel load`, ref: `Lecture 21 §6.1 — Example 1, parallel load`, slide: 5, difficulty: 1,
  question: `<p>The 4-bit register (each bit built as shown) holds 0011. On four clocks, Load = 0, 1, 0, 1 and the inputs I are 1100, 1110, 0001, 1001. Give the contents after each clock.</p>${ENES246.block({"alt": "One bit of the register: a 2-to-1 MUX selects A_i (Load = 0) or I_i (Load = 1) into the D flip-flop", "w": 380, "h": 140, "boxes": [{"x": 100, "y": 20, "w": 60, "h": 80, "title": "MUX", "L": [{"p": "0", "x": "A_i"}, {"p": "1", "x": "I_i"}], "B": [{"p": "", "x": "Load"}]}, {"x": 220, "y": 20, "w": 70, "h": 80, "title": "", "L": [{"p": "D", "len": 1, "open": true}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "A_i"}, {"p": "Q'", "x": ""}]}], "wires": [[160, 60, 220, 47]]})}`,
  input: {kind: "text", accept: ["0011 1110 1110 1001", "0011111011101001"], label: "After clocks 1–4", placeholder: "xxxx xxxx xxxx xxxx"},
  steps: [
   [`Rule`, `Load = 1: D<sub>i</sub> = I<sub>i</sub>; Load = 0: D<sub>i</sub> = A<sub>i</sub> (hold, no clock gating).`,
    ``],
   [`Trace`, ``,
    `<table><tr><th>clock</th><th>Load</th><th>I</th><th>A</th></tr><tr><td>1</td><td>0</td><td>1100</td><td>0011</td></tr><tr><td>2</td><td>1</td><td>1110</td><td>1110</td></tr><tr><td>3</td><td>0</td><td>0001</td><td>1110</td></tr><tr><td>4</td><td>1</td><td>1001</td><td>1001</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>0011 1110 1110 1001</b></p>`]
  ],
  answer: `<b>0011 1110 1110 1001</b>`
 },
 {
  topic: `The serial adder`, ref: `Lecture 21 §6.2 — Example 4, the serial adder`, slide: 9, difficulty: 2,
  question: `<p>The serial adder adds A = 1011 and B = 0110 one bit per clock (LSB first), carry flip-flop cleared first. After four clocks, what does A hold, and what is the carry flip-flop?</p>${ENES246.block({"alt": "Serial adder: shift registers A and B feed a full adder with the carry flip-flop; the sum shifts back into A", "w": 440, "h": 190, "boxes": [{"x": 40, "y": 20, "w": 150, "h": 40, "title": "A = 1011", "R": [{"p": "SO", "len": 1, "open": true}]}, {"x": 40, "y": 90, "w": 150, "h": 40, "title": "B = 0110", "R": [{"p": "SO", "len": 1, "open": true}]}, {"x": 250, "y": 30, "w": 60, "h": 90, "title": "FA", "L": [{"p": "x", "len": 1, "open": true}, {"p": "y", "len": 1, "open": true}, {"p": "z", "len": 1, "open": true}], "R": [{"p": "S", "len": 1, "open": true}, {"p": "C", "len": 1, "open": true}]}, {"x": 340, "y": 120, "w": 60, "h": 50, "title": "Q", "sub": "carry"}], "wires": [[190, 40, 220, 40, 220, 53, 250, 53], [190, 110, 220, 110, 220, 75, 250, 75], [310, 60, 330, 60, 330, 8, 20, 8, 20, 40, 40, 40], [310, 90, 370, 90, 370, 120], [370, 170, 370, 180, 230, 180, 230, 98, 250, 98]]})}`,
  input: {kind: "text", accept: ["0001 1", "00011"], label: "A, then carry", placeholder: "xxxx c"},
  steps: [
   [`One full adder, four clocks`, `Each clock adds x, y and the stored carry z; S shifts into A, C goes to the flip-flop.`,
    `<table><tr><th>clock</th><th>x</th><th>y</th><th>z</th><th>S</th><th>C</th></tr><tr><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>2</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>3</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>4</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td></tr></table>`],
   [`Result`, ``,
    `<p>A = <b>0001</b>, carry = 1. Check: 11 + 6 = 17</p>`]
  ],
  answer: `<b>A = 0001, carry 1</b>`
 },
 {
  topic: `Why ripple counters glitch`, ref: `Lecture 21 §6.3 — Example 5, why ripple counters glitch`, slide: 11, difficulty: 2,
  question: `<p>The ripple counter (t<sub>pd</sub> = 10 ns per stage) goes from 0111 to 1000. Which sequence of values A3A2A1A0 appears on the outputs?</p>${ENES246.block({"alt": "4-bit ripple counter: T flip-flops with T = 1; each stage is clocked by the falling edge of the previous Q", "w": 590, "h": 130, "boxes": [{"x": 90, "y": 30, "w": 60, "h": 70, "title": "A0", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 210, "y": 30, "w": 60, "h": 70, "title": "A1", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 330, "y": 30, "w": 60, "h": 70, "title": "A2", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 450, "y": 30, "w": 60, "h": 70, "title": "A3", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}], "wires": [[50, 77, 82, 77], [150, 53, 172, 53, 172, 77, 202, 77], [172, 53, 172, 20, 180, 20], [270, 53, 292, 53, 292, 77, 322, 77], [292, 53, 292, 20, 300, 20], [390, 53, 412, 53, 412, 77, 442, 77], [412, 53, 412, 20, 420, 20], [510, 53, 536, 53]], "text": [[184, 20, "A0", "s", 12], [304, 20, "A1", "s", 12], [424, 20, "A2", "s", 12], [540, 53, "", "s"], [46, 77, "clk", "e"], [300, 118, "now A3A2A1A0 = 0111", "m"]]})}`,
  choices: [`0111 → 1000`, `0111 → 1111 → 0011 → 1000`, `0111 → 0110 → 0100 → 0000 → 1000`, `0111 → 0110 → 1000`],
  correct: ["C"],
  steps: [
   [`Only A0 sees the clock`, `Each 1 → 0 change of a stage clocks the next stage one t<sub>pd</sub> later.`,
    `<p>10 ns: 0110<br>20 ns: 0100<br>30 ns: 0000<br>40 ns: 1000</p>`],
   [`False counts`, `The intermediate values are glitches a decoder may catch.`,
    `<p><b>0111 → 0110 → 0100 → 0000 → 1000</b></p>`]
  ],
  answer: `<b>0111 → 0110 → 0100 → 0000 → 1000</b>`
 },
 {
  topic: `Ripple counter speed`, ref: `Lecture 21 §6.3 — Your turn (c), settling time and maximum count rate`, slide: 12, difficulty: 2,
  question: `<p>A 4-bit ripple counter has 15 ns per stage. Find the worst-case settling time and the maximum count rate (MHz) so every count is valid before the next clock.</p>${ENES246.block({"alt": "4-stage ripple counter", "w": 590, "h": 130, "boxes": [{"x": 90, "y": 30, "w": 60, "h": 70, "title": "A0", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 210, "y": 30, "w": 60, "h": 70, "title": "A1", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 330, "y": 30, "w": 60, "h": 70, "title": "A2", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 450, "y": 30, "w": 60, "h": 70, "title": "A3", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}], "wires": [[50, 77, 82, 77], [150, 53, 172, 53, 172, 77, 202, 77], [172, 53, 172, 20, 180, 20], [270, 53, 292, 53, 292, 77, 322, 77], [292, 53, 292, 20, 300, 20], [390, 53, 412, 53, 412, 77, 442, 77], [412, 53, 412, 20, 420, 20], [510, 53, 536, 53]], "text": [[184, 20, "A0", "s", 12], [304, 20, "A1", "s", 12], [424, 20, "A2", "s", 12], [540, 53, "", "s"], [46, 77, "clk", "e"], [300, 118, "4 stages, 15 ns each", "m"]]})}`,
  input: {kind: "num", accept: [16.6667], label: "Maximum count rate (MHz)", tol: 0.01},
  steps: [
   [`Worst case`, `All stages toggle in turn (e.g. 0111…1 → 1000…0).`,
    `<p>4 × 15 = 60 ns</p>`],
   [`Rate`, ``,
    `<p>1/60 ns = <b>16.67 MHz</b></p>`]
  ],
  answer: `<b>60 ns; 16.67 MHz</b>`
 },
 {
  topic: `Frequency division`, ref: `Lecture 21 §6.3 — Your turn (d), how many stages divide the clock`, slide: 12, difficulty: 1,
  question: `<p>Each stage of a ripple counter divides the frequency by 2. How many stages bring 1 MHz to below 1 kHz?</p>${ENES246.block({"alt": "Chain of toggle flip-flops; each stage halves the frequency", "w": 590, "h": 130, "boxes": [{"x": 90, "y": 30, "w": 60, "h": 70, "title": "f/2", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 210, "y": 30, "w": 60, "h": 70, "title": "f/4", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 330, "y": 30, "w": 60, "h": 70, "title": "f/8", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 450, "y": 30, "w": 60, "h": 70, "title": "f/16", "L": [{"p": "T", "x": "1", "len": 18}, {"p": "", "clk": true, "bub": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}], "wires": [[50, 77, 82, 77], [150, 53, 172, 53, 172, 77, 202, 77], [172, 53, 172, 20, 180, 20], [270, 53, 292, 53, 292, 77, 322, 77], [292, 53, 292, 20, 300, 20], [390, 53, 412, 53, 412, 77, 442, 77], [412, 53, 412, 20, 420, 20], [510, 53, 536, 53]], "text": [[184, 20, "", "s", 12], [304, 20, "", "s", 12], [424, 20, "", "s", 12], [540, 53, "…", "s"], [46, 77, "1 MHz", "e"]]})}`,
  input: {kind: "num", accept: [10], label: "Stages"},
  steps: [
   [`Ratio`, ``,
    `<p>1e+06/1000 = 1000</p>`],
   [`Powers of 2`, `Find n with 2<sup>n</sup> ≥ the ratio.`,
    `<p>2<sup>9</sup> = 512; 2<sup>10</sup> = 1024 → <b>10</b> stages (976.562 Hz)</p>`]
  ],
  answer: `<b>10 stages</b>`
 }
]);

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
  choices: [`Each flip-flop's output is fed back to its D input, so the contents are kept`, `The register is cleared`, `The inputs I<sub>3</sub>…I<sub>0</sub> are loaded`, `The contents shift right`],
  correct: ["A"],
  steps: [
   [`MUX per bit`, `Load selects between I<sub>i</sub> and Q<sub>i</sub>.`, `<p>D<sub>i</sub> = Load·I<sub>i</sub> + Load′·Q<sub>i</sub></p>`],
   [`Load = 0`, ``, `<p>D<sub>i</sub> = Q<sub>i</sub>: the same value is clocked back in.</p>`],
   [`Why`, `The clock runs all the time.`, `<p>Feedback holds the data without gating the clock.</p>`]
  ],
  answer: `<b>A</b>`
 },
 {
  topic: `Ripple counter glitches`, ref: `Lecture 21 §6.3 — Example 5, why ripple counters glitch`, slide: 11, difficulty: 2,
  question: `<p>A 4-bit binary ripple counter goes from 0111 to 1000. Each flip-flop has delay t<sub>pd</sub>. How long until the count is valid, and how many false intermediate states appear?</p>`,
  choices: [`4 t<sub>pd</sub>, 3 false states (0110, 0100, 0000)`, `t<sub>pd</sub>, none`, `4 t<sub>pd</sub>, none`, `2 t<sub>pd</sub>, 1 false state`],
  correct: ["A"],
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
  choices: [`4 flip-flops; 0000`, `4 flip-flops; 1010`, `10 flip-flops; 0000`, `3 flip-flops; 000`],
  correct: ["A"],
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
  choices: [`<code>always @(posedge clk) Q <= {SI, Q[3:1]};</code>`, `<code>always @(posedge clk) Q <= {Q[2:0], SI};</code>`, `<code>always @(*) Q = {SI, Q[3:1]};</code>`, `<code>assign Q = Q >> SI;</code>`],
  correct: ["A"],
  steps: [
   [`Clocked`, `A register updates at the clock edge with nonblocking <=.`, `<p>always @(posedge clk)</p>`],
   [`Shift right`, `SI enters the MSB; old Q[3:1] move down.`, `<p>{SI, Q[3:1]}</p>`],
   [`Choice B`, ``, `<p>{Q[2:0], SI} is a shift LEFT.</p>`]
  ],
  answer: `<b>A</b>`
 }
]);

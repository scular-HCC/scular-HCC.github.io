/* Lecture 23 practice problems: Review for Exam 3 (Chapters 5–6). */
ENES246.addQuestions(23, [
 {
  topic: `T flip-flop from a D flip-flop`, ref: `Lecture 23 Review 2 — JK trace and conversion (§5.4)`, slide: 6, difficulty: 1,
  question: `<p>What logic drives D to make a D flip-flop behave as a T flip-flop?</p>`,
  input: { kind: "expr", vars: "TQ", m: [1, 2], lits: 2, label: "D in terms of T and Q" },
  steps: [
   [`Goal`, `D = the T flip-flop's next state.`, `<p>T = 0 hold, T = 1 toggle.</p>`],
   [`Characteristic equation`, ``, `<p>Q(t+1) = T ⊕ Q</p>`],
   [`Circuit`, ``, `<p>D = T ⊕ Q: one XOR gate.</p>`]
  ],
  answer: `<b>D = T ⊕ Q</b>`
 },
 {
  topic: `Maximum clock frequency`, ref: `Lecture 23 Review 3 — maximum clock frequency (§5.4)`, slide: 7, difficulty: 2,
  question: `<p>Clock-to-Q = 8 ns, worst-case logic = 20 ns, setup = 4 ns. What is f<sub>max</sub> in MHz?</p>`,
  input: { kind: "num", accept: [31.25], tol: 1e-4, unit: "MHz", label: "f<sub>max</sub> (MHz)" },
  steps: [
   [`Period`, `T<sub>min</sub> = t<sub>CQ</sub> + t<sub>logic</sub> + t<sub>su</sub>.`, `<p>8 + 20 + 4 = 32 ns</p>`],
   [`Frequency`, ``, `<p>1 / 32 ns = 31.25 MHz</p>`],
   [`Check`, `Does a faster clock break setup?`, `<p>At 40 MHz (25 ns) data would arrive 7 ns late.</p>`]
  ],
  answer: `<b>31.25 MHz</b>`
 },
 {
  topic: `Shift register with serial data`, ref: `Lecture 23 Review 7 — shift register trace (§6.2)`, slide: 13, difficulty: 1,
  question: `<p>A 4-bit shift-LEFT register starts at 0000. The serial input (into the LSB) is 1, 1, 0, 1 on four clocks. What does it hold after each clock?</p>`,
  input: { kind: "text", accept: ["0001,0011,0110,1101", "0001001101101101"], label: "Four states", placeholder: "xxxx, xxxx, xxxx, xxxx" },
  steps: [
   [`Clock 1`, `Shift left, new bit in on the right.`, `<p>0000 → 0001</p>`],
   [`Clocks 2, 3`, ``, `<p>0011, then 0110</p>`],
   [`Clock 4`, ``, `<p>1101</p>`]
  ],
  answer: `<b>0001, 0011, 0110, 1101</b>`
 },
 {
  topic: `Analyze a circuit`, ref: `Lecture 23 Review 4 — analyze a circuit (§5.5)`, slide: 9, difficulty: 2,
  question: `<p>One D flip-flop with D = A ⊕ x ⊕ y (inputs x, y). Starting at A = 0, inputs xy = 10, 11, 01, 00 are applied on four clocks. Give A after each clock.</p>`,
  input: { kind: "text", accept: ["1100"], label: "A after each clock", placeholder: "4 bits" },
  steps: [
   [`Clock 1`, `D = 0 ⊕ 1 ⊕ 0.`, `<p>A = 1</p>`],
   [`Clocks 2, 3`, `Use the CURRENT A each time: D = 1 ⊕ 1 ⊕ 1, then 1 ⊕ 0 ⊕ 1.`, `<p>A = 1, then A = 0</p>`],
   [`Clock 4`, `D = 0 ⊕ 0 ⊕ 0.`, `<p>A = 0. The flip-flop tracks the running parity of all x and y bits so far.</p>`]
  ],
  answer: `<b>A = 1, 1, 0, 0</b>`
 },
 {
  topic: `Reduce the states`, ref: `Lecture 23 Review 5 — reduce the states (§5.7)`, slide: 11, difficulty: 2,
  question: `<p>State table (next state x=0 / x=1, output x=0 / x=1):</p>
<table><tr><th>State</th><th>x=0</th><th>x=1</th><th>y0</th><th>y1</th></tr>
<tr><td>a</td><td>b</td><td>c</td><td>0</td><td>0</td></tr><tr><td>b</td><td>a</td><td>d</td><td>0</td><td>1</td></tr>
<tr><td>c</td><td>a</td><td>d</td><td>0</td><td>1</td></tr><tr><td>d</td><td>b</td><td>c</td><td>0</td><td>0</td></tr></table>
<p>Which states are equivalent?</p>`,
  multi: true,
  choices: [`b ≡ c`, `a ≡ d`, `a ≡ b`, `c ≡ d`],
  correct: ["A", "B"],
  steps: [
   [`Compare rows`, `Same outputs and same next states → equivalent.`, `<p>b and c: both a, d / 0, 1 → b ≡ c.</p>`],
   [`Again`, ``, `<p>a and d: both b, c / 0, 0 → a ≡ d.</p>`],
   [`Reduced`, `Outputs of a and b differ, so they cannot merge.`, `<p>Two states remain: {a, d} and {b, c}.</p>`]
  ],
  answer: `<b>b ≡ c and a ≡ d</b>`
 },
 {
  topic: `Detector state count`, ref: `Lecture 23 Review 6 — design a detector (§5.8)`, slide: 12, difficulty: 2,
  question: `<p>A Mealy machine detects the overlapping sequence 101 (y = 1 on the final 1). What is the minimum number of states, and how many D flip-flops?</p>`,
  choices: [`3 states, 2 flip-flops`, `4 states, 2 flip-flops`, `3 states, 3 flip-flops`, `8 states, 3 flip-flops`],
  correct: ["A"],
  steps: [
   [`States`, `Remember how much of 101 has been seen.`, `<p>S<sub>0</sub>: nothing; S<sub>1</sub>: "1"; S<sub>2</sub>: "10".</p>`],
   [`Overlap`, `After 101, the final 1 can start the next match.`, `<p>From S<sub>2</sub>, x = 1 → output 1, go to S<sub>1</sub>.</p>`],
   [`Flip-flops`, `⌈log<sub>2</sub> 3⌉.`, `<p>3 states, 2 flip-flops (one unused code).</p>`]
  ],
  answer: `<b>3 states, 2 flip-flops</b>`
 },
 {
  topic: `Johnson counter modulus`, ref: `Lecture 23 Review 8 — counters (§6.4–6.5)`, slide: 14, difficulty: 1,
  question: `<p>What is the modulus (number of states) of a 5-flip-flop Johnson counter?</p>`,
  input: { kind: "num", accept: [10], label: "Number of states" },
  steps: [
   [`Rule`, `A Johnson counter with n flip-flops has 2n states.`, `<p>n = 5</p>`],
   [`Compute`, ``, `<p>2 × 5 = 10</p>`],
   [`Use`, `A ring counter would need 10 flip-flops for 10 states.`, `<p>Johnson: half the flip-flops of a ring counter.</p>`]
  ],
  answer: `<b>10</b>`
 }
]);

/* Lecture 19 practice problems: Flip-Flops and Sequential Analysis (Mano & Ciletti §5.4–5.5). */
ENES246.addQuestions(19, [
 {
  topic: `Characteristic equations`, ref: `Lecture 19 §5.4 — JK and T flip-flops`, slide: 6, difficulty: 1,
  question: `<p>Which characteristic equation belongs to the <b>JK</b> flip-flop?</p>`,
  choices: [`Q(t+1) = JQ′ + K′Q`, `Q(t+1) = J ⊕ Q`, `Q(t+1) = J + K′Q`, `Q(t+1) = JK + Q′`],
  correct: ["A"],
  steps: [
   [`JK behaviour`, `00 hold, 01 reset, 10 set, 11 toggle.`, `<p>Build a map of Q(t+1) over J, K, Q.</p>`],
   [`Group`, `Q = 0: next is J. Q = 1: next is K′.`, `<p>Q(t+1) = JQ′ + K′Q</p>`],
   [`Others`, `D: Q(t+1) = D. T: Q(t+1) = T ⊕ Q.`, `<p>Choice B is the T form with J in place of T.</p>`]
  ],
  answer: `<b>Q(t+1) = JQ′ + K′Q</b>`
 },
 {
  topic: `Trace a JK flip-flop`, ref: `Lecture 19 §5.4 — Example 2, trace a JK flip-flop`, slide: 7, difficulty: 2,
  question: `<p>A JK flip-flop starts with Q = 0. At five clock edges JK = 10, 00, 11, 01, 11. Give Q after each edge.</p>`,
  input: { kind: "text", accept: ["11001"], label: "Q after each edge", placeholder: "5 bits" },
  steps: [
   [`Edges 1, 2`, `10 sets; 00 holds.`, `<p>Q = 1, 1</p>`],
   [`Edge 3`, `11 toggles.`, `<p>Q = 0</p>`],
   [`Edges 4, 5`, `01 resets; 11 toggles.`, `<p>Q = 0, then 1. Sequence 1, 1, 0, 0, 1.</p>`]
  ],
  answer: `<b>Q = 1, 1, 0, 0, 1</b>`
 },
 {
  topic: `Maximum clock frequency`, ref: `Lecture 19 §5.4 — Example 3, setup, hold and speed`, slide: 10, difficulty: 2,
  question: `<p>A flip-flop has clock-to-Q delay 10 ns and setup time 5 ns. The combinational logic between flip-flops takes 25 ns. What is the maximum clock frequency, in MHz?</p>`,
  input: { kind: "num", accept: [25], tol: 1e-6, unit: "MHz", label: "f<sub>max</sub> (MHz)" },
  steps: [
   [`Minimum period`, `T<sub>min</sub> = t<sub>CQ</sub> + t<sub>logic</sub> + t<sub>setup</sub>.`, `<p>10 + 25 + 5 = 40 ns</p>`],
   [`Frequency`, `f = 1 / T.`, `<p>1 / 40 ns = 25 MHz</p>`],
   [`Hold time`, `Hold time affects correctness, not the maximum frequency.`, `<p>f<sub>max</sub> = 25 MHz</p>`]
  ],
  answer: `<b>25 MHz</b>`
 },
 {
  topic: `Latch versus flip-flop`, ref: `Lecture 19 §5.4 — Example 1, latch versus flip-flop`, slide: 5, difficulty: 2,
  question: `<p>A D latch (enabled while CLK = 1) and a positive-edge D flip-flop get the same D and CLK. When can their outputs differ?</p>`,
  choices: [`When D changes while CLK is high`, `Only when D changes while CLK is low`, `Never — they are the same device`, `Only at the falling edge`],
  correct: ["A"],
  steps: [
   [`Latch`, `Transparent for the whole high phase.`, `<p>Q follows every change of D while CLK = 1.</p>`],
   [`Flip-flop`, `Samples D only at the rising edge.`, `<p>Changes during the high phase are ignored until the next edge.</p>`],
   [`Difference`, ``, `<p>They differ when D changes while CLK = 1.</p>`]
  ],
  answer: `<b>A</b>`
 },
 {
  topic: `Analysis with D flip-flops`, ref: `Lecture 19 §5.5 — Example 4, analysis with D flip-flops`, slide: 12, difficulty: 3,
  question: `<p>A circuit has D<sub>A</sub> = Ax + Bx, D<sub>B</sub> = A′x and output y = (A + B)x′. In state AB = 01, what are the next state and output for x = 1? For x = 0?</p>`,
  choices: [`x = 1: next 11, y = 0;  x = 0: next 00, y = 1`, `x = 1: next 10, y = 1;  x = 0: next 00, y = 0`, `x = 1: next 01, y = 0;  x = 0: next 01, y = 1`, `x = 1: next 11, y = 1;  x = 0: next 00, y = 1`],
  correct: ["A"],
  steps: [
   [`x = 1`, `A = 0, B = 1.`, `<p>D<sub>A</sub> = 0·1 + 1·1 = 1; D<sub>B</sub> = 1·1 = 1 → next 11. y = (0+1)·0 = 0</p>`],
   [`x = 0`, ``, `<p>D<sub>A</sub> = 0, D<sub>B</sub> = 0 → next 00. y = (0+1)·1 = 1</p>`],
   [`Mealy output`, `y depends on x as well as the state.`, `<p>This is a Mealy machine.</p>`]
  ],
  answer: `<b>A</b>`
 },
 {
  topic: `T flip-flop circuit`, ref: `Lecture 19 §5.5 — Your turn, T flip-flop circuit`, slide: 14, difficulty: 2,
  question: `<p>Two T flip-flops A (MSB) and B have T<sub>A</sub> = B and T<sub>B</sub> = 1. Starting at AB = 00, list the next four states.</p>`,
  input: { kind: "text", accept: ["01,10,11,00", "01101100"], label: "Next four states", placeholder: "01, …" },
  steps: [
   [`From 00`, `T = 1 toggles.`, `<p>T<sub>A</sub> = 0, T<sub>B</sub> = 1 → 01</p>`],
   [`From 01`, ``, `<p>T<sub>A</sub> = 1, T<sub>B</sub> = 1 → 10</p>`],
   [`From 10, 11`, ``, `<p>10 → 11, then 11 → 00. It is a 2-bit binary up counter.</p>`]
  ],
  answer: `<b>01, 10, 11, 00</b>`
 },
 {
  topic: `Asynchronous inputs and conversions`, ref: `Lecture 19 §5.4 — conversions and asynchronous inputs`, slide: 16, difficulty: 2,
  question: `<p>To build a JK flip-flop from a D flip-flop, what logic drives D?</p>`,
  input: { kind: "expr", vars: "JKQ", m: [1, 4, 5, 6], lits: 4, label: "D in terms of J, K, Q" },
  steps: [
   [`Goal`, `D must equal the JK next state.`, `<p>D = Q(t+1) of a JK flip-flop</p>`],
   [`Characteristic equation`, `From the JK table.`, `<p>D = JQ′ + K′Q</p>`],
   [`Asynchronous inputs`, `Preset/clear act at once, without the clock.`, `<p>Related fact: PRE′ = 0 forces Q = 1 immediately.</p>`]
  ],
  answer: `<b>D = JQ′ + K′Q</b>`
 }
]);

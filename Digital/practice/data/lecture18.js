/* Lecture 18 practice problems: Sequential Circuits and Latches (Mano & Ciletti §5.1–5.3). */
ENES246.addQuestions(18, [
 {
  topic: `Synchronous or asynchronous`, ref: `Lecture 18 §5.1–5.2 — sequential circuits`, slide: 4, difficulty: 1,
  question: `<p>What distinguishes a <b>synchronous</b> sequential circuit from an asynchronous one?</p>`,
  choices: [`Its state changes only at discrete instants set by a clock`, `It has no memory elements`, `Its outputs depend only on present inputs`, `It uses latches instead of flip-flops`],
  correct: ["A"],
  steps: [
   [`Sequential`, `Outputs depend on inputs AND stored state.`, `<p>Both kinds store state.</p>`],
   [`Synchronous`, `When can the state change?`, `<p>Only at clock edges/pulses.</p>`],
   [`Asynchronous`, ``, `<p>State can change whenever an input changes, after gate delays.</p>`]
  ],
  answer: `<b>A</b>`
 },
 {
  topic: `Trace a NOR SR latch`, ref: `Lecture 18 §5.3 — Example 1, trace an SR latch`, slide: 6, difficulty: 2,
  question: `<p>A NOR SR latch starts with Q = 0. The inputs SR go through 10, 00, 01, 00. Give Q after each step.</p>`,
  input: { kind: "text", accept: ["1100"], label: "Q after each step", placeholder: "4 bits" },
  steps: [
   [`SR = 10`, `S = 1 sets.`, `<p>Q = 1</p>`],
   [`SR = 00`, `Both 0 means hold.`, `<p>Q stays 1 — the latch remembers.</p>`],
   [`SR = 01, then 00`, `R = 1 resets; then hold.`, `<p>Q = 0, then Q stays 0. Sequence 1, 1, 0, 0.</p>`]
  ],
  answer: `<b>Q = 1, 1, 0, 0</b>`
 },
 {
  topic: `The forbidden input`, ref: `Lecture 18 §5.3 — the SR latch (NOR)`, slide: 5, difficulty: 2,
  question: `<p>In a NOR SR latch, S = R = 1. What are Q and Q′, and why is this input avoided?</p>`,
  choices: [`Q = Q′ = 0; if S and R return to 0 together the next state is unpredictable`, `Q = Q′ = 1; the latch toggles`, `Q = 1, Q′ = 0; it simply sets`, `Q holds its value`],
  correct: ["A"],
  steps: [
   [`NOR outputs`, `A NOR with any input 1 outputs 0.`, `<p>Both gates have a 1 input → Q = 0 and Q′ = 0.</p>`],
   [`Not complementary`, `Q and Q′ should be opposite.`, `<p>The outputs are no longer complements.</p>`],
   [`Race`, `What if S, R → 00 at the same instant?`, `<p>Both gates race to 1; the result depends on delays: undefined state.</p>`]
  ],
  answer: `<b>A</b>`
 },
 {
  topic: `NAND S′R′ latch`, ref: `Lecture 18 §5.3 — the S′R′ latch (NAND); Your turn 1`, slide: 8, difficulty: 2,
  question: `<p>A NAND S′R′ latch starts with Q = 1. Inputs S′R′ go through 11, 10, 11, 01. Give Q after each step.</p>`,
  input: { kind: "text", accept: ["1001"], label: "Q after each step", placeholder: "4 bits" },
  steps: [
   [`Active-low inputs`, `S′ = 0 sets, R′ = 0 resets, 11 holds, 00 forbidden.`, `<p>11 → hold: Q = 1</p>`],
   [`S′R′ = 10`, `R′ = 0.`, `<p>Reset: Q = 0</p>`],
   [`11, then 01`, ``, `<p>Hold: Q = 0. Then S′ = 0: set, Q = 1. Sequence 1, 0, 0, 1.</p>`]
  ],
  answer: `<b>Q = 1, 0, 0, 1</b>`
 },
 {
  topic: `SR latch with control`, ref: `Lecture 18 §5.3 — SR latch with a control input`, slide: 11, difficulty: 1,
  question: `<p>An SR latch with control input En has Q = 1. With En = 0, S = 0, R = 1, what is Q?</p>`,
  input: { kind: "text", accept: ["1"], label: "Q", placeholder: "0 or 1" },
  steps: [
   [`Gating`, `S and R reach the latch only through gates enabled by En.`, `<p>En = 0 blocks S and R.</p>`],
   [`Result`, ``, `<p>The latch holds: Q = 1.</p>`],
   [`When En = 1`, ``, `<p>Then R = 1 would reset Q to 0.</p>`]
  ],
  answer: `<b>Q = 1</b> (held)`
 },
 {
  topic: `D latch timing`, ref: `Lecture 18 §5.3 — Example 2, D latch timing`, slide: 13, difficulty: 2,
  question: `<p>A D latch starts with Q = 0. In six intervals:</p>
<table><tr><th>En</th><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><th>D</th><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td></tr></table>
<p>Give Q in each interval.</p>`,
  input: { kind: "text", accept: ["100011"], label: "Q, six bits", placeholder: "xxxxxx" },
  steps: [
   [`Transparent`, `En = 1: Q follows D.`, `<p>Intervals 1, 2: Q = 1, 0. Interval 5: Q = 1.</p>`],
   [`Hold`, `En = 0: Q keeps its last value.`, `<p>Intervals 3, 4 hold 0; interval 6 holds 1.</p>`],
   [`Result`, ``, `<p>Q = 1 0 0 0 1 1</p>`]
  ],
  answer: `<b>Q = 1 0 0 0 1 1</b>`
 },
 {
  topic: `Why the D latch has no forbidden state`, ref: `Lecture 18 §5.3 — the D latch`, slide: 12, difficulty: 1,
  question: `<p>How does a D latch avoid the S = R = 1 condition?</p>`,
  choices: [`It drives S = D and R = D′, so S and R are never both 1`, `It uses NOR gates instead of NAND gates`, `It adds a clock edge detector`, `It ignores D when D = 1`],
  correct: ["A"],
  steps: [
   [`Inside the D latch`, `One input D feeds S directly and R through an inverter.`, `<p>S = D, R = D′</p>`],
   [`Consequence`, `Can D and D′ both be 1?`, `<p>No: S and R are always complements.</p>`],
   [`Lost`, `What input combination is no longer possible?`, `<p>The hold (S = R = 0) is now provided only by En = 0.</p>`]
  ],
  answer: `<b>A</b>`
 }
]);

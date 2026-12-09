/* Lecture 22 practice problems: Synchronous Counters (Mano & Ciletti §6.4–6.5). */
ENES246.addQuestions(22, [
 {
  topic: `Synchronous binary counter`, ref: `Lecture 22 §6.4 — Example 1, a synchronous counter`, slide: 4, difficulty: 1,
  question: `<p>In a 4-bit synchronous binary counter made of JK flip-flops with J = K, what drives J<sub>3</sub> = K<sub>3</sub> (the MSB)?</p>`,
  choices: [`A<sub>2</sub>A<sub>1</sub>A<sub>0</sub>`, `A<sub>2</sub>`, `1`, `A<sub>3</sub>A<sub>2</sub>A<sub>1</sub>A<sub>0</sub>`],
  correct: ["A"],
  steps: [
   [`Toggle rule`, `A bit toggles when all lower bits are 1.`, `<p>J = K = 1 makes a JK toggle.</p>`],
   [`MSB`, ``, `<p>J<sub>3</sub> = K<sub>3</sub> = A<sub>2</sub>A<sub>1</sub>A<sub>0</sub> (times the count enable, if present).</p>`],
   [`Synchronous`, `All flip-flops share the clock.`, `<p>Every bit changes at the same edge: no ripple.</p>`]
  ],
  answer: `<b>A<sub>2</sub>A<sub>1</sub>A<sub>0</sub></b>`
 },
 {
  topic: `Up-down counter`, ref: `Lecture 22 §6.4 — Example 2, an up-down counter`, slide: 5, difficulty: 2,
  question: `<p>A 3-bit up-down counter holds 000 and counts DOWN. What is the next state, and which lower-bit condition makes A<sub>2</sub> toggle when counting down?</p>`,
  choices: [`111; A<sub>1</sub>′A<sub>0</sub>′`, `001; A<sub>1</sub>A<sub>0</sub>`, `111; A<sub>1</sub>A<sub>0</sub>`, `000; never`],
  correct: ["A"],
  steps: [
   [`Down from 0`, `Counting down wraps around.`, `<p>000 → 111</p>`],
   [`Toggle rule down`, `Counting down, a bit toggles when all lower bits are 0.`, `<p>T<sub>2</sub> (down) = A<sub>1</sub>′A<sub>0</sub>′</p>`],
   [`Combined`, `Up and down inputs select the rule.`, `<p>T<sub>2</sub> = Up·A<sub>1</sub>A<sub>0</sub> + Down·A<sub>1</sub>′A<sub>0</sub>′</p>`]
  ],
  answer: `<b>111; A<sub>1</sub>′A<sub>0</sub>′</b>`
 },
 {
  topic: `Mod-6 counter with load`, ref: `Lecture 22 §6.4 — counters with parallel load`, slide: 7, difficulty: 2,
  question: `<p>A 4-bit binary counter with synchronous parallel load (inputs set to 0000) must count 0, 1, …, 5, 0, … Which outputs should an AND gate detect to drive Load?</p>`,
  choices: [`A<sub>2</sub> and A<sub>0</sub> (count 0101)`, `A<sub>2</sub> and A<sub>1</sub> (count 0110)`, `A<sub>3</sub> (count 1000)`, `A<sub>1</sub> and A<sub>0</sub> (count 0011)`],
  correct: ["A"],
  steps: [
   [`Last count`, `With a SYNCHRONOUS load, detect the last state you want to see.`, `<p>Last state = 5 = 0101</p>`],
   [`Detect`, `Which 1 bits are unique among 0–5?`, `<p>A<sub>2</sub>A<sub>0</sub> = 1 only at 5 (within 0–5).</p>`],
   [`Next edge`, ``, `<p>At 5, Load = 1 → next edge loads 0000. (An asynchronous clear would detect 6 instead.)</p>`]
  ],
  answer: `<b>A</b>`
 },
 {
  topic: `Arbitrary count sequence`, ref: `Lecture 22 §6.5 — Example 4, an arbitrary sequence`, slide: 12, difficulty: 3,
  question: `<p>A counter repeats 0, 1, 2, 4, 5, 6 using JK flip-flops ABC with J<sub>A</sub> = K<sub>A</sub> = B, J<sub>B</sub> = C, K<sub>B</sub> = 1, J<sub>C</sub> = B′, K<sub>C</sub> = 1. If noise puts it in unused state 011, what is the next state?</p>`,
  input: { kind: "text", accept: ["100"], label: "Next state ABC", placeholder: "xxx" },
  steps: [
   [`Inputs at 011`, `A = 0, B = 1, C = 1.`, `<p>J<sub>A</sub> = K<sub>A</sub> = 1; J<sub>B</sub> = 1, K<sub>B</sub> = 1; J<sub>C</sub> = 0, K<sub>C</sub> = 1</p>`],
   [`Apply`, `JK: 11 toggles, 01 resets.`, `<p>A: 0 → 1. B: 1 → 0. C: reset → 0.</p>`],
   [`Result`, `Is 100 in the main sequence?`, `<p>Next = 100 = 4 ✔ — it rejoins the count. (111 goes to 000, also safe.)</p>`]
  ],
  answer: `<b>100</b>`
 },
 {
  topic: `Ring and Johnson counters`, ref: `Lecture 22 §6.5 — ring and Johnson counters`, slide: 15, difficulty: 1,
  question: `<p>How many states does a 4-flip-flop ring counter have, and how many does a 4-flip-flop Johnson (switch-tail) counter have?</p>`,
  choices: [`4 and 8`, `4 and 16`, `16 and 8`, `8 and 4`],
  correct: ["A"],
  steps: [
   [`Ring`, `A single 1 circulates.`, `<p>1000 → 0100 → 0010 → 0001: 4 states (n).</p>`],
   [`Johnson`, `The complement of the last bit is fed back.`, `<p>2n states: 0000, 1000, 1100, 1110, 1111, 0111, 0011, 0001 → 8.</p>`],
   [`Decoding`, ``, `<p>A Johnson state is decoded by one 2-input AND gate.</p>`]
  ],
  answer: `<b>4 and 8</b>`
 },
 {
  topic: `Johnson counter sequence`, ref: `Lecture 22 §6.5 — ring and Johnson circuits`, slide: 16, difficulty: 2,
  question: `<p>A 4-bit Johnson counter (shift right, D<sub>A</sub> = E′ where E is the last flip-flop) is in state 1110. What are the next two states?</p>`,
  input: { kind: "text", accept: ["1111,0111", "11110111"], label: "Next two states", placeholder: "xxxx, xxxx" },
  steps: [
   [`Feedback`, `The first flip-flop takes the complement of the last bit.`, `<p>Last bit 0 → enters 1: 1110 → 1111</p>`],
   [`Next`, `Last bit is now 1.`, `<p>1111 → 0111</p>`],
   [`Full cycle`, ``, `<p>0000, 1000, 1100, 1110, 1111, 0111, 0011, 0001</p>`]
  ],
  answer: `<b>1111, 0111</b>`
 },
 {
  topic: `BCD counter`, ref: `Lecture 22 §6.5 — Example 3, the BCD counter`, slide: 8, difficulty: 2,
  question: `<p>A synchronous BCD counter with T flip-flops Q<sub>8</sub>Q<sub>4</sub>Q<sub>2</sub>Q<sub>1</sub> is in 1001. Which flip-flops must toggle at the next edge?</p>`,
  multi: true,
  choices: [`Q<sub>8</sub>`, `Q<sub>4</sub>`, `Q<sub>2</sub>`, `Q<sub>1</sub>`],
  correct: ["A", "D"],
  steps: [
   [`Next state`, `After 9 comes 0.`, `<p>1001 → 0000</p>`],
   [`Compare bits`, `T = 1 where the bit changes.`, `<p>Q<sub>8</sub>: 1→0 ✔; Q<sub>4</sub>: 0→0; Q<sub>2</sub>: 0→0; Q<sub>1</sub>: 1→0 ✔</p>`],
   [`Equation check`, `T<sub>Q8</sub> = Q<sub>8</sub>Q<sub>1</sub> + Q<sub>4</sub>Q<sub>2</sub>Q<sub>1</sub>, T<sub>Q2</sub> = Q<sub>8</sub>′Q<sub>1</sub>.`, `<p>At 1001: T<sub>Q8</sub> = 1, T<sub>Q2</sub> = 0, T<sub>Q1</sub> = 1 ✔</p>`]
  ],
  answer: `<b>Q<sub>8</sub> and Q<sub>1</sub></b>`
 }
]);

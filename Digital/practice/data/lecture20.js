/* Lecture 20 practice problems: State Reduction and Sequential Design (Mano & Ciletti §5.7–5.8). */
ENES246.addQuestions(20, [
 {
  topic: `Equivalent states`, ref: `Lecture 20 §5.7 — equivalent states; Example 1`, slide: 5, difficulty: 3,
  question: `<p>Reduce the state table (columns: next state for x = 0 / x = 1, output for x = 0 / x = 1).</p>
<table><tr><th>State</th><th>x=0</th><th>x=1</th><th>y (x=0)</th><th>y (x=1)</th></tr>
<tr><td>a</td><td>a</td><td>b</td><td>0</td><td>0</td></tr><tr><td>b</td><td>c</td><td>d</td><td>0</td><td>0</td></tr>
<tr><td>c</td><td>a</td><td>d</td><td>0</td><td>0</td></tr><tr><td>d</td><td>e</td><td>f</td><td>0</td><td>1</td></tr>
<tr><td>e</td><td>a</td><td>f</td><td>0</td><td>1</td></tr><tr><td>f</td><td>g</td><td>f</td><td>0</td><td>1</td></tr>
<tr><td>g</td><td>a</td><td>f</td><td>0</td><td>1</td></tr></table>
<p>How many states remain?</p>`,
  input: { kind: "num", accept: [5], label: "States after reduction" },
  steps: [
   [`Identical rows`, `Two states are equivalent if they have the same outputs and the same (or equivalent) next states.`, `<p>e and g both go to a, f with outputs 0, 1 → e ≡ g. Remove g; replace g by e.</p>`],
   [`Repeat`, `After the replacement f's row is e, f / 0, 1.`, `<p>Now d and f both read e, f / 0, 1 → d ≡ f. Remove f; replace f by d.</p>`],
   [`Check the rest`, `a, b, c differ in next states or outputs.`, `<p>Remaining: a, b, c, d, e → 5 states.</p>`]
  ],
  answer: `<b>5 states</b> (a, b, c, d, e)`
 },
 {
  topic: `How many flip-flops?`, ref: `Lecture 20 §5.8 — state assignment`, slide: 8, difficulty: 1,
  question: `<p>A machine has 7 states. How many flip-flops does a binary state assignment need, and how many does a one-hot assignment need?</p>`,
  choices: [`3 binary, 7 one-hot`, `3 binary, 3 one-hot`, `7 binary, 3 one-hot`, `4 binary, 7 one-hot`],
  correct: ["A"],
  steps: [
   [`Binary`, `n flip-flops give 2<sup>n</sup> codes.`, `<p>2<sup>3</sup> = 8 ≥ 7 → 3 flip-flops (one unused code).</p>`],
   [`One-hot`, `One flip-flop per state.`, `<p>7 flip-flops.</p>`],
   [`Trade-off`, ``, `<p>One-hot uses more flip-flops but simpler next-state logic.</p>`]
  ],
  answer: `<b>3 (binary), 7 (one-hot)</b>`
 },
 {
  topic: `JK excitation table`, ref: `Lecture 20 §5.8 — excitation tables`, slide: 14, difficulty: 1,
  question: `<p>A JK flip-flop must go from Q = 1 to Q = 0. What J and K are required?</p>`,
  choices: [`J = X, K = 1`, `J = 0, K = 1`, `J = 1, K = X`, `J = X, K = 0`],
  correct: ["A"],
  steps: [
   [`Ways to get 1 → 0`, `Which JK inputs make Q go from 1 to 0?`, `<p>Reset (JK = 01) or toggle (JK = 11).</p>`],
   [`Combine`, `J can be either 0 or 1.`, `<p>J = X, K = 1</p>`],
   [`Full table`, ``, `<p>0→0: 0X; 0→1: 1X; 1→0: X1; 1→1: X0</p>`]
  ],
  answer: `<b>J = X, K = 1</b>`
 },
 {
  topic: `Sequence detector equations`, ref: `Lecture 20 §5.8 — Example 2, a sequence detector`, slide: 12, difficulty: 3,
  question: `<p>A detector outputs y = 1 after three or more consecutive 1s. States S<sub>0</sub>=00, S<sub>1</sub>=01, S<sub>2</sub>=10, S<sub>3</sub>=11 (AB) count the 1s seen; x = 0 returns to S<sub>0</sub>. Find the minimal D<sub>A</sub>(A, B, x).</p>`,
  input: { kind: "expr", vars: "ABx", m: [3, 5, 7], lits: 4, label: "D_A" },
  steps: [
   [`Next-state table`, `x = 1: 00→01, 01→10, 10→11, 11→11. x = 0: → 00.`, `<p>A(t+1) = 1 for (AB, x) = (01,1), (10,1), (11,1).</p>`],
   [`Minterms`, `Index = A B x.`, `<p>D<sub>A</sub> = Σm(3, 5, 7)</p>`],
   [`Simplify`, `{3, 7} and {5, 7}.`, `<p>D<sub>A</sub> = Bx + Ax = x(A + B). Similarly D<sub>B</sub> = Ax + B′x and y = AB.</p>`]
  ],
  answer: `<b>D<sub>A</sub> = Ax + Bx</b>`
 },
 {
  topic: `Counter with T flip-flops`, ref: `Lecture 20 §5.8 — Example 4, counter with T flip-flops`, slide: 17, difficulty: 2,
  question: `<p>A 3-bit binary up counter (A<sub>2</sub>A<sub>1</sub>A<sub>0</sub>) uses T flip-flops. What is T<sub>A2</sub>?</p>`,
  choices: [`A<sub>1</sub>A<sub>0</sub>`, `A<sub>0</sub>`, `1`, `A<sub>2</sub>A<sub>1</sub>A<sub>0</sub>`],
  correct: ["A"],
  steps: [
   [`When does a bit toggle?`, `In counting, a bit flips when all lower bits are 1.`, `<p>A<sub>0</sub> toggles every clock; A<sub>1</sub> when A<sub>0</sub> = 1; A<sub>2</sub> when A<sub>1</sub>A<sub>0</sub> = 11.</p>`],
   [`From the excitation table`, `T = 1 where Q changes.`, `<p>A<sub>2</sub> changes on 011→100 and 111→000.</p>`],
   [`Result`, ``, `<p>T<sub>A2</sub> = A<sub>1</sub>A<sub>0</sub>, T<sub>A1</sub> = A<sub>0</sub>, T<sub>A0</sub> = 1</p>`]
  ],
  answer: `<b>T<sub>A2</sub> = A<sub>1</sub>A<sub>0</sub></b>`
 },
 {
  topic: `JK design: one input`, ref: `Lecture 20 §5.8 — Example 3, design with JK flip-flops`, slide: 15, difficulty: 3,
  question: `<p>A flip-flop A must follow this rule: if x = 1 it toggles; if x = 0 it holds. Using a JK flip-flop, what are J<sub>A</sub> and K<sub>A</sub>?</p>`,
  choices: [`J<sub>A</sub> = x, K<sub>A</sub> = x`, `J<sub>A</sub> = x, K<sub>A</sub> = x′`, `J<sub>A</sub> = 1, K<sub>A</sub> = x`, `J<sub>A</sub> = A′x, K<sub>A</sub> = A`],
  correct: ["A"],
  steps: [
   [`Transitions`, `List (A, x) → A(t+1).`, `<p>(0,0)→0, (0,1)→1, (1,0)→1, (1,1)→0</p>`],
   [`Excitation`, `0→0: 0X; 0→1: 1X; 1→1: X0; 1→0: X1.`, `<p>J: x=0 → 0, x=1 → 1 (A = 0 rows); X when A = 1. K: X when A = 0; 0 when x = 0, 1 when x = 1.</p>`],
   [`Simplify with Xs`, ``, `<p>J<sub>A</sub> = x, K<sub>A</sub> = x: a JK with J = K is a T flip-flop.</p>`]
  ],
  answer: `<b>J<sub>A</sub> = K<sub>A</sub> = x</b>`
 },
 {
  topic: `Unused states`, ref: `Lecture 20 §5.8 — unused states`, slide: 22, difficulty: 2,
  question: `<p>Why must a designer check the unused states of a counter that was simplified with don't cares?</p>`,
  choices: [`Noise or power-up may put it in an unused state; it must return to the main count, not lock out`, `Unused states always cause the counter to stop`, `Don't cares are illegal in counter design`, `Unused states double the number of flip-flops`],
  correct: ["A"],
  steps: [
   [`Don't cares`, `They pick next states for unused codes implicitly.`, `<p>We did not choose where those codes go.</p>`],
   [`Risk`, `What if an unused code loops back to itself or another unused code?`, `<p>The counter could lock out of its normal sequence.</p>`],
   [`Fix`, ``, `<p>Trace each unused state through the final equations; redesign if it does not reach the count.</p>`]
  ],
  answer: `<b>A</b>`
 }
]);

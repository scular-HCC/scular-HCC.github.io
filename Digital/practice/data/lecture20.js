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
  choices: [`J = 0, K = 1`, `J = X, K = 1`, `J = 1, K = X`, `J = X, K = 0`],
  correct: ["B"],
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
  choices: [`1`, `A<sub>0</sub>`, `A<sub>1</sub>A<sub>0</sub>`, `A<sub>2</sub>A<sub>1</sub>A<sub>0</sub>`],
  correct: ["C"],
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
  choices: [`J<sub>A</sub> = A′x, K<sub>A</sub> = A`, `J<sub>A</sub> = x, K<sub>A</sub> = x′`, `J<sub>A</sub> = 1, K<sub>A</sub> = x`, `J<sub>A</sub> = x, K<sub>A</sub> = x`],
  correct: ["D"],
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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Reduce a state table`, ref: `Lecture 20 §5.7 — Example 1, reduce a state table`, slide: 5, difficulty: 2,
  question: `<p>Reduce the state table below (the diagram shows the same machine; labels are input/output). How many states remain?</p><div class="ckt-row">${ENES246.states({"alt": "Mealy state diagram with states a, b, c, d, e, f", "w": 430, "h": 330, "states": [{"id": "a", "label": "a", "x": 85.0, "y": 165.0}, {"id": "b", "label": "b", "x": 150.0, "y": 277.6}, {"id": "c", "label": "c", "x": 280.0, "y": 277.6}, {"id": "d", "label": "d", "x": 345.0, "y": 165.0}, {"id": "e", "label": "e", "x": 280.0, "y": 52.4}, {"id": "f", "label": "f", "x": 150.0, "y": 52.4}], "edges": [{"from": "a", "to": "a", "label": "0/0", "at": 180.0}, {"from": "a", "to": "b", "label": "1/0", "bend": 18}, {"from": "b", "to": "c", "label": "0/0", "bend": 18}, {"from": "b", "to": "d", "label": "1/0", "bend": 18}, {"from": "c", "to": "a", "label": "0/0", "bend": 18}, {"from": "c", "to": "d", "label": "1/0", "bend": 18}, {"from": "d", "to": "e", "label": "0/0", "bend": 18}, {"from": "d", "to": "f", "label": "1/1", "bend": 18}, {"from": "e", "to": "a", "label": "0/0", "bend": 18}, {"from": "e", "to": "f", "label": "1/1", "bend": 18}, {"from": "f", "to": "e", "label": "0/0", "bend": 18}, {"from": "f", "to": "f", "label": "1/1", "at": 480.0}], "start": "a"})}<table><tr><th>Present</th><th>Next x=0</th><th>Next x=1</th><th>Out x=0</th><th>Out x=1</th></tr><tr><td>a</td><td>a</td><td>b</td><td>0</td><td>0</td></tr><tr><td>b</td><td>c</td><td>d</td><td>0</td><td>0</td></tr><tr><td>c</td><td>a</td><td>d</td><td>0</td><td>0</td></tr><tr><td>d</td><td>e</td><td>f</td><td>0</td><td>1</td></tr><tr><td>e</td><td>a</td><td>f</td><td>0</td><td>1</td></tr><tr><td>f</td><td>e</td><td>f</td><td>0</td><td>1</td></tr></table></div>`,
  input: {kind: "num", accept: [5], label: "States after reduction"},
  steps: [
   [`Equivalent states`, `Two states are equivalent if they give the same output for every input and go to the same (or equivalent) next states.`,
    ``],
   [`Merge and repeat`, `After a merge, rename the removed state everywhere and look again.`,
    `<p>Classes: {a}, {b}, {c}, {d, f}, {e}</p>`],
   [`Count`, ``,
    `<p><b>5</b> states</p>`]
  ],
  answer: `<b>5 states</b>: {a}, {b}, {c}, {d, f}, {e}`
 },
 {
  topic: `Which states are equivalent?`, ref: `Lecture 20 §5.7 — equivalent states`, slide: 4, difficulty: 2,
  question: `<p>Which pairs of states are equivalent? Select all that apply.</p><div class="ckt-row">${ENES246.states({"alt": "Mealy state diagram with states a, b, c, d, e", "w": 430, "h": 330, "states": [{"id": "a", "label": "a", "x": 85.0, "y": 165.0}, {"id": "b", "label": "b", "x": 174.8, "y": 288.6}, {"id": "c", "label": "c", "x": 320.2, "y": 241.4}, {"id": "d", "label": "d", "x": 320.2, "y": 88.6}, {"id": "e", "label": "e", "x": 174.8, "y": 41.4}], "edges": [{"from": "a", "to": "b", "label": "0/0", "bend": 18}, {"from": "a", "to": "c", "label": "1/0", "bend": 18}, {"from": "b", "to": "d", "label": "0/0", "bend": 18}, {"from": "b", "to": "e", "label": "1/0", "bend": 18}, {"from": "c", "to": "d", "label": "0/0", "bend": 18}, {"from": "c", "to": "e", "label": "1/0", "bend": 18}, {"from": "d", "to": "a", "label": "0/0", "bend": 18}, {"from": "d", "to": "e", "label": "1/1", "bend": 18}, {"from": "e", "to": "a", "label": "0/0", "bend": 18}, {"from": "e", "to": "e", "label": "1/1", "at": 468.0}], "start": "a"})}<table><tr><th>Present</th><th>Next x=0</th><th>Next x=1</th><th>Out x=0</th><th>Out x=1</th></tr><tr><td>a</td><td>b</td><td>c</td><td>0</td><td>0</td></tr><tr><td>b</td><td>d</td><td>e</td><td>0</td><td>0</td></tr><tr><td>c</td><td>d</td><td>e</td><td>0</td><td>0</td></tr><tr><td>d</td><td>a</td><td>e</td><td>0</td><td>1</td></tr><tr><td>e</td><td>a</td><td>e</td><td>0</td><td>1</td></tr></table></div>`,
  multi: true,
  choices: [`b ≡ c`, `d ≡ e`, `a ≡ b`, `a ≡ c`],
  correct: ["A", "B"],
  steps: [
   [`Same outputs first`, `Only states with identical output rows can be equivalent.`,
    ``],
   [`Same next states`, `Their next states for each input must be equal or themselves equivalent.`,
    `<p>Classes: {a}, {b, c}, {d, e}</p>`]
  ],
  answer: `<b>b ≡ c, d ≡ e</b>`
 },
 {
  topic: `Flip-flops and unused states`, ref: `Lecture 20 §5.8 — state assignment`, slide: 8, difficulty: 1,
  question: `<p>A machine has the 11 states shown. With a binary state assignment, how many flip-flops are needed, and how many codes are left unused?</p>${ENES246.states({"alt": "A ring of 11 states S0 to S10", "w": 340, "h": 280, "states": [{"id": "S0", "label": "S0", "x": 60.0, "y": 140.0}, {"id": "S1", "label": "S1", "x": 77.5, "y": 199.5}, {"id": "S2", "label": "S2", "x": 124.3, "y": 240.1}, {"id": "S3", "label": "S3", "x": 185.7, "y": 248.9}, {"id": "S4", "label": "S4", "x": 242.0, "y": 223.1}, {"id": "S5", "label": "S5", "x": 275.5, "y": 171.0}, {"id": "S6", "label": "S6", "x": 275.5, "y": 109.0}, {"id": "S7", "label": "S7", "x": 242.0, "y": 56.9}, {"id": "S8", "label": "S8", "x": 185.7, "y": 31.1}, {"id": "S9", "label": "S9", "x": 124.3, "y": 39.9}, {"id": "S10", "label": "S10", "x": 77.5, "y": 80.5}], "edges": [{"from": "S0", "to": "S1"}, {"from": "S1", "to": "S2"}, {"from": "S2", "to": "S3"}, {"from": "S3", "to": "S4"}, {"from": "S4", "to": "S5"}, {"from": "S5", "to": "S6"}, {"from": "S6", "to": "S7"}, {"from": "S7", "to": "S8"}, {"from": "S8", "to": "S9"}, {"from": "S9", "to": "S10"}, {"from": "S10", "to": "S0"}], "r": 20})}`,
  choices: [`5 flip-flops; 21 unused codes`, `11 flip-flops; 0 unused codes`, `4 flip-flops; 5 unused codes`, `3 flip-flops; 3 unused codes`],
  correct: ["C"],
  steps: [
   [`Flip-flops`, `n flip-flops give 2<sup>n</sup> codes; need 2<sup>n</sup> ≥ states.`,
    `<p>2<sup>3</sup> = 8 &lt; 11 ≤ 2<sup>4</sup> = 16 → 4</p>`],
   [`Unused codes`, `They become don't cares in the design.`,
    `<p>16 − 11 = 5</p>`]
  ],
  answer: `<b>4 flip-flops; 5 unused codes</b>`
 },
 {
  topic: `Sequence detector: flip-flop input equation`, ref: `Lecture 20 §5.8 — Example 2, a sequence detector: table and maps`, slide: 12, difficulty: 3,
  question: `<p>The detector is coded a = 00, b = 01, c = 10, d = 11 (AB) and uses D flip-flops. Find a minimal SOP for <b>D<sub>A</sub></b> in A, B, x.</p><div class="ckt-row">${ENES246.states({"alt": "Mealy diagram: states a, b, c, d coded AB = 00, 01, 10, 11", "w": 430, "h": 330, "states": [{"id": "a", "label": "a", "x": 85.0, "y": 165.0}, {"id": "b", "label": "b", "x": 215.0, "y": 295.0}, {"id": "c", "label": "c", "x": 345.0, "y": 165.0}, {"id": "d", "label": "d", "x": 215.0, "y": 35.0}], "edges": [{"from": "a", "to": "a", "label": "0/0", "at": 180.0}, {"from": "a", "to": "b", "label": "1/0", "bend": 18}, {"from": "b", "to": "c", "label": "0/0", "bend": 18}, {"from": "b", "to": "b", "label": "1/0", "at": 270.0}, {"from": "c", "to": "a", "label": "0/0", "bend": 18}, {"from": "c", "to": "d", "label": "1/1", "bend": 18}, {"from": "d", "to": "c", "label": "0/0", "bend": 18}, {"from": "d", "to": "b", "label": "1/0", "bend": 18}], "start": "a"})}<table><tr><th>Present</th><th>Next x=0</th><th>Next x=1</th><th>Out x=0</th><th>Out x=1</th></tr><tr><td>a</td><td>a</td><td>b</td><td>0</td><td>0</td></tr><tr><td>b</td><td>c</td><td>b</td><td>0</td><td>0</td></tr><tr><td>c</td><td>a</td><td>d</td><td>0</td><td>1</td></tr><tr><td>d</td><td>c</td><td>b</td><td>0</td><td>0</td></tr></table></div>`,
  input: {kind: "expr", vars: "ABx", m: [2, 5, 6], label: "D_A =", lits: 5},
  steps: [
   [`Encoded table`, `D equals the next-state bit.`,
    `<table><tr><th>AB</th><th>x</th><th>A⁺B⁺</th></tr><tr><td>00</td><td>0</td><td>00</td></tr><tr><td>00</td><td>1</td><td>01</td></tr><tr><td>01</td><td>0</td><td>10</td></tr><tr><td>01</td><td>1</td><td>01</td></tr><tr><td>10</td><td>0</td><td>00</td></tr><tr><td>10</td><td>1</td><td>11</td></tr><tr><td>11</td><td>0</td><td>10</td></tr><tr><td>11</td><td>1</td><td>01</td></tr></table>`],
   [`Map`, ``,
    `<p>D<sub>A</sub> = Σm(2, 5, 6)</p>${ENES246.kmap("ABx", [2, 5, 6], [])}`],
   [`Simplify`, ``,
    `<p><b>D<sub>A</sub> = AB′x + Bx′</b></p>`]
  ],
  answer: `<b>D<sub>A</sub> = AB′x + Bx′</b>`
 },
 {
  topic: `JK excitation`, ref: `Lecture 20 §5.8 — excitation tables`, slide: 14, difficulty: 1,
  question: `<p>A JK flip-flop must produce Q = 0, 1, 1, 0 over four clock periods. What JK inputs (X = don't care) are needed for the three transitions?</p><div class="ckt-row">${ENES246.block({"alt": "JK flip-flop", "w": 220, "h": 120, "boxes": [{"x": 70, "y": 15, "w": 70, "h": 80, "title": "", "L": [{"p": "J", "x": "J"}, {"p": "K", "x": "K"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}]})}${ENES246.timing({"alt": "Q over four clock periods: 0110", "signals": [{"name": "Q", "v": "00111100"}], "unit": 28})}</div>`,
  choices: [`10, 00, 01`, `0X, X0, X0`, `X1, 0X, 1X`, `1X, X0, X1`],
  correct: ["D"],
  steps: [
   [`Excitation table`, `0→0: J = 0, K = X; 0→1: 1X; 1→0: X1; 1→1: X0.`,
    `<table><tr><th>Q → Q⁺</th><th>J</th><th>K</th></tr><tr><td>0 → 0</td><td>0</td><td>X</td></tr><tr><td>0 → 1</td><td>1</td><td>X</td></tr><tr><td>1 → 0</td><td>X</td><td>1</td></tr><tr><td>1 → 1</td><td>X</td><td>0</td></tr></table>`],
   [`Apply`, ``,
    `<p>0→1, 1→1, 1→0: <b>1X, X0, X1</b></p>`]
  ],
  answer: `<b>JK = 1X, X0, X1</b>`
 },
 {
  topic: `Counter with T flip-flops`, ref: `Lecture 20 §5.8 — Example 4, counter with T flip-flops`, slide: 17, difficulty: 2,
  question: `<p>The counter (ABC, A = MSB) follows the sequence shown with T flip-flops. Unused states are don't cares. Find a minimal SOP for <b>T<sub>C</sub></b>.</p>${ENES246.states({"alt": "Count sequence 000 → 010 → 011 → 101 → 110 and back", "w": 320, "h": 240, "states": [{"id": "000", "label": "000", "x": 70.0, "y": 120.0}, {"id": "010", "label": "010", "x": 132.2, "y": 205.6}, {"id": "011", "label": "011", "x": 232.8, "y": 172.9}, {"id": "101", "label": "101", "x": 232.8, "y": 67.1}, {"id": "110", "label": "110", "x": 132.2, "y": 34.4}], "edges": [{"from": "000", "to": "010"}, {"from": "010", "to": "011"}, {"from": "011", "to": "101"}, {"from": "101", "to": "110"}, {"from": "110", "to": "000"}], "r": 22})}`,
  input: {kind: "expr", vars: "ABC", m: [2, 5], label: "T_C =", dc: [1, 4, 7], lits: 5},
  steps: [
   [`T = 1 where the bit changes`, `Q⁺ = T ⊕ Q, so T = Q ⊕ Q⁺.`,
    `<table><tr><th>ABC</th><th>next</th><th>T<sub>C</sub></th></tr><tr><td>000</td><td>010</td><td>0</td></tr><tr><td>010</td><td>011</td><td>1</td></tr><tr><td>011</td><td>101</td><td>0</td></tr><tr><td>101</td><td>110</td><td>1</td></tr><tr><td>110</td><td>000</td><td>0</td></tr></table>`],
   [`Map with don't cares`, ``,
    `${ENES246.kmap("ABC", [2, 5], [1, 4, 7])}`],
   [`Simplify`, ``,
    `<p><b>T<sub>C</sub> = A′BC′ + B′C</b></p>`]
  ],
  answer: `<b>T<sub>C</sub> = A′BC′ + B′C</b>`
 },
 {
  topic: `Where do unused states go?`, ref: `Lecture 20 §5.8 — unused states`, slide: 22, difficulty: 2,
  question: `<p>The counter was designed with D flip-flops using the unused states as don't cares: D<sub>A</sub> = C, D<sub>B</sub> = A′C′ + B′, D<sub>C</sub> = A′B. If it powers up in the unused state 100, what is the next state?</p>${ENES246.states({"alt": "Count sequence 000 → 010 → 011 → 101 → 110 and back", "w": 320, "h": 240, "states": [{"id": "000", "label": "000", "x": 70.0, "y": 120.0}, {"id": "010", "label": "010", "x": 132.2, "y": 205.6}, {"id": "011", "label": "011", "x": 232.8, "y": 172.9}, {"id": "101", "label": "101", "x": 232.8, "y": 67.1}, {"id": "110", "label": "110", "x": 132.2, "y": 34.4}], "edges": [{"from": "000", "to": "010"}, {"from": "010", "to": "011"}, {"from": "011", "to": "101"}, {"from": "101", "to": "110"}, {"from": "110", "to": "000"}], "r": 22})}`,
  choices: [`010 (back in the sequence)`, `100 (another unused state)`, `000 (back in the sequence)`, `111 (another unused state)`],
  correct: ["A"],
  steps: [
   [`Evaluate the equations`, `Substitute ABC of the unused state.`,
    `<p>ABC = 100 → D<sub>A</sub>D<sub>B</sub>D<sub>C</sub> = 010</p>`],
   [`Check self-starting`, `A safe design never gets stuck among unused states.`,
    `<p><b>010 (back in the sequence)</b></p>`]
  ],
  answer: `<b>010 (back in the sequence)</b>`
 }
]);

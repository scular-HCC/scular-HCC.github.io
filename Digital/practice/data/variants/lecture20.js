/* Lecture 20, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(20, [
 {
  variantOf: "L20-8",
  question: `<p>Reduce the state table below (the diagram shows the same machine; labels are input/output). How many states remain?</p><div class="ckt-row">${ENES246.states({"alt": "Mealy state diagram with states a, b, c, d, e", "w": 430, "h": 330, "states": [{"id": "a", "label": "a", "x": 85.0, "y": 165.0}, {"id": "b", "label": "b", "x": 174.8, "y": 288.6}, {"id": "c", "label": "c", "x": 320.2, "y": 241.4}, {"id": "d", "label": "d", "x": 320.2, "y": 88.6}, {"id": "e", "label": "e", "x": 174.8, "y": 41.4}], "edges": [{"from": "a", "to": "b", "label": "0/0", "bend": 18}, {"from": "a", "to": "c", "label": "1/0", "bend": 18}, {"from": "b", "to": "d", "label": "0/0", "bend": 18}, {"from": "b", "to": "e", "label": "1/0", "bend": 18}, {"from": "c", "to": "d", "label": "0/0", "bend": 18}, {"from": "c", "to": "e", "label": "1/0", "bend": 18}, {"from": "d", "to": "a", "label": "0/0", "bend": 18}, {"from": "d", "to": "e", "label": "1/1", "bend": 18}, {"from": "e", "to": "a", "label": "0/0", "bend": 18}, {"from": "e", "to": "e", "label": "1/1", "at": 468.0}], "start": "a"})}<table><tr><th>Present</th><th>Next x=0</th><th>Next x=1</th><th>Out x=0</th><th>Out x=1</th></tr><tr><td>a</td><td>b</td><td>c</td><td>0</td><td>0</td></tr><tr><td>b</td><td>d</td><td>e</td><td>0</td><td>0</td></tr><tr><td>c</td><td>d</td><td>e</td><td>0</td><td>0</td></tr><tr><td>d</td><td>a</td><td>e</td><td>0</td><td>1</td></tr><tr><td>e</td><td>a</td><td>e</td><td>0</td><td>1</td></tr></table></div>`,
  input: {kind: "num", accept: [3], label: "States after reduction"},
  steps: [
   [`Equivalent states`, `Two states are equivalent if they give the same output for every input and go to the same (or equivalent) next states.`,
    ``],
   [`Merge and repeat`, `After a merge, rename the removed state everywhere and look again.`,
    `<p>Classes: {a}, {b, c}, {d, e}</p>`],
   [`Count`, ``,
    `<p><b>3</b> states</p>`]
  ],
  answer: `<b>3 states</b>: {a}, {b, c}, {d, e}`
 },
 {
  variantOf: "L20-9",
  question: `<p>Which pairs of states are equivalent? Select all that apply.</p><div class="ckt-row">${ENES246.states({"alt": "Mealy state diagram with states a, b, c, d, e, f", "w": 430, "h": 330, "states": [{"id": "a", "label": "a", "x": 85.0, "y": 165.0}, {"id": "b", "label": "b", "x": 150.0, "y": 277.6}, {"id": "c", "label": "c", "x": 280.0, "y": 277.6}, {"id": "d", "label": "d", "x": 345.0, "y": 165.0}, {"id": "e", "label": "e", "x": 280.0, "y": 52.4}, {"id": "f", "label": "f", "x": 150.0, "y": 52.4}], "edges": [{"from": "a", "to": "a", "label": "0/0", "at": 180.0}, {"from": "a", "to": "b", "label": "1/0", "bend": 18}, {"from": "b", "to": "c", "label": "0/0", "bend": 18}, {"from": "b", "to": "d", "label": "1/0", "bend": 18}, {"from": "c", "to": "a", "label": "0/0", "bend": 18}, {"from": "c", "to": "d", "label": "1/0", "bend": 18}, {"from": "d", "to": "e", "label": "0/0", "bend": 18}, {"from": "d", "to": "f", "label": "1/1", "bend": 18}, {"from": "e", "to": "a", "label": "0/0", "bend": 18}, {"from": "e", "to": "f", "label": "1/1", "bend": 18}, {"from": "f", "to": "e", "label": "0/0", "bend": 18}, {"from": "f", "to": "f", "label": "1/1", "at": 480.0}], "start": "a"})}<table><tr><th>Present</th><th>Next x=0</th><th>Next x=1</th><th>Out x=0</th><th>Out x=1</th></tr><tr><td>a</td><td>a</td><td>b</td><td>0</td><td>0</td></tr><tr><td>b</td><td>c</td><td>d</td><td>0</td><td>0</td></tr><tr><td>c</td><td>a</td><td>d</td><td>0</td><td>0</td></tr><tr><td>d</td><td>e</td><td>f</td><td>0</td><td>1</td></tr><tr><td>e</td><td>a</td><td>f</td><td>0</td><td>1</td></tr><tr><td>f</td><td>e</td><td>f</td><td>0</td><td>1</td></tr></table></div>`,
  multi: true,
  choices: [`d ≡ f`, `a ≡ b`, `a ≡ c`],
  correct: ["A"],
  steps: [
   [`Same outputs first`, `Only states with identical output rows can be equivalent.`,
    ``],
   [`Same next states`, `Their next states for each input must be equal or themselves equivalent.`,
    `<p>Classes: {a}, {b}, {c}, {d, f}, {e}</p>`]
  ],
  answer: `<b>d ≡ f</b>`
 },
 {
  variantOf: "L20-10",
  question: `<p>A machine has the 5 states shown. With a binary state assignment, how many flip-flops are needed, and how many codes are left unused?</p>${ENES246.states({"alt": "A ring of 5 states S0 to S4", "w": 340, "h": 280, "states": [{"id": "S0", "label": "S0", "x": 60.0, "y": 140.0}, {"id": "S1", "label": "S1", "x": 136.0, "y": 244.6}, {"id": "S2", "label": "S2", "x": 259.0, "y": 204.7}, {"id": "S3", "label": "S3", "x": 259.0, "y": 75.3}, {"id": "S4", "label": "S4", "x": 136.0, "y": 35.4}], "edges": [{"from": "S0", "to": "S1"}, {"from": "S1", "to": "S2"}, {"from": "S2", "to": "S3"}, {"from": "S3", "to": "S4"}, {"from": "S4", "to": "S0"}], "r": 20})}`,
  choices: [`3 flip-flops; 3 unused codes`, `4 flip-flops; 11 unused codes`, `5 flip-flops; 0 unused codes`, `2 flip-flops; 1 unused codes`],
  correct: ["A"],
  steps: [
   [`Flip-flops`, `n flip-flops give 2<sup>n</sup> codes; need 2<sup>n</sup> ≥ states.`,
    `<p>2<sup>2</sup> = 4 &lt; 5 ≤ 2<sup>3</sup> = 8 → 3</p>`],
   [`Unused codes`, `They become don't cares in the design.`,
    `<p>8 − 5 = 3</p>`]
  ],
  answer: `<b>3 flip-flops; 3 unused codes</b>`
 },
 {
  variantOf: "L20-11",
  question: `<p>The detector is coded a = 00, b = 01, c = 10, d = 11 (AB) and uses D flip-flops. Find a minimal SOP for <b>D<sub>B</sub></b> in A, B, x.</p><div class="ckt-row">${ENES246.states({"alt": "Mealy diagram: states a, b, c, d coded AB = 00, 01, 10, 11", "w": 430, "h": 330, "states": [{"id": "a", "label": "a", "x": 85.0, "y": 165.0}, {"id": "b", "label": "b", "x": 215.0, "y": 295.0}, {"id": "c", "label": "c", "x": 345.0, "y": 165.0}, {"id": "d", "label": "d", "x": 215.0, "y": 35.0}], "edges": [{"from": "a", "to": "b", "label": "0/1", "bend": 18}, {"from": "a", "to": "a", "label": "1/0", "at": 180.0}, {"from": "b", "to": "c", "label": "0/0", "bend": 18}, {"from": "b", "to": "a", "label": "1/0", "bend": 18}, {"from": "c", "to": "c", "label": "0/0", "at": 360.0}, {"from": "c", "to": "d", "label": "1/0", "bend": 18}, {"from": "d", "to": "b", "label": "0/1", "bend": 18}, {"from": "d", "to": "a", "label": "1/0", "bend": 18}], "start": "a"})}<table><tr><th>Present</th><th>Next x=0</th><th>Next x=1</th><th>Out x=0</th><th>Out x=1</th></tr><tr><td>a</td><td>b</td><td>a</td><td>1</td><td>0</td></tr><tr><td>b</td><td>c</td><td>a</td><td>0</td><td>0</td></tr><tr><td>c</td><td>c</td><td>d</td><td>0</td><td>0</td></tr><tr><td>d</td><td>b</td><td>a</td><td>1</td><td>0</td></tr></table></div>`,
  input: {kind: "expr", vars: "ABx", m: [0, 5, 6], label: "D_B =", lits: 9},
  steps: [
   [`Encoded table`, `D equals the next-state bit.`,
    `<table><tr><th>AB</th><th>x</th><th>A⁺B⁺</th></tr><tr><td>00</td><td>0</td><td>01</td></tr><tr><td>00</td><td>1</td><td>00</td></tr><tr><td>01</td><td>0</td><td>10</td></tr><tr><td>01</td><td>1</td><td>00</td></tr><tr><td>10</td><td>0</td><td>10</td></tr><tr><td>10</td><td>1</td><td>11</td></tr><tr><td>11</td><td>0</td><td>01</td></tr><tr><td>11</td><td>1</td><td>00</td></tr></table>`],
   [`Map`, ``,
    `<p>D<sub>B</sub> = Σm(0, 5, 6)</p>${ENES246.kmap("ABx", [0, 5, 6], [])}`],
   [`Simplify`, ``,
    `<p><b>D<sub>B</sub> = ABx′ + AB′x + A′B′x′</b></p>`]
  ],
  answer: `<b>D<sub>B</sub> = ABx′ + AB′x + A′B′x′</b>`
 },
 {
  variantOf: "L20-12",
  question: `<p>A JK flip-flop must produce Q = 1, 0, 0, 1 over four clock periods. What JK inputs (X = don't care) are needed for the three transitions?</p><div class="ckt-row">${ENES246.block({"alt": "JK flip-flop", "w": 220, "h": 120, "boxes": [{"x": 70, "y": 15, "w": 70, "h": 80, "title": "", "L": [{"p": "J", "x": "J"}, {"p": "K", "x": "K"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}]})}${ENES246.timing({"alt": "Q over four clock periods: 1001", "signals": [{"name": "Q", "v": "11000011"}], "unit": 28})}</div>`,
  choices: [`01, 00, 10`, `X1, 0X, 1X`, `X0, 0X, 0X`, `1X, X0, X1`],
  correct: ["B"],
  steps: [
   [`Excitation table`, `0→0: J = 0, K = X; 0→1: 1X; 1→0: X1; 1→1: X0.`,
    `<table><tr><th>Q → Q⁺</th><th>J</th><th>K</th></tr><tr><td>0 → 0</td><td>0</td><td>X</td></tr><tr><td>0 → 1</td><td>1</td><td>X</td></tr><tr><td>1 → 0</td><td>X</td><td>1</td></tr><tr><td>1 → 1</td><td>X</td><td>0</td></tr></table>`],
   [`Apply`, ``,
    `<p>1→0, 0→0, 0→1: <b>X1, 0X, 1X</b></p>`]
  ],
  answer: `<b>JK = X1, 0X, 1X</b>`
 },
 {
  variantOf: "L20-13",
  question: `<p>The counter (ABC, A = MSB) follows the sequence shown with T flip-flops. Unused states are don't cares. Find a minimal SOP for <b>T<sub>A</sub></b>.</p>${ENES246.states({"alt": "Count sequence 001 → 011 → 100 → 110 → 111 and back", "w": 320, "h": 240, "states": [{"id": "001", "label": "001", "x": 70.0, "y": 120.0}, {"id": "011", "label": "011", "x": 132.2, "y": 205.6}, {"id": "100", "label": "100", "x": 232.8, "y": 172.9}, {"id": "110", "label": "110", "x": 232.8, "y": 67.1}, {"id": "111", "label": "111", "x": 132.2, "y": 34.4}], "edges": [{"from": "001", "to": "011"}, {"from": "011", "to": "100"}, {"from": "100", "to": "110"}, {"from": "110", "to": "111"}, {"from": "111", "to": "001"}], "r": 22})}`,
  input: {kind: "expr", vars: "ABC", m: [3, 7], label: "T_A =", dc: [0, 2, 5], lits: 2},
  steps: [
   [`T = 1 where the bit changes`, `Q⁺ = T ⊕ Q, so T = Q ⊕ Q⁺.`,
    `<table><tr><th>ABC</th><th>next</th><th>T<sub>A</sub></th></tr><tr><td>001</td><td>011</td><td>0</td></tr><tr><td>011</td><td>100</td><td>1</td></tr><tr><td>100</td><td>110</td><td>0</td></tr><tr><td>110</td><td>111</td><td>0</td></tr><tr><td>111</td><td>001</td><td>1</td></tr></table>`],
   [`Map with don't cares`, ``,
    `${ENES246.kmap("ABC", [3, 7], [0, 2, 5])}`],
   [`Simplify`, ``,
    `<p><b>T<sub>A</sub> = BC</b></p>`]
  ],
  answer: `<b>T<sub>A</sub> = BC</b>`
 },
 {
  variantOf: "L20-14",
  question: `<p>The counter was designed with D flip-flops using the unused states as don't cares: D<sub>A</sub> = C, D<sub>B</sub> = A′C′ + B′, D<sub>C</sub> = A′B. If it powers up in the unused state 001, what is the next state?</p>${ENES246.states({"alt": "Count sequence 000 → 010 → 011 → 101 → 110 and back", "w": 320, "h": 240, "states": [{"id": "000", "label": "000", "x": 70.0, "y": 120.0}, {"id": "010", "label": "010", "x": 132.2, "y": 205.6}, {"id": "011", "label": "011", "x": 232.8, "y": 172.9}, {"id": "101", "label": "101", "x": 232.8, "y": 67.1}, {"id": "110", "label": "110", "x": 132.2, "y": 34.4}], "edges": [{"from": "000", "to": "010"}, {"from": "010", "to": "011"}, {"from": "011", "to": "101"}, {"from": "101", "to": "110"}, {"from": "110", "to": "000"}], "r": 22})}`,
  choices: [`001 (another unused state)`, `000 (back in the sequence)`, `110 (back in the sequence)`, `111 (another unused state)`],
  correct: ["C"],
  steps: [
   [`Evaluate the equations`, `Substitute ABC of the unused state.`,
    `<p>ABC = 001 → D<sub>A</sub>D<sub>B</sub>D<sub>C</sub> = 110</p>`],
   [`Check self-starting`, `A safe design never gets stuck among unused states.`,
    `<p><b>110 (back in the sequence)</b></p>`]
  ],
  answer: `<b>110 (back in the sequence)</b>`
 }
]);

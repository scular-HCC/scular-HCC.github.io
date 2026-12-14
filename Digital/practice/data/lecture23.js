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
  choices: [`3 states, 3 flip-flops`, `4 states, 2 flip-flops`, `3 states, 2 flip-flops`, `8 states, 3 flip-flops`],
  correct: ["C"],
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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Latch versus flip-flop`, ref: `Lecture 23 Review 1 — latch versus flip-flop (§5.3–5.4)`, slide: 5, difficulty: 2,
  question: `<p>A positive-edge-triggered D flip-flop starts with Q = 0. Give Q in each of the 16 intervals (rising edges are marked ↑).</p><div class="ckt-row">${ENES246.block({"alt": "Positive-edge D flip-flop with input D and clock clk", "w": 220, "h": 120, "boxes": [{"x": 70, "y": 15, "w": 70, "h": 80, "title": "", "L": [{"p": "D", "x": "D"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "Q"}, {"p": "Q'", "x": ""}]}]})}${ENES246.timing({"alt": "clk = 0011001100110011, D = 0011110000110110; Q of the flip-flop to find; Q starts at 0", "signals": [{"name": "clk", "v": "0011001100110011"}, {"name": "D", "v": "0011110000110110"}, {"name": "Q", "v": "????????????????"}], "unit": 22, "marks": [{"at": 2, "label": "↑"}, {"at": 6, "label": "↑"}, {"at": 10, "label": "↑"}, {"at": 14, "label": "↑"}]})}</div>`,
  input: {kind: "text", accept: ["0000001111000011"], label: "Q", placeholder: "16 bits"},
  steps: [
   [`Edge sampling`, `The flip-flop copies D only at a rising clock edge and holds Q between edges.`,
    `<p>Rising edges at intervals 3, 7, 11, 15</p>`],
   [`Sample D just before each edge`, `Changes of D between edges are ignored (a latch would follow them while clk = 1).`,
    `<p>D at the edges: 0, 1, 0, 1</p>`],
   [`Q`, ``,
    `<p><b>0000001111000011</b></p>`]
  ],
  answer: `<b>Q = 0000001111000011</b>`
 },
 {
  topic: `JK trace`, ref: `Lecture 23 Review 2 — JK trace and conversion (§5.4)`, slide: 6, difficulty: 1,
  question: `<p>The JK flip-flop starts at Q = 0. Apply the JK values on six clock edges. Give Q after each edge.</p><div class="ckt-row">${ENES246.block({"alt": "JK flip-flop", "w": 220, "h": 120, "boxes": [{"x": 70, "y": 15, "w": 70, "h": 80, "title": "", "L": [{"p": "J", "x": "J"}, {"p": "K", "x": "K"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}]})}<table><tr><th>edge</th><th>J</th><th>K</th></tr><tr><td>1</td><td>1</td><td>0</td></tr><tr><td>2</td><td>1</td><td>1</td></tr><tr><td>3</td><td>1</td><td>1</td></tr><tr><td>4</td><td>0</td><td>1</td></tr><tr><td>5</td><td>1</td><td>0</td></tr><tr><td>6</td><td>0</td><td>0</td></tr></table></div>`,
  input: {kind: "text", accept: ["101011"], label: "Q after edges 1–6", placeholder: "6 bits"},
  steps: [
   [`Rules`, `00 hold, 01 reset, 10 set, 11 toggle.`,
    ``],
   [`Trace`, ``,
    `<table><tr><th>J</th><th>K</th><th>Q</th><th>action</th></tr><tr><td>1</td><td>0</td><td>1</td><td>set</td></tr><tr><td>1</td><td>1</td><td>0</td><td>toggle</td></tr><tr><td>1</td><td>1</td><td>1</td><td>toggle</td></tr><tr><td>0</td><td>1</td><td>0</td><td>reset</td></tr><tr><td>1</td><td>0</td><td>1</td><td>set</td></tr><tr><td>0</td><td>0</td><td>1</td><td>hold</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>101011</b></p>`]
  ],
  answer: `<b>Q = 101011</b>`
 },
 {
  topic: `Setup, hold and f<sub>max</sub>`, ref: `Lecture 23 Review 3 — maximum clock frequency; timing to scale (§5.4)`, slide: 8, difficulty: 2,
  question: `<p>Flip-flops: t<sub>pd</sub> = 5 ns, t<sub>setup</sub> = 5 ns, t<sub>hold</sub> = 6 ns. Logic between them: longest 30 ns, shortest 0 ns. Is the hold time met, and what is f<sub>max</sub>?</p>${ENES246.block({"alt": "Flip-flop A drives combinational logic (shortest 0 ns, longest 30 ns) into flip-flop B; both share the clock", "w": 500, "h": 130, "boxes": [{"x": 70, "y": 20, "w": 70, "h": 80, "title": "FF A", "L": [{"p": "D"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}, {"x": 220, "y": 30, "w": 110, "h": 60, "title": "logic", "sub": "0–30 ns"}, {"x": 390, "y": 20, "w": 70, "h": 80, "title": "FF B", "L": [{"p": "D", "len": 1, "open": true}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}], "wires": [[140, 47, 220, 47], [330, 60, 360, 60, 360, 47, 390, 47]]})}`,
  choices: [`no hold violation (data changes 5 ns after the edge ≥ t<sub>hold</sub> = 6 ns); f<sub>max</sub> = 25 MHz`, `hold violation (data changes 5 ns after the edge &lt; t<sub>hold</sub> = 6 ns); f<sub>max</sub> = 28.57 MHz`, `hold violation (data changes 5 ns after the edge &lt; t<sub>hold</sub> = 6 ns); f<sub>max</sub> = 25 MHz`, `no hold violation (data changes 5 ns after the edge ≥ t<sub>hold</sub> = 6 ns); f<sub>max</sub> = 21.74 MHz`],
  correct: ["C"],
  steps: [
   [`Hold`, `After an edge, the fastest new data reaches B after t<sub>pd</sub> + t<sub>comb,min</sub>; it must not arrive before t<sub>hold</sub> has passed.`,
    `<p>5 + 0 = 5 ns vs 6 ns → violated</p>`],
   [`Setup and speed`, `T ≥ t<sub>pd</sub> + t<sub>comb,max</sub> + t<sub>setup</sub>.`,
    `<p>T = 5 + 30 + 5 = 40 ns → f<sub>max</sub> = 25 MHz</p>`]
  ],
  answer: `<b>hold violation (data changes 5 ns after the edge &lt; t<sub>hold</sub> = 6 ns); f<sub>max</sub> = 25 MHz</b>`
 },
 {
  topic: `Analyze a D flip-flop circuit`, ref: `Lecture 23 Review 4 — analyze a circuit (§5.5)`, slide: 9, difficulty: 2,
  question: `<p>The circuit is in state AB = 11 with input x = 1. Give the next state A⁺B⁺ and the present output y as three bits A⁺ B⁺ y.</p>${ENES246.block({"alt": "Two D flip-flops A and B with input x; DA = Ax + Bx, DB = A′x, output y = (A + B)x′", "w": 420, "h": 210, "boxes": [{"x": 170, "y": 10, "w": 70, "h": 80, "title": "A", "L": [{"p": "D", "x": "Ax + Bx"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "A"}, {"p": "Q'", "x": ""}]}, {"x": 170, "y": 115, "w": 70, "h": 80, "title": "B", "L": [{"p": "D", "x": "A′x"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "B"}, {"p": "Q'", "x": ""}]}], "text": [[320, 195, "y = (A + B)x′", "m"]]})}`,
  input: {kind: "text", accept: ["100"], label: "A⁺ B⁺ y", placeholder: "3 bits"},
  steps: [
   [`D flip-flops`, `The next state equals the D input: A⁺ = D<sub>A</sub>, B⁺ = D<sub>B</sub>.`,
    `<p>D<sub>A</sub> = 1·1 + 1·1 = 1; D<sub>B</sub> = 0·1 = 0</p>`],
   [`Output`, `A Mealy output depends on the present state and input.`,
    `<p>y = (1 + 1)·0 = 0</p>`],
   [`Answer`, ``,
    `<p><b>100</b></p>`]
  ],
  answer: `<b>A⁺B⁺ = 10, y = 0</b>`
 },
 {
  topic: `Design a detector: input equation`, ref: `Lecture 23 Review 6 — design a detector (§5.8)`, slide: 12, difficulty: 3,
  question: `<p>The detector is coded a = 00, b = 01, c = 10, d = 11 (AB) and uses D flip-flops. Find a minimal SOP for <b>D<sub>B</sub></b> in A, B, x.</p><div class="ckt-row">${ENES246.states({"alt": "Mealy diagram: states a, b, c, d coded AB = 00, 01, 10, 11", "w": 430, "h": 330, "states": [{"id": "a", "label": "a", "x": 85.0, "y": 165.0}, {"id": "b", "label": "b", "x": 215.0, "y": 295.0}, {"id": "c", "label": "c", "x": 345.0, "y": 165.0}, {"id": "d", "label": "d", "x": 215.0, "y": 35.0}], "edges": [{"from": "a", "to": "a", "label": "0/0", "at": 180.0}, {"from": "a", "to": "b", "label": "1/0", "bend": 18}, {"from": "b", "to": "c", "label": "0/0", "bend": 18}, {"from": "b", "to": "b", "label": "1/0", "at": 270.0}, {"from": "c", "to": "a", "label": "0/0", "bend": 18}, {"from": "c", "to": "d", "label": "1/1", "bend": 18}, {"from": "d", "to": "c", "label": "0/0", "bend": 18}, {"from": "d", "to": "b", "label": "1/0", "bend": 18}], "start": "a"})}<table><tr><th>Present</th><th>Next x=0</th><th>Next x=1</th><th>Out x=0</th><th>Out x=1</th></tr><tr><td>a</td><td>a</td><td>b</td><td>0</td><td>0</td></tr><tr><td>b</td><td>c</td><td>b</td><td>0</td><td>0</td></tr><tr><td>c</td><td>a</td><td>d</td><td>0</td><td>1</td></tr><tr><td>d</td><td>c</td><td>b</td><td>0</td><td>0</td></tr></table></div>`,
  input: {kind: "expr", vars: "ABx", m: [1, 3, 5, 7], label: "D_B =", lits: 1},
  steps: [
   [`Encoded table`, `D equals the next-state bit.`,
    `<table><tr><th>AB</th><th>x</th><th>A⁺B⁺</th></tr><tr><td>00</td><td>0</td><td>00</td></tr><tr><td>00</td><td>1</td><td>01</td></tr><tr><td>01</td><td>0</td><td>10</td></tr><tr><td>01</td><td>1</td><td>01</td></tr><tr><td>10</td><td>0</td><td>00</td></tr><tr><td>10</td><td>1</td><td>11</td></tr><tr><td>11</td><td>0</td><td>10</td></tr><tr><td>11</td><td>1</td><td>01</td></tr></table>`],
   [`Map`, ``,
    `<p>D<sub>B</sub> = Σm(1, 3, 5, 7)</p>${ENES246.kmap("ABx", [1, 3, 5, 7], [])}`],
   [`Simplify`, ``,
    `<p><b>D<sub>B</sub> = x</b></p>`]
  ],
  answer: `<b>D<sub>B</sub> = x</b>`
 },
 {
  topic: `Shift register trace`, ref: `Lecture 23 Review 7 — shift register trace (§6.2)`, slide: 13, difficulty: 1,
  question: `<p>The shift-right register holds 1100 (A3 A2 A1 A0). The serial input is 1, 0, 1, 0 on four clocks. Give the contents after each clock.</p>${ENES246.block({"alt": "4-bit shift-right register A3 A2 A1 A0 holding 1100; serial input into A3", "w": 550, "h": 150, "boxes": [{"x": 60, "y": 30, "w": 60, "h": 70, "title": "A3", "L": [{"p": "D", "len": 26, "open": false, "x": "SI"}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "1", "len": 1, "open": true}]}, {"x": 170, "y": 30, "w": 60, "h": 70, "title": "A2", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "1", "len": 1, "open": true}]}, {"x": 280, "y": 30, "w": 60, "h": 70, "title": "A1", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "0", "len": 1, "open": true}]}, {"x": 390, "y": 30, "w": 60, "h": 70, "title": "A0", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "0", "len": 1, "open": true}]}], "wires": [[120, 53, 170, 53], [48, 77, 48, 125], [48, 77, 60, 77], [230, 53, 280, 53], [158, 77, 158, 125], [158, 77, 170, 77], [340, 53, 390, 53], [268, 77, 268, 125], [268, 77, 280, 77], [378, 77, 378, 125], [378, 77, 390, 77], [450, 53, 480, 53], [30, 125, 378, 125]], "text": [[24, 125, "clk", "e"], [486, 53, "SO", "s"]]})}`,
  input: {kind: "text", accept: ["1110 0111 1011 0101", "1110011110110101"], label: "After clocks 1–4", placeholder: "xxxx xxxx xxxx xxxx"},
  steps: [
   [`Each clock`, `SI enters A3; every bit moves one place right; A0 leaves on SO.`,
    `<p>1100 → 1110 → 0111 → 1011 → 0101</p>`],
   [`Answer`, ``,
    `<p><b>1110 0111 1011 0101</b></p>`]
  ],
  answer: `<b>1110 0111 1011 0101</b>`
 },
 {
  topic: `Synchronous counter step`, ref: `Lecture 23 Review 8 — counters (§6.4–6.5)`, slide: 14, difficulty: 1,
  question: `<p>The synchronous counter holds A3A2A1A0 = 1111 with EN = 1. Give T3 T2 T1 T0 and the next state, as 8 bits (T bits first).</p>${ENES246.block({"alt": "4-bit synchronous binary counter of T flip-flops A0..A3 sharing the clock; T inputs EN, EN·A0, EN·A0A1, EN·A0A1A2; now A3A2A1A0 = 1111", "w": 660, "h": 150, "boxes": [{"x": 100, "y": 40, "w": 60, "h": 70, "title": "A0", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 240, "y": 40, "w": 60, "h": 70, "title": "A1", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 380, "y": 40, "w": 60, "h": 70, "title": "A2", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 520, "y": 40, "w": 60, "h": 70, "title": "A3", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}], "wires": [[80, 87, 100, 87], [80, 87, 80, 130], [70, 63, 100, 63], [220, 87, 240, 87], [220, 87, 220, 130], [210, 63, 240, 63], [360, 87, 380, 87], [360, 87, 360, 130], [350, 63, 380, 63], [500, 87, 520, 87], [500, 87, 500, 130], [490, 63, 520, 63], [40, 130, 500, 130]], "text": [[68, 63, "EN", "e", 11], [208, 63, "EN·A0", "e", 11], [348, 63, "EN·A0A1", "e", 11], [488, 63, "EN·A0A1A2", "e", 11], [36, 130, "clk", "e"], [20, 12, "now A3A2A1A0 = 1111, EN = 1", "s"]]})}`,
  input: {kind: "text", accept: ["1111 0000", "11110000"], label: "T3T2T1T0 then next state", placeholder: "xxxx xxxx"},
  steps: [
   [`T inputs`, `A bit toggles when all lower bits are 1 (and EN = 1).`,
    `<p>T3T2T1T0 = 1111</p>`],
   [`Next state`, `All flip-flops change together on the edge: no false counts.`,
    `<p>1111 → <b>0000</b></p>`]
  ],
  answer: `<b>T = 1111, next 0000</b>`
 }
]);

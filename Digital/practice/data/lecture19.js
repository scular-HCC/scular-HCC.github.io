/* Lecture 19 practice problems: Flip-Flops and Sequential Analysis (Mano & Ciletti §5.4–5.5). */
ENES246.addQuestions(19, [
 {
  topic: `Characteristic equations`, ref: `Lecture 19 §5.4 — JK and T flip-flops`, slide: 6, difficulty: 1,
  question: `<p>Which characteristic equation belongs to the <b>JK</b> flip-flop?</p>`,
  choices: [`Q(t+1) = J ⊕ Q`, `Q(t+1) = JQ′ + K′Q`, `Q(t+1) = J + K′Q`, `Q(t+1) = JK + Q′`],
  correct: ["B"],
  steps: [
   [`JK behaviour`, `00 hold, 01 reset, 10 set, 11 toggle.`, `<p>Build a map of Q(t+1) over J, K, Q.</p>`],
   [`Group`, `Q = 0: next is J. Q = 1: next is K′.`, `<p>Q(t+1) = JQ′ + K′Q</p>`],
   [`Others`, `D: Q(t+1) = D. T: Q(t+1) = T ⊕ Q.`, `<p>Choice A is the T form with J in place of T.</p>`]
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
  choices: [`Never — they are the same device`, `Only when D changes while CLK is low`, `When D changes while CLK is high`, `Only at the falling edge`],
  correct: ["C"],
  steps: [
   [`Latch`, `Transparent for the whole high phase.`, `<p>Q follows every change of D while CLK = 1.</p>`],
   [`Flip-flop`, `Samples D only at the rising edge.`, `<p>Changes during the high phase are ignored until the next edge.</p>`],
   [`Difference`, ``, `<p>They differ when D changes while CLK = 1.</p>`]
  ],
  answer: `<b>C</b>`
 },
 {
  topic: `Analysis with D flip-flops`, ref: `Lecture 19 §5.5 — Example 4, analysis with D flip-flops`, slide: 12, difficulty: 3,
  question: `<p>A circuit has D<sub>A</sub> = Ax + Bx, D<sub>B</sub> = A′x and output y = (A + B)x′. In state AB = 01, what are the next state and output for x = 1? For x = 0?</p>`,
  choices: [`x = 1: next 11, y = 1;  x = 0: next 00, y = 1`, `x = 1: next 10, y = 1;  x = 0: next 00, y = 0`, `x = 1: next 01, y = 0;  x = 0: next 01, y = 1`, `x = 1: next 11, y = 0;  x = 0: next 00, y = 1`],
  correct: ["D"],
  steps: [
   [`x = 1`, `A = 0, B = 1.`, `<p>D<sub>A</sub> = 0·1 + 1·1 = 1; D<sub>B</sub> = 1·1 = 1 → next 11. y = (0+1)·0 = 0</p>`],
   [`x = 0`, ``, `<p>D<sub>A</sub> = 0, D<sub>B</sub> = 0 → next 00. y = (0+1)·1 = 1</p>`],
   [`Mealy output`, `y depends on x as well as the state.`, `<p>This is a Mealy machine.</p>`]
  ],
  answer: `<b>D</b>`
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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `D flip-flop versus D latch`, ref: `Lecture 19 §5.4 — Example 1, latch versus flip-flop`, slide: 5, difficulty: 2,
  question: `<p>A positive-edge-triggered D flip-flop starts with Q = 0. Give Q in each of the 16 intervals (rising edges are marked ↑).</p><div class="ckt-row">${ENES246.block({"alt": "Positive-edge D flip-flop with input D and clock clk", "w": 220, "h": 120, "boxes": [{"x": 70, "y": 15, "w": 70, "h": 80, "title": "", "L": [{"p": "D", "x": "D"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "Q"}, {"p": "Q'", "x": ""}]}]})}${ENES246.timing({"alt": "clk = 0011001100110011, D = 0110000111111000; Q of the flip-flop to find; Q starts at 0", "signals": [{"name": "clk", "v": "0011001100110011"}, {"name": "D", "v": "0110000111111000"}, {"name": "Q", "v": "????????????????"}], "unit": 22, "marks": [{"at": 2, "label": "↑"}, {"at": 6, "label": "↑"}, {"at": 10, "label": "↑"}, {"at": 14, "label": "↑"}]})}</div>`,
  input: {kind: "text", accept: ["0011110000111100"], label: "Q", placeholder: "16 bits"},
  steps: [
   [`Edge sampling`, `The flip-flop copies D only at a rising clock edge and holds Q between edges.`,
    `<p>Rising edges at intervals 3, 7, 11, 15</p>`],
   [`Sample D just before each edge`, `Changes of D between edges are ignored (a latch would follow them while clk = 1).`,
    `<p>D at the edges: 1, 0, 1, 0</p>`],
   [`Q`, ``,
    `<p><b>0011110000111100</b></p>`]
  ],
  answer: `<b>Q = 0011110000111100</b>`
 },
 {
  topic: `Trace a JK flip-flop`, ref: `Lecture 19 §5.4 — Example 2, trace a JK flip-flop`, slide: 7, difficulty: 1,
  question: `<p>The JK flip-flop starts at Q = 1. Apply the JK values on six clock edges. Give Q after each edge.</p><div class="ckt-row">${ENES246.block({"alt": "JK flip-flop", "w": 220, "h": 120, "boxes": [{"x": 70, "y": 15, "w": 70, "h": 80, "title": "", "L": [{"p": "J", "x": "J"}, {"p": "K", "x": "K"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}]})}<table><tr><th>edge</th><th>J</th><th>K</th></tr><tr><td>1</td><td>1</td><td>1</td></tr><tr><td>2</td><td>1</td><td>0</td></tr><tr><td>3</td><td>1</td><td>1</td></tr><tr><td>4</td><td>0</td><td>0</td></tr><tr><td>5</td><td>0</td><td>1</td></tr><tr><td>6</td><td>1</td><td>1</td></tr></table></div>`,
  input: {kind: "text", accept: ["010001"], label: "Q after edges 1–6", placeholder: "6 bits"},
  steps: [
   [`Rules`, `00 hold, 01 reset, 10 set, 11 toggle.`,
    ``],
   [`Trace`, ``,
    `<table><tr><th>J</th><th>K</th><th>Q</th><th>action</th></tr><tr><td>1</td><td>1</td><td>0</td><td>toggle</td></tr><tr><td>1</td><td>0</td><td>1</td><td>set</td></tr><tr><td>1</td><td>1</td><td>0</td><td>toggle</td></tr><tr><td>0</td><td>0</td><td>0</td><td>hold</td></tr><tr><td>0</td><td>1</td><td>0</td><td>reset</td></tr><tr><td>1</td><td>1</td><td>1</td><td>toggle</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>010001</b></p>`]
  ],
  answer: `<b>Q = 010001</b>`
 },
 {
  topic: `Hold-time check`, ref: `Lecture 19 §5.4 — Example 3, setup, hold and speed`, slide: 10, difficulty: 2,
  question: `<p>Flip-flops: t<sub>pd</sub> = 3 ns, t<sub>setup</sub> = 4 ns, t<sub>hold</sub> = 5 ns. Logic between them: longest 18 ns, shortest 1 ns. Is the hold time met, and what is f<sub>max</sub>?</p>${ENES246.block({"alt": "Flip-flop A drives combinational logic (shortest 1 ns, longest 18 ns) into flip-flop B; both share the clock", "w": 500, "h": 130, "boxes": [{"x": 70, "y": 20, "w": 70, "h": 80, "title": "FF A", "L": [{"p": "D"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}, {"x": 220, "y": 30, "w": 110, "h": 60, "title": "logic", "sub": "1–18 ns"}, {"x": 390, "y": 20, "w": 70, "h": 80, "title": "FF B", "L": [{"p": "D", "len": 1, "open": true}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}], "wires": [[140, 47, 220, 47], [330, 60, 360, 60, 360, 47, 390, 47]]})}`,
  choices: [`hold violation (data changes 4 ns after the edge &lt; t<sub>hold</sub> = 5 ns); f<sub>max</sub> = 40 MHz`, `no hold violation (data changes 4 ns after the edge ≥ t<sub>hold</sub> = 5 ns); f<sub>max</sub> = 40 MHz`, `hold violation (data changes 4 ns after the edge &lt; t<sub>hold</sub> = 5 ns); f<sub>max</sub> = 47.62 MHz`, `hold violation (data changes 4 ns after the edge &lt; t<sub>hold</sub> = 5 ns); f<sub>max</sub> = 45.45 MHz`],
  correct: ["A"],
  steps: [
   [`Hold`, `After an edge, the fastest new data reaches B after t<sub>pd</sub> + t<sub>comb,min</sub>; it must not arrive before t<sub>hold</sub> has passed.`,
    `<p>3 + 1 = 4 ns vs 5 ns → violated</p>`],
   [`Setup and speed`, `T ≥ t<sub>pd</sub> + t<sub>comb,max</sub> + t<sub>setup</sub>.`,
    `<p>T = 3 + 18 + 4 = 25 ns → f<sub>max</sub> = 40 MHz</p>`]
  ],
  answer: `<b>hold violation (data changes 4 ns after the edge &lt; t<sub>hold</sub> = 5 ns); f<sub>max</sub> = 40 MHz</b>`
 },
 {
  topic: `Next state with D flip-flops`, ref: `Lecture 19 §5.5 — Example 4, analysis with D flip-flops`, slide: 12, difficulty: 2,
  question: `<p>The circuit is in state AB = 01 with input x = 1. Give the next state A⁺B⁺ and the present output y as three bits A⁺ B⁺ y.</p>${ENES246.block({"alt": "Two D flip-flops A and B with input x; DA = Ax + Bx, DB = A′x, output y = (A + B)x′", "w": 420, "h": 210, "boxes": [{"x": 170, "y": 10, "w": 70, "h": 80, "title": "A", "L": [{"p": "D", "x": "Ax + Bx"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "A"}, {"p": "Q'", "x": ""}]}, {"x": 170, "y": 115, "w": 70, "h": 80, "title": "B", "L": [{"p": "D", "x": "A′x"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "B"}, {"p": "Q'", "x": ""}]}], "text": [[320, 195, "y = (A + B)x′", "m"]]})}`,
  input: {kind: "text", accept: ["110"], label: "A⁺ B⁺ y", placeholder: "3 bits"},
  steps: [
   [`D flip-flops`, `The next state equals the D input: A⁺ = D<sub>A</sub>, B⁺ = D<sub>B</sub>.`,
    `<p>D<sub>A</sub> = 0·1 + 1·1 = 1; D<sub>B</sub> = 1·1 = 1</p>`],
   [`Output`, `A Mealy output depends on the present state and input.`,
    `<p>y = (0 + 1)·0 = 0</p>`],
   [`Answer`, ``,
    `<p><b>110</b></p>`]
  ],
  answer: `<b>A⁺B⁺ = 11, y = 0</b>`
 },
 {
  topic: `Next state with JK flip-flops`, ref: `Lecture 19 §5.5 — Example 5, JK flip-flop analysis`, slide: 13, difficulty: 2,
  question: `<p>From state AB = 11 with x = 0, what is the next state A⁺B⁺?</p>${ENES246.block({"alt": "JK flip-flops A and B: JA = B, KA = Bx′, JB = x′, KB = A ⊕ x", "w": 420, "h": 210, "boxes": [{"x": 170, "y": 10, "w": 70, "h": 80, "title": "A", "L": [{"p": "J", "x": "B"}, {"p": "K", "x": "Bx′"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "A"}, {"p": "Q'", "x": ""}]}, {"x": 170, "y": 115, "w": 70, "h": 80, "title": "B", "L": [{"p": "J", "x": "x′"}, {"p": "K", "x": "A ⊕ x"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "B"}, {"p": "Q'", "x": ""}]}]})}`,
  input: {kind: "text", accept: ["00"], label: "A⁺B⁺", placeholder: "2 bits"},
  steps: [
   [`Evaluate J and K`, ``,
    `<p>J<sub>A</sub> = 1, K<sub>A</sub> = 1; J<sub>B</sub> = 1, K<sub>B</sub> = 1</p>`],
   [`Apply the JK rule`, `00 hold, 01 reset, 10 set, 11 toggle (or Q⁺ = JQ′ + K′Q).`,
    `<p>A: 1 → 0; B: 1 → 0</p>`],
   [`Answer`, ``,
    `<p><b>A⁺B⁺ = 00</b></p>`]
  ],
  answer: `<b>A⁺B⁺ = 00</b>`
 },
 {
  topic: `A T flip-flop circuit over several clocks`, ref: `Lecture 19 §5.5 — Your turn, T flip-flop circuit`, slide: 14, difficulty: 2,
  question: `<p>Starting in AB = 00, the input x = 1, 1, 1, 1 is applied on four clock edges. Give the state after each edge.</p>${ENES246.block({"alt": "T flip-flops A and B: TA = Bx, TB = x, output y = AB", "w": 360, "h": 210, "boxes": [{"x": 150, "y": 10, "w": 70, "h": 80, "title": "A", "L": [{"p": "T", "x": "Bx"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "A"}, {"p": "Q'", "x": ""}]}, {"x": 150, "y": 115, "w": 70, "h": 80, "title": "B", "L": [{"p": "T", "x": "x"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "B"}, {"p": "Q'", "x": ""}]}], "text": [[300, 195, "y = AB", "m"]]})}`,
  input: {kind: "text", accept: ["01 10 11 00", "01101100"], label: "States after edges 1–4", placeholder: "AB AB AB AB"},
  steps: [
   [`State equations`, `Q⁺ = T ⊕ Q.`,
    `<p>A⁺ = A ⊕ Bx; B⁺ = B ⊕ x</p>`],
   [`Trace`, ``,
    `<p>00 → 01 → 10 → 11 → 00</p>`],
   [`What it does`, `With x = 1 it counts 00, 01, 10, 11; x = 0 holds.`,
    `<p><b>01 10 11 00</b></p>`]
  ],
  answer: `<b>01 10 11 00</b>`
 },
 {
  topic: `Asynchronous clear`, ref: `Lecture 19 §5.4 — conversions and asynchronous inputs`, slide: 16, difficulty: 2,
  question: `<p>A positive-edge D flip-flop with active-low asynchronous clear starts at Q = 0. Give Q in each interval.</p><div class="ckt-row">${ENES246.block({"alt": "D flip-flop with active-low asynchronous clear CLR′", "w": 220, "h": 140, "boxes": [{"x": 70, "y": 15, "w": 70, "h": 80, "title": "", "L": [{"p": "D", "x": "D"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}], "B": [{"p": "CLR", "bub": true, "x": "CLR′"}]}]})}${ENES246.timing({"alt": "clk = 0011001100110011, D = 1111111100000000, CLR′ = 1111100111111111; Q to find", "signals": [{"name": "clk", "v": "0011001100110011"}, {"name": "D", "v": "1111111100000000"}, {"name": "CLR′", "v": "1111100111111111"}, {"name": "Q", "v": "????????????????"}], "unit": 22})}</div>`,
  input: {kind: "text", accept: ["0011100000000000"], label: "Q", placeholder: "16 bits"},
  steps: [
   [`Clear wins at once`, `CLR′ = 0 forces Q = 0 immediately, without the clock, and holds it there.`,
    ``],
   [`Otherwise sample at rising edges`, ``,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th><th>16</th></tr><tr><td>clk</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>D</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>CLR′</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>Q</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>0011100000000000</b></p>`]
  ],
  answer: `<b>Q = 0011100000000000</b>`
 }
]);

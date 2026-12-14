/* Lecture 18 practice problems: Sequential Circuits and Latches (Mano & Ciletti §5.1–5.3). */
ENES246.addQuestions(18, [
 {
  topic: `Synchronous or asynchronous`, ref: `Lecture 18 §5.1–5.2 — sequential circuits`, slide: 4, difficulty: 1,
  question: `<p>What distinguishes a <b>synchronous</b> sequential circuit from an asynchronous one?</p>`,
  choices: [`Its outputs depend only on present inputs`, `It has no memory elements`, `Its state changes only at discrete instants set by a clock`, `It uses latches instead of flip-flops`],
  correct: ["C"],
  steps: [
   [`Sequential`, `Outputs depend on inputs AND stored state.`, `<p>Both kinds store state.</p>`],
   [`Synchronous`, `When can the state change?`, `<p>Only at clock edges/pulses.</p>`],
   [`Asynchronous`, ``, `<p>State can change whenever an input changes, after gate delays.</p>`]
  ],
  answer: `<b>C</b>`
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
  choices: [`Q holds its value`, `Q = Q′ = 1; the latch toggles`, `Q = 1, Q′ = 0; it simply sets`, `Q = Q′ = 0; if S and R return to 0 together the next state is unpredictable`],
  correct: ["D"],
  steps: [
   [`NOR outputs`, `A NOR with any input 1 outputs 0.`, `<p>Both gates have a 1 input → Q = 0 and Q′ = 0.</p>`],
   [`Not complementary`, `Q and Q′ should be opposite.`, `<p>The outputs are no longer complements.</p>`],
   [`Race`, `What if S, R → 00 at the same instant?`, `<p>Both gates race to 1; the result depends on delays: undefined state.</p>`]
  ],
  answer: `<b>D</b>`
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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Trace a NOR SR latch`, ref: `Lecture 18 §5.3 — Example 1, trace an SR latch`, slide: 6, difficulty: 1,
  question: `<p>The NOR latch starts with Q = 1. Apply the SR inputs in the table one step at a time. Give Q after each step as a 5-bit string.</p><div class="ckt-row">${ENES246.block({"alt": "NOR SR latch: R into the upper NOR (output Q), S into the lower NOR (output Q′), outputs cross-coupled", "w": 340, "h": 200, "boxes": [], "wires": [[224, 50, 300, 50], [224, 150, 300, 150], [236, 50, 236, 85, 140, 85, 140, 143.3, 172, 143.3], [236, 150, 236, 115, 130, 115, 130, 56.7, 172, 56.7], [60, 43.3, 172, 43.3], [60, 156.7, 172, 156.7]], "gates": [{"id": "g1", "t": "NOR", "in": ["", ""], "x": 170, "y": 50}, {"id": "g2", "t": "NOR", "in": ["", ""], "x": 170, "y": 150}], "text": [[306, 50, "Q", "s"], [306, 150, "Q'", "s"], [54, 43.3, "R", "e"], [54, 156.7, "S", "e"]], "dots": [[236, 50], [236, 150]]})}<table><tr><th>step</th><th>S</th><th>R</th></tr><tr><td>1</td><td>0</td><td>1</td></tr><tr><td>2</td><td>0</td><td>0</td></tr><tr><td>3</td><td>1</td><td>0</td></tr><tr><td>4</td><td>0</td><td>0</td></tr><tr><td>5</td><td>0</td><td>1</td></tr></table></div>`,
  input: {kind: "text", accept: ["00110"], label: "Q after steps 1–5", placeholder: "5 bits"},
  steps: [
   [`Rules`, `S = 1 sets, R = 1 resets, 00 holds (active high).`,
    `<p>11 is forbidden.</p>`],
   [`Trace`, ``,
    `<table><tr><th>S</th><th>R</th><th>Q</th><th>Q′</th><th>action</th></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>reset</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td><td>hold</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>set</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td><td>hold</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>reset</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>00110</b></p>`]
  ],
  answer: `<b>Q = 00110</b>`
 },
 {
  topic: `Trace a NAND S′R′ latch`, ref: `Lecture 18 §5.3 — Your turn 1, trace a NAND latch`, slide: 8, difficulty: 1,
  question: `<p>The NAND latch starts with Q = 1. Apply S′R′ as listed. Give Q after each step as a 5-bit string.</p><div class="ckt-row">${ENES246.block({"alt": "NAND latch: S′ into the upper NAND (output Q), R′ into the lower NAND (output Q′), outputs cross-coupled", "w": 340, "h": 200, "boxes": [], "wires": [[224, 50, 300, 50], [224, 150, 300, 150], [236, 50, 236, 85, 140, 85, 140, 143.3, 172, 143.3], [236, 150, 236, 115, 130, 115, 130, 56.7, 172, 56.7], [60, 43.3, 172, 43.3], [60, 156.7, 172, 156.7]], "gates": [{"id": "g1", "t": "NAND", "in": ["", ""], "x": 170, "y": 50}, {"id": "g2", "t": "NAND", "in": ["", ""], "x": 170, "y": 150}], "text": [[306, 50, "Q", "s"], [306, 150, "Q'", "s"], [54, 43.3, "S'", "e"], [54, 156.7, "R'", "e"]], "dots": [[236, 50], [236, 150]]})}<table><tr><th>step</th><th>S′</th><th>R′</th></tr><tr><td>1</td><td>1</td><td>0</td></tr><tr><td>2</td><td>1</td><td>1</td></tr><tr><td>3</td><td>0</td><td>1</td></tr><tr><td>4</td><td>1</td><td>1</td></tr><tr><td>5</td><td>1</td><td>0</td></tr></table></div>`,
  input: {kind: "text", accept: ["00110"], label: "Q after steps 1–5", placeholder: "5 bits"},
  steps: [
   [`Rules`, `Inputs are active low: S′ = 0 sets, R′ = 0 resets, 11 holds.`,
    `<p>00 is forbidden.</p>`],
   [`Trace`, ``,
    `<table><tr><th>S′</th><th>R′</th><th>Q</th><th>Q′</th><th>action</th></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>reset</td></tr><tr><td>1</td><td>1</td><td>0</td><td>1</td><td>hold</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td><td>set</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>hold</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>reset</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>00110</b></p>`]
  ],
  answer: `<b>Q = 00110</b>`
 },
 {
  topic: `The forbidden input`, ref: `Lecture 18 §5.3 — Your turn 1(b), which step is not allowed`, slide: 9, difficulty: 2,
  question: `<p>For this NAND latch, which input is forbidden, and what happens?</p>${ENES246.block({"alt": "Cross-coupled NAND latch", "w": 340, "h": 200, "boxes": [], "wires": [[224, 50, 300, 50], [224, 150, 300, 150], [236, 50, 236, 85, 140, 85, 140, 143.3, 172, 143.3], [236, 150, 236, 115, 130, 115, 130, 56.7, 172, 56.7], [60, 43.3, 172, 43.3], [60, 156.7, 172, 156.7]], "gates": [{"id": "g1", "t": "NAND", "in": ["", ""], "x": 170, "y": 50}, {"id": "g2", "t": "NAND", "in": ["", ""], "x": 170, "y": 150}], "text": [[306, 50, "Q", "s"], [306, 150, "Q'", "s"], [54, 43.3, "S'", "e"], [54, 156.7, "R'", "e"]], "dots": [[236, 50], [236, 150]]})}`,
  choices: [`S′R′ = 11: Q = Q′ = 0, and the latch resets`, `S′R′ = 00: Q = Q′ = 1, and the next state is unpredictable when both return to 1`, `S′R′ = 00: Q = Q′ = 0, and the latch holds`, `S′R′ = 11: the latch toggles`],
  correct: ["B"],
  steps: [
   [`Drive both inputs active`, `Both gates are forced: a NAND with an input at 0 outputs 1.`,
    `<p>Q = Q′ = 1: the outputs are no longer complements.</p>`],
   [`Release`, `When both inputs go inactive together, the gates race.`,
    `<p><b>S′R′ = 00: Q = Q′ = 1, and the next state is unpredictable when both return to 1</b></p>`]
  ],
  answer: `<b>S′R′ = 00: Q = Q′ = 1, and the next state is unpredictable when both return to 1</b>`
 },
 {
  topic: `D latch: draw Q`, ref: `Lecture 18 §5.3 — Your turn 2, draw Q`, slide: 14, difficulty: 2,
  question: `<p>A D latch starts with Q = 0. Give Q in each of the 16 intervals as a bit string.</p>${ENES246.timing({"alt": "En = 0011110000111100, D = 0110011001100001; Q to find; Q starts at 0", "signals": [{"name": "En", "v": "0011110000111100"}, {"name": "D", "v": "0110011001100001"}, {"name": "Q", "v": "????????????????"}], "unit": 24})}`,
  input: {kind: "text", accept: ["0010011111100000"], label: "Q", placeholder: "16 bits"},
  steps: [
   [`Rule`, `En = 1: Q follows D (transparent). En = 0: Q holds.`,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th><th>16</th></tr><tr><td>En</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>D</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr></table>`],
   [`Trace`, `While En = 0, changes of D are ignored.`,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th><th>16</th></tr><tr><td>Q</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>0010011111100000</b></p>`]
  ],
  answer: `<b>Q = 0010011111100000</b>`
 },
 {
  topic: `Gated SR latch timing`, ref: `Lecture 18 §5.3 — SR latch with a control input`, slide: 11, difficulty: 2,
  question: `<p>The SR latch with control input starts with Q = 0 (S = R = 1 never occurs while En = 1). Give Q in each interval.</p><div class="ckt-row">${ENES246.block({"alt": "SR latch with control input: S and R pass NAND gates enabled by En into a NAND latch", "w": 340, "h": 200, "boxes": [], "wires": [[224, 50, 300, 50], [224, 150, 300, 150], [236, 50, 236, 85, 140, 85, 140, 143.3, 172, 143.3], [236, 150, 236, 115, 130, 115, 130, 56.7, 172, 56.7], [124, 43.3, 172, 43.3], [124, 156.7, 172, 156.7], [30, 30, 72, 30], [30, 170, 72, 170], [34, 100, 50, 100, 50, 56.7, 72, 56.7], [50, 100, 50, 143.3, 72, 143.3]], "gates": [{"id": "g1", "t": "NAND", "in": ["", ""], "x": 170, "y": 50}, {"id": "g2", "t": "NAND", "in": ["", ""], "x": 170, "y": 150}, {"id": "a1", "t": "NAND", "in": ["", ""], "x": 70, "y": 43.3}, {"id": "a2", "t": "NAND", "in": ["", ""], "x": 70, "y": 156.7}], "text": [[306, 50, "Q", "s"], [306, 150, "Q'", "s"], [24, 30, "S", "e"], [24, 170, "R", "e"], [30, 100, "En", "e"]], "dots": [[236, 50], [236, 150], [50, 100]]})}${ENES246.timing({"alt": "En = 011100111000, S = 011000000110, R = 000011010000; Q to find; Q starts at 0", "signals": [{"name": "En", "v": "011100111000"}, {"name": "S", "v": "011000000110"}, {"name": "R", "v": "000011010000"}, {"name": "Q", "v": "????????????"}], "unit": 22})}</div>`,
  input: {kind: "text", accept: ["011111100000"], label: "Q", placeholder: "12 bits"},
  steps: [
   [`Rule`, `En = 0: hold. En = 1: S sets, R resets, SR = 00 holds.`,
    ``],
   [`Trace`, ``,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr><tr><td>En</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>S</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>R</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>Q</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>011111100000</b></p>`]
  ],
  answer: `<b>Q = 011111100000</b>`
 },
 {
  topic: `Latch symbols`, ref: `Lecture 18 §5.3 — latch symbols`, slide: 16, difficulty: 1,
  question: `<p>What does this graphic symbol represent?</p>${ENES246.block({"alt": "Latch symbol: a rectangle with inputs on the left and Q, Q′ on the right", "w": 300, "h": 140, "boxes": [{"x": 110, "y": 20, "w": 80, "h": 100, "L": [{"p": "S", "bub": true, "x": "S′"}, {"p": "R", "bub": true, "x": "R′"}], "R": [{"p": "Q", "x": "Q"}, {"p": "Q'", "x": "Q′"}]}]})}`,
  choices: [`SR latch: set and reset are active high; 00 holds`, `D latch: Q follows the input while enabled`, `S′R′ latch: active low; 00 holds`, `S′R′ latch: set and reset are active low; 11 holds`],
  correct: ["D"],
  steps: [
   [`Read the inputs`, `A bubble marks an active-low input; no clock triangle means a latch, not a flip-flop.`,
    ``],
   [`Answer`, ``,
    `<p><b>S′R′ latch: set and reset are active low; 11 holds</b></p>`]
  ],
  answer: `<b>S′R′ latch: set and reset are active low; 11 holds</b>`
 },
 {
  topic: `Memory in a latch`, ref: `Lecture 18 §5.1–5.3 — concept check: what makes a circuit sequential`, slide: 17, difficulty: 1,
  question: `<p>With the NOR latch below at SR = 00, Q may be 0 or 1. What determines which?</p>${ENES246.block({"alt": "Cross-coupled NOR latch", "w": 340, "h": 200, "boxes": [], "wires": [[224, 50, 300, 50], [224, 150, 300, 150], [236, 50, 236, 85, 140, 85, 140, 143.3, 172, 143.3], [236, 150, 236, 115, 130, 115, 130, 56.7, 172, 56.7], [60, 43.3, 172, 43.3], [60, 156.7, 172, 156.7]], "gates": [{"id": "g1", "t": "NOR", "in": ["", ""], "x": 170, "y": 50}, {"id": "g2", "t": "NOR", "in": ["", ""], "x": 170, "y": 150}], "text": [[306, 50, "Q", "s"], [306, 150, "Q'", "s"], [54, 43.3, "R", "e"], [54, 156.7, "S", "e"]], "dots": [[236, 50], [236, 150]]})}`,
  choices: [`nothing: the output is 0 whenever the inputs are inactive`, `the gate delays: the faster gate wins`, `the last input that set or reset it: the feedback stores the state`, `the power-up value only; later inputs cannot change it`],
  correct: ["C"],
  steps: [
   [`Feedback`, `Each output feeds the other gate's input.`,
    `<p>At SR = 00 both states Q = 0 and Q = 1 are stable.</p>`],
   [`Sequential`, `The output depends on past inputs as well as present ones.`,
    `<p><b>the last input that set or reset it: the feedback stores the state</b></p>`]
  ],
  answer: `<b>the last input that set or reset it: the feedback stores the state</b>`
 }
]);

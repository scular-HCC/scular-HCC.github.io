/* Lecture 22 practice problems: Synchronous Counters (Mano & Ciletti §6.4–6.5). */
ENES246.addQuestions(22, [
 {
  topic: `Synchronous binary counter`, ref: `Lecture 22 §6.4 — Example 1, a synchronous counter`, slide: 4, difficulty: 1,
  question: `<p>In a 4-bit synchronous binary counter made of JK flip-flops with J = K, what drives J<sub>3</sub> = K<sub>3</sub> (the MSB)?</p>`,
  choices: [`1`, `A<sub>2</sub>`, `A<sub>2</sub>A<sub>1</sub>A<sub>0</sub>`, `A<sub>3</sub>A<sub>2</sub>A<sub>1</sub>A<sub>0</sub>`],
  correct: ["C"],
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
  choices: [`000; never`, `001; A<sub>1</sub>A<sub>0</sub>`, `111; A<sub>1</sub>A<sub>0</sub>`, `111; A<sub>1</sub>′A<sub>0</sub>′`],
  correct: ["D"],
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
  choices: [`4 and 16`, `4 and 8`, `16 and 8`, `8 and 4`],
  correct: ["B"],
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
  choices: [`Q<sub>2</sub>`, `Q<sub>4</sub>`, `Q<sub>8</sub>`, `Q<sub>1</sub>`],
  correct: ["C", "D"],
  steps: [
   [`Next state`, `After 9 comes 0.`, `<p>1001 → 0000</p>`],
   [`Compare bits`, `T = 1 where the bit changes.`, `<p>Q<sub>8</sub>: 1→0 ✔; Q<sub>4</sub>: 0→0; Q<sub>2</sub>: 0→0; Q<sub>1</sub>: 1→0 ✔</p>`],
   [`Equation check`, `T<sub>Q8</sub> = Q<sub>8</sub>Q<sub>1</sub> + Q<sub>4</sub>Q<sub>2</sub>Q<sub>1</sub>, T<sub>Q2</sub> = Q<sub>8</sub>′Q<sub>1</sub>.`, `<p>At 1001: T<sub>Q8</sub> = 1, T<sub>Q2</sub> = 0, T<sub>Q1</sub> = 1 ✔</p>`]
  ],
  answer: `<b>Q<sub>8</sub> and Q<sub>1</sub></b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Synchronous counter: which bits toggle?`, ref: `Lecture 22 §6.4 — Example 1, a synchronous counter`, slide: 4, difficulty: 1,
  question: `<p>The synchronous counter holds A3A2A1A0 = 1011 with EN = 1. Give T3 T2 T1 T0 and the next state, as 8 bits (T bits first).</p>${ENES246.block({"alt": "4-bit synchronous binary counter of T flip-flops A0..A3 sharing the clock; T inputs EN, EN·A0, EN·A0A1, EN·A0A1A2; now A3A2A1A0 = 1011", "w": 660, "h": 150, "boxes": [{"x": 100, "y": 40, "w": 60, "h": 70, "title": "A0", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 240, "y": 40, "w": 60, "h": 70, "title": "A1", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 380, "y": 40, "w": 60, "h": 70, "title": "A2", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 520, "y": 40, "w": 60, "h": 70, "title": "A3", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}], "wires": [[80, 87, 100, 87], [80, 87, 80, 130], [70, 63, 100, 63], [220, 87, 240, 87], [220, 87, 220, 130], [210, 63, 240, 63], [360, 87, 380, 87], [360, 87, 360, 130], [350, 63, 380, 63], [500, 87, 520, 87], [500, 87, 500, 130], [490, 63, 520, 63], [40, 130, 500, 130]], "text": [[68, 63, "EN", "e", 11], [208, 63, "EN·A0", "e", 11], [348, 63, "EN·A0A1", "e", 11], [488, 63, "EN·A0A1A2", "e", 11], [36, 130, "clk", "e"], [20, 12, "now A3A2A1A0 = 1011, EN = 1", "s"]]})}`,
  input: {kind: "text", accept: ["0111 1100", "01111100"], label: "T3T2T1T0 then next state", placeholder: "xxxx xxxx"},
  steps: [
   [`T inputs`, `A bit toggles when all lower bits are 1 (and EN = 1).`,
    `<p>T3T2T1T0 = 0111</p>`],
   [`Next state`, `All flip-flops change together on the edge: no false counts.`,
    `<p>1011 → <b>1100</b></p>`]
  ],
  answer: `<b>T = 0111, next 1100</b>`
 },
 {
  topic: `Up-down counter`, ref: `Lecture 22 §6.4 — Example 2, an up-down counter`, slide: 5, difficulty: 2,
  question: `<p>The counter is at A2A1A0 = 100 with Up = 0, Down = 1 (Up wins if both are 1). What is the next state?</p>${ENES246.block({"alt": "3-bit up-down counter with inputs Up and Down (Up wins); T flip-flops A2 A1 A0", "w": 360, "h": 130, "boxes": [{"x": 110, "y": 25, "w": 170, "h": 80, "title": "up-down", "sub": "now 100", "L": [{"p": "Up", "x": "0"}, {"p": "Down", "x": "1"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "A2"}, {"p": "A1"}, {"p": "A0"}]}]})}`,
  input: {kind: "text", accept: ["011"], label: "Next A2A1A0", placeholder: "3 bits"},
  steps: [
   [`Mode`, `U = Up; Dn = Up′·Down.`,
    `<p>U = 0, Dn = 1: count down</p>`],
   [`T inputs`, `Down: a bit toggles when all lower bits are 0 (a borrow).`,
    `<p>T2T1T0 = 111</p>`],
   [`Next`, ``,
    `<p><b>011</b></p>`]
  ],
  answer: `<b>011</b>`
 },
 {
  topic: `Mod-N counter with load`, ref: `Lecture 22 §6.4 — counters with parallel load: build any modulus`, slide: 7, difficulty: 2,
  question: `<p>The counter counts up; when it reaches 1011 the AND gate makes Load = 1, so the next clock loads 0000. How many distinct states does it cycle through (its modulus)?</p>${ENES246.block({"alt": "4-bit counter with parallel load; an AND gate of A0, A1, A3 detects 1011 and drives Load; inputs I = 0000", "w": 420, "h": 215, "boxes": [{"x": 110, "y": 55, "w": 150, "h": 90, "title": "counter", "sub": "load wins over count", "L": [{"p": "Load", "len": 1, "open": true}, {"p": "Count", "x": "1"}, {"p": "", "clk": true, "x": "clk"}], "T": [{"p": "I", "x": "I3..I0 = 0000"}], "R": [{"p": "A3..A0", "len": 30}]}], "gates": [{"id": "g", "t": "AND", "in": ["", "", ""], "x": 310, "y": 165}], "wires": [[290, 100, 290, 165, 310, 165], [356, 165, 380, 165, 380, 205, 70, 205, 70, 77.5, 110, 77.5]], "text": [[333, 132, "A0·A1·A3", "m", 12]]})}`,
  input: {kind: "num", accept: [12], label: "Modulus"},
  steps: [
   [`Sequence`, `Load is synchronous: the detected state lasts one full clock period, then the load value appears.`,
    `<p>0000 → … → 1011 → 0000</p>`],
   [`Count`, ``,
    `<p>11 − 0 + 1 = <b>12</b></p>`]
  ],
  answer: `<b>Mod 12</b>`
 },
 {
  topic: `Unused states of an arbitrary sequence`, ref: `Lecture 22 §6.5 — Example 4, an arbitrary sequence`, slide: 13, difficulty: 2,
  question: `<p>The counter repeating 0, 1, 2, 4, 5, 6 was designed with J<sub>A</sub> = K<sub>A</sub> = B, J<sub>B</sub> = C, K<sub>B</sub> = 1, J<sub>C</sub> = B′, K<sub>C</sub> = 1. If it starts in the unused state 011, what is the next state?</p>${ENES246.states({"alt": "Count sequence 000 → 001 → 010 → 100 → 101 → 110 and back", "w": 320, "h": 240, "states": [{"id": "000", "label": "000", "x": 70.0, "y": 120.0}, {"id": "001", "label": "001", "x": 115.0, "y": 197.9}, {"id": "010", "label": "010", "x": 205.0, "y": 197.9}, {"id": "100", "label": "100", "x": 250.0, "y": 120.0}, {"id": "101", "label": "101", "x": 205.0, "y": 42.1}, {"id": "110", "label": "110", "x": 115.0, "y": 42.1}], "edges": [{"from": "000", "to": "001"}, {"from": "001", "to": "010"}, {"from": "010", "to": "100"}, {"from": "100", "to": "101"}, {"from": "101", "to": "110"}, {"from": "110", "to": "000"}], "r": 22})}`,
  choices: [`000`, `011`, `100`, `111`],
  correct: ["C"],
  steps: [
   [`Evaluate J, K`, ``,
    `<p>ABC = 011: JK<sub>A</sub> = 11, JK<sub>B</sub> = 11, JK<sub>C</sub> = 01</p>`],
   [`Apply`, ``,
    `<p>A: 0→1, B: 1→0, C: 1→0 → <b>100</b> (in the sequence: self-starting)</p>`]
  ],
  answer: `<b>100</b>`
 },
 {
  topic: `Decoding a Johnson counter`, ref: `Lecture 22 §6.5 — ring and Johnson counters`, slide: 15, difficulty: 2,
  question: `<p>The 4-bit Johnson counter starts at 0000 (state 0). Which 2-input AND gate decodes state 5?</p>${ENES246.block({"alt": "4-bit Johnson counter: flip-flops A, B, C, D; the complement of the last output feeds the first", "w": 550, "h": 150, "boxes": [{"x": 60, "y": 30, "w": 60, "h": 70, "title": "A", "L": [{"p": "D", "len": 26, "open": false, "x": "D′"}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 170, "y": 30, "w": 60, "h": 70, "title": "B", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 280, "y": 30, "w": 60, "h": 70, "title": "C", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 390, "y": 30, "w": 60, "h": 70, "title": "D", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}], "wires": [[120, 53, 170, 53], [48, 77, 48, 125], [48, 77, 60, 77], [230, 53, 280, 53], [158, 77, 158, 125], [158, 77, 170, 77], [340, 53, 390, 53], [268, 77, 268, 125], [268, 77, 280, 77], [378, 77, 378, 125], [378, 77, 390, 77], [450, 53, 480, 53], [30, 125, 378, 125]], "text": [[24, 125, "clk", "e"], [486, 53, "", "s"]]})}`,
  choices: [`AB`, `A′B`, `A′D′`, `AD`],
  correct: ["B"],
  steps: [
   [`Sequence`, `8 states: 1s fill from the left, then 0s.`,
    `<p>0: 0000, 1: 1000, 2: 1100, 3: 1110, 4: 1111, 5: 0111, 6: 0011, 7: 0001</p>`],
   [`Decode`, `Each state is the only one with a particular adjacent pair (or end pair).`,
    `<p>State 5 = 0111 → <b>A′B</b></p>`]
  ],
  answer: `<b>A′B</b>`
 },
 {
  topic: `Up-down counter with D flip-flops`, ref: `Lecture 22 §6.4 — Your turn, up-down with D flip-flops`, slide: 17, difficulty: 2,
  question: `<p>Name the state bits A1 = B and A0 = C. Find D<sub>1</sub> (the next value of A1) as an expression in U, B, C. XOR (^) is allowed.</p>${ENES246.block({"alt": "2-bit up-down counter with D flip-flops A1 (B) and A0 (C); U = 1 counts up, U = 0 counts down", "w": 340, "h": 130, "boxes": [{"x": 120, "y": 25, "w": 110, "h": 80, "title": "up/down", "L": [{"p": "U", "x": "U"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "A_1", "x": "B"}, {"p": "A_0", "x": "C"}]}]})}`,
  input: {kind: "expr", vars: "UBC", m: [0, 3, 5, 6], label: "D_1 ="},
  steps: [
   [`State table`, ``,
    `<table><tr><th>U</th><th>A1A0</th><th>next</th></tr><tr><td>0</td><td>00</td><td>11</td></tr><tr><td>0</td><td>01</td><td>00</td></tr><tr><td>0</td><td>10</td><td>01</td></tr><tr><td>0</td><td>11</td><td>10</td></tr><tr><td>1</td><td>00</td><td>01</td></tr><tr><td>1</td><td>01</td><td>10</td></tr><tr><td>1</td><td>10</td><td>11</td></tr><tr><td>1</td><td>11</td><td>00</td></tr></table>`],
   [`Map`, ``,
    `${ENES246.kmap("UBC", [0, 3, 5, 6], [])}`],
   [`Result`, ``,
    `<p><b>D<sub>1</sub> = UBC′ + UB′C + U′BC + U′B′C′</b> = B ⊕ C ⊕ U′</p>`]
  ],
  answer: `<b>D<sub>1</sub> = UBC′ + UB′C + U′BC + U′B′C′</b>`
 },
 {
  topic: `Synchronous counter clock rate`, ref: `Lecture 22 §6.4 — concept check: no false counts`, slide: 19, difficulty: 2,
  question: `<p>An 4-bit synchronous counter forms its T inputs with a chain of 2-input AND gates (2 gates in series to reach the last stage, 5 ns each). Flip-flops: t<sub>pd</sub> = 8 ns, t<sub>setup</sub> = 4 ns. Find f<sub>max</sub> in MHz.</p>${ENES246.block({"alt": "4-bit synchronous counter with a chain of AND gates forming the T inputs", "w": 660, "h": 150, "boxes": [{"x": 100, "y": 40, "w": 60, "h": 70, "title": "A0", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 240, "y": 40, "w": 60, "h": 70, "title": "A1", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 380, "y": 40, "w": 60, "h": 70, "title": "A2", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 520, "y": 40, "w": 60, "h": 70, "title": "A3", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}], "wires": [[80, 87, 100, 87], [80, 87, 80, 130], [70, 63, 100, 63], [220, 87, 240, 87], [220, 87, 220, 130], [210, 63, 240, 63], [360, 87, 380, 87], [360, 87, 360, 130], [350, 63, 380, 63], [500, 87, 520, 87], [500, 87, 500, 130], [490, 63, 520, 63], [40, 130, 500, 130]], "text": [[68, 63, "EN", "e", 11], [208, 63, "EN·A0", "e", 11], [348, 63, "EN·A0A1", "e", 11], [488, 63, "EN·A0A1A2", "e", 11], [36, 130, "clk", "e"], [20, 12, "4 bits: AND chain of 2 gates", "s"]]})}`,
  input: {kind: "num", accept: [45.4545], label: "f<sub>max</sub> (MHz)", tol: 0.01},
  steps: [
   [`Longest path`, `Clock to Q, through the AND chain, setup at the last flip-flop.`,
    `<p>8 + 2×5 + 4 = 22 ns</p>`],
   [`Rate`, ``,
    `<p><b>45.45 MHz</b></p>`]
  ],
  answer: `<b>45.45 MHz</b>`
 }
]);

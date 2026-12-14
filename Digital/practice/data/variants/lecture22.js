/* Lecture 22, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(22, [
 {
  variantOf: "L22-8",
  question: `<p>The synchronous counter holds A3A2A1A0 = 0111 with EN = 1. Give T3 T2 T1 T0 and the next state, as 8 bits (T bits first).</p>${ENES246.block({"alt": "4-bit synchronous binary counter of T flip-flops A0..A3 sharing the clock; T inputs EN, EN·A0, EN·A0A1, EN·A0A1A2; now A3A2A1A0 = 0111", "w": 660, "h": 150, "boxes": [{"x": 100, "y": 40, "w": 60, "h": 70, "title": "A0", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 240, "y": 40, "w": 60, "h": 70, "title": "A1", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 380, "y": 40, "w": 60, "h": 70, "title": "A2", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 520, "y": 40, "w": 60, "h": 70, "title": "A3", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}], "wires": [[80, 87, 100, 87], [80, 87, 80, 130], [70, 63, 100, 63], [220, 87, 240, 87], [220, 87, 220, 130], [210, 63, 240, 63], [360, 87, 380, 87], [360, 87, 360, 130], [350, 63, 380, 63], [500, 87, 520, 87], [500, 87, 500, 130], [490, 63, 520, 63], [40, 130, 500, 130]], "text": [[68, 63, "EN", "e", 11], [208, 63, "EN·A0", "e", 11], [348, 63, "EN·A0A1", "e", 11], [488, 63, "EN·A0A1A2", "e", 11], [36, 130, "clk", "e"], [20, 12, "now A3A2A1A0 = 0111, EN = 1", "s"]]})}`,
  input: {kind: "text", accept: ["1111 1000", "11111000"], label: "T3T2T1T0 then next state", placeholder: "xxxx xxxx"},
  steps: [
   [`T inputs`, `A bit toggles when all lower bits are 1 (and EN = 1).`,
    `<p>T3T2T1T0 = 1111</p>`],
   [`Next state`, `All flip-flops change together on the edge: no false counts.`,
    `<p>0111 → <b>1000</b></p>`]
  ],
  answer: `<b>T = 1111, next 1000</b>`
 },
 {
  variantOf: "L22-9",
  question: `<p>The counter is at A2A1A0 = 011 with Up = 1, Down = 1 (Up wins if both are 1). What is the next state?</p>${ENES246.block({"alt": "3-bit up-down counter with inputs Up and Down (Up wins); T flip-flops A2 A1 A0", "w": 360, "h": 130, "boxes": [{"x": 110, "y": 25, "w": 170, "h": 80, "title": "up-down", "sub": "now 011", "L": [{"p": "Up", "x": "1"}, {"p": "Down", "x": "1"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "A2"}, {"p": "A1"}, {"p": "A0"}]}]})}`,
  input: {kind: "text", accept: ["100"], label: "Next A2A1A0", placeholder: "3 bits"},
  steps: [
   [`Mode`, `U = Up; Dn = Up′·Down.`,
    `<p>U = 1, Dn = 0: count up</p>`],
   [`T inputs`, `Down: a bit toggles when all lower bits are 0 (a borrow).`,
    `<p>T2T1T0 = 111</p>`],
   [`Next`, ``,
    `<p><b>100</b></p>`]
  ],
  answer: `<b>100</b>`
 },
 {
  variantOf: "L22-10",
  question: `<p>The counter counts up; when it reaches 1110 the AND gate makes Load = 1, so the next clock loads 0101. How many distinct states does it cycle through (its modulus)?</p>${ENES246.block({"alt": "4-bit counter with parallel load; an AND gate of A1, A2, A3 detects 1110 and drives Load; inputs I = 0101", "w": 420, "h": 215, "boxes": [{"x": 110, "y": 55, "w": 150, "h": 90, "title": "counter", "sub": "load wins over count", "L": [{"p": "Load", "len": 1, "open": true}, {"p": "Count", "x": "1"}, {"p": "", "clk": true, "x": "clk"}], "T": [{"p": "I", "x": "I3..I0 = 0101"}], "R": [{"p": "A3..A0", "len": 30}]}], "gates": [{"id": "g", "t": "AND", "in": ["", "", ""], "x": 310, "y": 165}], "wires": [[290, 100, 290, 165, 310, 165], [356, 165, 380, 165, 380, 205, 70, 205, 70, 77.5, 110, 77.5]], "text": [[333, 132, "A1·A2·A3", "m", 12]]})}`,
  input: {kind: "num", accept: [10], label: "Modulus"},
  steps: [
   [`Sequence`, `Load is synchronous: the detected state lasts one full clock period, then the load value appears.`,
    `<p>0101 → … → 1110 → 0101</p>`],
   [`Count`, ``,
    `<p>14 − 5 + 1 = <b>10</b></p>`]
  ],
  answer: `<b>Mod 10</b>`
 },
 {
  variantOf: "L22-11",
  question: `<p>The counter repeating 0, 1, 2, 4, 5, 6 was designed with J<sub>A</sub> = K<sub>A</sub> = B, J<sub>B</sub> = C, K<sub>B</sub> = 1, J<sub>C</sub> = B′, K<sub>C</sub> = 1. If it starts in the unused state 111, what is the next state?</p>${ENES246.states({"alt": "Count sequence 000 → 001 → 010 → 100 → 101 → 110 and back", "w": 320, "h": 240, "states": [{"id": "000", "label": "000", "x": 70.0, "y": 120.0}, {"id": "001", "label": "001", "x": 115.0, "y": 197.9}, {"id": "010", "label": "010", "x": 205.0, "y": 197.9}, {"id": "100", "label": "100", "x": 250.0, "y": 120.0}, {"id": "101", "label": "101", "x": 205.0, "y": 42.1}, {"id": "110", "label": "110", "x": 115.0, "y": 42.1}], "edges": [{"from": "000", "to": "001"}, {"from": "001", "to": "010"}, {"from": "010", "to": "100"}, {"from": "100", "to": "101"}, {"from": "101", "to": "110"}, {"from": "110", "to": "000"}], "r": 22})}`,
  choices: [`000`, `100`, `011`, `111`],
  correct: ["A"],
  steps: [
   [`Evaluate J, K`, ``,
    `<p>ABC = 111: JK<sub>A</sub> = 11, JK<sub>B</sub> = 11, JK<sub>C</sub> = 01</p>`],
   [`Apply`, ``,
    `<p>A: 1→0, B: 1→0, C: 1→0 → <b>000</b> (in the sequence: self-starting)</p>`]
  ],
  answer: `<b>000</b>`
 },
 {
  variantOf: "L22-12",
  question: `<p>The 5-bit Johnson counter starts at 00000 (state 0). Which 2-input AND gate decodes state 3?</p>${ENES246.block({"alt": "5-bit Johnson counter: flip-flops A, B, C, D, E; the complement of the last output feeds the first", "w": 660, "h": 150, "boxes": [{"x": 60, "y": 30, "w": 60, "h": 70, "title": "A", "L": [{"p": "D", "len": 26, "open": false, "x": "E′"}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 170, "y": 30, "w": 60, "h": 70, "title": "B", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 280, "y": 30, "w": 60, "h": 70, "title": "C", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 390, "y": 30, "w": 60, "h": 70, "title": "D", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 500, "y": 30, "w": 60, "h": 70, "title": "E", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}], "wires": [[120, 53, 170, 53], [48, 77, 48, 125], [48, 77, 60, 77], [230, 53, 280, 53], [158, 77, 158, 125], [158, 77, 170, 77], [340, 53, 390, 53], [268, 77, 268, 125], [268, 77, 280, 77], [450, 53, 500, 53], [378, 77, 378, 125], [378, 77, 390, 77], [488, 77, 488, 125], [488, 77, 500, 77], [560, 53, 590, 53], [30, 125, 488, 125]], "text": [[24, 125, "clk", "e"], [596, 53, "", "s"]]})}`,
  choices: [`AB`, `A′E′`, `AE`, `CD′`],
  correct: ["D"],
  steps: [
   [`Sequence`, `10 states: 1s fill from the left, then 0s.`,
    `<p>0: 00000, 1: 10000, 2: 11000, 3: 11100, 4: 11110, 5: 11111, 6: 01111, 7: 00111, 8: 00011, 9: 00001</p>`],
   [`Decode`, `Each state is the only one with a particular adjacent pair (or end pair).`,
    `<p>State 3 = 11100 → <b>CD′</b></p>`]
  ],
  answer: `<b>CD′</b>`
 },
 {
  variantOf: "L22-13",
  question: `<p>Name the state bits A1 = B and A0 = C. Find D<sub>0</sub> (the next value of A0) as an expression in U, B, C. XOR (^) is allowed.</p>${ENES246.block({"alt": "2-bit up-down counter with D flip-flops A1 (B) and A0 (C); U = 1 counts up, U = 0 counts down", "w": 340, "h": 130, "boxes": [{"x": 120, "y": 25, "w": 110, "h": 80, "title": "up/down", "L": [{"p": "U", "x": "U"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "A_1", "x": "B"}, {"p": "A_0", "x": "C"}]}]})}`,
  input: {kind: "expr", vars: "UBC", m: [0, 2, 4, 6], label: "D_0 ="},
  steps: [
   [`State table`, ``,
    `<table><tr><th>U</th><th>A1A0</th><th>next</th></tr><tr><td>0</td><td>00</td><td>11</td></tr><tr><td>0</td><td>01</td><td>00</td></tr><tr><td>0</td><td>10</td><td>01</td></tr><tr><td>0</td><td>11</td><td>10</td></tr><tr><td>1</td><td>00</td><td>01</td></tr><tr><td>1</td><td>01</td><td>10</td></tr><tr><td>1</td><td>10</td><td>11</td></tr><tr><td>1</td><td>11</td><td>00</td></tr></table>`],
   [`Map`, ``,
    `${ENES246.kmap("UBC", [0, 2, 4, 6], [])}`],
   [`Result`, ``,
    `<p><b>D<sub>0</sub> = C′</b> = C′</p>`]
  ],
  answer: `<b>D<sub>0</sub> = C′</b>`
 },
 {
  variantOf: "L22-14",
  question: `<p>An 6-bit synchronous counter forms its T inputs with a chain of 2-input AND gates (4 gates in series to reach the last stage, 4 ns each). Flip-flops: t<sub>pd</sub> = 6 ns, t<sub>setup</sub> = 3 ns. Find f<sub>max</sub> in MHz.</p>${ENES246.block({"alt": "6-bit synchronous counter with a chain of AND gates forming the T inputs", "w": 660, "h": 150, "boxes": [{"x": 100, "y": 40, "w": 60, "h": 70, "title": "A0", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 240, "y": 40, "w": 60, "h": 70, "title": "A1", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 380, "y": 40, "w": 60, "h": 70, "title": "A2", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 520, "y": 40, "w": 60, "h": 70, "title": "A3", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}], "wires": [[80, 87, 100, 87], [80, 87, 80, 130], [70, 63, 100, 63], [220, 87, 240, 87], [220, 87, 220, 130], [210, 63, 240, 63], [360, 87, 380, 87], [360, 87, 360, 130], [350, 63, 380, 63], [500, 87, 520, 87], [500, 87, 500, 130], [490, 63, 520, 63], [40, 130, 500, 130]], "text": [[68, 63, "EN", "e", 11], [208, 63, "EN·A0", "e", 11], [348, 63, "EN·A0A1", "e", 11], [488, 63, "EN·A0A1A2", "e", 11], [36, 130, "clk", "e"], [20, 12, "6 bits: AND chain of 4 gates", "s"]]})}`,
  input: {kind: "num", accept: [40.0], label: "f<sub>max</sub> (MHz)", tol: 0.01},
  steps: [
   [`Longest path`, `Clock to Q, through the AND chain, setup at the last flip-flop.`,
    `<p>6 + 4×4 + 3 = 25 ns</p>`],
   [`Rate`, ``,
    `<p><b>40 MHz</b></p>`]
  ],
  answer: `<b>40 MHz</b>`
 }
]);

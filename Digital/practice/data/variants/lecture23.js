/* Lecture 23, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(23, [
 {
  variantOf: "L23-8",
  question: `<p>A positive-edge-triggered D flip-flop starts with Q = 0. Give Q in each of the 16 intervals (rising edges are marked ↑).</p><div class="ckt-row">${ENES246.block({"alt": "Positive-edge D flip-flop with input D and clock clk", "w": 220, "h": 120, "boxes": [{"x": 70, "y": 15, "w": 70, "h": 80, "title": "", "L": [{"p": "D", "x": "D"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "Q"}, {"p": "Q'", "x": ""}]}]})}${ENES246.timing({"alt": "clk = 0011001100110011, D = 1110000110011100; Q of the flip-flop to find; Q starts at 0", "signals": [{"name": "clk", "v": "0011001100110011"}, {"name": "D", "v": "1110000110011100"}, {"name": "Q", "v": "????????????????"}], "unit": 22, "marks": [{"at": 2, "label": "↑"}, {"at": 6, "label": "↑"}, {"at": 10, "label": "↑"}, {"at": 14, "label": "↑"}]})}</div>`,
  input: {kind: "text", accept: ["0011110000000011"], label: "Q", placeholder: "16 bits"},
  steps: [
   [`Edge sampling`, `The flip-flop copies D only at a rising clock edge and holds Q between edges.`,
    `<p>Rising edges at intervals 3, 7, 11, 15</p>`],
   [`Sample D just before each edge`, `Changes of D between edges are ignored (a latch would follow them while clk = 1).`,
    `<p>D at the edges: 1, 0, 0, 1</p>`],
   [`Q`, ``,
    `<p><b>0011110000000011</b></p>`]
  ],
  answer: `<b>Q = 0011110000000011</b>`
 },
 {
  variantOf: "L23-9",
  question: `<p>The JK flip-flop starts at Q = 1. Apply the JK values on six clock edges. Give Q after each edge.</p><div class="ckt-row">${ENES246.block({"alt": "JK flip-flop", "w": 220, "h": 120, "boxes": [{"x": 70, "y": 15, "w": 70, "h": 80, "title": "", "L": [{"p": "J", "x": "J"}, {"p": "K", "x": "K"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}]})}<table><tr><th>edge</th><th>J</th><th>K</th></tr><tr><td>1</td><td>0</td><td>0</td></tr><tr><td>2</td><td>0</td><td>1</td></tr><tr><td>3</td><td>1</td><td>1</td></tr><tr><td>4</td><td>1</td><td>0</td></tr><tr><td>5</td><td>1</td><td>1</td></tr><tr><td>6</td><td>1</td><td>1</td></tr></table></div>`,
  input: {kind: "text", accept: ["101101"], label: "Q after edges 1–6", placeholder: "6 bits"},
  steps: [
   [`Rules`, `00 hold, 01 reset, 10 set, 11 toggle.`,
    ``],
   [`Trace`, ``,
    `<table><tr><th>J</th><th>K</th><th>Q</th><th>action</th></tr><tr><td>0</td><td>0</td><td>1</td><td>hold</td></tr><tr><td>0</td><td>1</td><td>0</td><td>reset</td></tr><tr><td>1</td><td>1</td><td>1</td><td>toggle</td></tr><tr><td>1</td><td>0</td><td>1</td><td>set</td></tr><tr><td>1</td><td>1</td><td>0</td><td>toggle</td></tr><tr><td>1</td><td>1</td><td>1</td><td>toggle</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>101101</b></p>`]
  ],
  answer: `<b>Q = 101101</b>`
 },
 {
  variantOf: "L23-10",
  question: `<p>Flip-flops: t<sub>pd</sub> = 4 ns, t<sub>setup</sub> = 4 ns, t<sub>hold</sub> = 2 ns. Logic between them: longest 12 ns, shortest 3 ns. Is the hold time met, and what is f<sub>max</sub>?</p>${ENES246.block({"alt": "Flip-flop A drives combinational logic (shortest 3 ns, longest 12 ns) into flip-flop B; both share the clock", "w": 500, "h": 130, "boxes": [{"x": 70, "y": 20, "w": 70, "h": 80, "title": "FF A", "L": [{"p": "D"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}, {"x": 220, "y": 30, "w": 110, "h": 60, "title": "logic", "sub": "3–12 ns"}, {"x": 390, "y": 20, "w": 70, "h": 80, "title": "FF B", "L": [{"p": "D", "len": 1, "open": true}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}], "wires": [[140, 47, 220, 47], [330, 60, 360, 60, 360, 47, 390, 47]]})}`,
  choices: [`hold violation (data changes 7 ns after the edge &lt; t<sub>hold</sub> = 2 ns); f<sub>max</sub> = 50 MHz`, `no hold violation (data changes 7 ns after the edge ≥ t<sub>hold</sub> = 2 ns); f<sub>max</sub> = 62.5 MHz`, `no hold violation (data changes 7 ns after the edge ≥ t<sub>hold</sub> = 2 ns); f<sub>max</sub> = 50 MHz`, `hold violation (data changes 7 ns after the edge &lt; t<sub>hold</sub> = 2 ns); f<sub>max</sub> = 45.45 MHz`],
  correct: ["C"],
  steps: [
   [`Hold`, `After an edge, the fastest new data reaches B after t<sub>pd</sub> + t<sub>comb,min</sub>; it must not arrive before t<sub>hold</sub> has passed.`,
    `<p>4 + 3 = 7 ns vs 2 ns → met</p>`],
   [`Setup and speed`, `T ≥ t<sub>pd</sub> + t<sub>comb,max</sub> + t<sub>setup</sub>.`,
    `<p>T = 4 + 12 + 4 = 20 ns → f<sub>max</sub> = 50 MHz</p>`]
  ],
  answer: `<b>no hold violation (data changes 7 ns after the edge ≥ t<sub>hold</sub> = 2 ns); f<sub>max</sub> = 50 MHz</b>`
 },
 {
  variantOf: "L23-11",
  question: `<p>The circuit is in state AB = 00 with input x = 0. Give the next state A⁺B⁺ and the present output y as three bits A⁺ B⁺ y.</p>${ENES246.block({"alt": "Two D flip-flops A and B with input x; DA = Ax + Bx, DB = A′x, output y = (A + B)x′", "w": 420, "h": 210, "boxes": [{"x": 170, "y": 10, "w": 70, "h": 80, "title": "A", "L": [{"p": "D", "x": "Ax + Bx"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "A"}, {"p": "Q'", "x": ""}]}, {"x": 170, "y": 115, "w": 70, "h": 80, "title": "B", "L": [{"p": "D", "x": "A′x"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "B"}, {"p": "Q'", "x": ""}]}], "text": [[320, 195, "y = (A + B)x′", "m"]]})}`,
  input: {kind: "text", accept: ["000"], label: "A⁺ B⁺ y", placeholder: "3 bits"},
  steps: [
   [`D flip-flops`, `The next state equals the D input: A⁺ = D<sub>A</sub>, B⁺ = D<sub>B</sub>.`,
    `<p>D<sub>A</sub> = 0·0 + 0·0 = 0; D<sub>B</sub> = 1·0 = 0</p>`],
   [`Output`, `A Mealy output depends on the present state and input.`,
    `<p>y = (0 + 0)·1 = 0</p>`],
   [`Answer`, ``,
    `<p><b>000</b></p>`]
  ],
  answer: `<b>A⁺B⁺ = 00, y = 0</b>`
 },
 {
  variantOf: "L23-12",
  question: `<p>The detector is coded a = 00, b = 01, c = 10, d = 11 (AB) and uses D flip-flops. Find a minimal SOP for <b>D<sub>A</sub></b> in A, B, x.</p><div class="ckt-row">${ENES246.states({"alt": "Mealy diagram: states a, b, c, d coded AB = 00, 01, 10, 11", "w": 430, "h": 330, "states": [{"id": "a", "label": "a", "x": 85.0, "y": 165.0}, {"id": "b", "label": "b", "x": 215.0, "y": 295.0}, {"id": "c", "label": "c", "x": 345.0, "y": 165.0}, {"id": "d", "label": "d", "x": 215.0, "y": 35.0}], "edges": [{"from": "a", "to": "b", "label": "0/1", "bend": 18}, {"from": "a", "to": "a", "label": "1/0", "at": 180.0}, {"from": "b", "to": "c", "label": "0/0", "bend": 18}, {"from": "b", "to": "a", "label": "1/0", "bend": 18}, {"from": "c", "to": "c", "label": "0/0", "at": 360.0}, {"from": "c", "to": "d", "label": "1/0", "bend": 18}, {"from": "d", "to": "b", "label": "0/1", "bend": 18}, {"from": "d", "to": "a", "label": "1/0", "bend": 18}], "start": "a"})}<table><tr><th>Present</th><th>Next x=0</th><th>Next x=1</th><th>Out x=0</th><th>Out x=1</th></tr><tr><td>a</td><td>b</td><td>a</td><td>1</td><td>0</td></tr><tr><td>b</td><td>c</td><td>a</td><td>0</td><td>0</td></tr><tr><td>c</td><td>c</td><td>d</td><td>0</td><td>0</td></tr><tr><td>d</td><td>b</td><td>a</td><td>1</td><td>0</td></tr></table></div>`,
  input: {kind: "expr", vars: "ABx", m: [2, 4, 5], label: "D_A =", lits: 5},
  steps: [
   [`Encoded table`, `D equals the next-state bit.`,
    `<table><tr><th>AB</th><th>x</th><th>A⁺B⁺</th></tr><tr><td>00</td><td>0</td><td>01</td></tr><tr><td>00</td><td>1</td><td>00</td></tr><tr><td>01</td><td>0</td><td>10</td></tr><tr><td>01</td><td>1</td><td>00</td></tr><tr><td>10</td><td>0</td><td>10</td></tr><tr><td>10</td><td>1</td><td>11</td></tr><tr><td>11</td><td>0</td><td>01</td></tr><tr><td>11</td><td>1</td><td>00</td></tr></table>`],
   [`Map`, ``,
    `<p>D<sub>A</sub> = Σm(2, 4, 5)</p>${ENES246.kmap("ABx", [2, 4, 5], [])}`],
   [`Simplify`, ``,
    `<p><b>D<sub>A</sub> = AB′ + A′Bx′</b></p>`]
  ],
  answer: `<b>D<sub>A</sub> = AB′ + A′Bx′</b>`
 },
 {
  variantOf: "L23-13",
  question: `<p>The shift-right register holds 0001 (A3 A2 A1 A0). The serial input is 0, 1, 1, 1 on four clocks. Give the contents after each clock.</p>${ENES246.block({"alt": "4-bit shift-right register A3 A2 A1 A0 holding 0001; serial input into A3", "w": 550, "h": 150, "boxes": [{"x": 60, "y": 30, "w": 60, "h": 70, "title": "A3", "L": [{"p": "D", "len": 26, "open": false, "x": "SI"}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "0", "len": 1, "open": true}]}, {"x": 170, "y": 30, "w": 60, "h": 70, "title": "A2", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "0", "len": 1, "open": true}]}, {"x": 280, "y": 30, "w": 60, "h": 70, "title": "A1", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "0", "len": 1, "open": true}]}, {"x": 390, "y": 30, "w": 60, "h": 70, "title": "A0", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": [{"p": "", "x": "1", "len": 1, "open": true}]}], "wires": [[120, 53, 170, 53], [48, 77, 48, 125], [48, 77, 60, 77], [230, 53, 280, 53], [158, 77, 158, 125], [158, 77, 170, 77], [340, 53, 390, 53], [268, 77, 268, 125], [268, 77, 280, 77], [378, 77, 378, 125], [378, 77, 390, 77], [450, 53, 480, 53], [30, 125, 378, 125]], "text": [[24, 125, "clk", "e"], [486, 53, "SO", "s"]]})}`,
  input: {kind: "text", accept: ["0000 1000 1100 1110", "0000100011001110"], label: "After clocks 1–4", placeholder: "xxxx xxxx xxxx xxxx"},
  steps: [
   [`Each clock`, `SI enters A3; every bit moves one place right; A0 leaves on SO.`,
    `<p>0001 → 0000 → 1000 → 1100 → 1110</p>`],
   [`Answer`, ``,
    `<p><b>0000 1000 1100 1110</b></p>`]
  ],
  answer: `<b>0000 1000 1100 1110</b>`
 },
 {
  variantOf: "L23-14",
  question: `<p>The synchronous counter holds A3A2A1A0 = 0101 with EN = 0. Give T3 T2 T1 T0 and the next state, as 8 bits (T bits first).</p>${ENES246.block({"alt": "4-bit synchronous binary counter of T flip-flops A0..A3 sharing the clock; T inputs EN, EN·A0, EN·A0A1, EN·A0A1A2; now A3A2A1A0 = 0101", "w": 660, "h": 150, "boxes": [{"x": 100, "y": 40, "w": 60, "h": 70, "title": "A0", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 240, "y": 40, "w": 60, "h": 70, "title": "A1", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 380, "y": 40, "w": 60, "h": 70, "title": "A2", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}, {"x": 520, "y": 40, "w": 60, "h": 70, "title": "A3", "L": [{"p": "T", "len": 1, "open": true}, {"p": "", "clk": true, "len": 1, "open": true}], "R": [{"p": "Q", "len": 1, "open": true}]}], "wires": [[80, 87, 100, 87], [80, 87, 80, 130], [70, 63, 100, 63], [220, 87, 240, 87], [220, 87, 220, 130], [210, 63, 240, 63], [360, 87, 380, 87], [360, 87, 360, 130], [350, 63, 380, 63], [500, 87, 520, 87], [500, 87, 500, 130], [490, 63, 520, 63], [40, 130, 500, 130]], "text": [[68, 63, "EN", "e", 11], [208, 63, "EN·A0", "e", 11], [348, 63, "EN·A0A1", "e", 11], [488, 63, "EN·A0A1A2", "e", 11], [36, 130, "clk", "e"], [20, 12, "now A3A2A1A0 = 0101, EN = 0", "s"]]})}`,
  input: {kind: "text", accept: ["0000 0101", "00000101"], label: "T3T2T1T0 then next state", placeholder: "xxxx xxxx"},
  steps: [
   [`T inputs`, `A bit toggles when all lower bits are 1 (and EN = 1).`,
    `<p>T3T2T1T0 = 0000</p>`],
   [`Next state`, `All flip-flops change together on the edge: no false counts.`,
    `<p>0101 → <b>0101</b></p>`]
  ],
  answer: `<b>T = 0000, next 0101</b>`
 }
]);

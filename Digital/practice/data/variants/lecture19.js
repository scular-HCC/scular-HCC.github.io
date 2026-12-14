/* Lecture 19, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(19, [
 {
  variantOf: "L19-8",
  question: `<p>A positive-edge-triggered D flip-flop starts with Q = 0. Give Q in each of the 16 intervals (rising edges are marked ↑).</p><div class="ckt-row">${ENES246.block({"alt": "Positive-edge D flip-flop with input D and clock clk", "w": 220, "h": 120, "boxes": [{"x": 70, "y": 15, "w": 70, "h": 80, "title": "", "L": [{"p": "D", "x": "D"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "Q"}, {"p": "Q'", "x": ""}]}]})}${ENES246.timing({"alt": "clk = 0011001100110011, D = 1000111000011110; Q of the flip-flop to find; Q starts at 0", "signals": [{"name": "clk", "v": "0011001100110011"}, {"name": "D", "v": "1000111000011110"}, {"name": "Q", "v": "????????????????"}], "unit": 22, "marks": [{"at": 2, "label": "↑"}, {"at": 6, "label": "↑"}, {"at": 10, "label": "↑"}, {"at": 14, "label": "↑"}]})}</div>`,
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
  variantOf: "L19-9",
  question: `<p>The JK flip-flop starts at Q = 0. Apply the JK values on six clock edges. Give Q after each edge.</p><div class="ckt-row">${ENES246.block({"alt": "JK flip-flop", "w": 220, "h": 120, "boxes": [{"x": 70, "y": 15, "w": 70, "h": 80, "title": "", "L": [{"p": "J", "x": "J"}, {"p": "K", "x": "K"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}]})}<table><tr><th>edge</th><th>J</th><th>K</th></tr><tr><td>1</td><td>0</td><td>1</td></tr><tr><td>2</td><td>1</td><td>1</td></tr><tr><td>3</td><td>1</td><td>1</td></tr><tr><td>4</td><td>1</td><td>0</td></tr><tr><td>5</td><td>0</td><td>0</td></tr><tr><td>6</td><td>1</td><td>1</td></tr></table></div>`,
  input: {kind: "text", accept: ["010110"], label: "Q after edges 1–6", placeholder: "6 bits"},
  steps: [
   [`Rules`, `00 hold, 01 reset, 10 set, 11 toggle.`,
    ``],
   [`Trace`, ``,
    `<table><tr><th>J</th><th>K</th><th>Q</th><th>action</th></tr><tr><td>0</td><td>1</td><td>0</td><td>reset</td></tr><tr><td>1</td><td>1</td><td>1</td><td>toggle</td></tr><tr><td>1</td><td>1</td><td>0</td><td>toggle</td></tr><tr><td>1</td><td>0</td><td>1</td><td>set</td></tr><tr><td>0</td><td>0</td><td>1</td><td>hold</td></tr><tr><td>1</td><td>1</td><td>0</td><td>toggle</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>010110</b></p>`]
  ],
  answer: `<b>Q = 010110</b>`
 },
 {
  variantOf: "L19-10",
  question: `<p>Flip-flops: t<sub>pd</sub> = 6 ns, t<sub>setup</sub> = 5 ns, t<sub>hold</sub> = 3 ns. Logic between them: longest 25 ns, shortest 2 ns. Is the hold time met, and what is f<sub>max</sub>?</p>${ENES246.block({"alt": "Flip-flop A drives combinational logic (shortest 2 ns, longest 25 ns) into flip-flop B; both share the clock", "w": 500, "h": 130, "boxes": [{"x": 70, "y": 20, "w": 70, "h": 80, "title": "FF A", "L": [{"p": "D"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}, {"x": 220, "y": 30, "w": 110, "h": 60, "title": "logic", "sub": "2–25 ns"}, {"x": 390, "y": 20, "w": 70, "h": 80, "title": "FF B", "L": [{"p": "D", "len": 1, "open": true}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}]}], "wires": [[140, 47, 220, 47], [330, 60, 360, 60, 360, 47, 390, 47]]})}`,
  choices: [`hold violation (data changes 8 ns after the edge &lt; t<sub>hold</sub> = 3 ns); f<sub>max</sub> = 27.78 MHz`, `no hold violation (data changes 8 ns after the edge ≥ t<sub>hold</sub> = 3 ns); f<sub>max</sub> = 27.78 MHz`, `no hold violation (data changes 8 ns after the edge ≥ t<sub>hold</sub> = 3 ns); f<sub>max</sub> = 32.26 MHz`, `no hold violation (data changes 8 ns after the edge ≥ t<sub>hold</sub> = 3 ns); f<sub>max</sub> = 33.33 MHz`],
  correct: ["B"],
  steps: [
   [`Hold`, `After an edge, the fastest new data reaches B after t<sub>pd</sub> + t<sub>comb,min</sub>; it must not arrive before t<sub>hold</sub> has passed.`,
    `<p>6 + 2 = 8 ns vs 3 ns → met</p>`],
   [`Setup and speed`, `T ≥ t<sub>pd</sub> + t<sub>comb,max</sub> + t<sub>setup</sub>.`,
    `<p>T = 6 + 25 + 5 = 36 ns → f<sub>max</sub> = 27.78 MHz</p>`]
  ],
  answer: `<b>no hold violation (data changes 8 ns after the edge ≥ t<sub>hold</sub> = 3 ns); f<sub>max</sub> = 27.78 MHz</b>`
 },
 {
  variantOf: "L19-11",
  question: `<p>The circuit is in state AB = 10 with input x = 0. Give the next state A⁺B⁺ and the present output y as three bits A⁺ B⁺ y.</p>${ENES246.block({"alt": "Two D flip-flops A and B with input x; DA = Ax + Bx, DB = A′x, output y = (A + B)x′", "w": 420, "h": 210, "boxes": [{"x": 170, "y": 10, "w": 70, "h": 80, "title": "A", "L": [{"p": "D", "x": "Ax + Bx"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "A"}, {"p": "Q'", "x": ""}]}, {"x": 170, "y": 115, "w": 70, "h": 80, "title": "B", "L": [{"p": "D", "x": "A′x"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "B"}, {"p": "Q'", "x": ""}]}], "text": [[320, 195, "y = (A + B)x′", "m"]]})}`,
  input: {kind: "text", accept: ["001"], label: "A⁺ B⁺ y", placeholder: "3 bits"},
  steps: [
   [`D flip-flops`, `The next state equals the D input: A⁺ = D<sub>A</sub>, B⁺ = D<sub>B</sub>.`,
    `<p>D<sub>A</sub> = 1·0 + 0·0 = 0; D<sub>B</sub> = 0·0 = 0</p>`],
   [`Output`, `A Mealy output depends on the present state and input.`,
    `<p>y = (1 + 0)·1 = 1</p>`],
   [`Answer`, ``,
    `<p><b>001</b></p>`]
  ],
  answer: `<b>A⁺B⁺ = 00, y = 1</b>`
 },
 {
  variantOf: "L19-12",
  question: `<p>From state AB = 10 with x = 1, what is the next state A⁺B⁺?</p>${ENES246.block({"alt": "JK flip-flops A and B: JA = B, KA = Bx′, JB = x′, KB = A ⊕ x", "w": 420, "h": 210, "boxes": [{"x": 170, "y": 10, "w": 70, "h": 80, "title": "A", "L": [{"p": "J", "x": "B"}, {"p": "K", "x": "Bx′"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "A"}, {"p": "Q'", "x": ""}]}, {"x": 170, "y": 115, "w": 70, "h": 80, "title": "B", "L": [{"p": "J", "x": "x′"}, {"p": "K", "x": "A ⊕ x"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "B"}, {"p": "Q'", "x": ""}]}]})}`,
  input: {kind: "text", accept: ["10"], label: "A⁺B⁺", placeholder: "2 bits"},
  steps: [
   [`Evaluate J and K`, ``,
    `<p>J<sub>A</sub> = 0, K<sub>A</sub> = 0; J<sub>B</sub> = 0, K<sub>B</sub> = 0</p>`],
   [`Apply the JK rule`, `00 hold, 01 reset, 10 set, 11 toggle (or Q⁺ = JQ′ + K′Q).`,
    `<p>A: 1 → 1; B: 0 → 0</p>`],
   [`Answer`, ``,
    `<p><b>A⁺B⁺ = 10</b></p>`]
  ],
  answer: `<b>A⁺B⁺ = 10</b>`
 },
 {
  variantOf: "L19-13",
  question: `<p>Starting in AB = 01, the input x = 1, 0, 1, 1 is applied on four clock edges. Give the state after each edge.</p>${ENES246.block({"alt": "T flip-flops A and B: TA = Bx, TB = x, output y = AB", "w": 360, "h": 210, "boxes": [{"x": 150, "y": 10, "w": 70, "h": 80, "title": "A", "L": [{"p": "T", "x": "Bx"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "A"}, {"p": "Q'", "x": ""}]}, {"x": 150, "y": 115, "w": 70, "h": 80, "title": "B", "L": [{"p": "T", "x": "x"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": "B"}, {"p": "Q'", "x": ""}]}], "text": [[300, 195, "y = AB", "m"]]})}`,
  input: {kind: "text", accept: ["10 10 11 00", "10101100"], label: "States after edges 1–4", placeholder: "AB AB AB AB"},
  steps: [
   [`State equations`, `Q⁺ = T ⊕ Q.`,
    `<p>A⁺ = A ⊕ Bx; B⁺ = B ⊕ x</p>`],
   [`Trace`, ``,
    `<p>01 → 10 → 10 → 11 → 00</p>`],
   [`What it does`, `With x = 1 it counts 00, 01, 10, 11; x = 0 holds.`,
    `<p><b>10 10 11 00</b></p>`]
  ],
  answer: `<b>10 10 11 00</b>`
 },
 {
  variantOf: "L19-14",
  question: `<p>A positive-edge D flip-flop with active-low asynchronous clear starts at Q = 0. Give Q in each interval.</p><div class="ckt-row">${ENES246.block({"alt": "D flip-flop with active-low asynchronous clear CLR′", "w": 220, "h": 140, "boxes": [{"x": 70, "y": 15, "w": 70, "h": 80, "title": "", "L": [{"p": "D", "x": "D"}, {"p": "", "clk": true, "x": "clk"}], "R": [{"p": "Q", "x": ""}, {"p": "Q'", "x": ""}], "B": [{"p": "CLR", "bub": true, "x": "CLR′"}]}]})}${ENES246.timing({"alt": "clk = 0011001100110011, D = 0011111111110000, CLR′ = 1111111111100111; Q to find", "signals": [{"name": "clk", "v": "0011001100110011"}, {"name": "D", "v": "0011111111110000"}, {"name": "CLR′", "v": "1111111111100111"}, {"name": "Q", "v": "????????????????"}], "unit": 22})}</div>`,
  input: {kind: "text", accept: ["0000001111100000"], label: "Q", placeholder: "16 bits"},
  steps: [
   [`Clear wins at once`, `CLR′ = 0 forces Q = 0 immediately, without the clock, and holds it there.`,
    ``],
   [`Otherwise sample at rising edges`, ``,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th><th>16</th></tr><tr><td>clk</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>D</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>CLR′</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>Q</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>0000001111100000</b></p>`]
  ],
  answer: `<b>Q = 0000001111100000</b>`
 }
]);

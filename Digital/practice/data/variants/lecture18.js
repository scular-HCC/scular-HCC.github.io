/* Lecture 18, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(18, [
 {
  variantOf: "L18-8",
  question: `<p>The NOR latch starts with Q = 0. Apply the SR inputs in the table one step at a time. Give Q after each step as a 5-bit string.</p><div class="ckt-row">${ENES246.block({"alt": "NOR SR latch: R into the upper NOR (output Q), S into the lower NOR (output Q′), outputs cross-coupled", "w": 340, "h": 200, "boxes": [], "wires": [[224, 50, 300, 50], [224, 150, 300, 150], [236, 50, 236, 85, 140, 85, 140, 143.3, 172, 143.3], [236, 150, 236, 115, 130, 115, 130, 56.7, 172, 56.7], [60, 43.3, 172, 43.3], [60, 156.7, 172, 156.7]], "gates": [{"id": "g1", "t": "NOR", "in": ["", ""], "x": 170, "y": 50}, {"id": "g2", "t": "NOR", "in": ["", ""], "x": 170, "y": 150}], "text": [[306, 50, "Q", "s"], [306, 150, "Q'", "s"], [54, 43.3, "R", "e"], [54, 156.7, "S", "e"]], "dots": [[236, 50], [236, 150]]})}<table><tr><th>step</th><th>S</th><th>R</th></tr><tr><td>1</td><td>1</td><td>0</td></tr><tr><td>2</td><td>1</td><td>0</td></tr><tr><td>3</td><td>0</td><td>0</td></tr><tr><td>4</td><td>0</td><td>1</td></tr><tr><td>5</td><td>0</td><td>0</td></tr></table></div>`,
  input: {kind: "text", accept: ["11100"], label: "Q after steps 1–5", placeholder: "5 bits"},
  steps: [
   [`Rules`, `S = 1 sets, R = 1 resets, 00 holds (active high).`,
    `<p>11 is forbidden.</p>`],
   [`Trace`, ``,
    `<table><tr><th>S</th><th>R</th><th>Q</th><th>Q′</th><th>action</th></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>set</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>set</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td><td>hold</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>reset</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td><td>hold</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>11100</b></p>`]
  ],
  answer: `<b>Q = 11100</b>`
 },
 {
  variantOf: "L18-9",
  question: `<p>The NAND latch starts with Q = 0. Apply S′R′ as listed. Give Q after each step as a 5-bit string.</p><div class="ckt-row">${ENES246.block({"alt": "NAND latch: S′ into the upper NAND (output Q), R′ into the lower NAND (output Q′), outputs cross-coupled", "w": 340, "h": 200, "boxes": [], "wires": [[224, 50, 300, 50], [224, 150, 300, 150], [236, 50, 236, 85, 140, 85, 140, 143.3, 172, 143.3], [236, 150, 236, 115, 130, 115, 130, 56.7, 172, 56.7], [60, 43.3, 172, 43.3], [60, 156.7, 172, 156.7]], "gates": [{"id": "g1", "t": "NAND", "in": ["", ""], "x": 170, "y": 50}, {"id": "g2", "t": "NAND", "in": ["", ""], "x": 170, "y": 150}], "text": [[306, 50, "Q", "s"], [306, 150, "Q'", "s"], [54, 43.3, "S'", "e"], [54, 156.7, "R'", "e"]], "dots": [[236, 50], [236, 150]]})}<table><tr><th>step</th><th>S′</th><th>R′</th></tr><tr><td>1</td><td>0</td><td>1</td></tr><tr><td>2</td><td>1</td><td>1</td></tr><tr><td>3</td><td>1</td><td>1</td></tr><tr><td>4</td><td>1</td><td>0</td></tr><tr><td>5</td><td>0</td><td>1</td></tr></table></div>`,
  input: {kind: "text", accept: ["11101"], label: "Q after steps 1–5", placeholder: "5 bits"},
  steps: [
   [`Rules`, `Inputs are active low: S′ = 0 sets, R′ = 0 resets, 11 holds.`,
    `<p>00 is forbidden.</p>`],
   [`Trace`, ``,
    `<table><tr><th>S′</th><th>R′</th><th>Q</th><th>Q′</th><th>action</th></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td><td>set</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>hold</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>hold</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>reset</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td><td>set</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>11101</b></p>`]
  ],
  answer: `<b>Q = 11101</b>`
 },
 {
  variantOf: "L18-10",
  question: `<p>For this NOR latch, which input is forbidden, and what happens?</p>${ENES246.block({"alt": "Cross-coupled NOR latch", "w": 340, "h": 200, "boxes": [], "wires": [[224, 50, 300, 50], [224, 150, 300, 150], [236, 50, 236, 85, 140, 85, 140, 143.3, 172, 143.3], [236, 150, 236, 115, 130, 115, 130, 56.7, 172, 56.7], [60, 43.3, 172, 43.3], [60, 156.7, 172, 156.7]], "gates": [{"id": "g1", "t": "NOR", "in": ["", ""], "x": 170, "y": 50}, {"id": "g2", "t": "NOR", "in": ["", ""], "x": 170, "y": 150}], "text": [[306, 50, "Q", "s"], [306, 150, "Q'", "s"], [54, 43.3, "R", "e"], [54, 156.7, "S", "e"]], "dots": [[236, 50], [236, 150]]})}`,
  choices: [`SR = 00: Q = Q′ = 1, and the latch holds`, `SR = 11: Q = Q′ = 1, and the latch sets`, `SR = 11: the latch toggles`, `SR = 11: Q = Q′ = 0, and the next state is unpredictable when both return to 0`],
  correct: ["D"],
  steps: [
   [`Drive both inputs active`, `Both gates are forced: a NOR with an input at 1 outputs 0.`,
    `<p>Q = Q′ = 0: the outputs are no longer complements.</p>`],
   [`Release`, `When both inputs go inactive together, the gates race.`,
    `<p><b>SR = 11: Q = Q′ = 0, and the next state is unpredictable when both return to 0</b></p>`]
  ],
  answer: `<b>SR = 11: Q = Q′ = 0, and the next state is unpredictable when both return to 0</b>`
 },
 {
  variantOf: "L18-11",
  question: `<p>A D latch starts with Q = 0. Give Q in each of the 16 intervals as a bit string.</p>${ENES246.timing({"alt": "En = 1100001111000011, D = 0011100110011010; Q to find; Q starts at 0", "signals": [{"name": "En", "v": "1100001111000011"}, {"name": "D", "v": "0011100110011010"}, {"name": "Q", "v": "????????????????"}], "unit": 24})}`,
  input: {kind: "text", accept: ["0000000110000010"], label: "Q", placeholder: "16 bits"},
  steps: [
   [`Rule`, `En = 1: Q follows D (transparent). En = 0: Q holds.`,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th><th>16</th></tr><tr><td>En</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>D</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td></tr></table>`],
   [`Trace`, `While En = 0, changes of D are ignored.`,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th><th>16</th></tr><tr><td>Q</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>0000000110000010</b></p>`]
  ],
  answer: `<b>Q = 0000000110000010</b>`
 },
 {
  variantOf: "L18-12",
  question: `<p>The SR latch with control input starts with Q = 0 (S = R = 1 never occurs while En = 1). Give Q in each interval.</p><div class="ckt-row">${ENES246.block({"alt": "SR latch with control input: S and R pass NAND gates enabled by En into a NAND latch", "w": 340, "h": 200, "boxes": [], "wires": [[224, 50, 300, 50], [224, 150, 300, 150], [236, 50, 236, 85, 140, 85, 140, 143.3, 172, 143.3], [236, 150, 236, 115, 130, 115, 130, 56.7, 172, 56.7], [124, 43.3, 172, 43.3], [124, 156.7, 172, 156.7], [30, 30, 72, 30], [30, 170, 72, 170], [34, 100, 50, 100, 50, 56.7, 72, 56.7], [50, 100, 50, 143.3, 72, 143.3]], "gates": [{"id": "g1", "t": "NAND", "in": ["", ""], "x": 170, "y": 50}, {"id": "g2", "t": "NAND", "in": ["", ""], "x": 170, "y": 150}, {"id": "a1", "t": "NAND", "in": ["", ""], "x": 70, "y": 43.3}, {"id": "a2", "t": "NAND", "in": ["", ""], "x": 70, "y": 156.7}], "text": [[306, 50, "Q", "s"], [306, 150, "Q'", "s"], [24, 30, "S", "e"], [24, 170, "R", "e"], [30, 100, "En", "e"]], "dots": [[236, 50], [236, 150], [50, 100]]})}${ENES246.timing({"alt": "En = 110011100110, S = 100000110000, R = 001100000110; Q to find; Q starts at 0", "signals": [{"name": "En", "v": "110011100110"}, {"name": "S", "v": "100000110000"}, {"name": "R", "v": "001100000110"}, {"name": "Q", "v": "????????????"}], "unit": 22})}</div>`,
  input: {kind: "text", accept: ["111111111000"], label: "Q", placeholder: "12 bits"},
  steps: [
   [`Rule`, `En = 0: hold. En = 1: S sets, R resets, SR = 00 holds.`,
    ``],
   [`Trace`, ``,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr><tr><td>En</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>S</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>R</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>Q</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr></table>`],
   [`Answer`, ``,
    `<p><b>111111111000</b></p>`]
  ],
  answer: `<b>Q = 111111111000</b>`
 },
 {
  variantOf: "L18-13",
  question: `<p>What does this graphic symbol represent?</p>${ENES246.block({"alt": "Latch symbol: a rectangle with inputs on the left and Q, Q′ on the right", "w": 300, "h": 140, "boxes": [{"x": 110, "y": 20, "w": 80, "h": 100, "L": [{"p": "D", "x": "D"}, {"p": "En", "x": "En"}], "R": [{"p": "Q", "x": "Q"}, {"p": "Q'", "x": "Q′"}]}]})}`,
  choices: [`D flip-flop: Q copies D on the rising edge only`, `D latch: Q follows D while En = 1 and holds while En = 0`, `SR latch with control: D is the set input`, `D latch: Q follows D while En = 0 and holds while En = 1`],
  correct: ["B"],
  steps: [
   [`Read the inputs`, `A bubble marks an active-low input; no clock triangle means a latch, not a flip-flop.`,
    ``],
   [`Answer`, ``,
    `<p><b>D latch: Q follows D while En = 1 and holds while En = 0</b></p>`]
  ],
  answer: `<b>D latch: Q follows D while En = 1 and holds while En = 0</b>`
 },
 {
  variantOf: "L18-14",
  question: `<p>With the NAND latch below at S′R′ = 11, Q may be 0 or 1. What determines which?</p>${ENES246.block({"alt": "Cross-coupled NAND latch", "w": 340, "h": 200, "boxes": [], "wires": [[224, 50, 300, 50], [224, 150, 300, 150], [236, 50, 236, 85, 140, 85, 140, 143.3, 172, 143.3], [236, 150, 236, 115, 130, 115, 130, 56.7, 172, 56.7], [60, 43.3, 172, 43.3], [60, 156.7, 172, 156.7]], "gates": [{"id": "g1", "t": "NAND", "in": ["", ""], "x": 170, "y": 50}, {"id": "g2", "t": "NAND", "in": ["", ""], "x": 170, "y": 150}], "text": [[306, 50, "Q", "s"], [306, 150, "Q'", "s"], [54, 43.3, "S'", "e"], [54, 156.7, "R'", "e"]], "dots": [[236, 50], [236, 150]]})}`,
  choices: [`the last input that set or reset it: the feedback stores the state`, `nothing: the output is 0 whenever the inputs are inactive`, `the gate delays: the faster gate wins`, `the power-up value only; later inputs cannot change it`],
  correct: ["A"],
  steps: [
   [`Feedback`, `Each output feeds the other gate's input.`,
    `<p>At S′R′ = 11 both states Q = 0 and Q = 1 are stable.</p>`],
   [`Sequential`, `The output depends on past inputs as well as present ones.`,
    `<p><b>the last input that set or reset it: the feedback stores the state</b></p>`]
  ],
  answer: `<b>the last input that set or reset it: the feedback stores the state</b>`
 }
]);

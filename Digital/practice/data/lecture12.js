/* Lecture 12 practice problems: Decoders and Encoders (Mano & Ciletti §4.9–4.10, 4.12). */
ENES246.addQuestions(12, [
 {
  topic: `3-to-8 decoder with enable`, ref: `Lecture 12 §4.9 — Example 1, a 3-to-8 decoder; enable and active-low outputs`, slide: 6, difficulty: 1,
  question: `<p>A 3-to-8 decoder has active-HIGH outputs D<sub>0</sub>…D<sub>7</sub> and an active-HIGH enable E. With E = 1 and inputs xyz = 101, which output is 1? What happens if E = 0?</p>`,
  choices: [`D<sub>2</sub>; with E = 0 all outputs are 0`, `D<sub>5</sub>; with E = 0 all outputs are 1`, `D<sub>5</sub>; with E = 0 all outputs are 0`, `D<sub>5</sub>; with E = 0 D<sub>5</sub> stays 1`],
  correct: ["C"],
  steps: [
   [`Decode`, `A decoder raises exactly the output whose number equals the input.`, `<p>101<sub>2</sub> = 5 → D<sub>5</sub> = 1</p>`],
   [`Disable`, `Each output is AND-ed with E.`, `<p>E = 0 → every output is 0.</p>`],
   [`Active-low version`, `For a 74138-style decoder the selected output goes LOW instead.`, `<p>There, the selected output is 0 and disabled outputs are all 1.</p>`]
  ],
  answer: `<b>D<sub>5</sub></b>; E = 0 forces all outputs to 0`
 },
 {
  topic: `Decoder expansion`, ref: `Lecture 12 §4.9 — Example 2, decoder expansion`, slide: 7, difficulty: 2,
  question: `<p>A 4-to-16 decoder is built from two 3-to-8 decoders with enables. Input w (MSB) controls the enables. For wxyz = 1011, which decoder is enabled and which output is active?</p>`,
  choices: [`Both decoders; outputs 3 and 11`, `The lower decoder; its output 3`, `The upper decoder; its output 11`, `The upper decoder (w = 1); its output 3, which is D<sub>11</sub>`],
  correct: ["D"],
  steps: [
   [`Enable logic`, `Lower decoder enabled by w′, upper by w.`, `<p>w = 1 → upper decoder (D<sub>8</sub>…D<sub>15</sub>).</p>`],
   [`Inside the decoder`, `The lower 3 bits xyz select the output.`, `<p>xyz = 011 = 3 → output 3 of the upper decoder.</p>`],
   [`Overall`, `Upper output k is D<sub>8+k</sub>.`, `<p>8 + 3 = 11 = 1011<sub>2</sub> ✔</p>`]
  ],
  answer: `<b>Upper decoder, output 3 = D<sub>11</sub></b>`
 },
 {
  topic: `Full adder from a decoder`, ref: `Lecture 12 §4.9 — Example 3, full adder from a decoder`, slide: 10, difficulty: 2,
  question: `<p>A full adder is built from a 3-to-8 decoder (inputs x, y, z) and two OR gates. Which decoder outputs feed the OR gate for the carry C?</p>`,
  choices: [`D<sub>3</sub>, D<sub>5</sub>, D<sub>6</sub>, D<sub>7</sub>`, `D<sub>1</sub>, D<sub>2</sub>, D<sub>4</sub>, D<sub>7</sub>`, `D<sub>0</sub>, D<sub>3</sub>, D<sub>5</sub>, D<sub>6</sub>`, `D<sub>4</sub>, D<sub>5</sub>, D<sub>6</sub>, D<sub>7</sub>`],
  correct: ["A"],
  steps: [
   [`Minterms of S and C`, `S = 1 for an odd number of 1s; C = 1 for two or more 1s.`, `<p>S = Σm(1, 2, 4, 7); C = Σm(3, 5, 6, 7)</p>`],
   [`Decoder gives minterms`, `Output D<sub>i</sub> is minterm m<sub>i</sub>.`, `<p>OR the outputs listed for each function.</p>`],
   [`Carry`, ``, `<p>C = D<sub>3</sub> + D<sub>5</sub> + D<sub>6</sub> + D<sub>7</sub>; S uses D<sub>1</sub>, D<sub>2</sub>, D<sub>4</sub>, D<sub>7</sub>.</p>`]
  ],
  answer: `<b>D<sub>3</sub>, D<sub>5</sub>, D<sub>6</sub>, D<sub>7</sub></b>`
 },
 {
  topic: `Functions on an active-low decoder`, ref: `Lecture 12 §4.9 — any function from a decoder`, slide: 9, difficulty: 3,
  question: `<p>A 3-to-8 decoder has <b>active-LOW</b> outputs. You want F = Σm(1, 4, 6). Which gate, fed by which outputs, gives F?</p>`,
  choices: [`An OR gate fed by outputs 1, 4, 6`, `A NAND gate fed by outputs 1, 4, 6`, `A NOR gate fed by outputs 1, 4, 6`, `An OR gate fed by outputs 0, 2, 3, 5, 7`],
  correct: ["B"],
  steps: [
   [`Active-low outputs`, `Output i is 0 when the input is i; it equals m<sub>i</sub>′.`, `<p>Outputs 1, 4, 6 carry m<sub>1</sub>′, m<sub>4</sub>′, m<sub>6</sub>′.</p>`],
   [`DeMorgan`, `m<sub>1</sub> + m<sub>4</sub> + m<sub>6</sub> = (m<sub>1</sub>′ m<sub>4</sub>′ m<sub>6</sub>′)′.`, `<p>That is a NAND of the three active-low outputs.</p>`],
   [`Why not OR?`, `An OR of active-low outputs is 1 unless ALL its inputs are 0, and only one output is ever 0.`, `<p>OR of outputs 1, 4, 6 gives (m<sub>1</sub>m<sub>4</sub>m<sub>6</sub>)′ = 1 always; a NOR gives 0 always. Active-low outputs need a NAND.</p>`]
  ],
  answer: `<b>NAND of outputs 1, 4, 6</b>`
 },
 {
  topic: `4-input priority encoder`, ref: `Lecture 12 §4.10 — Example 4, a priority encoder`, slide: 14, difficulty: 2,
  question: `<p>A 4-input priority encoder gives D<sub>3</sub> the highest priority. Inputs D<sub>3</sub>D<sub>2</sub>D<sub>1</sub>D<sub>0</sub> = 0110. What are the outputs x, y and the valid bit V?</p>`,
  input: { kind: "text", accept: ["101", "x=1y=0v=1", "xy=10v=1"], label: "x y V", placeholder: "x y V", help: "Type the three bits x y V, e.g. 0 1 1." },
  steps: [
   [`Highest active input`, `Scan from D<sub>3</sub> down.`, `<p>D<sub>3</sub> = 0, D<sub>2</sub> = 1 → D<sub>2</sub> wins; D<sub>1</sub> is ignored.</p>`],
   [`Encode`, `xy is the index in binary.`, `<p>2 = 10 → x = 1, y = 0</p>`],
   [`Valid bit`, `V = 1 when any input is 1.`, `<p>V = D<sub>0</sub> + D<sub>1</sub> + D<sub>2</sub> + D<sub>3</sub> = 1. Equations: x = D<sub>2</sub> + D<sub>3</sub>, y = D<sub>3</sub> + D<sub>1</sub>D<sub>2</sub>′.</p>`]
  ],
  answer: `<b>x = 1, y = 0, V = 1</b>`
 },
 {
  topic: `Priority encoder equation for y`, ref: `Lecture 12 §4.10 — Example 4, step by step`, slide: 15, difficulty: 3,
  question: `<p>For the 4-input priority encoder (D<sub>3</sub> highest), find the minimal SOP for output <b>y</b> in terms of D<sub>3</sub>, D<sub>2</sub>, D<sub>1</sub>, D<sub>0</sub>.</p>`,
  input: { kind: "expr", vars: "ABCD", m: [2, 3, 8, 9, 10, 11, 12, 13, 14, 15], lits: 3, label: "y (type D3 as A, D2 as B, D1 as C, D0 as D)" },
  steps: [
   [`When is y = 1?`, `y = 1 for index 1 or 3.`, `<p>Index 3: D<sub>3</sub> = 1 (anything else). Index 1: D<sub>3</sub> = D<sub>2</sub> = 0, D<sub>1</sub> = 1.</p>`],
   [`Map`, `With A = D<sub>3</sub>, B = D<sub>2</sub>, C = D<sub>1</sub>, D = D<sub>0</sub>: 1s at 8–15 and at 0010, 0011.`, `<p>A covers 8–15; minterms 2, 3 with 10, 11 give B′C.</p>`],
   [`Write y`, ``, `<p>y = D<sub>3</sub> + D<sub>2</sub>′D<sub>1</sub> (A + B′C)</p>`]
  ],
  answer: `<b>y = D<sub>3</sub> + D<sub>2</sub>′D<sub>1</sub></b>`
 },
 {
  topic: `Plain encoder ambiguity`, ref: `Lecture 12 §4.10 — encoders`, slide: 13, difficulty: 2,
  question: `<p>An 8-to-3 (octal-to-binary) encoder <i>without</i> priority uses x = D<sub>4</sub>+D<sub>5</sub>+D<sub>6</sub>+D<sub>7</sub>, y = D<sub>2</sub>+D<sub>3</sub>+D<sub>6</sub>+D<sub>7</sub>, z = D<sub>1</sub>+D<sub>3</sub>+D<sub>5</sub>+D<sub>7</sub>. If D<sub>3</sub> and D<sub>6</sub> are both 1, what does it output?</p>`,
  input: { kind: "text", accept: ["111"], label: "xyz", placeholder: "xyz" },
  steps: [
   [`Evaluate x`, `D<sub>6</sub> = 1.`, `<p>x = 1</p>`],
   [`Evaluate y and z`, `D<sub>3</sub> and D<sub>6</sub> both appear in y; D<sub>3</sub> is in z.`, `<p>y = 1, z = 1</p>`],
   [`Problem`, `111 means input 7, which is not active.`, `<p>Output 111 is wrong for both inputs: this is why priority encoders exist.</p>`]
  ],
  answer: `<b>111</b> (incorrect — neither 3 nor 6)`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `2-to-4 decoder with enable`, ref: `Lecture 12 §4.9 — enable and active-low outputs`, slide: 5, difficulty: 1,
  question: `<p>The decoder has an active-low enable and active-low outputs. With the inputs shown, give the outputs D0 D1 D2 D3 as four bits.</p>${ENES246.block({"alt": "2-to-4 decoder with active-low enable E = 0, inputs A1A0 = 10, active-low outputs D0–D3", "w": 350, "h": 154, "boxes": [{"x": 110, "y": 10, "w": 130, "h": 134, "title": "2-to-4", "sub": "decoder", "L": [{"p": "A_1", "x": "1"}, {"p": "A_0", "x": "0"}, {"p": "E", "x": "0", "bub": true}], "R": [{"p": "D_0", "bub": true, "x": ""}, {"p": "D_1", "bub": true, "x": ""}, {"p": "D_2", "bub": true, "x": ""}, {"p": "D_3", "bub": true, "x": ""}]}]})}`,
  input: {kind: "text", accept: ["1101"], label: "D0 D1 D2 D3", placeholder: "4 bits"},
  steps: [
   [`Is it enabled?`, `A bubble on E means it is enabled when E = 0.`,
    `<p>E = 0: enabled</p>`],
   [`Which output is active?`, `The selected output goes LOW; the rest stay HIGH.`,
    `<p>A1A0 = 10 selects D2</p><p><b>1101</b></p>`]
  ],
  answer: `<b>D0 D1 D2 D3 = 1101</b>`
 },
 {
  topic: `Decoder expansion`, ref: `Lecture 12 §4.9 — Example 2, decoder expansion`, slide: 7, difficulty: 2,
  question: `<p>The two 3-to-8 decoders form a 4-to-16 decoder with input wxyz. For wxyz = <span class="mono">1101</span>, which output is active?</p>${ENES246.block({"alt": "Two 3-to-8 decoders share inputs x, y, z; w drives the active-low enable of the upper one and the active-high enable of the lower one", "w": 360, "h": 432, "boxes": [{"x": 120, "y": 10, "w": 130, "h": 196, "title": "3-to-8", "sub": "decoder", "L": [{"p": "A_2", "x": "x"}, {"p": "A_1", "x": "y"}, {"p": "A_0", "x": "z"}, {"p": "E", "x": "w", "bub": true}], "R": [{"p": "D_0", "bub": false, "x": "D_0"}, {"p": "D_1", "bub": false, "x": "D_1"}, {"p": "D_2", "bub": false, "x": "D_2"}, {"p": "D_3", "bub": false, "x": "D_3"}, {"p": "D_4", "bub": false, "x": "D_4"}, {"p": "D_5", "bub": false, "x": "D_5"}, {"p": "D_6", "bub": false, "x": "D_6"}, {"p": "D_7", "bub": false, "x": "D_7"}]}, {"x": 120, "y": 226, "w": 130, "h": 196, "title": "3-to-8", "sub": "decoder", "L": [{"p": "A_2", "x": "x"}, {"p": "A_1", "x": "y"}, {"p": "A_0", "x": "z"}, {"p": "E", "x": "w", "bub": false}], "R": [{"p": "D_0", "bub": false, "x": "D_8"}, {"p": "D_1", "bub": false, "x": "D_9"}, {"p": "D_2", "bub": false, "x": "D_10"}, {"p": "D_3", "bub": false, "x": "D_11"}, {"p": "D_4", "bub": false, "x": "D_12"}, {"p": "D_5", "bub": false, "x": "D_13"}, {"p": "D_6", "bub": false, "x": "D_14"}, {"p": "D_7", "bub": false, "x": "D_15"}]}]})}`,
  choices: [`the upper decoder, its output 5 (overall D5)`, `the lower decoder, its output 2`, `both decoders, output 5`, `the lower decoder, its output 5 (overall D13)`],
  correct: ["D"],
  steps: [
   [`w picks the decoder`, `w = 0 enables the upper decoder (bubble), w = 1 the lower one.`,
    `<p>w = 1: the lower decoder</p>`],
   [`xyz picks the output`, ``,
    `<p>xyz = 101 = 5 → <b>D13</b></p>`]
  ],
  answer: `<b>the lower decoder, its output 5 (overall D13)</b>`
 },
 {
  topic: `Functions from a decoder and OR gates`, ref: `Lecture 12 §4.9 — Your turn 1, two functions`, slide: 11, difficulty: 2,
  question: `<p>Read F2 from the decoder circuit and give it as a minimal sum of products.</p>${ENES246.block({"alt": "3-to-8 decoder with inputs x, y, z; outputs D1, D2, D6 go to OR gate F1 and D0, D5, D7 to OR gate F2", "w": 440, "h": 226, "boxes": [{"x": 40, "y": 10, "w": 130, "h": 196, "title": "3-to-8", "sub": "decoder", "L": [{"p": "A_2", "x": "x"}, {"p": "A_1", "x": "y"}, {"p": "A_0", "x": "z"}], "R": [{"p": "D_0", "bub": false, "x": ""}, {"p": "D_1", "bub": false, "x": ""}, {"p": "D_2", "bub": false, "x": ""}, {"p": "D_3", "bub": false, "x": ""}, {"p": "D_4", "bub": false, "x": ""}, {"p": "D_5", "bub": false, "x": ""}, {"p": "D_6", "bub": false, "x": ""}, {"p": "D_7", "bub": false, "x": ""}]}], "wires": [[196, 53.55555555555556, 216, 53.55555555555556, 216, 45.0, 334, 45.0], [196, 75.33333333333333, 223, 75.33333333333333, 223, 60.0, 334, 60.0], [196, 162.44444444444446, 230, 162.44444444444446, 230, 75.0, 334, 75.0], [196, 31.77777777777778, 246, 31.77777777777778, 246, 141.0, 334, 141.0], [196, 140.66666666666666, 253, 140.66666666666666, 253, 156.0, 334, 156.0], [196, 184.22222222222223, 260, 184.22222222222223, 260, 171.0, 334, 171.0]], "gates": [{"id": "g", "in": ["", "", ""], "x": 330, "y": 60, "t": "OR"}, {"id": "g", "in": ["", "", ""], "x": 330, "y": 156, "t": "OR"}], "text": [[390.0, 60, "F1", "s"], [390.0, 156, "F2", "s"]]})}`,
  input: {kind: "expr", vars: "xyz", m: [0, 5, 7], label: "F2 =", lits: 5},
  steps: [
   [`Each decoder output is a minterm`, `D<sub>j</sub> = m<sub>j</sub>; the OR gate sums the minterms wired to it.`,
    `<p>F2 = Σm(0, 5, 7), F1 = Σm(1, 2, 6)</p>`],
   [`Simplify`, ``,
    `${ENES246.kmap("xyz", [0, 5, 7], [])}<p><b>F2 = xz + x′y′z′</b></p>`]
  ],
  answer: `<b>F2 = xz + x′y′z′</b>`
 },
 {
  topic: `Active-low decoder with a NAND gate`, ref: `Lecture 12 §4.9 — any function from a decoder`, slide: 9, difficulty: 2,
  question: `<p>The decoder outputs are active-low. List the minterms of F.</p>${ENES246.block({"alt": "3-to-8 decoder with active-low outputs; D1, D3, D4 feed a NAND gate whose output is F", "w": 420, "h": 226, "boxes": [{"x": 40, "y": 10, "w": 130, "h": 196, "title": "3-to-8", "sub": "decoder", "L": [{"p": "A_2", "x": "x"}, {"p": "A_1", "x": "y"}, {"p": "A_0", "x": "z"}], "R": [{"p": "D_0", "bub": true, "x": ""}, {"p": "D_1", "bub": true, "x": ""}, {"p": "D_2", "bub": true, "x": ""}, {"p": "D_3", "bub": true, "x": ""}, {"p": "D_4", "bub": true, "x": ""}, {"p": "D_5", "bub": true, "x": ""}, {"p": "D_6", "bub": true, "x": ""}, {"p": "D_7", "bub": true, "x": ""}]}], "wires": [[196, 53.55555555555556, 236, 53.55555555555556, 236, 83.0, 324, 83.0], [196, 97.11111111111111, 243, 97.11111111111111, 243, 98.0, 324, 98.0], [196, 118.88888888888889, 250, 118.88888888888889, 250, 113.0, 324, 113.0]], "gates": [{"id": "g", "in": ["", "", ""], "x": 320, "y": 98.0, "t": "NAND"}], "text": [[388.0, 98.0, "F", "s"]]})}`,
  input: {kind: "text", accept: ["1, 3, 4", "Σm(1, 3, 4)", "(1, 3, 4)", "Σ(1, 3, 4)"], label: "Minterms of F", placeholder: "e.g. 1, 3"},
  steps: [
   [`Active-low outputs`, `Each output is the complement of its minterm: D<sub>j</sub> = m<sub>j</sub>′.`,
    `<p>An output is 0 only when its minterm is selected.</p>`],
   [`The gate`, `NAND of complements = OR of the minterms (DeMorgan); AND of complements = NOR = F′ of those minterms.`,
    `<p>NAND: F = m1 + m3 + m4</p><p><b>F = Σm(1, 3, 4)</b></p>`]
  ],
  answer: `<b>F = Σm(1, 3, 4)</b>`
 },
 {
  topic: `Priority encoder outputs`, ref: `Lecture 12 §4.10 — Example 4, a priority encoder`, slide: 14, difficulty: 1,
  question: `<p>In this priority encoder D3 has the highest priority. Give the outputs xyV for the inputs shown (D0 to D3 from top).</p>${ENES246.block({"alt": "4-input priority encoder with inputs D0..D3 = 0, 1, 1, 0; outputs x, y, V", "w": 300, "h": 150, "boxes": [{"x": 110, "y": 10, "w": 120, "h": 130, "title": "priority", "sub": "encoder", "L": [{"p": "D_0", "x": "0"}, {"p": "D_1", "x": "1"}, {"p": "D_2", "x": "1"}, {"p": "D_3", "x": "0"}], "R": [{"p": "x"}, {"p": "y"}, {"p": "V"}]}]})}`,
  input: {kind: "text", accept: ["101", "101"], label: "xyV", placeholder: "3 bits"},
  steps: [
   [`Find the winning input`, `Scan from the highest priority down; the first 1 wins.`,
    `<p>Highest-priority active input: D2</p>`],
   [`Encode`, `xy = its number; V = 1 means at least one input is active.`,
    `<p><b>xyV = 101</b></p>`]
  ],
  answer: `<b>xyV = 101</b>`
 },
 {
  topic: `Priority encoder equation`, ref: `Lecture 12 §4.10 — Your turn 2, reverse priority: step by step`, slide: 16, difficulty: 3,
  question: `<p>In this encoder D0 has the highest priority. With D0 = A, D1 = B, D2 = C, D3 = D, find a minimal SOP for output <b>x</b> (treat the all-zero input as x = 0).</p>${ENES246.block({"alt": "Reverse-priority encoder: inputs D0=A, D1=B, D2=C, D3=D; D0 has the highest priority", "w": 300, "h": 150, "boxes": [{"x": 110, "y": 10, "w": 120, "h": 130, "title": "reverse", "sub": "priority", "L": [{"p": "D_0", "x": "A"}, {"p": "D_1", "x": "B"}, {"p": "D_2", "x": "C"}, {"p": "D_3", "x": "D"}], "R": [{"p": "x"}, {"p": "y"}, {"p": "V"}]}]})}`,
  input: {kind: "expr", vars: "ABCD", m: [1, 2, 3], label: "x =", lits: 6},
  steps: [
   [`When is the output 1?`, `x is a bit of the number of the winning input.`,
    `<p>x = 1 when the winner is D2 or D3</p>`],
   [`Map`, ``,
    `${ENES246.kmap("ABCD", [1, 2, 3], [])}`],
   [`Simplify`, ``,
    `<p><b>x = A′B′C + A′B′D</b></p>`]
  ],
  answer: `<b>x = A′B′C + A′B′D</b>`
 },
 {
  topic: `A decoder in Verilog`, ref: `Lecture 12 §4.9 — a decoder in Verilog`, slide: 19, difficulty: 1,
  question: `<p>For the module below with A = 10 and E = 1, what is D[3:0]?</p><pre class="pp-code">module dec2x4 (input [1:0] A, input E, output [3:0] D);
  assign D = E ? (4'b0001 << A) : 4'b0000;
endmodule</pre>${ENES246.block({"alt": "2-to-4 decoder described by the Verilog module", "w": 350, "h": 154, "boxes": [{"x": 110, "y": 10, "w": 130, "h": 134, "title": "2-to-4", "sub": "decoder", "L": [{"p": "A_1", "x": "1"}, {"p": "A_0", "x": "0"}, {"p": "E", "x": "1", "bub": false}], "R": [{"p": "D_0", "bub": false, "x": ""}, {"p": "D_1", "bub": false, "x": ""}, {"p": "D_2", "bub": false, "x": ""}, {"p": "D_3", "bub": false, "x": ""}]}]})}`,
  input: {kind: "text", accept: ["0100"], label: "D[3:0]", placeholder: "4 bits"},
  steps: [
   [`Enable`, `Read the conditional operator: condition ? value-if-true : value-if-false.`,
    `<p>E = 1: enabled</p>`],
   [`Shift`, `4'b0001 << A moves the 1 to bit A.`,
    `<p>D = <b>0100</b></p>`]
  ],
  answer: `<b>D = 0100</b>`
 }
]);

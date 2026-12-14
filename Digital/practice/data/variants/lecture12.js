/* Lecture 12, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(12, [
 {
  variantOf: "L12-8",
  question: `<p>The decoder has an active-low enable and active-low outputs. With the inputs shown, give the outputs D0 D1 D2 D3 as four bits.</p>${ENES246.block({"alt": "2-to-4 decoder with active-low enable E = 1, inputs A1A0 = 01, active-low outputs D0–D3", "w": 350, "h": 154, "boxes": [{"x": 110, "y": 10, "w": 130, "h": 134, "title": "2-to-4", "sub": "decoder", "L": [{"p": "A_1", "x": "0"}, {"p": "A_0", "x": "1"}, {"p": "E", "x": "1", "bub": true}], "R": [{"p": "D_0", "bub": true, "x": ""}, {"p": "D_1", "bub": true, "x": ""}, {"p": "D_2", "bub": true, "x": ""}, {"p": "D_3", "bub": true, "x": ""}]}]})}`,
  input: {kind: "text", accept: ["1111"], label: "D0 D1 D2 D3", placeholder: "4 bits"},
  steps: [
   [`Is it enabled?`, `A bubble on E means it is enabled when E = 0.`,
    `<p>E = 1: disabled, so every output is at its inactive level 1</p>`],
   [`Which output is active?`, `The selected output goes LOW; the rest stay HIGH.`,
    `<p>none</p><p><b>1111</b></p>`]
  ],
  answer: `<b>D0 D1 D2 D3 = 1111</b>`
 },
 {
  variantOf: "L12-9",
  question: `<p>The two 3-to-8 decoders form a 4-to-16 decoder with input wxyz. For wxyz = <span class="mono">0110</span>, which output is active?</p>${ENES246.block({"alt": "Two 3-to-8 decoders share inputs x, y, z; w drives the active-low enable of the upper one and the active-high enable of the lower one", "w": 360, "h": 432, "boxes": [{"x": 120, "y": 10, "w": 130, "h": 196, "title": "3-to-8", "sub": "decoder", "L": [{"p": "A_2", "x": "x"}, {"p": "A_1", "x": "y"}, {"p": "A_0", "x": "z"}, {"p": "E", "x": "w", "bub": true}], "R": [{"p": "D_0", "bub": false, "x": "D_0"}, {"p": "D_1", "bub": false, "x": "D_1"}, {"p": "D_2", "bub": false, "x": "D_2"}, {"p": "D_3", "bub": false, "x": "D_3"}, {"p": "D_4", "bub": false, "x": "D_4"}, {"p": "D_5", "bub": false, "x": "D_5"}, {"p": "D_6", "bub": false, "x": "D_6"}, {"p": "D_7", "bub": false, "x": "D_7"}]}, {"x": 120, "y": 226, "w": 130, "h": 196, "title": "3-to-8", "sub": "decoder", "L": [{"p": "A_2", "x": "x"}, {"p": "A_1", "x": "y"}, {"p": "A_0", "x": "z"}, {"p": "E", "x": "w", "bub": false}], "R": [{"p": "D_0", "bub": false, "x": "D_8"}, {"p": "D_1", "bub": false, "x": "D_9"}, {"p": "D_2", "bub": false, "x": "D_10"}, {"p": "D_3", "bub": false, "x": "D_11"}, {"p": "D_4", "bub": false, "x": "D_12"}, {"p": "D_5", "bub": false, "x": "D_13"}, {"p": "D_6", "bub": false, "x": "D_14"}, {"p": "D_7", "bub": false, "x": "D_15"}]}]})}`,
  choices: [`the lower decoder, its output 6 (overall D14)`, `the upper decoder, its output 6 (overall D6)`, `the upper decoder, its output 1`, `both decoders, output 6`],
  correct: ["B"],
  steps: [
   [`w picks the decoder`, `w = 0 enables the upper decoder (bubble), w = 1 the lower one.`,
    `<p>w = 0: the upper decoder</p>`],
   [`xyz picks the output`, ``,
    `<p>xyz = 110 = 6 → <b>D6</b></p>`]
  ],
  answer: `<b>the upper decoder, its output 6 (overall D6)</b>`
 },
 {
  variantOf: "L12-10",
  question: `<p>Read F2 from the decoder circuit and give it as a minimal sum of products.</p>${ENES246.block({"alt": "3-to-8 decoder with inputs x, y, z; outputs D0, D3, D4 go to OR gate F1 and D2, D5, D6, D7 to OR gate F2", "w": 440, "h": 226, "boxes": [{"x": 40, "y": 10, "w": 130, "h": 196, "title": "3-to-8", "sub": "decoder", "L": [{"p": "A_2", "x": "x"}, {"p": "A_1", "x": "y"}, {"p": "A_0", "x": "z"}], "R": [{"p": "D_0", "bub": false, "x": ""}, {"p": "D_1", "bub": false, "x": ""}, {"p": "D_2", "bub": false, "x": ""}, {"p": "D_3", "bub": false, "x": ""}, {"p": "D_4", "bub": false, "x": ""}, {"p": "D_5", "bub": false, "x": ""}, {"p": "D_6", "bub": false, "x": ""}, {"p": "D_7", "bub": false, "x": ""}]}], "wires": [[196, 31.77777777777778, 216, 31.77777777777778, 216, 45.0, 334, 45.0], [196, 97.11111111111111, 223, 97.11111111111111, 223, 60.0, 334, 60.0], [196, 118.88888888888889, 230, 118.88888888888889, 230, 75.0, 334, 75.0], [196, 75.33333333333333, 246, 75.33333333333333, 246, 132.6, 334, 132.6], [196, 140.66666666666666, 253, 140.66666666666666, 253, 148.2, 334, 148.2], [196, 162.44444444444446, 260, 162.44444444444446, 260, 163.8, 334, 163.8], [196, 184.22222222222223, 267, 184.22222222222223, 267, 179.4, 334, 179.4]], "gates": [{"id": "g", "in": ["", "", ""], "x": 330, "y": 60, "t": "OR"}, {"id": "g", "in": ["", "", "", ""], "x": 330, "y": 156, "t": "OR"}], "text": [[390.0, 60, "F1", "s"], [399.0, 156, "F2", "s"]]})}`,
  input: {kind: "expr", vars: "xyz", m: [2, 5, 6, 7], label: "F2 =", lits: 4},
  steps: [
   [`Each decoder output is a minterm`, `D<sub>j</sub> = m<sub>j</sub>; the OR gate sums the minterms wired to it.`,
    `<p>F2 = Σm(2, 5, 6, 7), F1 = Σm(0, 3, 4)</p>`],
   [`Simplify`, ``,
    `${ENES246.kmap("xyz", [2, 5, 6, 7], [])}<p><b>F2 = xz + yz′</b></p>`]
  ],
  answer: `<b>F2 = xz + yz′</b>`
 },
 {
  variantOf: "L12-11",
  question: `<p>The decoder outputs are active-low. List the minterms of F.</p>${ENES246.block({"alt": "3-to-8 decoder with active-low outputs; D0, D2, D5, D7 feed a AND gate whose output is F", "w": 420, "h": 226, "boxes": [{"x": 40, "y": 10, "w": 130, "h": 196, "title": "3-to-8", "sub": "decoder", "L": [{"p": "A_2", "x": "x"}, {"p": "A_1", "x": "y"}, {"p": "A_0", "x": "z"}], "R": [{"p": "D_0", "bub": true, "x": ""}, {"p": "D_1", "bub": true, "x": ""}, {"p": "D_2", "bub": true, "x": ""}, {"p": "D_3", "bub": true, "x": ""}, {"p": "D_4", "bub": true, "x": ""}, {"p": "D_5", "bub": true, "x": ""}, {"p": "D_6", "bub": true, "x": ""}, {"p": "D_7", "bub": true, "x": ""}]}], "wires": [[196, 31.77777777777778, 236, 31.77777777777778, 236, 74.6, 324, 74.6], [196, 75.33333333333333, 243, 75.33333333333333, 243, 90.2, 324, 90.2], [196, 140.66666666666666, 250, 140.66666666666666, 250, 105.8, 324, 105.8], [196, 184.22222222222223, 257, 184.22222222222223, 257, 121.4, 324, 121.4]], "gates": [{"id": "g", "in": ["", "", "", ""], "x": 320, "y": 98.0, "t": "AND"}], "text": [[389.0, 98.0, "F", "s"]]})}`,
  input: {kind: "text", accept: ["1, 3, 4, 6", "Σm(1, 3, 4, 6)", "(1, 3, 4, 6)", "Σ(1, 3, 4, 6)"], label: "Minterms of F", placeholder: "e.g. 1, 3"},
  steps: [
   [`Active-low outputs`, `Each output is the complement of its minterm: D<sub>j</sub> = m<sub>j</sub>′.`,
    `<p>An output is 0 only when its minterm is selected.</p>`],
   [`The gate`, `NAND of complements = OR of the minterms (DeMorgan); AND of complements = NOR = F′ of those minterms.`,
    `<p>AND: F = (m0 + m2 + m5 + m7)′</p><p><b>F = Σm(1, 3, 4, 6)</b></p>`]
  ],
  answer: `<b>F = Σm(1, 3, 4, 6)</b>`
 },
 {
  variantOf: "L12-12",
  question: `<p>In this priority encoder D0 has the highest priority (reverse priority). Give the outputs xyV for the inputs shown (D0 to D3 from top).</p>${ENES246.block({"alt": "4-input priority encoder with inputs D0..D3 = 1, 0, 1, 1; outputs x, y, V", "w": 300, "h": 150, "boxes": [{"x": 110, "y": 10, "w": 120, "h": 130, "title": "priority", "sub": "encoder", "L": [{"p": "D_0", "x": "1"}, {"p": "D_1", "x": "0"}, {"p": "D_2", "x": "1"}, {"p": "D_3", "x": "1"}], "R": [{"p": "x"}, {"p": "y"}, {"p": "V"}]}]})}`,
  input: {kind: "text", accept: ["001", "001"], label: "xyV", placeholder: "3 bits"},
  steps: [
   [`Find the winning input`, `Scan from the highest priority down; the first 1 wins.`,
    `<p>Highest-priority active input: D0</p>`],
   [`Encode`, `xy = its number; V = 1 means at least one input is active.`,
    `<p><b>xyV = 001</b></p>`]
  ],
  answer: `<b>xyV = 001</b>`
 },
 {
  variantOf: "L12-13",
  question: `<p>In this encoder D0 has the highest priority. With D0 = A, D1 = B, D2 = C, D3 = D, find a minimal SOP for output <b>y</b> (treat the all-zero input as y = 0).</p>${ENES246.block({"alt": "Reverse-priority encoder: inputs D0=A, D1=B, D2=C, D3=D; D0 has the highest priority", "w": 300, "h": 150, "boxes": [{"x": 110, "y": 10, "w": 120, "h": 130, "title": "reverse", "sub": "priority", "L": [{"p": "D_0", "x": "A"}, {"p": "D_1", "x": "B"}, {"p": "D_2", "x": "C"}, {"p": "D_3", "x": "D"}], "R": [{"p": "x"}, {"p": "y"}, {"p": "V"}]}]})}`,
  input: {kind: "expr", vars: "ABCD", m: [1, 4, 5, 6, 7], label: "y =", lits: 5},
  steps: [
   [`When is the output 1?`, `y is a bit of the number of the winning input.`,
    `<p>y = 1 when the winner is D1 or D3</p>`],
   [`Map`, ``,
    `${ENES246.kmap("ABCD", [1, 4, 5, 6, 7], [])}`],
   [`Simplify`, ``,
    `<p><b>y = A′B + A′C′D</b></p>`]
  ],
  answer: `<b>y = A′B + A′C′D</b>`
 },
 {
  variantOf: "L12-14",
  question: `<p>For the module below with A = 11 and E = 0, what is D[3:0]?</p><pre class="pp-code">module dec2x4 (input [1:0] A, input E, output [3:0] D);
  assign D = E ? 4'b0000 : (4'b0001 << A);   // enable active-low
endmodule</pre>${ENES246.block({"alt": "2-to-4 decoder described by the Verilog module", "w": 350, "h": 154, "boxes": [{"x": 110, "y": 10, "w": 130, "h": 134, "title": "2-to-4", "sub": "decoder", "L": [{"p": "A_1", "x": "1"}, {"p": "A_0", "x": "1"}, {"p": "E", "x": "0", "bub": true}], "R": [{"p": "D_0", "bub": false, "x": ""}, {"p": "D_1", "bub": false, "x": ""}, {"p": "D_2", "bub": false, "x": ""}, {"p": "D_3", "bub": false, "x": ""}]}]})}`,
  input: {kind: "text", accept: ["1000"], label: "D[3:0]", placeholder: "4 bits"},
  steps: [
   [`Enable`, `Read the conditional operator: condition ? value-if-true : value-if-false.`,
    `<p>E = 0: enabled</p>`],
   [`Shift`, `4'b0001 << A moves the 1 to bit A.`,
    `<p>D = <b>1000</b></p>`]
  ],
  answer: `<b>D = 1000</b>`
 }
]);

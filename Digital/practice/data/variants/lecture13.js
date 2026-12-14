/* Lecture 13, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(13, [
 {
  variantOf: "L13-8",
  question: `<p>A 2-to-1 multiplexer has Y = S′I<sub>0</sub> + S I<sub>1</sub>. Give Y in each of the 8 intervals.</p>${ENES246.timing({"alt": "Waveforms over 8 intervals: S = 11000011, I0 = 10011001, I1 = 00110011; Y to find", "signals": [{"name": "S", "v": "11000011"}, {"name": "I0", "v": "10011001"}, {"name": "I1", "v": "00110011"}, {"name": "Y", "v": "????????"}], "unit": 34})}`,
  input: {kind: "text", accept: ["00011011"], label: "Y, intervals 1–8", placeholder: "8 bits"},
  steps: [
   [`Rule`, `S = 0 passes I<sub>0</sub>; S = 1 passes I<sub>1</sub>.`,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><td>S</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>I0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>I1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr></table>`],
   [`Copy the selected input`, ``,
    `<p>Y = <b>00011011</b></p>`]
  ],
  answer: `<b>Y = 00011011</b>`
 },
 {
  variantOf: "L13-9",
  question: `<p>Find the function F(A, B, C) of this multiplexer as a minimal sum of products.</p>${ENES246.block({"alt": "4-to-1 MUX with S1 = A, S0 = B and data inputs I0..I3 = C′, C, 1, C", "w": 300, "h": 180, "boxes": [{"x": 110, "y": 10, "w": 100, "h": 120, "title": "4-to-1", "sub": "MUX", "L": [{"p": "I_0", "x": "C′"}, {"p": "I_1", "x": "C"}, {"p": "I_2", "x": "1"}, {"p": "I_3", "x": "C"}], "B": [{"p": "S_1", "x": "A"}, {"p": "S_0", "x": "B"}], "R": [{"p": "Y", "x": "F"}]}]})}`,
  input: {kind: "expr", vars: "ABC", m: [0, 3, 4, 5, 7], label: "F =", lits: 6},
  steps: [
   [`Each select code picks one input`, `F = A′B′I<sub>0</sub> + A′B I<sub>1</sub> + AB′I<sub>2</sub> + AB I<sub>3</sub>.`,
    `<p>A′B′·C′ + A′B·C + AB′·1 + AB·C</p>`],
   [`Minterms`, ``,
    `<p>F = Σm(0, 3, 4, 5, 7)</p>`],
   [`Simplify`, ``,
    `<p><b>F = AC + BC + B′C′</b></p>`]
  ],
  answer: `<b>F = AC + BC + B′C′</b>`
 },
 {
  variantOf: "L13-10",
  question: `<p>F(A, B, C) = Σm(0, 3, 5, 6, 7) is to be built on a 4-to-1 MUX with S1 = A and S0 = B. What goes on input I<sub>1</sub>?</p>${ENES246.block({"alt": "4-to-1 MUX with selects A, B; input I1 is to be found", "w": 300, "h": 180, "boxes": [{"x": 110, "y": 10, "w": 100, "h": 120, "title": "4-to-1", "sub": "MUX", "L": [{"p": "I_0", "x": ""}, {"p": "I_1", "x": "?"}, {"p": "I_2", "x": ""}, {"p": "I_3", "x": ""}], "B": [{"p": "S_1", "x": "A"}, {"p": "S_0", "x": "B"}], "R": [{"p": "Y", "x": "F"}]}]})}`,
  choices: [`C`, `0`, `1`, `C′`],
  correct: ["A"],
  steps: [
   [`Rows with AB = 01`, `I<sub>j</sub> is F as a function of C in the two rows with that select code.`,
    `<p>C = 0: m2 → 0; C = 1: m3 → 1</p>`],
   [`Residual`, `Both 0 → 0; both 1 → 1; equal to C → C; opposite → C′.`,
    `<p><b>I<sub>1</sub> = C</b> (all inputs: C′, C, C, 1)</p>`]
  ],
  answer: `<b>I<sub>1</sub> = C</b>`
 },
 {
  variantOf: "L13-11",
  question: `<p>F(A, B, C, D) = Σm(2, 4, 5, 7, 8, 11, 13, 14) on an 8-to-1 MUX with selects A, B, C. What is input I<sub>3</sub>?</p>${ENES246.block({"alt": "8-to-1 MUX with selects A, B, C; input I3 is to be found", "w": 300, "h": 276, "boxes": [{"x": 110, "y": 10, "w": 100, "h": 216, "title": "8-to-1", "sub": "MUX", "L": [{"p": "I_0", "x": ""}, {"p": "I_1", "x": ""}, {"p": "I_2", "x": ""}, {"p": "I_3", "x": "?"}, {"p": "I_4", "x": ""}, {"p": "I_5", "x": ""}, {"p": "I_6", "x": ""}, {"p": "I_7", "x": ""}], "B": [{"p": "S_2", "x": "A"}, {"p": "S_1", "x": "B"}, {"p": "S_0", "x": "C"}], "R": [{"p": "Y", "x": "F"}]}]})}`,
  choices: [`0`, `1`, `D`, `D′`],
  correct: ["C"],
  steps: [
   [`Rows with ABC = 011`, `Look at m(2j) and m(2j + 1).`,
    `<p>D = 0: m6 → 0; D = 1: m7 → 1</p>`],
   [`Residual`, ``,
    `<p><b>I<sub>3</sub> = D</b> (all: 0, D′, 1, D, D′, D, D, D′)</p>`]
  ],
  answer: `<b>I<sub>3</sub> = D</b>`
 },
 {
  variantOf: "L13-12",
  question: `<p>A 16-to-1 MUX is built as shown. With S3 S2 S1 S0 = <span class="mono">0100</span>, which data input reaches Y?</p>${ENES246.block({"alt": "Two 8-to-1 multiplexers (A for D0–D7, B for D8–D15) sharing selects S2 S1 S0, feeding a 2-to-1 MUX selected by S3", "w": 420, "h": 330, "boxes": [{"x": 110, "y": 10, "w": 90, "h": 120, "title": "8-to-1", "sub": "MUX A", "L": [{"p": "I_{0–7}", "x": "D0–D7"}], "B": [{"p": "S", "x": "S2 S1 S0", "len": 18}], "R": [{"p": "", "len": 40}]}, {"x": 110, "y": 170, "w": 90, "h": 120, "title": "8-to-1", "sub": "MUX B", "L": [{"p": "I_{0–7}", "x": "D8–D15"}], "B": [{"p": "S", "x": "S2 S1 S0", "len": 18}], "R": [{"p": "", "len": 40}]}, {"x": 290, "y": 80, "w": 70, "h": 140, "title": "2-to-1", "L": [{"p": "0", "len": 1, "open": true}, {"p": "1", "len": 1, "open": true}], "B": [{"p": "S", "x": "S3", "len": 18}], "R": [{"p": "", "x": "Y"}]}], "wires": [[240, 70, 260, 70, 260, 126, 290, 126], [240, 230, 260, 230, 260, 173, 290, 173]]})}`,
  choices: [`D12: MUX B passes its input 4 and the 2-to-1 picks it`, `D5: MUX A passes its input 5`, `D11: MUX A passes its input 3`, `D4: MUX A passes its input 4 and the 2-to-1 picks MUX A`],
  correct: ["D"],
  steps: [
   [`Low select bits`, `S2 S1 S0 choose the same position in both 8-to-1 MUXes.`,
    `<p>100 = 4: A passes D4, B passes D12</p>`],
   [`S3 chooses the MUX`, ``,
    `<p>S3 = 0 → MUX A: <b>D4</b></p>`]
  ],
  answer: `<b>D4</b>`
 },
 {
  variantOf: "L13-13",
  question: `<p>Each buffer is enabled when its enable is 1 (active high). What is on the bus?</p>${ENES246.block({"alt": "Two three-state buffers drive one bus line: data A = 1 with enable EA = 0, data B = 0 with enable EB = 1", "w": 340, "h": 160, "boxes": [], "wires": [[70, 50, 120, 50], [70, 130, 120, 130], [133, 20, 133, 44], [133, 100, 133, 124], [146, 50, 220, 50, 220, 130, 146, 130], [220, 90, 280, 90]], "gates": [{"id": "a", "t": "BUF", "in": [""], "x": 120, "y": 50}, {"id": "b", "t": "BUF", "in": [""], "x": 120, "y": 130}], "text": [[64, 50, "A = 1", "e"], [64, 130, "B = 0", "e"], [133, 12, "EA = 0"], [133, 92, "EB = 1"], [286, 90, "bus", "s"]], "dots": [[220, 90]]})}`,
  choices: [`the bus is 0, driven by buffer B`, `contention: both buffers drive opposite values`, `high impedance (Z): the bus floats`, `the bus is 1, driven by buffer A`],
  correct: ["A"],
  steps: [
   [`Which buffers drive?`, `A disabled three-state output is high impedance: as if disconnected.`,
    `<p>Enabled: B</p>`],
   [`Bus value`, `Exactly one enabled driver is the rule; two with different values short the outputs.`,
    `<p><b>the bus is 0, driven by buffer B</b></p>`]
  ],
  answer: `<b>the bus is 0, driven by buffer B</b>`
 },
 {
  variantOf: "L13-14",
  question: `<p>With I = 4'b0110 (written I[3] I[2] I[1] I[0]) and S = 2'b01, what is Y?</p><pre class="pp-code">module mux4 (input [3:0] I, input [1:0] S, output Y);
  assign Y = S[1] ? (S[0] ? I[3] : I[2]) : (S[0] ? I[1] : I[0]);
endmodule</pre>${ENES246.block({"alt": "4-to-1 MUX with I = 0110 (I3..I0) and S = 01", "w": 300, "h": 180, "boxes": [{"x": 110, "y": 10, "w": 100, "h": 120, "title": "4-to-1", "sub": "MUX", "L": [{"p": "I_0", "x": "0"}, {"p": "I_1", "x": "1"}, {"p": "I_2", "x": "1"}, {"p": "I_3", "x": "0"}], "B": [{"p": "S_1", "x": "0"}, {"p": "S_0", "x": "1"}], "R": [{"p": "Y", "x": "F"}]}]})}`,
  input: {kind: "text", accept: ["1"], label: "Y", placeholder: "0 or 1"},
  steps: [
   [`Nested conditional`, `S[1] chooses the upper or lower pair, S[0] the input within it.`,
    `<p>S = 01 selects I[1]</p>`],
   [`Bit order`, `4'b1010 lists I[3] first.`,
    `<p>I[1] = <b>1</b></p>`]
  ],
  answer: `<b>Y = 1</b>`
 }
]);

/* Lecture 13 practice problems: Multiplexers and Three-State Gates (Mano & Ciletti §4.11–4.12). */
ENES246.addQuestions(13, [
 {
  topic: `The 4-to-1 multiplexer`, ref: `Lecture 13 §4.11 — the 4-to-1 multiplexer`, slide: 5, difficulty: 1,
  question: `<p>A 4-to-1 MUX has data inputs I<sub>0</sub>…I<sub>3</sub> = 1, 0, 0, 1 and select lines S<sub>1</sub>S<sub>0</sub> = 10. What is Y?</p>`,
  input: { kind: "text", accept: ["0"], label: "Y", placeholder: "0 or 1" },
  steps: [
   [`Select`, `S<sub>1</sub>S<sub>0</sub> as a binary number picks the input.`, `<p>10<sub>2</sub> = 2 → I<sub>2</sub></p>`],
   [`Read`, `I<sub>2</sub> is the third value in the list.`, `<p>I<sub>2</sub> = 0</p>`],
   [`Equation`, `Y = S<sub>1</sub>′S<sub>0</sub>′I<sub>0</sub> + S<sub>1</sub>′S<sub>0</sub>I<sub>1</sub> + S<sub>1</sub>S<sub>0</sub>′I<sub>2</sub> + S<sub>1</sub>S<sub>0</sub>I<sub>3</sub>`, `<p>Only the S<sub>1</sub>S<sub>0</sub>′ term is enabled: Y = I<sub>2</sub> = 0.</p>`]
  ],
  answer: `<b>Y = 0</b>`
 },
 {
  topic: `Three variables on a 4-to-1 MUX`, ref: `Lecture 13 §4.11 — Example 2, three variables, 4-to-1`, slide: 7, difficulty: 2,
  question: `<p>Implement F(x,y,z) = Σm(1, 2, 6, 7) on a 4-to-1 MUX with x, y on the select lines (x = S<sub>1</sub>). What goes on I<sub>0</sub>, I<sub>1</sub>, I<sub>2</sub>, I<sub>3</sub>?</p>`,
  choices: [`z, z′, 1, 0`, `z′, z, 1, 0`, `z, z′, 0, 1`, `1, z, z′, 0`],
  correct: ["C"],
  steps: [
   [`Pair the rows`, `Each select value xy covers two minterms: z = 0 and z = 1.`, `<p>xy = 00: m<sub>0</sub>, m<sub>1</sub>; 01: m<sub>2</sub>, m<sub>3</sub>; 10: m<sub>4</sub>, m<sub>5</sub>; 11: m<sub>6</sub>, m<sub>7</sub></p>`],
   [`Residual function of z`, `(0,0) → 0, (1,1) → 1, (0,1) → z, (1,0) → z′.`, `<p>00: F = 0,1 → z. 01: F = 1,0 → z′. 10: 0,0 → 0. 11: 1,1 → 1.</p>`],
   [`Connect`, ``, `<p>I<sub>0</sub> = z, I<sub>1</sub> = z′, I<sub>2</sub> = 0, I<sub>3</sub> = 1</p>`]
  ],
  answer: `<b>I<sub>0</sub> = z, I<sub>1</sub> = z′, I<sub>2</sub> = 0, I<sub>3</sub> = 1</b>`
 },
 {
  topic: `Four variables on an 8-to-1 MUX`, ref: `Lecture 13 §4.11 — Example 3, four variables, 8-to-1`, slide: 8, difficulty: 3,
  question: `<p>Implement F(A,B,C,D) = Σm(1, 3, 4, 11, 12, 13, 14, 15) on an 8-to-1 MUX with ABC on the selects. Give I<sub>0</sub> … I<sub>7</sub> (use D, D', 0, 1).</p>`,
  input: { kind: "text", accept: ["D,D,D',0,0,D,1,1", "DDD'00D11"], label: "I0 … I7", placeholder: "D, D, D', …", help: "Write D′ as D'. Commas and spaces are ignored." },
  steps: [
   [`Pairs`, `Select ABC = k covers minterms 2k and 2k+1.`, `<p>I<sub>k</sub> depends on (m<sub>2k</sub>, m<sub>2k+1</sub>).</p>`],
   [`Residuals`, `Read each pair from the minterm list.`,
    `<table><tr><th>ABC</th><th>pair</th><th>F</th><th>I</th></tr><tr><td>000</td><td>0,1</td><td>0,1</td><td>D</td></tr><tr><td>001</td><td>2,3</td><td>0,1</td><td>D</td></tr><tr><td>010</td><td>4,5</td><td>1,0</td><td>D′</td></tr><tr><td>011</td><td>6,7</td><td>0,0</td><td>0</td></tr><tr><td>100</td><td>8,9</td><td>0,0</td><td>0</td></tr><tr><td>101</td><td>10,11</td><td>0,1</td><td>D</td></tr><tr><td>110</td><td>12,13</td><td>1,1</td><td>1</td></tr><tr><td>111</td><td>14,15</td><td>1,1</td><td>1</td></tr></table>`],
   [`Result`, ``, `<p>I = D, D, D′, 0, 0, D, 1, 1</p>`]
  ],
  answer: `<b>I<sub>0</sub>…I<sub>7</sub> = D, D, D′, 0, 0, D, 1, 1</b>`
 },
 {
  topic: `Multiplexer expansion`, ref: `Lecture 13 §4.11 — Example 4, multiplexer expansion`, slide: 12, difficulty: 2,
  question: `<p>How many 4-to-1 multiplexers are needed to build a 16-to-1 multiplexer?</p>`,
  input: { kind: "num", accept: [5], label: "Number of 4-to-1 MUXes" },
  steps: [
   [`First level`, `Each 4-to-1 MUX handles 4 data inputs, using S<sub>1</sub>S<sub>0</sub>.`, `<p>16 / 4 = 4 MUXes.</p>`],
   [`Second level`, `Their 4 outputs need one more 4-to-1 MUX, using S<sub>3</sub>S<sub>2</sub>.`, `<p>1 MUX.</p>`],
   [`Total`, ``, `<p>4 + 1 = 5</p>`]
  ],
  answer: `<b>5</b>`
 },
 {
  topic: `Three-state buffers`, ref: `Lecture 13 §4.11 — three-state buffers`, slide: 13, difficulty: 1,
  question: `<p>A three-state buffer has input A and active-HIGH control C. What is the output when C = 0?</p>`,
  choices: [`A′`, `0`, `1`, `High impedance (disconnected)`],
  correct: ["D"],
  steps: [
   [`C = 1`, `The buffer is enabled.`, `<p>Output = A.</p>`],
   [`C = 0`, `The output transistors are both off.`, `<p>Output = Z: neither 0 nor 1; the wire floats.</p>`],
   [`Why it matters`, `Many outputs can share one bus wire.`, `<p>Only the enabled buffer drives the bus.</p>`]
  ],
  answer: `<b>High impedance (Z)</b>`
 },
 {
  topic: `Buses and contention`, ref: `Lecture 13 §4.11 — buses and contention`, slide: 14, difficulty: 2,
  question: `<p>Four sources share a bus through three-state buffers. Which statements are true?</p>`,
  multi: true,
  choices: [`All four buffers can safely be enabled at once`, `If two buffers are enabled and drive 0 and 1, there is contention`, `A 2-to-4 decoder can drive the four enables so only one is on at a time`, `With no buffer enabled the bus reads a solid 0`],
  correct: ["B", "C"],
  steps: [
   [`One driver at a time`, `A decoder raises exactly one output.`, `<p>Decoder outputs as enables guarantee one source: C ✔</p>`],
   [`Contention`, `One output pulls up while another pulls down.`, `<p>Large current, undefined level, possible damage: B ✔, A ✗</p>`],
   [`Floating bus`, `What drives the wire when everyone is Z?`, `<p>Nothing: the bus floats (unless there is a pull resistor): D ✗</p>`]
  ],
  answer: `<b>B and C</b>`
 },
 {
  topic: `Multiplexers in Verilog`, ref: `Lecture 13 §4.12 — multiplexers in Verilog`, slide: 17, difficulty: 1,
  question: `<p>Which continuous assignment describes a 2-to-1 MUX that outputs I1 when S = 1 and I0 when S = 0?</p>`,
  choices: [`<code>assign Y = S ? I1 : I0;</code>`, `<code>assign Y = S ? I0 : I1;</code>`, `<code>assign Y = S & I0 | I1;</code>`, `<code>assign Y = S ^ I1 ^ I0;</code>`],
  correct: ["A"],
  steps: [
   [`Conditional operator`, `cond ? a : b gives a when cond is true.`, `<p>We want I1 when S = 1.</p>`],
   [`Gate form`, `Y = S′I0 + S I1.`, `<p><code>assign Y = (~S & I0) | (S & I1);</code> is equivalent.</p>`],
   [`Answer`, ``, `<p><code>assign Y = S ? I1 : I0;</code></p>`]
  ],
  answer: `<b>A</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `2-to-1 MUX timing`, ref: `Lecture 13 §4.11 — Example 1, a 2-to-1 MUX from gates`, slide: 4, difficulty: 1,
  question: `<p>A 2-to-1 multiplexer has Y = S′I<sub>0</sub> + S I<sub>1</sub>. Give Y in each of the 8 intervals.</p>${ENES246.timing({"alt": "Waveforms over 8 intervals: S = 00111100, I0 = 01100110, I1 = 11010010; Y to find", "signals": [{"name": "S", "v": "00111100"}, {"name": "I0", "v": "01100110"}, {"name": "I1", "v": "11010010"}, {"name": "Y", "v": "????????"}], "unit": 34})}`,
  input: {kind: "text", accept: ["01010010"], label: "Y, intervals 1–8", placeholder: "8 bits"},
  steps: [
   [`Rule`, `S = 0 passes I<sub>0</sub>; S = 1 passes I<sub>1</sub>.`,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><td>S</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>I0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>I1</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr></table>`],
   [`Copy the selected input`, ``,
    `<p>Y = <b>01010010</b></p>`]
  ],
  answer: `<b>Y = 01010010</b>`
 },
 {
  topic: `Read a function from a 4-to-1 MUX`, ref: `Lecture 13 §4.11 — functions from a multiplexer`, slide: 6, difficulty: 2,
  question: `<p>Find the function F(A, B, C) of this multiplexer as a minimal sum of products.</p>${ENES246.block({"alt": "4-to-1 MUX with S1 = A, S0 = B and data inputs I0..I3 = C, 1, 0, C′", "w": 300, "h": 180, "boxes": [{"x": 110, "y": 10, "w": 100, "h": 120, "title": "4-to-1", "sub": "MUX", "L": [{"p": "I_0", "x": "C"}, {"p": "I_1", "x": "1"}, {"p": "I_2", "x": "0"}, {"p": "I_3", "x": "C′"}], "B": [{"p": "S_1", "x": "A"}, {"p": "S_0", "x": "B"}], "R": [{"p": "Y", "x": "F"}]}]})}`,
  input: {kind: "expr", vars: "ABC", m: [1, 2, 3, 6], label: "F =", lits: 4},
  steps: [
   [`Each select code picks one input`, `F = A′B′I<sub>0</sub> + A′B I<sub>1</sub> + AB′I<sub>2</sub> + AB I<sub>3</sub>.`,
    `<p>A′B′·C + A′B·1 + AB·C′</p>`],
   [`Minterms`, ``,
    `<p>F = Σm(1, 2, 3, 6)</p>`],
   [`Simplify`, ``,
    `<p><b>F = A′C + BC′</b></p>`]
  ],
  answer: `<b>F = A′C + BC′</b>`
 },
 {
  topic: `Choose the residual`, ref: `Lecture 13 §4.11 — Your turn 1, choose the residual`, slide: 9, difficulty: 2,
  question: `<p>F(A, B, C) = Σm(1, 2, 4, 5) is to be built on a 4-to-1 MUX with S1 = A and S0 = B. What goes on input I<sub>2</sub>?</p>${ENES246.block({"alt": "4-to-1 MUX with selects A, B; input I2 is to be found", "w": 300, "h": 180, "boxes": [{"x": 110, "y": 10, "w": 100, "h": 120, "title": "4-to-1", "sub": "MUX", "L": [{"p": "I_0", "x": ""}, {"p": "I_1", "x": ""}, {"p": "I_2", "x": "?"}, {"p": "I_3", "x": ""}], "B": [{"p": "S_1", "x": "A"}, {"p": "S_0", "x": "B"}], "R": [{"p": "Y", "x": "F"}]}]})}`,
  choices: [`0`, `C`, `C′`, `1`],
  correct: ["D"],
  steps: [
   [`Rows with AB = 10`, `I<sub>j</sub> is F as a function of C in the two rows with that select code.`,
    `<p>C = 0: m4 → 1; C = 1: m5 → 1</p>`],
   [`Residual`, `Both 0 → 0; both 1 → 1; equal to C → C; opposite → C′.`,
    `<p><b>I<sub>2</sub> = 1</b> (all inputs: C, C′, 1, 0)</p>`]
  ],
  answer: `<b>I<sub>2</sub> = 1</b>`
 },
 {
  topic: `Four variables on an 8-to-1 MUX`, ref: `Lecture 13 §4.11 — Example 3, four variables, 8-to-1`, slide: 8, difficulty: 2,
  question: `<p>F(A, B, C, D) = Σm(0, 1, 3, 6, 9, 10, 12, 15) on an 8-to-1 MUX with selects A, B, C. What is input I<sub>5</sub>?</p>${ENES246.block({"alt": "8-to-1 MUX with selects A, B, C; input I5 is to be found", "w": 300, "h": 276, "boxes": [{"x": 110, "y": 10, "w": 100, "h": 216, "title": "8-to-1", "sub": "MUX", "L": [{"p": "I_0", "x": ""}, {"p": "I_1", "x": ""}, {"p": "I_2", "x": ""}, {"p": "I_3", "x": ""}, {"p": "I_4", "x": ""}, {"p": "I_5", "x": "?"}, {"p": "I_6", "x": ""}, {"p": "I_7", "x": ""}], "B": [{"p": "S_2", "x": "A"}, {"p": "S_1", "x": "B"}, {"p": "S_0", "x": "C"}], "R": [{"p": "Y", "x": "F"}]}]})}`,
  choices: [`0`, `1`, `D′`, `D`],
  correct: ["C"],
  steps: [
   [`Rows with ABC = 101`, `Look at m(2j) and m(2j + 1).`,
    `<p>D = 0: m10 → 1; D = 1: m11 → 0</p>`],
   [`Residual`, ``,
    `<p><b>I<sub>5</sub> = D′</b> (all: 1, D, 0, D′, D, D′, D′, D)</p>`]
  ],
  answer: `<b>I<sub>5</sub> = D′</b>`
 },
 {
  topic: `Multiplexer expansion`, ref: `Lecture 13 §4.11 — Example 4, multiplexer expansion`, slide: 12, difficulty: 2,
  question: `<p>A 16-to-1 MUX is built as shown. With S3 S2 S1 S0 = <span class="mono">1011</span>, which data input reaches Y?</p>${ENES246.block({"alt": "Two 8-to-1 multiplexers (A for D0–D7, B for D8–D15) sharing selects S2 S1 S0, feeding a 2-to-1 MUX selected by S3", "w": 420, "h": 330, "boxes": [{"x": 110, "y": 10, "w": 90, "h": 120, "title": "8-to-1", "sub": "MUX A", "L": [{"p": "I_{0–7}", "x": "D0–D7"}], "B": [{"p": "S", "x": "S2 S1 S0", "len": 18}], "R": [{"p": "", "len": 40}]}, {"x": 110, "y": 170, "w": 90, "h": 120, "title": "8-to-1", "sub": "MUX B", "L": [{"p": "I_{0–7}", "x": "D8–D15"}], "B": [{"p": "S", "x": "S2 S1 S0", "len": 18}], "R": [{"p": "", "len": 40}]}, {"x": 290, "y": 80, "w": 70, "h": 140, "title": "2-to-1", "L": [{"p": "0", "len": 1, "open": true}, {"p": "1", "len": 1, "open": true}], "B": [{"p": "S", "x": "S3", "len": 18}], "R": [{"p": "", "x": "Y"}]}], "wires": [[240, 70, 260, 70, 260, 126, 290, 126], [240, 230, 260, 230, 260, 173, 290, 173]]})}`,
  choices: [`D11: MUX B passes its input 3 and the 2-to-1 picks MUX B`, `D3: MUX A passes its input 3 and the 2-to-1 picks it`, `D3: MUX A passes its input 3`, `D4: MUX B passes its input 4`],
  correct: ["A"],
  steps: [
   [`Low select bits`, `S2 S1 S0 choose the same position in both 8-to-1 MUXes.`,
    `<p>011 = 3: A passes D3, B passes D11</p>`],
   [`S3 chooses the MUX`, ``,
    `<p>S3 = 1 → MUX B: <b>D11</b></p>`]
  ],
  answer: `<b>D11</b>`
 },
 {
  topic: `Three-state buffers on a bus`, ref: `Lecture 13 §4.11 — Your turn 2, three-state logic; buses and contention`, slide: 15, difficulty: 2,
  question: `<p>Each buffer is enabled when its enable is 1 (active high). What is on the bus?</p>${ENES246.block({"alt": "Two three-state buffers drive one bus line: data A = 1 with enable EA = 1, data B = 0 with enable EB = 1", "w": 340, "h": 160, "boxes": [], "wires": [[70, 50, 120, 50], [70, 130, 120, 130], [133, 20, 133, 44], [133, 100, 133, 124], [146, 50, 220, 50, 220, 130, 146, 130], [220, 90, 280, 90]], "gates": [{"id": "a", "t": "BUF", "in": [""], "x": 120, "y": 50}, {"id": "b", "t": "BUF", "in": [""], "x": 120, "y": 130}], "text": [[64, 50, "A = 1", "e"], [64, 130, "B = 0", "e"], [133, 12, "EA = 1"], [133, 92, "EB = 1"], [286, 90, "bus", "s"]], "dots": [[220, 90]]})}`,
  choices: [`high impedance (Z): the bus floats`, `contention: both buffers drive opposite values`, `the bus is 1, driven by buffer A`, `the bus is 0, driven by buffer B`],
  correct: ["B"],
  steps: [
   [`Which buffers drive?`, `A disabled three-state output is high impedance: as if disconnected.`,
    `<p>Enabled: A, B</p>`],
   [`Bus value`, `Exactly one enabled driver is the rule; two with different values short the outputs.`,
    `<p><b>contention: both buffers drive opposite values</b></p>`]
  ],
  answer: `<b>contention: both buffers drive opposite values</b>`
 },
 {
  topic: `A multiplexer in Verilog`, ref: `Lecture 13 §4.12 — multiplexers in Verilog`, slide: 17, difficulty: 1,
  question: `<p>With I = 4'b1010 (written I[3] I[2] I[1] I[0]) and S = 2'b10, what is Y?</p><pre class="pp-code">module mux4 (input [3:0] I, input [1:0] S, output Y);
  assign Y = S[1] ? (S[0] ? I[3] : I[2]) : (S[0] ? I[1] : I[0]);
endmodule</pre>${ENES246.block({"alt": "4-to-1 MUX with I = 1010 (I3..I0) and S = 10", "w": 300, "h": 180, "boxes": [{"x": 110, "y": 10, "w": 100, "h": 120, "title": "4-to-1", "sub": "MUX", "L": [{"p": "I_0", "x": "0"}, {"p": "I_1", "x": "1"}, {"p": "I_2", "x": "0"}, {"p": "I_3", "x": "1"}], "B": [{"p": "S_1", "x": "1"}, {"p": "S_0", "x": "0"}], "R": [{"p": "Y", "x": "F"}]}]})}`,
  input: {kind: "text", accept: ["0"], label: "Y", placeholder: "0 or 1"},
  steps: [
   [`Nested conditional`, `S[1] chooses the upper or lower pair, S[0] the input within it.`,
    `<p>S = 10 selects I[2]</p>`],
   [`Bit order`, `4'b1010 lists I[3] first.`,
    `<p>I[2] = <b>0</b></p>`]
  ],
  answer: `<b>Y = 0</b>`
 }
]);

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
  choices: [`z, z′, 0, 1`, `z′, z, 1, 0`, `z, z′, 1, 0`, `1, z, z′, 0`],
  correct: ["A"],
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
  choices: [`High impedance (disconnected)`, `0`, `1`, `A′`],
  correct: ["A"],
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
  choices: [`A 2-to-4 decoder can drive the four enables so only one is on at a time`, `If two buffers are enabled and drive 0 and 1, there is contention`, `All four buffers can safely be enabled at once`, `With no buffer enabled the bus reads a solid 0`],
  correct: ["A", "B"],
  steps: [
   [`One driver at a time`, `A decoder raises exactly one output.`, `<p>Decoder outputs as enables guarantee one source: A ✔</p>`],
   [`Contention`, `One output pulls up while another pulls down.`, `<p>Large current, undefined level, possible damage: B ✔, C ✗</p>`],
   [`Floating bus`, `What drives the wire when everyone is Z?`, `<p>Nothing: the bus floats (unless there is a pull resistor): D ✗</p>`]
  ],
  answer: `<b>A and B</b>`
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
 }
]);

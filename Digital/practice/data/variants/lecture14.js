/* Lecture 14, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(14, [
 {
  variantOf: "L14-8",
  question: `<p>For the inputs shown, give the internal and output values P, G1, S, C as four bits.</p>${ENES246.block({"alt": "Full adder from two half adders: x = 1, y = 1 into HA1 (outputs P, G1); P and z = 1 into HA2 (outputs S, G2); G1 and G2 into an OR gate giving C", "w": 440, "h": 170, "boxes": [{"x": 60, "y": 20, "w": 70, "h": 60, "title": "HA1", "L": [{"p": "", "x": "x=1"}, {"p": "", "x": "y=1"}], "R": [{"p": "s", "len": 1, "open": true}, {"p": "c", "len": 1, "open": true}]}, {"x": 200, "y": 20, "w": 70, "h": 60, "title": "HA2", "L": [{"p": "", "len": 1, "open": true}, {"p": "", "len": 1, "open": true}], "R": [{"p": "s", "len": 1, "open": true}, {"p": "c", "len": 1, "open": true}]}], "wires": [[130, 40, 200, 40], [30, 125, 180, 125, 180, 60, 200, 60], [270, 40, 380, 40], [130, 60, 150, 60, 150, 140, 320, 140], [270, 60, 300, 60, 300, 120, 320, 120], [356, 130, 380, 130]], "gates": [{"id": "o", "t": "OR", "in": ["", ""], "x": 316, "y": 130}], "text": [[24, 125, "z=1", "e"], [165, 32, "P", "m", 12], [140, 150, "G1", "m", 12], [288, 52, "G2", "m", 12], [386, 40, "S", "s"], [386, 130, "C", "s"]]})}`,
  input: {kind: "text", accept: ["0111"], label: "P G1 S C", placeholder: "4 bits"},
  steps: [
   [`HA1`, `s = x ⊕ y, c = xy.`,
    `<p>P = 1 ⊕ 1 = 0; G1 = 1</p>`],
   [`HA2`, `Adds z to P.`,
    `<p>S = 0 ⊕ 1 = 1; G2 = 0·1 = 0</p>`],
   [`Carry`, `C = G1 + G2.`,
    `<p>C = 1 → <b>0111</b>. Check: 1 + 1 + 1 = 3 = (CS) = 11 ✔</p>`]
  ],
  answer: `<b>P G1 S C = 0111</b>`
 },
 {
  variantOf: "L14-9",
  question: `<p>Trace the ripple-carry adder for A = 0110, B = 0101, C0 = 1. Give the carries C4 C3 C2 C1.</p>${ENES246.block({"alt": "4-bit ripple-carry adder, A = 0110, B = 0101, C0 = 1", "w": 500, "h": 160, "boxes": [{"x": 370, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "0", "len": 22}, {"p": "", "x": "1", "len": 22}], "B": [{"p": "", "x": "S0"}]}, {"x": 260, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "1", "len": 22}, {"p": "", "x": "0", "len": 22}], "B": [{"p": "", "x": "S1"}]}, {"x": 150, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "1", "len": 22}, {"p": "", "x": "1", "len": 22}], "B": [{"p": "", "x": "S2"}]}, {"x": 40, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "0", "len": 22}, {"p": "", "x": "0", "len": 22}], "B": [{"p": "", "x": "S3"}]}], "wires": [[370, 90, 324, 90], [260, 90, 214, 90], [150, 90, 104, 90], [40, 90, -6, 90], [460, 90, 434, 90]], "text": [[402, 12, "A0   B0", "m", 12], [347, 82, "C1", "m", 12], [292, 12, "A1   B1", "m", 12], [237, 82, "C2", "m", 12], [182, 12, "A2   B2", "m", 12], [127, 82, "C3", "m", 12], [72, 12, "A3   B3", "m", 12], [17, 82, "C4", "m", 12], [462, 82, "C0 = 1", "m", 12]]})}`,
  input: {kind: "text", accept: ["0111"], label: "C4 C3 C2 C1", placeholder: "4 bits"},
  steps: [
   [`Stage by stage`, `C<sub>i+1</sub> = A<sub>i</sub>B<sub>i</sub> + C<sub>i</sub>(A<sub>i</sub> ⊕ B<sub>i</sub>); start at bit 0.`,
    `<table><tr><th>i</th><th>A<sub>i</sub></th><th>B<sub>i</sub></th><th>C<sub>i</sub></th><th>S<sub>i</sub></th><th>C<sub>i+1</sub></th></tr><tr><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td>2</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>3</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr></table>`],
   [`Carries`, ``,
    `<p><b>C4 C3 C2 C1 = 0111</b>; S = 1100. Check: 6 + 5 + 1 = 12 ✔</p>`]
  ],
  answer: `<b>0111</b>`
 },
 {
  variantOf: "L14-10",
  question: `<p>With G<sub>i</sub> = A<sub>i</sub>B<sub>i</sub> and P<sub>i</sub> = A<sub>i</sub> ⊕ B<sub>i</sub>, find C<sub>4</sub> by lookahead (C0 = 0).</p>${ENES246.bits({"alt": "A = 1001 and B = 0011, bit 3 on the left", "rows": [{"label": "A", "bits": "1001", "top": ["3", "2", "1", "0"]}, {"label": "B", "bits": "0011"}, {"label": "G", "bits": "????"}, {"label": "P", "bits": "????"}], "lw": 30})}`,
  input: {kind: "text", accept: ["0"], label: "C4", placeholder: "0 or 1"},
  steps: [
   [`G and P`, `Generate: both 1. Propagate: exactly one 1.`,
    `<p>G3..G0 = 0001; P3..P0 = 1010</p>`],
   [`Lookahead equation`, `C<sub>i+1</sub> = G<sub>i</sub> + P<sub>i</sub>C<sub>i</sub>, expanded so every carry is two levels.`,
    `<p>C4 = G3 + P3G2 + P3P2G1 + P3P2P1G0 + P3P2P1P0C0</p>`],
   [`Evaluate`, ``,
    `<p><b>C4 = 0</b> (C1..C4 = 1100)</p>`]
  ],
  answer: `<b>C4 = 0</b>`
 },
 {
  variantOf: "L14-11",
  question: `<p>With M = 1 the circuit computes A − B for the unsigned numbers A = 0010, B = 0110. What are S and C4?</p>${ENES246.block({"alt": "4-bit adder-subtractor with M = 1: each B bit passes an XOR with M; M is also the carry in", "w": 420, "h": 170, "boxes": [{"x": 120, "y": 60, "w": 200, "h": 50, "title": "4-bit adder", "T": [{"p": "A", "x": "0010"}, {"p": "B ⊕ M", "x": "B = 0110"}], "B": [{"p": "S", "x": "S"}], "L": [{"p": "C_4", "x": "C4"}], "R": [{"p": "C_0", "x": "M = 1"}]}]})}`,
  choices: [`S = 1101, C4 = 0`, `S = 1100, C4 = 0`, `S = 1100, C4 = 1`, `S = 1000, C4 = 0`],
  correct: ["B"],
  steps: [
   [`XOR with M = 1 inverts B`, `B ⊕ 1 = B′; C0 = M = 1 adds the 1 of the 2's complement.`,
    `<p>0010 + 1001 + 1</p>`],
   [`Add`, ``,
    `<p>= 0 1100</p>`],
   [`Interpret`, `Unsigned: C4 = 1 means A ≥ B (no borrow); C4 = 0 means the result is negative, in 2's complement.`,
    `<p><b>S = 1100, C4 = 0</b>: 2 − 6 = -4</p>`]
  ],
  answer: `<b>S = 1100, C4 = 0</b>`
 },
 {
  variantOf: "L14-12",
  question: `<p>A and B are 4-bit signed (2's complement) numbers. Adding them, what are the carry into the sign bit C3, the carry out C4, and the overflow flag V = C3 ⊕ C4?</p>${ENES246.bits({"alt": "4-bit signed operands A = 1001 and B = 1110", "rows": [{"label": "A", "bits": "1001", "top": ["sign", "", "", ""], "hl": [0]}, {"label": "B", "bits": "1110", "hl": [0]}, {"label": "S", "bits": "????"}], "lw": 30})}`,
  choices: [`C3 = 1, C4 = 0, V = 1`, `C3 = 1, C4 = 1, V = 0`, `C3 = 0, C4 = 1, V = 1`, `C3 = 0, C4 = 0, V = 0`],
  correct: ["C"],
  steps: [
   [`Add`, ``,
    `<p>1001 + 1110 = 1 0111; C3 = carry out of bit 2 = 0</p>`],
   [`V`, `Overflow when the carries into and out of the sign bit differ.`,
    `<p>V = 0 ⊕ 1 = 1. Check: -7 + -2 = -9, range −8…+7 → overflow</p>`]
  ],
  answer: `<b>C3 = 0, C4 = 1, V = 1</b>`
 },
 {
  variantOf: "L14-13",
  question: `<p>An 8-bit ripple-carry adder is a chain of full adders like the 4-bit section below. In each full adder the carry passes 2 gate levels, and S<sub>i</sub> is one more level (an XOR) after C<sub>i</sub>. With 15 ns per gate level, how long until S<sub>7</sub> is valid in the worst case? (Ignore the time to form A<sub>i</sub> ⊕ B<sub>i</sub>.)</p>${ENES246.block({"alt": "Chain of full adders; the carry ripples from C0 to C8", "w": 500, "h": 160, "boxes": [{"x": 370, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "", "len": 22}, {"p": "", "x": "", "len": 22}], "B": [{"p": "", "x": "S0"}]}, {"x": 260, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "", "len": 22}, {"p": "", "x": "", "len": 22}], "B": [{"p": "", "x": "S1"}]}, {"x": 150, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "", "len": 22}, {"p": "", "x": "", "len": 22}], "B": [{"p": "", "x": "S2"}]}, {"x": 40, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "", "len": 22}, {"p": "", "x": "", "len": 22}], "B": [{"p": "", "x": "S3"}]}], "wires": [[370, 90, 324, 90], [260, 90, 214, 90], [150, 90, 104, 90], [40, 90, -6, 90], [460, 90, 434, 90]], "text": [[402, 12, "A0   B0", "m", 12], [347, 82, "C1", "m", 12], [292, 12, "A1   B1", "m", 12], [237, 82, "C2", "m", 12], [182, 12, "A2   B2", "m", 12], [127, 82, "C3", "m", 12], [72, 12, "A3   B3", "m", 12], [17, 82, "C4", "m", 12], [462, 82, "C0", "m", 12]]})}`,
  input: {kind: "num", accept: [225], label: "Delay (ns)"},
  steps: [
   [`Carry to the last stage`, `The carry must ripple through n − 1 stages before reaching the last one.`,
    `<p>C<sub>7</sub> ready after 7 × 2 × 15 = 210 ns</p>`],
   [`Last sum bit`, `One more XOR level.`,
    `<p>210 + 15 = <b>225 ns</b></p>`]
  ],
  answer: `<b>225 ns</b>`
 },
 {
  variantOf: "L14-14",
  question: `<p>What are C4 and S? Type the 5 bits C4 S3 S2 S1 S0.</p><pre class="pp-code">module add4 (input [3:0] A, B, input C0, output [3:0] S, output C4);
  assign {C4, S} = A + B + C0;
endmodule</pre>${ENES246.block({"alt": "4-bit adder with inputs A, B, C0 and outputs S, C4", "w": 400, "h": 150, "boxes": [{"x": 120, "y": 55, "w": 180, "h": 50, "title": "add4", "T": [{"p": "A", "x": "A = 0111"}, {"p": "B", "x": "B = 0110"}], "B": [{"p": "S", "x": "S"}], "L": [{"p": "C4", "x": "C4"}], "R": [{"p": "C0", "x": "C0 = 0"}]}]})}`,
  input: {kind: "text", accept: ["01101"], label: "C4 S", placeholder: "5 bits"},
  steps: [
   [`Concatenation`, `{C4, S} is a 5-bit value: the carry is the extra MSB of the sum.`,
    `<p>7 + 6 + 0 = 13</p>`],
   [`In binary`, ``,
    `<p>13 = <b>01101</b></p>`]
  ],
  answer: `<b>C4 S = 01101</b>`
 }
]);

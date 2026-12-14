/* Lecture 14 practice problems: Adders and Subtractors (Mano & Ciletti §4.5, 4.12). */
ENES246.addQuestions(14, [
 {
  topic: `The half adder`, ref: `Lecture 14 §4.5 — Example 1, the half adder`, slide: 4, difficulty: 1,
  question: `<p>A half adder adds bits x and y. Which equations give the sum S and carry C?</p>`,
  choices: [`S = x + y, C = xy`, `S = x ⊕ y, C = xy`, `S = xy, C = x ⊕ y`, `S = (x ⊕ y)′, C = x + y`],
  correct: ["B"],
  steps: [
   [`Truth table`, `0+0 = 00, 0+1 = 01, 1+0 = 01, 1+1 = 10 (C S).`, `<p>S column: 0 1 1 0; C column: 0 0 0 1</p>`],
   [`Sum`, `1 when the inputs differ.`, `<p>S = x′y + xy′ = x ⊕ y</p>`],
   [`Carry`, `1 only when both are 1.`, `<p>C = xy</p>`]
  ],
  answer: `<b>S = x ⊕ y, C = xy</b>`
 },
 {
  topic: `The full adder carry`, ref: `Lecture 14 §4.5 — Example 2, the full adder`, slide: 5, difficulty: 2,
  question: `<p>Write the minimal SOP for the full-adder carry out C(x, y, z), where z is the carry in.</p>`,
  input: { kind: "expr", vars: "xyz", m: [3, 5, 6, 7], lits: 6, label: "Carry C" },
  steps: [
   [`Minterms`, `C = 1 when two or more inputs are 1.`, `<p>C = Σm(3, 5, 6, 7)</p>`],
   [`Map`, `Three pairs around m<sub>7</sub>.`, `<p>xy, xz, yz</p>`],
   [`Two half adders form`, `C can also be written using x ⊕ y.`, `<p>C = xy + xz + yz = xy + z(x ⊕ y)</p>`]
  ],
  answer: `<b>C = xy + xz + yz</b>`
 },
 {
  topic: `Ripple-carry trace`, ref: `Lecture 14 §4.5 — Example 3, ripple-carry adder; Your turn 1`, slide: 8, difficulty: 2,
  question: `<p>A 4-bit ripple-carry adder adds A = 1011 and B = 0110 with C<sub>0</sub> = 0. Give the carries C<sub>4</sub>C<sub>3</sub>C<sub>2</sub>C<sub>1</sub> and the sum S<sub>3</sub>…S<sub>0</sub>.</p>`,
  choices: [`C<sub>4</sub>C<sub>3</sub>C<sub>2</sub>C<sub>1</sub> = 1110, S = 1101`, `C<sub>4</sub>C<sub>3</sub>C<sub>2</sub>C<sub>1</sub> = 0110, S = 0001`, `C<sub>4</sub>C<sub>3</sub>C<sub>2</sub>C<sub>1</sub> = 1110, S = 0001`, `C<sub>4</sub>C<sub>3</sub>C<sub>2</sub>C<sub>1</sub> = 0010, S = 1001`],
  correct: ["C"],
  steps: [
   [`Bit 0`, `A<sub>0</sub> + B<sub>0</sub> + C<sub>0</sub> = 1 + 0 + 0.`, `<p>S<sub>0</sub> = 1, C<sub>1</sub> = 0</p>`],
   [`Bit 1`, `1 + 1 + 0.`, `<p>S<sub>1</sub> = 0, C<sub>2</sub> = 1</p>`],
   [`Bits 2 and 3`, `0 + 1 + 1, then 1 + 0 + 1.`, `<p>S<sub>2</sub> = 0, C<sub>3</sub> = 1; S<sub>3</sub> = 0, C<sub>4</sub> = 1</p>`],
   [`Check`, `11 + 6 = 17 = 16 + 1.`, `<p>C<sub>4</sub> = 1, S = 0001 ✔</p>`]
  ],
  answer: `<b>Carries 1110, S = 0001 (C<sub>4</sub> = 1)</b>`
 },
 {
  topic: `Carry lookahead`, ref: `Lecture 14 §4.5 — carry lookahead; Example 4`, slide: 11, difficulty: 3,
  question: `<p>With G<sub>i</sub> = A<sub>i</sub>B<sub>i</sub> and P<sub>i</sub> = A<sub>i</sub> ⊕ B<sub>i</sub>, which expression is the lookahead carry C<sub>3</sub>?</p>`,
  choices: [`G<sub>2</sub>G<sub>1</sub>G<sub>0</sub> + P<sub>2</sub>P<sub>1</sub>P<sub>0</sub>C<sub>0</sub>`,
            `G<sub>2</sub> + P<sub>2</sub>C<sub>2</sub>`,
            `P<sub>2</sub> + G<sub>2</sub>P<sub>1</sub> + G<sub>2</sub>G<sub>1</sub>P<sub>0</sub>`,
            `G<sub>2</sub> + P<sub>2</sub>G<sub>1</sub> + P<sub>2</sub>P<sub>1</sub>G<sub>0</sub> + P<sub>2</sub>P<sub>1</sub>P<sub>0</sub>C<sub>0</sub>`],
  correct: ["D"],
  steps: [
   [`Carry recursion`, `C<sub>i+1</sub> = G<sub>i</sub> + P<sub>i</sub>C<sub>i</sub>.`, `<p>C<sub>1</sub> = G<sub>0</sub> + P<sub>0</sub>C<sub>0</sub></p>`],
   [`Substitute`, `Expand C<sub>2</sub>, then C<sub>3</sub>.`, `<p>C<sub>2</sub> = G<sub>1</sub> + P<sub>1</sub>G<sub>0</sub> + P<sub>1</sub>P<sub>0</sub>C<sub>0</sub></p>`],
   [`C<sub>3</sub>`, `Choice B is correct algebra but still ripples — it waits for C<sub>2</sub>.`, `<p>C<sub>3</sub> = G<sub>2</sub> + P<sub>2</sub>G<sub>1</sub> + P<sub>2</sub>P<sub>1</sub>G<sub>0</sub> + P<sub>2</sub>P<sub>1</sub>P<sub>0</sub>C<sub>0</sub>: two gate levels from the inputs.</p>`]
  ],
  answer: `<b>D</b>`
 },
 {
  topic: `Adder-subtractor`, ref: `Lecture 14 §4.5 — the adder-subtractor; Example 5`, slide: 14, difficulty: 2,
  question: `<p>A 4-bit adder-subtractor (M = 1 subtracts) has A = 0101 and B = 0011. With M = 1, what are the 4-bit result and C<sub>4</sub>?</p>`,
  choices: [`0010, C<sub>4</sub> = 1`, `0010, C<sub>4</sub> = 0`, `1000, C<sub>4</sub> = 0`, `1110, C<sub>4</sub> = 1`],
  correct: ["A"],
  steps: [
   [`What M = 1 does`, `Each B bit passes through an XOR with M, and C<sub>0</sub> = M.`, `<p>B ⊕ 1111 = 1100, C<sub>0</sub> = 1: the adder computes A + B′ + 1 = A − B.</p>`],
   [`Add`, ``, `<p>0101 + 1100 + 1 = 1 0010</p>`],
   [`Interpret`, `For unsigned numbers, C<sub>4</sub> = 1 means no borrow (A ≥ B).`, `<p>Result 0010 = 2 = 5 − 3 ✔, C<sub>4</sub> = 1</p>`]
  ],
  answer: `<b>0010, C<sub>4</sub> = 1</b>`
 },
 {
  topic: `Overflow flag`, ref: `Lecture 14 §4.5 — Example 6, overflow in four cases`, slide: 15, difficulty: 2,
  question: `<p>The 4-bit signed adder computes 0110 + 0101. What are the sum bits, C<sub>3</sub>, C<sub>4</sub> and V = C<sub>3</sub> ⊕ C<sub>4</sub>?</p>`,
  choices: [`1011, C<sub>3</sub> = 0, C<sub>4</sub> = 0, V = 0`, `1011, C<sub>3</sub> = 1, C<sub>4</sub> = 0, V = 1`, `0011, C<sub>3</sub> = 1, C<sub>4</sub> = 1, V = 0`, `1011, C<sub>3</sub> = 1, C<sub>4</sub> = 1, V = 0`],
  correct: ["B"],
  steps: [
   [`Add`, `+6 + (+5).`, `<p>0110 + 0101 = 1011</p>`],
   [`Carries`, `C<sub>3</sub> is the carry INTO the sign bit; C<sub>4</sub> is the carry OUT.`, `<p>Bits 0–2: 110 + 101 = 1011 → carry into bit 3: C<sub>3</sub> = 1. Bit 3: 0 + 0 + 1 = 1, C<sub>4</sub> = 0.</p>`],
   [`Overflow`, `+11 is outside −8…+7.`, `<p>V = 1 ⊕ 0 = 1: overflow.</p>`]
  ],
  answer: `<b>Sum 1011, C<sub>3</sub> = 1, C<sub>4</sub> = 0, V = 1</b>`
 },
 {
  topic: `Adders in Verilog`, ref: `Lecture 14 §4.12 — adders in Verilog`, slide: 18, difficulty: 1,
  question: `<p>Which dataflow statement describes a 4-bit adder with carry in Cin, sum S[3:0] and carry out Cout?</p>`,
  choices: [`<code>assign {S, Cout} = A + B + Cin;</code>`, `<code>assign S = A + B + Cin; assign Cout = S[4];</code>`, `<code>assign {Cout, S} = A + B + Cin;</code>`, `<code>assign S = A ^ B ^ Cin;</code>`],
  correct: ["C"],
  steps: [
   [`Width`, `The sum of two 4-bit numbers needs 5 bits.`, `<p>Concatenate Cout and S into a 5-bit target.</p>`],
   [`Order`, `In {X, Y}, X is the MSB.`, `<p>{Cout, S}: Cout is bit 4.</p>`],
   [`Others`, `S has no bit 4; ^ is bitwise and ignores carries.`, `<p><code>assign {Cout, S} = A + B + Cin;</code></p>`]
  ],
  answer: `<b>C</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Full adder from two half adders`, ref: `Lecture 14 §4.5 — a full adder from two half adders`, slide: 6, difficulty: 1,
  question: `<p>For the inputs shown, give the internal and output values P, G1, S, C as four bits.</p>${ENES246.block({"alt": "Full adder from two half adders: x = 1, y = 0 into HA1 (outputs P, G1); P and z = 1 into HA2 (outputs S, G2); G1 and G2 into an OR gate giving C", "w": 440, "h": 170, "boxes": [{"x": 60, "y": 20, "w": 70, "h": 60, "title": "HA1", "L": [{"p": "", "x": "x=1"}, {"p": "", "x": "y=0"}], "R": [{"p": "s", "len": 1, "open": true}, {"p": "c", "len": 1, "open": true}]}, {"x": 200, "y": 20, "w": 70, "h": 60, "title": "HA2", "L": [{"p": "", "len": 1, "open": true}, {"p": "", "len": 1, "open": true}], "R": [{"p": "s", "len": 1, "open": true}, {"p": "c", "len": 1, "open": true}]}], "wires": [[130, 40, 200, 40], [30, 125, 180, 125, 180, 60, 200, 60], [270, 40, 380, 40], [130, 60, 150, 60, 150, 140, 320, 140], [270, 60, 300, 60, 300, 120, 320, 120], [356, 130, 380, 130]], "gates": [{"id": "o", "t": "OR", "in": ["", ""], "x": 316, "y": 130}], "text": [[24, 125, "z=1", "e"], [165, 32, "P", "m", 12], [140, 150, "G1", "m", 12], [288, 52, "G2", "m", 12], [386, 40, "S", "s"], [386, 130, "C", "s"]]})}`,
  input: {kind: "text", accept: ["1001"], label: "P G1 S C", placeholder: "4 bits"},
  steps: [
   [`HA1`, `s = x ⊕ y, c = xy.`,
    `<p>P = 1 ⊕ 0 = 1; G1 = 0</p>`],
   [`HA2`, `Adds z to P.`,
    `<p>S = 1 ⊕ 1 = 0; G2 = 1·1 = 1</p>`],
   [`Carry`, `C = G1 + G2.`,
    `<p>C = 1 → <b>1001</b>. Check: 1 + 0 + 1 = 2 = (CS) = 10 ✔</p>`]
  ],
  answer: `<b>P G1 S C = 1001</b>`
 },
 {
  topic: `Ripple-carry trace`, ref: `Lecture 14 §4.5 — Example 3, ripple-carry adder`, slide: 7, difficulty: 2,
  question: `<p>Trace the ripple-carry adder for A = 1011, B = 0111, C0 = 0. Give the carries C4 C3 C2 C1.</p>${ENES246.block({"alt": "4-bit ripple-carry adder, A = 1011, B = 0111, C0 = 0", "w": 500, "h": 160, "boxes": [{"x": 370, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "1", "len": 22}, {"p": "", "x": "1", "len": 22}], "B": [{"p": "", "x": "S0"}]}, {"x": 260, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "1", "len": 22}, {"p": "", "x": "1", "len": 22}], "B": [{"p": "", "x": "S1"}]}, {"x": 150, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "0", "len": 22}, {"p": "", "x": "1", "len": 22}], "B": [{"p": "", "x": "S2"}]}, {"x": 40, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "1", "len": 22}, {"p": "", "x": "0", "len": 22}], "B": [{"p": "", "x": "S3"}]}], "wires": [[370, 90, 324, 90], [260, 90, 214, 90], [150, 90, 104, 90], [40, 90, -6, 90], [460, 90, 434, 90]], "text": [[402, 12, "A0   B0", "m", 12], [347, 82, "C1", "m", 12], [292, 12, "A1   B1", "m", 12], [237, 82, "C2", "m", 12], [182, 12, "A2   B2", "m", 12], [127, 82, "C3", "m", 12], [72, 12, "A3   B3", "m", 12], [17, 82, "C4", "m", 12], [462, 82, "C0 = 0", "m", 12]]})}`,
  input: {kind: "text", accept: ["1111"], label: "C4 C3 C2 C1", placeholder: "4 bits"},
  steps: [
   [`Stage by stage`, `C<sub>i+1</sub> = A<sub>i</sub>B<sub>i</sub> + C<sub>i</sub>(A<sub>i</sub> ⊕ B<sub>i</sub>); start at bit 0.`,
    `<table><tr><th>i</th><th>A<sub>i</sub></th><th>B<sub>i</sub></th><th>C<sub>i</sub></th><th>S<sub>i</sub></th><th>C<sub>i+1</sub></th></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>2</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>3</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td></tr></table>`],
   [`Carries`, ``,
    `<p><b>C4 C3 C2 C1 = 1111</b>; S = 0010. Check: 11 + 7 + 0 = 18 ✔</p>`]
  ],
  answer: `<b>1111</b>`
 },
 {
  topic: `Carry lookahead by hand`, ref: `Lecture 14 §4.5 — Example 4, lookahead by hand`, slide: 12, difficulty: 2,
  question: `<p>With G<sub>i</sub> = A<sub>i</sub>B<sub>i</sub> and P<sub>i</sub> = A<sub>i</sub> ⊕ B<sub>i</sub>, find C<sub>3</sub> by lookahead (C0 = 1).</p>${ENES246.bits({"alt": "A = 1010 and B = 0110, bit 3 on the left", "rows": [{"label": "A", "bits": "1010", "top": ["3", "2", "1", "0"]}, {"label": "B", "bits": "0110"}, {"label": "G", "bits": "????"}, {"label": "P", "bits": "????"}], "lw": 30})}`,
  input: {kind: "text", accept: ["1"], label: "C3", placeholder: "0 or 1"},
  steps: [
   [`G and P`, `Generate: both 1. Propagate: exactly one 1.`,
    `<p>G3..G0 = 0010; P3..P0 = 1100</p>`],
   [`Lookahead equation`, `C<sub>i+1</sub> = G<sub>i</sub> + P<sub>i</sub>C<sub>i</sub>, expanded so every carry is two levels.`,
    `<p>C3 = G2 + P2G1 + P2P1G0 + P2P1P0C0</p>`],
   [`Evaluate`, ``,
    `<p><b>C3 = 1</b> (C1..C4 = 0111)</p>`]
  ],
  answer: `<b>C3 = 1</b>`
 },
 {
  topic: `Adder-subtractor in subtract mode`, ref: `Lecture 14 §4.5 — the adder-subtractor; Example 5, both modes`, slide: 14, difficulty: 2,
  question: `<p>With M = 1 the circuit computes A − B for the unsigned numbers A = 0101, B = 0011. What are S and C4?</p>${ENES246.block({"alt": "4-bit adder-subtractor with M = 1: each B bit passes an XOR with M; M is also the carry in", "w": 420, "h": 170, "boxes": [{"x": 120, "y": 60, "w": 200, "h": 50, "title": "4-bit adder", "T": [{"p": "A", "x": "0101"}, {"p": "B ⊕ M", "x": "B = 0011"}], "B": [{"p": "S", "x": "S"}], "L": [{"p": "C_4", "x": "C4"}], "R": [{"p": "C_0", "x": "M = 1"}]}]})}`,
  choices: [`S = 0011, C4 = 1`, `S = 0010, C4 = 0`, `S = 1000, C4 = 0`, `S = 0010, C4 = 1`],
  correct: ["D"],
  steps: [
   [`XOR with M = 1 inverts B`, `B ⊕ 1 = B′; C0 = M = 1 adds the 1 of the 2's complement.`,
    `<p>0101 + 1100 + 1</p>`],
   [`Add`, ``,
    `<p>= 1 0010</p>`],
   [`Interpret`, `Unsigned: C4 = 1 means A ≥ B (no borrow); C4 = 0 means the result is negative, in 2's complement.`,
    `<p><b>S = 0010, C4 = 1</b>: 5 − 3 = 2</p>`]
  ],
  answer: `<b>S = 0010, C4 = 1</b>`
 },
 {
  topic: `Overflow from the last two carries`, ref: `Lecture 14 §4.5 — Example 6, overflow in four cases`, slide: 15, difficulty: 2,
  question: `<p>A and B are 4-bit signed (2's complement) numbers. Adding them, what are the carry into the sign bit C3, the carry out C4, and the overflow flag V = C3 ⊕ C4?</p>${ENES246.bits({"alt": "4-bit signed operands A = 0110 and B = 0101", "rows": [{"label": "A", "bits": "0110", "top": ["sign", "", "", ""], "hl": [0]}, {"label": "B", "bits": "0101", "hl": [0]}, {"label": "S", "bits": "????"}], "lw": 30})}`,
  choices: [`C3 = 1, C4 = 0, V = 1`, `C3 = 0, C4 = 1, V = 1`, `C3 = 0, C4 = 0, V = 0`, `C3 = 1, C4 = 1, V = 0`],
  correct: ["A"],
  steps: [
   [`Add`, ``,
    `<p>0110 + 0101 = 0 1011; C3 = carry out of bit 2 = 1</p>`],
   [`V`, `Overflow when the carries into and out of the sign bit differ.`,
    `<p>V = 1 ⊕ 0 = 1. Check: 6 + 5 = 11, range −8…+7 → overflow</p>`]
  ],
  answer: `<b>C3 = 1, C4 = 0, V = 1</b>`
 },
 {
  topic: `Ripple-carry delay`, ref: `Lecture 14 §4.5 — carry lookahead (why ripple is slow)`, slide: 11, difficulty: 2,
  question: `<p>An 16-bit ripple-carry adder is a chain of full adders like the 4-bit section below. In each full adder the carry passes 2 gate levels, and S<sub>i</sub> is one more level (an XOR) after C<sub>i</sub>. With 10 ns per gate level, how long until S<sub>15</sub> is valid in the worst case? (Ignore the time to form A<sub>i</sub> ⊕ B<sub>i</sub>.)</p>${ENES246.block({"alt": "Chain of full adders; the carry ripples from C0 to C16", "w": 500, "h": 160, "boxes": [{"x": 370, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "", "len": 22}, {"p": "", "x": "", "len": 22}], "B": [{"p": "", "x": "S0"}]}, {"x": 260, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "", "len": 22}, {"p": "", "x": "", "len": 22}], "B": [{"p": "", "x": "S1"}]}, {"x": 150, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "", "len": 22}, {"p": "", "x": "", "len": 22}], "B": [{"p": "", "x": "S2"}]}, {"x": 40, "y": 60, "w": 64, "h": 60, "title": "FA", "T": [{"p": "", "x": "", "len": 22}, {"p": "", "x": "", "len": 22}], "B": [{"p": "", "x": "S3"}]}], "wires": [[370, 90, 324, 90], [260, 90, 214, 90], [150, 90, 104, 90], [40, 90, -6, 90], [460, 90, 434, 90]], "text": [[402, 12, "A0   B0", "m", 12], [347, 82, "C1", "m", 12], [292, 12, "A1   B1", "m", 12], [237, 82, "C2", "m", 12], [182, 12, "A2   B2", "m", 12], [127, 82, "C3", "m", 12], [72, 12, "A3   B3", "m", 12], [17, 82, "C4", "m", 12], [462, 82, "C0", "m", 12]]})}`,
  input: {kind: "num", accept: [310], label: "Delay (ns)"},
  steps: [
   [`Carry to the last stage`, `The carry must ripple through n − 1 stages before reaching the last one.`,
    `<p>C<sub>15</sub> ready after 15 × 2 × 10 = 300 ns</p>`],
   [`Last sum bit`, `One more XOR level.`,
    `<p>300 + 10 = <b>310 ns</b></p>`]
  ],
  answer: `<b>310 ns</b>`
 },
 {
  topic: `An adder in Verilog`, ref: `Lecture 14 §4.12 — adders in Verilog`, slide: 18, difficulty: 1,
  question: `<p>What are C4 and S? Type the 5 bits C4 S3 S2 S1 S0.</p><pre class="pp-code">module add4 (input [3:0] A, B, input C0, output [3:0] S, output C4);
  assign {C4, S} = A + B + C0;
endmodule</pre>${ENES246.block({"alt": "4-bit adder with inputs A, B, C0 and outputs S, C4", "w": 400, "h": 150, "boxes": [{"x": 120, "y": 55, "w": 180, "h": 50, "title": "add4", "T": [{"p": "A", "x": "A = 1100"}, {"p": "B", "x": "B = 0101"}], "B": [{"p": "S", "x": "S"}], "L": [{"p": "C4", "x": "C4"}], "R": [{"p": "C0", "x": "C0 = 1"}]}]})}`,
  input: {kind: "text", accept: ["10010"], label: "C4 S", placeholder: "5 bits"},
  steps: [
   [`Concatenation`, `{C4, S} is a 5-bit value: the carry is the extra MSB of the sum.`,
    `<p>12 + 5 + 1 = 18</p>`],
   [`In binary`, ``,
    `<p>18 = <b>10010</b></p>`]
  ],
  answer: `<b>C4 S = 10010</b>`
 }
]);

/* Lecture 29 practice problems: Comprehensive Final Review (all chapters). */
ENES246.addQuestions(29, [
 {
  topic: `Signed arithmetic`, ref: `Lecture 29 Review 1 — signed arithmetic (§1.6)`, slide: 4, difficulty: 2,
  question: `<p>In 8-bit 2's complement, compute (−100) + (−50). What 8-bit pattern results, and is there overflow?</p>`,
  choices: [`0110 1010, no overflow`, `1001 0110, no overflow`, `0110 1010, overflow`, `1110 1010, overflow`],
  correct: ["C"],
  steps: [
   [`Encode`, `100 = 0110 0100, 50 = 0011 0010.`, `<p>−100 = 1001 1100, −50 = 1100 1110</p>`],
   [`Add`, `Discard the carry out of bit 7.`, `<p>1001 1100 + 1100 1110 = (1) 0110 1010</p>`],
   [`Overflow`, `Two negatives gave a positive (+106); −150 < −128.`, `<p>Overflow.</p>`]
  ],
  answer: `<b>0110 1010, overflow</b>`
 },
 {
  topic: `K-map with don't cares`, ref: `Lecture 29 Review 2 — K-map with don't cares (§3.5)`, slide: 5, difficulty: 2,
  question: `<p>Simplify F(A,B,C,D) = Σm(0, 2, 8, 10, 13) with d(5, 7, 15).</p>` + ENES246.kmap("ABCD", [0, 2, 8, 10, 13], [5, 7, 15]),
  input: { kind: "expr", vars: "ABCD", m: [0, 2, 8, 10, 13], dc: [5, 7, 15], lits: 4, label: "Minimal SOP for F" },
  steps: [
   [`Corners`, `0, 2, 8, 10.`, `<p>B′D′</p>`],
   [`m<sub>13</sub>`, `Use the don't cares 5, 7, 15.`, `<p>5, 7, 13, 15 → BD</p>`],
   [`Write F`, `A smaller group for 13 (ABC′D or ABD) would cost more literals.`, `<p>F = B′D′ + BD</p>`]
  ],
  answer: `<b>F = B′D′ + BD</b>`
 },
 {
  topic: `Function on a 4-to-1 MUX`, ref: `Lecture 29 Review 3 — function on a MUX (§4.11)`, slide: 6, difficulty: 2,
  question: `<p>Implement F(x,y,z) = Σm(0, 3, 5, 6) on a 4-to-1 MUX with xy on the selects. Give I<sub>0</sub>…I<sub>3</sub>.</p>`,
  input: { kind: "text", accept: ["z',z,z,z'"], label: "I0 … I3", placeholder: "z', …", help: "Write z′ as z'. Commas and spaces are ignored." },
  steps: [
   [`Pairs`, `xy = 00: m<sub>0</sub>, m<sub>1</sub>; 01: m<sub>2</sub>, m<sub>3</sub>; 10: m<sub>4</sub>, m<sub>5</sub>; 11: m<sub>6</sub>, m<sub>7</sub>.`, `<p>(1,0), (0,1), (0,1), (1,0)</p>`],
   [`Residuals`, `(1,0) → z′; (0,1) → z.`, `<p>z′, z, z, z′</p>`],
   [`Recognize`, ``, `<p>F = x ⊕ y ⊕ z′ — the even-parity (XNOR) function of three bits.</p>`]
  ],
  answer: `<b>I<sub>0</sub>…I<sub>3</sub> = z′, z, z, z′</b>`
 },
 {
  topic: `Design a counter`, ref: `Lecture 29 Review 4 — design a counter (§5.8, 6.4)`, slide: 8, difficulty: 3,
  question: `<p>A 2-bit counter AB with D flip-flops counts 00 → 01 → 11 → 10 → 00 (Gray order). Find D<sub>A</sub>.</p>`,
  input: { kind: "expr", vars: "AB", m: [1, 3], lits: 1, label: "D_A" },
  steps: [
   [`Next-state table`, `List each present state and its next.`, `<p>00→01, 01→11, 11→10, 10→00</p>`],
   [`A column`, `A(t+1) for states 00, 01, 10, 11.`, `<p>A(t+1) = 0, 1, 0, 1 for AB = 00, 01, 10, 11 → Σm(1, 3)</p>`],
   [`Simplify`, `Also find D<sub>B</sub>.`, `<p>D<sub>A</sub> = B; D<sub>B</sub> = A′ (B(t+1) = 1, 1, 0, 0).</p>`]
  ],
  answer: `<b>D<sub>A</sub> = B</b> (and D<sub>B</sub> = A′)`
 },
 {
  topic: `Johnson counter decoding`, ref: `Lecture 29 Review 5 — a Johnson counter (§6.5)`, slide: 12, difficulty: 2,
  question: `<p>A 4-bit Johnson counter ABCE (sequence 0000, 1000, 1100, 1110, 1111, 0111, 0011, 0001) needs a decode gate for state 1100. Which 2-input AND works?</p>`,
  choices: [`C′·E′`, `A·B`, `A·E′`, `B·C′`],
  correct: ["D"],
  steps: [
   [`Johnson decoding`, `Each state is identified by one adjacent pair 10 (or the end bits).`, `<p>In 1100 the 1→0 boundary is between B and C.</p>`],
   [`Check uniqueness`, `Is BC′ = 1 in any other state?`, `<p>BC′ = 1 only in 1100 ✔. AB = 1 also in 1110 and 1111 ✗.</p>`],
   [`Others`, ``, `<p>AE′ is 1 in 1000, 1100, 1110 ✗; C′E′ in 0000, 1000, 1100 ✗.</p>`]
  ],
  answer: `<b>B·C′</b>`
 },
 {
  topic: `Memory expansion`, ref: `Lecture 29 Review 6 — memory expansion (§7.3)`, slide: 13, difficulty: 2,
  question: `<p>How many 2K × 4 chips are needed for a 16K × 8 memory, and what size decoder selects the rows?</p>`,
  choices: [`16 chips, 3-to-8 decoder`, `8 chips, 3-to-8 decoder`, `16 chips, 2-to-4 decoder`, `32 chips, 4-to-16 decoder`],
  correct: ["A"],
  steps: [
   [`Width`, `8-bit words from 4-bit chips.`, `<p>2 chips per row</p>`],
   [`Depth`, `16K / 2K.`, `<p>8 rows → 3-to-8 decoder (A<sub>13</sub>A<sub>12</sub>A<sub>11</sub>)</p>`],
   [`Total`, ``, `<p>2 × 8 = 16 chips</p>`]
  ],
  answer: `<b>16 chips, 3-to-8 decoder</b>`
 },
 {
  topic: `Hamming (7,4) encode`, ref: `Lecture 29 Review 7 — Hamming (7,4) (§7.4)`, slide: 14, difficulty: 2,
  question: `<p>Encode data D3 D5 D6 D7 = 1 0 1 1 in a Hamming (7,4) code with even parity. Give positions 1–7.</p>`,
  input: { kind: "text", accept: ["0110011"], label: "Code word", placeholder: "7 bits" },
  steps: [
   [`P1`, `P1 covers 3, 5, 7.`, `<p>1 ⊕ 0 ⊕ 1 = 0</p>`],
   [`P2, P4`, `P2 covers 3, 6, 7; P4 covers 5, 6, 7.`, `<p>P2 = 1 ⊕ 1 ⊕ 1 = 1; P4 = 0 ⊕ 1 ⊕ 1 = 0</p>`],
   [`Assemble`, `P1 P2 D3 P4 D5 D6 D7.`, `<p>0 1 1 0 0 1 1</p>`]
  ],
  answer: `<b>0110011</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Signed arithmetic`, ref: `Lecture 29 Review 1 — signed arithmetic (§1.6)`, slide: 4, difficulty: 2,
  question: `<p>Write −66 and −70 in 8-bit signed 2's complement and add them as the hardware does. What 8-bit result is produced, and does overflow occur?</p>${ENES246.bits({"alt": "8-bit registers holding −66 and −70 in 2's complement (to find) and their sum", "rows": [{"label": "−66", "bits": "????????", "top": ["7", "6", "5", "4", "3", "2", "1", "0"]}, {"label": "−70", "bits": "????????"}, {"label": "sum", "bits": "????????"}], "lw": 50})}`,
  choices: [`01111000, no overflow`, `11111000, overflow`, `10000111, no overflow`, `01111000, overflow`],
  correct: ["D"],
  steps: [
   [`Encode`, `Write the magnitude in binary, invert every bit, add 1.`,
    `<p>−66 = 10111110; −70 = 10111010</p>`],
   [`Add and keep 8 bits`, `Discard the carry out of bit 7.`,
    `<p>10111110 + 10111010 = 1 01111000 → <b>01111000</b> = +120</p>`],
   [`Overflow?`, `Two negatives must give a negative; equivalently V = carry into the sign bit ⊕ carry out of it.`,
    `<p>True sum −136 is outside −128 … +127, so <b>overflow</b>.</p>`]
  ],
  answer: `<b>01111000, overflow</b>`
 },
 {
  topic: `K-map with don't cares`, ref: `Lecture 29 Review 2 — K-map with don't cares (§3.5)`, slide: 5, difficulty: 2,
  question: `<p>Simplify F(A, B, C, D) = Σm(2, 6, 7, 10, 14) with don't cares d(A, B, C, D) = Σ(3, 11, 15). Use an X as 1 only if it makes a group larger.</p>${ENES246.kmap("ABCD", [2, 6, 7, 10, 14], [3, 11, 15])}`,
  input: {kind: "expr", vars: "ABCD", m: [2, 6, 7, 10, 14], label: "F =", dc: [3, 11, 15], lits: 1},
  steps: [
   [`Plot the map`, `Put a 1 in each minterm cell and an X in each don't-care cell.`,
    `<p>Σm(2, 6, 7, 10, 14) + dΣ(3, 11, 15)</p>`],
   [`Find the largest groups`, `Groups of 1, 2, 4, 8 adjacent cells; the map wraps around its edges.`,
    `<p>Prime implicants: C</p>`],
   [`Pick a minimum cover`, `Take the essential primes first, then the fewest others to cover the rest.`,
    `<p>Essential: C</p><p><b>F = C</b> (1 literals)</p>`]
  ],
  answer: `<b>F = C</b>`
 },
 {
  topic: `Function on a 4-to-1 MUX`, ref: `Lecture 29 Review 3 — function on a MUX (§4.11)`, slide: 6, difficulty: 2,
  question: `<p>Find the function F(A, B, C) of this multiplexer as a minimal sum of products.</p>${ENES246.block({"alt": "4-to-1 MUX with S1 = A, S0 = B and data inputs I0..I3 = 1, C′, C, 0", "w": 300, "h": 180, "boxes": [{"x": 110, "y": 10, "w": 100, "h": 120, "title": "4-to-1", "sub": "MUX", "L": [{"p": "I_0", "x": "1"}, {"p": "I_1", "x": "C′"}, {"p": "I_2", "x": "C"}, {"p": "I_3", "x": "0"}], "B": [{"p": "S_1", "x": "A"}, {"p": "S_0", "x": "B"}], "R": [{"p": "Y", "x": "F"}]}]})}`,
  input: {kind: "expr", vars: "ABC", m: [0, 1, 2, 5], label: "F =", lits: 4},
  steps: [
   [`Each select code picks one input`, `F = A′B′I<sub>0</sub> + A′B I<sub>1</sub> + AB′I<sub>2</sub> + AB I<sub>3</sub>.`,
    `<p>A′B′·1 + A′B·C′ + AB′·C</p>`],
   [`Minterms`, ``,
    `<p>F = Σm(0, 1, 2, 5)</p>`],
   [`Simplify`, ``,
    `<p><b>F = A′C′ + B′C</b></p>`]
  ],
  answer: `<b>F = A′C′ + B′C</b>`
 },
 {
  topic: `Design a counter`, ref: `Lecture 29 Review 4 — design a counter (§5.8, 6.4)`, slide: 8, difficulty: 2,
  question: `<p>The counter (ABC, A = MSB) follows the sequence shown with T flip-flops. Unused states are don't cares. Find a minimal SOP for <b>T<sub>B</sub></b>.</p>${ENES246.states({"alt": "Count sequence 000 → 001 → 011 → 111 → 110 → 100 and back", "w": 320, "h": 240, "states": [{"id": "000", "label": "000", "x": 70.0, "y": 120.0}, {"id": "001", "label": "001", "x": 115.0, "y": 197.9}, {"id": "011", "label": "011", "x": 205.0, "y": 197.9}, {"id": "111", "label": "111", "x": 250.0, "y": 120.0}, {"id": "110", "label": "110", "x": 205.0, "y": 42.1}, {"id": "100", "label": "100", "x": 115.0, "y": 42.1}], "edges": [{"from": "000", "to": "001"}, {"from": "001", "to": "011"}, {"from": "011", "to": "111"}, {"from": "111", "to": "110"}, {"from": "110", "to": "100"}, {"from": "100", "to": "000"}], "r": 22})}`,
  input: {kind: "expr", vars: "ABC", m: [1, 6], label: "T_B =", dc: [2, 5], lits: 4},
  steps: [
   [`T = 1 where the bit changes`, `Q⁺ = T ⊕ Q, so T = Q ⊕ Q⁺.`,
    `<table><tr><th>ABC</th><th>next</th><th>T<sub>B</sub></th></tr><tr><td>000</td><td>001</td><td>0</td></tr><tr><td>001</td><td>011</td><td>1</td></tr><tr><td>011</td><td>111</td><td>0</td></tr><tr><td>111</td><td>110</td><td>0</td></tr><tr><td>110</td><td>100</td><td>1</td></tr><tr><td>100</td><td>000</td><td>0</td></tr></table>`],
   [`Map with don't cares`, ``,
    `${ENES246.kmap("ABC", [1, 6], [2, 5])}`],
   [`Simplify`, ``,
    `<p><b>T<sub>B</sub> = BC′ + B′C</b></p>`]
  ],
  answer: `<b>T<sub>B</sub> = BC′ + B′C</b>`
 },
 {
  topic: `Johnson counter decoding`, ref: `Lecture 29 Review 5 — a Johnson counter (§6.5)`, slide: 12, difficulty: 2,
  question: `<p>The 4-bit Johnson counter starts at 0000 (state 0). Which 2-input AND gate decodes state 2?</p>${ENES246.block({"alt": "4-bit Johnson counter: flip-flops A, B, C, D; the complement of the last output feeds the first", "w": 550, "h": 150, "boxes": [{"x": 60, "y": 30, "w": 60, "h": 70, "title": "A", "L": [{"p": "D", "len": 26, "open": false, "x": "D′"}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 170, "y": 30, "w": 60, "h": 70, "title": "B", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 280, "y": 30, "w": 60, "h": 70, "title": "C", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 390, "y": 30, "w": 60, "h": 70, "title": "D", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}], "wires": [[120, 53, 170, 53], [48, 77, 48, 125], [48, 77, 60, 77], [230, 53, 280, 53], [158, 77, 158, 125], [158, 77, 170, 77], [340, 53, 390, 53], [268, 77, 268, 125], [268, 77, 280, 77], [378, 77, 378, 125], [378, 77, 390, 77], [450, 53, 480, 53], [30, 125, 378, 125]], "text": [[24, 125, "clk", "e"], [486, 53, "", "s"]]})}`,
  choices: [`AB`, `A′D′`, `BC′`, `AD`],
  correct: ["C"],
  steps: [
   [`Sequence`, `8 states: 1s fill from the left, then 0s.`,
    `<p>0: 0000, 1: 1000, 2: 1100, 3: 1110, 4: 1111, 5: 0111, 6: 0011, 7: 0001</p>`],
   [`Decode`, `Each state is the only one with a particular adjacent pair (or end pair).`,
    `<p>State 2 = 1100 → <b>BC′</b></p>`]
  ],
  answer: `<b>BC′</b>`
 },
 {
  topic: `Which chip?`, ref: `Lecture 29 Review 6 — memory expansion (§7.3)`, slide: 13, difficulty: 1,
  question: `<p>In this 4K × 8 memory, which chip (0–3) holds address 3FF<sub>16</sub>?</p>${ENES246.block({"alt": "4K × 8 memory from four 1K × 8 chips; A11 A10 drive a 2-to-4 decoder whose outputs are the chip selects", "w": 420, "h": 220, "boxes": [{"x": 90, "y": 30, "w": 80, "h": 160, "title": "2-to-4", "sub": "decoder", "L": [{"p": "", "x": "A11 A10", "len": 18}]}, {"x": 240, "y": 34, "w": 150, "h": 32, "title": "1K × 8 #0"}, {"x": 240, "y": 74, "w": 150, "h": 32, "title": "1K × 8 #1"}, {"x": 240, "y": 114, "w": 150, "h": 32, "title": "1K × 8 #2"}, {"x": 240, "y": 154, "w": 150, "h": 32, "title": "1K × 8 #3"}], "wires": [[170, 50, 240, 50], [170, 90, 240, 90], [170, 130, 240, 130], [170, 170, 240, 170]], "text": [[232, 44, "CS", "e", 10], [232, 84, "CS", "e", 10], [232, 124, "CS", "e", 10], [232, 164, "CS", "e", 10], [230, 210, "low address bits and the data bus go to every chip", "m", 12]]})}`,
  input: {kind: "num", accept: [0], label: "Chip number"},
  steps: [
   [`Split the address`, `12 bits: A11A10 select the chip, A9–A0 the word inside it.`,
    `<p>3FF<sub>16</sub> = 0011 1111 1111</p>`],
   [`Chip`, ``,
    `<p>A11A10 = 00 → <b>chip #0</b> (range 000–3FF)</p>`]
  ],
  answer: `<b>chip #0</b>`
 },
 {
  topic: `SEC-DED`, ref: `Lecture 29 Review 7 — Hamming (7,4) (§7.4)`, slide: 14, difficulty: 3,
  question: `<p>A (7,4) Hamming word with an extra overall even-parity bit P arrives as shown. The syndrome is 000. What should the decoder conclude?</p>${ENES246.bits({"alt": "Received 7-bit Hamming word plus overall parity P: 01111000", "rows": [{"bits": "01111000", "top": ["1", "2", "3", "4", "5", "6", "7", "P"], "hl": [7]}], "cw": 28})}`,
  choices: [`no error`, `single error at position 0: correct it`, `double error: detect, do not correct`, `single error at position 1: correct it`],
  correct: ["A"],
  steps: [
   [`Syndrome`, ``,
    `<p>C4C2C1 = 000</p>`],
   [`Overall parity`, `Even over all 8 bits means an even number of errors.`,
    `<p>even</p>`],
   [`Rule`, `syndrome 0 & even: none; ≠0 & odd: one, correct; ≠0 & even: two, detect only.`,
    `<p><b>no error</b></p>`]
  ],
  answer: `<b>no error</b>`
 }
]);

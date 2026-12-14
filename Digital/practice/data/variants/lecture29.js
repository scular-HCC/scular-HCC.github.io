/* Lecture 29, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(29, [
 {
  variantOf: "L29-8",
  question: `<p>Write −15 and −100 in 8-bit signed 2's complement and add them as the hardware does. What 8-bit result is produced, and does overflow occur?</p>${ENES246.bits({"alt": "8-bit registers holding −15 and −100 in 2's complement (to find) and their sum", "rows": [{"label": "−15", "bits": "????????", "top": ["7", "6", "5", "4", "3", "2", "1", "0"]}, {"label": "−100", "bits": "????????"}, {"label": "sum", "bits": "????????"}], "lw": 50})}`,
  choices: [`10001101, no overflow`, `10001101, overflow`, `00001101, no overflow`, `01110010, no overflow`],
  correct: ["A"],
  steps: [
   [`Encode`, `Write the magnitude in binary, invert every bit, add 1.`,
    `<p>−15 = 11110001; −100 = 10011100</p>`],
   [`Add and keep 8 bits`, `Discard the carry out of bit 7.`,
    `<p>11110001 + 10011100 = 1 10001101 → <b>10001101</b> = −115</p>`],
   [`Overflow?`, `Two negatives must give a negative; equivalently V = carry into the sign bit ⊕ carry out of it.`,
    `<p>True sum −115 is inside −128 … +127, so <b>no overflow</b>.</p>`]
  ],
  answer: `<b>10001101, no overflow</b>`
 },
 {
  variantOf: "L29-9",
  question: `<p>Simplify F(A, B, C, D) = Σm(0, 1, 4, 5, 9) with don't cares d(A, B, C, D) = Σ(8, 12, 13). Use an X as 1 only if it makes a group larger.</p>${ENES246.kmap("ABCD", [0, 1, 4, 5, 9], [8, 12, 13])}`,
  input: {kind: "expr", vars: "ABCD", m: [0, 1, 4, 5, 9], label: "F =", dc: [8, 12, 13], lits: 1},
  steps: [
   [`Plot the map`, `Put a 1 in each minterm cell and an X in each don't-care cell.`,
    `<p>Σm(0, 1, 4, 5, 9) + dΣ(8, 12, 13)</p>`],
   [`Find the largest groups`, `Groups of 1, 2, 4, 8 adjacent cells; the map wraps around its edges.`,
    `<p>Prime implicants: C′</p>`],
   [`Pick a minimum cover`, `Take the essential primes first, then the fewest others to cover the rest.`,
    `<p>Essential: C′</p><p><b>F = C′</b> (1 literals)</p>`]
  ],
  answer: `<b>F = C′</b>`
 },
 {
  variantOf: "L29-10",
  question: `<p>Find the function F(A, B, C) of this multiplexer as a minimal sum of products.</p>${ENES246.block({"alt": "4-to-1 MUX with S1 = A, S0 = B and data inputs I0..I3 = 0, C, 1, C′", "w": 300, "h": 180, "boxes": [{"x": 110, "y": 10, "w": 100, "h": 120, "title": "4-to-1", "sub": "MUX", "L": [{"p": "I_0", "x": "0"}, {"p": "I_1", "x": "C"}, {"p": "I_2", "x": "1"}, {"p": "I_3", "x": "C′"}], "B": [{"p": "S_1", "x": "A"}, {"p": "S_0", "x": "B"}], "R": [{"p": "Y", "x": "F"}]}]})}`,
  input: {kind: "expr", vars: "ABC", m: [3, 4, 5, 6], label: "F =", lits: 7},
  steps: [
   [`Each select code picks one input`, `F = A′B′I<sub>0</sub> + A′B I<sub>1</sub> + AB′I<sub>2</sub> + AB I<sub>3</sub>.`,
    `<p>A′B·C + AB′·1 + AB·C′</p>`],
   [`Minterms`, ``,
    `<p>F = Σm(3, 4, 5, 6)</p>`],
   [`Simplify`, ``,
    `<p><b>F = AB′ + AC′ + A′BC</b></p>`]
  ],
  answer: `<b>F = AB′ + AC′ + A′BC</b>`
 },
 {
  variantOf: "L29-11",
  question: `<p>The counter (ABC, A = MSB) follows the sequence shown with T flip-flops. Unused states are don't cares. Find a minimal SOP for <b>T<sub>C</sub></b>.</p>${ENES246.states({"alt": "Count sequence 001 → 010 → 100 → 111 and back", "w": 320, "h": 240, "states": [{"id": "001", "label": "001", "x": 70.0, "y": 120.0}, {"id": "010", "label": "010", "x": 160.0, "y": 210.0}, {"id": "100", "label": "100", "x": 250.0, "y": 120.0}, {"id": "111", "label": "111", "x": 160.0, "y": 30.0}], "edges": [{"from": "001", "to": "010"}, {"from": "010", "to": "100"}, {"from": "100", "to": "111"}, {"from": "111", "to": "001"}], "r": 22})}`,
  input: {kind: "expr", vars: "ABC", m: [1, 4], label: "T_C =", dc: [0, 3, 5, 6], lits: 1},
  steps: [
   [`T = 1 where the bit changes`, `Q⁺ = T ⊕ Q, so T = Q ⊕ Q⁺.`,
    `<table><tr><th>ABC</th><th>next</th><th>T<sub>C</sub></th></tr><tr><td>001</td><td>010</td><td>1</td></tr><tr><td>010</td><td>100</td><td>0</td></tr><tr><td>100</td><td>111</td><td>1</td></tr><tr><td>111</td><td>001</td><td>0</td></tr></table>`],
   [`Map with don't cares`, ``,
    `${ENES246.kmap("ABC", [1, 4], [0, 3, 5, 6])}`],
   [`Simplify`, ``,
    `<p><b>T<sub>C</sub> = B′</b></p>`]
  ],
  answer: `<b>T<sub>C</sub> = B′</b>`
 },
 {
  variantOf: "L29-12",
  question: `<p>The 4-bit Johnson counter starts at 0000 (state 0). Which 2-input AND gate decodes state 7?</p>${ENES246.block({"alt": "4-bit Johnson counter: flip-flops A, B, C, D; the complement of the last output feeds the first", "w": 550, "h": 150, "boxes": [{"x": 60, "y": 30, "w": 60, "h": 70, "title": "A", "L": [{"p": "D", "len": 26, "open": false, "x": "D′"}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 170, "y": 30, "w": 60, "h": 70, "title": "B", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 280, "y": 30, "w": 60, "h": 70, "title": "C", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}, {"x": 390, "y": 30, "w": 60, "h": 70, "title": "D", "L": [{"p": "D", "len": 1, "open": true, "x": ""}, {"p": "", "clk": true, "bub": false}], "R": [{"p": "Q", "len": 1, "open": true}], "T": []}], "wires": [[120, 53, 170, 53], [48, 77, 48, 125], [48, 77, 60, 77], [230, 53, 280, 53], [158, 77, 158, 125], [158, 77, 170, 77], [340, 53, 390, 53], [268, 77, 268, 125], [268, 77, 280, 77], [378, 77, 378, 125], [378, 77, 390, 77], [450, 53, 480, 53], [30, 125, 378, 125]], "text": [[24, 125, "clk", "e"], [486, 53, "", "s"]]})}`,
  choices: [`AB`, `A′D′`, `C′D`, `AD`],
  correct: ["C"],
  steps: [
   [`Sequence`, `8 states: 1s fill from the left, then 0s.`,
    `<p>0: 0000, 1: 1000, 2: 1100, 3: 1110, 4: 1111, 5: 0111, 6: 0011, 7: 0001</p>`],
   [`Decode`, `Each state is the only one with a particular adjacent pair (or end pair).`,
    `<p>State 7 = 0001 → <b>C′D</b></p>`]
  ],
  answer: `<b>C′D</b>`
 },
 {
  variantOf: "L29-13",
  question: `<p>In this 4K × 8 memory, which chip (0–3) holds address C01<sub>16</sub>?</p>${ENES246.block({"alt": "4K × 8 memory from four 1K × 8 chips; A11 A10 drive a 2-to-4 decoder whose outputs are the chip selects", "w": 420, "h": 220, "boxes": [{"x": 90, "y": 30, "w": 80, "h": 160, "title": "2-to-4", "sub": "decoder", "L": [{"p": "", "x": "A11 A10", "len": 18}]}, {"x": 240, "y": 34, "w": 150, "h": 32, "title": "1K × 8 #0"}, {"x": 240, "y": 74, "w": 150, "h": 32, "title": "1K × 8 #1"}, {"x": 240, "y": 114, "w": 150, "h": 32, "title": "1K × 8 #2"}, {"x": 240, "y": 154, "w": 150, "h": 32, "title": "1K × 8 #3"}], "wires": [[170, 50, 240, 50], [170, 90, 240, 90], [170, 130, 240, 130], [170, 170, 240, 170]], "text": [[232, 44, "CS", "e", 10], [232, 84, "CS", "e", 10], [232, 124, "CS", "e", 10], [232, 164, "CS", "e", 10], [230, 210, "low address bits and the data bus go to every chip", "m", 12]]})}`,
  input: {kind: "num", accept: [3], label: "Chip number"},
  steps: [
   [`Split the address`, `12 bits: A11A10 select the chip, A9–A0 the word inside it.`,
    `<p>C01<sub>16</sub> = 1100 0000 0001</p>`],
   [`Chip`, ``,
    `<p>A11A10 = 11 → <b>chip #3</b> (range C00–FFF)</p>`]
  ],
  answer: `<b>chip #3</b>`
 },
 {
  variantOf: "L29-14",
  question: `<p>A (7,4) Hamming word with an extra overall even-parity bit P arrives as shown. The syndrome is 101. What should the decoder conclude?</p>${ENES246.bits({"alt": "Received 7-bit Hamming word plus overall parity P: 11000101", "rows": [{"bits": "11000101", "top": ["1", "2", "3", "4", "5", "6", "7", "P"], "hl": [7]}], "cw": 28})}`,
  choices: [`no error`, `single error at position 5: correct it`, `single error at position 4: correct it`, `double error: detect, do not correct`],
  correct: ["D"],
  steps: [
   [`Syndrome`, ``,
    `<p>C4C2C1 = 101</p>`],
   [`Overall parity`, `Even over all 8 bits means an even number of errors.`,
    `<p>even</p>`],
   [`Rule`, `syndrome 0 & even: none; ≠0 & odd: one, correct; ≠0 & even: two, detect only.`,
    `<p><b>double error: detect, do not correct</b></p>`]
  ],
  answer: `<b>double error: detect, do not correct</b>`
 }
]);

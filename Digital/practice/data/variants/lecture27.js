/* Lecture 27, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(27, [
 {
  variantOf: "L27-8",
  question: `<p>What size ROM implements a 2-bit × 5-bit unsigned multiplier?</p>${ENES246.block({"alt": "ROM with inputs from both operands and outputs for the product", "w": 360, "h": 214, "boxes": [{"x": 130, "y": 15, "w": 100, "h": 184, "title": "? × ?", "sub": "ROM", "L": [{"p": "", "x": "a1"}, {"p": "", "x": "a0"}, {"p": "", "x": "b4"}, {"p": "", "x": "b3"}, {"p": "", "x": "b2"}, {"p": "", "x": "b1"}, {"p": "", "x": "b0"}], "R": [{"p": "", "x": "P6"}, {"p": "", "x": "P5"}, {"p": "", "x": "P4"}, {"p": "", "x": "P3"}, {"p": "", "x": "P2"}, {"p": "", "x": "P1"}, {"p": "", "x": "P0"}]}]})}`,
  choices: [`128 × 7: 7 address lines, 7 data lines`, `128 × 10: 7 address lines, 10 data lines`, `32 × 7: 5 address lines, 7 data lines`, `7 × 7: 7 address lines, 7 data lines`],
  correct: ["A"],
  steps: [
   [`Inputs = address lines`, `Every operand bit is an input.`,
    `<p>2 + 5 = 7 → 2<sup>7</sup> = 128 words</p>`],
   [`Outputs = word length`, `The largest product needs n + m bits.`,
    `<p>(3)(31) = 93 &lt; 2<sup>7</sup></p><p><b>128 × 7: 7 address lines, 7 data lines</b></p>`]
  ],
  answer: `<b>128 × 7: 7 address lines, 7 data lines</b>`
 },
 {
  variantOf: "L27-9",
  question: `<p>A 16 × 8 ROM stores the square of the 4-bit input A3A2A1A0. What 8-bit word is stored at address 1011?</p>${ENES246.block({"alt": "16 x 8 ROM: inputs A3..A0, outputs B7..B0 = A squared", "w": 360, "h": 236, "boxes": [{"x": 130, "y": 15, "w": 100, "h": 206, "title": "16 × 8", "sub": "ROM", "L": [{"p": "", "x": "A3"}, {"p": "", "x": "A2"}, {"p": "", "x": "A1"}, {"p": "", "x": "A0"}], "R": [{"p": "", "x": "B7"}, {"p": "", "x": "B6"}, {"p": "", "x": "B5"}, {"p": "", "x": "B4"}, {"p": "", "x": "B3"}, {"p": "", "x": "B2"}, {"p": "", "x": "B1"}, {"p": "", "x": "B0"}]}]})}`,
  input: {kind: "text", accept: ["01111001", "0111 1001"], label: "B7..B0", placeholder: "8 bits"},
  steps: [
   [`Address`, ``,
    `<p>1011 = 11</p>`],
   [`Square`, ``,
    `<p>11² = 121 = <b>01111001</b></p>`]
  ],
  answer: `<b>01111001</b>`
 },
 {
  variantOf: "L27-10",
  question: `<p>A ROM squares a 4-bit number A. Which statements about the 8 output bits B7…B0 are true for every input? Select all that apply.</p>${ENES246.block({"alt": "ROM squarer for a 4-bit input", "w": 360, "h": 236, "boxes": [{"x": 130, "y": 15, "w": 100, "h": 206, "title": "16 × 8", "sub": "ROM", "L": [{"p": "", "x": "A3"}, {"p": "", "x": "A2"}, {"p": "", "x": "A1"}, {"p": "", "x": "A0"}], "R": [{"p": "", "x": "B7"}, {"p": "", "x": "B6"}, {"p": "", "x": "B5"}, {"p": "", "x": "B4"}, {"p": "", "x": "B3"}, {"p": "", "x": "B2"}, {"p": "", "x": "B1"}, {"p": "", "x": "B0"}]}]})}`,
  multi: true,
  choices: [`B0 = A0, a wire`, `B1 = 0, always`, `B2 = A1A0′`, `B7 = A3, a wire`],
  correct: ["A", "B", "C"],
  steps: [
   [`Low bits of a square`, `Odd squares are odd; any square is 0 or 1 mod 4.`,
    `<p>B0 = A0 and B1 = 0 always: they need no ROM column.</p>`],
   [`Check the others`, `Bit 2 of A² is 1 for A ≡ 2 or 3 … check a few values; the top bit is 1 for several inputs.`,
    `<p>0² = 00000000, 1² = 00000001, 2² = 00000100, 3² = 00001001, 4² = 00010000, 5² = 00011001, 6² = 00100100, 7² = 00110001, 8² = 01000000, 9² = 01010001, 10² = 01100100, 11² = 01111001, 12² = 10010000, 13² = 10101001, 14² = 11000100, 15² = 11100001</p>`]
  ],
  answer: `<b>B0 = A0, a wire, B1 = 0, always, B2 = A1A0′</b>`
 },
 {
  variantOf: "L27-11",
  question: `<p>How many product terms must the AND array of the PLA provide for F1 = A′B + BC; F2 = BC + AC; F3 = A′B + AB′C′ + A′C?</p>${ENES246.block({"alt": "PLA: AND array forming product terms feeds an OR array forming F1, F2, F3", "w": 380, "h": 150, "boxes": [{"x": 70, "y": 30, "w": 110, "h": 80, "title": "AND array", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}]}, {"x": 220, "y": 30, "w": 100, "h": 80, "title": "OR array", "R": [{"p": "", "x": "F1"}, {"p": "", "x": "F2"}, {"p": "", "x": "F3"}]}], "wires": [[180, 50, 220, 50], [180, 70, 220, 70], [180, 90, 220, 90]], "text": [[200, 120, "product terms", "m", 11]]})}`,
  input: {kind: "num", accept: [5], label: "Product terms"},
  steps: [
   [`List distinct products`, `A PLA shares a product among all outputs that use it.`,
    `<table><tr><th>term</th><th>F1</th><th>F2</th><th>F3</th></tr><tr><td>A′B</td><td>✓</td><td></td><td>✓</td></tr><tr><td>BC</td><td>✓</td><td>✓</td><td></td></tr><tr><td>AC</td><td></td><td>✓</td><td></td></tr><tr><td>AB′C′</td><td></td><td></td><td>✓</td></tr><tr><td>A′C</td><td></td><td></td><td>✓</td></tr></table>`],
   [`Count`, ``,
    `<p><b>5</b></p>`]
  ],
  answer: `<b>5</b>`
 },
 {
  variantOf: "L27-12",
  question: `<p>The PLA is programmed by the table (T = true output, C = complemented output). For ABC = 011, what are F1 and F2?</p><div class="ckt-row">${ENES246.block({"alt": "PLA with inputs A, B, C, four product terms and outputs F1 (true) and F2 (complemented by the output XOR)", "w": 360, "h": 140, "boxes": [{"x": 100, "y": 20, "w": 150, "h": 100, "title": "PLA", "sub": "4 products", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}], "R": [{"p": "T", "x": "F1"}, {"p": "C", "x": "F2"}]}]})}<table><tr><th>Product</th><th>ABC</th><th>F1</th><th>F2</th></tr><tr><td>AB′</td><td>10-</td><td>1</td><td>1</td></tr><tr><td>AC</td><td>1-1</td><td>1</td><td>–</td></tr><tr><td>BC</td><td>-11</td><td>–</td><td>1</td></tr><tr><td>A′B′C′</td><td>000</td><td>–</td><td>1</td></tr><tr><td></td><td></td><td>T</td><td>C</td></tr></table></div>`,
  input: {kind: "text", accept: ["00"], label: "F1 F2", placeholder: "2 bits"},
  steps: [
   [`Active products`, `A product is 1 when every listed literal matches (– is don't care).`,
    `<p>BC active</p>`],
   [`OR, then the output polarity`, `C means the OR is inverted.`,
    `<p>F1 = 0, F2 = 0 → <b>00</b></p>`]
  ],
  answer: `<b>F1 F2 = 00</b>`
 },
 {
  variantOf: "L27-13",
  question: `<p>A function has 7 product terms; each PAL output has a fixed OR of only 4 terms (figure), and outputs can be fed back as inputs. How many PAL outputs does it use?</p>${ENES246.block({"alt": "PAL output section: a fixed OR gate with 4 programmable AND terms", "w": 320, "h": 150, "boxes": [{"x": 90, "y": 25, "w": 110, "h": 100, "title": "AND array", "sub": "programmable", "L": [{"p": "", "x": "inputs"}], "R": [{"p": "", "len": 1, "open": true}, {"p": "", "len": 1, "open": true}, {"p": "", "len": 1, "open": true}, {"p": "", "len": 1, "open": true}]}], "gates": [{"id": "o", "t": "OR", "in": ["", "", "", ""], "x": 232, "y": 75}], "text": [[295, 75, "out", "s"]], "wires": [[200, 45.0, 206, 45.0, 206, 51.6, 236, 51.6], [200, 65.0, 213, 65.0, 213, 67.2, 236, 67.2], [200, 85.0, 220, 85.0, 220, 82.8, 236, 82.8], [200, 105.0, 227, 105.0, 227, 98.4, 236, 98.4]]})}`,
  choices: [`1 output: a PAL OR gate can take any number of terms`, `2 outputs: split the terms and feed partial sums back as inputs`, `2 outputs, no feedback needed`, `3 outputs: split the terms and feed partial sums back as inputs`],
  correct: ["B"],
  steps: [
   [`First output`, `Holds 4 terms.`,
    ``],
   [`Chain`, `Each further output uses one input for the fed-back partial sum, leaving 3 new terms.`,
    `<p>7 terms → 1 + ⌈(7 − 4)/3⌉ = 2</p>`],
   [`Answer`, ``,
    `<p><b>2 outputs: split the terms and feed partial sums back as inputs</b></p>`]
  ],
  answer: `<b>2 outputs: split the terms and feed partial sums back as inputs</b>`
 },
 {
  variantOf: "L27-14",
  question: `<p>A 4-input LUT implements F = A ⊕ B ⊕ C. Give its 16 stored bits for addresses ABCD = 0000 to 1111, in that order.</p>${ENES246.block({"alt": "4-input lookup table: inputs A, B, C, D address 16 stored bits; the addressed bit is the output", "w": 360, "h": 150, "boxes": [{"x": 120, "y": 20, "w": 110, "h": 110, "title": "4-LUT", "sub": "16 × 1 memory", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}, {"p": "", "x": "D"}], "R": [{"p": "", "x": "F"}]}]})}`,
  input: {kind: "text", accept: ["0011110011000011", "0011 1100 1100 0011"], label: "LUT bits (0000 → 1111)", placeholder: "16 bits"},
  steps: [
   [`A LUT is a truth table`, `Store F for every input combination.`,
    `<table><tr><th>A</th><th>B</th><th>C</th><th>D</th><th>F</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr></table>`],
   [`Contents`, ``,
    `<p><b>0011 1100 1100 0011</b></p>`]
  ],
  answer: `<b>0011 1100 1100 0011</b>`
 }
]);

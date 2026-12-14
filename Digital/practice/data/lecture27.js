/* Lecture 27 practice problems: Programmable Logic (Mano & Ciletti §7.5–7.8). */
ENES246.addQuestions(27, [
 {
  topic: `ROM size`, ref: `Lecture 27 §7.5 — read-only memory`, slide: 4, difficulty: 1,
  question: `<p>A 32 × 8 ROM: how many inputs, how many outputs, and how many programmable bits?</p>`,
  choices: [`32 inputs, 8 outputs, 256 bits`, `5 inputs, 8 outputs, 256 bits`, `5 inputs, 8 outputs, 40 bits`, `8 inputs, 5 outputs, 256 bits`],
  correct: ["B"],
  steps: [
   [`Inputs`, `32 = 2<sup>5</sup> words.`, `<p>5 address inputs, decoded into 32 minterms</p>`],
   [`Outputs`, ``, `<p>8 bits per word → 8 outputs</p>`],
   [`Bits`, `Each word-output crossing is programmable.`, `<p>32 × 8 = 256 bits</p>`]
  ],
  answer: `<b>5 inputs, 8 outputs, 256 bits</b>`
 },
 {
  topic: `A squarer in a ROM`, ref: `Lecture 27 §7.5 — Example 1, a squarer in a ROM`, slide: 5, difficulty: 2,
  question: `<p>A ROM squares a 3-bit number (6-bit result). Since B<sub>0</sub> = A<sub>0</sub> and B<sub>1</sub> = 0 need no ROM, what is the smallest ROM size?</p>`,
  choices: [`64 × 6`, `8 × 6`, `8 × 4`, `6 × 8`],
  correct: ["C"],
  steps: [
   [`Inputs`, `3 input bits.`, `<p>2<sup>3</sup> = 8 words</p>`],
   [`Outputs`, `6 output bits, two of them free.`, `<p>B<sub>5</sub>…B<sub>2</sub>: 4 outputs</p>`],
   [`Size`, ``, `<p>8 × 4 ROM (32 bits)</p>`]
  ],
  answer: `<b>8 × 4</b>`
 },
 {
  topic: `Size a ROM for a multiplier`, ref: `Lecture 27 §7.5 — Example 2, size a ROM`, slide: 7, difficulty: 2,
  question: `<p>A ROM multiplies two 4-bit unsigned numbers. How many bits must the ROM store?</p>`,
  input: { kind: "num", accept: [2048], label: "ROM bits" },
  steps: [
   [`Inputs`, `Both operands are address inputs.`, `<p>4 + 4 = 8 inputs → 256 words</p>`],
   [`Outputs`, `Largest product 15 × 15 = 225.`, `<p>8 output bits</p>`],
   [`Size`, ``, `<p>256 × 8 = 2048 bits</p>`]
  ],
  answer: `<b>2048 bits</b> (256 × 8)`
 },
 {
  topic: `ROM, PLA, PAL`, ref: `Lecture 27 §7.6–7.7 — PLA and PAL`, slide: 12, difficulty: 1,
  question: `<p>Which device has a programmable AND array and a <b>fixed</b> OR array?</p>`,
  choices: [`None of these`, `PLA`, `ROM`, `PAL`],
  correct: ["D"],
  steps: [
   [`ROM`, `Fixed AND (a full decoder), programmable OR.`, `<p>Every minterm exists.</p>`],
   [`PLA`, `Both arrays programmable.`, `<p>Most flexible: product terms can be shared.</p>`],
   [`PAL`, ``, `<p>Programmable AND, fixed OR: each output has its own fixed number of product terms.</p>`]
  ],
  answer: `<b>PAL</b>`
 },
 {
  topic: `Programming a PLA`, ref: `Lecture 27 §7.6 — Example 3, programming a PLA`, slide: 9, difficulty: 3,
  question: `<p>A PLA implements F<sub>1</sub> = AB′ + AC + A′BC′ and F<sub>2</sub> = (AC + BC)′ (output complemented through the XOR). How many distinct product terms does the PLA need?</p>`,
  input: { kind: "num", accept: [4], label: "Product terms" },
  steps: [
   [`List terms`, `Use each product once even if two outputs use it.`, `<p>F<sub>1</sub>: AB′, AC, A′BC′. F<sub>2</sub>′: AC, BC.</p>`],
   [`Share`, `AC appears in both.`, `<p>Distinct: AB′, AC, BC, A′BC′</p>`],
   [`Size`, ``, `<p>4 product terms: a 3 × 4 × 2 PLA (inputs × products × outputs).</p>`]
  ],
  answer: `<b>4 product terms</b>`
 },
 {
  topic: `Fitting a PAL`, ref: `Lecture 27 §7.7 — Example 4, fitting a PAL`, slide: 13, difficulty: 2,
  question: `<p>A PAL output has 3 product terms. You need F = AB + CD + A′C + BD′ (4 terms, already minimal). What is the standard fix?</p>`,
  choices: [`Build part of F on another PAL section and feed it back as an input`, `Use a larger OR gate inside the PAL`, `Share product terms with another output`, `It cannot be done in a PAL`],
  correct: ["A"],
  steps: [
   [`Constraint`, `The OR array is fixed: 3 terms per output.`, `<p>4 terms do not fit one section.</p>`],
   [`Split`, `Compute G = AB + CD on one section.`, `<p>Feed G back into the AND array.</p>`],
   [`Finish`, ``, `<p>F = G + A′C + BD′: 3 terms ✔. (PALs cannot share terms between outputs; that is a PLA feature.)</p>`]
  ],
  answer: `<b>A</b>`
 },
 {
  topic: `FPGA lookup tables`, ref: `Lecture 27 §7.8 — sequential PLDs and FPGAs`, slide: 16, difficulty: 1,
  question: `<p>An FPGA logic block uses a 4-input lookup table (LUT). How many configuration bits does the LUT hold, and how many different functions can it implement?</p>`,
  choices: [`4 bits; 16 functions`, `16 bits; 65,536 functions`, `16 bits; 16 functions`, `8 bits; 256 functions`],
  correct: ["B"],
  steps: [
   [`A LUT is a tiny ROM`, `One stored bit per input combination.`, `<p>2<sup>4</sup> = 16 bits</p>`],
   [`Functions`, `Each bit pattern is a different truth table.`, `<p>2<sup>16</sup> = 65,536</p>`],
   [`Sequential`, ``, `<p>A flip-flop after the LUT makes the block sequential.</p>`]
  ],
  answer: `<b>16 bits; 65,536 functions</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Size a ROM for a multiplier`, ref: `Lecture 27 §7.5 — Your turn (a), size a ROM`, slide: 14, difficulty: 1,
  question: `<p>What size ROM implements a 4-bit × 4-bit unsigned multiplier?</p>${ENES246.block({"alt": "ROM with inputs from both operands and outputs for the product", "w": 360, "h": 236, "boxes": [{"x": 130, "y": 15, "w": 100, "h": 206, "title": "? × ?", "sub": "ROM", "L": [{"p": "", "x": "a3"}, {"p": "", "x": "a2"}, {"p": "", "x": "a1"}, {"p": "", "x": "a0"}, {"p": "", "x": "b3"}, {"p": "", "x": "b2"}, {"p": "", "x": "b1"}, {"p": "", "x": "b0"}], "R": [{"p": "", "x": "P7"}, {"p": "", "x": "P6"}, {"p": "", "x": "P5"}, {"p": "", "x": "P4"}, {"p": "", "x": "P3"}, {"p": "", "x": "P2"}, {"p": "", "x": "P1"}, {"p": "", "x": "P0"}]}]})}`,
  choices: [`256 × 16: 8 address lines, 16 data lines`, `256 × 8: 8 address lines, 8 data lines`, `16 × 8: 4 address lines, 8 data lines`, `8 × 8: 8 address lines, 8 data lines`],
  correct: ["B"],
  steps: [
   [`Inputs = address lines`, `Every operand bit is an input.`,
    `<p>4 + 4 = 8 → 2<sup>8</sup> = 256 words</p>`],
   [`Outputs = word length`, `The largest product needs n + m bits.`,
    `<p>(15)(15) = 225 &lt; 2<sup>8</sup></p><p><b>256 × 8: 8 address lines, 8 data lines</b></p>`]
  ],
  answer: `<b>256 × 8: 8 address lines, 8 data lines</b>`
 },
 {
  topic: `Contents of a squarer ROM`, ref: `Lecture 27 §7.5 — Example 1, a squarer in a ROM`, slide: 5, difficulty: 1,
  question: `<p>A 16 × 8 ROM stores the square of the 4-bit input A3A2A1A0. What 8-bit word is stored at address 1101?</p>${ENES246.block({"alt": "16 x 8 ROM: inputs A3..A0, outputs B7..B0 = A squared", "w": 360, "h": 236, "boxes": [{"x": 130, "y": 15, "w": 100, "h": 206, "title": "16 × 8", "sub": "ROM", "L": [{"p": "", "x": "A3"}, {"p": "", "x": "A2"}, {"p": "", "x": "A1"}, {"p": "", "x": "A0"}], "R": [{"p": "", "x": "B7"}, {"p": "", "x": "B6"}, {"p": "", "x": "B5"}, {"p": "", "x": "B4"}, {"p": "", "x": "B3"}, {"p": "", "x": "B2"}, {"p": "", "x": "B1"}, {"p": "", "x": "B0"}]}]})}`,
  input: {kind: "text", accept: ["10101001", "1010 1001"], label: "B7..B0", placeholder: "8 bits"},
  steps: [
   [`Address`, ``,
    `<p>1101 = 13</p>`],
   [`Square`, ``,
    `<p>13² = 169 = <b>10101001</b></p>`]
  ],
  answer: `<b>10101001</b>`
 },
 {
  topic: `Outputs that need no ROM`, ref: `Lecture 27 §7.5 — Example 1: B<sub>0</sub> = A<sub>0</sub>, B<sub>1</sub> = 0`, slide: 5, difficulty: 2,
  question: `<p>A ROM squares a 3-bit number A. Which statements about the 6 output bits B5…B0 are true for every input? Select all that apply.</p>${ENES246.block({"alt": "ROM squarer for a 3-bit input", "w": 360, "h": 192, "boxes": [{"x": 130, "y": 15, "w": 100, "h": 162, "title": "8 × 6", "sub": "ROM", "L": [{"p": "", "x": "A2"}, {"p": "", "x": "A1"}, {"p": "", "x": "A0"}], "R": [{"p": "", "x": "B5"}, {"p": "", "x": "B4"}, {"p": "", "x": "B3"}, {"p": "", "x": "B2"}, {"p": "", "x": "B1"}, {"p": "", "x": "B0"}]}]})}`,
  multi: true,
  choices: [`B0 = A0, a wire`, `B1 = 0, always`, `B2 = A1A0′`, `B5 = A2, a wire`],
  correct: ["A", "B", "C"],
  steps: [
   [`Low bits of a square`, `Odd squares are odd; any square is 0 or 1 mod 4.`,
    `<p>B0 = A0 and B1 = 0 always: they need no ROM column.</p>`],
   [`Check the others`, `Bit 2 of A² is 1 for A ≡ 2 or 3 … check a few values; the top bit is 1 for several inputs.`,
    `<p>0² = 000000, 1² = 000001, 2² = 000100, 3² = 001001, 4² = 010000, 5² = 011001, 6² = 100100, 7² = 110001</p>`]
  ],
  answer: `<b>B0 = A0, a wire, B1 = 0, always, B2 = A1A0′</b>`
 },
 {
  topic: `Product terms in a PLA`, ref: `Lecture 27 §7.6 — Your turn (b), count distinct product terms`, slide: 14, difficulty: 2,
  question: `<p>How many product terms must the AND array of the PLA provide for F1 = AB + AC′; F2 = AC′ + BC; F3 = AB + BC + A′B′?</p>${ENES246.block({"alt": "PLA: AND array forming product terms feeds an OR array forming F1, F2, F3", "w": 380, "h": 150, "boxes": [{"x": 70, "y": 30, "w": 110, "h": 80, "title": "AND array", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}]}, {"x": 220, "y": 30, "w": 100, "h": 80, "title": "OR array", "R": [{"p": "", "x": "F1"}, {"p": "", "x": "F2"}, {"p": "", "x": "F3"}]}], "wires": [[180, 50, 220, 50], [180, 70, 220, 70], [180, 90, 220, 90]], "text": [[200, 120, "product terms", "m", 11]]})}`,
  input: {kind: "num", accept: [4], label: "Product terms"},
  steps: [
   [`List distinct products`, `A PLA shares a product among all outputs that use it.`,
    `<table><tr><th>term</th><th>F1</th><th>F2</th><th>F3</th></tr><tr><td>AB</td><td>✓</td><td></td><td>✓</td></tr><tr><td>AC′</td><td>✓</td><td>✓</td><td></td></tr><tr><td>BC</td><td></td><td>✓</td><td>✓</td></tr><tr><td>A′B′</td><td></td><td></td><td>✓</td></tr></table>`],
   [`Count`, ``,
    `<p><b>4</b></p>`]
  ],
  answer: `<b>4</b>`
 },
 {
  topic: `Reading a PLA programming table`, ref: `Lecture 27 §7.6 — Example 3, programming a PLA`, slide: 9, difficulty: 2,
  question: `<p>The PLA is programmed by the table (T = true output, C = complemented output). For ABC = 101, what are F1 and F2?</p><div class="ckt-row">${ENES246.block({"alt": "PLA with inputs A, B, C, four product terms and outputs F1 (true) and F2 (complemented by the output XOR)", "w": 360, "h": 140, "boxes": [{"x": 100, "y": 20, "w": 150, "h": 100, "title": "PLA", "sub": "4 products", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}], "R": [{"p": "T", "x": "F1"}, {"p": "C", "x": "F2"}]}]})}<table><tr><th>Product</th><th>ABC</th><th>F1</th><th>F2</th></tr><tr><td>AB′</td><td>10-</td><td>1</td><td>1</td></tr><tr><td>AC</td><td>1-1</td><td>1</td><td>–</td></tr><tr><td>BC</td><td>-11</td><td>–</td><td>1</td></tr><tr><td>A′B′C′</td><td>000</td><td>–</td><td>1</td></tr><tr><td></td><td></td><td>T</td><td>C</td></tr></table></div>`,
  input: {kind: "text", accept: ["10"], label: "F1 F2", placeholder: "2 bits"},
  steps: [
   [`Active products`, `A product is 1 when every listed literal matches (– is don't care).`,
    `<p>AB′, AC active</p>`],
   [`OR, then the output polarity`, `C means the OR is inverted.`,
    `<p>F1 = 1, F2 = 0 → <b>10</b></p>`]
  ],
  answer: `<b>F1 F2 = 10</b>`
 },
 {
  topic: `Fitting a PAL`, ref: `Lecture 27 §7.7 — Example 4, fitting a PAL`, slide: 13, difficulty: 2,
  question: `<p>A function has 5 product terms; each PAL output has a fixed OR of only 3 terms (figure), and outputs can be fed back as inputs. How many PAL outputs does it use?</p>${ENES246.block({"alt": "PAL output section: a fixed OR gate with 3 programmable AND terms", "w": 320, "h": 150, "boxes": [{"x": 90, "y": 25, "w": 110, "h": 100, "title": "AND array", "sub": "programmable", "L": [{"p": "", "x": "inputs"}], "R": [{"p": "", "len": 1, "open": true}, {"p": "", "len": 1, "open": true}, {"p": "", "len": 1, "open": true}]}], "gates": [{"id": "o", "t": "OR", "in": ["", "", ""], "x": 232, "y": 75}], "text": [[295, 75, "out", "s"]], "wires": [[200, 50.0, 206, 50.0, 206, 60.0, 236, 60.0], [200, 75.0, 213, 75.0, 213, 75.0, 236, 75.0], [200, 100.0, 220, 100.0, 220, 90.0, 236, 90.0]]})}`,
  choices: [`1 output: a PAL OR gate can take any number of terms`, `2 outputs, no feedback needed`, `2 outputs: split the terms and feed partial sums back as inputs`, `3 outputs: split the terms and feed partial sums back as inputs`],
  correct: ["C"],
  steps: [
   [`First output`, `Holds 3 terms.`,
    ``],
   [`Chain`, `Each further output uses one input for the fed-back partial sum, leaving 2 new terms.`,
    `<p>5 terms → 1 + ⌈(5 − 3)/2⌉ = 2</p>`],
   [`Answer`, ``,
    `<p><b>2 outputs: split the terms and feed partial sums back as inputs</b></p>`]
  ],
  answer: `<b>2 outputs: split the terms and feed partial sums back as inputs</b>`
 },
 {
  topic: `FPGA lookup table contents`, ref: `Lecture 27 §7.8 — sequential PLDs and FPGAs: lookup tables`, slide: 16, difficulty: 2,
  question: `<p>A 4-input LUT implements F = AB + C′D. Give its 16 stored bits for addresses ABCD = 0000 to 1111, in that order.</p>${ENES246.block({"alt": "4-input lookup table: inputs A, B, C, D address 16 stored bits; the addressed bit is the output", "w": 360, "h": 150, "boxes": [{"x": 120, "y": 20, "w": 110, "h": 110, "title": "4-LUT", "sub": "16 × 1 memory", "L": [{"p": "", "x": "A"}, {"p": "", "x": "B"}, {"p": "", "x": "C"}, {"p": "", "x": "D"}], "R": [{"p": "", "x": "F"}]}]})}`,
  input: {kind: "text", accept: ["0100010001001111", "0100 0100 0100 1111"], label: "LUT bits (0000 → 1111)", placeholder: "16 bits"},
  steps: [
   [`A LUT is a truth table`, `Store F for every input combination.`,
    `<table><tr><th>A</th><th>B</th><th>C</th><th>D</th><th>F</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr></table>`],
   [`Contents`, ``,
    `<p><b>0100 0100 0100 1111</b></p>`]
  ],
  answer: `<b>0100 0100 0100 1111</b>`
 }
]);

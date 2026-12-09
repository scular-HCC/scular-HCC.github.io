/* Lecture 27 practice problems: Programmable Logic (Mano & Ciletti §7.5–7.8). */
ENES246.addQuestions(27, [
 {
  topic: `ROM size`, ref: `Lecture 27 §7.5 — read-only memory`, slide: 4, difficulty: 1,
  question: `<p>A 32 × 8 ROM: how many inputs, how many outputs, and how many programmable bits?</p>`,
  choices: [`5 inputs, 8 outputs, 256 bits`, `32 inputs, 8 outputs, 256 bits`, `5 inputs, 8 outputs, 40 bits`, `8 inputs, 5 outputs, 256 bits`],
  correct: ["A"],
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
  choices: [`8 × 4`, `8 × 6`, `64 × 6`, `6 × 8`],
  correct: ["A"],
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
  choices: [`PAL`, `PLA`, `ROM`, `None of these`],
  correct: ["A"],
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
  choices: [`16 bits; 65,536 functions`, `4 bits; 16 functions`, `16 bits; 16 functions`, `8 bits; 256 functions`],
  correct: ["A"],
  steps: [
   [`A LUT is a tiny ROM`, `One stored bit per input combination.`, `<p>2<sup>4</sup> = 16 bits</p>`],
   [`Functions`, `Each bit pattern is a different truth table.`, `<p>2<sup>16</sup> = 65,536</p>`],
   [`Sequential`, ``, `<p>A flip-flop after the LUT makes the block sequential.</p>`]
  ],
  answer: `<b>16 bits; 65,536 functions</b>`
 }
]);

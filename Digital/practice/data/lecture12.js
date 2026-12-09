/* Lecture 12 practice problems: Decoders and Encoders (Mano & Ciletti §4.9–4.10, 4.12). */
ENES246.addQuestions(12, [
 {
  topic: `3-to-8 decoder with enable`, ref: `Lecture 12 §4.9 — Example 1, a 3-to-8 decoder; enable and active-low outputs`, slide: 6, difficulty: 1,
  question: `<p>A 3-to-8 decoder has active-HIGH outputs D<sub>0</sub>…D<sub>7</sub> and an active-HIGH enable E. With E = 1 and inputs xyz = 101, which output is 1? What happens if E = 0?</p>`,
  choices: [`D<sub>5</sub>; with E = 0 all outputs are 0`, `D<sub>5</sub>; with E = 0 all outputs are 1`, `D<sub>2</sub>; with E = 0 all outputs are 0`, `D<sub>5</sub>; with E = 0 D<sub>5</sub> stays 1`],
  correct: ["A"],
  steps: [
   [`Decode`, `A decoder raises exactly the output whose number equals the input.`, `<p>101<sub>2</sub> = 5 → D<sub>5</sub> = 1</p>`],
   [`Disable`, `Each output is AND-ed with E.`, `<p>E = 0 → every output is 0.</p>`],
   [`Active-low version`, `For a 74138-style decoder the selected output goes LOW instead.`, `<p>There, the selected output is 0 and disabled outputs are all 1.</p>`]
  ],
  answer: `<b>D<sub>5</sub></b>; E = 0 forces all outputs to 0`
 },
 {
  topic: `Decoder expansion`, ref: `Lecture 12 §4.9 — Example 2, decoder expansion`, slide: 7, difficulty: 2,
  question: `<p>A 4-to-16 decoder is built from two 3-to-8 decoders with enables. Input w (MSB) controls the enables. For wxyz = 1011, which decoder is enabled and which output is active?</p>`,
  choices: [`The upper decoder (w = 1); its output 3, which is D<sub>11</sub>`, `The lower decoder; its output 3`, `The upper decoder; its output 11`, `Both decoders; outputs 3 and 11`],
  correct: ["A"],
  steps: [
   [`Enable logic`, `Lower decoder enabled by w′, upper by w.`, `<p>w = 1 → upper decoder (D<sub>8</sub>…D<sub>15</sub>).</p>`],
   [`Inside the decoder`, `The lower 3 bits xyz select the output.`, `<p>xyz = 011 = 3 → output 3 of the upper decoder.</p>`],
   [`Overall`, `Upper output k is D<sub>8+k</sub>.`, `<p>8 + 3 = 11 = 1011<sub>2</sub> ✔</p>`]
  ],
  answer: `<b>Upper decoder, output 3 = D<sub>11</sub></b>`
 },
 {
  topic: `Full adder from a decoder`, ref: `Lecture 12 §4.9 — Example 3, full adder from a decoder`, slide: 10, difficulty: 2,
  question: `<p>A full adder is built from a 3-to-8 decoder (inputs x, y, z) and two OR gates. Which decoder outputs feed the OR gate for the carry C?</p>`,
  choices: [`D<sub>3</sub>, D<sub>5</sub>, D<sub>6</sub>, D<sub>7</sub>`, `D<sub>1</sub>, D<sub>2</sub>, D<sub>4</sub>, D<sub>7</sub>`, `D<sub>0</sub>, D<sub>3</sub>, D<sub>5</sub>, D<sub>6</sub>`, `D<sub>4</sub>, D<sub>5</sub>, D<sub>6</sub>, D<sub>7</sub>`],
  correct: ["A"],
  steps: [
   [`Minterms of S and C`, `S = 1 for an odd number of 1s; C = 1 for two or more 1s.`, `<p>S = Σm(1, 2, 4, 7); C = Σm(3, 5, 6, 7)</p>`],
   [`Decoder gives minterms`, `Output D<sub>i</sub> is minterm m<sub>i</sub>.`, `<p>OR the outputs listed for each function.</p>`],
   [`Carry`, ``, `<p>C = D<sub>3</sub> + D<sub>5</sub> + D<sub>6</sub> + D<sub>7</sub>; S uses D<sub>1</sub>, D<sub>2</sub>, D<sub>4</sub>, D<sub>7</sub>.</p>`]
  ],
  answer: `<b>D<sub>3</sub>, D<sub>5</sub>, D<sub>6</sub>, D<sub>7</sub></b>`
 },
 {
  topic: `Functions on an active-low decoder`, ref: `Lecture 12 §4.9 — any function from a decoder`, slide: 9, difficulty: 3,
  question: `<p>A 3-to-8 decoder has <b>active-LOW</b> outputs. You want F = Σm(1, 4, 6). Which gate, fed by which outputs, gives F?</p>`,
  choices: [`A NAND gate fed by outputs 1, 4, 6`, `An OR gate fed by outputs 1, 4, 6`, `A NOR gate fed by outputs 1, 4, 6`, `An OR gate fed by outputs 0, 2, 3, 5, 7`],
  correct: ["A"],
  steps: [
   [`Active-low outputs`, `Output i is 0 when the input is i; it equals m<sub>i</sub>′.`, `<p>Outputs 1, 4, 6 carry m<sub>1</sub>′, m<sub>4</sub>′, m<sub>6</sub>′.</p>`],
   [`DeMorgan`, `m<sub>1</sub> + m<sub>4</sub> + m<sub>6</sub> = (m<sub>1</sub>′ m<sub>4</sub>′ m<sub>6</sub>′)′.`, `<p>That is a NAND of the three active-low outputs.</p>`],
   [`Why not OR?`, `An OR of active-low outputs is 1 unless ALL its inputs are 0, and only one output is ever 0.`, `<p>OR of outputs 1, 4, 6 gives (m<sub>1</sub>m<sub>4</sub>m<sub>6</sub>)′ = 1 always; a NOR gives 0 always. Active-low outputs need a NAND.</p>`]
  ],
  answer: `<b>NAND of outputs 1, 4, 6</b>`
 },
 {
  topic: `4-input priority encoder`, ref: `Lecture 12 §4.10 — Example 4, a priority encoder`, slide: 14, difficulty: 2,
  question: `<p>A 4-input priority encoder gives D<sub>3</sub> the highest priority. Inputs D<sub>3</sub>D<sub>2</sub>D<sub>1</sub>D<sub>0</sub> = 0110. What are the outputs x, y and the valid bit V?</p>`,
  input: { kind: "text", accept: ["101", "x=1y=0v=1", "xy=10v=1"], label: "x y V", placeholder: "x y V", help: "Type the three bits x y V, e.g. 0 1 1." },
  steps: [
   [`Highest active input`, `Scan from D<sub>3</sub> down.`, `<p>D<sub>3</sub> = 0, D<sub>2</sub> = 1 → D<sub>2</sub> wins; D<sub>1</sub> is ignored.</p>`],
   [`Encode`, `xy is the index in binary.`, `<p>2 = 10 → x = 1, y = 0</p>`],
   [`Valid bit`, `V = 1 when any input is 1.`, `<p>V = D<sub>0</sub> + D<sub>1</sub> + D<sub>2</sub> + D<sub>3</sub> = 1. Equations: x = D<sub>2</sub> + D<sub>3</sub>, y = D<sub>3</sub> + D<sub>1</sub>D<sub>2</sub>′.</p>`]
  ],
  answer: `<b>x = 1, y = 0, V = 1</b>`
 },
 {
  topic: `Priority encoder equation for y`, ref: `Lecture 12 §4.10 — Example 4, step by step`, slide: 15, difficulty: 3,
  question: `<p>For the 4-input priority encoder (D<sub>3</sub> highest), find the minimal SOP for output <b>y</b> in terms of D<sub>3</sub>, D<sub>2</sub>, D<sub>1</sub>, D<sub>0</sub>.</p>`,
  input: { kind: "expr", vars: "ABCD", m: [2, 3, 8, 9, 10, 11, 12, 13, 14, 15], lits: 3, label: "y (type D3 as A, D2 as B, D1 as C, D0 as D)" },
  steps: [
   [`When is y = 1?`, `y = 1 for index 1 or 3.`, `<p>Index 3: D<sub>3</sub> = 1 (anything else). Index 1: D<sub>3</sub> = D<sub>2</sub> = 0, D<sub>1</sub> = 1.</p>`],
   [`Map`, `With A = D<sub>3</sub>, B = D<sub>2</sub>, C = D<sub>1</sub>, D = D<sub>0</sub>: 1s at 8–15 and at 0010, 0011.`, `<p>A covers 8–15; minterms 2, 3 with 10, 11 give B′C.</p>`],
   [`Write y`, ``, `<p>y = D<sub>3</sub> + D<sub>2</sub>′D<sub>1</sub> (A + B′C)</p>`]
  ],
  answer: `<b>y = D<sub>3</sub> + D<sub>2</sub>′D<sub>1</sub></b>`
 },
 {
  topic: `Plain encoder ambiguity`, ref: `Lecture 12 §4.10 — encoders`, slide: 13, difficulty: 2,
  question: `<p>An 8-to-3 (octal-to-binary) encoder <i>without</i> priority uses x = D<sub>4</sub>+D<sub>5</sub>+D<sub>6</sub>+D<sub>7</sub>, y = D<sub>2</sub>+D<sub>3</sub>+D<sub>6</sub>+D<sub>7</sub>, z = D<sub>1</sub>+D<sub>3</sub>+D<sub>5</sub>+D<sub>7</sub>. If D<sub>3</sub> and D<sub>6</sub> are both 1, what does it output?</p>`,
  input: { kind: "text", accept: ["111"], label: "xyz", placeholder: "xyz" },
  steps: [
   [`Evaluate x`, `D<sub>6</sub> = 1.`, `<p>x = 1</p>`],
   [`Evaluate y and z`, `D<sub>3</sub> and D<sub>6</sub> both appear in y; D<sub>3</sub> is in z.`, `<p>y = 1, z = 1</p>`],
   [`Problem`, `111 means input 7, which is not active.`, `<p>Output 111 is wrong for both inputs: this is why priority encoders exist.</p>`]
  ],
  answer: `<b>111</b> (incorrect — neither 3 nor 6)`
 }
]);

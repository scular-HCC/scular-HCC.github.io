/* Lecture 15, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(15, [
 {
  variantOf: "L15-8",
  question: `<p>Add the BCD digits 9 and 9 with a carry in of 1. Give the result as two BCD digits (8 bits).</p>${ENES246.bits({"alt": "BCD digits 9 = 1001 and 9 = 1001 with carry in 1", "rows": [{"label": "9", "bits": "1001"}, {"label": "+ 9", "bits": "1001", "note": "+ carry 1"}, {"label": "BCD sum", "bits": "????????", "gaps": [4]}], "lw": 76})}`,
  input: {kind: "text", accept: ["0001 1001", "00011001"], label: "BCD result", placeholder: "xxxx xxxx"},
  steps: [
   [`Binary sum`, `Add as ordinary 4-bit binary numbers.`,
    `<p>1001 + 1001 + 1 = 10011 = 19</p>`],
   [`Correct?`, `If the sum exceeds 9 (or a carry occurs), add 6 = 0110 to skip the six unused codes.`,
    `<p>19 &gt; 9: add 0110 → 11001</p>`],
   [`BCD result`, ``,
    `<p><b>0001 1001</b> = 19</p>`]
  ],
  answer: `<b>0001 1001</b> (19)`
 },
 {
  variantOf: "L15-9",
  question: `<p>Add the BCD numbers 905 + 187. Give the 16-bit BCD result (four digits).</p>${ENES246.bits({"alt": "BCD numbers 905 and 187, three digits each", "rows": [{"label": "905", "bits": "100100000101", "gaps": [4, 8]}, {"label": "187", "bits": "000110000111", "gaps": [4, 8]}], "lw": 44, "cw": 22})}`,
  input: {kind: "text", accept: ["0001 0000 1001 0010", "0001000010010010"], label: "BCD sum", placeholder: "xxxx xxxx xxxx xxxx"},
  steps: [
   [`Digit by digit`, `Add each digit pair with the carry from the right; correct by +6 when the sum is above 9.`,
    `<table><tr><th>digit</th><th>a</th><th>b</th><th>c<sub>in</sub></th><th>binary</th><th>+6?</th><th>digit</th><th>c<sub>out</sub></th></tr><tr><td>10<sup>0</sup></td><td>5</td><td>7</td><td>0</td><td>01100</td><td>yes</td><td>2</td><td>1</td></tr><tr><td>10<sup>1</sup></td><td>0</td><td>8</td><td>1</td><td>01001</td><td>no</td><td>9</td><td>0</td></tr><tr><td>10<sup>2</sup></td><td>9</td><td>1</td><td>0</td><td>01010</td><td>yes</td><td>0</td><td>1</td></tr></table>`],
   [`Result`, ``,
    `<p><b>0001 0000 1001 0010</b> = 1092</p>`]
  ],
  answer: `<b>0001 0000 1001 0010</b> (1092)`
 },
 {
  variantOf: "L15-10",
  question: `<p>The BCD adder adds 0110 when C = K + Z<sub>8</sub>Z<sub>4</sub> + Z<sub>8</sub>Z<sub>2</sub> = 1. Which of these binary sums need the correction?</p>${ENES246.bits({"alt": "Four binary sums K Z8 Z4 Z2 Z1 from the first 4-bit adder", "rows": [{"label": "A", "bits": "01100", "top": ["K", "Z8", "Z4", "Z2", "Z1"], "gaps": [1]}, {"label": "B", "bits": "01000", "gaps": [1]}, {"label": "C", "bits": "10001", "gaps": [1]}, {"label": "D", "bits": "00110", "gaps": [1]}], "lw": 30})}`,
  multi: true,
  choices: [`K Z8Z4Z2Z1 = 0 1100`, `K Z8Z4Z2Z1 = 0 1000`, `K Z8Z4Z2Z1 = 1 0001`, `K Z8Z4Z2Z1 = 0 0110`],
  correct: ["A", "C"],
  steps: [
   [`Evaluate C for each`, `K = 1 means the sum is 16 or more; Z8Z4 or Z8Z2 catches 10–15.`,
    `<p>A: 01100 = 12 → C = 1<br>B: 01000 = 8 → C = 0<br>C: 10001 = 17 → C = 1<br>D: 00110 = 6 → C = 0</p>`],
   [`Answer`, ``,
    `<p><b>A, C</b></p>`]
  ],
  answer: `<b>A, C</b>`
 },
 {
  variantOf: "L15-11",
  question: `<p>Find the product bits C3 C2 C1 C0 of the 2 × 2 multiplier for A = 11 and B = 11.</p>${ENES246.block({"alt": "2 × 2 multiplier: four AND gates form the partial products A0B0, A1B0, A0B1, A1B1; two half adders combine them into C3 C2 C1 C0", "w": 460, "h": 170, "boxes": [{"x": 200, "y": 40, "w": 60, "h": 50, "title": "HA", "L": [{"p": "", "x": "A1B0"}, {"p": "", "x": "A0B1"}], "R": [{"p": "s", "x": "C1"}, {"p": "c", "len": 1, "open": true}]}, {"x": 320, "y": 90, "w": 60, "h": 50, "title": "HA", "L": [{"p": "", "len": 1, "open": true}, {"p": "", "x": "A1B1", "len": 60}], "R": [{"p": "s", "x": "C2"}, {"p": "c", "x": "C3"}]}], "wires": [[260, 73, 290, 73, 290, 107, 320, 107]], "text": [[230, 150, "A1A0 = 11, B1B0 = 11"], [120, 20, "C0 = A0B0"]]})}`,
  input: {kind: "text", accept: ["1001"], label: "C3 C2 C1 C0", placeholder: "4 bits"},
  steps: [
   [`Partial products`, `AND gates: one per bit pair.`,
    `<p>A0B0 = 1, A1B0 = 1, A0B1 = 1, A1B1 = 1</p>`],
   [`Half adders`, `First HA adds the middle column; its carry goes to the second HA with A1B1.`,
    `<p>C1 = 1 ⊕ 1 = 0, carry 1; C2 = 1 ⊕ 1 = 0, C3 = 1</p>`],
   [`Check`, ``,
    `<p>3 × 3 = 9 = <b>1001</b></p>`]
  ],
  answer: `<b>1001</b>`
 },
 {
  variantOf: "L15-12",
  question: `<p>A 4-bit multiplier B times a 6-bit multiplicand A is built as an array. How many AND gates and binary adders are needed, and how wide is the product?</p>${ENES246.block({"alt": "Array multiplier: multiplier of J = 4 bits, multiplicand of K = 6 bits", "w": 360, "h": 150, "boxes": [{"x": 40, "y": 20, "w": 120, "h": 40, "title": "B: 4 bits", "sub": "multiplier"}, {"x": 200, "y": 20, "w": 120, "h": 40, "title": "A: 6 bits", "sub": "multiplicand"}, {"x": 100, "y": 90, "w": 160, "h": 44, "title": "AND array + adders", "B": [{"p": "", "x": "product", "len": 14}]}], "wires": [[100, 60, 100, 90], [260, 60, 260, 90]]})}`,
  choices: [`24 AND gates and 5 adders of 4 bits; product 24 bits`, `10 AND gates and 3 adders of 6 bits; product 10 bits`, `24 AND gates and 4 adders of 6 bits; product 9 bits`, `24 AND gates and 3 adders of 6 bits; product 10 bits`],
  correct: ["D"],
  steps: [
   [`AND gates`, `One per bit pair.`,
    `<p>4 × 6 = 24</p>`],
   [`Adders`, `One K-bit adder adds each partial product after the first.`,
    `<p>4 − 1 = 3 adders of 6 bits</p>`],
   [`Product`, `J + K bits.`,
    `<p><b>24 AND gates and 3 adders of 6 bits; product 10 bits</b></p>`]
  ],
  answer: `<b>24 AND gates and 3 adders of 6 bits; product 10 bits</b>`
 },
 {
  variantOf: "L15-13",
  question: `<p>The comparator forms x<sub>i</sub> = (A<sub>i</sub> ⊕ B<sub>i</sub>)′ and scans from the MSB. Which line is right?</p>${ENES246.bits({"alt": "A = 0110, B = 0111 and the equality bits x3..x0 to find", "rows": [{"label": "A", "bits": "0110", "top": ["3", "2", "1", "0"]}, {"label": "B", "bits": "0111"}, {"label": "x", "bits": "????"}], "lw": 30})}`,
  choices: [`x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 0001; A < B, decided at bit 0`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1110; A > B, decided at bit 0`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1110; A < B, decided at bit 0`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1110; A < B, decided at bit 3`],
  correct: ["C"],
  steps: [
   [`Equality bits`, `x<sub>i</sub> = 1 when the bits match.`,
    `<p>x = 1110</p>`],
   [`First difference from the MSB`, `(A &gt; B) = A3B3′ + x3A2B2′ + x3x2A1B1′ + x3x2x1A0B0′.`,
    `<p>Bit 0: A0 = 0, B0 = 1 → <b>A < B</b></p>`]
  ],
  answer: `<b>x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1110; A < B, decided at bit 0</b>`
 },
 {
  variantOf: "L15-14",
  question: `<p>The inputs of a 2-bit comparator are A1 A0 B1 B0, named A, B, C, D on the figure. Find a minimal SOP for the output <b>A &lt; B</b>.</p>${ENES246.block({"alt": "2-bit comparator: inputs A1 (A), A0 (B), B1 (C), B0 (D); outputs A>B, A=B, A<B", "w": 320, "h": 150, "boxes": [{"x": 100, "y": 15, "w": 120, "h": 120, "title": "compare", "L": [{"p": "A_1", "x": "A"}, {"p": "A_0", "x": "B"}, {"p": "B_1", "x": "C"}, {"p": "B_0", "x": "D"}], "R": [{"p": ">", "x": "A>B"}, {"p": "=", "x": "A=B"}, {"p": "<", "x": "A<B"}]}]})}`,
  input: {kind: "expr", vars: "ABCD", m: [1, 2, 3, 6, 7, 11], label: "(A &lt; B) =", lits: 8},
  steps: [
   [`Minterms`, `List the input codes for which the comparison is true.`,
    `<p>Σm(1, 2, 3, 6, 7, 11)</p>`],
   [`Map`, ``,
    `${ENES246.kmap("ABCD", [1, 2, 3, 6, 7, 11], [])}`],
   [`Simplify`, ``,
    `<p><b>A′B′D + A′C + B′CD</b></p>`]
  ],
  answer: `<b>(A &lt; B) = A′B′D + A′C + B′CD</b>`
 }
]);

/* Lecture 15 practice problems: Decimal Adders, Multipliers and Comparators (Mano & Ciletti §4.6–4.8). */
ENES246.addQuestions(15, [
 {
  topic: `BCD addition with correction`, ref: `Lecture 15 §4.6 — Example 1, two BCD additions`, slide: 5, difficulty: 1,
  question: `<p>Add the BCD digits 8 and 9. Give the BCD result (carry digit and sum digit).</p>`,
  input: { kind: "text", accept: ["00010111", "10111"], label: "BCD result", placeholder: "0001 0111" },
  steps: [
   [`Binary sum`, `1000 + 1001.`, `<p>= 1 0001 (K = 1)</p>`],
   [`Correct?`, `Add 0110 when the binary sum exceeds 9 (or K = 1).`, `<p>17 > 9 → add 6: 0001 + 0110 = 0111, carry 1.</p>`],
   [`Read`, ``, `<p>0001 0111<sub>BCD</sub> = 17 ✔</p>`]
  ],
  answer: `<b>0001 0111</b> (17)`
 },
 {
  topic: `The BCD correction condition`, ref: `Lecture 15 §4.6 — the BCD adder`, slide: 6, difficulty: 2,
  question: `<p>In a BCD adder, the 4-bit binary adder outputs K Z<sub>8</sub>Z<sub>4</sub>Z<sub>2</sub>Z<sub>1</sub>. Which expression gives the output carry C (= add 6)?</p>`,
  choices: [`C = K Z<sub>8</sub>`, `C = K + Z<sub>8</sub> + Z<sub>4</sub>`, `C = Z<sub>8</sub>Z<sub>4</sub>Z<sub>2</sub>Z<sub>1</sub>`, `C = K + Z<sub>8</sub>Z<sub>4</sub> + Z<sub>8</sub>Z<sub>2</sub>`],
  correct: ["D"],
  steps: [
   [`When to correct`, `Sums 10–19 need +6.`, `<p>K = 1 covers 16–19; Z = 1010…1111 covers 10–15.</p>`],
   [`Map 10–15`, `Z<sub>8</sub> = 1 and (Z<sub>4</sub> = 1 or Z<sub>2</sub> = 1).`, `<p>Z<sub>8</sub>Z<sub>4</sub> covers 12–15; Z<sub>8</sub>Z<sub>2</sub> covers 10, 11, 14, 15.</p>`],
   [`Combine`, ``, `<p>C = K + Z<sub>8</sub>Z<sub>4</sub> + Z<sub>8</sub>Z<sub>2</sub></p>`]
  ],
  answer: `<b>C = K + Z<sub>8</sub>Z<sub>4</sub> + Z<sub>8</sub>Z<sub>2</sub></b>`
 },
 {
  topic: `Multi-digit BCD sum`, ref: `Lecture 15 §4.6 — Your turn 1, BCD sums`, slide: 7, difficulty: 2,
  question: `<p>Add 184 + 576 in BCD. Give the 12-bit BCD result.</p>`,
  input: { kind: "text", accept: ["011101100000"], label: "BCD result", placeholder: "xxxx xxxx xxxx" },
  steps: [
   [`Units`, `4 + 6 = 10 > 9.`, `<p>0100 + 0110 = 1010 → +0110 = 1 0000: digit 0, carry 1</p>`],
   [`Tens`, `8 + 7 + 1.`, `<p>1000 + 0111 + 1 = 1 0000 (K = 1) → +0110 = 0110, carry 1: digit 6</p>`],
   [`Hundreds`, `1 + 5 + 1.`, `<p>0111 = 7, no correction</p>`],
   [`Result`, ``, `<p>0111 0110 0000 = 760 ✔</p>`]
  ],
  answer: `<b>0111 0110 0000</b> (760)`
 },
 {
  topic: `Sizing a binary multiplier`, ref: `Lecture 15 §4.7 — Example 2, multiply and size`, slide: 10, difficulty: 2,
  question: `<p>An array multiplier multiplies a 4-bit number by a 3-bit number. How many AND gates and how many 4-bit adders does it need, and how many product bits?</p>`,
  choices: [`12 AND gates, two 4-bit adders, 7 product bits`, `12 AND gates, three 4-bit adders, 12 product bits`, `7 AND gates, two 4-bit adders, 7 product bits`, `16 AND gates, three 4-bit adders, 8 product bits`],
  correct: ["A"],
  steps: [
   [`Partial products`, `Every multiplicand bit ANDs with every multiplier bit.`, `<p>4 × 3 = 12 AND gates</p>`],
   [`Adders`, `K multiplier bits give K partial products; adding them takes K − 1 adders, each J bits wide.`, `<p>3 − 1 = 2 adders of 4 bits</p>`],
   [`Product width`, `J + K bits.`, `<p>4 + 3 = 7 bits (15 × 7 = 105 < 128 ✔)</p>`]
  ],
  answer: `<b>12 AND gates, two 4-bit adders, 7-bit product</b>`
 },
 {
  topic: `2 × 2 multiplier`, ref: `Lecture 15 §4.7 — a 2 × 2 binary multiplier`, slide: 9, difficulty: 1,
  question: `<p>A 2 × 2 multiplier has inputs B = B<sub>1</sub>B<sub>0</sub> = 11 and A = A<sub>1</sub>A<sub>0</sub> = 10. What is the 4-bit product C<sub>3</sub>C<sub>2</sub>C<sub>1</sub>C<sub>0</sub>?</p>`,
  input: { kind: "text", accept: ["0110"], label: "Product", placeholder: "xxxx" },
  steps: [
   [`C<sub>0</sub>`, `C<sub>0</sub> = A<sub>0</sub>B<sub>0</sub>.`, `<p>0 · 1 = 0</p>`],
   [`C<sub>1</sub> and its carry`, `Half adder on A<sub>0</sub>B<sub>1</sub> and A<sub>1</sub>B<sub>0</sub>.`, `<p>0 + 1 = 1, carry 0 → C<sub>1</sub> = 1</p>`],
   [`C<sub>2</sub>, C<sub>3</sub>`, `Half adder on A<sub>1</sub>B<sub>1</sub> and the carry.`, `<p>1 + 0 = 1 → C<sub>2</sub> = 1, C<sub>3</sub> = 0. Product 0110 = 6 = 3 × 2 ✔</p>`]
  ],
  answer: `<b>0110</b>`
 },
 {
  topic: `Magnitude comparator`, ref: `Lecture 15 §4.8 — Example 3, compare two words`, slide: 13, difficulty: 2,
  question: `<p>A 4-bit comparator compares A = 1011 and B = 1001 using x<sub>i</sub> = A<sub>i</sub>B<sub>i</sub> + A<sub>i</sub>′B<sub>i</sub>′. Which term of (A > B) = A<sub>3</sub>B<sub>3</sub>′ + x<sub>3</sub>A<sub>2</sub>B<sub>2</sub>′ + x<sub>3</sub>x<sub>2</sub>A<sub>1</sub>B<sub>1</sub>′ + x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>A<sub>0</sub>B<sub>0</sub>′ is 1?</p>`,
  choices: [`A<sub>3</sub>B<sub>3</sub>′`, `x<sub>3</sub>x<sub>2</sub>A<sub>1</sub>B<sub>1</sub>′`, `x<sub>3</sub>A<sub>2</sub>B<sub>2</sub>′`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>A<sub>0</sub>B<sub>0</sub>′`],
  correct: ["B"],
  steps: [
   [`Equality bits`, `x<sub>i</sub> = 1 when the bits match.`, `<p>Bit 3: 1,1 → x<sub>3</sub> = 1. Bit 2: 0,0 → x<sub>2</sub> = 1. Bit 1: 1,0 → x<sub>1</sub> = 0. Bit 0: 1,1 → x<sub>0</sub> = 1.</p>`],
   [`First difference`, `Scan from the MSB.`, `<p>Bit 1: A<sub>1</sub> = 1, B<sub>1</sub> = 0 → x<sub>3</sub>x<sub>2</sub>A<sub>1</sub>B<sub>1</sub>′ = 1.</p>`],
   [`Result`, ``, `<p>A > B (11 > 9) ✔</p>`]
  ],
  answer: `<b>x<sub>3</sub>x<sub>2</sub>A<sub>1</sub>B<sub>1</sub>′</b>, so A > B`
 },
 {
  topic: `A 2-bit equality comparator`, ref: `Lecture 15 §4.8 — Your turn 2, a 2-bit comparator`, slide: 14, difficulty: 2,
  question: `<p>Write an expression for (A = B) where A = A<sub>1</sub>A<sub>0</sub>, B = B<sub>1</sub>B<sub>0</sub>. Use variables a = A<sub>1</sub>, b = A<sub>0</sub>, c = B<sub>1</sub>, d = B<sub>0</sub>.</p>`,
  input: { kind: "expr", vars: "abcd", m: [0, 5, 10, 15], label: "(A = B)" },
  steps: [
   [`Bit equality`, `Each bit pair must match: XNOR.`, `<p>x<sub>1</sub> = (a ⊕ c)′, x<sub>0</sub> = (b ⊕ d)′</p>`],
   [`Both bits`, `AND them.`, `<p>(A = B) = (a ⊕ c)′(b ⊕ d)′</p>`],
   [`Minterms`, `abcd = 0000, 0101, 1010, 1111.`, `<p>Σm(0, 5, 10, 15) — no two are adjacent, so the SOP needs four 4-literal terms; the XNOR form is simpler.</p>`]
  ],
  answer: `<b>(A = B) = (a ⊕ c)′ (b ⊕ d)′</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `BCD addition with correction`, ref: `Lecture 15 §4.6 — Example 1, two BCD additions`, slide: 5, difficulty: 1,
  question: `<p>Add the BCD digits 8 and 7. Give the result as two BCD digits (8 bits).</p>${ENES246.bits({"alt": "BCD digits 8 = 1000 and 7 = 0111", "rows": [{"label": "8", "bits": "1000"}, {"label": "+ 7", "bits": "0111", "note": ""}, {"label": "BCD sum", "bits": "????????", "gaps": [4]}], "lw": 76})}`,
  input: {kind: "text", accept: ["0001 0101", "00010101"], label: "BCD result", placeholder: "xxxx xxxx"},
  steps: [
   [`Binary sum`, `Add as ordinary 4-bit binary numbers.`,
    `<p>1000 + 0111 = 01111 = 15</p>`],
   [`Correct?`, `If the sum exceeds 9 (or a carry occurs), add 6 = 0110 to skip the six unused codes.`,
    `<p>15 &gt; 9: add 0110 → 10101</p>`],
   [`BCD result`, ``,
    `<p><b>0001 0101</b> = 15</p>`]
  ],
  answer: `<b>0001 0101</b> (15)`
 },
 {
  topic: `Multi-digit BCD sum`, ref: `Lecture 15 §4.6 — Your turn 1, BCD sums`, slide: 7, difficulty: 2,
  question: `<p>Add the BCD numbers 478 + 356. Give the 16-bit BCD result (four digits).</p>${ENES246.bits({"alt": "BCD numbers 478 and 356, three digits each", "rows": [{"label": "478", "bits": "010001111000", "gaps": [4, 8]}, {"label": "356", "bits": "001101010110", "gaps": [4, 8]}], "lw": 44, "cw": 22})}`,
  input: {kind: "text", accept: ["0000 1000 0011 0100", "0000100000110100"], label: "BCD sum", placeholder: "xxxx xxxx xxxx xxxx"},
  steps: [
   [`Digit by digit`, `Add each digit pair with the carry from the right; correct by +6 when the sum is above 9.`,
    `<table><tr><th>digit</th><th>a</th><th>b</th><th>c<sub>in</sub></th><th>binary</th><th>+6?</th><th>digit</th><th>c<sub>out</sub></th></tr><tr><td>10<sup>0</sup></td><td>8</td><td>6</td><td>0</td><td>01110</td><td>yes</td><td>4</td><td>1</td></tr><tr><td>10<sup>1</sup></td><td>7</td><td>5</td><td>1</td><td>01101</td><td>yes</td><td>3</td><td>1</td></tr><tr><td>10<sup>2</sup></td><td>4</td><td>3</td><td>1</td><td>01000</td><td>no</td><td>8</td><td>0</td></tr></table>`],
   [`Result`, ``,
    `<p><b>0000 1000 0011 0100</b> = 834</p>`]
  ],
  answer: `<b>0000 1000 0011 0100</b> (834)`
 },
 {
  topic: `The BCD correction condition`, ref: `Lecture 15 §4.6 — the BCD adder: C = K + Z₈Z₄ + Z₈Z₂`, slide: 6, difficulty: 2,
  question: `<p>The BCD adder adds 0110 when C = K + Z<sub>8</sub>Z<sub>4</sub> + Z<sub>8</sub>Z<sub>2</sub> = 1. Which of these binary sums need the correction?</p>${ENES246.bits({"alt": "Four binary sums K Z8 Z4 Z2 Z1 from the first 4-bit adder", "rows": [{"label": "A", "bits": "01011", "top": ["K", "Z8", "Z4", "Z2", "Z1"], "gaps": [1]}, {"label": "B", "bits": "10010", "gaps": [1]}, {"label": "C", "bits": "01001", "gaps": [1]}, {"label": "D", "bits": "00111", "gaps": [1]}], "lw": 30})}`,
  multi: true,
  choices: [`K Z8Z4Z2Z1 = 0 1011`, `K Z8Z4Z2Z1 = 1 0010`, `K Z8Z4Z2Z1 = 0 1001`, `K Z8Z4Z2Z1 = 0 0111`],
  correct: ["A", "B"],
  steps: [
   [`Evaluate C for each`, `K = 1 means the sum is 16 or more; Z8Z4 or Z8Z2 catches 10–15.`,
    `<p>A: 01011 = 11 → C = 1<br>B: 10010 = 18 → C = 1<br>C: 01001 = 9 → C = 0<br>D: 00111 = 7 → C = 0</p>`],
   [`Answer`, ``,
    `<p><b>A, B</b></p>`]
  ],
  answer: `<b>A, B</b>`
 },
 {
  topic: `A 2 × 2 multiplier`, ref: `Lecture 15 §4.7 — a 2 × 2 binary multiplier`, slide: 9, difficulty: 1,
  question: `<p>Find the product bits C3 C2 C1 C0 of the 2 × 2 multiplier for A = 11 and B = 10.</p>${ENES246.block({"alt": "2 × 2 multiplier: four AND gates form the partial products A0B0, A1B0, A0B1, A1B1; two half adders combine them into C3 C2 C1 C0", "w": 460, "h": 170, "boxes": [{"x": 200, "y": 40, "w": 60, "h": 50, "title": "HA", "L": [{"p": "", "x": "A1B0"}, {"p": "", "x": "A0B1"}], "R": [{"p": "s", "x": "C1"}, {"p": "c", "len": 1, "open": true}]}, {"x": 320, "y": 90, "w": 60, "h": 50, "title": "HA", "L": [{"p": "", "len": 1, "open": true}, {"p": "", "x": "A1B1", "len": 60}], "R": [{"p": "s", "x": "C2"}, {"p": "c", "x": "C3"}]}], "wires": [[260, 73, 290, 73, 290, 107, 320, 107]], "text": [[230, 150, "A1A0 = 11, B1B0 = 10"], [120, 20, "C0 = A0B0"]]})}`,
  input: {kind: "text", accept: ["0110"], label: "C3 C2 C1 C0", placeholder: "4 bits"},
  steps: [
   [`Partial products`, `AND gates: one per bit pair.`,
    `<p>A0B0 = 0, A1B0 = 0, A0B1 = 1, A1B1 = 1</p>`],
   [`Half adders`, `First HA adds the middle column; its carry goes to the second HA with A1B1.`,
    `<p>C1 = 0 ⊕ 1 = 1, carry 0; C2 = 1 ⊕ 0 = 1, C3 = 0</p>`],
   [`Check`, ``,
    `<p>3 × 2 = 6 = <b>0110</b></p>`]
  ],
  answer: `<b>0110</b>`
 },
 {
  topic: `Sizing an array multiplier`, ref: `Lecture 15 §4.7 — Example 2, multiply and size`, slide: 10, difficulty: 2,
  question: `<p>A 5-bit multiplier B times a 3-bit multiplicand A is built as an array. How many AND gates and binary adders are needed, and how wide is the product?</p>${ENES246.block({"alt": "Array multiplier: multiplier of J = 5 bits, multiplicand of K = 3 bits", "w": 360, "h": 150, "boxes": [{"x": 40, "y": 20, "w": 120, "h": 40, "title": "B: 5 bits", "sub": "multiplier"}, {"x": 200, "y": 20, "w": 120, "h": 40, "title": "A: 3 bits", "sub": "multiplicand"}, {"x": 100, "y": 90, "w": 160, "h": 44, "title": "AND array + adders", "B": [{"p": "", "x": "product", "len": 14}]}], "wires": [[100, 60, 100, 90], [260, 60, 260, 90]]})}`,
  choices: [`15 AND gates and 2 adders of 5 bits; product 15 bits`, `8 AND gates and 4 adders of 3 bits; product 8 bits`, `15 AND gates and 5 adders of 3 bits; product 7 bits`, `15 AND gates and 4 adders of 3 bits; product 8 bits`],
  correct: ["D"],
  steps: [
   [`AND gates`, `One per bit pair.`,
    `<p>5 × 3 = 15</p>`],
   [`Adders`, `One K-bit adder adds each partial product after the first.`,
    `<p>5 − 1 = 4 adders of 3 bits</p>`],
   [`Product`, `J + K bits.`,
    `<p><b>15 AND gates and 4 adders of 3 bits; product 8 bits</b></p>`]
  ],
  answer: `<b>15 AND gates and 4 adders of 3 bits; product 8 bits</b>`
 },
 {
  topic: `Comparing two words`, ref: `Lecture 15 §4.8 — Example 3, compare two words`, slide: 13, difficulty: 2,
  question: `<p>The comparator forms x<sub>i</sub> = (A<sub>i</sub> ⊕ B<sub>i</sub>)′ and scans from the MSB. Which line is right?</p>${ENES246.bits({"alt": "A = 1011, B = 1001 and the equality bits x3..x0 to find", "rows": [{"label": "A", "bits": "1011", "top": ["3", "2", "1", "0"]}, {"label": "B", "bits": "1001"}, {"label": "x", "bits": "????"}], "lw": 30})}`,
  choices: [`x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 0010; A > B, decided at bit 1`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1101; A > B, decided at bit 1`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1101; A < B, decided at bit 1`, `x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1101; A > B, decided at bit 2`],
  correct: ["B"],
  steps: [
   [`Equality bits`, `x<sub>i</sub> = 1 when the bits match.`,
    `<p>x = 1101</p>`],
   [`First difference from the MSB`, `(A &gt; B) = A3B3′ + x3A2B2′ + x3x2A1B1′ + x3x2x1A0B0′.`,
    `<p>Bit 1: A1 = 1, B1 = 0 → <b>A > B</b></p>`]
  ],
  answer: `<b>x<sub>3</sub>x<sub>2</sub>x<sub>1</sub>x<sub>0</sub> = 1101; A > B, decided at bit 1</b>`
 },
 {
  topic: `A 2-bit comparator output`, ref: `Lecture 15 §4.8 — Your turn 2, a 2-bit comparator`, slide: 14, difficulty: 2,
  question: `<p>The inputs of a 2-bit comparator are A1 A0 B1 B0, named A, B, C, D on the figure. Find a minimal SOP for the output <b>A &gt; B</b>.</p>${ENES246.block({"alt": "2-bit comparator: inputs A1 (A), A0 (B), B1 (C), B0 (D); outputs A>B, A=B, A<B", "w": 320, "h": 150, "boxes": [{"x": 100, "y": 15, "w": 120, "h": 120, "title": "compare", "L": [{"p": "A_1", "x": "A"}, {"p": "A_0", "x": "B"}, {"p": "B_1", "x": "C"}, {"p": "B_0", "x": "D"}], "R": [{"p": ">", "x": "A>B"}, {"p": "=", "x": "A=B"}, {"p": "<", "x": "A<B"}]}]})}`,
  input: {kind: "expr", vars: "ABCD", m: [4, 8, 9, 12, 13, 14], label: "(A &gt; B) =", lits: 8},
  steps: [
   [`Minterms`, `List the input codes for which the comparison is true.`,
    `<p>Σm(4, 8, 9, 12, 13, 14)</p>`],
   [`Map`, ``,
    `${ENES246.kmap("ABCD", [4, 8, 9, 12, 13, 14], [])}`],
   [`Simplify`, ``,
    `<p><b>ABD′ + AC′ + BC′D′</b></p>`]
  ],
  answer: `<b>(A &gt; B) = ABD′ + AC′ + BC′D′</b>`
 }
]);

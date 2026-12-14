/* Lecture 1 practice problems: Number Systems (Mano & Ciletti §1.1–1.6). */
ENES246.addQuestions(1, [
 {
  topic: `Any base to decimal`, ref: `Lecture 1 §1.2 — Example 1, any base to decimal`, slide: 5, difficulty: 1,
  question: `<p>Convert the hexadecimal number <span class="mono">(2B.C)<sub>16</sub></span> to decimal.</p>`,
  input: { kind: "num", accept: [43.75], tol: 1e-6, label: "Decimal value" },
  steps: [
   [`Write the positional weights`, `In base r, the digit k places left of the point has weight r<sup>k</sup>; the first digit right of the point has weight r<sup>−1</sup>.`,
    `<p>(2B.C)<sub>16</sub> = 2·16<sup>1</sup> + B·16<sup>0</sup> + C·16<sup>−1</sup></p>`],
   [`Replace the hex letters`, `A = 10, B = 11, C = 12, …`,
    `<p>= 2·16 + 11·1 + 12/16</p>`],
   [`Add`, `12/16 is a fraction you can reduce.`,
    `<p>= 32 + 11 + 0.75 = <b>43.75</b></p>`]
  ],
  answer: `<b>(2B.C)<sub>16</sub> = (43.75)<sub>10</sub></b>`
 },
 {
  topic: `Decimal to binary, octal and hex`, ref: `Lecture 1 §1.3–1.4 — repeated division; grouping`, slide: 6, difficulty: 1,
  question: `<p>Convert <span class="mono">(157)<sub>10</sub></span> to binary, then use grouping to write it in octal and hexadecimal. Which line is correct?</p>`,
  choices: [`1001 1101 · 475 · D9`, `1011 1001 · 271 · B9`, `1001 1101 · 235 · 9D`, `1001 1011 · 233 · 9B`],
  correct: ["C"],
  steps: [
   [`Divide by 2 repeatedly`, `The remainders give the bits; the FIRST remainder is the LSB.`,
    `<table><tr><th>Divide</th><th>Quot.</th><th>Rem.</th></tr><tr><td>157/2</td><td>78</td><td>1 (LSB)</td></tr><tr><td>78/2</td><td>39</td><td>0</td></tr><tr><td>39/2</td><td>19</td><td>1</td></tr><tr><td>19/2</td><td>9</td><td>1</td></tr><tr><td>9/2</td><td>4</td><td>1</td></tr><tr><td>4/2</td><td>2</td><td>0</td></tr><tr><td>2/2</td><td>1</td><td>0</td></tr><tr><td>1/2</td><td>0</td><td>1 (MSB)</td></tr></table><p>Read up: 157 = (1001 1101)<sub>2</sub>.</p>`],
   [`Octal: groups of 3 from the point`, `Pad the leftmost group with 0s.`,
    `<p>010 | 011 | 101 → 2 3 5, so (235)<sub>8</sub>. Check: 2·64 + 3·8 + 5 = 157 ✔</p>`],
   [`Hex: groups of 4`, `1001 = 9, 1101 = 13 = D.`,
    `<p>1001 | 1101 → (9D)<sub>16</sub>. Check: 9·16 + 13 = 157 ✔</p>`]
  ],
  answer: `<b>(157)<sub>10</sub> = (1001 1101)<sub>2</sub> = (235)<sub>8</sub> = (9D)<sub>16</sub></b>`
 },
 {
  topic: `Decimal fraction to binary`, ref: `Lecture 1 §1.3 — fractions: multiply by 2`, slide: 7, difficulty: 1,
  question: `<p>Convert <span class="mono">(0.8125)<sub>10</sub></span> to binary.</p>`,
  input: { kind: "text", accept: ["0.1101", ".1101", "0.1101_2", "(0.1101)2"], label: "Binary fraction", placeholder: "0.xxxx" },
  steps: [
   [`Multiply by 2`, `The integer part of each product is the next bit, starting right after the binary point.`,
    `<table><tr><th>Multiply</th><th>Result</th><th>Bit</th></tr><tr><td>0.8125 × 2</td><td>1.625</td><td>1 (first)</td></tr><tr><td>0.625 × 2</td><td>1.25</td><td>1</td></tr><tr><td>0.25 × 2</td><td>0.5</td><td>0</td></tr><tr><td>0.5 × 2</td><td>1.0</td><td>1 (last)</td></tr></table>`],
   [`Read down and check`, `Stop when the fraction part is 0. Check with weights 1/2, 1/4, 1/8, 1/16.`,
    `<p>Read top to bottom: 0.1101. Check: 0.5 + 0.25 + 0 + 0.0625 = 0.8125 ✔</p>`]
  ],
  answer: `<b>(0.8125)<sub>10</sub> = (0.1101)<sub>2</sub></b>`
 },
 {
  topic: `Binary to octal and hex with a fraction`, ref: `Lecture 1 §1.4 — octal and hexadecimal by grouping`, slide: 11, difficulty: 2,
  question: `<p>Write <span class="mono">(1101011.1011)<sub>2</sub></span> in octal and in hexadecimal.</p>`,
  choices: [`(153.54)<sub>8</sub> and (D6.B)<sub>16</sub>`, `(153.13)<sub>8</sub> and (6B.B)<sub>16</sub>`, `(651.54)<sub>8</sub> and (D6.D)<sub>16</sub>`, `(153.54)<sub>8</sub> and (6B.B)<sub>16</sub>`],
  correct: ["D"],
  steps: [
   [`Octal: group by 3 outward from the point`, `Integer part: pad on the LEFT. Fraction part: pad on the RIGHT.`,
    `<p>Integer: 001 101 011 → 1 5 3. Fraction: 101 100 → 5 4. So (153.54)<sub>8</sub>.</p>`],
   [`Hex: group by 4 outward from the point`, `Padding the fraction on the left would change its value.`,
    `<p>Integer: 0110 1011 → 6 B. Fraction: 1011 → B. So (6B.B)<sub>16</sub>.</p>`],
   [`Check`, `Both should equal the same decimal value.`,
    `<p>1·64+5·8+3 + 5/8 + 4/64 = 107.6875; 6·16 + 11 + 11/16 = 107.6875 ✔</p>`]
  ],
  answer: `<b>(153.54)<sub>8</sub> and (6B.B)<sub>16</sub></b> (both = 107.6875)`
 },
 {
  topic: `Complements`, ref: `Lecture 1 §1.5 — r's and (r−1)'s complements`, slide: 13, difficulty: 1,
  question: `<p>Find the 2's complement of the 8-bit number <span class="mono">0110 1000</span>.</p>`,
  input: { kind: "text", accept: ["10011000"], label: "2's complement (8 bits)", placeholder: "xxxx xxxx" },
  steps: [
   [`1's complement`, `Invert every bit.`, `<p>0110 1000 → 1001 0111</p>`],
   [`Add 1`, `Add 1 to the 1's complement.`, `<p>1001 0111 + 1 = 1001 1000</p>`],
   [`Shortcut check`, `Copy bits from the right up to and including the first 1, then invert the rest.`,
    `<p>Copy "1000", invert "0110" → "1001": 1001 1000 ✔</p>`]
  ],
  answer: `<b>1001 1000</b>`
 },
 {
  topic: `Subtraction with the 2's complement`, ref: `Lecture 1 §1.5 — Example 5, subtraction by complement`, slide: 14, difficulty: 2,
  question: `<p>With X = <span class="mono">1100101</span> and Y = <span class="mono">1011110</span> (unsigned, 7 bits), compute <b>Y − X</b> using the 2's complement. Give the result with its sign.</p>`,
  choices: [`+0000111`, `−0000111`, `−1111001`, `+1111001`],
  correct: ["B"],
  steps: [
   [`2's complement of the subtrahend`, `Y − X = Y + (2's complement of X).`,
    `<p>X = 1100101 → 1's comp 0011010 → +1 → 0011011</p>`],
   [`Add`, `Watch for an end carry out of bit 6.`,
    `<p>1011110 + 0011011 = 1111001, no end carry.</p>`],
   [`Interpret`, `No end carry means the answer is negative: take the 2's complement of the sum and put a minus sign in front.`,
    `<p>2's complement of 1111001 = 0000111, so Y − X = −0000111 = −7. Check: 94 − 101 = −7 ✔</p>`]
  ],
  answer: `<b>Y − X = −(0000111)<sub>2</sub> = −7</b>`
 },
 {
  topic: `Signed numbers and overflow`, ref: `Lecture 1 §1.6 — Example 7, signed sums and overflow`, slide: 17, difficulty: 2,
  question: `<p>All numbers are 8-bit signed 2's complement. Which additions <b>overflow</b>?</p>`,
  multi: true,
  choices: [`(−35) + (−40)`, `(+70) + (+80)`, `(+100) + (−60)`, `(−100) + (−50)`],
  correct: ["B", "D"],
  steps: [
   [`Know the range`, `n bits in 2's complement hold −2<sup>n−1</sup> … +2<sup>n−1</sup>−1.`,
    `<p>8 bits: −128 … +127.</p>`],
   [`Opposite signs`, `Can adding a positive and a negative number overflow?`,
    `<p>(C) +100 + (−60) = +40: opposite signs never overflow.</p>`],
   [`Same signs`, `Compute the true sum and compare with the range, or look for a sign change.`,
    `<p>(B) +150 > +127: overflow. In binary 01000110 + 01010000 = 10010110, a negative-looking result from two positives.<br>(A) −75: fits, no overflow.<br>(D) −150 < −128: overflow; 10011100 + 11001110 = (1)01101010, two negatives gave a positive.</p>`]
  ],
  answer: `<b>B and D</b> overflow`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Decimal to octal by repeated division`, ref: `Lecture 1 §1.3 — Example 2, repeated division by 8`, slide: 6, difficulty: 1,
  question: `<p>Convert <span class="mono">(453)<sub>10</sub></span> to octal. Fill the digit cells below, whose weights are shown above them.</p>${ENES246.bits({"alt": "3 empty octal digit cells with weights 8 to the power 2 down to 1", "rows": [{"bits": "???", "top": ["64", "8", "1"], "label": "(…)₈"}], "lw": 50})}`,
  input: {kind: "text", accept: ["705", "(705)8"], label: "Octal digits", placeholder: "e.g. 231"},
  steps: [
   [`Divide by 8 repeatedly`, `Each remainder is one octal digit; the FIRST remainder is the least significant digit.`,
    `<table><tr><th>Divide</th><th>Quot.</th><th>Rem.</th></tr><tr><td>453 / 8</td><td>56</td><td>5 (LSD)</td></tr><tr><td>56 / 8</td><td>7</td><td>0</td></tr><tr><td>7 / 8</td><td>0</td><td>7 (MSD)</td></tr></table>`],
   [`Read the remainders upward`, `The last remainder is the most significant digit.`,
    `<p>(453)<sub>10</sub> = <b>(705)<sub>8</sub></b></p>`],
   [`Check with the weights`, `Multiply each digit by its weight and add.`,
    `<p>7·64 + 0·8 + 5·1 = 453 ✔</p>`]
  ],
  answer: `<b>(453)<sub>10</sub> = (705)<sub>8</sub></b>`
 },
 {
  topic: `Decimal with a fraction to binary`, ref: `Lecture 1 §1.3 — Your turn 1(a), integer and fraction parts`, slide: 8, difficulty: 2,
  question: `<p>Convert <span class="mono">(183.625)<sub>10</sub></span> to binary. The cell weights are shown above.</p>${ENES246.bits({"alt": "Binary cells: 8 integer bits with weights 128 down to 1, a binary point, then 3 fraction bits with weights 1/2 to 1/8", "rows": [{"bits": "???????????", "point": 8, "top": ["128", "64", "32", "16", "8", "4", "2", "1", "1/2", "1/4", "1/8"]}], "cw": 34})}`,
  input: {kind: "text", accept: ["10110111.101"], label: "Binary number", placeholder: "xxxx.xxx"},
  steps: [
   [`Integer part: divide by 2`, `Read the remainders from the last one up.`,
    `<table><tr><th>Divide</th><th>Quot.</th><th>Rem.</th></tr><tr><td>183 / 2</td><td>91</td><td>1 (LSD)</td></tr><tr><td>91 / 2</td><td>45</td><td>1</td></tr><tr><td>45 / 2</td><td>22</td><td>1</td></tr><tr><td>22 / 2</td><td>11</td><td>0</td></tr><tr><td>11 / 2</td><td>5</td><td>1</td></tr><tr><td>5 / 2</td><td>2</td><td>1</td></tr><tr><td>2 / 2</td><td>1</td><td>0</td></tr><tr><td>1 / 2</td><td>0</td><td>1 (MSD)</td></tr></table><p>183 = 10110111</p>`],
   [`Fraction part: multiply by 2`, `The integer part of each product is the next bit after the point; stop when the fraction is 0.`,
    `<table><tr><th>Multiply</th><th>Result</th><th>Bit</th></tr><tr><td>0.625 × 2</td><td>1.25</td><td>1</td></tr><tr><td>0.25 × 2</td><td>0.5</td><td>0</td></tr><tr><td>0.5 × 2</td><td>1</td><td>1</td></tr></table><p>0.625 = .101</p>`],
   [`Join and check`, `Add the weights of the 1 bits.`,
    `<p>(10110111.101)<sub>2</sub>: 183 + 0.625 = 183.625 ✔</p>`]
  ],
  answer: `<b>(183.625)<sub>10</sub> = (10110111.101)<sub>2</sub></b>`
 },
 {
  topic: `Hexadecimal with a fraction to decimal`, ref: `Lecture 1 §1.2 — Your turn 1(c), weights 16, 1, 1/16`, slide: 10, difficulty: 1,
  question: `<p>Convert <span class="mono">(5E.C)<sub>16</sub></span> to decimal. Weights are above each digit; the decimal value of each digit is below.</p>${ENES246.bits({"alt": "Hex digits 5, E, C with weights 16, 1, 1/16", "rows": [{"bits": "5EC", "point": 2, "top": ["16", "1", "1/16"], "bottom": ["5", "14", "12"]}], "cw": 40})}`,
  input: {kind: "num", accept: [94.75], label: "Decimal value", tol: 1e-06},
  steps: [
   [`Digit values`, `A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.`,
    `<p>5 = 5, E = 14, C = 12</p>`],
   [`Multiply by the weights`, `Right of the point the weights are 1/16, 1/256, …`,
    `<p>5·16 + 14·1 + 12·1/16</p>`],
   [`Add`, `Convert the fraction to a decimal.`,
    `<p>= <b>94.75</b></p>`]
  ],
  answer: `<b>(5E.C)<sub>16</sub> = (94.75)<sub>10</sub></b>`
 },
 {
  topic: `9's and 10's complements`, ref: `Lecture 1 §1.5 — complements table, (rⁿ − 1) − N and rⁿ − N`, slide: 13, difficulty: 1,
  question: `<p>Find the 9's complement and the 10's complement of the 6-digit number <span class="mono">038200</span>.</p>${ENES246.bits({"alt": "The 6-digit decimal number 038200", "rows": [{"bits": "038200", "label": "N"}, {"bits": "??????", "label": "9's"}, {"bits": "??????", "label": "10's"}], "lw": 44})}`,
  choices: [`961799 and 961800`, `961799 and 961799`, `961800 and 961799`, `961799 and 961801`],
  correct: ["A"],
  steps: [
   [`9's complement`, `Subtract each digit from 9: (10<sup>n</sup> − 1) − N.`,
    `<p>0 3 8 2 0 0 → 9 6 1 7 9 9</p>`],
   [`10's complement`, `Add 1 to the 9's complement (10<sup>n</sup> − N).`,
    `<p>961799 + 1 = 961800</p>`],
   [`Check`, `N plus its 10's complement is 10<sup>n</sup>.`,
    `<p>038200 + 961800 = 1000000 ✔</p>`]
  ],
  answer: `<b>9's: 961799; 10's: 961800</b>`
 },
 {
  topic: `Subtraction with the 1's complement`, ref: `Lecture 1 §1.5 — Example 6, end-around carry`, slide: 15, difficulty: 2,
  question: `<p>With the 7-bit unsigned numbers below, compute <b>X − Y</b> using the 1's complement. Give the 7-bit result.</p>${ENES246.bits({"alt": "Rows: X, Y and the 1's complement of Y (cells to find)", "rows": [{"label": "X", "bits": "1101010"}, {"label": "Y", "bits": "0110011"}, {"label": "1's of Y", "bits": "???????"}], "lw": 70})}`,
  input: {kind: "text", accept: ["0110111"], label: "X − Y (7 bits)", placeholder: "xxxxxxx"},
  steps: [
   [`1's complement of Y`, `Invert every bit.`,
    `<p>0110011 → 1001100</p>`],
   [`Add`, `Look for an end carry out of bit 6.`,
    `<p>1101010 + 1001100 = 1 0110110: end carry 1</p>`],
   [`End-around carry`, `Remove the end carry and add it at the LSB.`,
    `<p>0110110 + 1 = <b>0110111</b> = 55. Check: 106 − 51 = 55 ✔</p>`]
  ],
  answer: `<b>X − Y = 0110111</b> (55)`
 },
 {
  topic: `Adding two negative numbers`, ref: `Lecture 1 §1.6 — Your turn 2, −45 + (−98)`, slide: 18, difficulty: 2,
  question: `<p>Write −57 and −90 in 8-bit signed 2's complement and add them as the hardware does. What 8-bit result is produced, and does overflow occur?</p>${ENES246.bits({"alt": "8-bit registers holding −57 and −90 in 2's complement (to find) and their sum", "rows": [{"label": "−57", "bits": "????????", "top": ["7", "6", "5", "4", "3", "2", "1", "0"]}, {"label": "−90", "bits": "????????"}, {"label": "sum", "bits": "????????"}], "lw": 50})}`,
  choices: [`01101101, no overflow`, `01101101, overflow`, `11101101, overflow`, `10010010, no overflow`],
  correct: ["B"],
  steps: [
   [`Encode`, `Write the magnitude in binary, invert every bit, add 1.`,
    `<p>−57 = 11000111; −90 = 10100110</p>`],
   [`Add and keep 8 bits`, `Discard the carry out of bit 7.`,
    `<p>11000111 + 10100110 = 1 01101101 → <b>01101101</b> = +109</p>`],
   [`Overflow?`, `Two negatives must give a negative; equivalently V = carry into the sign bit ⊕ carry out of it.`,
    `<p>True sum −147 is outside −128 … +127, so <b>overflow</b>.</p>`]
  ],
  answer: `<b>01101101, overflow</b>`
 },
 {
  topic: `One pattern, three signed systems`, ref: `Lecture 1 §1.6 — signed binary numbers table`, slide: 16, difficulty: 2,
  question: `<p>Interpret <span class="mono">11101001</span> as a signed-magnitude, a signed 1's-complement, and a signed 2's-complement number. Which line gives the three values in that order?</p>${ENES246.bits({"alt": "The 8-bit pattern 11101001 with its sign bit highlighted", "rows": [{"bits": "11101001", "hl": [0], "top": ["sign", "", "", "", "", "", "", ""]}]})}`,
  choices: [`−23, −22, −105`, `−105, −23, −22`, `−105, −22, −23`, `233, −22, −23`],
  correct: ["C"],
  steps: [
   [`Signed magnitude`, `Sign bit, then the magnitude in the other 7 bits.`,
    `<p>1 | 1101001 → −105</p>`],
   [`Signed 1's complement`, `Negative: invert all bits to find the magnitude.`,
    `<p>11101001 → 00010110 = 22, so −22</p>`],
   [`Signed 2's complement`, `Negative: invert and add 1 (or subtract 256).`,
    `<p>233 − 256 = −23</p>`]
  ],
  answer: `<b>−105, −22, −23</b>`
 }
]);

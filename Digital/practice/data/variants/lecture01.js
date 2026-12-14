/* Lecture 1, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(1, [
 {
  variantOf: "L01-8",
  question: `<p>Convert <span class="mono">(1000)<sub>10</sub></span> to octal. Fill the digit cells below, whose weights are shown above them.</p>${ENES246.bits({"alt": "4 empty octal digit cells with weights 8 to the power 3 down to 1", "rows": [{"bits": "????", "top": ["512", "64", "8", "1"], "label": "(…)₈"}], "lw": 50})}`,
  input: {kind: "text", accept: ["1750", "(1750)8"], label: "Octal digits", placeholder: "e.g. 231"},
  steps: [
   [`Divide by 8 repeatedly`, `Each remainder is one octal digit; the FIRST remainder is the least significant digit.`,
    `<table><tr><th>Divide</th><th>Quot.</th><th>Rem.</th></tr><tr><td>1000 / 8</td><td>125</td><td>0 (LSD)</td></tr><tr><td>125 / 8</td><td>15</td><td>5</td></tr><tr><td>15 / 8</td><td>1</td><td>7</td></tr><tr><td>1 / 8</td><td>0</td><td>1 (MSD)</td></tr></table>`],
   [`Read the remainders upward`, `The last remainder is the most significant digit.`,
    `<p>(1000)<sub>10</sub> = <b>(1750)<sub>8</sub></b></p>`],
   [`Check with the weights`, `Multiply each digit by its weight and add.`,
    `<p>1·512 + 7·64 + 5·8 + 0·1 = 1000 ✔</p>`]
  ],
  answer: `<b>(1000)<sub>10</sub> = (1750)<sub>8</sub></b>`
 },
 {
  variantOf: "L01-9",
  question: `<p>Convert <span class="mono">(109.1875)<sub>10</sub></span> to binary. The cell weights are shown above.</p>${ENES246.bits({"alt": "Binary cells: 7 integer bits with weights 64 down to 1, a binary point, then 4 fraction bits with weights 1/2 to 1/16", "rows": [{"bits": "???????????", "point": 7, "top": ["64", "32", "16", "8", "4", "2", "1", "1/2", "1/4", "1/8", "1/16"]}], "cw": 34})}`,
  input: {kind: "text", accept: ["1101101.0011"], label: "Binary number", placeholder: "xxxx.xxx"},
  steps: [
   [`Integer part: divide by 2`, `Read the remainders from the last one up.`,
    `<table><tr><th>Divide</th><th>Quot.</th><th>Rem.</th></tr><tr><td>109 / 2</td><td>54</td><td>1 (LSD)</td></tr><tr><td>54 / 2</td><td>27</td><td>0</td></tr><tr><td>27 / 2</td><td>13</td><td>1</td></tr><tr><td>13 / 2</td><td>6</td><td>1</td></tr><tr><td>6 / 2</td><td>3</td><td>0</td></tr><tr><td>3 / 2</td><td>1</td><td>1</td></tr><tr><td>1 / 2</td><td>0</td><td>1 (MSD)</td></tr></table><p>109 = 1101101</p>`],
   [`Fraction part: multiply by 2`, `The integer part of each product is the next bit after the point; stop when the fraction is 0.`,
    `<table><tr><th>Multiply</th><th>Result</th><th>Bit</th></tr><tr><td>0.1875 × 2</td><td>0.375</td><td>0</td></tr><tr><td>0.375 × 2</td><td>0.75</td><td>0</td></tr><tr><td>0.75 × 2</td><td>1.5</td><td>1</td></tr><tr><td>0.5 × 2</td><td>1</td><td>1</td></tr></table><p>0.1875 = .0011</p>`],
   [`Join and check`, `Add the weights of the 1 bits.`,
    `<p>(1101101.0011)<sub>2</sub>: 109 + 0.1875 = 109.1875 ✔</p>`]
  ],
  answer: `<b>(109.1875)<sub>10</sub> = (1101101.0011)<sub>2</sub></b>`
 },
 {
  variantOf: "L01-10",
  question: `<p>Convert <span class="mono">(A3.4)<sub>16</sub></span> to decimal. Weights are above each digit; the decimal value of each digit is below.</p>${ENES246.bits({"alt": "Hex digits A, 3, 4 with weights 16, 1, 1/16", "rows": [{"bits": "A34", "point": 2, "top": ["16", "1", "1/16"], "bottom": ["10", "3", "4"]}], "cw": 40})}`,
  input: {kind: "num", accept: [163.25], label: "Decimal value", tol: 1e-06},
  steps: [
   [`Digit values`, `A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.`,
    `<p>A = 10, 3 = 3, 4 = 4</p>`],
   [`Multiply by the weights`, `Right of the point the weights are 1/16, 1/256, …`,
    `<p>10·16 + 3·1 + 4·1/16</p>`],
   [`Add`, `Convert the fraction to a decimal.`,
    `<p>= <b>163.25</b></p>`]
  ],
  answer: `<b>(A3.4)<sub>16</sub> = (163.25)<sub>10</sub></b>`
 },
 {
  variantOf: "L01-11",
  question: `<p>Find the 9's complement and the 10's complement of the 6-digit number <span class="mono">507090</span>.</p>${ENES246.bits({"alt": "The 6-digit decimal number 507090", "rows": [{"bits": "507090", "label": "N"}, {"bits": "??????", "label": "9's"}, {"bits": "??????", "label": "10's"}], "lw": 44})}`,
  choices: [`492909 and 492909`, `492910 and 492909`, `492909 and 492911`, `492909 and 492910`],
  correct: ["D"],
  steps: [
   [`9's complement`, `Subtract each digit from 9: (10<sup>n</sup> − 1) − N.`,
    `<p>5 0 7 0 9 0 → 4 9 2 9 0 9</p>`],
   [`10's complement`, `Add 1 to the 9's complement (10<sup>n</sup> − N).`,
    `<p>492909 + 1 = 492910</p>`],
   [`Check`, `N plus its 10's complement is 10<sup>n</sup>.`,
    `<p>507090 + 492910 = 1000000 ✔</p>`]
  ],
  answer: `<b>9's: 492909; 10's: 492910</b>`
 },
 {
  variantOf: "L01-12",
  question: `<p>With the 7-bit unsigned numbers below, compute <b>X − Y</b> using the 1's complement. Give the 7-bit result.</p>${ENES246.bits({"alt": "Rows: X, Y and the 1's complement of Y (cells to find)", "rows": [{"label": "X", "bits": "1011001"}, {"label": "Y", "bits": "1001110"}, {"label": "1's of Y", "bits": "???????"}], "lw": 70})}`,
  input: {kind: "text", accept: ["0001011"], label: "X − Y (7 bits)", placeholder: "xxxxxxx"},
  steps: [
   [`1's complement of Y`, `Invert every bit.`,
    `<p>1001110 → 0110001</p>`],
   [`Add`, `Look for an end carry out of bit 6.`,
    `<p>1011001 + 0110001 = 1 0001010: end carry 1</p>`],
   [`End-around carry`, `Remove the end carry and add it at the LSB.`,
    `<p>0001010 + 1 = <b>0001011</b> = 11. Check: 89 − 78 = 11 ✔</p>`]
  ],
  answer: `<b>X − Y = 0001011</b> (11)`
 },
 {
  variantOf: "L01-13",
  question: `<p>Write −38 and −71 in 8-bit signed 2's complement and add them as the hardware does. What 8-bit result is produced, and does overflow occur?</p>${ENES246.bits({"alt": "8-bit registers holding −38 and −71 in 2's complement (to find) and their sum", "rows": [{"label": "−38", "bits": "????????", "top": ["7", "6", "5", "4", "3", "2", "1", "0"]}, {"label": "−71", "bits": "????????"}, {"label": "sum", "bits": "????????"}], "lw": 50})}`,
  choices: [`10010011, no overflow`, `10010011, overflow`, `00010011, no overflow`, `01101100, no overflow`],
  correct: ["A"],
  steps: [
   [`Encode`, `Write the magnitude in binary, invert every bit, add 1.`,
    `<p>−38 = 11011010; −71 = 10111001</p>`],
   [`Add and keep 8 bits`, `Discard the carry out of bit 7.`,
    `<p>11011010 + 10111001 = 1 10010011 → <b>10010011</b> = −109</p>`],
   [`Overflow?`, `Two negatives must give a negative; equivalently V = carry into the sign bit ⊕ carry out of it.`,
    `<p>True sum −109 is inside −128 … +127, so <b>no overflow</b>.</p>`]
  ],
  answer: `<b>10010011, no overflow</b>`
 },
 {
  variantOf: "L01-14",
  question: `<p>Interpret <span class="mono">10011100</span> as a signed-magnitude, a signed 1's-complement, and a signed 2's-complement number. Which line gives the three values in that order?</p>${ENES246.bits({"alt": "The 8-bit pattern 10011100 with its sign bit highlighted", "rows": [{"bits": "10011100", "hl": [0], "top": ["sign", "", "", "", "", "", "", ""]}]})}`,
  choices: [`−100, −99, −28`, `−28, −99, −100`, `−28, −100, −99`, `156, −99, −100`],
  correct: ["B"],
  steps: [
   [`Signed magnitude`, `Sign bit, then the magnitude in the other 7 bits.`,
    `<p>1 | 0011100 → −28</p>`],
   [`Signed 1's complement`, `Negative: invert all bits to find the magnitude.`,
    `<p>10011100 → 01100011 = 99, so −99</p>`],
   [`Signed 2's complement`, `Negative: invert and add 1 (or subtract 256).`,
    `<p>156 − 256 = −100</p>`]
  ],
  answer: `<b>−28, −99, −100</b>`
 }
]);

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
  choices: [`1001 1101 · 235 · 9D`, `1011 1001 · 271 · B9`, `1001 1101 · 475 · D9`, `1001 1011 · 233 · 9B`],
  correct: ["A"],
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
  choices: [`(153.54)<sub>8</sub> and (6B.B)<sub>16</sub>`, `(153.13)<sub>8</sub> and (6B.B)<sub>16</sub>`, `(651.54)<sub>8</sub> and (D6.D)<sub>16</sub>`, `(153.54)<sub>8</sub> and (D6.B)<sub>16</sub>`],
  correct: ["A"],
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
  choices: [`(+70) + (+80)`, `(−35) + (−40)`, `(+100) + (−60)`, `(−100) + (−50)`],
  correct: ["A", "D"],
  steps: [
   [`Know the range`, `n bits in 2's complement hold −2<sup>n−1</sup> … +2<sup>n−1</sup>−1.`,
    `<p>8 bits: −128 … +127.</p>`],
   [`Opposite signs`, `Can adding a positive and a negative number overflow?`,
    `<p>(C) +100 + (−60) = +40: opposite signs never overflow.</p>`],
   [`Same signs`, `Compute the true sum and compare with the range, or look for a sign change.`,
    `<p>(A) +150 > +127: overflow. In binary 01000110 + 01010000 = 10010110, a negative-looking result from two positives.<br>(B) −75: fits, no overflow.<br>(D) −150 < −128: overflow; 10011100 + 11001110 = (1)01101010, two negatives gave a positive.</p>`]
  ],
  answer: `<b>A and D</b> overflow`
 }
]);

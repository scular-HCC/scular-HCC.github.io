/* Lecture 2, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(2, [
 {
  variantOf: "L02-8",
  question: `<p>Write <span class="mono">(503)<sub>10</sub></span> in <b>BCD (8421)</b> code: one 4-bit group per decimal digit.</p>${ENES246.bits({"alt": "Three 4-bit groups, one per decimal digit 5, 0, 3", "rows": [{"bits": "????????????", "gaps": [4, 8], "bottom": ["", "", "", "5", "", "", "", "0", "", "", "", "3"], "label": "BCD"}], "lw": 50})}`,
  input: {kind: "text", accept: ["0101 0000 0011", "010100000011"], label: "BCD (8421) (12 bits)", placeholder: "xxxx xxxx xxxx"},
  steps: [
   [`Code digit by digit`, `Decimal codes encode each digit separately; they do not convert the whole number to binary.`,
    `<p>Digits: 5, 0, 3</p>`],
   [`Look up each digit`, `BCD is the 4-bit binary value of the digit; excess-3 is the digit + 3 in binary.`,
    `<p>BCD: 0101 0000 0011<br>Excess-3: 1000 0011 0110</p>`],
   [`Answer`, `Keep the groups in the same order as the digits.`,
    `<p><b>0101 0000 0011</b></p>`]
  ],
  answer: `<b>(503)<sub>10</sub> = 0101 0000 0011</b> in BCD (8421)`
 },
 {
  variantOf: "L02-9",
  question: `<p>The figure shows 96 stored in straight binary and in BCD. How many <b>more</b> bits does BCD use than binary?</p>${ENES246.bits({"alt": "The number 96 in binary (7 bits) and in BCD (8 bits)", "rows": [{"label": "binary", "bits": "1100000"}, {"label": "BCD", "bits": "10010110", "gaps": [4]}], "lw": 62, "cw": 22})}`,
  input: {kind: "num", accept: [1], label: "Extra bits"},
  steps: [
   [`Binary bits`, `The smallest n with 2<sup>n</sup> &gt; N.`,
    `<p>2<sup>6</sup> = 64 ≤ 96 &lt; 2<sup>7</sup>: 7 bits</p>`],
   [`BCD bits`, `4 bits for every decimal digit.`,
    `<p>2 digits × 4 = 8 bits</p>`],
   [`Difference`, `BCD wastes 6 of the 16 patterns of every group.`,
    `<p>8 − 7 = <b>1</b></p>`]
  ],
  answer: `<b>1 more bits</b> (8 versus 7)`
 },
 {
  variantOf: "L02-10",
  question: `<p>Write 6 in 4-bit Gray code, and find the decimal value of the Gray word <span class="mono">1011</span>.</p>${ENES246.bits({"alt": "Row 1: 6 in binary, Gray cells to fill. Row 2: Gray word 1011, binary cells to fill", "rows": [{"label": "6 binary", "bits": "0110"}, {"label": "Gray", "bits": "????"}, {"label": "Gray", "bits": "1011"}, {"label": "binary", "bits": "????"}], "lw": 86})}`,
  choices: [`1010 and 13`, `0101 and 14`, `1101 and 11`, `0101 and 13`],
  correct: ["D"],
  steps: [
   [`Binary to Gray`, `Copy the MSB; each next Gray bit is the XOR of adjacent binary bits.`,
    `<p>6 = 0110 → Gray 0101</p>`],
   [`Gray to binary`, `Copy the MSB; each next binary bit = previous binary bit ⊕ next Gray bit.`,
    `<p>1011 → binary 1101 = 13</p>`],
   [`Check`, `Convert back.`,
    `<p>Gray of 13 = 1011 ✔</p>`]
  ],
  answer: `<b>0101 and 13</b>`
 },
 {
  variantOf: "L02-11",
  question: `<p>ASCII 'M' = <span class="mono">100 1101</span>. Give the 8-bit word with <b>even</b> parity, parity bit on the left.</p>${ENES246.bits({"alt": "An 8-bit word: parity bit P (to find) on the left, then the 7-bit ASCII code of M, 1001101", "rows": [{"bits": "?1001101", "top": ["P", "b6", "b5", "b4", "b3", "b2", "b1", "b0"], "hl": [0]}]})}`,
  input: {kind: "text", accept: ["01001101", "0100 1101"], label: "8-bit word", placeholder: "xxxx xxxx"},
  steps: [
   [`Count the 1s`, `Count only the 7 data bits.`,
    `<p>1001101 has 4 ones.</p>`],
   [`Choose P`, `With even parity the total number of 1s, P included, must be even.`,
    `<p>P = 0 → total 4 ones</p>`],
   [`Write the word`, `P goes in the leftmost position.`,
    `<p><b>0100 1101</b></p>`]
  ],
  answer: `<b>0100 1101</b>`
 },
 {
  variantOf: "L02-12",
  question: `<p>For F = AB + C′ and the inputs below (no gate delay), give F in each of the 8 intervals as a string of 8 bits, left to right.</p>${ENES246.timing({"alt": "Waveforms over 8 equal intervals: A = 01010101, B = 00110011, C = 00001111; F is to be found", "signals": [{"name": "A", "v": "01010101"}, {"name": "B", "v": "00110011"}, {"name": "C", "v": "00001111"}, {"name": "F", "v": "????????"}], "marks": [], "unit": 34})}`,
  input: {kind: "text", accept: ["11110001"], label: "F, intervals 1–8", placeholder: "8 bits"},
  steps: [
   [`Read the inputs per interval`, `Write A, B, C as columns, one per interval.`,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><td>A</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td>B</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>C</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr></table>`],
   [`Evaluate`, `Apply F = AB + C′ column by column.`,
    `<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><td>F</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td></tr></table>`],
   [`Draw`, `F is high exactly in the intervals where it is 1.`,
    `<p>F = <b>11110001</b></p>`]
  ],
  answer: `<b>F = 11110001</b>`
 },
 {
  variantOf: "L02-13",
  question: `<p>The register below holds <span class="mono">1000 0011 0111 0010</span>. What does it mean as an unsigned binary integer, and as four BCD digits?</p>${ENES246.bits({"alt": "A 16-bit register holding 1000 0011 0111 0010", "rows": [{"bits": "1000001101110010", "gaps": [4, 8, 12], "label": "R"}], "lw": 22, "cw": 24})}`,
  choices: [`8372 as binary, 33650 as BCD`, `33650 as binary, 8372 as BCD`, `33650 as binary, 2738 as BCD`, `882 as binary, 8372 as BCD`],
  correct: ["B"],
  steps: [
   [`Binary integer`, `Add the weights of the 1 bits, or use hex: each group of 4 is one hex digit.`,
    `<p>1000 0011 0111 0010 = (8372)<sub>16</sub> = 33650</p>`],
   [`BCD`, `Each group of 4 is one decimal digit (0–9).`,
    `<p>1000 | 0011 | 0111 | 0010 → 8 3 7 2</p>`],
   [`Interpretation`, `The register stores bits; the code decides what they mean.`,
    `<p><b>33650 as binary, 8372 as BCD</b></p>`]
  ],
  answer: `<b>33650 as binary, 8372 as BCD</b>`
 },
 {
  variantOf: "L02-14",
  question: `<p>The 8 4 −2 −1 code word <span class="mono">0110</span> is shown with its weights. Which digit does it encode, and which digit does the word with every bit inverted encode?</p>${ENES246.bits({"alt": "The 8 4 −2 −1 code word 0110 with weights 8 4 −2 −1, and the inverted word below", "rows": [{"label": "word", "bits": "0110", "top": ["8", "4", "−2", "−1"]}, {"label": "inverted", "bits": "1001"}], "lw": 70})}`,
  choices: [`2; inverted it is 7`, `2; inverted it is 2`, `6; inverted it is 9`, `7; inverted it is 2`],
  correct: ["A"],
  steps: [
   [`Weighted code`, `Digit = sum of the weights of the 1 bits.`,
    `<p>0110: 4 + −2 = 2</p>`],
   [`Invert`, `Invert every bit and add the weights again.`,
    `<p>1001: 8 + −1 = 7</p>`],
   [`Self-complementing`, `Inverting gives the 9's complement of the digit.`,
    `<p>9 − 2 = 7 ✔</p>`]
  ],
  answer: `<b>2; inverted it is 7</b>`
 }
]);

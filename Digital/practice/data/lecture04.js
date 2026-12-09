/* Lecture 4 practice problems: Canonical and Standard Forms (Mano & Ciletti §2.6–2.8). */
ENES246.addQuestions(4, [
 {
  topic: `Expand to minterms`, ref: `Lecture 4 §2.6 — Example 1, expand to minterms`, slide: 6, difficulty: 1,
  question: `<p>Express <span class="mono">F(A,B,C) = A + B′C</span> as a sum of minterms.</p>`,
  choices: [`Σm(1, 4, 5, 6, 7)`, `Σm(4, 5, 6, 7)`, `Σm(1, 5)`, `Σm(0, 2, 3)`],
  correct: ["A"],
  steps: [
   [`Expand A`, `A term missing a variable covers both values of that variable.`, `<p>A = 1xx → minterms 100, 101, 110, 111 = 4, 5, 6, 7</p>`],
   [`Expand B′C`, `A is missing: A can be 0 or 1.`, `<p>B′C = x01 → 001, 101 = 1, 5</p>`],
   [`Combine`, `List each minterm once.`, `<p>{4,5,6,7} ∪ {1,5} = {1, 4, 5, 6, 7}</p>`]
  ],
  answer: `<b>F = Σm(1, 4, 5, 6, 7)</b>`
 },
 {
  topic: `Product of maxterms`, ref: `Lecture 4 §2.6 — Example 2, expand to maxterms`, slide: 7, difficulty: 2,
  question: `<p>Express <span class="mono">F(x,y,z) = xy + x′z</span> as a product of maxterms.</p>`,
  choices: [`ΠM(0, 2, 4, 5)`, `ΠM(1, 3, 6, 7)`, `ΠM(0, 1, 2, 3)`, `ΠM(2, 4, 5, 7)`],
  correct: ["A"],
  steps: [
   [`Find the minterms`, `xy = 11x; x′z = 0x1.`, `<p>xy → 6, 7; x′z → 1, 3; F = Σm(1, 3, 6, 7)</p>`],
   [`The maxterms are the missing numbers`, `F is 0 on every row not in the minterm list.`, `<p>Missing: 0, 2, 4, 5</p>`],
   [`Write the product`, `M<sub>0</sub> = (x + y + z), M<sub>2</sub> = (x + y′ + z), …`,
    `<p>F = ΠM(0, 2, 4, 5) = (x+y+z)(x+y′+z)(x′+y+z)(x′+y+z′)</p>`]
  ],
  answer: `<b>F = ΠM(0, 2, 4, 5)</b>`
 },
 {
  topic: `Complement of a canonical form`, ref: `Lecture 4 §2.6 — canonical forms`, slide: 5, difficulty: 1,
  question: `<p>F(A,B,C,D) = Σm(0, 3, 5, 9, 12, 15). Write <b>F′</b> as a sum of minterms. (List the numbers separated by commas.)</p>`,
  input: { kind: "text", accept: ["1,2,4,6,7,8,10,11,13,14"], label: "Minterms of F′", placeholder: "1, 2, …", help: "Commas and spaces are ignored; list in increasing order." },
  steps: [
   [`Count the rows`, `Four variables give 16 minterms, 0 … 15.`, `<p>F′ is 1 wherever F is 0.</p>`],
   [`List the missing numbers`, `Cross off 0, 3, 5, 9, 12, 15.`, `<p>F′ = Σm(1, 2, 4, 6, 7, 8, 10, 11, 13, 14)</p>`],
   [`Link to maxterms`, `The same numbers index the maxterms of F.`, `<p>So also F = ΠM(1, 2, 4, 6, 7, 8, 10, 11, 13, 14).</p>`]
  ],
  answer: `<b>F′ = Σm(1, 2, 4, 6, 7, 8, 10, 11, 13, 14)</b>`
 },
 {
  topic: `Counting Boolean functions`, ref: `Lecture 4 §2.7 — the 16 functions of two variables`, slide: 13, difficulty: 1,
  question: `<p>How many different Boolean functions of <b>three</b> variables are there?</p>`,
  input: { kind: "num", accept: [256], label: "Number of functions" },
  steps: [
   [`Rows`, `n variables give 2<sup>n</sup> truth-table rows.`, `<p>3 variables → 8 rows.</p>`],
   [`Output columns`, `Each row's output can be 0 or 1 independently.`, `<p>2<sup>8</sup> different output columns.</p>`],
   [`Result`, `For 2 variables this gives the 16 functions in the lecture.`, `<p>2<sup>2<sup>3</sup></sup> = 256</p>`]
  ],
  answer: `<b>256</b>`
 },
 {
  topic: `Two-level SOP`, ref: `Lecture 4 §2.6 — Example 3, two levels or three?`, slide: 11, difficulty: 2,
  question: `<p>F = AB + C(D + E) needs three gate levels. Which expression implements the same F in two-level sum-of-products form?</p>`,
  choices: [`AB + CD + CE`, `AB + CDE`, `(A + B)(C + D + E)`, `AB + C + D + E`],
  correct: ["A"],
  steps: [
   [`Find the third level`, `Trace from inputs: OR (D+E), then AND with C, then OR with AB.`, `<p>C(D + E) is a product containing a sum.</p>`],
   [`Distribute`, `x(y + z) = xy + xz`, `<p>C(D + E) = CD + CE</p>`],
   [`Two levels`, `Now every term is a product, ORed together.`, `<p>F = AB + CD + CE: three ANDs feeding one OR.</p>`]
  ],
  answer: `<b>F = AB + CD + CE</b>`
 },
 {
  topic: `NOR is not associative`, ref: `Lecture 4 §2.8 — Example 4, NOR is not associative`, slide: 15, difficulty: 2,
  question: `<p>Let ↓ denote NOR. Evaluate <span class="mono">(x↓y)↓z</span> and <span class="mono">x↓(y↓z)</span> for x = 1, y = 0, z = 0.</p>`,
  choices: [`1 and 0`, `0 and 1`, `0 and 0`, `1 and 1`],
  correct: ["A"],
  steps: [
   [`Left grouping`, `NOR is 1 only when both inputs are 0.`, `<p>x↓y = 1↓0 = 0; then 0↓z = 0↓0 = 1</p>`],
   [`Right grouping`, `Evaluate the parenthesis first.`, `<p>y↓z = 0↓0 = 1; then x↓1 = 1↓1 = 0</p>`],
   [`Conclusion`, `This is why a 3-input NOR is defined as (x + y + z)′.`, `<p>1 ≠ 0, so NOR is not associative.</p>`]
  ],
  answer: `<b>(x↓y)↓z = 1, x↓(y↓z) = 0</b>`
 },
 {
  topic: `Positive and negative logic`, ref: `Lecture 4 §2.8 — positive and negative logic`, slide: 17, difficulty: 2,
  question: `<p>A gate's physical table is: LL → L, LH → L, HL → L, HH → H. What is it in positive logic, and in negative logic?</p>`,
  choices: [`AND in positive logic, OR in negative logic`, `OR in positive logic, AND in negative logic`, `AND in both`, `NAND in positive logic, NOR in negative logic`],
  correct: ["A"],
  steps: [
   [`Positive logic: H = 1`, `Rewrite the table with H = 1, L = 0.`, `<p>00→0, 01→0, 10→0, 11→1: AND</p>`],
   [`Negative logic: L = 1`, `Now L = 1, H = 0, for inputs and output.`, `<p>11→1, 10→1, 01→1, 00→0: OR</p>`],
   [`Rule`, `Duality again.`, `<p>Changing the polarity convention turns a function into its dual.</p>`]
  ],
  answer: `<b>Positive-logic AND = negative-logic OR</b>`
 }
]);

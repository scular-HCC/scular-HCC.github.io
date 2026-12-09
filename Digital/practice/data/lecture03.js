/* Lecture 3 practice problems: Boolean Algebra (Mano & Ciletti §2.1–2.5). */
ENES246.addQuestions(3, [
 {
  topic: `Proving x + x′y = x + y`, ref: `Lecture 3 §2.4 — Example 1, proving a theorem`, slide: 6, difficulty: 1,
  question: `<p>Simplify <span class="mono">F = x + x′y</span> to the fewest literals, naming the postulate used in each step.</p>`,
  input: { kind: "expr", vars: "xy", m: [1, 2, 3], lits: 2, label: "Simplified F" },
  steps: [
   [`Distribute + over ·`, `Postulate: x + (yz) = (x + y)(x + z).`, `<p>x + x′y = (x + x′)(x + y)</p>`],
   [`Complement`, `x + x′ = ?`, `<p>= 1 · (x + y)</p>`],
   [`Identity`, `1 · A = A`, `<p>= x + y (2 literals)</p>`]
  ],
  answer: `<b>F = x + y</b>`
 },
 {
  topic: `Absorption and simplification`, ref: `Lecture 3 §2.4 — Example 2, simplify algebraically`, slide: 7, difficulty: 2,
  question: `<p>Simplify <span class="mono">F = AB + A(B + C) + B(B + C)</span>.</p>`,
  input: { kind: "expr", vars: "ABC", m: [2, 3, 5, 6, 7], lits: 3, label: "Simplified F" },
  steps: [
   [`Distribute`, `Multiply out both products.`, `<p>F = AB + AB + AC + BB + BC</p>`],
   [`Idempotence`, `AB + AB = AB and BB = B.`, `<p>F = AB + AC + B + BC</p>`],
   [`Absorb into B`, `Absorption: B + BX = B.`, `<p>B + AB + BC = B, so F = B + AC</p>`]
  ],
  answer: `<b>F = B + AC</b> (3 literals)`
 },
 {
  topic: `The consensus theorem`, ref: `Lecture 3 §2.4 — Example 5, consensus and absorption`, slide: 16, difficulty: 2,
  question: `<p>Simplify <span class="mono">F = xy + x′z + yz</span>.</p>`,
  input: { kind: "expr", vars: "xyz", m: [1, 3, 6, 7], lits: 4, label: "Simplified F" },
  steps: [
   [`Spot the consensus term`, `In xy + x′z, one variable appears true in one term and complemented in the other. AND the leftover literals.`,
    `<p>x appears as x and x′; the leftovers y and z give the consensus term yz.</p>`],
   [`Prove it is redundant`, `Multiply yz by (x + x′) = 1.`,
    `<p>yz = xyz + x′yz; xyz is absorbed by xy, x′yz by x′z.</p>`],
   [`Drop it`, `Consensus: xy + x′z + yz = xy + x′z.`, `<p>F = xy + x′z</p>`]
  ],
  answer: `<b>F = xy + x′z</b>`
 },
 {
  topic: `Complement with DeMorgan`, ref: `Lecture 3 §2.4 — Example 3, complementing functions`, slide: 12, difficulty: 2,
  question: `<p>Find the complement of <span class="mono">F = x′yz′ + x′y′z</span>.</p>`,
  choices: [`F′ = (x + y′ + z)(x + y + z′)`, `F′ = xy′z + xyz′`, `F′ = (x′ + y + z′)(x′ + y′ + z)`, `F′ = (x + y′ + z) + (x + y + z′)`],
  correct: ["A"],
  steps: [
   [`DeMorgan on the OR`, `(P + Q)′ = P′Q′`, `<p>F′ = (x′yz′)′ · (x′y′z)′</p>`],
   [`DeMorgan on each AND`, `(abc)′ = a′ + b′ + c′`, `<p>(x′yz′)′ = x + y′ + z; (x′y′z)′ = x + y + z′</p>`],
   [`Combine`, `A shortcut: take the dual and complement each literal.`, `<p>F′ = (x + y′ + z)(x + y + z′)</p>`]
  ],
  answer: `<b>F′ = (x + y′ + z)(x + y + z′)</b>`
 },
 {
  topic: `Duality`, ref: `Lecture 3 §2.1–2.3 — postulates and duality`, slide: 4, difficulty: 1,
  question: `<p>What is the <b>dual</b> of the identity <span class="mono">x + yz = (x + y)(x + z)</span>?</p>`,
  choices: [`x(y + z) = xy + xz`, `x′ + y′z′ = (x′ + y′)(x′ + z′)`, `x + yz = xy + xz`, `x(y + z) = (x + y)(x + z)`],
  correct: ["A"],
  steps: [
   [`Duality rule`, `Swap + with ·, and 0 with 1. Do NOT complement the variables.`, `<p>Each side is dualized separately.</p>`],
   [`Apply`, `Watch the implied AND in yz.`, `<p>x + yz → x(y + z); (x + y)(x + z) → xy + xz</p>`],
   [`Recognize it`, `The dual of a true identity is also true.`, `<p>x(y + z) = xy + xz: the ordinary distributive law.</p>`]
  ],
  answer: `<b>x(y + z) = xy + xz</b>`
 },
 {
  topic: `Fewer literals and gates`, ref: `Lecture 3 §2.5 — Example 4, fewer literals and gates`, slide: 15, difficulty: 2,
  question: `<p>Simplify <span class="mono">F = x′y′z + x′yz + xy′</span> and state the literal count before and after.</p>`,
  input: { kind: "expr", vars: "xyz", m: [1, 3, 4, 5], lits: 4, label: "Simplified F" },
  steps: [
   [`Factor the first two terms`, `They share x′z.`, `<p>x′y′z + x′yz = x′z(y′ + y)</p>`],
   [`Complement and identity`, `y′ + y = 1`, `<p>= x′z, so F = x′z + xy′</p>`],
   [`Count literals`, `Count every appearance of a variable.`, `<p>Before: 3 + 3 + 2 = 8 literals. After: 2 + 2 = 4 literals.</p>`]
  ],
  answer: `<b>F = x′z + xy′</b> (8 → 4 literals)`
 },
 {
  topic: `Operator precedence`, ref: `Lecture 3 §2.4 — precedence decides the function`, slide: 13, difficulty: 1,
  question: `<p>Evaluate <span class="mono">F = A + B′C + D</span> and <span class="mono">G = (A + B′)(C + D)</span> for A = 1, B = 1, C = 0, D = 0.</p>`,
  choices: [`F = 1, G = 0`, `F = 0, G = 0`, `F = 1, G = 1`, `F = 0, G = 1`],
  correct: ["A"],
  steps: [
   [`Order`, `Parentheses, then NOT, then AND, then OR.`, `<p>Evaluate B′C before the ORs in F.</p>`],
   [`F`, `A = 1 alone makes an OR equal 1.`, `<p>F = 1 + (0·0) + 0 = 1</p>`],
   [`G`, `Evaluate each parenthesis first.`, `<p>(1 + 0)(0 + 0) = 1 · 0 = 0. Missing parentheses change the function.</p>`]
  ],
  answer: `<b>F = 1, G = 0</b>`
 }
]);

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
  choices: [`F′ = xy′z + xyz′`, `F′ = (x + y′ + z)(x + y + z′)`, `F′ = (x′ + y + z′)(x′ + y′ + z)`, `F′ = (x + y′ + z) + (x + y + z′)`],
  correct: ["B"],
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
  choices: [`x + yz = xy + xz`, `x′ + y′z′ = (x′ + y′)(x′ + z′)`, `x(y + z) = xy + xz`, `x(y + z) = (x + y)(x + z)`],
  correct: ["C"],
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
  choices: [`F = 0, G = 1`, `F = 0, G = 0`, `F = 1, G = 1`, `F = 1, G = 0`],
  correct: ["D"],
  steps: [
   [`Order`, `Parentheses, then NOT, then AND, then OR.`, `<p>Evaluate B′C before the ORs in F.</p>`],
   [`F`, `A = 1 alone makes an OR equal 1.`, `<p>F = 1 + (0·0) + 0 = 1</p>`],
   [`G`, `Evaluate each parenthesis first.`, `<p>(1 + 0)(0 + 0) = 1 · 0 = 0. Missing parentheses change the function.</p>`]
  ],
  answer: `<b>F = 1, G = 0</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Simplify algebraically`, ref: `Lecture 3 §2.4 — Your turn 1, simplify and prove`, slide: 8, difficulty: 2,
  question: `<p>The circuit implements F = xy + x′z + yz. Simplify F to the fewest literals.</p>${ENES246.gates({"alt": "Three AND gates feeding an OR gate: F = xy + x′z + yz", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "AND", "in": ["x", "y"], "col": 1}, {"id": "b", "t": "AND", "in": ["x'", "z"], "col": 1}, {"id": "c", "t": "AND", "in": ["y", "z"], "col": 1}, {"id": "o", "t": "OR", "in": ["a", "b", "c"], "col": 2}], "outs": [{"from": "o", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [1, 3, 6, 7], label: "F =", lits: 4},
  steps: [
   [`Look for a redundant term`, `The consensus theorem: xy + x′z + yz = xy + x′z. Find two terms with a variable in true and complemented form.`,
    `<p>Minterms of F: Σm(1, 3, 6, 7)</p>`],
   [`Expand and absorb`, `Multiply the suspect term by (v + v′) and absorb each half.`,
    `<p>yz = yz(x + x′) = xyz + x′yz</p><p>xy + xyz = xy and x′z + x′yz = x′z (absorption)</p>`],
   [`Result`, `Check by the minterm list: the simplified form must cover the same minterms.`,
    `<p><b>F = xy + x′z</b> (4 literals)</p>`]
  ],
  answer: `<b>F = xy + x′z</b>`
 },
 {
  topic: `The dual of an expression`, ref: `Lecture 3 §2.1–2.3 — duality; concept check 1`, slide: 19, difficulty: 1,
  question: `<p>The circuit computes E = x(y′ + z) + 0. Which expression is the <b>dual</b> of E?</p>${ENES246.gates({"alt": "Circuit of the expression x(y′ + z) + 0", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "OR", "in": ["y'", "z"], "col": 1}, {"id": "b", "t": "AND", "in": ["x", "a"], "col": 2}, {"id": "c", "t": "OR", "in": ["b", "0"], "col": 3}], "outs": [{"from": "c", "name": "E"}]})}`,
  choices: [`(x + y′z) · 1`, `x(y′ + z) · 1`, `(x′ + yz′) · 1`, `(x + y′z) · 0`],
  correct: ["A"],
  steps: [
   [`Rule`, `Interchange AND and OR, and interchange 0 and 1. Do NOT complement the variables.`,
    `<p>E = x(y′ + z) + 0</p>`],
   [`Swap the operators`, `Keep the grouping of the original: add parentheses where the precedence changes.`,
    `<p>Dual: <b>(x + y′z) · 1</b></p>`]
  ],
  answer: `<b>(x + y′z) · 1</b>`
 },
 {
  topic: `Complement with DeMorgan`, ref: `Lecture 3 §2.4 — Example 3, complementing functions`, slide: 12, difficulty: 2,
  question: `<p>Find the complement F′ of the function shown, F = x(y′z′ + yz).</p>${ENES246.gates({"alt": "Circuit for F = x(y′z′ + yz)", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "AND", "in": ["y'", "z'"], "col": 1}, {"id": "b", "t": "AND", "in": ["y", "z"], "col": 1}, {"id": "o", "t": "OR", "in": ["a", "b"], "col": 2}, {"id": "p", "t": "AND", "in": ["x", "o"], "col": 3}], "outs": [{"from": "p", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [0, 1, 2, 3, 5, 6], label: "F′ ="},
  steps: [
   [`Take the dual`, `F′ is the dual of F with every literal complemented.`,
    `<p>F = x(y′z′ + yz)</p>`],
   [`Complement each literal`, `AND ↔ OR, x ↔ x′.`,
    `<p>F′ = <b>x′ + (y + z)(y′ + z′)</b></p>`],
   [`Check`, `F′ must be 1 exactly where F is 0.`,
    `<p>F = Σm(4, 7), F′ = Σm(0, 1, 2, 3, 5, 6) ✔</p>`]
  ],
  answer: `<b>F′ = x′ + (y + z)(y′ + z′)</b>`
 },
 {
  topic: `Precedence decides the function`, ref: `Lecture 3 §2.4 — precedence decides the function`, slide: 13, difficulty: 1,
  question: `<p>Which expression, read with the usual precedence (parentheses, NOT, AND, OR), describes this circuit?</p>${ENES246.gates({"alt": "Gate circuit; write its output expression", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "OR", "in": ["x", "y'"], "col": 1}, {"id": "n", "t": "NOT", "in": ["a"], "col": 2}, {"id": "p", "t": "AND", "in": ["n", "z"], "col": 3}], "outs": [{"from": "p", "name": "F"}]})}`,
  choices: [`x + y′′z`, `x′ + yz`, `(x + y′z)′`, `(x + y′)′z`],
  correct: ["D"],
  steps: [
   [`Trace from the inputs`, `Write the expression at the output of each gate in order.`,
    `<p>Label each gate output, starting from the gates fed only by inputs.</p>`],
   [`Mind the precedence`, `A NOT applied to a sum needs parentheses: (x + y)′ is not x + y′.`,
    `<p>F = <b>(x + y′)′z</b></p>`]
  ],
  answer: `<b>F = (x + y′)′z</b>`
 },
 {
  topic: `Fewer literals and gates`, ref: `Lecture 3 §2.5 — Example 4, fewer literals and gates`, slide: 15, difficulty: 2,
  question: `<p>The circuit implements F = x′y′z + x′yz + xy′ (8 literals). Simplify F algebraically to the fewest literals.</p>${ENES246.gates({"alt": "AND-OR circuit for F = x′y′z + x′yz + xy′", "inputs": ["x", "y", "z"], "gates": [{"id": "a0", "t": "AND", "in": ["x'", "y'", "z"], "col": 1}, {"id": "a1", "t": "AND", "in": ["x'", "y", "z"], "col": 1}, {"id": "a2", "t": "AND", "in": ["x", "y'"], "col": 1}, {"id": "o", "t": "OR", "in": ["a0", "a1", "a2"], "col": 2}], "outs": [{"from": "o", "name": "F"}], "rails": true})}`,
  input: {kind: "expr", vars: "xyz", m: [1, 3, 4, 5], label: "F =", lits: 4},
  steps: [
   [`Combine the pair that differs in one variable`, `ab + ab′ = a.`,
    `<p>The first two terms share all but one literal; factor it out.</p>`],
   [`Use x + x′y = x + y if it applies`, `Look for a term and its complement-adjacent partner.`,
    `<p>Minterms: Σm(1, 3, 4, 5)</p>`],
   [`Result`, `Count the literals.`,
    `<p><b>F = xy′ + x′z</b>: 4 literals instead of 8</p>`]
  ],
  answer: `<b>F = xy′ + x′z</b>`
 },
 {
  topic: `Consensus in product-of-sums form`, ref: `Lecture 3 §2.4 — Example 5, consensus and absorption`, slide: 16, difficulty: 2,
  question: `<p>Use the dual form of the consensus theorem to simplify F = (x + y)(x′ + z)(y + z).</p>${ENES246.gates({"alt": "Three OR gates feeding an AND gate: F = (x + y)(x′ + z)(y + z)", "inputs": ["x", "y", "z"], "gates": [{"id": "s0", "t": "OR", "in": ["x", "y"], "col": 1}, {"id": "s1", "t": "OR", "in": ["x'", "z"], "col": 1}, {"id": "s2", "t": "OR", "in": ["y", "z"], "col": 1}, {"id": "p", "t": "AND", "in": ["s0", "s1", "s2"], "col": 2}], "outs": [{"from": "p", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [2, 3, 5, 7], label: "F =", lits: 4},
  steps: [
   [`The dual consensus theorem`, `(x + y)(x′ + z)(y + z) = (x + y)(x′ + z).`,
    `<p>Find two sums with one variable true in one and complemented in the other.</p>`],
   [`Identify the consensus term`, `The third sum is the OR of the leftover literals.`,
    `<p>The third factor is the consensus of the first two, so it is redundant.</p>`],
   [`Result`, `Drop it.`,
    `<p><b>F = (x + y)(x′ + z)</b></p>`]
  ],
  answer: `<b>F = (x + y)(x′ + z)</b>`
 },
 {
  topic: `Write and simplify a circuit's function`, ref: `Lecture 3 §2.5 — Your turn 2, functions`, slide: 17, difficulty: 2,
  question: `<p>Write the function of this circuit and simplify it to a minimal sum of products.</p>${ENES246.gates({"alt": "Two first-level gates feeding a second-level gate", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "NAND", "in": ["x", "y"], "col": 1}, {"id": "b", "t": "OR", "in": ["x'", "z"], "col": 1}, {"id": "c", "t": "AND", "in": ["a", "b"], "col": 2}], "outs": [{"from": "c", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [0, 1, 2, 3, 5], label: "F =", lits: 3},
  steps: [
   [`Write F from the gates`, `Work from the inputs to the output.`,
    `<p>F = (xy)′(x′ + z)</p>`],
   [`Apply DeMorgan and distribute`, `(xy)′ = x′ + y′; (x + y)′ = x′y′.`,
    `<p>Minterms: Σm(0, 1, 2, 3, 5)</p>`],
   [`Simplify`, `Combine terms that differ in one variable.`,
    `<p><b>F = x′ + y′z</b></p>`]
  ],
  answer: `<b>F = x′ + y′z</b>`
 }
]);

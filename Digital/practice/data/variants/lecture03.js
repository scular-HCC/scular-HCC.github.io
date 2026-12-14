/* Lecture 3, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(3, [
 {
  variantOf: "L03-8",
  question: `<p>The circuit implements F = x′y + xz + yz. Simplify F to the fewest literals.</p>${ENES246.gates({"alt": "Three AND gates feeding an OR gate: F = x′y + xz + yz", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "AND", "in": ["x'", "y"], "col": 1}, {"id": "b", "t": "AND", "in": ["x", "z"], "col": 1}, {"id": "c", "t": "AND", "in": ["y", "z"], "col": 1}, {"id": "o", "t": "OR", "in": ["a", "b", "c"], "col": 2}], "outs": [{"from": "o", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [2, 3, 5, 7], label: "F =", lits: 4},
  steps: [
   [`Look for a redundant term`, `The consensus theorem: xy + x′z + yz = xy + x′z. Find two terms with a variable in true and complemented form.`,
    `<p>Minterms of F: Σm(2, 3, 5, 7)</p>`],
   [`Expand and absorb`, `Multiply the suspect term by (v + v′) and absorb each half.`,
    `<p>yz = yz(x + x′) = xyz + x′yz</p><p>xz + xyz = xz and x′y + x′yz = x′y (absorption)</p>`],
   [`Result`, `Check by the minterm list: the simplified form must cover the same minterms.`,
    `<p><b>F = xz + x′y</b> (4 literals)</p>`]
  ],
  answer: `<b>F = xz + x′y</b>`
 },
 {
  variantOf: "L03-9",
  question: `<p>The circuit computes E = (x + 1)(y + z′). Which expression is the <b>dual</b> of E?</p>${ENES246.gates({"alt": "Circuit of the expression (x + 1)(y + z′)", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "OR", "in": ["x", "1"], "col": 1}, {"id": "b", "t": "OR", "in": ["y", "z'"], "col": 1}, {"id": "c", "t": "AND", "in": ["a", "b"], "col": 2}], "outs": [{"from": "c", "name": "E"}]})}`,
  choices: [`(x · 0)(y + z′)`, `x · 0 + y z′`, `x · 1 + y z′`, `x′ · 0 + y′z`],
  correct: ["B"],
  steps: [
   [`Rule`, `Interchange AND and OR, and interchange 0 and 1. Do NOT complement the variables.`,
    `<p>E = (x + 1)(y + z′)</p>`],
   [`Swap the operators`, `Keep the grouping of the original: add parentheses where the precedence changes.`,
    `<p>Dual: <b>x · 0 + y z′</b></p>`]
  ],
  answer: `<b>x · 0 + y z′</b>`
 },
 {
  variantOf: "L03-10",
  question: `<p>Find the complement F′ of the function shown, F = (x′ + y)(y′ + z′).</p>${ENES246.gates({"alt": "Circuit for F = (x′ + y)(y′ + z′)", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "OR", "in": ["x'", "y"], "col": 1}, {"id": "b", "t": "OR", "in": ["y'", "z'"], "col": 1}, {"id": "p", "t": "AND", "in": ["a", "b"], "col": 2}], "outs": [{"from": "p", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [3, 4, 5, 7], label: "F′ ="},
  steps: [
   [`Take the dual`, `F′ is the dual of F with every literal complemented.`,
    `<p>F = (x′ + y)(y′ + z′)</p>`],
   [`Complement each literal`, `AND ↔ OR, x ↔ x′.`,
    `<p>F′ = <b>xy′ + yz</b></p>`],
   [`Check`, `F′ must be 1 exactly where F is 0.`,
    `<p>F = Σm(0, 1, 2, 6), F′ = Σm(3, 4, 5, 7) ✔</p>`]
  ],
  answer: `<b>F′ = xy′ + yz</b>`
 },
 {
  variantOf: "L03-11",
  question: `<p>Which expression, read with the usual precedence (parentheses, NOT, AND, OR), describes this circuit?</p>${ENES246.gates({"alt": "Gate circuit; write its output expression", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "AND", "in": ["y", "z'"], "col": 1}, {"id": "o", "t": "OR", "in": ["x", "a"], "col": 2}, {"id": "n", "t": "NOT", "in": ["o"], "col": 3}], "outs": [{"from": "n", "name": "F"}]})}`,
  choices: [`(x + yz′)′`, `x + (yz′)′`, `(x + y)z′′`, `x′ + yz′`],
  correct: ["A"],
  steps: [
   [`Trace from the inputs`, `Write the expression at the output of each gate in order.`,
    `<p>Label each gate output, starting from the gates fed only by inputs.</p>`],
   [`Mind the precedence`, `A NOT applied to a sum needs parentheses: (x + y)′ is not x + y′.`,
    `<p>F = <b>(x + yz′)′</b></p>`]
  ],
  answer: `<b>F = (x + yz′)′</b>`
 },
 {
  variantOf: "L03-12",
  question: `<p>The circuit implements F = xyz + xyz′ + x′z′ (8 literals). Simplify F algebraically to the fewest literals.</p>${ENES246.gates({"alt": "AND-OR circuit for F = xyz + xyz′ + x′z′", "inputs": ["x", "y", "z"], "gates": [{"id": "a0", "t": "AND", "in": ["x", "y", "z"], "col": 1}, {"id": "a1", "t": "AND", "in": ["x", "y", "z'"], "col": 1}, {"id": "a2", "t": "AND", "in": ["x'", "z'"], "col": 1}, {"id": "o", "t": "OR", "in": ["a0", "a1", "a2"], "col": 2}], "outs": [{"from": "o", "name": "F"}], "rails": true})}`,
  input: {kind: "expr", vars: "xyz", m: [0, 2, 6, 7], label: "F =", lits: 4},
  steps: [
   [`Combine the pair that differs in one variable`, `ab + ab′ = a.`,
    `<p>The first two terms share all but one literal; factor it out.</p>`],
   [`Use x + x′y = x + y if it applies`, `Look for a term and its complement-adjacent partner.`,
    `<p>Minterms: Σm(0, 2, 6, 7)</p>`],
   [`Result`, `Count the literals.`,
    `<p><b>F = xy + x′z′</b>: 4 literals instead of 8</p>`]
  ],
  answer: `<b>F = xy + x′z′</b>`
 },
 {
  variantOf: "L03-13",
  question: `<p>Use the dual form of the consensus theorem to simplify F = (x′ + y′)(x + z′)(y′ + z′).</p>${ENES246.gates({"alt": "Three OR gates feeding an AND gate: F = (x′ + y′)(x + z′)(y′ + z′)", "inputs": ["x", "y", "z"], "gates": [{"id": "s0", "t": "OR", "in": ["x'", "y'"], "col": 1}, {"id": "s1", "t": "OR", "in": ["x", "z'"], "col": 1}, {"id": "s2", "t": "OR", "in": ["y'", "z'"], "col": 1}, {"id": "p", "t": "AND", "in": ["s0", "s1", "s2"], "col": 2}], "outs": [{"from": "p", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [0, 2, 4, 5], label: "F =", lits: 4},
  steps: [
   [`The dual consensus theorem`, `(x + y)(x′ + z)(y + z) = (x + y)(x′ + z).`,
    `<p>Find two sums with one variable true in one and complemented in the other.</p>`],
   [`Identify the consensus term`, `The third sum is the OR of the leftover literals.`,
    `<p>The third factor is the consensus of the first two, so it is redundant.</p>`],
   [`Result`, `Drop it.`,
    `<p><b>F = (x′ + y′)(x + z′)</b></p>`]
  ],
  answer: `<b>F = (x′ + y′)(x + z′)</b>`
 },
 {
  variantOf: "L03-14",
  question: `<p>Write the function of this circuit and simplify it to a minimal sum of products.</p>${ENES246.gates({"alt": "Two first-level gates feeding a second-level gate", "inputs": ["x", "y", "z"], "gates": [{"id": "a", "t": "NOR", "in": ["x", "y'"], "col": 1}, {"id": "b", "t": "AND", "in": ["x", "z"], "col": 1}, {"id": "c", "t": "OR", "in": ["a", "b"], "col": 2}], "outs": [{"from": "c", "name": "F"}]})}`,
  input: {kind: "expr", vars: "xyz", m: [2, 3, 5, 7], label: "F =", lits: 4},
  steps: [
   [`Write F from the gates`, `Work from the inputs to the output.`,
    `<p>F = (x + y′)′ + xz</p>`],
   [`Apply DeMorgan and distribute`, `(xy)′ = x′ + y′; (x + y)′ = x′y′.`,
    `<p>Minterms: Σm(2, 3, 5, 7)</p>`],
   [`Simplify`, `Combine terms that differ in one variable.`,
    `<p><b>F = xz + x′y</b></p>`]
  ],
  answer: `<b>F = xz + x′y</b>`
 }
]);

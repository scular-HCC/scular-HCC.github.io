/* Lecture 5 practice problems: Integrated Circuits and Logic Families (Mano & Ciletti §2.9). */
ENES246.addQuestions(5, [
 {
  topic: `Counting packages`, ref: `Lecture 5 §2.9 — Example 1, counting packages`, slide: 6, difficulty: 1,
  question: `<p>A circuit needs nine 2-input NAND gates and seven inverters. The 74LS00 holds four 2-input NANDs; the 74LS04 holds six inverters. How many ICs in total?</p>`,
  input: { kind: "num", accept: [5], label: "Number of ICs" },
  steps: [
   [`NAND packages`, `Round UP: a partial package is still a whole chip.`, `<p>9 / 4 = 2.25 → 3 × 74LS00</p>`],
   [`Inverter packages`, `Six inverters per 74LS04.`, `<p>7 / 6 = 1.17 → 2 × 74LS04</p>`],
   [`Total`, `Could a spare NAND replace an inverter? (Tie its inputs.)`,
    `<p>3 + 2 = 5 ICs. (The 3 spare NANDs could act as inverters, leaving 1 inverter needed: 3 + 1 = 4 ICs — a good optimization.)</p>`]
  ],
  answer: `<b>5 ICs</b> as specified (4 if spare NAND gates are used as inverters)`
 },
 {
  topic: `Fan-out`, ref: `Lecture 5 §2.9 — Example 2, fan-out`, slide: 8, difficulty: 2,
  question: `<p>A gate's output is rated I<sub>OH</sub> = 0.4 mA, I<sub>OL</sub> = 4 mA. Each input it drives draws I<sub>IH</sub> = 20 µA and I<sub>IL</sub> = 0.4 mA. What is the fan-out?</p>`,
  input: { kind: "num", accept: [10], label: "Fan-out" },
  steps: [
   [`HIGH state`, `Fan-out (H) = I<sub>OH</sub> / I<sub>IH</sub>.`, `<p>0.4 mA / 0.02 mA = 20</p>`],
   [`LOW state`, `Fan-out (L) = I<sub>OL</sub> / I<sub>IL</sub>.`, `<p>4 mA / 0.4 mA = 10</p>`],
   [`Take the smaller`, `The output must work in BOTH states.`, `<p>Fan-out = min(20, 10) = 10</p>`]
  ],
  answer: `<b>Fan-out = 10</b> (limited by the LOW state)`
 },
 {
  topic: `Noise margin`, ref: `Lecture 5 §2.9 — Example 3, noise margins`, slide: 10, difficulty: 2,
  question: `<p>A logic family has V<sub>OH</sub> = 2.7 V, V<sub>OL</sub> = 0.5 V, V<sub>IH</sub> = 2.0 V, V<sub>IL</sub> = 0.8 V. What is its noise margin (in volts)?</p>`,
  input: { kind: "num", accept: [0.3], tol: 1e-6, unit: "volts", label: "Noise margin (V)" },
  steps: [
   [`HIGH margin`, `NM<sub>H</sub> = V<sub>OH</sub> − V<sub>IH</sub>: the worst HIGH output vs the lowest accepted HIGH input.`, `<p>2.7 − 2.0 = 0.7 V</p>`],
   [`LOW margin`, `NM<sub>L</sub> = V<sub>IL</sub> − V<sub>OL</sub>.`, `<p>0.8 − 0.5 = 0.3 V</p>`],
   [`Quoted margin`, `Noise can strike in either state.`, `<p>Noise margin = min(0.7, 0.3) = 0.3 V: the LOW state is the weak one.</p>`]
  ],
  answer: `<b>0.3 V</b>`
 },
 {
  topic: `Critical path`, ref: `Lecture 5 §2.9 — Example 4, critical path`, slide: 17, difficulty: 2,
  question: `<p>Three paths reach output F: (1) A → NOT (8 ns) → AND (12 ns) → OR (12 ns); (2) B → AND (12 ns) → OR (12 ns); (3) C → XOR (15 ns) → OR (12 ns). What is the worst-case delay to F, in ns?</p>`,
  input: { kind: "num", accept: [32], unit: "ns", label: "Worst-case delay (ns)" },
  steps: [
   [`Add delays along each path`, `A path's delay is the sum of its gate delays.`, `<p>(1) 8 + 12 + 12 = 32 ns; (2) 12 + 12 = 24 ns; (3) 15 + 12 = 27 ns</p>`],
   [`Pick the longest`, `The output is not valid until the slowest path settles.`, `<p>Critical path: A → NOT → AND → OR, 32 ns.</p>`],
   [`Consequence`, `If F fed a register, how fast could inputs change?`, `<p>At most once every 32 ns: about 31 MHz.</p>`]
  ],
  answer: `<b>32 ns</b> (path through the inverter)`
 },
 {
  topic: `Speed-power product`, ref: `Lecture 5 §2.9 — parameters of a logic family`, slide: 7, difficulty: 1,
  question: `<p>A gate has a propagation delay of 10 ns and dissipates 2 mW. What is its speed-power product, in pJ?</p>`,
  input: { kind: "num", accept: [20], unit: "pJ", label: "Speed-power product (pJ)" },
  steps: [
   [`Definition`, `Figure of merit = delay × power.`, `<p>10 ns × 2 mW</p>`],
   [`Units`, `ns × mW = 10<sup>−9</sup> × 10<sup>−3</sup> J = 10<sup>−12</sup> J = pJ.`, `<p>= 20 pJ</p>`],
   [`Meaning`, `Lower is better.`, `<p>A faster gate usually costs power; the product compares families fairly.</p>`]
  ],
  answer: `<b>20 pJ</b>`
 },
 {
  topic: `The CMOS inverter`, ref: `Lecture 5 §2.9 — the CMOS inverter`, slide: 15, difficulty: 1,
  question: `<p>In a CMOS inverter the input is HIGH (V<sub>DD</sub>). Which statement is true?</p>`,
  choices: [`nMOS on, pMOS off, output LOW, almost no static current`, `pMOS on, nMOS off, output HIGH`, `Both on, output at V<sub>DD</sub>/2`, `nMOS on, pMOS off, output LOW, large static current`],
  correct: ["A"],
  steps: [
   [`nMOS`, `An nMOS turns on when its gate is HIGH.`, `<p>nMOS on: output pulled to ground.</p>`],
   [`pMOS`, `A pMOS turns on when its gate is LOW.`, `<p>pMOS off: no path from V<sub>DD</sub>.</p>`],
   [`Power`, `Is there a path from V<sub>DD</sub> to ground at rest?`, `<p>No: CMOS draws almost no static power; power rises with switching frequency.</p>`]
  ],
  answer: `<b>A</b>`
 },
 {
  topic: `Levels of integration`, ref: `Lecture 5 §2.9 — integrated circuits`, slide: 4, difficulty: 1,
  question: `<p>Match each device to its level of integration: a 74LS00 quad NAND, a 3-to-8 decoder, a microprocessor. Which line is correct?</p>`,
  choices: [`SSI, MSI, VLSI`, `MSI, SSI, LSI`, `SSI, LSI, MSI`, `MSI, MSI, VLSI`],
  correct: ["A"],
  steps: [
   [`SSI`, `Fewer than 10 gates per chip.`, `<p>74LS00: 4 gates → SSI</p>`],
   [`MSI`, `10–1000 gates: decoders, MUXes, adders, counters.`, `<p>3-to-8 decoder → MSI</p>`],
   [`VLSI`, `Millions of gates.`, `<p>Microprocessor → VLSI</p>`]
  ],
  answer: `<b>SSI, MSI, VLSI</b>`
 }
]);

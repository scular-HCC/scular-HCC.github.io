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
  choices: [`pMOS on, nMOS off, output HIGH`, `nMOS on, pMOS off, output LOW, almost no static current`, `Both on, output at V<sub>DD</sub>/2`, `nMOS on, pMOS off, output LOW, large static current`],
  correct: ["B"],
  steps: [
   [`nMOS`, `An nMOS turns on when its gate is HIGH.`, `<p>nMOS on: output pulled to ground.</p>`],
   [`pMOS`, `A pMOS turns on when its gate is LOW.`, `<p>pMOS off: no path from V<sub>DD</sub>.</p>`],
   [`Power`, `Is there a path from V<sub>DD</sub> to ground at rest?`, `<p>No: CMOS draws almost no static power; power rises with switching frequency.</p>`]
  ],
  answer: `<b>B</b>`
 },
 {
  topic: `Levels of integration`, ref: `Lecture 5 §2.9 — integrated circuits`, slide: 4, difficulty: 1,
  question: `<p>Match each device to its level of integration: a 74LS00 quad NAND, a 3-to-8 decoder, a microprocessor. Which line is correct?</p>`,
  choices: [`SSI, LSI, MSI`, `MSI, SSI, LSI`, `SSI, MSI, VLSI`, `MSI, MSI, VLSI`],
  correct: ["C"],
  steps: [
   [`SSI`, `Fewer than 10 gates per chip.`, `<p>74LS00: 4 gates → SSI</p>`],
   [`MSI`, `10–1000 gates: decoders, MUXes, adders, counters.`, `<p>3-to-8 decoder → MSI</p>`],
   [`VLSI`, `Millions of gates.`, `<p>Microprocessor → VLSI</p>`]
  ],
  answer: `<b>SSI, MSI, VLSI</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples, Your-turn exercises and concept checks ---- */
 {
  topic: `Noise margins from a data sheet`, ref: `Lecture 5 §2.9 — Your turn 1(a), N M<sub>H</sub> and N M<sub>L</sub>`, slide: 11, difficulty: 1,
  question: `<p>For 74HC at 4.5 V, the guaranteed levels are shown. Find the noise margin of the family: the smaller of NM<sub>H</sub> and NM<sub>L</sub>.</p>${ENES246.levels({"alt": "Output levels VOH = 4.4 V and VOL = 0.33 V beside input levels VIH = 3.15 V and VIL = 1.35 V", "out": {"VOH": 4.4, "VOL": 0.33}, "in": {"VIH": 3.15, "VIL": 1.35}, "vmax": 4.5})}`,
  input: {kind: "num", accept: [1.02], label: "Noise margin (V)", tol: 0.005},
  steps: [
   [`HIGH margin`, `NM<sub>H</sub> = V<sub>OH</sub> − V<sub>IH</sub>: how far a HIGH output can sag before the input stops reading HIGH.`,
    `<p>4.4 − 3.15 = 1.25 V</p>`],
   [`LOW margin`, `NM<sub>L</sub> = V<sub>IL</sub> − V<sub>OL</sub>.`,
    `<p>1.35 − 0.33 = 1.02 V</p>`],
   [`Worst case`, `The smaller margin limits the family.`,
    `<p><b>1.02 V</b>, set by the LOW state</p>`]
  ],
  answer: `<b>1.02 V</b> (LOW state limits)`
 },
 {
  topic: `Fan-out from currents`, ref: `Lecture 5 §2.9 — Your turn 1(b), fan-out from I<sub>OL</sub>, I<sub>OH</sub>, I<sub>IL</sub>, I<sub>IH</sub>`, slide: 11, difficulty: 2,
  question: `<p>One gate output drives the inputs of identical gates of the same family. From the currents in the table, how many loads can it drive (fan-out)?</p><div class="ckt-row">${ENES246.gates({"alt": "One NAND gate output driving the inputs of three inverters (more loads may be added)", "inputs": [], "gates": [{"id": "d", "t": "NAND", "in": ["A", "B"], "col": 1}, {"id": "l0", "t": "NOT", "in": ["d"], "col": 2}, {"id": "l1", "t": "NOT", "in": ["d"], "col": 2}, {"id": "l2", "t": "NOT", "in": ["d"], "col": 2}], "outs": [{"from": "l0", "name": "load 1"}, {"from": "l1", "name": "load 2"}, {"from": "l2", "name": "load 3"}], "rails": false})}<table><tr><th>I<sub>OL</sub></th><th>I<sub>OH</sub></th><th>I<sub>IL</sub></th><th>I<sub>IH</sub></th></tr><tr><td>8 mA</td><td>0.4 mA</td><td>0.4 mA</td><td>20 µA</td></tr></table></div>`,
  input: {kind: "num", accept: [20], label: "Fan-out"},
  steps: [
   [`LOW state`, `The output sinks the LOW input current of every load.`,
    `<p>8/0.4 = 20</p>`],
   [`HIGH state`, `The output sources the HIGH input current of every load.`,
    `<p>400 µA / 20 µA = 20</p>`],
   [`Fan-out`, `Both states must work: take the smaller, rounded down.`,
    `<p><b>20</b></p>`]
  ],
  answer: `<b>Fan-out = 20</b>`
 },
 {
  topic: `Power per gate`, ref: `Lecture 5 §2.9 — Your turn 1(c), power per package and per gate`, slide: 11, difficulty: 1,
  question: `<p>A 74LS00 (pinout below) draws I<sub>CC</sub> = 2.4 mA from V<sub>CC</sub> = 5 V. What is the average power per gate?</p>${ENES246.block({"alt": "14-pin package 74LS00: pins 1–7 down the left, 14–8 up the right", "w": 330, "h": 250, "boxes": [{"x": 110, "y": 10, "w": 110, "h": 230, "title": "74LS00", "sub": "top view", "L": [{"p": "1", "x": "1A"}, {"p": "2", "x": "1B"}, {"p": "3", "x": "1Y"}, {"p": "4", "x": "2A"}, {"p": "5", "x": "2B"}, {"p": "6", "x": "2Y"}, {"p": "7", "x": "GND"}], "R": [{"p": "14", "x": "VCC"}, {"p": "13", "x": "4B"}, {"p": "12", "x": "4A"}, {"p": "11", "x": "4Y"}, {"p": "10", "x": "3B"}, {"p": "9", "x": "3A"}, {"p": "8", "x": "3Y"}]}]})}`,
  input: {kind: "num", accept: [3.0], label: "Power per gate (mW)", tol: 0.01},
  steps: [
   [`Package power`, `P = V<sub>CC</sub> I<sub>CC</sub>.`,
    `<p>5 V × 2.4 mA = 12 mW</p>`],
   [`Gates per package`, `Count the outputs (Y pins) on the pinout.`,
    `<p>4 gates</p>`],
   [`Per gate`, `Divide.`,
    `<p>12/4 = <b>3 mW</b></p>`]
  ],
  answer: `<b>3 mW per gate</b>`
 },
 {
  topic: `Critical path and maximum rate`, ref: `Lecture 5 §2.9 — Your turn 2(a), critical path and f<sub>max</sub>`, slide: 18, difficulty: 2,
  question: `<p>Each gate is labelled with its delay in ns. Find the critical-path delay and the maximum rate f<sub>max</sub> = 1/t<sub>critical</sub> at which the inputs may change, in MHz.</p>${ENES246.gates({"alt": "A through an inverter (8 ns) into NAND g1 (12 ns) with B; C and D into an XOR (15 ns); g1 and the XOR into NAND g2 (12 ns) giving F", "inputs": ["A", "B", "C", "D"], "gates": [{"id": "n", "t": "NOT", "in": ["A"], "col": 1, "delay": "8"}, {"id": "g1", "t": "NAND", "in": ["n", "B"], "col": 2, "delay": "12"}, {"id": "x", "t": "XOR", "in": ["C", "D"], "col": 2, "delay": "15"}, {"id": "g2", "t": "NAND", "in": ["g1", "x"], "col": 3, "delay": "12"}], "outs": [{"from": "g2", "name": "F"}], "rails": false})}`,
  input: {kind: "num", accept: [31.25], label: "f<sub>max</sub> (MHz)", tol: 0.01},
  steps: [
   [`List every path`, `Add the delays from each input to F.`,
    `<p>A: 8 + 12 + 12 = 32 ns<br>B: 12 + 12 = 24 ns<br>C, D: 15 + 12 = 27 ns</p>`],
   [`Critical path`, `The longest path sets the speed.`,
    `<p>t<sub>critical</sub> = 32 ns</p>`],
   [`Maximum rate`, `f = 1/t.`,
    `<p>1/(32 ns) = <b>31.25 MHz</b></p>`]
  ],
  answer: `<b>32 ns; f<sub>max</sub> = 31.25 MHz</b>`
 },
 {
  topic: `Dynamic power in CMOS`, ref: `Lecture 5 §2.9 — Your turn 2(b), P = C V<sub>DD</sub><sup>2</sup> f`, slide: 18, difficulty: 1,
  question: `<p>The CMOS node below has C = 20 pF, V<sub>DD</sub> = 1.8 V and switches at f = 100 MHz. Find its dynamic power in mW.</p>${ENES246.gates({"alt": "A CMOS inverter driving a node of capacitance 20 pF", "inputs": [], "gates": [{"id": "n", "t": "NOT", "in": ["v_in"], "col": 1}], "outs": [{"from": "n", "name": "node, C = 20 pF"}], "rails": false})}`,
  input: {kind: "num", accept: [6.48], label: "P (mW)", tol: 0.01},
  steps: [
   [`Formula`, `Each cycle charges and discharges C through V<sub>DD</sub>: P = C V<sub>DD</sub><sup>2</sup> f.`,
    `<p>P = 20×10<sup>−12</sup> × 1.8<sup>2</sup> × 100×10<sup>6</sup></p>`],
   [`Evaluate`, `Square the supply first.`,
    `<p>1.8<sup>2</sup> = 3.24; P = <b>6.48 mW</b></p>`]
  ],
  answer: `<b>P = 6.48 mW</b>`
 },
 {
  topic: `Reading t<sub>PHL</sub> and t<sub>PLH</sub>`, ref: `Lecture 5 §2.9 — propagation delay`, slide: 16, difficulty: 1,
  question: `<p>The waveforms show the input A and output Y of an inverter; the grid lines are 5 ns apart. What delay should be used for worst-case timing, in ns?</p>${ENES246.timing({"alt": "Input A and output Y of an inverter; grid lines every 5 ns", "signals": [{"name": "A", "v": "00011111111100000000"}, {"name": "Y", "v": "11111000000000011111"}], "unit": 18})}`,
  input: {kind: "num", accept: [15], label: "Worst-case delay (ns)"},
  steps: [
   [`t<sub>PHL</sub>`, `Output falling: from the input edge to the output's falling edge.`,
    `<p>t<sub>PHL</sub> = 10 ns</p>`],
   [`t<sub>PLH</sub>`, `Output rising.`,
    `<p>t<sub>PLH</sub> = 15 ns</p>`],
   [`Worst case`, `Use the larger.`,
    `<p><b>15 ns</b></p>`]
  ],
  answer: `<b>15 ns</b>`
 },
 {
  topic: `Reading a pin diagram`, ref: `Lecture 5 §2.9 — reading a data sheet`, slide: 5, difficulty: 1,
  question: `<p>Using the 74LS00 (quad 2-input NAND) pinout below, which pins does NAND gate 3 use?</p>${ENES246.block({"alt": "14-pin package 74LS00: pins 1–7 down the left, 14–8 up the right", "w": 330, "h": 250, "boxes": [{"x": 110, "y": 10, "w": 110, "h": 230, "title": "74LS00", "sub": "top view", "L": [{"p": "1", "x": "1A"}, {"p": "2", "x": "1B"}, {"p": "3", "x": "1Y"}, {"p": "4", "x": "2A"}, {"p": "5", "x": "2B"}, {"p": "6", "x": "2Y"}, {"p": "7", "x": "GND"}], "R": [{"p": "14", "x": "VCC"}, {"p": "13", "x": "4B"}, {"p": "12", "x": "4A"}, {"p": "11", "x": "4Y"}, {"p": "10", "x": "3B"}, {"p": "9", "x": "3A"}, {"p": "8", "x": "3Y"}]}]})}`,
  choices: [`inputs 9 and 8, output 10`, `inputs 6 and 5, output 7`, `inputs 9 and 10, output 8`, `inputs 10 and 11, output 9`],
  correct: ["C"],
  steps: [
   [`Find the gate`, `Gate 3's pins are labelled 3A, 3B, 3Y.`,
    `<p>3A = pin 9, 3B = pin 10, 3Y = pin 8</p>`],
   [`Power first`, `Wire V<sub>CC</sub> (pin 14) and GND (pin 7) before anything else.`,
    `<p><b>inputs 9 and 10, output 8</b></p>`]
  ],
  answer: `<b>inputs 9 and 10, output 8</b>`
 }
]);

/* Lecture 5, Set 2: a second, similar problem for each Set 2 question (variantOf = the original's id). */
ENES246.addQuestions(5, [
 {
  variantOf: "L05-8",
  question: `<p>For 74LS at 5 V, the guaranteed levels are shown. Find the noise margin of the family: the smaller of NM<sub>H</sub> and NM<sub>L</sub>.</p>${ENES246.levels({"alt": "Output levels VOH = 2.7 V and VOL = 0.5 V beside input levels VIH = 2.0 V and VIL = 0.8 V", "out": {"VOH": 2.7, "VOL": 0.5}, "in": {"VIH": 2.0, "VIL": 0.8}, "vmax": 5})}`,
  input: {kind: "num", accept: [0.3], label: "Noise margin (V)", tol: 0.005},
  steps: [
   [`HIGH margin`, `NM<sub>H</sub> = V<sub>OH</sub> − V<sub>IH</sub>: how far a HIGH output can sag before the input stops reading HIGH.`,
    `<p>2.7 − 2.0 = 0.7 V</p>`],
   [`LOW margin`, `NM<sub>L</sub> = V<sub>IL</sub> − V<sub>OL</sub>.`,
    `<p>0.8 − 0.5 = 0.3 V</p>`],
   [`Worst case`, `The smaller margin limits the family.`,
    `<p><b>0.3 V</b>, set by the LOW state</p>`]
  ],
  answer: `<b>0.3 V</b> (LOW state limits)`
 },
 {
  variantOf: "L05-9",
  question: `<p>One gate output drives the inputs of identical gates of the same family. From the currents in the table, how many loads can it drive (fan-out)?</p><div class="ckt-row">${ENES246.gates({"alt": "One NAND gate output driving the inputs of three inverters (more loads may be added)", "inputs": [], "gates": [{"id": "d", "t": "NAND", "in": ["A", "B"], "col": 1}, {"id": "l0", "t": "NOT", "in": ["d"], "col": 2}, {"id": "l1", "t": "NOT", "in": ["d"], "col": 2}, {"id": "l2", "t": "NOT", "in": ["d"], "col": 2}], "outs": [{"from": "l0", "name": "load 1"}, {"from": "l1", "name": "load 2"}, {"from": "l2", "name": "load 3"}], "rails": false})}<table><tr><th>I<sub>OL</sub></th><th>I<sub>OH</sub></th><th>I<sub>IL</sub></th><th>I<sub>IH</sub></th></tr><tr><td>16 mA</td><td>0.8 mA</td><td>1.6 mA</td><td>40 µA</td></tr></table></div>`,
  input: {kind: "num", accept: [10], label: "Fan-out"},
  steps: [
   [`LOW state`, `The output sinks the LOW input current of every load.`,
    `<p>16/1.6 = 10</p>`],
   [`HIGH state`, `The output sources the HIGH input current of every load.`,
    `<p>800 µA / 40 µA = 20</p>`],
   [`Fan-out`, `Both states must work: take the smaller, rounded down.`,
    `<p><b>10</b></p>`]
  ],
  answer: `<b>Fan-out = 10</b>`
 },
 {
  variantOf: "L05-10",
  question: `<p>A 74LS04 (pinout below) draws I<sub>CC</sub> = 4.2 mA from V<sub>CC</sub> = 5 V. What is the average power per gate?</p>${ENES246.block({"alt": "14-pin package 74LS04: pins 1–7 down the left, 14–8 up the right", "w": 330, "h": 250, "boxes": [{"x": 110, "y": 10, "w": 110, "h": 230, "title": "74LS04", "sub": "top view", "L": [{"p": "1", "x": "1A"}, {"p": "2", "x": "1Y"}, {"p": "3", "x": "2A"}, {"p": "4", "x": "2Y"}, {"p": "5", "x": "3A"}, {"p": "6", "x": "3Y"}, {"p": "7", "x": "GND"}], "R": [{"p": "14", "x": "VCC"}, {"p": "13", "x": "6A"}, {"p": "12", "x": "6Y"}, {"p": "11", "x": "5A"}, {"p": "10", "x": "5Y"}, {"p": "9", "x": "4A"}, {"p": "8", "x": "4Y"}]}]})}`,
  input: {kind: "num", accept: [3.5], label: "Power per gate (mW)", tol: 0.01},
  steps: [
   [`Package power`, `P = V<sub>CC</sub> I<sub>CC</sub>.`,
    `<p>5 V × 4.2 mA = 21 mW</p>`],
   [`Gates per package`, `Count the outputs (Y pins) on the pinout.`,
    `<p>6 gates</p>`],
   [`Per gate`, `Divide.`,
    `<p>21/6 = <b>3.5 mW</b></p>`]
  ],
  answer: `<b>3.5 mW per gate</b>`
 },
 {
  variantOf: "L05-11",
  question: `<p>Each gate is labelled with its delay in ns. Find the critical-path delay and the maximum rate f<sub>max</sub> = 1/t<sub>critical</sub> at which the inputs may change, in MHz.</p>${ENES246.gates({"alt": "A through an inverter (5 ns) into NAND g1 (10 ns) with B; C and D into an XOR (20 ns); g1 and the XOR into NAND g2 (10 ns) giving F", "inputs": ["A", "B", "C", "D"], "gates": [{"id": "n", "t": "NOT", "in": ["A"], "col": 1, "delay": "5"}, {"id": "g1", "t": "NAND", "in": ["n", "B"], "col": 2, "delay": "10"}, {"id": "x", "t": "XOR", "in": ["C", "D"], "col": 2, "delay": "20"}, {"id": "g2", "t": "NAND", "in": ["g1", "x"], "col": 3, "delay": "10"}], "outs": [{"from": "g2", "name": "F"}], "rails": false})}`,
  input: {kind: "num", accept: [33.333], label: "f<sub>max</sub> (MHz)", tol: 0.01},
  steps: [
   [`List every path`, `Add the delays from each input to F.`,
    `<p>A: 5 + 10 + 10 = 25 ns<br>B: 10 + 10 = 20 ns<br>C, D: 20 + 10 = 30 ns</p>`],
   [`Critical path`, `The longest path sets the speed.`,
    `<p>t<sub>critical</sub> = 30 ns</p>`],
   [`Maximum rate`, `f = 1/t.`,
    `<p>1/(30 ns) = <b>33.33 MHz</b></p>`]
  ],
  answer: `<b>30 ns; f<sub>max</sub> = 33.33 MHz</b>`
 },
 {
  variantOf: "L05-12",
  question: `<p>The CMOS node below has C = 12 pF, V<sub>DD</sub> = 5 V and switches at f = 25 MHz. Find its dynamic power in mW.</p>${ENES246.gates({"alt": "A CMOS inverter driving a node of capacitance 12 pF", "inputs": [], "gates": [{"id": "n", "t": "NOT", "in": ["v_in"], "col": 1}], "outs": [{"from": "n", "name": "node, C = 12 pF"}], "rails": false})}`,
  input: {kind: "num", accept: [7.5], label: "P (mW)", tol: 0.01},
  steps: [
   [`Formula`, `Each cycle charges and discharges C through V<sub>DD</sub>: P = C V<sub>DD</sub><sup>2</sup> f.`,
    `<p>P = 12×10<sup>−12</sup> × 5<sup>2</sup> × 25×10<sup>6</sup></p>`],
   [`Evaluate`, `Square the supply first.`,
    `<p>5<sup>2</sup> = 25; P = <b>7.5 mW</b></p>`]
  ],
  answer: `<b>P = 7.5 mW</b>`
 },
 {
  variantOf: "L05-13",
  question: `<p>The waveforms show the input A and output Y of a buffer; the grid lines are 5 ns apart. What delay should be used for worst-case timing, in ns?</p>${ENES246.timing({"alt": "Input A and output Y of a buffer; grid lines every 5 ns", "signals": [{"name": "A", "v": "00011111111100000000"}, {"name": "Y", "v": "00001111111111110000"}], "unit": 18})}`,
  input: {kind: "num", accept: [20], label: "Worst-case delay (ns)"},
  steps: [
   [`t<sub>PHL</sub>`, `Output falling: from the input edge to the output's falling edge.`,
    `<p>t<sub>PHL</sub> = 20 ns</p>`],
   [`t<sub>PLH</sub>`, `Output rising.`,
    `<p>t<sub>PLH</sub> = 5 ns</p>`],
   [`Worst case`, `Use the larger.`,
    `<p><b>20 ns</b></p>`]
  ],
  answer: `<b>20 ns</b>`
 },
 {
  variantOf: "L05-14",
  question: `<p>Using the 74LS00 (quad 2-input NAND) pinout below, which pins does NAND gate 2 use?</p>${ENES246.block({"alt": "14-pin package 74LS00: pins 1–7 down the left, 14–8 up the right", "w": 330, "h": 250, "boxes": [{"x": 110, "y": 10, "w": 110, "h": 230, "title": "74LS00", "sub": "top view", "L": [{"p": "1", "x": "1A"}, {"p": "2", "x": "1B"}, {"p": "3", "x": "1Y"}, {"p": "4", "x": "2A"}, {"p": "5", "x": "2B"}, {"p": "6", "x": "2Y"}, {"p": "7", "x": "GND"}], "R": [{"p": "14", "x": "VCC"}, {"p": "13", "x": "4B"}, {"p": "12", "x": "4A"}, {"p": "11", "x": "4Y"}, {"p": "10", "x": "3B"}, {"p": "9", "x": "3A"}, {"p": "8", "x": "3Y"}]}]})}`,
  choices: [`inputs 4 and 6, output 5`, `inputs 4 and 5, output 6`, `inputs 11 and 10, output 9`, `inputs 5 and 6, output 7`],
  correct: ["B"],
  steps: [
   [`Find the gate`, `Gate 2's pins are labelled 2A, 2B, 2Y.`,
    `<p>2A = pin 4, 2B = pin 5, 2Y = pin 6</p>`],
   [`Power first`, `Wire V<sub>CC</sub> (pin 14) and GND (pin 7) before anything else.`,
    `<p><b>inputs 4 and 5, output 6</b></p>`]
  ],
  answer: `<b>inputs 4 and 5, output 6</b>`
 }
]);

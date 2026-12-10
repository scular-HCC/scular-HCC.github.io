/* Lecture 2: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(2, [
 {
  variantOf: "L02-1",
  question: `<p>A dependent source has the label <span class="mono">0.04 v<sub>x</sub></span>, where v<sub>x</sub> = 50 V.</p>${ENES205.figs.dep("ID", "0.04 v_x")}
<p>What kind of source is it, what are the units of its gain, and what is its value?</p>`,
  choices: [`CCCS · A/A · 2 A`, `VCCS · A/V (siemens) · 2 A`, `VCVS · V/V · 2 V`, `VCCS · V/A (ohms) · 1250 A`],
  correct: ["B"],
  steps: [
   [`What does it produce?`, `Diamond with an arrow → current source.`, `<p>A current source.</p>`],
   [`What controls it?`, `The control variable is a voltage.`,
    `<p>Voltage-controlled current source (VCCS); gain = A/V = siemens.</p>`],
   [`Value`, `Gain × control.`, `<p>i<sub>s</sub> = 0.04 × 50 = <b>2 A</b></p>`]
  ],
  answer: `<b>VCCS, gain in A/V, i<sub>s</sub> = 2 A</b>`
 },
 {
  variantOf: "L02-2",
  question: `<p>Which interconnections of ideal sources are <b>valid</b>? Select all that apply.</p>
<div class="ckt-row">${ENES205.figs.pair("A", "VV", "6 V", "6 V", true)}${ENES205.figs.pair("B", "II", "1 A", "1 A")}${ENES205.figs.pair("C", "IV", "3 A", "5 V")}${ENES205.figs.pair("D", "II", "2 A", "4 A")}${ENES205.figs.pair("E", "VV", "12 V", "12 V")}</div>`,
  multi: true,
  choices: [`A`, `B`, `C`, `D`, `E`],
  correct: ["B", "C", "E"],
  steps: [
   [`Parallel voltage sources`, `Compare the voltages with the same polarity reference.`,
    `<p>A: the right source is upside down, so it makes the top node −6 V while the left makes it +6 V → invalid. E: 12 V and 12 V, same polarity → valid.</p>`],
   [`Series current sources`, `One loop current: the sources must agree in size and direction.`,
    `<p>B: both 1 A clockwise → valid. D: 2 A ≠ 4 A → invalid.</p>`],
   [`Mixed`, `A current source fixes i, a voltage source fixes v.`,
    `<p>C: no conflict → valid.</p>`]
  ],
  answer: `<b>B, C and E</b> are valid`
 },
 {
  variantOf: "L02-3",
  question: `<p>A resistor absorbs 2.5 W with 50 V across it. Find its resistance.</p>`,
  input: { kind: "num", accept: [1], unit: "kΩ", label: "R" },
  steps: [
   [`Pick the power formula`, `You know p and v: p = v<sup>2</sup>/R.`, `<p>R = v<sup>2</sup>/p</p>`],
   [`Substitute`, `50<sup>2</sup> = 2500.`, `<p>R = 2500/2.5 = 1000 Ω = <b>1 kΩ</b></p>`],
   [`Check`, `i = v/R; p = vi.`, `<p>i = 50 mA; 50 × 0.05 = 2.5 W ✔</p>`]
  ],
  answer: `<b>R = 1 kΩ</b>`
 },
 {
  variantOf: "L02-4",
  question: `<p>Four branches meet at a node with i<sub>1</sub> = 4 A, i<sub>2</sub> = −3 A, i<sub>3</sub> = −1 A, using these reference arrows:</p>${ENES205.figs.node4("i_1", "i_2", "i_3", "i_x")}<p>Find i<sub>x</sub>.</p>`,
  input: { kind: "num", accept: [8], unit: "A", label: "i<sub>x</sub>" },
  steps: [
   [`Leaving = +`, `i<sub>1</sub> points in; i<sub>2</sub>, i<sub>3</sub>, i<sub>x</sub> point out.`,
    `<p>−i<sub>1</sub> + i<sub>2</sub> + i<sub>3</sub> + i<sub>x</sub> = 0</p>`],
   [`Substitute with signs`, `Both i<sub>2</sub> and i<sub>3</sub> are negative.`,
    `<p>−4 + (−3) + (−1) + i<sub>x</sub> = 0</p>`],
   [`Solve`, `Collect the numbers.`,
    `<p>i<sub>x</sub> = <b>8 A</b></p>`]
  ],
  answer: `<b>i<sub>x</sub> = 8 A</b>`
 },
 {
  variantOf: "L02-5",
  question: `<p>How much power does the 4 kΩ resistor absorb?</p>${ENES205.figs.loop3("24 V", "1 kΩ", "3 kΩ", "4 kΩ")}`,
  input: { kind: "num", accept: [36], unit: "mW", label: "p<sub>4k</sub>" },
  steps: [
   [`One current`, `Series loop: the same i everywhere.`, `<p>One unknown, i.</p>`],
   [`KVL`, `−24 + 1000i + 3000i + 4000i = 0.`, `<p>i = 24/8000 = 3 mA</p>`],
   [`Power`, `p = i<sup>2</sup>R.`, `<p>p = (0.003)<sup>2</sup>(4000) = <b>36 mW</b>. Check: 72 mW delivered = 9 + 27 + 36 ✔</p>`]
  ],
  answer: `<b>36 mW</b>`
 },
 {
  variantOf: "L02-6",
  question: `<p>The voltage across the parallel pair is 30 V. Find R<sub>x</sub>.</p>${ENES205.figs.findRx("50 V", "20 Ω", "30 Ω", "30 V")}`,
  input: { kind: "num", accept: [8], unit: "Ω", label: "R<sub>x</sub>" },
  steps: [
   [`KVL, outer loop`, `The source voltage splits between R<sub>x</sub> and the pair.`, `<p>v<sub>x</sub> = 50 − 30 = 20 V</p>`],
   [`Currents in the pair`, `Ohm's law on each.`, `<p>i<sub>20</sub> = 1.5 A, &nbsp; i<sub>30</sub> = 1 A</p>`],
   [`KCL and Ohm's law`, `i<sub>x</sub> is their sum.`, `<p>i<sub>x</sub> = 2.5 A, &nbsp; R<sub>x</sub> = 20/2.5 = <b>8 Ω</b></p>`],
   [`Power check`, `Delivered = absorbed.`, `<p>50 × 2.5 = 125 W = 50 + 45 + 30 ✔</p>`]
  ],
  answer: `<b>R<sub>x</sub> = 8 Ω</b>`
 },
 {
  variantOf: "L02-7",
  question: `<p>The loop contains a CCVS of value <span class="mono">6000 i</span>.</p>${ENES205.figs.depLoop("20 V", "2 kΩ", "6000 i", "2 kΩ")}<p>Find i.</p>`,
  input: { kind: "num", accept: [2], unit: "mA", label: "i" },
  steps: [
   [`KVL`, `Clockwise: enter the 20 V at −, the dependent source at +.`, `<p>−20 + 2000i + 6000i + 2000i = 0</p>`],
   [`Solve`, `Collect the terms in i.`, `<p>10 000 i = 20 ⇒ i = <b>2 mA</b></p>`],
   [`Dependent source power`, `i enters its + terminal.`, `<p>v = 12 V, p = +24 mW (absorbs). Check: 40 = 8 + 8 + 24 mW ✔</p>`]
  ],
  answer: `<b>i = 2 mA</b>; the dependent source absorbs 24 mW`
 },
 {
  variantOf: "L02-8",
  question: `<p>Find v<sub>o</sub>.</p>${ENES205.figs.depAmp("3 V", "1.5 kΩ", "25 i_Δ", "400 Ω")}`,
  input: { kind: "num", accept: [20], unit: "V", label: "v<sub>o</sub>" },
  steps: [
   [`Left loop`, `Ohm's law on the 1.5 kΩ.`, `<p>i<sub>Δ</sub> = 3/1500 = 2 mA</p>`],
   [`Dependent source`, `25 i<sub>Δ</sub>.`, `<p>i<sub>s</sub> = 50 mA</p>`],
   [`Output`, `All of it flows through 400 Ω.`, `<p>v<sub>o</sub> = 0.05 × 400 = <b>20 V</b> (gain 20/3 ≈ 6.7)</p>`]
  ],
  answer: `<b>v<sub>o</sub> = 20 V</b>`
 }
]);

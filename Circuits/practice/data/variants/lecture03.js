/* Lecture 3: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(3, [
 {
  variantOf: "L03-1",
  question: `<p>Find R<sub>ab</sub>.</p>${ENES205.figs.rab("8 Ω", "6 Ω", "1 Ω", "2 Ω", "3 Ω")}`,
  input: { kind: "num", accept: [13], unit: "Ω", label: "R<sub>ab</sub>" },
  steps: [
   [`Farthest from the terminals`, `1 Ω and 2 Ω are in series.`, `<p>1 + 2 = 3 Ω</p>`],
   [`Parallel pair between x and y`, `Product over sum.`, `<p>6 ∥ 3 = 18/9 = 2 Ω</p>`],
   [`Series to the terminals`, `Add the 8 Ω and 3 Ω.`, `<p>R<sub>ab</sub> = 8 + 2 + 3 = <b>13 Ω</b></p>`]
  ],
  answer: `<b>R<sub>ab</sub> = 13 Ω</b>`
 },
 {
  variantOf: "L03-2",
  question: `<p>Find the equivalent resistance seen at a–b.</p>${ENES205.figs.par3("20 Ω", "30 Ω", "60 Ω")}`,
  input: { kind: "num", accept: [10], unit: "Ω", label: "R<sub>eq</sub>" },
  steps: [
   [`Add conductances`, `Common denominator 60.`, `<p>1/R<sub>eq</sub> = 3/60 + 2/60 + 1/60 = 6/60</p>`],
   [`Invert`, `Flip the fraction.`, `<p>R<sub>eq</sub> = <b>10 Ω</b> (less than 20 Ω ✔)</p>`]
  ],
  answer: `<b>10 Ω</b>`
 },
 {
  variantOf: "L03-3",
  question: `<p>Find v<sub>o</sub> with the 24 kΩ load connected.</p>${ENES205.figs.divider("36 V", "12 kΩ", "24 kΩ", "24 kΩ")}`,
  input: { kind: "num", accept: [18], unit: "V", label: "v<sub>o</sub> (loaded)" },
  steps: [
   [`No-load reference`, `Divider.`, `<p>v<sub>o</sub> = 24/36 × 36 = 24 V</p>`],
   [`Combine the load with R<sub>2</sub>`, `They share both nodes.`, `<p>24 ∥ 24 = 12 kΩ</p>`],
   [`Divide again`, `Use the combined resistance.`, `<p>v<sub>o</sub> = 12/(12 + 12) × 36 = <b>18 V</b></p>`]
  ],
  answer: `<b>v<sub>o</sub> = 18 V</b> (24 V with no load)`
 },
 {
  variantOf: "L03-4",
  question: `<p>Find the current i<sub>1</sub> in the 4 kΩ resistor.</p>${ENES205.figs.cdiv("24 mA", "4 kΩ", "12 kΩ", "6 kΩ")}`,
  input: { kind: "num", accept: [12], unit: "mA", label: "i<sub>1</sub>" },
  steps: [
   [`Equivalent resistance`, `Conductances add; common denominator 12.`, `<p>1/R<sub>eq</sub> = 3/12 + 1/12 + 2/12 = 1/2 ⇒ R<sub>eq</sub> = 2 kΩ</p>`],
   [`Common voltage`, `v = R<sub>eq</sub> i<sub>s</sub>.`, `<p>v = 2 kΩ × 24 mA = 48 V</p>`],
   [`Branch current`, `Ohm's law.`, `<p>i<sub>1</sub> = 48/4 = <b>12 mA</b> (4 mA and 8 mA in the others; 12 + 4 + 8 = 24 ✔)</p>`]
  ],
  answer: `<b>12 mA</b>`
 },
 {
  variantOf: "L03-5",
  question: `<p>Find i<sub>o</sub>, then check the power balance.</p>${ENES205.figs.reduce("60 V", "5 Ω", "10 Ω", "6 Ω", "12 Ω", "6 Ω")}`,
  input: { kind: "num", accept: [2], unit: "A", label: "i<sub>o</sub>" },
  steps: [
   [`Reduce from the far end`, `12 ∥ 6, add 6, then ∥ 10.`, `<p>12 ∥ 6 = 4 Ω; 4 + 6 = 10 Ω; 10 ∥ 10 = 5 Ω</p>`],
   [`Source current`, `Add the 5 Ω.`, `<p>R<sub>eq</sub> = 10 Ω, &nbsp; i<sub>s</sub> = 6 A</p>`],
   [`Voltage at A`, `Divider between 5 Ω and 5 Ω.`, `<p>v<sub>A</sub> = 30 V</p>`],
   [`Right branch`, `30 V across 6 Ω + 4 Ω.`, `<p>i = 3 A, &nbsp; v<sub>o</sub> = 3 × 4 = 12 V</p>`],
   [`Ohm's law and power`, `i<sub>o</sub> = v<sub>o</sub>/6.`,
    `<p>i<sub>o</sub> = <b>2 A</b>. Power: 360 W = 180 + 90 + 54 + 12 + 24 ✔</p>`]
  ],
  answer: `<b>i<sub>o</sub> = 2 A</b>`
 },
 {
  variantOf: "L03-6",
  question: `<p>A movement rated 25 mV, 0.5 mA full scale is to read 50 V full scale. Find R<sub>v</sub>.</p>${ENES205.figs.meter("25 mV, 0.5 mA")}`,
  input: { kind: "num", accept: [99950], unit: "Ω", label: "R<sub>v</sub>" },
  steps: [
   [`Movement resistance`, `R<sub>m</sub> = V/I.`, `<p>R<sub>m</sub> = 0.025/0.0005 = 50 Ω</p>`],
   [`Total meter resistance`, `50 V must drive 0.5 mA.`, `<p>R<sub>v</sub> + R<sub>m</sub> = 50/0.0005 = 100 kΩ</p>`],
   [`Series resistor`, `Subtract.`, `<p>R<sub>v</sub> = <b>99 950 Ω</b></p>`]
  ],
  answer: `<b>R<sub>v</sub> = 99.95 kΩ</b>`
 },
 {
  variantOf: "L03-7",
  question: `<p>The bridge balances at R<sub>3</sub> = 150 Ω. Find R<sub>x</sub>.</p>${ENES205.figs.bridge("400 Ω", "200 Ω", "150 Ω")}`,
  input: { kind: "num", accept: [75], unit: "Ω", label: "R<sub>x</sub>" },
  steps: [
   [`Balance condition`, `R<sub>x</sub> = (R<sub>2</sub>/R<sub>1</sub>) R<sub>3</sub>.`, `<p>R<sub>2</sub>/R<sub>1</sub> = 0.5</p>`],
   [`Substitute`, `Multiply.`, `<p>R<sub>x</sub> = 0.5 × 150 = <b>75 Ω</b></p>`]
  ],
  answer: `<b>R<sub>x</sub> = 75 Ω</b>`
 },
 {
  variantOf: "L03-8",
  question: `<p>Find the equivalent Y resistors for this Δ.</p>${ENES205.figs.delta("12 Ω", "24 Ω", "36 Ω")}`,
  choices: [`R<sub>a</sub> = 4 Ω, R<sub>b</sub> = 6 Ω, R<sub>c</sub> = 12 Ω`, `R<sub>a</sub> = 6 Ω, R<sub>b</sub> = 4 Ω, R<sub>c</sub> = 12 Ω`,
            `R<sub>a</sub> = 12 Ω, R<sub>b</sub> = 6 Ω, R<sub>c</sub> = 4 Ω`, `R<sub>a</sub> = R<sub>b</sub> = R<sub>c</sub> = 24 Ω`],
  correct: ["B"],
  steps: [
   [`Sum`, `Add all three Δ resistors.`, `<p>12 + 24 + 36 = 72 Ω</p>`],
   [`Terminal a`, `Touches 12 Ω and 36 Ω.`, `<p>R<sub>a</sub> = (12)(36)/72 = 6 Ω</p>`],
   [`Terminals b and c`, `b: 12 and 24; c: 24 and 36.`, `<p>R<sub>b</sub> = 288/72 = 4 Ω, &nbsp; R<sub>c</sub> = 864/72 = 12 Ω</p>`]
  ],
  answer: `<b>R<sub>a</sub> = 6 Ω, R<sub>b</sub> = 4 Ω, R<sub>c</sub> = 12 Ω</b>`
 }
]);

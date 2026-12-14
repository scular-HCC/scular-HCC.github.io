/* Lecture 5: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(5, [
 {
  variantOf: "L05-1",
  question: `<p>An ideal op amp has negative feedback and is operating in its linear region. Which statements are true? Select all that apply.</p>`,
  multi: true,
  choices: [`The voltage between the two input terminals is (essentially) zero.`,
            `The current into the inverting input equals the current in the feedback resistor.`,
            `The current into the non-inverting input is zero.`,
            `The output voltage can be any value, regardless of the supplies.`,
            `The op amp's output current is always zero.`],
  correct: ["A", "C"],
  steps: [
   [`Voltage constraint`, `Huge open-loop gain with a finite output.`, `<p>A ✔: v<sub>p</sub> = v<sub>n</sub>.</p>`],
   [`Current constraint`, `Infinite input resistance.`, `<p>C ✔: i<sub>p</sub> = i<sub>n</sub> = 0. B is false: the input current is zero, so the feedback current comes from the input resistor, not the terminal.</p>`],
   [`The output`, `What limits v<sub>o</sub>, and what supplies the load?`, `<p>D is false (it is limited by the supplies). E is false (the supplies deliver output current).</p>`]
  ],
  answer: `<b>A and C</b>`
 },
 {
  variantOf: "L05-2",
  question: `<p>Find v<sub>o</sub> for this inverting amplifier.</p>${ENES205.figs.inv("8 kΩ", "40 kΩ", "−3 V", "±12 V")}`,
  input: { kind: "num", accept: [12], unit: "V", label: "v<sub>o</sub>" },
  steps: [
   [`Gain`, `v<sub>o</sub> = −(R<sub>f</sub>/R<sub>i</sub>) v<sub>s</sub>.`, `<p>Gain = −40/8 = −5</p>`],
   [`Linear range`, `−12 ≤ −5v<sub>s</sub> ≤ 12.`, `<p>−2.4 V ≤ v<sub>s</sub> ≤ 2.4 V</p>`],
   [`Output`, `−3 V is outside that range.`, `<p>−5 × (−3) = 15 V exceeds +12 V, so v<sub>o</sub> saturates at <b>+12 V</b>.</p>`]
  ],
  answer: `<b>v<sub>o</sub> = +12 V</b> (saturated)`
 },
 {
  variantOf: "L05-3",
  question: `<p>A 4 kΩ load is connected to this inverting amplifier. Find the current i<sub>o</sub> <b>out of</b> the op-amp output terminal.</p>${ENES205.figs.inv("5 kΩ", "100 kΩ", "0.3 V", "±15 V", "4 kΩ")}`,
  input: { kind: "num", accept: [-1.56], unit: "mA", label: "i<sub>o</sub> (out of the output)" },
  steps: [
   [`Output voltage`, `Gain −100/5 = −20.`, `<p>v<sub>o</sub> = −20 × 0.3 = −6 V (linear ✔)</p>`],
   [`Currents leaving the output node`, `Through the load and through R<sub>f</sub> (v<sub>n</sub> = 0).`, `<p>Load: −6/4 k = −1.5 mA; &nbsp; R<sub>f</sub>: −6/100 k = −0.06 mA</p>`],
   [`KCL at the output`, `Add them.`, `<p>i<sub>o</sub> = <b>−1.56 mA</b> (current flows into the output terminal)</p>`]
  ],
  answer: `<b>i<sub>o</sub> = −1.56 mA</b>`
 },
 {
  variantOf: "L05-4",
  question: `<p>Find v<sub>o</sub> for this summing amplifier.</p>${ENES205.figs.sum("16 kΩ", "2 V", "24 kΩ", "−1.5 V", "48 kΩ", "±15 V")}`,
  input: { kind: "num", accept: [-3], unit: "V", label: "v<sub>o</sub>" },
  steps: [
   [`Gains`, `Each input has gain −R<sub>f</sub>/R<sub>k</sub>.`, `<p>v<sub>o</sub> = −(48/16 v<sub>a</sub> + 48/24 v<sub>b</sub>) = −(3v<sub>a</sub> + 2v<sub>b</sub>)</p>`],
   [`Substitute`, `Keep the sign of v<sub>b</sub>.`, `<p>v<sub>o</sub> = −(6 − 3) = <b>−3 V</b>, inside ±15 V ✔</p>`]
  ],
  answer: `<b>v<sub>o</sub> = −3 V</b>`
 },
 {
  variantOf: "L05-5",
  question: `<p>Find v<sub>o</sub>.</p>${ENES205.figs.noninv("1.2 V", "20 kΩ", "10 kΩ", "4 kΩ", "28 kΩ", "±15 V")}`,
  input: { kind: "num", accept: [3.2], unit: "V", label: "v<sub>o</sub>" },
  steps: [
   [`Input voltage`, `The + input draws no current, so the divider is unloaded.`, `<p>v<sub>p</sub> = 10/30 × 1.2 = 0.4 V</p>`],
   [`Gain`, `1 + R<sub>f</sub>/R<sub>s</sub>.`, `<p>1 + 28/4 = 8</p>`],
   [`Output`, `Check the supplies.`, `<p>v<sub>o</sub> = 8 × 0.4 = <b>3.2 V</b> ✔</p>`]
  ],
  answer: `<b>v<sub>o</sub> = 3.2 V</b>`
 },
 {
  variantOf: "L05-6",
  question: `<p>Find v<sub>o</sub> for this difference amplifier.</p>${ENES205.figs.diff("4 kΩ", "20 kΩ", "4 kΩ", "20 kΩ", "2.3 V", "1.5 V", "±15 V")}`,
  input: { kind: "num", accept: [-4], unit: "V", label: "v<sub>o</sub>" },
  steps: [
   [`Balanced?`, `Compare R<sub>a</sub>/R<sub>b</sub> with R<sub>c</sub>/R<sub>d</sub>.`, `<p>4/20 = 4/20 ✔ &nbsp; v<sub>o</sub> = (20/4)(v<sub>b</sub> − v<sub>a</sub>)</p>`],
   [`Substitute`, `Only the difference matters.`, `<p>v<sub>o</sub> = 5(1.5 − 2.3) = <b>−4 V</b></p>`]
  ],
  answer: `<b>v<sub>o</sub> = −4 V</b>`
 },
 {
  variantOf: "L05-7",
  question: `<p>Give the voltage gain v<sub>o</sub>/v<sub>g</sub> of each circuit, in the order (1), (2), (3).</p>${ENES205.figs.gains(["24 kΩ", "8 kΩ"], ["30 kΩ", "10 kΩ"])}`,
  choices: [`−3, 4, 1`, `3, 4, 1`, `−3, 3, 1`, `−3, 4, 0`],
  correct: ["A"],
  steps: [
   [`Inverting`, `−R<sub>f</sub>/R<sub>i</sub>.`, `<p>−24/8 = −3</p>`],
   [`Non-inverting`, `1 + R<sub>f</sub>/R<sub>s</sub>.`, `<p>1 + 30/10 = 4</p>`],
   [`Follower`, `The output is tied straight to the − input.`, `<p>Gain = 1</p>`]
  ],
  answer: `<b>−3, 4, 1</b>`
 }
]);

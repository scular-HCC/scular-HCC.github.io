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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  variantOf: "L05-8",
  question: `<p>For what range of v<sub>s</sub> does the op amp stay linear?</p>${ENES205.ckt({"w": 6.4, "h": 2.9, "alt": "Inverting amplifier: input v_s through 6 kΩ to the − input; 30 kΩ from the − input to the output; + input grounded; +12 V / −9 V supplies", "parts": [["term", 0, 1, "v_s", "l"], ["R", 0, 1, 2.2, 1, "6 kΩ"], ["w", 2.2, 1, 3, 1], ["dot", 2.4, 1], ["p", [[2.4, 1], [2.4, -0.2]]], ["R", 2.4, -0.2, 5.6, -0.2, "30 kΩ"], ["p", [[5.6, -0.2], [5.6, 1.5]]], ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3], ["dot", 5.6, 1.5], ["t", 4, 2.75, "+12 V / −9 V supplies"], ["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"]], "x0": -1.4, "y0": -0.4})}`,
  choices: [`−1.8 V ≤ v<sub>s</sub> ≤ 2.4 V`, `−2.4 V ≤ v<sub>s</sub> ≤ 1.8 V`, `−9 V ≤ v<sub>s</sub> ≤ 12 V`, `−60 V ≤ v<sub>s</sub> ≤ 45 V`],
  correct: ["B"],
  steps: [
   [`Gain`, `Virtual ground at the − input: v<sub>o</sub> = −(R<sub>f</sub>/R<sub>i</sub>)v<sub>s</sub>.`,
    `<p>v<sub>o</sub> = −5v<sub>s</sub></p>`],
   [`Keep the output between the supplies`, `−V<sub>neg</sub> ≤ v<sub>o</sub> ≤ +V<sub>pos</sub>.`,
    `<p>−9 ≤ −5v<sub>s</sub> ≤ 12</p>`],
   [`Divide by −5`, `Dividing by a negative number flips the inequalities.`,
    `<p><b>−2.4 V ≤ v<sub>s</sub> ≤ 1.8 V</b>. Unequal supplies give an unequal range.</p>`]
  ],
  answer: `<b>−2.4 V ≤ v<sub>s</sub> ≤ 1.8 V</b>`
 },
 {
  variantOf: "L05-9",
  question: `<p>Choose R<sub>i</sub> so that the gain v<sub>o</sub>/v<sub>s</sub> is −6.</p>${ENES205.ckt({"w": 6.4, "h": 2.9, "alt": "Inverting amplifier: input v_s through R_i to the − input; 150 kΩ from the − input to the output; + input grounded; ±12 V supplies", "parts": [["term", 0, 1, "v_s", "l"], ["R", 0, 1, 2.2, 1, "R_i"], ["w", 2.2, 1, 3, 1], ["dot", 2.4, 1], ["p", [[2.4, 1], [2.4, -0.2]]], ["R", 2.4, -0.2, 5.6, -0.2, "150 kΩ"], ["p", [[5.6, -0.2], [5.6, 1.5]]], ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3], ["dot", 5.6, 1.5], ["t", 4, 2.75, "±12 V supplies"], ["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"]], "x0": -1.4, "y0": -0.4})}`,
  input: {kind: "num", accept: [25.0], unit: "kΩ", label: "R<sub>i</sub>"},
  steps: [
   [`Inverting gain`, `v<sub>o</sub>/v<sub>s</sub> = −R<sub>f</sub>/R<sub>i</sub>.`,
    `<p>R<sub>f</sub>/R<sub>i</sub> = 6</p>`],
   [`Solve`, `R<sub>i</sub> = R<sub>f</sub>/|gain|.`,
    `<p>R<sub>i</sub> = 150/6 = <b>25 kΩ</b></p>`],
   [`Linear range`, `The output must stay within the supplies.`,
    `<p>|v<sub>s</sub>| ≤ 12/6 = 2 V</p>`]
  ],
  answer: `<b>R<sub>i</sub> = 25 kΩ</b>`
 },
 {
  variantOf: "L05-10",
  question: `<p>Find the current in R<sub>i</sub>, flowing from the source toward the − input.</p>${ENES205.ckt({"w": 6.4, "h": 2.9, "alt": "Inverting amplifier: input v_s = −0.3 V through 25 kΩ to the − input; 100 kΩ from the − input to the output; + input grounded; ±9 V supplies", "parts": [["term", 0, 1, "v_s = −0.3 V", "l"], ["R", 0, 1, 2.2, 1, "25 kΩ"], ["w", 2.2, 1, 3, 1], ["dot", 2.4, 1], ["p", [[2.4, 1], [2.4, -0.2]]], ["R", 2.4, -0.2, 5.6, -0.2, "100 kΩ"], ["p", [[5.6, -0.2], [5.6, 1.5]]], ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3], ["dot", 5.6, 1.5], ["t", 4, 2.75, "±9 V supplies"], ["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"]], "x0": -1.4, "y0": -0.4})}`,
  input: {kind: "num", accept: [-12.0], unit: "µA", label: "Current in R<sub>i</sub>"},
  steps: [
   [`Voltage at the − input`, `v<sub>n</sub> = v<sub>p</sub> = 0 (virtual ground).`,
    `<p>v<sub>n</sub> = 0</p>`],
   [`Ohm's law across R<sub>i</sub>`, `i = (v<sub>s</sub> − 0)/R<sub>i</sub>.`,
    `<p>i = −0.3 V / 25 kΩ = <b>−12 µA</b></p>`],
   [`Where it goes`, `No current enters the input, so it all continues through R<sub>f</sub>.`,
    `<p>v<sub>o</sub> = 0 − R<sub>f</sub>i = −100 kΩ × −12 µA = 1.2 V</p>`]
  ],
  answer: `<b>−12 µA</b>`
 },
 {
  variantOf: "L05-11",
  question: `<p>With v<sub>b</sub> = 2 V, what positive v<sub>a</sub> drives the output to −15 V?</p>${ENES205.figs.sum("5 kΩ", "v_a", "20 kΩ", "2 V", "60 kΩ", "±15 V")}`,
  input: {kind: "num", accept: [0.75], unit: "V", label: "v<sub>a</sub>"},
  steps: [
   [`Output equation`, `KCL at the virtual ground.`,
    `<p>v<sub>o</sub> = −(60/5 v<sub>a</sub> + 60/20 v<sub>b</sub>) = −12v<sub>a</sub> − 3v<sub>b</sub></p>`],
   [`Set v<sub>o</sub> = −15 V`, `Substitute v<sub>b</sub>.`,
    `<p>−12v<sub>a</sub> − 6 = −15</p>`],
   [`Solve`, ``,
    `<p><b>v<sub>a</sub> = 0.75 V</b>; any larger value clips the output at −15 V.</p>`]
  ],
  answer: `<b>v<sub>a</sub> = 0.75 V</b>`
 },
 {
  variantOf: "L05-12",
  question: `<p>The inputs are v<sub>a</sub> = 0.3 V and v<sub>b</sub> = 0.6 V. What is the largest R<sub>f</sub> that keeps the op amp linear?</p>${ENES205.figs.sum("3 kΩ", "0.3 V", "12 kΩ", "0.6 V", "R_f", "±15 V")}`,
  input: {kind: "num", accept: [100.0], unit: "kΩ", label: "R<sub>f</sub>"},
  steps: [
   [`Output in terms of R<sub>f</sub>`, `v<sub>o</sub> = −R<sub>f</sub>(v<sub>a</sub>/R<sub>a</sub> + v<sub>b</sub>/R<sub>b</sub>); kΩ and mA.`,
    `<p>v<sub>o</sub> = −R<sub>f</sub>(0.3/3 + 0.6/12) = −0.15R<sub>f</sub></p>`],
   [`Limit`, `v<sub>o</sub> ≥ −15 V.`,
    `<p>0.15R<sub>f</sub> ≤ 15 ⇒ <b>R<sub>f</sub> ≤ 100 kΩ</b></p>`]
  ],
  answer: `<b>R<sub>f</sub> = 100 kΩ</b>`
 },
 {
  variantOf: "L05-13",
  question: `<p>What value of R<sub>x</sub> drives the output to +4 V?</p>${ENES205.figs.noninv("0.5 V", "20 kΩ", "R_x", "4 kΩ", "36 kΩ", "±4 V")}`,
  input: {kind: "num", accept: [80.0], unit: "kΩ", label: "R<sub>x</sub>"},
  steps: [
   [`Voltage at the + input`, `No current enters the input, so the divider is unloaded.`,
    `<p>v<sub>p</sub> = R<sub>x</sub>/(R<sub>x</sub> + 20) × 0.5</p>`],
   [`Gain`, `1 + R<sub>f</sub>/R<sub>s</sub>.`,
    `<p>G = 1 + 36/4 = 10</p>`],
   [`Saturation`, `Set G·v<sub>p</sub> = 4 V.`,
    `<p>10 × 0.5 R<sub>x</sub> = 4(R<sub>x</sub> + 20) ⇒ <b>R<sub>x</sub> = 80 kΩ</b>; larger R<sub>x</sub> keeps v<sub>o</sub> stuck at 4 V.</p>`]
  ],
  answer: `<b>R<sub>x</sub> = 80 kΩ</b>`
 },
 {
  variantOf: "L05-14",
  question: `<p>What is the largest positive v<sub>g</sub> for which the output is still linear?</p>${ENES205.ckt({"w": 6.4, "h": 3.8, "alt": "Non-inverting amplifier: v_g drives the + input directly; 5 kΩ from the − input to ground and 20 kΩ from the − input to the output; ±12 V supplies", "parts": [["term", 0, 1, "v_g", "l"], ["w", 0, 1, 3.2, 1], ["opamp", 3.2, 1.5, true], ["p", [[3.2, 2], [2.6, 2], [2.6, 2.7]]], ["dot", 2.6, 2.7], ["R", 2.6, 2.7, 2.6, 3.8, "5 kΩ", {"side": "l"}], ["gnd", 2.6, 3.8], ["R", 2.6, 2.7, 5.8, 2.7, "20 kΩ", {"side": "b"}], ["p", [[5.8, 2.7], [5.8, 1.5]]], ["w", 5.2, 1.5, 6.4, 1.5], ["dot", 5.8, 1.5], ["term", 6.4, 1.5, "v_o", "r"], ["t", 4.4, 0.4, "±12 V supplies"]], "x0": -1.2})}`,
  input: {kind: "num", accept: [2.4], unit: "V", label: "Largest v<sub>g</sub>"},
  steps: [
   [`Gain`, `v<sub>o</sub> = (1 + R<sub>f</sub>/R<sub>s</sub>)v<sub>g</sub>.`,
    `<p>G = 1 + 20/5 = 5</p>`],
   [`Limit`, `v<sub>o</sub> ≤ +12 V.`,
    `<p>v<sub>g</sub> ≤ 12/5 = <b>2.4 V</b> (and ≥ −2.4 V)</p>`]
  ],
  answer: `<b>2.4 V</b>`
 },
 {
  variantOf: "L05-15",
  question: `<p>How much current does the 0.5 kΩ load draw?</p>${ENES205.ckt({"w": 6.4, "h": 3.2, "alt": "A 3 V source with 50 kΩ internal resistance drives the + input of a voltage follower (output tied to the − input); a 0.5 kΩ load is connected from the output to ground", "parts": [["V", 0, 1.5, 0, 3, "3 V", {"side": "l"}], ["gnd", 0, 3], ["p", [[0, 1.5], [0, 2]]], ["R", 0, 2, 2.6, 2, "50 kΩ", {"side": "b"}], ["opamp", 2.6, 1.5], ["p", [[2.6, 1], [2.2, 1], [2.2, 0.2], [5, 0.2], [5, 1.5]]], ["w", 4.6, 1.5, 5.8, 1.5], ["dot", 5, 1.5], ["R", 5.8, 1.5, 5.8, 3, "0.5 kΩ"], ["gnd", 5.8, 3], ["dot", 5.8, 1.5], ["t", 6.4, 1.2, "v_o", "s"]]})}`,
  input: {kind: "num", accept: [6.0], unit: "mA", label: "Load current"},
  steps: [
   [`No input current`, `i<sub>p</sub> = 0, so nothing flows in the source resistance.`,
    `<p>v<sub>p</sub> = 3 V (no drop across 50 kΩ)</p>`],
   [`Follower`, `v<sub>n</sub> = v<sub>p</sub> and the output is tied to v<sub>n</sub>.`,
    `<p>v<sub>o</sub> = 3 V</p>`],
   [`Load current`, `Supplied by the op amp's power supplies, not by the source.`,
    `<p>i = 3 V / 0.5 kΩ = <b>6 mA</b>. Connected directly, the load would see only 0.0297 V.</p>`]
  ],
  answer: `<b>6 mA</b>`
 },
 {
  variantOf: "L05-16",
  question: `<p>v<sub>b</sub> = 2 V. For what range of v<sub>a</sub> is the op amp linear?</p>${ENES205.figs.diff("5 kΩ", "20 kΩ", "5 kΩ", "20 kΩ", "v_a", "2 V", "±12 V")}`,
  choices: [`−3 V ≤ v<sub>a</sub> ≤ 3 V`, `−10 V ≤ v<sub>a</sub> ≤ 14 V`, `−4 V ≤ v<sub>a</sub> ≤ 2 V`, `−1 V ≤ v<sub>a</sub> ≤ 5 V`],
  correct: ["D"],
  steps: [
   [`Balanced?`, `R<sub>a</sub>/R<sub>b</sub> = R<sub>c</sub>/R<sub>d</sub>.`,
    `<p>5/20 = 5/20 ✔ ⇒ v<sub>o</sub> = 4(v<sub>b</sub> − v<sub>a</sub>)</p>`],
   [`Inequality`, `Keep the output within the supplies.`,
    `<p>−12 ≤ 4(2 − v<sub>a</sub>) ≤ 12 ⇒ 2 − 3 ≤ v<sub>a</sub> ≤ 2 + 3</p>`],
   [`Result`, ``,
    `<p><b>−1 V ≤ v<sub>a</sub> ≤ 5 V</b></p>`]
  ],
  answer: `<b>−1 V ≤ v<sub>a</sub> ≤ 5 V</b>`
 },
 {
  variantOf: "L05-17",
  question: `<p>With v<sub>a</sub> = 2 V, what v<sub>b</sub> drives the output to +9 V?</p>${ENES205.figs.diff("4 kΩ", "12 kΩ", "4 kΩ", "12 kΩ", "2 V", "v_b", "±9 V")}`,
  input: {kind: "num", accept: [5.0], unit: "V", label: "v<sub>b</sub>"},
  steps: [
   [`Balanced gain`, `R<sub>a</sub>/R<sub>b</sub> = R<sub>c</sub>/R<sub>d</sub>.`,
    `<p>v<sub>o</sub> = (12/4)(v<sub>b</sub> − v<sub>a</sub>) = 3(v<sub>b</sub> − 2)</p>`],
   [`Set the output to +9 V`, ``,
    `<p>3(v<sub>b</sub> − 2) = 9 ⇒ <b>v<sub>b</sub> = 5 V</b></p>`]
  ],
  answer: `<b>v<sub>b</sub> = 5 V</b>`
 },
 {
  variantOf: "L05-18",
  question: `<p>The resistor ratios are <i>not</i> balanced. Find v<sub>o</sub>.</p>${ENES205.figs.diff("10 kΩ", "30 kΩ", "20 kΩ", "20 kΩ", "0.5 V", "2 V", "±15 V")}`,
  input: {kind: "num", accept: [2.5], unit: "V", label: "v<sub>o</sub>"},
  steps: [
   [`Voltage at the + input`, `Unloaded divider R<sub>c</sub>, R<sub>d</sub>.`,
    `<p>v<sub>p</sub> = 20/(20 + 20) × 2 = 1 V = v<sub>n</sub></p>`],
   [`KCL at the − input`, `(v<sub>n</sub> − v<sub>a</sub>)/R<sub>a</sub> + (v<sub>n</sub> − v<sub>o</sub>)/R<sub>b</sub> = 0.`,
    `<p>(1 − 0.5)/10 + (1 − v<sub>o</sub>)/30 = 0</p>`],
   [`Solve`, ``,
    `<p><b>v<sub>o</sub> = 2.5 V</b> (balanced-formula shortcut does not apply)</p>`]
  ],
  answer: `<b>v<sub>o</sub> = 2.5 V</b>`
 },
 {
  variantOf: "L05-19",
  question: `<p>An op amp has open-loop gain A = 100000 and ±12 V supplies. How wide (in each direction) is the input range v<sub>p</sub> − v<sub>n</sub> of its linear region?</p>${ENES205.plot({"alt": "Op-amp transfer characteristic: v_o = A(v_p − v_n) in a very narrow linear region, saturating at ±12 V", "x": [-2, 2], "y": [-15.600000000000001, 15.600000000000001], "lines": [[[-2, -12], [-0.6, -12], [0.6, 12], [2, 12]]], "xt": [[-0.6, "−120 µV"], [0.6, "120 µV"]], "yt": [-12, 12], "xl": "v_p − v_n", "yl": "v_o [V]"})}`,
  input: {kind: "num", accept: [120.0], unit: "µV", label: "Edge of the linear region"},
  steps: [
   [`Linear region`, `v<sub>o</sub> = A(v<sub>p</sub> − v<sub>n</sub>) until v<sub>o</sub> reaches a supply.`,
    `<p>|v<sub>p</sub> − v<sub>n</sub>| ≤ 12/100000</p>`],
   [`Evaluate`, ``,
    `<p>= <b>120 µV</b></p>`],
   [`Why it matters`, `This is why negative feedback is needed.`,
    `<p>Such a tiny window justifies the ideal rule v<sub>p</sub> = v<sub>n</sub>: with feedback, the output adjusts to keep the inputs within microvolts of each other.</p>`]
  ],
  answer: `<b>±120 µV</b>`
 },
 {
  variantOf: "L05-20",
  question: `<p>Find v<sub>o</sub>.</p>${ENES205.ckt({"w": 6.4, "h": 2.9, "alt": "Inverting amplifier: input v_s = −2.5 V through 10 kΩ to the − input; 50 kΩ from the − input to the output; + input grounded; ±9 V supplies", "parts": [["term", 0, 1, "v_s = −2.5 V", "l"], ["R", 0, 1, 2.2, 1, "10 kΩ"], ["w", 2.2, 1, 3, 1], ["dot", 2.4, 1], ["p", [[2.4, 1], [2.4, -0.2]]], ["R", 2.4, -0.2, 5.6, -0.2, "50 kΩ"], ["p", [[5.6, -0.2], [5.6, 1.5]]], ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3], ["dot", 5.6, 1.5], ["t", 4, 2.75, "±9 V supplies"], ["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"]], "x0": -1.4, "y0": -0.4})}`,
  input: {kind: "num", accept: [9.0], unit: "V", label: "v<sub>o</sub>"},
  steps: [
   [`Linear formula`, `v<sub>o</sub> = −(R<sub>f</sub>/R<sub>i</sub>)v<sub>s</sub>.`,
    `<p>−5 × −2.5 = 12.5 V</p>`],
   [`Check the supplies`, `The output cannot go beyond ±9 V.`,
    `<p>|12.5| &gt; 9: the op amp saturates, <b>v<sub>o</sub> = 9 V</b></p>`]
  ],
  answer: `<b>v<sub>o</sub> = 9 V</b> (saturated)`
 },
 {
  variantOf: "L05-21",
  question: `<p>Find v<sub>o</sub>.</p>${ENES205.ckt({"w": 6.4, "h": 2.6, "alt": "Three-input summing amplifier: inputs 1 V through 15 kΩ, 0.5 V through 30 kΩ, −1.5 V through 60 kΩ to the − input; feedback 30 kΩ; + input grounded; ±15 V supplies", "parts": [["term", 0, -0.2, "v_1 = 1 V", "l"], ["R", 0, -0.2, 2, -0.2, "15 kΩ", {"side": "a"}], ["w", 2, -0.2, 2.4, -0.2], ["dot", 2.4, -0.2], ["term", 0, 0.6, "v_2 = 0.5 V", "l"], ["R", 0, 0.6, 2, 0.6, "30 kΩ", {"side": "a"}], ["w", 2, 0.6, 2.4, 0.6], ["dot", 2.4, 0.6], ["term", 0, 1.4, "v_3 = −1.5 V", "l"], ["R", 0, 1.4, 2, 1.4, "60 kΩ", {"side": "b"}], ["w", 2, 1.4, 2.4, 1.4], ["dot", 2.4, 1.4], ["p", [[2.4, -0.2], [2.4, 1.4]]], ["w", 2.4, 1, 3, 1], ["p", [[2.4, -0.2], [2.4, -0.9]]], ["R", 2.4, -0.9, 5.6, -0.9, "30 kΩ"], ["p", [[5.6, -0.9], [5.6, 1.5]]], ["dot", 5.6, 1.5], ["opamp", 3, 1.5], ["p", [[3, 2], [2.8, 2], [2.8, 2.3]]], ["gnd", 2.8, 2.3], ["w", 5, 1.5, 6.4, 1.5], ["term", 6.4, 1.5, "v_o", "r"], ["t", 4.2, 2.75, "±15 V supplies"]], "x0": -1.8, "y0": -1.3})}`,
  input: {kind: "num", accept: [-1.75], unit: "V", label: "v<sub>o</sub>"},
  steps: [
   [`KCL at the virtual ground`, `Each input contributes v<sub>k</sub>/R<sub>k</sub>; the sum flows through R<sub>f</sub>.`,
    `<p>v<sub>o</sub> = −R<sub>f</sub>(v<sub>1</sub>/R<sub>1</sub> + v<sub>2</sub>/R<sub>2</sub> + v<sub>3</sub>/R<sub>3</sub>)</p>`],
   [`Each gain`, `R<sub>f</sub>/R<sub>k</sub>.`,
    `<p>2×(1) = 2 V , 1×(0.5) = 0.5 V , 0.5×(−1.5) = −0.75 V</p>`],
   [`Add and invert`, `Check it is within ±15 V.`,
    `<p>v<sub>o</sub> = −(2 + 0.5 − 0.75) = <b>−1.75 V</b></p>`]
  ],
  answer: `<b>v<sub>o</sub> = −1.75 V</b>`
 }
]);

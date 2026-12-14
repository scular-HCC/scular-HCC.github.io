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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  variantOf: "L02-9",
  question: `<p>The diamond source shown is a VCCS: i<sub>s</sub> = α v<sub>x</sub>. What are the units of its gain?</p>${ENES205.ckt({"w": 2.4, "h": 2.2, "alt": "A diamond-shaped dependent current source labelled α vx", "parts": [["w", 0, 0, 1.6, 0], ["ID", 0, 2.2, 0, 0, "α v_x", {"side": "r"}], ["term", 1.6, 0, "", "r"], ["w", 0, 2.2, 1.6, 2.2], ["term", 1.6, 2.2, "", "r"]]})}`,
  choices: [`V/A, which is ohms (Ω)`, `V/V (dimensionless)`, `A/A (dimensionless)`, `A/V, which is siemens (S)`],
  correct: ["D"],
  steps: [
   [`What the source produces`, `A ± inside the diamond: voltage source; an arrow: current source.`,
    `<p>A VCCS produces a current, controlled by a voltage.</p>`],
   [`Units of the gain`, `gain = output / controlling quantity.`,
    `<p>gain units = A / V = <b>A/V, which is siemens (S)</b></p>`]
  ],
  answer: `<b>A/V, which is siemens (S)</b>`
 },
 {
  variantOf: "L02-10",
  question: `<p>Find the value of v<sub>g</sub> that makes this interconnection of ideal sources valid.</p>${ENES205.ckt({"w": 3.6, "h": 2.2, "alt": "Left: voltage source v_g, + on top. Middle: dependent voltage source 2.5 i_b, + on top. Right: current source 8 A pointing up. All share the top and bottom wires; i_b is the current in the top wire between the middle and right branches, pointing right", "parts": [["V", 0, 0, 0, 2.2, "v_g", {"side": "l"}], ["VD", 1.6, 0, 1.6, 2.2, "2.5i_b"], ["I", 3.6, 2.2, 3.6, 0, "8 A"], ["w", 0, 0, 3.6, 0], ["w", 0, 2.2, 3.6, 2.2], ["dot", 1.6, 0], ["dot", 1.6, 2.2], ["arr", 2.2, -0.3, 3.0, -0.3, "i_b", "a"]]})}`,
  input: {kind: "num", accept: [-20.0], unit: "V", label: "v<sub>g</sub>"},
  steps: [
   [`KCL at the top-right node`, `The 8 A source pushes current up the right branch; it can only leave along the top wire.`,
    `<p>The current in the top wire flows left, opposite the i<sub>b</sub> arrow: i<sub>b</sub> = −8 A</p>`],
   [`Value of the dependent source`, `v = 2.5 i<sub>b</sub>.`,
    `<p>v = 2.5(−8) = −20 V</p>`],
   [`Parallel voltage sources must agree`, `Same nodes, same polarity: equal voltages (KVL).`,
    `<p><b>v<sub>g</sub> = −20 V</b></p>`]
  ],
  answer: `<b>v<sub>g</sub> = −20 V</b>`
 },
 {
  variantOf: "L02-11",
  question: `<p>With v<sub>g</sub> chosen so that the interconnection is valid, find the power <b>absorbed</b> by the 5 A current source (negative if it delivers).</p>${ENES205.ckt({"w": 3.6, "h": 2.2, "alt": "Left: voltage source v_g, + on top. Middle: dependent voltage source 4 i_b, + on top. Right: current source 5 A pointing up. All share the top and bottom wires; i_b is the current in the top wire between the middle and right branches, pointing right", "parts": [["V", 0, 0, 0, 2.2, "v_g", {"side": "l"}], ["VD", 1.6, 0, 1.6, 2.2, "4i_b"], ["I", 3.6, 2.2, 3.6, 0, "5 A"], ["w", 0, 0, 3.6, 0], ["w", 0, 2.2, 3.6, 2.2], ["dot", 1.6, 0], ["dot", 1.6, 2.2], ["arr", 2.2, -0.3, 3.0, -0.3, "i_b", "a"]]})}`,
  input: {kind: "num", accept: [100.0], unit: "W", label: "Power absorbed by the current source"},
  steps: [
   [`Voltage across the current source`, `All three sources share the top and bottom nodes.`,
    `<p>i<sub>b</sub> = −5 A, so the common voltage (+ on top) is 4(−5) = −20 V</p>`],
   [`Sign convention`, `The source current flows up through it, entering its bottom (−) terminal.`,
    `<p>p = −vi</p>`],
   [`Substitute`, `Keep the sign of v.`,
    `<p>p = −(−20)(5) = <b>+100 W</b>: this current source absorbs power.</p>`]
  ],
  answer: `<b>100 W absorbed</b>`
 },
 {
  variantOf: "L02-12",
  question: `<p>v<sub>g</sub> = 15 V and i<sub>g</sub> = 2.5 mA. Find R.</p>${ENES205.ckt({"w": 3, "h": 2.2, "alt": "Source v_g = 15 V driving a resistor R; i_g leaves the source + terminal and flows into the top of R", "parts": [["V", 0, 0, 0, 2.2, "15 V", {"side": "l"}], ["w", 0, 0, 2.4, 0], ["R", 2.4, 0, 2.4, 2.2, "R"], ["w", 0, 2.2, 2.4, 2.2], ["arr", 0.7, -0.3, 1.7, -0.3, "2.5 mA", "a"]]})}`,
  input: {kind: "num", accept: [6.0], unit: "kΩ", label: "R"},
  steps: [
   [`Ohm's law`, `R has the source voltage across it and i<sub>g</sub> enters its + end.`,
    `<p>R = 15 / 0.0025 = <b>6 kΩ</b></p>`],
   [`Power check`, `p = i²R = vi.`,
    `<p>p<sub>R</sub> = (0.0025)²(6000) = 37.5 mW, all supplied by the source.</p>`]
  ],
  answer: `<b>R = 6 kΩ</b> (absorbing 37.5 mW)`
 },
 {
  variantOf: "L02-13",
  question: `<p>i<sub>g</sub> = 20 mA and the source power is p<sub>g</sub> = −0.6 W. Find R.</p>${ENES205.ckt({"w": 3, "h": 2.2, "alt": "Source v_g = None driving a resistor R; i_g leaves the source + terminal and flows into the top of R", "parts": [["V", 0, 0, 0, 2.2, "v_g", {"side": "l"}], ["w", 0, 0, 2.4, 0], ["R", 2.4, 0, 2.4, 2.2, "R"], ["w", 0, 2.2, 2.4, 2.2], ["arr", 0.7, -0.3, 1.7, -0.3, "i_g", "a"]]})}`,
  input: {kind: "num", accept: [1500.0], unit: "Ω", label: "R"},
  steps: [
   [`Sign convention for the source`, `i<sub>g</sub> leaves the source's + terminal.`,
    `<p>p<sub>g</sub> = −v<sub>g</sub>i<sub>g</sub></p>`],
   [`Source voltage`, `Solve for v<sub>g</sub>.`,
    `<p>v<sub>g</sub> = −p<sub>g</sub>/i<sub>g</sub> = −(−0.6)/0.02 = 30 V</p>`],
   [`Ohm's law`, `R carries i<sub>g</sub> with v<sub>g</sub> across it.`,
    `<p>R = 30/0.02 = <b>1500 Ω</b>; p<sub>R</sub> = 0.6 W = −p<sub>g</sub> ✔</p>`]
  ],
  answer: `<b>R = 1500 Ω</b>`
 },
 {
  variantOf: "L02-14",
  question: `<p>For the resistor shown, v = 10 V and R = 4 Ω. Find i (mind the reference directions).</p>${ENES205.elem({"name": "R", "v": "10 V", "i": "i", "iDown": false})}`,
  input: {kind: "num", accept: [-2.5], unit: "A", label: "i"},
  steps: [
   [`Compare the references`, `Does the i arrow enter the + terminal?`,
    `<p>The arrow points up into the − terminal, so Ohm's law takes a minus sign: v = −iR.</p>`],
   [`Solve`, `i = −v/R.`,
    `<p>i = −10/4 = <b>−2.5 A</b></p>`],
   [`Interpret`, `A negative answer means the actual current is opposite the arrow.`,
    `<p>2.5 A actually flows down, into the + terminal; the resistor absorbs i²R = 25 W.</p>`]
  ],
  answer: `<b>i = −2.5 A</b>`
 },
 {
  variantOf: "L02-15",
  question: `<p>Find the conductance of the resistor, then the current i.</p>${ENES205.ckt({"w": 3, "h": 2.2, "alt": "9 V source across a 400 Ω resistor carrying current i", "parts": [["V", 0, 0, 0, 2.2, "9 V", {"side": "l"}], ["w", 0, 0, 2.4, 0], ["R", 2.4, 0, 2.4, 2.2, "400 Ω"], ["w", 0, 2.2, 2.4, 2.2], ["arr", 2.75, 0.5, 2.75, 1.0, "i", "r"]]})}<p>Give i.</p>`,
  input: {kind: "num", accept: [22.5], unit: "mA", label: "i"},
  steps: [
   [`Conductance`, `G = 1/R, in siemens.`,
    `<p>G = 1/400 = 2.5 mS</p>`],
   [`Current`, `i = Gv.`,
    `<p>i = (0.0025)(9) = <b>22.5 mA</b></p>`]
  ],
  answer: `<b>G = 2.5 mS, i = 22.5 mA</b>`
 },
 {
  variantOf: "L02-16",
  question: `<p>A resistor absorbs 0.36 W with 12 V across it. Find R.</p>${ENES205.ckt({"w": 3, "h": 2.2, "alt": "12 V source across a resistor R that absorbs 0.36 W", "parts": [["V", 0, 0, 0, 2.2, "12 V", {"side": "l"}], ["w", 0, 0, 2.4, 0], ["R", 2.4, 0, 2.4, 2.2, "R, 0.36 W"], ["w", 0, 2.2, 2.4, 2.2]]})}`,
  input: {kind: "num", accept: [400.0], unit: "Ω", label: "R"},
  steps: [
   [`Pick the power formula`, `You know v and p: use p = v²/R.`,
    `<p>R = v²/p</p>`],
   [`Solve`, `Square first.`,
    `<p>R = 144/0.36 = <b>400 Ω</b>, and i = v/R = 30 mA</p>`]
  ],
  answer: `<b>R = 400 Ω</b>`
 },
 {
  variantOf: "L02-17",
  question: `<p>Use KVL to find v<sub>x</sub>.</p>${ENES205.ckt({"w": 2.6, "h": 2.4, "alt": "One loop of four elements. Top: A = 12 V, + on the left. Right side: B = v_x, + at the top. Bottom: C = −5 V, + on the right. Left side: D = 4 V, + at the top", "parts": [["Z", 0, 0, 2.6, 0, "", {"inside": "A"}], ["Z", 2.6, 0, 2.6, 2.4, "", {"inside": "B"}], ["Z", 2.6, 2.4, 0, 2.4, "", {"inside": "C"}], ["Z", 0, 2.4, 0, 0, "", {"inside": "D"}], ["pm", 0.75, -0.35, 1.85, -0.35, "12 V"], ["pm", 2.95, 0.7, 2.95, 1.7, "v_x"], ["pm", 1.85, 2.75, 0.75, 2.75, "−5 V"], ["pm", -0.75, 0.7, -0.75, 1.7, ""], ["t", -0.55, 1.2, "4 V", "s"]], "x0": -0.9})}`,
  input: {kind: "num", accept: [-3.0], unit: "V", label: "v<sub>x</sub>"},
  steps: [
   [`Walk clockwise from the top-left corner`, `Write +v when you enter an element at its + mark, −v at its − mark.`,
    `<p>A: enter at + → +(12); B: enter at + → +v<sub>x</sub>; C: enter at + → +(−5); D: enter at − → −(4)</p>`],
   [`Sum to zero`, `Σv = 0 around the loop.`,
    `<p>12 + v<sub>x</sub> + (−5) − 4 = 0 ⇒ <b>v<sub>x</sub> = −3 V</b></p>`]
  ],
  answer: `<b>v<sub>x</sub> = −3 V</b>`
 },
 {
  variantOf: "L02-18",
  question: `<p>How many <b>independent</b> KCL equations can you write for this circuit?</p>${ENES205.ckt({"w": 5, "h": 2.4, "alt": "Ladder: source on the left wired directly to node b, a resistor from node 1 to the bottom, a series resistor to node 2, two resistors in parallel from node 2 to the bottom; the bottom rail is one node", "parts": [["V", 0, 2.4, 0, 0, "v_s", {"side": "l"}], ["w", 0, 0, 1.8, 0], ["dot", 1.8, 0], ["R", 1.8, 0, 1.8, 2.4, "R_2", {"side": "l"}], ["R", 1.8, 0, 3.6, 0, "R_3"], ["dot", 3.6, 0], ["R", 3.6, 0, 3.6, 2.4, "R_4", {"side": "l"}], ["w", 3.6, 0, 5, 0], ["R", 5, 0, 5, 2.4, "R_5"], ["w", 0, 2.4, 5, 2.4], ["dot", 1.8, 2.4], ["dot", 3.6, 2.4], ["t", 1.8, -0.4, "b"], ["t", 3.6, -0.4, "c"], ["t", 2.7, 2.75, "d"]]})}`,
  choices: [`3`, `2`, `1`, `4`],
  correct: ["B"],
  steps: [
   [`Count the nodes`, `A node is a point where two or more elements connect; a wire with no element on it is part of one node.`,
    `<p>The source top and b are joined by a bare wire, so they are one node; with c and the whole bottom rail d there are 3 nodes.</p>`],
   [`Apply the n − 1 rule`, `The KCL equation at the last node is the sum of the others.`,
    `<p>n = 3 ⇒ <b>2</b> independent KCL equations</p>`]
  ],
  answer: `<b>2</b>`
 },
 {
  variantOf: "L02-19",
  question: `<p>Find i<sub>o</sub>.</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "60 V source, + on top, in series with 4 Ω (current i_o, to the right) to node b; 12 Ω from node b down to the bottom rail; a 3 A current source pointing up from the bottom rail into node b", "parts": [["V", 0, 0, 0, 2.4, "60 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "4 Ω"], ["dot", 2.2, 0], ["t", 2.2, -0.45, "b"], ["R", 2.2, 0, 2.2, 2.4, "12 Ω", {"side": "l"}], ["w", 2.2, 0, 4.4, 0], ["I", 4.4, 2.4, 4.4, 0, "3 A"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 2.4], ["arr", 0.5, 0.35, 1.3, 0.35, "i_o", "b"]]})}`,
  input: {kind: "num", accept: [1.5], unit: "A", label: "i<sub>o</sub>"},
  steps: [
   [`KCL at b`, `Both i<sub>o</sub> and the 3 A flow into b; they leave through the 12 Ω.`,
    `<p>i<sub>12</sub> = i<sub>o</sub> + 3</p>`],
   [`KVL, left loop`, `Source rise = drops on the two resistors.`,
    `<p>−60 + 4i<sub>o</sub> + 12(i<sub>o</sub> + 3) = 0</p>`],
   [`Solve`, `Collect i<sub>o</sub>.`,
    `<p>16i<sub>o</sub> = 24 ⇒ <b>i<sub>o</sub> = 1.5 A</b></p>`]
  ],
  answer: `<b>i<sub>o</sub> = 1.5 A</b>`
 },
 {
  variantOf: "L02-20",
  question: `<p>How much power does the 2 A source <b>deliver</b>?</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "120 V source, + on top, in series with 10 Ω (current i_o, to the right) to node b; 30 Ω from node b down to the bottom rail; a 2 A current source pointing up from the bottom rail into node b", "parts": [["V", 0, 0, 0, 2.4, "120 V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "10 Ω"], ["dot", 2.2, 0], ["t", 2.2, -0.45, "b"], ["R", 2.2, 0, 2.2, 2.4, "30 Ω", {"side": "l"}], ["w", 2.2, 0, 4.4, 0], ["I", 4.4, 2.4, 4.4, 0, "2 A"], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 2.4], ["arr", 0.5, 0.35, 1.3, 0.35, "i_o", "b"]]})}`,
  input: {kind: "num", accept: [210.0], unit: "W", label: "Power delivered"},
  steps: [
   [`Solve the circuit`, `KCL at b, KVL around the left loop.`,
    `<p>i<sub>o</sub> = (120 − 30·2)/40 = 1.5 A, so the 30 Ω carries 3.5 A</p>`],
   [`Voltage across the current source`, `KVL around the right loop: it has the same voltage as the resistor.`,
    `<p>v = 30 × 3.5 = 105 V (+ on top)</p>`],
   [`Power`, `The source current leaves its + terminal: p = −vi.`,
    `<p>p = −(105)(2) = −210 W ⇒ <b>delivers 210 W</b></p>`],
   [`Check the balance`, `Delivered = absorbed.`,
    `<p>Sources deliver 180 + 210 = 390 W; resistors absorb 22.5 + 368 = 390 W ✔</p>`]
  ],
  answer: `<b>210 W delivered</b>`
 },
 {
  variantOf: "L02-21",
  question: `<p>Which elements <b>deliver</b> power? Select all that apply.</p>${ENES205.ckt({"w": 4.4, "h": 2.4, "alt": "Series loop: 12 V source (+ on top) on the left, 2 kΩ along the top, a dependent voltage source 1000 i on the right side with its + terminal at the bottom, 3 kΩ along the bottom; i flows clockwise", "parts": [["V", 0, 0, 0, 2.4, "12 V", {"side": "l"}], ["R", 0, 0, 4.4, 0, "2 kΩ"], ["VD", 4.4, 2.4, 4.4, 0, "1000 i"], ["R", 4.4, 2.4, 0, 2.4, "3 kΩ", {"side": "b"}], ["arr", 1.6, 0.4, 2.6, 0.4, "i", "b"]]})}`,
  multi: true,
  choices: [`12 V source`, `2 kΩ`, `Dependent source`, `3 kΩ`],
  correct: ["A", "C"],
  steps: [
   [`KVL clockwise`, `Enter the dependent source at its − mark.`,
    `<p>−12 + 2000i − 1000i + 3000i = 0 ⇒ i = 12/4000 = 3 mA</p>`],
   [`Powers`, `Source: i leaves +, p = −vi. Dependent source: i enters −, p = −vi.`,
    `<p>12 V source: −36 mW<br>2 kΩ: 18 mW<br>Dependent source: −9 mW<br>3 kΩ: 27 mW</p>`],
   [`Balance`, `Σp = 0.`,
    `<p>−36 + 18 − 9 + 27 = 0 ✔</p>`]
  ],
  answer: `<b>12 V source and Dependent source</b> deliver`
 },
 {
  variantOf: "L02-22",
  question: `<p>How much power does the dependent source <b>deliver</b>?</p>${ENES205.ckt({"w": 7.3, "h": 2.4, "alt": "Left loop: 6 V source and 3 kΩ carrying i_Δ. Right loop: dependent current source 40 i_Δ pointing up, feeding 500 Ω with voltage v_o (+ on top); the loops share only the bottom wire", "parts": [["V", 0, 0, 0, 2.4, "6 V", {"side": "l"}], ["w", 0, 2.4, 1.8, 2.4], ["R", 0, 0, 1.8, 0, "3 kΩ"], ["w", 1.8, 0, 1.8, 2.4], ["arr", 0.5, 0.4, 1.3, 0.4, "i_Δ", "b"], ["w", 1.8, 2.4, 5.4, 2.4], ["ID", 3.4, 2.4, 3.4, 0, "40 i_Δ", {"side": "r"}], ["w", 3.4, 0, 5.4, 0], ["R", 5.4, 0, 5.4, 2.4, "500 Ω", {"side": "r"}], ["pm", 7.1, 0.7, 7.1, 1.7, "v_o"]]})}`,
  input: {kind: "num", accept: [3.2], unit: "W", label: "Power delivered by the dependent source"},
  steps: [
   [`Controlling current`, `Left loop KVL.`,
    `<p>i<sub>Δ</sub> = 6/3000 = 2 mA</p>`],
   [`Dependent source and v<sub>o</sub>`, `All of its current flows through the load resistor.`,
    `<p>i<sub>s</sub> = 40(0.002) = 80 mA, v<sub>o</sub> = 0.08 × 500 = 40 V</p>`],
   [`Power`, `Its current leaves the + end of v<sub>o</sub>: p = −v<sub>o</sub>i<sub>s</sub>.`,
    `<p>p = −(40)(0.08) = −3.2 W ⇒ <b>delivers 3.2 W</b>, far more than the 12 mW from the 6 V source.</p>`]
  ],
  answer: `<b>3.2 W delivered</b>`
 },
 {
  variantOf: "L02-23",
  question: `<p>The dependent source is i<sub>s</sub> = 0.05 v<sub>x</sub> (gain in A/V). Find v<sub>o</sub>.</p>${ENES205.ckt({"w": 7.3, "h": 2.4, "alt": "Left loop: 9 V source, 2 kΩ and 1 kΩ in series; v_x is across the 1 kΩ. Right loop: dependent current source 0.05 v_x pointing up, feeding 40 Ω with voltage v_o; the loops share only the bottom wire", "parts": [["V", 0, 0, 0, 2.4, "9 V", {"side": "l"}], ["w", 0, 2.4, 1.8, 2.4], ["R", 0, 0, 1.8, 0, "2 kΩ"], ["R", 1.8, 0, 1.8, 2.4, "1 kΩ", {"side": "l"}], ["pm", 2.15, 0.7, 2.15, 1.7, "v_x"], ["w", 1.8, 2.4, 5.4, 2.4], ["ID", 3.4, 2.4, 3.4, 0, "0.05 v_x", {"side": "r"}], ["w", 3.4, 0, 5.4, 0], ["R", 5.4, 0, 5.4, 2.4, "40 Ω", {"side": "r"}], ["pm", 7.1, 0.7, 7.1, 1.7, "v_o"]]})}`,
  input: {kind: "num", accept: [6.0], unit: "V", label: "v<sub>o</sub>"},
  steps: [
   [`Controlling voltage`, `The left loop is a voltage divider.`,
    `<p>v<sub>x</sub> = 1000/(2000 + 1000) × 9 = 3 V</p>`],
   [`Dependent source`, `i<sub>s</sub> = αv<sub>x</sub>.`,
    `<p>i<sub>s</sub> = 0.05 × 3 = 150 mA</p>`],
   [`Output`, `Ohm's law on the load.`,
    `<p>v<sub>o</sub> = 0.15 × 40 = <b>6 V</b></p>`]
  ],
  answer: `<b>v<sub>o</sub> = 6 V</b>`
 },
 {
  variantOf: "L02-24",
  question: `<p>How much power does the 5 kΩ resistor absorb?</p>${ENES205.ckt({"w": 3.2, "h": 2.4, "alt": "Series loop: 24 V source, then 2 kΩ, 5 kΩ, 1 kΩ", "parts": [["V", 0, 0, 0, 2.4, "24 V", {"side": "l"}], ["R", 0, 0, 3.2, 0, "2 kΩ"], ["R", 3.2, 0, 3.2, 2.4, "5 kΩ"], ["R", 3.2, 2.4, 0, 2.4, "1 kΩ", {"side": "b"}], ["arr", 1.1, 0.4, 2.1, 0.4, "i", "b"]]})}`,
  input: {kind: "num", accept: [45.0], unit: "mW", label: "Power in 5 kΩ"},
  steps: [
   [`One current everywhere`, `KCL: series elements share i. KVL: the drops add to the source.`,
    `<p>i = 24/8000 = 3 mA</p>`],
   [`Power in the resistor`, `p = i²R.`,
    `<p>p = (0.003)² × 5000 = <b>45 mW</b></p>`],
   [`Balance`, `The source delivers vi.`,
    `<p>18 + 45 + 9 = 72 mW = 24 × 3 mA ✔</p>`]
  ],
  answer: `<b>45 mW</b>`
 }
]);

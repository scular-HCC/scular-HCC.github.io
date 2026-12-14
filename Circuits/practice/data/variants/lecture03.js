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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  variantOf: "L03-9",
  question: `<p>Find R<sub>ab</sub>.</p>${ENES205.ckt({"w": 3.6, "h": 2.2, "alt": "From terminal a: 6 Ω along the top to a node; 40 Ω and 10 Ω both connect that node to a lower node; 4 Ω runs from the lower node back along the bottom to terminal b", "parts": [["term", 0, 0, "a", "l"], ["R", 0, 0, 2, 0, "6 Ω"], ["dot", 2, 0], ["R", 2, 0, 2, 2.2, "40 Ω", {"side": "l"}], ["w", 2, 0, 3.6, 0], ["R", 3.6, 0, 3.6, 2.2, "10 Ω"], ["w", 2, 2.2, 3.6, 2.2], ["dot", 2, 2.2], ["R", 2, 2.2, 0, 2.2, "4 Ω", {"side": "b"}], ["term", 0, 2.2, "b", "l"]]})}`,
  input: {kind: "num", accept: [18.0], unit: "Ω", label: "R<sub>ab</sub>"},
  steps: [
   [`Find the parallel pair`, `Parallel resistors connect the same two nodes.`,
    `<p>40 Ω and 10 Ω share both nodes: 40 ∥ 10 = 400/50 = 8 Ω</p>`],
   [`Series path`, `What is left carries one current from a to b.`,
    `<p>R<sub>ab</sub> = 6 + 8 + 4 = <b>18 Ω</b></p>`]
  ],
  answer: `<b>R<sub>ab</sub> = 18 Ω</b>`
 },
 {
  variantOf: "L03-10",
  question: `<p>Find R<sub>ab</sub>.</p>${ENES205.ckt({"w": 6.6, "h": 2.2, "alt": "5 resistors of 20 Ω each, all connected between the top rail (terminal a) and the bottom rail (terminal b)", "parts": [["term", 0, 0, "a", "l"], ["term", 0, 2.2, "b", "l"], ["w", 0, 0, 6.0, 0], ["w", 0, 2.2, 6.0, 2.2], ["R", 1.2, 0, 1.2, 2.2, "20 Ω"], ["dot", 1.2, 0], ["dot", 1.2, 2.2], ["R", 2.4, 0, 2.4, 2.2, "20 Ω"], ["dot", 2.4, 0], ["dot", 2.4, 2.2], ["R", 3.5999999999999996, 0, 3.5999999999999996, 2.2, "20 Ω"], ["dot", 3.5999999999999996, 0], ["dot", 3.5999999999999996, 2.2], ["R", 4.8, 0, 4.8, 2.2, "20 Ω"], ["dot", 4.8, 0], ["dot", 4.8, 2.2], ["R", 6.0, 0, 6.0, 2.2, "20 Ω"], ["dot", 6.0, 0], ["dot", 6.0, 2.2]]})}`,
  input: {kind: "num", accept: [4.0], unit: "Ω", label: "R<sub>ab</sub>"},
  steps: [
   [`Recognize the connection`, `Every resistor connects rail a to rail b: all in parallel.`,
    `<p>5 equal resistors in parallel</p>`],
   [`Conductances add`, `n equal resistors: R<sub>eq</sub> = R/n.`,
    `<p>R<sub>ab</sub> = 20/5 = <b>4 Ω</b></p>`]
  ],
  answer: `<b>R<sub>ab</sub> = 4 Ω</b>`
 },
 {
  variantOf: "L03-11",
  question: `<p>Find the equivalent resistance between terminals a and b.</p>${ENES205.ckt({"w": 4, "h": 2.2, "alt": "Terminal a, 5 Ω along the top to node x; 30 Ω from x down to node y; from x, 10 Ω along the top then 5 Ω down to the bottom wire, which joins node y; 7 Ω from y back to terminal b", "parts": [["term", 0, 0, "a", "l"], ["R", 0, 0, 2, 0, "5 Ω"], ["dot", 2, 0], ["R", 2, 0, 2, 2.2, "30 Ω", {"side": "l"}], ["R", 2, 0, 4, 0, "10 Ω"], ["R", 4, 0, 4, 2.2, "5 Ω"], ["w", 2, 2.2, 4, 2.2], ["dot", 2, 2.2], ["R", 2, 2.2, 0, 2.2, "7 Ω", {"side": "b"}], ["term", 0, 2.2, "b", "l"]]})}`,
  input: {kind: "num", accept: [22.0], unit: "Ω", label: "R<sub>ab</sub>"},
  steps: [
   [`Farthest from the terminals`, `10 Ω and 5 Ω carry the same current.`,
    `<p>Series: 10 + 5 = 15 Ω</p>`],
   [`Parallel with the middle resistor`, `Both connect node x to node y.`,
    `<p>30 ∥ 15 = 450/45 = 10 Ω</p>`],
   [`Series to the terminals`, `Add what remains.`,
    `<p>R<sub>ab</sub> = 5 + 10 + 7 = <b>22 Ω</b></p>`]
  ],
  answer: `<b>R<sub>ab</sub> = 22 Ω</b>`
 },
 {
  variantOf: "L03-12",
  question: `<p>Choose R<sub>2</sub> so that the unloaded divider gives v<sub>o</sub> = 5 V.</p>${ENES205.ckt({"w": 3.4, "h": 2.4, "alt": "Voltage divider: 15 V source, 10 kΩ on top, R_2 from the middle node to the bottom; v_o across the lower resistor", "parts": [["V", 0, 0, 0, 2.4, "15 V", {"side": "l"}], ["R", 0, 0, 2, 0, "10 kΩ"], ["dot", 2, 0], ["R", 2, 0, 2, 2.4, "R_2", {"side": "l"}], ["w", 0, 2.4, 2, 2.4], ["w", 2, 0, 3, 0], ["term", 3, 0, ""], ["w", 2, 2.4, 3, 2.4], ["term", 3, 2.4, ""], ["pm", 3, 0.7, 3, 1.7, "v_o"]]})}`,
  input: {kind: "num", accept: [5.0], unit: "kΩ", label: "R<sub>2</sub>"},
  steps: [
   [`Divider equation`, `v<sub>o</sub> = R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>) · v<sub>s</sub>.`,
    `<p>R<sub>2</sub>/(10 + R<sub>2</sub>) × 15 = 5</p>`],
   [`Solve`, `Multiply out.`,
    `<p>15R<sub>2</sub> = 5(10 + R<sub>2</sub>) ⇒ 10R<sub>2</sub> = 50 ⇒ <b>R<sub>2</sub> = 5 kΩ</b></p>`],
   [`Check`, `Each resistor's share is proportional to its resistance.`,
    `<p>5/15 × 15 = 5 V ✔</p>`]
  ],
  answer: `<b>R<sub>2</sub> = 5 kΩ</b>`
 },
 {
  variantOf: "L03-13",
  question: `<p>Unloaded, this divider gives 18 V. What load R<sub>L</sub> pulls v<sub>o</sub> down to 12 V?</p>${ENES205.ckt({"w": 4.6, "h": 2.4, "alt": "Voltage divider: 24 V source, 4 kΩ on top, 12 kΩ from the middle node to the bottom, load R_L across 12 kΩ; v_o across the lower resistor", "parts": [["V", 0, 0, 0, 2.4, "24 V", {"side": "l"}], ["R", 0, 0, 2, 0, "4 kΩ"], ["dot", 2, 0], ["R", 2, 0, 2, 2.4, "12 kΩ", {"side": "l"}], ["w", 0, 2.4, 2, 2.4], ["w", 2, 0, 3.4, 0], ["R", 3.4, 0, 3.4, 2.4, "R_L"], ["w", 2, 2.4, 3.4, 2.4], ["dot", 2, 2.4], ["pm", 4.4, 0.7, 4.4, 1.7, "v_o"]]})}`,
  input: {kind: "num", accept: [6.0], unit: "kΩ", label: "R<sub>L</sub>"},
  steps: [
   [`Lower half of the divider`, `The load is in parallel with the lower resistor; call the combination R<sub>p</sub>.`,
    `<p>R<sub>p</sub>/(4 + R<sub>p</sub>) × 24 = 12 ⇒ R<sub>p</sub> = 4·12/12 = 4 kΩ</p>`],
   [`Undo the parallel combination`, `1/R<sub>L</sub> = 1/R<sub>p</sub> − 1/R<sub>2</sub>.`,
    `<p>R<sub>L</sub> = 4·12/(12 − 4) = <b>6 kΩ</b></p>`],
   [`Interpret`, `A load comparable to R<sub>2</sub> loads the divider heavily.`,
    `<p>Check: 12 ∥ 6 = 4 kΩ ✔</p>`]
  ],
  answer: `<b>R<sub>L</sub> = 6 kΩ</b>`
 },
 {
  variantOf: "L03-14",
  question: `<p>Find i<sub>x</sub>.</p>${ENES205.ckt({"w": 4.5, "h": 2.2, "alt": "Current source 9 mA pointing up, feeding 3 kΩ, 6 kΩ in parallel; i_x is the current down through 6 kΩ; v across all of them", "parts": [["I", 0, 2.2, 0, 0, "9 mA", {"side": "l"}], ["R", 1.6, 0, 1.6, 2.2, "3 kΩ"], ["dot", 1.6, 0], ["dot", 1.6, 2.2], ["R", 3.2, 0, 3.2, 2.2, "6 kΩ"], ["dot", 3.2, 0], ["dot", 3.2, 2.2], ["arr", 2.85, 0.55, 2.85, 1.05, "i_x", "l"], ["w", 0, 0, 3.2, 0], ["w", 0, 2.2, 3.2, 2.2], ["pm", 4.300000000000001, 0.6, 4.300000000000001, 1.6, "v"]]})}`,
  input: {kind: "num", accept: [3.0], unit: "mA", label: "i<sub>x</sub>"},
  steps: [
   [`Current divider`, `For two resistors, the <i>other</i> resistor goes on top.`,
    `<p>i<sub>x</sub> = 3/(3 + 6) × 9</p>`],
   [`Evaluate`, `The smaller resistance takes the larger share.`,
    `<p>i<sub>x</sub> = <b>3 mA</b>; the other branch takes 6 mA</p>`]
  ],
  answer: `<b>i<sub>x</sub> = 3 mA</b>`
 },
 {
  variantOf: "L03-15",
  question: `<p>Find v (resistances in kΩ, current in mA).</p>${ENES205.ckt({"w": 6.1000000000000005, "h": 2.2, "alt": "Current source 12 mA pointing up, feeding 6 kΩ, 12 kΩ, 12 kΩ in parallel; v across all of them", "parts": [["I", 0, 2.2, 0, 0, "12 mA", {"side": "l"}], ["R", 1.6, 0, 1.6, 2.2, "6 kΩ"], ["dot", 1.6, 0], ["dot", 1.6, 2.2], ["R", 3.2, 0, 3.2, 2.2, "12 kΩ"], ["dot", 3.2, 0], ["dot", 3.2, 2.2], ["R", 4.800000000000001, 0, 4.800000000000001, 2.2, "12 kΩ"], ["dot", 4.800000000000001, 0], ["dot", 4.800000000000001, 2.2], ["w", 0, 0, 4.800000000000001, 0], ["w", 0, 2.2, 4.800000000000001, 2.2], ["pm", 5.9, 0.6, 5.9, 1.6, "v"]]})}`,
  input: {kind: "num", accept: [36.0], unit: "V", label: "v"},
  steps: [
   [`Conductances add`, `1/R<sub>eq</sub> = Σ 1/R.`,
    `<p>1/R<sub>eq</sub> = 1/6 + 1/12 + 1/12 ⇒ R<sub>eq</sub> = 3 kΩ</p>`],
   [`Voltage`, `kΩ × mA = V.`,
    `<p>v = 3 × 12 = <b>36 V</b></p>`],
   [`Branch currents`, `Each is v/R; they must add to the source.`,
    `<p>6 + 3 + 3 = 12 mA ✔</p>`]
  ],
  answer: `<b>v = 36 V</b>`
 },
 {
  variantOf: "L03-16",
  question: `<p>How much power does the source deliver?</p>${ENES205.ckt({"w": 5.2, "h": 2.4, "alt": "60 V source, 6 Ω along the top to node A; 24 Ω from A to the bottom rail; 4 Ω along the top from A to a second node; 12 Ω and 6 Ω in parallel from that node to the bottom rail", "parts": [["V", 0, 0, 0, 2.4, "60 V", {"side": "l"}], ["R", 0, 0, 1.8, 0, "6 Ω"], ["dot", 1.8, 0], ["t", 1.8, -0.45, "A"], ["R", 1.8, 0, 1.8, 2.4, "24 Ω", {"side": "l"}], ["R", 1.8, 0, 3.6, 0, "4 Ω"], ["dot", 3.6, 0], ["R", 3.6, 0, 3.6, 2.4, "12 Ω", {"side": "l"}], ["w", 3.6, 0, 5.0, 0], ["R", 5.0, 0, 5.0, 2.4, "6 Ω"], ["w", 0, 2.4, 5.0, 2.4], ["dot", 1.8, 2.4], ["dot", 3.6, 2.4]]})}`,
  input: {kind: "num", accept: [300.0], unit: "W", label: "Power delivered"},
  steps: [
   [`Reduce from the far end`, `Parallel, then series, then parallel.`,
    `<p>12 ∥ 6 = 4 Ω; 4 + 4 = 8 Ω; 24 ∥ 8 = 6 Ω</p>`],
   [`Source current`, `Add the series resistor.`,
    `<p>R<sub>eq</sub> = 6 + 6 = 12 Ω, i<sub>s</sub> = 60/12 = 5 A</p>`],
   [`Power`, `p = v<sub>s</sub> i<sub>s</sub> (delivered).`,
    `<p>p = 60 × 5 = <b>300 W</b>, which the five resistors absorb.</p>`]
  ],
  answer: `<b>300 W</b>`
 },
 {
  variantOf: "L03-17",
  question: `<p>A 50 mV, 1 mA movement is to read 100 mA at full scale. Find the shunt R<sub>A</sub>.</p>${ENES205.ckt({"w": 3, "h": 2.2, "alt": "Ammeter: a shunt resistor R_A in parallel with a 50 mV, 1 mA meter movement, between two terminals", "parts": [["term", 0, 0, "+", "l"], ["w", 0, 0, 0.8, 0], ["R", 0.8, 0, 2.6, 0, "R_A"], ["w", 2.6, 0, 3.2, 0], ["term", 3.2, 0, "−", "r"], ["w", 0.8, 0, 0.8, 1.4], ["G", 0.8, 1.4, 2.6, 1.4, "50 mV, 1 mA", {"side": "b"}], ["w", 2.6, 1.4, 2.6, 0], ["dot", 0.8, 0], ["dot", 2.6, 0]]})}`,
  input: {kind: "num", accept: [0.505051], unit: "Ω", label: "R<sub>A</sub>"},
  steps: [
   [`Split the full-scale current`, `At full scale the movement takes its rated current.`,
    `<p>Shunt current = 100 − 1 = 99 mA</p>`],
   [`Same voltage across both`, `The shunt is in parallel with the movement.`,
    `<p>R<sub>A</sub> = 50 mV / 99 mA = <b>0.5051 Ω</b></p>`],
   [`Meter resistance`, `R<sub>A</sub> ∥ R<sub>movement</sub> = full-scale V / full-scale I.`,
    `<p>50 mV / 100 mA = 0.5 Ω</p>`]
  ],
  answer: `<b>R<sub>A</sub> = 0.5051 Ω</b>`
 },
 {
  variantOf: "L03-18",
  question: `<p>The ammeter has an internal resistance of 500 mΩ. What does it read?</p>${ENES205.ckt({"w": 3.4, "h": 2.2, "alt": "0.5 V source in series with 20 Ω and an ammeter whose resistance is 500 mΩ", "parts": [["V", 0, 0, 0, 2.2, "0.5 V", {"side": "l"}], ["R", 0, 0, 3, 0, "20 Ω"], ["AM", 3, 0, 3, 2.2, "R_m = 500 mΩ"], ["w", 0, 2.2, 3, 2.2]]})}`,
  input: {kind: "num", accept: [24.3902], unit: "mA", label: "Reading"},
  steps: [
   [`True current`, `Without the meter (ideal ammeter = short).`,
    `<p>i = 0.5/20 = 25 mA</p>`],
   [`With the meter`, `The meter adds its resistance in series.`,
    `<p>i = 0.5/(20 + 0.5) = <b>24.4 mA</b></p>`],
   [`Error`, `Compare.`,
    `<p>2.4% low</p>`]
  ],
  answer: `<b>24.4 mA</b> (true value 25 mA)`
 },
 {
  variantOf: "L03-19",
  question: `<p>What does the voltmeter read?</p>${ENES205.ckt({"w": 4.6, "h": 2.4, "alt": "12 V source with two 10 kΩ resistors in series; a voltmeter with internal resistance 20 kΩ measures the voltage across the lower resistor", "parts": [["V", 0, 0, 0, 2.4, "12 V", {"side": "l"}], ["R", 0, 0, 2, 0, "10 kΩ"], ["dot", 2, 0], ["R", 2, 0, 2, 2.4, "10 kΩ", {"side": "l"}], ["w", 0, 2.4, 2, 2.4], ["w", 2, 0, 3.4, 0], ["VM", 3.4, 0, 3.4, 2.4, "20 kΩ"], ["w", 2, 2.4, 3.4, 2.4], ["dot", 2, 2.4]]})}`,
  input: {kind: "num", accept: [4.8], unit: "V", label: "Reading"},
  steps: [
   [`True value`, `An ideal voltmeter is an open circuit.`,
    `<p>v = 12/2 = 6 V</p>`],
   [`The meter is in parallel with the lower resistor`, `Combine first, then divide.`,
    `<p>10 ∥ 20 = 6.67 kΩ</p>`],
   [`Reading`, `Voltage divider.`,
    `<p>v = 6.67/(10 + 6.67) × 12 = <b>4.8 V</b>, 20% low</p>`]
  ],
  answer: `<b>4.8 V</b>`
 },
 {
  variantOf: "L03-20",
  question: `<p>A 50 mV, 1 mA movement is to read 50 V at full scale. Find the series resistor R<sub>v</sub>.</p>${ENES205.ckt({"w": 4.2, "h": 1, "alt": "Voltmeter: a series resistor R_v and a 50 mV, 1 mA meter movement between two terminals", "parts": [["term", 0, 0, "+", "l"], ["R", 0, 0, 1.8, 0, "R_v"], ["G", 1.8, 0, 3.6, 0, "50 mV, 1 mA"], ["term", 4.2, 0, "−", "r"], ["w", 3.6, 0, 4.2, 0]], "y0": -0.6})}`,
  input: {kind: "num", accept: [49950.0], unit: "Ω", label: "R<sub>v</sub>"},
  steps: [
   [`Total meter resistance`, `At full scale the movement carries its rated current.`,
    `<p>R<sub>v</sub> + R<sub>m</sub> = 50 V / 1 mA = 50000 Ω</p>`],
   [`Movement resistance`, `R<sub>m</sub> = rated V / rated I.`,
    `<p>R<sub>m</sub> = 50 mV / 1 mA = 50 Ω</p>`],
   [`Series resistor`, `Subtract.`,
    `<p>R<sub>v</sub> = 50000 − 50 = <b>49950 Ω</b></p>`]
  ],
  answer: `<b>R<sub>v</sub> = 49950 Ω</b>`
 },
 {
  variantOf: "L03-21",
  question: `<p>To what value must R<sub>3</sub> be set for the bridge to balance (i<sub>G</sub> = 0)?</p>${ENES205.ckt({"w": 4, "h": 3, "alt": "Wheatstone bridge: source v on the left; left arm R_1 = 100 Ω on top and adjustable R_3 below; right arm R_2 = 1 kΩ on top and R_x = 4.7 kΩ below; galvanometer G between the two midpoints", "parts": [["V", 0, 0, 0, 3, "v", {"side": "l"}], ["w", 0, 0, 4.2, 0], ["w", 0, 3, 4.2, 3], ["R", 1.2, 0, 1.2, 1.5, "R_1 = 100 Ω", {"side": "r"}], ["R", 1.2, 1.5, 1.2, 3, "R_3", {"side": "r"}], ["R", 4.2, 0, 4.2, 1.5, "R_2 = 1 kΩ"], ["R", 4.2, 1.5, 4.2, 3, "R_x = 4.7 kΩ"], ["G", 1.2, 1.5, 4.2, 1.5, ""], ["dot", 1.2, 0], ["dot", 1.2, 3], ["dot", 1.2, 1.5], ["dot", 4.2, 1.5]]})}`,
  input: {kind: "num", accept: [470.0], unit: "Ω", label: "R<sub>3</sub>"},
  steps: [
   [`Balance condition`, `No current and no voltage across G.`,
    `<p>R<sub>x</sub> = (R<sub>2</sub>/R<sub>1</sub>) R<sub>3</sub></p>`],
   [`Solve for R<sub>3</sub>`, `Rearrange.`,
    `<p>R<sub>3</sub> = R<sub>1</sub>R<sub>x</sub>/R<sub>2</sub> = 100·4700/1000 = <b>470 Ω</b></p>`]
  ],
  answer: `<b>R<sub>3</sub> = 470 Ω</b>`
 },
 {
  variantOf: "L03-22",
  question: `<p>Convert the Δ to an equivalent Y. Find the Y resistor connected to node <b>a</b>.</p>${ENES205.ckt({"w": 3.4, "h": 2.6, "alt": "Δ network: R_ab = 20 Ω between nodes a and b, R_bc = 50 Ω between b and c, R_ca = 30 Ω between c and a", "parts": [["R", 0, 0, 3.4, 0, "20 Ω"], ["R", 3.4, 0, 1.7, 2.6, "50 Ω", {"side": "r"}], ["R", 1.7, 2.6, 0, 0, "30 Ω", {"side": "l"}], ["term", 0, 0, "a", "l"], ["term", 3.4, 0, "b", "r"], ["term", 1.7, 2.6, "c", "b"]], "y0": -0.2})}`,
  input: {kind: "num", accept: [6.0], unit: "Ω", label: "Y resistor at a"},
  steps: [
   [`Δ → Y rule`, `Each Y resistor = product of the two Δ resistors touching that node ÷ sum of all three.`,
    `<p>Σ = 20 + 50 + 30 = 100 Ω</p>`],
   [`Node a`, `R<sub>ab</sub> and R<sub>ca</sub> touch node a.`,
    `<p>R<sub>a</sub> = 20·30/100 = <b>6 Ω</b></p>`],
   [`The other two`, `Same rule.`,
    `<p>R<sub>b</sub> = 20·50/100 = 10 Ω, R<sub>c</sub> = 50·30/100 = 15 Ω</p>`]
  ],
  answer: `<b>6 Ω</b>`
 },
 {
  variantOf: "L03-23",
  question: `<p>Convert the Y to an equivalent Δ. Find the Δ resistor R<sub>ab</sub> between nodes a and b.</p>${ENES205.ckt({"w": 3.4, "h": 2.6, "alt": "Y network: R_1 = 20 Ω from node a to the centre, R_2 = 20 Ω from b to the centre, R_3 = 20 Ω from c to the centre", "parts": [["R", 0, 0, 1.7, 1.1, "20 Ω", {"side": "l"}], ["R", 3.4, 0, 1.7, 1.1, "20 Ω", {"side": "r"}], ["R", 1.7, 1.1, 1.7, 2.6, "20 Ω", {"side": "r"}], ["dot", 1.7, 1.1], ["term", 0, 0, "a", "l"], ["term", 3.4, 0, "b", "r"], ["term", 1.7, 2.6, "c", "b"]], "y0": -0.2})}`,
  input: {kind: "num", accept: [60.0], unit: "Ω", label: "R<sub>ab</sub>"},
  steps: [
   [`Sum of products`, `Multiply the Y resistors in pairs and add.`,
    `<p>20·20 + 20·20 + 20·20 = 1200 Ω²</p>`],
   [`Divide by the opposite Y resistor`, `The Y resistor not touching a or b is R<sub>3</sub> (at c).`,
    `<p>R<sub>ab</sub> = 1200/20 = <b>60 Ω</b></p>`],
   [`Shortcut`, `Equal resistors: R<sub>Δ</sub> = 3R<sub>Y</sub>.`,
    `<p>3 × 20 = 60 Ω ✔</p>`]
  ],
  answer: `<b>R<sub>ab</sub> = 60 Ω</b>`
 },
 {
  variantOf: "L03-24",
  question: `<p>How is an ideal <b>voltmeter</b> connected, and what does it look like to the rest of the circuit?</p>${ENES205.ckt({"w": 4.6, "h": 2.4, "alt": "Source v_s in series with R_1 and an ammeter A, then R_2 to the bottom rail; a voltmeter V is connected across R_2", "parts": [["V", 0, 0, 0, 2.4, "v_s", {"side": "l"}], ["R", 0, 0, 1.6, 0, "R_1"], ["AM", 1.6, 0, 3, 0, ""], ["dot", 3, 0], ["R", 3, 0, 3, 2.4, "R_2", {"side": "l"}], ["w", 0, 2.4, 3, 2.4], ["w", 3, 0, 4.4, 0], ["VM", 4.4, 0, 4.4, 2.4, ""], ["w", 3, 2.4, 4.4, 2.4], ["dot", 3, 2.4]]})}`,
  choices: [`In series; it looks like a short circuit (0 Ω)`, `In parallel; it looks like an open circuit (∞ Ω)`, `In series; it looks like an open circuit (∞ Ω)`, `In parallel; it looks like a short circuit (0 Ω)`],
  correct: ["B"],
  steps: [
   [`Where it goes`, `An ammeter must carry the current it measures; a voltmeter must see the voltage it measures.`,
    `<p>The voltmeter is in parallel with R<sub>2</sub>.</p>`],
   [`Why ideal means invisible`, `It must not change what it measures.`,
    `<p>In parallel, any finite resistance would draw current and load the circuit: an ideal voltmeter has infinite resistance, an open circuit.</p>`]
  ],
  answer: `<b>In parallel; it looks like an open circuit (∞ Ω)</b>`
 }
]);

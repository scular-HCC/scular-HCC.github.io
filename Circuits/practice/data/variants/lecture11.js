/* Lecture 11: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(11, [
 {
  variantOf: "L11-1",
  question: `<p>The load voltage is 400 V (rms). Load 1 absorbs 12.5 kVA at 0.6 pf lagging; Load 2 is a 16.5 kW heater (unity pf). Find the line loss (average power in the line).</p>${ENES205.figs.twoLoads("400 V", "0.04 + j0.15 Ω", "12.5 kVA, 0.6 lag", "16.5 kW, pf 1")}`,
  input: { kind: "num", accept: [169], unit: "W", label: "P<sub>line</sub>" },
  steps: [
   [`Each load's S`, `P = |S| pf, Q = |S| sin θ.`, `<p>S<sub>1</sub> = 7.5 + j10 kVA, &nbsp; S<sub>2</sub> = 16.5 + j0 kVA</p>`],
   [`Total and current`, `Powers add; |I| = |S|/V.`, `<p>S = 24 + j10 = 26 kVA, &nbsp; |I| = 26 000/400 = 65 A</p>`],
   [`Line loss`, `|I|<sup>2</sup>R<sub>line</sub>.`, `<p>P<sub>line</sub> = 65<sup>2</sup>(0.04) = <b>169 W</b></p>`]
  ],
  answer: `<b>P<sub>line</sub> = 169 W</b>`
 },
 {
  variantOf: "L11-2",
  question: `<p>The combined loads of the previous problem (24 + j10 kVA at 400 V rms, 60 Hz) get a parallel capacitor C that raises the power factor to 1. Find C.</p>${ENES205.figs.twoLoads("400 V", null, "12.5 kVA, 0.6 lag", "16.5 kW, pf 1", true)}`,
  input: { kind: "num", accept: [165.8], unit: "µF", label: "C" },
  steps: [
   [`Reactive power needed`, `Unity pf ⇒ Q<sub>total</sub> = 0.`, `<p>Q<sub>C</sub> = −10 kvar</p>`],
   [`Capacitance`, `|Q<sub>C</sub>| = ωCV<sup>2</sup>.`, `<p>C = 10 000/(377 × 400<sup>2</sup>) = <b>166 µF</b></p>`],
   [`Benefit`, `New current.`, `<p>|I| = 24 000/400 = 60 A (was 65 A)</p>`]
  ],
  answer: `<b>C ≈ 166 µF</b>`
 },
 {
  variantOf: "L11-3",
  question: `<p>For the same loads (24 + j10 kVA at 400 V rms, 60 Hz), what parallel capacitor C raises the pf to 0.95 lagging instead?</p>${ENES205.figs.twoLoads("400 V", null, "12.5 kVA, 0.6 lag", "16.5 kW, pf 1", true)}`,
  input: { kind: "num", accept: [35.01], unit: "µF", label: "C" },
  steps: [
   [`Target Q`, `θ = cos<sup>−1</sup> 0.95; Q<sub>new</sub> = P tan θ.`, `<p>θ = 18.19°, &nbsp; Q<sub>new</sub> = 24 tan 18.19° = 7.89 kvar</p>`],
   [`Capacitor's share`, `Q<sub>C</sub> = Q<sub>new</sub> − Q<sub>old</sub>.`, `<p>Q<sub>C</sub> = 7.89 − 10 = −2.11 kvar</p>`],
   [`Capacitance`, `C = |Q<sub>C</sub>|/(ωV<sup>2</sup>).`, `<p>C = 2112/(377 × 160 000) = <b>35.0 µF</b></p>`]
  ],
  answer: `<b>C ≈ 35.0 µF</b>`
 },
 {
  variantOf: "L11-4",
  question: `<p>The source is rms. Find the maximum average power that a load Z<sub>L</sub> at a–b can absorb.</p>${ENES205.figs.acThev("100∠0° V", "20 Ω", "j20 Ω", "?")}`,
  input: { kind: "num", accept: [125], unit: "W", label: "P<sub>max</sub>" },
  steps: [
   [`Thévenin equivalent`, `Divider and 20 ∥ j20.`, `<p>V<sub>Th</sub> = 50 + j50 = 70.7∠45° V, &nbsp; Z<sub>Th</sub> = 10 + j10 Ω</p>`],
   [`Conjugate match`, `Z<sub>L</sub> = Z<sub>Th</sub>*.`, `<p>Z<sub>L</sub> = 10 − j10 Ω</p>`],
   [`Maximum power`, `P<sub>max</sub> = |V<sub>Th</sub>|<sup>2</sup>/(4R<sub>Th</sub>).`, `<p>P<sub>max</sub> = 5000/40 = <b>125 W</b></p>`]
  ],
  answer: `<b>P<sub>max</sub> = 125 W</b>`
 },
 {
  variantOf: "L11-5",
  question: `<p>Same network as the previous problem (V<sub>Th</sub> = 70.7∠45° V rms, Z<sub>Th</sub> = 10 + j10 Ω), but the load must be a pure resistance R<sub>L</sub>. How much average power can it absorb at best?</p>${ENES205.figs.acThev("100∠0° V", "20 Ω", "j20 Ω", "R_L")}`,
  input: { kind: "num", accept: [103.6], unit: "W", label: "P" },
  steps: [
   [`Best resistor`, `R<sub>L</sub> = |Z<sub>Th</sub>|.`, `<p>R<sub>L</sub> = |10 + j10| = 14.1 Ω</p>`],
   [`Current`, `|I| = |V<sub>Th</sub>|/|Z<sub>Th</sub> + R<sub>L</sub>|.`, `<p>|24.1 + j10| = 26.1 Ω, &nbsp; |I| = 70.7/26.1 = 2.71 A</p>`],
   [`Power`, `|I|<sup>2</sup>R<sub>L</sub>.`, `<p>P = 2.71<sup>2</sup> × 14.1 = <b>103.6 W</b>, 83% of the 125 W conjugate match</p>`]
  ],
  answer: `<b>P ≈ 103.6 W</b> at R<sub>L</sub> ≈ 14.1 Ω`
 },
 {
  variantOf: "L11-6",
  question: `<p>The amplifier has V<sub>Th</sub> = 40 V (rms) and R<sub>Th</sub> = 2 kΩ. Choose the ideal transformer's ratio to match it to the 8 Ω speaker, and find the power delivered to the speaker.</p>${ENES205.figs.match("40 V rms", "2 kΩ", "8 Ω")}`,
  input: { kind: "num", accept: [200], unit: "mW", label: "P" },
  steps: [
   [`Turns ratio`, `(N<sub>1</sub>/N<sub>2</sub>)<sup>2</sup>R<sub>L</sub> = R<sub>Th</sub>.`, `<p>N<sub>1</sub>/N<sub>2</sub> = √(2000/8) = √250 ≈ 15.8</p>`],
   [`Matched power`, `P = V<sub>Th</sub><sup>2</sup>/(4R<sub>Th</sub>).`, `<p>P = 1600/8000 = 0.2 W = <b>200 mW</b></p>`]
  ],
  answer: `<b>P = 200 mW</b> (ratio ≈ 15.8 : 1)`
 },
 {
  variantOf: "L11-7",
  question: `<p>Which statements are true? Select all that apply.</p>`,
  multi: true,
  choices: [`Loads of 3 + j4 kVA and 9 − j4 kVA together draw 12 kVA.`,
            `Adding a parallel capacitor changes the real power the load absorbs.`,
            `For the most power into a purely resistive load, choose R<sub>L</sub> = |Z<sub>Th</sub>|.`,
            `Under conjugate matching the source delivers power at 100% efficiency.`,
            `Correcting the power factor reduces the line current for the same real power.`],
  correct: ["A", "C", "E"],
  steps: [
   [`Adding loads`, `Add complex powers, then take the magnitude.`, `<p>A ✔: 12 + j0 kVA → 12 kVA.</p>`],
   [`Capacitor correction`, `What does a capacitor exchange?`, `<p>B is false: only Q changes. E ✔: |I| = |S|/V drops.</p>`],
   [`Matching`, `Resistive-only load and efficiency.`, `<p>C ✔. D is false: a conjugate match is 50% efficient.</p>`]
  ],
  answer: `<b>A, C and E</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  variantOf: "L11-8",
  question: `<p>The load voltage is 240∠0° V (rms). Find the magnitude of the source voltage V<sub>s</sub>.</p>${ENES205.figs.twoLoads("240 V", "0.1 + j0.3 Ω", "4 kW, pf 0.8 lag", "3 kVA, 0.6 lead")}`,
  input: {kind: "num", accept: [243.267], unit: "V", label: "|V<sub>s</sub>|"},
  steps: [
   [`Each load`, `S = P + jQ, with Q &gt; 0 lagging and Q &lt; 0 leading.`,
    `<p>S<sub>1</sub> = 4 + j3 kVA, S<sub>2</sub> = 1.8 − j2.4 kVA</p>`],
   [`Total and current`, `S = S<sub>1</sub> + S<sub>2</sub>; I = (S/V)*.`,
    `<p>S = 5.8 + j0.6 kVA ⇒ I = 24.3∠−5.9° A</p>`],
   [`KVL along the line`, `V<sub>s</sub> = V + IZ<sub>line</sub>.`,
    `<p>IZ<sub>line</sub> = 3.17 + j7 V<br>V<sub>s</sub> = 243 + j7 V = 243∠1.6° V ⇒ <b>243 V</b></p>`]
  ],
  answer: `<b>|V<sub>s</sub>| ≈ 243 V</b>`
 },
 {
  variantOf: "L11-9",
  question: `<p>Find the power factor of the two loads together (enter the number; say leading or lagging to yourself).</p>${ENES205.figs.twoLoads("V", null, "6 kVA, 0.5 lag", "2 kW, pf 1")}`,
  input: {kind: "num", accept: [0.693375], unit: "", label: "pf"},
  steps: [
   [`Each load`, `|S| = P/pf if P is given; Q = ±√(|S|² − P²).`,
    `<p>S<sub>1</sub> = 3 + j5.2 kVA, S<sub>2</sub> = 2 kVA</p>`],
   [`Add`, `Complex powers add, for parallel or series loads.`,
    `<p>S = 5 + j5.2 kVA, |S| = 7.21 kVA</p>`],
   [`Power factor`, `pf = P/|S|.`,
    `<p>pf = 5/7.21 = <b>0.693 lagging</b></p>`]
  ],
  answer: `<b>pf = 0.693 lagging</b>`
 },
 {
  variantOf: "L11-10",
  question: `<p>A load absorbs 18 + j24 kVA at 240 V (rms). A parallel capacitor corrects the power factor to 1. What is the line current now?</p>${ENES205.ckt({"w": 7.3, "h": 2.2, "alt": "A source feeds a load (18 + j24 kVA) at voltage 240 V; a correction capacitor C (dashed) is connected in parallel with the load; I is the line current", "parts": [["V", 0, 0, 0, 2.2, "source", {"side": "l"}], ["w", 0, 2.2, 6.6, 2.2], ["w", 2.2, 0, 6.6, 0], ["Z", 3.8, 0, 3.8, 2.2, "18 + j24 kVA", {"side": "r", "inside": "Z"}], ["pm", 2.5, 0.6, 2.5, 1.6, "240 V"], ["C", 6.6, 0, 6.6, 2.2, "C", {"side": "r", "dashed": true}], ["dot", 3.8, 0], ["dot", 3.8, 2.2], ["w", 0, 0, 2.2, 0], ["arr", 2.3, -0.3, 3.0, -0.3, "I", "a"]], "x0": -1.2, "y0": -0.4})}`,
  input: {kind: "num", accept: [75.0], unit: "A", label: "I<sub>after</sub>"},
  steps: [
   [`Before`, `I = |S|/V.`,
    `<p>|S| = 30 kVA ⇒ I = 125 A</p>`],
   [`After`, `The capacitor cancels Q; P is unchanged, so |S| = P.`,
    `<p>I = 18000/240 = <b>75 A</b></p>`],
   [`Payoff`, `Line loss ∝ I².`,
    `<p>The line loss falls to (75/125)² = 36% of its old value.</p>`]
  ],
  answer: `<b>75 A</b> (was 125 A)`
 },
 {
  variantOf: "L11-11",
  question: `<p>A 15 kW load at 240 V (rms) has been corrected to pf = 0.9 lagging. The line resistance is 0.02 Ω. Find the line loss.</p>${ENES205.ckt({"w": 7.3, "h": 2.2, "alt": "A source feeds a load (15 kW) at voltage 240 V through a line 0.02 Ω; a correction capacitor C (dashed) is connected in parallel with the load; I is the line current", "parts": [["V", 0, 0, 0, 2.2, "source", {"side": "l"}], ["w", 0, 2.2, 6.6, 2.2], ["w", 2.2, 0, 6.6, 0], ["Z", 3.8, 0, 3.8, 2.2, "15 kW", {"side": "r", "inside": "Z"}], ["pm", 2.5, 0.6, 2.5, 1.6, "240 V"], ["C", 6.6, 0, 6.6, 2.2, "C", {"side": "r", "dashed": true}], ["dot", 3.8, 0], ["dot", 3.8, 2.2], ["w", 0, 0, 0.6, 0], ["Z", 0.6, 0, 2.2, 0, "line: 0.02 Ω", {"side": "b"}], ["arr", 2.3, -0.3, 3.0, -0.3, "I", "a"]], "x0": -1.2, "y0": -0.4})}`,
  input: {kind: "num", accept: [96.4506], unit: "W", label: "Line loss"},
  steps: [
   [`Line current`, `I = P/(V · pf).`,
    `<p>I = 15000/(240 × 0.9) = 69.4 A</p>`],
   [`Loss`, `P<sub>line</sub> = I²R<sub>line</sub>.`,
    `<p>69.4² × 0.02 = <b>96.5 W</b></p>`],
   [`At unity pf`, `For comparison.`,
    `<p>I = 62.5 A, loss = 78.1 W</p>`]
  ],
  answer: `<b>96.5 W</b>`
 },
 {
  variantOf: "L11-12",
  question: `<p>An inductive load is corrected with a parallel capacitor that is far too large. What happens?</p>${ENES205.ckt({"w": 7.3, "h": 2.2, "alt": "A source feeds a load (inductive load) at voltage V through a line Z_{line}; a correction capacitor C (dashed) is connected in parallel with the load; I is the line current", "parts": [["V", 0, 0, 0, 2.2, "source", {"side": "l"}], ["w", 0, 2.2, 6.6, 2.2], ["w", 2.2, 0, 6.6, 0], ["Z", 3.8, 0, 3.8, 2.2, "inductive load", {"side": "r", "inside": "Z"}], ["pm", 2.5, 0.6, 2.5, 1.6, "V"], ["C", 6.6, 0, 6.6, 2.2, "C", {"side": "r", "dashed": true}], ["dot", 3.8, 0], ["dot", 3.8, 2.2], ["w", 0, 0, 0.6, 0], ["Z", 0.6, 0, 2.2, 0, "line: Z_{line}", {"side": "b"}], ["arr", 2.3, -0.3, 3.0, -0.3, "I", "a"]], "x0": -1.2, "y0": -0.4})}`,
  choices: [`The pf becomes leading and the line current grows again.`, `The pf stays at 1, because it cannot exceed 1.`, `The real power absorbed by the load falls.`, `The line current keeps falling as C grows.`],
  correct: ["A"],
  steps: [
   [`Parallel connection`, `What does the load see?`,
    `<p>Past pf = 1 the net Q turns negative: |S| = √(P² + Q²) grows again, and so does the current.</p>`],
   [`Answer`, ``,
    `<p><b>The pf becomes leading and the line current grows again.</b></p>`]
  ],
  answer: `<b>The pf becomes leading and the line current grows again.</b>`
 },
 {
  variantOf: "L11-13",
  question: `<p>A 25 kW load runs at pf 0.6 lagging. How much reactive power Q<sub>C</sub> must a parallel capacitor supply to raise the pf to 0.95 lagging? (Enter Q<sub>C</sub> with its sign.)</p>${ENES205.plot({"alt": "Power triangles: P = 25 kW along the axis; before correction Q = 33.3 kvar (pf 0.6), after correction a smaller Q (pf 0.95), dashed", "x": [0, 32.5], "y": [0, 40.0], "lines": [[[0, 0], [25, 0], [25, 33.333333333333336], [0, 0]], [[0, 0], [25, 8.217]]], "xt": [0, [25, "P = 25"]], "yt": [0, [33.333, "Q_old"], [8.217, "Q_new"]], "xl": "kW", "yl": "kvar"})}`,
  input: {kind: "num", accept: [-25.1162], unit: "kvar", label: "Q<sub>C</sub>"},
  steps: [
   [`Old Q`, `Q = P tan(cos<sup>−1</sup> pf).`,
    `<p>Q<sub>old</sub> = 25 tan(53.1°) = 33.3 kvar</p>`],
   [`New Q`, `P stays the same.`,
    `<p>Q<sub>new</sub> = 25 tan(18.2°) = 8.22 kvar</p>`],
   [`Capacitor`, `Q<sub>C</sub> = Q<sub>new</sub> − Q<sub>old</sub> (negative: a capacitor delivers vars).`,
    `<p>Q<sub>C</sub> = <b>−25.1 kvar</b></p>`]
  ],
  answer: `<b>Q<sub>C</sub> = −25.1 kvar</b>`
 },
 {
  variantOf: "L11-14",
  question: `<p>A correction capacitor across a 400 V (rms), 60 Hz supply must deliver 12 kvar. Find C.</p>${ENES205.ckt({"w": 7.3, "h": 2.2, "alt": "A source feeds a load (load) at voltage 400 V; a correction capacitor C (dashed) is connected in parallel with the load; I is the line current", "parts": [["V", 0, 0, 0, 2.2, "source", {"side": "l"}], ["w", 0, 2.2, 6.6, 2.2], ["w", 2.2, 0, 6.6, 0], ["Z", 3.8, 0, 3.8, 2.2, "load", {"side": "r", "inside": "Z"}], ["pm", 2.5, 0.6, 2.5, 1.6, "400 V"], ["C", 6.6, 0, 6.6, 2.2, "C", {"side": "r", "dashed": true}], ["dot", 3.8, 0], ["dot", 3.8, 2.2], ["w", 0, 0, 2.2, 0], ["arr", 2.3, -0.3, 3.0, -0.3, "I", "a"]], "x0": -1.2, "y0": -0.4})}`,
  input: {kind: "num", accept: [198.944], unit: "µF", label: "C"},
  steps: [
   [`Capacitor vars`, `|Q<sub>C</sub>| = V<sub>rms</sub>²/|Z<sub>C</sub>| = ωCV<sub>rms</sub>².`,
    `<p>ω = 2π(60) = 377 rad/s</p>`],
   [`Solve`, `C = |Q<sub>C</sub>|/(ωV<sub>rms</sub>²).`,
    `<p>C = 12000/(377 × 400²) = <b>199 µF</b></p>`]
  ],
  answer: `<b>199 µF</b>`
 },
 {
  variantOf: "L11-15",
  question: `<p>Z<sub>Th</sub> = 8 − j6 Ω. Which load Z<sub>L</sub> absorbs the maximum average power?</p>${ENES205.ckt({"w": 5.0, "h": 2.2, "alt": "Thévenin equivalent: source V_Th = V_Th in series with Z_Th = 8 − j6 Ω, terminals a and b, load Z_L = ? across a–b", "parts": [["V", 0, 0, 0, 2.2, "V_Th", {"side": "l"}], ["Z", 0, 0, 2.4, 0, "8 − j6 Ω", {"inside": "Z_{Th}"}], ["w", 2.4, 0, 3.2, 0], ["term", 3.2, 0, "a", "a"], ["w", 0, 2.2, 3.2, 2.2], ["term", 3.2, 2.2, "b", "b"], ["w", 3.2, 0, 4.4, 0], ["w", 3.2, 2.2, 4.4, 2.2], ["Z", 4.4, 0, 4.4, 2.2, "Z_L = ?", {"side": "r", "inside": "Z_L"}]], "x0": -1.6, "y0": -0.4})}`,
  choices: [`8 − j6 Ω`, `8 + j6 Ω`, `10 Ω`, `−8 − j6 Ω`],
  correct: ["B"],
  steps: [
   [`Cancel the reactance`, `X<sub>L</sub> = −X<sub>Th</sub> removes the reactance from the loop.`,
    `<p>X<sub>L</sub> = 6 Ω</p>`],
   [`Match the resistance`, `Then R<sub>L</sub> = R<sub>Th</sub>, as in the dc case.`,
    `<p>Z<sub>L</sub> = Z<sub>Th</sub>* = <b>8 + j6 Ω</b>. (10 Ω is the best <i>pure resistance</i>, a different question.)</p>`]
  ],
  answer: `<b>Z<sub>L</sub> = 8 + j6 Ω</b>`
 },
 {
  variantOf: "L11-16",
  question: `<p>V<sub>Th</sub> = 26 V (rms) and Z<sub>Th</sub> = 12 − j5 Ω. The load must be a pure resistance. Which R<sub>L</sub> absorbs the most average power?</p>${ENES205.ckt({"w": 5.0, "h": 2.2, "alt": "Thévenin equivalent: source V_Th = 26∠0° V in series with Z_Th = 12 − j5 Ω, terminals a and b, load R_L across a–b", "parts": [["V", 0, 0, 0, 2.2, "26∠0° V", {"side": "l"}], ["Z", 0, 0, 2.4, 0, "12 − j5 Ω", {"inside": "Z_{Th}"}], ["w", 2.4, 0, 3.2, 0], ["term", 3.2, 0, "a", "a"], ["w", 0, 2.2, 3.2, 2.2], ["term", 3.2, 2.2, "b", "b"], ["w", 3.2, 0, 4.4, 0], ["w", 3.2, 2.2, 4.4, 2.2], ["Z", 4.4, 0, 4.4, 2.2, "R_L", {"side": "r", "inside": "Z_L"}]], "x0": -1.6, "y0": -0.4})}`,
  input: {kind: "num", accept: [13.0], unit: "Ω", label: "R<sub>L</sub>"},
  steps: [
   [`Rule`, `With X<sub>L</sub> = 0 forced, P is largest at R<sub>L</sub> = |Z<sub>Th</sub>|.`,
    `<p>R<sub>L</sub> = √(12² + −5²) = <b>13 Ω</b></p>`],
   [`Power`, `I = V<sub>Th</sub>/|Z<sub>Th</sub> + R<sub>L</sub>|, P = I²R<sub>L</sub>.`,
    `<p>I = 26/25.5 = 1.02 A ⇒ P = 13.5 W</p>`],
   [`Compare`, `The conjugate match would give V<sub>Th</sub>²/(4R<sub>Th</sub>).`,
    `<p>14.1 W, so the resistor gets 96% of it.</p>`]
  ],
  answer: `<b>R<sub>L</sub> = 13 Ω</b>`
 },
 {
  variantOf: "L11-17",
  question: `<p>The source is rms. Find the maximum average power that a load at a–b can absorb.</p>${ENES205.figs.acThev("200∠0° V", "40 Ω", "j20 Ω", "?")}`,
  input: {kind: "num", accept: [250.0], unit: "W", label: "P<sub>max</sub>"},
  steps: [
   [`V_Th`, `Divider onto the j-branch.`,
    `<p>V<sub>Th</sub> = 200 × j20/(40 + j20) = 89.4∠63.4° V</p>`],
   [`Z_Th`, `Source off: R ∥ jX.`,
    `<p>Z<sub>Th</sub> = 8 + j16 Ω ⇒ Z<sub>L</sub> = 8 − j16 Ω</p>`],
   [`P_max`, `P<sub>max</sub> = V<sub>Th,rms</sub>²/(4R<sub>Th</sub>).`,
    `<p>P = 89.4²/(4 × 8) = <b>250 W</b></p>`]
  ],
  answer: `<b>250 W</b>`
 },
 {
  variantOf: "L11-18",
  question: `<p>An amplifier with R<sub>Th</sub> = 1.8 kΩ drives a 4.5 Ω speaker through an ideal transformer. What turns ratio N<sub>1</sub>/N<sub>2</sub> gives maximum power?</p>${ENES205.figs.match("V_Th", "1.8 kΩ", "4.5 Ω")}`,
  input: {kind: "num", accept: [20.0], unit: "", label: "N<sub>1</sub>/N<sub>2</sub>"},
  steps: [
   [`Match condition`, `The amplifier must see R<sub>Th</sub>: (N<sub>1</sub>/N<sub>2</sub>)²R<sub>L</sub> = R<sub>Th</sub>.`,
    `<p>(N<sub>1</sub>/N<sub>2</sub>)² = 1800/4.5 = 400</p>`],
   [`Ratio`, ``,
    `<p>N<sub>1</sub>/N<sub>2</sub> = <b>20</b> (a 20 : 1 step-down)</p>`]
  ],
  answer: `<b>20 : 1</b>`
 },
 {
  variantOf: "L11-19",
  question: `<p>The 5 Ω speaker is connected directly to the amplifier (no transformer). How much power does the speaker get?</p>${ENES205.ckt({"w": 4.4, "h": 2.2, "alt": "Amplifier modelled as V_Th = 50 V rms in series with R_Th = 1.25 kΩ, connected directly (no transformer) to a 5 Ω speaker", "parts": [["V", 0, 0, 0, 2.2, "50 V rms", {"side": "l"}], ["R", 0, 0, 2.4, 0, "R_{Th} = 1.25 kΩ"], ["w", 2.4, 0, 3.6, 0], ["w", 0, 2.2, 3.6, 2.2], ["R", 3.6, 0, 3.6, 2.2, "5 Ω", {"side": "r"}], ["arr", 2.6, -0.3, 3.3, -0.3, "I", "a"]], "x0": -1.6, "y0": -0.4})}`,
  input: {kind: "num", accept: [7.93638], unit: "mW", label: "P<sub>speaker</sub>"},
  steps: [
   [`Current`, `Series loop: I = V<sub>Th</sub>/(R<sub>Th</sub> + R<sub>L</sub>).`,
    `<p>I = 50/1255 = 39.8 mA</p>`],
   [`Power`, `P = I²R<sub>L</sub>.`,
    `<p>P = (0.0398)² × 5 = <b>7.94 mW</b></p>`],
   [`With a matching transformer`, `P<sub>max</sub> = V<sub>Th</sub>²/(4R<sub>Th</sub>).`,
    `<p>500 mW: 63 times more.</p>`]
  ],
  answer: `<b>7.94 mW</b>`
 },
 {
  variantOf: "L11-20",
  question: `<p>The transformer is chosen for maximum power transfer. Find the rms speaker current I<sub>2</sub>.</p>${ENES205.figs.match("18 V rms", "900 Ω", "4 Ω")}`,
  input: {kind: "num", accept: [150.0], unit: "mA", label: "I<sub>2</sub>"},
  steps: [
   [`Turns ratio`, `N<sub>1</sub>/N<sub>2</sub> = √(R<sub>Th</sub>/R<sub>L</sub>).`,
    `<p>a = √(900/4) = 15</p>`],
   [`Primary current`, `Matched: the amplifier sees R<sub>Th</sub>, so the loop has 2R<sub>Th</sub>.`,
    `<p>I<sub>1</sub> = 18/1800 = 10 mA</p>`],
   [`Secondary current`, `N<sub>1</sub>I<sub>1</sub> = N<sub>2</sub>I<sub>2</sub> ⇒ I<sub>2</sub> = aI<sub>1</sub>.`,
    `<p>I<sub>2</sub> = 15 × 10 = <b>150 mA</b>; check: I<sub>2</sub>²R<sub>L</sub> = 90 mW = V<sub>Th</sub>²/(4R<sub>Th</sub>) ✔</p>`]
  ],
  answer: `<b>150 mA</b>`
 },
 {
  variantOf: "L11-21",
  question: `<p>With Z<sub>L</sub> = Z<sub>Th</sub>*, what fraction of the average power produced by V<sub>Th</sub> reaches the load?</p>${ENES205.ckt({"w": 5.0, "h": 2.2, "alt": "Thévenin equivalent: source V_Th = V_Th in series with Z_Th = Z_Th, terminals a and b, load Z_Th* across a–b", "parts": [["V", 0, 0, 0, 2.2, "V_Th", {"side": "l"}], ["Z", 0, 0, 2.4, 0, "Z_Th", {"inside": "Z_{Th}"}], ["w", 2.4, 0, 3.2, 0], ["term", 3.2, 0, "a", "a"], ["w", 0, 2.2, 3.2, 2.2], ["term", 3.2, 2.2, "b", "b"], ["w", 3.2, 0, 4.4, 0], ["w", 3.2, 2.2, 4.4, 2.2], ["Z", 4.4, 0, 4.4, 2.2, "Z_Th*", {"side": "r", "inside": "Z_L"}]], "x0": -1.6, "y0": -0.4})}`,
  choices: [`100%: the reactances cancel, so nothing is lost.`, `25%, because of the factor 4 in V<sub>Th</sub>²/(4R<sub>Th</sub>).`, `It depends on X<sub>Th</sub>.`, `50%: R<sub>Th</sub> and R<sub>L</sub> carry the same current and are equal.`],
  correct: ["D"],
  steps: [
   [`Same current, equal resistances`, `At the match R<sub>L</sub> = R<sub>Th</sub>, and the same I flows through both.`,
    `<p>I²R<sub>Th</sub> = I²R<sub>L</sub>: efficiency is 50%.</p>`],
   [`Power systems`, `Utilities want efficiency, not maximum power: R<sub>Th</sub> ≪ R<sub>L</sub>.`,
    `<p><b>50%: R<sub>Th</sub> and R<sub>L</sub> carry the same current and are equal.</b></p>`]
  ],
  answer: `<b>50%: R<sub>Th</sub> and R<sub>L</sub> carry the same current and are equal.</b>`
 }
]);

/* Lecture 11 practice problems: Sinusoidal Steady-State Power II (Nilsson & Riedel §10.5–10.6). */
ENES205.figs = ENES205.figs || {};
/* Lecture 11 figures (acThev comes from Lecture 9) */
ENES205.figs.twoLoads = function (v, line, l1, l2, cap) {
  var p = [["V", 0, 0, 0, 2.2, "source", { side: "l" }], ["w", 0, 2.2, 6, 2.2], ["w", 2.2, 0, 6, 0], ["dot", 3.8, 0], ["dot", 3.8, 2.2],
           ["Z", 3.8, 0, 3.8, 2.2, "", { inside: "1" }], ["Z", 6, 0, 6, 2.2, "", { inside: "2" }], ["pm", 2.6, 0.6, 2.6, 1.6, v],
           ["t", 3.8, 2.65, l1], ["t", 6, 2.65, l2]];
  if (line) p.push(["w", 0, 0, 0.6, 0], ["Z", 0.6, 0, 2.2, 0, "line: " + line, { side: "b" }], ["arr", 2.3, -0.3, 3.0, -0.3, "I", "a"]); else p.push(["w", 0, 0, 2.2, 0]);
  if (cap) p.push(["w", 6, 0, 7.6, 0, "", { dashed: true }], ["w", 6, 2.2, 7.6, 2.2, "", { dashed: true }], ["C", 7.6, 0, 7.6, 2.2, "C", { dashed: true }], ["dot", 6, 0], ["dot", 6, 2.2]);
  return ENES205.ckt({ w: cap ? 7.8 : 6.6, h: 2.2, x0: -1, alt: "A source feeds two loads in parallel" + (line ? " through a line " + line : "") + ". The load voltage is " + v + ". Load 1: " + l1 + ". Load 2: " + l2 + (cap ? ". A correction capacitor C is added in parallel with the loads" : ""), parts: p });
};
ENES205.figs.match = function (vth, rth, rl) {
  return ENES205.ckt({ w: 6, h: 2.2, x0: -1.4, y0: -0.4, alt: "Amplifier modelled as V_Th = " + vth + " in series with R_Th = " + rth + ", connected to the primary of an ideal N_1 : N_2 transformer; the secondary drives a " + rl + " speaker",
    parts: [["V", 0, 0, 0, 2.2, vth, { side: "l" }], ["R", 0, 0, 2, 0, "R_{Th} = " + rth], ["w", 2, 0, 2.8, 0], ["w", 0, 2.2, 2.8, 2.2], ["L", 2.8, 0, 2.8, 2.2, "", { dot: 1, dotSide: "r" }], ["L", 3.8, 0, 3.8, 2.2, "", { dot: 1, dotSide: "l" }], ["w", 3.23, 0.45, 3.23, 1.75], ["w", 3.37, 0.45, 3.37, 1.75],
            ["t", 3.3, -0.35, "N_1 : N_2"], ["w", 3.8, 0, 5.2, 0], ["w", 3.8, 2.2, 5.2, 2.2], ["R", 5.2, 0, 5.2, 2.2, rl, { side: "r" }]] });
};


ENES205.addQuestions(11, [
 {
  topic: `Two loads on one line`, ref: `Lecture 11 §10.5 — Example 1, two loads on one line`, slide: 6, difficulty: 2,
  question: `<p>The load voltage is 400 V (rms). Load 1 absorbs 15 kVA at 0.6 pf lagging; Load 2 is a 7 kW heater (unity pf). Find the line loss (average power in the line).</p>${ENES205.figs.twoLoads("400 V", "0.05 + j0.2 Ω", "15 kVA, 0.6 lag", "7 kW, pf 1")}`,
  input: { kind: "num", accept: [125], unit: "W", label: "P<sub>line</sub>" },
  steps: [
   [`Each load's S`, `From |S| and pf: P = |S|·pf, Q = ±√(|S|<sup>2</sup> − P<sup>2</sup>) (+ lagging).`,
    `<p>S<sub>1</sub> = 9 + j12 kVA, &nbsp; S<sub>2</sub> = 7 + j0 kVA</p>`],
   [`Total and current`, `Complex powers add; |I| = |S|/|V|.`,
    `<p>S = 16 + j12 = 20∠36.87° kVA (pf 0.8 lagging), &nbsp; |I| = 20 000/400 = 50 A</p>`],
   [`Line loss`, `P<sub>line</sub> = |I|<sup>2</sup>R<sub>line</sub>.`,
    `<p>P<sub>line</sub> = 50<sup>2</sup>(0.05) = <b>125 W</b> (and 500 var in the line reactance)</p>`]
  ],
  answer: `<b>P<sub>line</sub> = 125 W</b>`
 },
 {
  topic: `Correcting to unity power factor`, ref: `Lecture 11 §10.5 — Example 2, correcting to unity pf`, slide: 8, difficulty: 2,
  question: `<p>The combined loads of the previous problem (16 + j12 kVA at 400 V rms, 60 Hz) get a parallel capacitor C that raises the power factor to 1. Find C.</p>${ENES205.figs.twoLoads("400 V", null, "15 kVA, 0.6 lag", "7 kW, pf 1", true)}`,
  input: { kind: "num", accept: [198.9], unit: "µF", label: "C" },
  steps: [
   [`Reactive power to cancel`, `Q<sub>C</sub> = Q<sub>new</sub> − Q<sub>old</sub>.`,
    `<p>Q<sub>C</sub> = 0 − 12 = −12 kvar</p>`],
   [`Capacitor size`, `|Q<sub>C</sub>| = ωCV<sub>rms</sub><sup>2</sup>.`,
    `<p>C = 12 000 / (2π · 60 · 400<sup>2</sup>) = 12 000 / 6.03×10<sup>7</sup> = <b>199 µF</b></p>`],
   [`Effect`, `P is unchanged; the current falls.`,
    `<p>|I| = 16 000/400 = 40 A (was 50 A); line loss 40<sup>2</sup>(0.05) = 80 W (was 125 W)</p>`]
  ],
  answer: `<b>C ≈ 199 µF</b>`
 },
 {
  topic: `Correcting to 0.95 lagging`, ref: `Lecture 11 §10.5 — Your turn 1, how far to correct`, slide: 9, difficulty: 3,
  question: `<p>For the same loads (16 + j12 kVA at 400 V rms, 60 Hz), what parallel capacitor C raises the pf to 0.95 lagging instead?</p>${ENES205.figs.twoLoads("400 V", null, "15 kVA, 0.6 lag", "7 kW, pf 1", true)}`,
  input: { kind: "num", accept: [111.8], unit: "µF", label: "C" },
  steps: [
   [`Target Q`, `θ = cos<sup>−1</sup> 0.95; P stays 16 kW.`,
    `<p>θ = 18.19°, &nbsp; Q<sub>new</sub> = 16 tan 18.19° = 5.26 kvar</p>`],
   [`Capacitor's Q`, `Q<sub>C</sub> = Q<sub>new</sub> − Q<sub>old</sub>.`,
    `<p>Q<sub>C</sub> = 5.26 − 12 = −6.74 kvar</p>`],
   [`Size`, `C = |Q<sub>C</sub>|/(ωV<sup>2</sup>).`,
    `<p>C = 6741/(377 × 160 000) = <b>112 µF</b>; |I| = 16 000/(0.95 × 400) = 42.1 A, loss 88.6 W</p><p>About half the capacitance of the unity-pf correction for most of the benefit: diminishing returns.</p>`]
  ],
  answer: `<b>C ≈ 112 µF</b>`
 },
 {
  topic: `Maximum average power (conjugate match)`, ref: `Lecture 11 §10.6 — Example 3, maximum average power`, slide: 13, difficulty: 2,
  question: `<p>The source is rms. Find the maximum average power that a load Z<sub>L</sub> at a–b can absorb.</p>${ENES205.figs.acThev("120∠0° V", "30 Ω", "j30 Ω", "?")}`,
  input: { kind: "num", accept: [120], unit: "W", label: "P<sub>max</sub>" },
  steps: [
   [`Thévenin equivalent`, `Divider for V<sub>Th</sub>; 30 ∥ j30 for Z<sub>Th</sub>.`,
    `<p>V<sub>Th</sub> = 120 · j30/(30 + j30) = 60 + j60 = 84.9∠45° V, &nbsp; Z<sub>Th</sub> = 15 + j15 Ω</p>`],
   [`Best load`, `Z<sub>L</sub> = Z<sub>Th</sub>*.`,
    `<p>Z<sub>L</sub> = 15 − j15 Ω</p>`],
   [`Maximum power`, `P<sub>max</sub> = |V<sub>Th</sub>|<sup>2</sup>/(4R<sub>Th</sub>) with rms values.`,
    `<p>P<sub>max</sub> = 7200/(4 × 15) = <b>120 W</b></p>`]
  ],
  answer: `<b>P<sub>max</sub> = 120 W</b> with Z<sub>L</sub> = 15 − j15 Ω`
 },
 {
  topic: `A resistive load only`, ref: `Lecture 11 §10.6 — Your turn 2, a resistive load only`, slide: 14, difficulty: 3,
  question: `<p>Same network as the previous problem (V<sub>Th</sub> = 84.9∠45° V rms, Z<sub>Th</sub> = 15 + j15 Ω), but the load must be a pure resistance R<sub>L</sub>. How much average power can it absorb at best?</p>${ENES205.figs.acThev("120∠0° V", "30 Ω", "j30 Ω", "R_L")}`,
  input: { kind: "num", accept: [99.41], unit: "W", label: "P" },
  steps: [
   [`Best resistor`, `With X<sub>L</sub> = 0 fixed, the best R<sub>L</sub> is |Z<sub>Th</sub>|.`,
    `<p>R<sub>L</sub> = |15 + j15| = 21.2 Ω</p>`],
   [`Current`, `|I| = |V<sub>Th</sub>| / |Z<sub>Th</sub> + R<sub>L</sub>|.`,
    `<p>|Z| = |36.2 + j15| = 39.2 Ω, &nbsp; |I| = 84.9/39.2 = 2.16 A</p>`],
   [`Power`, `P = |I|<sup>2</sup>R<sub>L</sub>.`,
    `<p>P = 2.16<sup>2</sup> × 21.2 = <b>99.4 W</b>, 83% of the 120 W conjugate match</p>`]
  ],
  answer: `<b>P ≈ 99.4 W</b> at R<sub>L</sub> ≈ 21.2 Ω`
 },
 {
  topic: `Matching with an ideal transformer`, ref: `Lecture 11 §10.6 — Example 4 and Your turn 3`, slide: 17, difficulty: 2,
  question: `<p>The amplifier has V<sub>Th</sub> = 30 V (rms) and R<sub>Th</sub> = 3.2 kΩ. Choose the ideal transformer's ratio to match it to the 8 Ω speaker, and find the power delivered to the speaker.</p>${ENES205.figs.match("30 V rms", "3.2 kΩ", "8 Ω")}`,
  input: { kind: "num", accept: [70.31], unit: "mW", label: "P" },
  steps: [
   [`Turns ratio`, `Match: (N<sub>1</sub>/N<sub>2</sub>)<sup>2</sup>R<sub>L</sub> = R<sub>Th</sub>.`,
    `<p>N<sub>1</sub>/N<sub>2</sub> = √(3200/8) = √400 = 20, i.e. 20 : 1</p>`],
   [`Maximum power`, `P<sub>max</sub> = V<sub>Th</sub><sup>2</sup>/(4R<sub>Th</sub>).`,
    `<p>P = 900/(4 × 3200) = <b>70.3 mW</b></p>`],
   [`Currents`, `Primary sees 3.2 kΩ + 3.2 kΩ; I<sub>2</sub> = 20 I<sub>1</sub>.`,
    `<p>I<sub>1</sub> = 30/6400 = 4.69 mA, I<sub>2</sub> = 93.8 mA; check 0.0938<sup>2</sup> × 8 = 70.3 mW ✔</p>`]
  ],
  answer: `<b>P ≈ 70.3 mW</b> with a 20 : 1 transformer`
 },
 {
  topic: `AC power concepts`, ref: `Lecture 11 — concept check`, slide: 20, difficulty: 1,
  question: `<p>Which statements are true? Select all that apply.</p>`,
  multi: true,
  choices: [`Two loads of 6 + j8 kVA and 4 − j3 kVA draw a total apparent power of 15 kVA.`,
            `Adding a parallel capacitor does not change the real power absorbed by an inductive load.`,
            `For Z<sub>Th</sub> = 30 + j40 Ω, the best purely resistive load is 50 Ω.`,
            `Power utilities run at maximum power transfer to save money.`,
            `Complex powers add, but apparent powers do not.`],
  correct: ["B", "C", "E"],
  steps: [
   [`Add complex powers`, `Add P and Q separately, then take the magnitude.`,
    `<p>A is false: 10 + j5 kVA → |S| = 11.2 kVA (not 10 + 5).</p>`],
   [`pf correction`, `The capacitor is in parallel: the load voltage is unchanged.`,
    `<p>B ✔: only Q (and the line current) changes.</p>`],
   [`Maximum power`, `Resistive only: R<sub>L</sub> = |Z<sub>Th</sub>|. At a match half the power is lost.`,
    `<p>C ✔: |30 + j40| = 50 Ω. D is false: 50% efficiency is unacceptable for power delivery. E ✔.</p>`]
  ],
  answer: `<b>B, C and E</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  topic: `Source voltage needed at the sending end`, ref: `Lecture 11 §10.5 — Example 1, V<sub>s</sub> = V + IZ<sub>line</sub>`, slide: 6, difficulty: 3,
  question: `<p>The load voltage is 400∠0° V (rms). Find the magnitude of the source voltage V<sub>s</sub>.</p>${ENES205.figs.twoLoads("400 V", "0.05 + j0.2 Ω", "15 kVA, 0.6 lag", "7 kW, pf 1")}`,
  input: {kind: "num", accept: [408.052], unit: "V", label: "|V<sub>s</sub>|"},
  steps: [
   [`Each load`, `S = P + jQ, with Q &gt; 0 lagging and Q &lt; 0 leading.`,
    `<p>S<sub>1</sub> = 9 + j12 kVA, S<sub>2</sub> = 7 kVA</p>`],
   [`Total and current`, `S = S<sub>1</sub> + S<sub>2</sub>; I = (S/V)*.`,
    `<p>S = 16 + j12 kVA ⇒ I = 50∠−36.9° A</p>`],
   [`KVL along the line`, `V<sub>s</sub> = V + IZ<sub>line</sub>.`,
    `<p>IZ<sub>line</sub> = 8 + j6.5 V<br>V<sub>s</sub> = 408 + j6.5 V = 408∠0.9° V ⇒ <b>408 V</b></p>`]
  ],
  answer: `<b>|V<sub>s</sub>| ≈ 408 V</b>`
 },
 {
  topic: `Combined power factor of two loads`, ref: `Lecture 11 §10.5 — Example 1, complex powers add`, slide: 6, difficulty: 2,
  question: `<p>Find the power factor of the two loads together (enter the number; say leading or lagging to yourself).</p>${ENES205.figs.twoLoads("V", null, "8 kW, pf 0.8 lag", "5 kVA, 0.6 lead")}`,
  input: {kind: "num", accept: [0.98387], unit: "", label: "pf"},
  steps: [
   [`Each load`, `|S| = P/pf if P is given; Q = ±√(|S|² − P²).`,
    `<p>S<sub>1</sub> = 8 + j6 kVA, S<sub>2</sub> = 3 − j4 kVA</p>`],
   [`Add`, `Complex powers add, for parallel or series loads.`,
    `<p>S = 11 + j2 kVA, |S| = 11.2 kVA</p>`],
   [`Power factor`, `pf = P/|S|.`,
    `<p>pf = 11/11.2 = <b>0.984 lagging</b></p>`]
  ],
  answer: `<b>pf = 0.984 lagging</b>`
 },
 {
  topic: `Line current after correction`, ref: `Lecture 11 §10.5 — Example 2, the line current drops`, slide: 8, difficulty: 2,
  question: `<p>A load absorbs 30 + j40 kVA at 480 V (rms). A parallel capacitor corrects the power factor to 1. What is the line current now?</p>${ENES205.ckt({"w": 7.3, "h": 2.2, "alt": "A source feeds a load (30 + j40 kVA) at voltage 480 V; a correction capacitor C (dashed) is connected in parallel with the load; I is the line current", "parts": [["V", 0, 0, 0, 2.2, "source", {"side": "l"}], ["w", 0, 2.2, 6.6, 2.2], ["w", 2.2, 0, 6.6, 0], ["Z", 3.8, 0, 3.8, 2.2, "30 + j40 kVA", {"side": "r", "inside": "Z"}], ["pm", 2.5, 0.6, 2.5, 1.6, "480 V"], ["C", 6.6, 0, 6.6, 2.2, "C", {"side": "r", "dashed": true}], ["dot", 3.8, 0], ["dot", 3.8, 2.2], ["w", 0, 0, 2.2, 0], ["arr", 2.3, -0.3, 3.0, -0.3, "I", "a"]], "x0": -1.2, "y0": -0.4})}`,
  input: {kind: "num", accept: [62.5], unit: "A", label: "I<sub>after</sub>"},
  steps: [
   [`Before`, `I = |S|/V.`,
    `<p>|S| = 50 kVA ⇒ I = 104 A</p>`],
   [`After`, `The capacitor cancels Q; P is unchanged, so |S| = P.`,
    `<p>I = 30000/480 = <b>62.5 A</b></p>`],
   [`Payoff`, `Line loss ∝ I².`,
    `<p>The line loss falls to (62.5/104)² = 36% of its old value.</p>`]
  ],
  answer: `<b>62.5 A</b> (was 104 A)`
 },
 {
  topic: `Line loss at a corrected power factor`, ref: `Lecture 11 §10.5 — Your turn 1(b), line current and loss`, slide: 9, difficulty: 2,
  question: `<p>A 40 kW load at 480 V (rms) has been corrected to pf = 0.95 lagging. The line resistance is 0.05 Ω. Find the line loss.</p>${ENES205.ckt({"w": 7.3, "h": 2.2, "alt": "A source feeds a load (40 kW) at voltage 480 V through a line 0.05 Ω; a correction capacitor C (dashed) is connected in parallel with the load; I is the line current", "parts": [["V", 0, 0, 0, 2.2, "source", {"side": "l"}], ["w", 0, 2.2, 6.6, 2.2], ["w", 2.2, 0, 6.6, 0], ["Z", 3.8, 0, 3.8, 2.2, "40 kW", {"side": "r", "inside": "Z"}], ["pm", 2.5, 0.6, 2.5, 1.6, "480 V"], ["C", 6.6, 0, 6.6, 2.2, "C", {"side": "r", "dashed": true}], ["dot", 3.8, 0], ["dot", 3.8, 2.2], ["w", 0, 0, 0.6, 0], ["Z", 0.6, 0, 2.2, 0, "line: 0.05 Ω", {"side": "b"}], ["arr", 2.3, -0.3, 3.0, -0.3, "I", "a"]], "x0": -1.2, "y0": -0.4})}`,
  input: {kind: "num", accept: [384.734], unit: "W", label: "Line loss"},
  steps: [
   [`Line current`, `I = P/(V · pf).`,
    `<p>I = 40000/(480 × 0.95) = 87.7 A</p>`],
   [`Loss`, `P<sub>line</sub> = I²R<sub>line</sub>.`,
    `<p>87.7² × 0.05 = <b>385 W</b></p>`],
   [`At unity pf`, `For comparison.`,
    `<p>I = 83.3 A, loss = 347 W</p>`]
  ],
  answer: `<b>385 W</b>`
 },
 {
  topic: `What a correction capacitor changes`, ref: `Lecture 11 §10.5 — concept check 2`, slide: 20, difficulty: 1,
  question: `<p>A capacitor is added in parallel with an inductive load. What happens to the real power P absorbed by the load?</p>${ENES205.ckt({"w": 7.3, "h": 2.2, "alt": "A source feeds a load (inductive load) at voltage V through a line Z_{line}; a correction capacitor C (dashed) is connected in parallel with the load; I is the line current", "parts": [["V", 0, 0, 0, 2.2, "source", {"side": "l"}], ["w", 0, 2.2, 6.6, 2.2], ["w", 2.2, 0, 6.6, 0], ["Z", 3.8, 0, 3.8, 2.2, "inductive load", {"side": "r", "inside": "Z"}], ["pm", 2.5, 0.6, 2.5, 1.6, "V"], ["C", 6.6, 0, 6.6, 2.2, "C", {"side": "r", "dashed": true}], ["dot", 3.8, 0], ["dot", 3.8, 2.2], ["w", 0, 0, 0.6, 0], ["Z", 0.6, 0, 2.2, 0, "line: Z_{line}", {"side": "b"}], ["arr", 2.3, -0.3, 3.0, -0.3, "I", "a"]], "x0": -1.2, "y0": -0.4})}`,
  choices: [`P falls, because the capacitor cancels part of it.`, `Nothing: the load voltage is the same, so P is unchanged; only the source's Q and the line current fall.`, `P rises, because the power factor is higher.`, `P becomes zero once the pf reaches 1.`],
  correct: ["B"],
  steps: [
   [`Parallel connection`, `What does the load see?`,
    `<p>The capacitor is in parallel, so the load still sees the same voltage and absorbs the same S. The capacitor only supplies the load's vars locally.</p>`],
   [`Answer`, ``,
    `<p><b>Nothing: the load voltage is the same, so P is unchanged; only the source's Q and the line current fall.</b></p>`]
  ],
  answer: `<b>Nothing: the load voltage is the same, so P is unchanged; only the source's Q and the line current fall.</b>`
 },
 {
  topic: `Reactive power a capacitor must supply`, ref: `Lecture 11 §10.5 — sizing the capacitor, Q<sub>C</sub> = Q<sub>new</sub> − Q<sub>old</sub>`, slide: 7, difficulty: 2,
  question: `<p>A 50 kW load runs at pf 0.7 lagging. How much reactive power Q<sub>C</sub> must a parallel capacitor supply to raise the pf to 0.9 lagging? (Enter Q<sub>C</sub> with its sign.)</p>${ENES205.plot({"alt": "Power triangles: P = 50 kW along the axis; before correction Q = 51 kvar (pf 0.7), after correction a smaller Q (pf 0.9), dashed", "x": [0, 65.0], "y": [0, 61.212243673224435], "lines": [[[0, 0], [50, 0], [50, 51.01020306102036], [0, 0]], [[0, 0], [50, 24.216]]], "xt": [0, [50, "P = 50"]], "yt": [0, [51.01, "Q_old"], [24.216, "Q_new"]], "xl": "kW", "yl": "kvar"})}`,
  input: {kind: "num", accept: [-26.7941], unit: "kvar", label: "Q<sub>C</sub>"},
  steps: [
   [`Old Q`, `Q = P tan(cos<sup>−1</sup> pf).`,
    `<p>Q<sub>old</sub> = 50 tan(45.6°) = 51 kvar</p>`],
   [`New Q`, `P stays the same.`,
    `<p>Q<sub>new</sub> = 50 tan(25.8°) = 24.2 kvar</p>`],
   [`Capacitor`, `Q<sub>C</sub> = Q<sub>new</sub> − Q<sub>old</sub> (negative: a capacitor delivers vars).`,
    `<p>Q<sub>C</sub> = <b>−26.8 kvar</b></p>`]
  ],
  answer: `<b>Q<sub>C</sub> = −26.8 kvar</b>`
 },
 {
  topic: `Capacitance for a given Q_C`, ref: `Lecture 11 §10.5 — C = |Q<sub>C</sub>|/(ωV<sub>rms</sub>²)`, slide: 7, difficulty: 1,
  question: `<p>A correction capacitor across a 230 V (rms), 50 Hz supply must deliver 8 kvar. Find C.</p>${ENES205.ckt({"w": 7.3, "h": 2.2, "alt": "A source feeds a load (load) at voltage 230 V; a correction capacitor C (dashed) is connected in parallel with the load; I is the line current", "parts": [["V", 0, 0, 0, 2.2, "source", {"side": "l"}], ["w", 0, 2.2, 6.6, 2.2], ["w", 2.2, 0, 6.6, 0], ["Z", 3.8, 0, 3.8, 2.2, "load", {"side": "r", "inside": "Z"}], ["pm", 2.5, 0.6, 2.5, 1.6, "230 V"], ["C", 6.6, 0, 6.6, 2.2, "C", {"side": "r", "dashed": true}], ["dot", 3.8, 0], ["dot", 3.8, 2.2], ["w", 0, 0, 2.2, 0], ["arr", 2.3, -0.3, 3.0, -0.3, "I", "a"]], "x0": -1.2, "y0": -0.4})}`,
  input: {kind: "num", accept: [481.376], unit: "µF", label: "C"},
  steps: [
   [`Capacitor vars`, `|Q<sub>C</sub>| = V<sub>rms</sub>²/|Z<sub>C</sub>| = ωCV<sub>rms</sub>².`,
    `<p>ω = 2π(50) = 314 rad/s</p>`],
   [`Solve`, `C = |Q<sub>C</sub>|/(ωV<sub>rms</sub>²).`,
    `<p>C = 8000/(314 × 230²) = <b>481 µF</b></p>`]
  ],
  answer: `<b>481 µF</b>`
 },
 {
  topic: `The load for maximum average power`, ref: `Lecture 11 §10.6 — concept check 3, Z<sub>L</sub> = Z<sub>Th</sub>*`, slide: 12, difficulty: 1,
  question: `<p>Z<sub>Th</sub> = 30 + j40 Ω. Which load Z<sub>L</sub> absorbs the maximum average power?</p>${ENES205.ckt({"w": 5.0, "h": 2.2, "alt": "Thévenin equivalent: source V_Th = V_Th in series with Z_Th = 30 + j40 Ω, terminals a and b, load Z_L = ? across a–b", "parts": [["V", 0, 0, 0, 2.2, "V_Th", {"side": "l"}], ["Z", 0, 0, 2.4, 0, "30 + j40 Ω", {"inside": "Z_{Th}"}], ["w", 2.4, 0, 3.2, 0], ["term", 3.2, 0, "a", "a"], ["w", 0, 2.2, 3.2, 2.2], ["term", 3.2, 2.2, "b", "b"], ["w", 3.2, 0, 4.4, 0], ["w", 3.2, 2.2, 4.4, 2.2], ["Z", 4.4, 0, 4.4, 2.2, "Z_L = ?", {"side": "r", "inside": "Z_L"}]], "x0": -1.6, "y0": -0.4})}`,
  choices: [`30 + j40 Ω`, `50 Ω`, `30 − j40 Ω`, `−30 + j40 Ω`],
  correct: ["C"],
  steps: [
   [`Cancel the reactance`, `X<sub>L</sub> = −X<sub>Th</sub> removes the reactance from the loop.`,
    `<p>X<sub>L</sub> = −40 Ω</p>`],
   [`Match the resistance`, `Then R<sub>L</sub> = R<sub>Th</sub>, as in the dc case.`,
    `<p>Z<sub>L</sub> = Z<sub>Th</sub>* = <b>30 − j40 Ω</b>. (50 Ω is the best <i>pure resistance</i>, a different question.)</p>`]
  ],
  answer: `<b>Z<sub>L</sub> = 30 − j40 Ω</b>`
 },
 {
  topic: `Best resistor when only R is allowed`, ref: `Lecture 11 §10.6 — Your turn 2(a), R<sub>L</sub> = |Z<sub>Th</sub>|`, slide: 14, difficulty: 2,
  question: `<p>V<sub>Th</sub> = 100 V (rms) and Z<sub>Th</sub> = 30 + j40 Ω. The load must be a pure resistance. Which R<sub>L</sub> absorbs the most average power?</p>${ENES205.ckt({"w": 5.0, "h": 2.2, "alt": "Thévenin equivalent: source V_Th = 100∠0° V in series with Z_Th = 30 + j40 Ω, terminals a and b, load R_L across a–b", "parts": [["V", 0, 0, 0, 2.2, "100∠0° V", {"side": "l"}], ["Z", 0, 0, 2.4, 0, "30 + j40 Ω", {"inside": "Z_{Th}"}], ["w", 2.4, 0, 3.2, 0], ["term", 3.2, 0, "a", "a"], ["w", 0, 2.2, 3.2, 2.2], ["term", 3.2, 2.2, "b", "b"], ["w", 3.2, 0, 4.4, 0], ["w", 3.2, 2.2, 4.4, 2.2], ["Z", 4.4, 0, 4.4, 2.2, "R_L", {"side": "r", "inside": "Z_L"}]], "x0": -1.6, "y0": -0.4})}`,
  input: {kind: "num", accept: [50.0], unit: "Ω", label: "R<sub>L</sub>"},
  steps: [
   [`Rule`, `With X<sub>L</sub> = 0 forced, P is largest at R<sub>L</sub> = |Z<sub>Th</sub>|.`,
    `<p>R<sub>L</sub> = √(30² + 40²) = <b>50 Ω</b></p>`],
   [`Power`, `I = V<sub>Th</sub>/|Z<sub>Th</sub> + R<sub>L</sub>|, P = I²R<sub>L</sub>.`,
    `<p>I = 100/89.4 = 1.12 A ⇒ P = 62.5 W</p>`],
   [`Compare`, `The conjugate match would give V<sub>Th</sub>²/(4R<sub>Th</sub>).`,
    `<p>83.3 W, so the resistor gets 75% of it.</p>`]
  ],
  answer: `<b>R<sub>L</sub> = 50 Ω</b>`
 },
 {
  topic: `Maximum power from a phasor network`, ref: `Lecture 11 §10.6 — Example 3, maximum average power`, slide: 13, difficulty: 3,
  question: `<p>The source is rms. Find the maximum average power that a load at a–b can absorb.</p>${ENES205.figs.acThev("60∠0° V", "12 Ω", "j12 Ω", "?")}`,
  input: {kind: "num", accept: [75.0], unit: "W", label: "P<sub>max</sub>"},
  steps: [
   [`V_Th`, `Divider onto the j-branch.`,
    `<p>V<sub>Th</sub> = 60 × j12/(12 + j12) = 42.4∠45° V</p>`],
   [`Z_Th`, `Source off: R ∥ jX.`,
    `<p>Z<sub>Th</sub> = 6 + j6 Ω ⇒ Z<sub>L</sub> = 6 − j6 Ω</p>`],
   [`P_max`, `P<sub>max</sub> = V<sub>Th,rms</sub>²/(4R<sub>Th</sub>).`,
    `<p>P = 42.4²/(4 × 6) = <b>75 W</b></p>`]
  ],
  answer: `<b>75 W</b>`
 },
 {
  topic: `Choosing the turns ratio`, ref: `Lecture 11 §10.6 — Your turn 3(a), N<sub>1</sub>/N<sub>2</sub> = √(R<sub>Th</sub>/R<sub>L</sub>)`, slide: 18, difficulty: 1,
  question: `<p>An amplifier with R<sub>Th</sub> = 3.6 kΩ drives a 4 Ω speaker through an ideal transformer. What turns ratio N<sub>1</sub>/N<sub>2</sub> gives maximum power?</p>${ENES205.figs.match("V_Th", "3.6 kΩ", "4 Ω")}`,
  input: {kind: "num", accept: [30.0], unit: "", label: "N<sub>1</sub>/N<sub>2</sub>"},
  steps: [
   [`Match condition`, `The amplifier must see R<sub>Th</sub>: (N<sub>1</sub>/N<sub>2</sub>)²R<sub>L</sub> = R<sub>Th</sub>.`,
    `<p>(N<sub>1</sub>/N<sub>2</sub>)² = 3600/4 = 900</p>`],
   [`Ratio`, ``,
    `<p>N<sub>1</sub>/N<sub>2</sub> = <b>30</b> (a 30 : 1 step-down)</p>`]
  ],
  answer: `<b>30 : 1</b>`
 },
 {
  topic: `A speaker connected directly`, ref: `Lecture 11 §10.6 — Example 4, direct versus matched`, slide: 17, difficulty: 2,
  question: `<p>The 6 Ω speaker is connected directly to the amplifier (no transformer). How much power does the speaker get?</p>${ENES205.ckt({"w": 4.4, "h": 2.2, "alt": "Amplifier modelled as V_Th = 24 V rms in series with R_Th = 600 Ω, connected directly (no transformer) to a 6 Ω speaker", "parts": [["V", 0, 0, 0, 2.2, "24 V rms", {"side": "l"}], ["R", 0, 0, 2.4, 0, "R_{Th} = 600 Ω"], ["w", 2.4, 0, 3.6, 0], ["w", 0, 2.2, 3.6, 2.2], ["R", 3.6, 0, 3.6, 2.2, "6 Ω", {"side": "r"}], ["arr", 2.6, -0.3, 3.3, -0.3, "I", "a"]], "x0": -1.6, "y0": -0.4})}`,
  input: {kind: "num", accept: [9.41084], unit: "mW", label: "P<sub>speaker</sub>"},
  steps: [
   [`Current`, `Series loop: I = V<sub>Th</sub>/(R<sub>Th</sub> + R<sub>L</sub>).`,
    `<p>I = 24/606 = 39.6 mA</p>`],
   [`Power`, `P = I²R<sub>L</sub>.`,
    `<p>P = (0.0396)² × 6 = <b>9.41 mW</b></p>`],
   [`With a matching transformer`, `P<sub>max</sub> = V<sub>Th</sub>²/(4R<sub>Th</sub>).`,
    `<p>240 mW: 25.5 times more.</p>`]
  ],
  answer: `<b>9.41 mW</b>`
 },
 {
  topic: `Speaker current with a matched transformer`, ref: `Lecture 11 §10.6 — Your turn 3(c), primary and secondary currents`, slide: 18, difficulty: 2,
  question: `<p>The transformer is chosen for maximum power transfer. Find the rms speaker current I<sub>2</sub>.</p>${ENES205.figs.match("30 V rms", "4.8 kΩ", "12 Ω")}`,
  input: {kind: "num", accept: [62.5], unit: "mA", label: "I<sub>2</sub>"},
  steps: [
   [`Turns ratio`, `N<sub>1</sub>/N<sub>2</sub> = √(R<sub>Th</sub>/R<sub>L</sub>).`,
    `<p>a = √(4800/12) = 20</p>`],
   [`Primary current`, `Matched: the amplifier sees R<sub>Th</sub>, so the loop has 2R<sub>Th</sub>.`,
    `<p>I<sub>1</sub> = 30/9600 = 3.12 mA</p>`],
   [`Secondary current`, `N<sub>1</sub>I<sub>1</sub> = N<sub>2</sub>I<sub>2</sub> ⇒ I<sub>2</sub> = aI<sub>1</sub>.`,
    `<p>I<sub>2</sub> = 20 × 3.12 = <b>62.5 mA</b>; check: I<sub>2</sub>²R<sub>L</sub> = 46.9 mW = V<sub>Th</sub>²/(4R<sub>Th</sub>) ✔</p>`]
  ],
  answer: `<b>62.5 mA</b>`
 },
 {
  topic: `Why utilities avoid maximum power transfer`, ref: `Lecture 11 §10.6 — concept check 4, efficiency`, slide: 20, difficulty: 1,
  question: `<p>Why don't power utilities operate their generators at maximum power transfer?</p>${ENES205.ckt({"w": 5.0, "h": 2.2, "alt": "Thévenin equivalent: source V_Th = V_Th in series with Z_Th = Z_Th, terminals a and b, load Z_Th* across a–b", "parts": [["V", 0, 0, 0, 2.2, "V_Th", {"side": "l"}], ["Z", 0, 0, 2.4, 0, "Z_Th", {"inside": "Z_{Th}"}], ["w", 2.4, 0, 3.2, 0], ["term", 3.2, 0, "a", "a"], ["w", 0, 2.2, 3.2, 2.2], ["term", 3.2, 2.2, "b", "b"], ["w", 3.2, 0, 4.4, 0], ["w", 3.2, 2.2, 4.4, 2.2], ["Z", 4.4, 0, 4.4, 2.2, "Z_Th*", {"side": "r", "inside": "Z_L"}]], "x0": -1.6, "y0": -0.4})}`,
  choices: [`Conjugate matching is impossible at 60 Hz.`, `It would make the power factor leading.`, `Maximum power transfer delivers too little voltage to start motors, but it is otherwise efficient.`, `At maximum power transfer only 50% of the generated power reaches the load; the rest is lost in the source impedance.`],
  correct: ["D"],
  steps: [
   [`Same current, equal resistances`, `At the match R<sub>L</sub> = R<sub>Th</sub>, and the same I flows through both.`,
    `<p>I²R<sub>Th</sub> = I²R<sub>L</sub>: efficiency is 50%.</p>`],
   [`Power systems`, `Utilities want efficiency, not maximum power: R<sub>Th</sub> ≪ R<sub>L</sub>.`,
    `<p><b>At maximum power transfer only 50% of the generated power reaches the load; the rest is lost in the source impedance.</b></p>`]
  ],
  answer: `<b>At maximum power transfer only 50% of the generated power reaches the load; the rest is lost in the source impedance.</b>`
 }
]);

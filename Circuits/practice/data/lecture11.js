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
 }
]);

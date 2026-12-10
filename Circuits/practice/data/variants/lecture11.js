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
 }
]);

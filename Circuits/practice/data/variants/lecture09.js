/* Lecture 9: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(9, [
 {
  variantOf: "L09-1",
  question: `<p>v(t) = 170 cos(120πt − 30°) V. Find f, V<sub>rms</sub> and v(2.5 ms). Enter v(2.5 ms).</p>`,
  input: { kind: "num", accept: [155.3], unit: "V", label: "v(2.5 ms)" },
  steps: [
   [`Frequency and rms`, `ω = 2πf; V<sub>rms</sub> = V<sub>m</sub>/√2.`, `<p>f = 60 Hz, V<sub>rms</sub> = 170/√2 = 120 V</p>`],
   [`ωt in degrees`, `×180/π.`, `<p>ωt = 120π(0.0025) = 0.3π rad = 54°</p>`],
   [`Evaluate`, `cos(54° − 30°) = cos 24°.`, `<p>v = 170(0.9135) = <b>155.3 V</b></p>`]
  ],
  answer: `<b>v(2.5 ms) ≈ 155 V</b> (f = 60 Hz, V<sub>rms</sub> ≈ 120 V)`
 },
 {
  variantOf: "L09-2",
  question: `<p>Find v = v<sub>1</sub> + v<sub>2</sub> with v<sub>1</sub> = 30 cos 500t V and v<sub>2</sub> = −40 sin 500t V.</p>`,
  choices: [`50 cos(500t − 53.13°) V`, `70 cos(500t) V`, `50 cos(500t + 53.13°) V`, `50 cos(500t + 36.87°) V`],
  correct: ["C"],
  steps: [
   [`Write as cosines`, `−sin θ = cos(θ + 90°).`, `<p>v<sub>2</sub> = 40 cos(500t + 90°)</p>`],
   [`Phasors`, `Rectangular form.`, `<p>V<sub>1</sub> = 30, &nbsp; V<sub>2</sub> = 40∠90° = j40</p>`],
   [`Add`, `|V| and angle.`, `<p>V = 30 + j40 = 50∠53.13° ⇒ v = 50 cos(500t + 53.13°) V</p>`]
  ],
  answer: `<b>v = 50 cos(500t + 53.13°) V</b>`
 },
 {
  variantOf: "L09-3",
  question: `<p>Find the steady-state current i(t).</p>${ENES205.figs.acSer("100 cos 1000t V", "60 Ω", "20 mH", "10 µF")}`,
  choices: [`1 cos(1000t − 53.13°) A`, `1 cos(1000t + 53.13°) A`, `1.67 cos(1000t) A`, `0.83 cos(1000t + 33.7°) A`],
  correct: ["B"],
  steps: [
   [`Impedances`, `jωL and −j/(ωC).`, `<p>Z<sub>L</sub> = j20 Ω, &nbsp; Z<sub>C</sub> = −j100 Ω</p>`],
   [`Total`, `Add in series.`, `<p>Z = 60 + j20 − j100 = 60 − j80 = 100∠−53.13° Ω</p>`],
   [`Current`, `I = V/Z.`, `<p>I = 100∠0°/100∠−53.13° = 1∠53.13° A: the current leads (capacitive).</p>`]
  ],
  answer: `<b>i = cos(1000t + 53.13°) A</b>`
 },
 {
  variantOf: "L09-4",
  question: `<p>Find the amplitude of the capacitor current i<sub>C</sub>.</p>${ENES205.figs.acDiv("75 cos 1000t V", "5 Ω", "5 Ω", "5 mH", "100 µF")}`,
  input: { kind: "num", accept: [5], unit: "A", label: "|I<sub>C</sub>|" },
  steps: [
   [`Impedances`, `ω = 1000.`, `<p>Z<sub>L</sub> = j5 Ω, &nbsp; Z<sub>C</sub> = −j10 Ω</p>`],
   [`Parallel combination`, `Product over sum.`, `<p>(5 + j5)(−j10)/(5 − j5) = (50 − j50)/(5 − j5) = 10 Ω</p>`],
   [`Source current, parallel voltage`, `Z = 5 + 10 = 15 Ω.`, `<p>I<sub>s</sub> = 75/15 = 5 A, &nbsp; V<sub>p</sub> = 50∠0° V</p>`],
   [`Capacitor current`, `V<sub>p</sub>/Z<sub>C</sub>.`, `<p>I<sub>C</sub> = 50/(−j10) = j5 = <b>5∠90° A</b></p>`]
  ],
  answer: `<b>|I<sub>C</sub>| = 5 A</b>`
 },
 {
  variantOf: "L09-5",
  question: `<p>Find the amplitude of the load current I<sub>L</sub>.</p>${ENES205.figs.acThev("100∠0° V", "20 Ω", "j20 Ω", "30 − j10 Ω")}`,
  input: { kind: "num", accept: [1.768], unit: "A", label: "|I<sub>L</sub>|" },
  steps: [
   [`V<sub>Th</sub>`, `Divider.`, `<p>V<sub>Th</sub> = 100 · j20/(20 + j20) = 50 + j50 = 70.7∠45° V</p>`],
   [`Z<sub>Th</sub>`, `20 ∥ j20.`, `<p>Z<sub>Th</sub> = 10 + j10 Ω</p>`],
   [`Load current`, `Add Z<sub>L</sub>.`, `<p>Z<sub>Th</sub> + Z<sub>L</sub> = 40 Ω, &nbsp; I<sub>L</sub> = 70.7∠45°/40 = <b>1.77∠45° A</b></p>`]
  ],
  answer: `<b>|I<sub>L</sub>| ≈ 1.77 A</b>`
 },
 {
  variantOf: "L09-6",
  question: `<p>Find |V|.</p>${ENES205.figs.acNode("6∠0° A", "5 Ω", "j5 Ω", "−j2.5 Ω")}`,
  input: { kind: "num", accept: [21.21], unit: "V", label: "|V|" },
  steps: [
   [`KCL in admittances`, `Y = 1/R + 1/Z<sub>L</sub> + 1/Z<sub>C</sub>.`, `<p>0.2 − j0.2 + j0.4 = 0.2 + j0.2 S</p>`],
   [`Solve`, `V = I/Y.`, `<p>V = 6/(0.2 + j0.2) = 15 − j15 = <b>21.2∠−45° V</b></p>`]
  ],
  answer: `<b>|V| ≈ 21.2 V</b>`
 },
 {
  variantOf: "L09-7",
  question: `<p>The transformer is ideal. Find |I<sub>1</sub>|, the primary current amplitude.</p>${ENES205.figs.xfmr("120∠0° V", "3 : 1", "4 − j3 Ω")}`,
  input: { kind: "num", accept: [2.667], unit: "A", label: "|I<sub>1</sub>|" },
  steps: [
   [`Reflected load`, `Z<sub>in</sub> = (N<sub>1</sub>/N<sub>2</sub>)<sup>2</sup>Z<sub>L</sub>.`, `<p>Z<sub>in</sub> = 9(4 − j3) = 36 − j27 = 45∠−36.87° Ω</p>`],
   [`Primary current`, `I<sub>1</sub> = V/Z<sub>in</sub>.`, `<p>I<sub>1</sub> = 120/45∠−36.87° = <b>2.67∠36.87° A</b></p>`],
   [`Check`, `V<sub>2</sub> = 40 V, I<sub>2</sub> = 3I<sub>1</sub>.`, `<p>|I<sub>2</sub>| = 8 A = 40/5 ✔</p>`]
  ],
  answer: `<b>|I<sub>1</sub>| ≈ 2.67 A</b>`
 },
 {
  variantOf: "L09-8",
  question: `<p>Which statements are true? Select all that apply.</p>`,
  multi: true,
  choices: [`The impedance of a 100 µF capacitor at 60 Hz is about −j26.5 Ω.`,
            `In an inductor the current lags the voltage by 90°.`,
            `A resistor's impedance changes with frequency.`,
            `A 50 Ω load behind an ideal 2 : 1 transformer looks like 25 Ω at the primary.`,
            `The phasor of 10 sin ωt is 10∠−90°.`],
  correct: ["A", "B", "E"],
  steps: [
   [`Capacitor impedance`, `Z = −j/(ωC), ω = 377.`, `<p>A ✔: 1/(377 × 10<sup>−4</sup>) = 26.5 Ω.</p>`],
   [`Phase`, `ELI the ICE man.`, `<p>B ✔. C is false: Z<sub>R</sub> = R at every frequency.</p>`],
   [`Transformer and phasors`, `(N<sub>1</sub>/N<sub>2</sub>)<sup>2</sup>Z<sub>L</sub>; sin θ = cos(θ − 90°).`, `<p>D is false: 4 × 50 = 200 Ω. E ✔.</p>`]
  ],
  answer: `<b>A, B and E</b>`
 }
]);

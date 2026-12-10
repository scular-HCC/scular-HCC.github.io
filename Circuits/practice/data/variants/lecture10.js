/* Lecture 10: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(10, [
 {
  variantOf: "L10-1",
  question: `<p>At the load's terminals (as shown) v = 240 cos(ωt − 10°) V and i = 5 cos(ωt − 70°) A. Find the average power P.</p>${ENES205.figs.load()}`,
  input: { kind: "num", accept: [300], unit: "W", label: "P" },
  steps: [
   [`Phase difference`, `θ = θ<sub>v</sub> − θ<sub>i</sub>.`, `<p>θ = −10° − (−70°) = 60°</p>`],
   [`Average power`, `P = ½V<sub>m</sub>I<sub>m</sub> cos θ.`, `<p>P = ½(240)(5)(0.5) = <b>300 W</b>; Q = ½(240)(5) sin 60° = 520 var</p>`]
  ],
  answer: `<b>P = 300 W</b>`
 },
 {
  variantOf: "L10-2",
  question: `<p>The load shown has v = 200 cos(ωt + 10°) V and i = 4 cos(ωt − 50°) A. Which description is correct?</p>${ENES205.figs.load()}`,
  choices: [`pf = 0.5 leading, Q &lt; 0, capacitive load`, `pf = 0.5 lagging, Q &gt; 0, inductive (R–L) load`,
            `pf = 0.866 lagging, Q &gt; 0, inductive load`, `pf = 0.5 lagging, Q &lt; 0, capacitive load`],
  correct: ["B"],
  steps: [
   [`Angle`, `θ = θ<sub>v</sub> − θ<sub>i</sub>.`, `<p>θ = 10° − (−50°) = 60°: current lags voltage.</p>`],
   [`Classify`, `pf = cos θ; θ &gt; 0 ⇒ Q &gt; 0, inductive, lagging.`, `<p>pf = cos 60° = 0.5 lagging</p>`]
  ],
  answer: `<b>B: 0.5 lagging, Q &gt; 0, inductive</b>`
 },
 {
  variantOf: "L10-3",
  question: `<p>This pulse train (20 V for one quarter of each period) is applied to a 10 Ω resistor. How much average power does it deliver?</p>${ENES205.figs.pulses(20, 1 / 4)}`,
  input: { kind: "num", accept: [10], unit: "W", label: "P" },
  steps: [
   [`rms value`, `V<sub>rms</sub><sup>2</sup> = (1/T)∫v<sup>2</sup> dt.`, `<p>V<sub>rms</sub><sup>2</sup> = 400 × ¼ = 100 V<sup>2</sup> (V<sub>rms</sub> = 10 V)</p>`],
   [`Power`, `P = V<sub>rms</sub><sup>2</sup>/R.`, `<p>P = 100/10 = <b>10 W</b></p>`]
  ],
  answer: `<b>P = 10 W</b>`
 },
 {
  variantOf: "L10-4",
  question: `<p>The load shown is at 230 V (rms) and absorbs 3.68 kW at 0.8 pf lagging. Find the rms load current.</p>${ENES205.figs.load()}`,
  input: { kind: "num", accept: [20], unit: "A", label: "I<sub>rms</sub>" },
  steps: [
   [`Apparent power`, `|S| = P/pf.`, `<p>|S| = 3680/0.8 = 4600 VA</p>`],
   [`Current`, `|S| = V<sub>rms</sub>I<sub>rms</sub>.`, `<p>I = 4600/230 = <b>20 A</b>; Q = 2760 var</p>`]
  ],
  answer: `<b>I<sub>rms</sub> = 20 A</b>`
 },
 {
  variantOf: "L10-5",
  question: `<p>The source voltage is rms. Find the average power absorbed by the load Z<sub>L</sub>.</p>${ENES205.figs.lineLoad("120∠0° V", "0.5 + j1 Ω", "5.5 + j7 Ω")}`,
  input: { kind: "num", accept: [792], unit: "W", label: "P<sub>load</sub>" },
  steps: [
   [`Current`, `Total impedance in series.`, `<p>Z = 6 + j8 = 10∠53.13° Ω, &nbsp; |I| = 120/10 = 12 A rms</p>`],
   [`Load power`, `P = |I|<sup>2</sup>R<sub>L</sub>.`, `<p>P<sub>load</sub> = 144 × 5.5 = <b>792 W</b>; line 72 W; total 864 W = 120 × 12 × 0.6 ✔</p>`]
  ],
  answer: `<b>P<sub>load</sub> = 792 W</b>`
 },
 {
  variantOf: "L10-6",
  question: `<p>The source is 120 V (rms). Find the rms source current I.</p>${ENES205.figs.acPar("120 V rms", "30 Ω", "−j40 Ω")}`,
  input: { kind: "num", accept: [5], unit: "A", label: "|I|" },
  steps: [
   [`Branch powers`, `S = V<sup>2</sup>/Z* for each branch.`, `<p>P = 120<sup>2</sup>/30 = 480 W, &nbsp; Q = 120<sup>2</sup>/(−40) = −360 var</p>`],
   [`Current`, `|S| = V|I|.`, `<p>|S| = 600 VA ⇒ |I| = 600/120 = <b>5 A</b></p>`]
  ],
  answer: `<b>|I| = 5 A</b>`
 },
 {
  variantOf: "L10-7",
  question: `<p>The source is given as an amplitude, not rms. Find the average power delivered.</p>${ENES205.figs.rlSer("100 cos 1000t V", "40 Ω", "30 mH")}`,
  input: { kind: "num", accept: [80], unit: "W", label: "P" },
  steps: [
   [`Impedance`, `jωL = j30.`, `<p>Z = 40 + j30 = 50∠36.87° Ω</p>`],
   [`Current amplitude`, `I<sub>m</sub> = V<sub>m</sub>/|Z|.`, `<p>I<sub>m</sub> = 100/50 = 2 A</p>`],
   [`Power`, `With amplitudes, P = ½I<sub>m</sub><sup>2</sup>R.`, `<p>P = ½(4)(40) = <b>80 W</b></p>`]
  ],
  answer: `<b>P = 80 W</b>`
 }
]);

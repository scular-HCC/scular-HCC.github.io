/* Lecture 8: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(8, [
 {
  variantOf: "L08-1",
  question: `<p>Find α and ω<sub>0</sub> for this parallel RLC circuit and classify its natural response.</p>${ENES205.figs.par("125 Ω", "40 mH", "1 µF")}`,
  choices: [`α = 4000 s<sup>−1</sup>, ω<sub>0</sub> = 5000 rad/s, overdamped`,
            `α = 4000 s<sup>−1</sup>, ω<sub>0</sub> = 5000 rad/s, underdamped (ω<sub>d</sub> = 3000 rad/s)`,
            `α = 5000 s<sup>−1</sup>, ω<sub>0</sub> = 4000 rad/s, overdamped`,
            `α = 4000 s<sup>−1</sup>, ω<sub>0</sub> = 4000 rad/s, critically damped`],
  correct: ["B"],
  steps: [
   [`Neper frequency`, `α = 1/(2RC).`, `<p>α = 1/(2 × 125 × 10<sup>−6</sup>) = 4000 s<sup>−1</sup></p>`],
   [`Resonant frequency`, `ω<sub>0</sub> = 1/√(LC).`, `<p>ω<sub>0</sub> = 1/√(0.04 × 10<sup>−6</sup>) = 5000 rad/s</p>`],
   [`Classify`, `α &lt; ω<sub>0</sub>.`, `<p>Underdamped, ω<sub>d</sub> = √(5000<sup>2</sup> − 4000<sup>2</sup>) = 3000 rad/s</p>`]
  ],
  answer: `<b>Underdamped</b>: α = 4000 s<sup>−1</sup>, ω<sub>0</sub> = 5000 rad/s, ω<sub>d</sub> = 3000 rad/s`
 },
 {
  variantOf: "L08-2",
  question: `<p>At t = 0, v(0) = 15 V and i<sub>L</sub>(0) = 0.</p>
<p>Find v(t) and the time at which v first crosses zero.</p>${ENES205.figs.par("100 Ω", "62.5 mH", "1 µF")}`,
  input: { kind: "num", accept: [0.2310], unit: "ms", label: "Zero-crossing time" },
  steps: [
   [`Roots`, `α = 1/(2RC), ω<sub>0</sub> = 1/√(LC).`, `<p>α = 5000, ω<sub>0</sub> = 4000: overdamped. s<sub>1,2</sub> = −5000 ± 3000 = −2000, −8000 s<sup>−1</sup></p>`],
   [`Initial slope`, `i<sub>C</sub>(0<sup>+</sup>) = −V<sub>0</sub>/R − I<sub>0</sub>.`, `<p>i<sub>C</sub> = −0.15 A, &nbsp; dv/dt(0<sup>+</sup>) = −150 000 V/s</p>`],
   [`Constants`, `Match v(0) and dv/dt(0).`, `<p>A<sub>1</sub> + A<sub>2</sub> = 15, &nbsp; −2000A<sub>1</sub> − 8000A<sub>2</sub> = −150 000 ⇒ A<sub>2</sub> = 20, A<sub>1</sub> = −5<br>v = −5e<sup>−2000t</sup> + 20e<sup>−8000t</sup> V</p>`],
   [`Zero crossing`, `5e<sup>−2000t</sup> = 20e<sup>−8000t</sup>.`, `<p>e<sup>6000t</sup> = 4 ⇒ t = ln 4/6000 = <b>0.231 ms</b></p>`]
  ],
  answer: `<b>v = −5e<sup>−2000t</sup> + 20e<sup>−8000t</sup> V; zero at t ≈ 0.231 ms</b>`
 },
 {
  variantOf: "L08-3",
  question: `<p>What resistance R makes this parallel RLC circuit critically damped?</p>${ENES205.figs.par("R = ?", "0.5 H", "2 µF")}`,
  input: { kind: "num", accept: [250], unit: "Ω", label: "R" },
  steps: [
   [`Condition`, `α = ω<sub>0</sub> ⇒ R = ½√(L/C).`, `<p>R = ½√(0.5/2×10<sup>−6</sup>) = ½√250 000 = <b>250 Ω</b></p>`],
   [`Check`, `α = 1/(2RC).`, `<p>α = 1/(2 × 250 × 2 µ) = 1000 = ω<sub>0</sub> ✔</p>`]
  ],
  answer: `<b>R = 250 Ω</b>`
 },
 {
  variantOf: "L08-4",
  question: `<p>The 2 µF capacitor is charged to 32 V when the switch closes at t = 0 (the inductor has no current). What is the amplitude B<sub>2</sub> in i = B<sub>2</sub>e<sup>−αt</sup> sin ω<sub>d</sub>t?</p>${ENES205.figs.ser("600 Ω", "0.5 H", "2 µF", null, "32 V")}`,
  input: { kind: "num", accept: [80], unit: "mA", label: "B<sub>2</sub>" },
  steps: [
   [`α and ω₀`, `Series: α = R/(2L), ω<sub>0</sub> = 1/√(LC).`, `<p>α = 600 s<sup>−1</sup>, ω<sub>0</sub> = 1000 rad/s, ω<sub>d</sub> = 800 rad/s (underdamped)</p>`],
   [`Initial slope`, `i(0) = 0, so all 32 V is across L at 0<sup>+</sup>.`, `<p>di/dt(0<sup>+</sup>) = 32/0.5 = 64 A/s</p>`],
   [`Match`, `ω<sub>d</sub>B<sub>2</sub> = di/dt(0).`, `<p>B<sub>2</sub> = 64/800 = 0.08 A = <b>80 mA</b>; i = 80e<sup>−600t</sup> sin 800t mA</p>`]
  ],
  answer: `<b>B<sub>2</sub> = 80 mA</b>`
 },
 {
  variantOf: "L08-5",
  question: `<p>This series RLC, at rest, is switched onto a 20 V source at t = 0. Find the peak value of v<sub>C</sub>.</p>${ENES205.figs.ser("600 Ω", "0.5 H", "2 µF", "20 V")}`,
  input: { kind: "num", accept: [21.9], unit: "V", label: "Peak v<sub>C</sub>" },
  steps: [
   [`Form`, `α = 600, ω<sub>d</sub> = 800, final value 20 V.`, `<p>v<sub>C</sub> = 20 + e<sup>−600t</sup>(B<sub>1</sub>′cos 800t + B<sub>2</sub>′sin 800t)</p>`],
   [`Constants`, `v<sub>C</sub>(0) = 0 and dv<sub>C</sub>/dt(0) = 0.`, `<p>B<sub>1</sub>′ = −20, &nbsp; B<sub>2</sub>′ = 600(−20)/800 = −15</p>`],
   [`Peak`, `At t = π/ω<sub>d</sub>.`, `<p>v<sub>C</sub> = 20(1 + e<sup>−600π/800</sup>) = 20(1.095) = <b>21.9 V</b></p>`]
  ],
  answer: `<b>Peak v<sub>C</sub> ≈ 21.9 V</b> at t ≈ 3.93 ms`
 },
 {
  variantOf: "L08-6",
  question: `<p>No energy is stored when the 20 mA dc source is applied at t = 0. Find i<sub>L</sub> at t = 0.5 ms.</p>${ENES205.figs.par("100 Ω", "62.5 mH", "1 µF", "20 mA, t ≥ 0")}`,
  input: { kind: "num", accept: [10.31], unit: "mA", label: "i<sub>L</sub>(0.5 ms)" },
  steps: [
   [`Roots`, `α = 5000, ω<sub>0</sub> = 4000.`, `<p>s<sub>1,2</sub> = −2000, −8000 s<sup>−1</sup></p>`],
   [`Form`, `Final i<sub>L</sub> = source current.`, `<p>i<sub>L</sub> = 20 + A<sub>1</sub>e<sup>−2000t</sup> + A<sub>2</sub>e<sup>−8000t</sup> mA</p>`],
   [`Constants`, `i<sub>L</sub>(0) = 0, di<sub>L</sub>/dt(0) = v(0)/L = 0.`, `<p>A<sub>1</sub> = −4A<sub>2</sub>, A<sub>1</sub> + A<sub>2</sub> = −20 ⇒ A<sub>2</sub> = 6.67, A<sub>1</sub> = −26.67 mA</p>`],
   [`Evaluate`, `At 0.5 ms the exponents are −1 and −4.`, `<p>i<sub>L</sub> = 20 − 26.67(0.368) + 6.67(0.0183) = <b>10.3 mA</b></p>`]
  ],
  answer: `<b>i<sub>L</sub>(0.5 ms) ≈ 10.3 mA</b>`
 },
 {
  variantOf: "L08-7",
  question: `<p>Which statements are true? Select all that apply.</p>`,
  multi: true,
  choices: [`Lowering R in a <b>parallel</b> RLC adds damping.`,
            `Lowering R in a <b>series</b> RLC adds damping.`,
            `An underdamped response rings at ω<sub>d</sub>, which is less than ω<sub>0</sub>.`,
            `An overdamped response has two equal real roots.`,
            `In a series RLC step response we solve for v<sub>C</sub> because its final value is the source voltage.`],
  correct: ["A", "C", "E"],
  steps: [
   [`Effect of R`, `Parallel: α = 1/(2RC); series: α = R/(2L).`, `<p>A ✔. B is false: lower R in series means smaller α, more ringing.</p>`],
   [`Root types`, `Overdamped: two distinct real roots; critically damped: equal roots.`, `<p>C ✔ (ω<sub>d</sub> = √(ω<sub>0</sub><sup>2</sup> − α<sup>2</sup>)). D is false.</p>`],
   [`Step responses`, `C is open in dc steady state.`, `<p>E ✔.</p>`]
  ],
  answer: `<b>A, C and E</b>`
 }
]);

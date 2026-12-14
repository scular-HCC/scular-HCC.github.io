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
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  variantOf: "L08-8",
  question: `<p>What kind of natural response does this parallel RLC circuit have?</p>${ENES205.figs.par("50 Ω", "10 mH", "1 µF")}`,
  choices: [`Overdamped`, `Underdamped`, `Critically damped`, `Undamped (lossless, rings forever)`],
  correct: ["C"],
  steps: [
   [`Neper frequency`, `Parallel: α = 1/(2RC).`,
    `<p>α = 1/(2 × 50 × 1 µF) = 10000 s<sup>−1</sup></p>`],
   [`Resonant frequency`, `ω<sub>0</sub> = 1/√(LC).`,
    `<p>ω<sub>0</sub> = 1/√(0.01 × 0.000001) = 10000 rad/s</p>`],
   [`Compare`, `α &gt; ω<sub>0</sub>: overdamped; α = ω<sub>0</sub>: critical; α &lt; ω<sub>0</sub>: underdamped. Undamped needs α = 0 (R → ∞ in parallel).`,
    `<p>α = ω<sub>0</sub> ⇒ <b>critically damped</b></p>`]
  ],
  answer: `<b>Critically damped</b> (α = 10000 s<sup>−1</sup>, ω<sub>0</sub> = 10000 rad/s)`
 },
 {
  variantOf: "L08-9",
  question: `<p>Find the characteristic roots s<sub>1</sub> and s<sub>2</sub> of this parallel RLC circuit. Enter the root closer to zero, s<sub>1</sub>.</p>${ENES205.figs.par("200 Ω", "500 mH", "2 µF")}`,
  input: {kind: "num", accept: [-500.0], unit: "s<sup>−1</sup>", label: "s<sub>1</sub>"},
  steps: [
   [`α and ω₀`, `α = 1/(2RC), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 1250 s<sup>−1</sup>, ω<sub>0</sub> = 1000 rad/s: α &gt; ω<sub>0</sub>, overdamped</p>`],
   [`Roots`, `s<sub>1,2</sub> = −α ± √(α² − ω<sub>0</sub>²).`,
    `<p>√(1250² − 1000²) = 750<br>s<sub>1</sub> = <b>−500 s<sup>−1</sup></b>, s<sub>2</sub> = −2000 s<sup>−1</sup></p>`],
   [`Check`, `s<sub>1</sub>s<sub>2</sub> = ω<sub>0</sub>² and s<sub>1</sub> + s<sub>2</sub> = −2α.`,
    `<p>(−500)(−2000) = 1000000 = ω<sub>0</sub>² ✔</p>`]
  ],
  answer: `<b>s<sub>1</sub> = −500 s<sup>−1</sup></b>, s<sub>2</sub> = −2000 s<sup>−1</sup>`
 },
 {
  variantOf: "L08-10",
  question: `<p>At t = 0 the capacitor voltage is v(0) = 20 V and the inductor carries i<sub>L</sub>(0) = 50 mA downward. Find dv/dt at t = 0<sup>+</sup>.</p>${ENES205.figs.par("500 Ω", "200 mH", "4 µF")}`,
  input: {kind: "num", accept: [-22.5], unit: "kV/s", label: "dv/dt(0<sup>+</sup>)"},
  steps: [
   [`KCL at the top node`, `The three downward currents sum to zero: v/R + i<sub>L</sub> + i<sub>C</sub> = 0.`,
    `<p>i<sub>C</sub>(0<sup>+</sup>) = −20/500 − 0.05 = −90 mA</p>`],
   [`Capacitor law`, `i<sub>C</sub> = C dv/dt.`,
    `<p>dv/dt(0<sup>+</sup>) = −0.09/4 µF = <b>−22.5 kV/s</b></p>`],
   [`Use`, `With v(0) this is the second equation for the two constants.`,
    `<p>The voltage starts by falling, since both the resistor and the inductor draw current from the capacitor.</p>`]
  ],
  answer: `<b>dv/dt(0<sup>+</sup>) = −22.5 kV/s</b>`
 },
 {
  variantOf: "L08-11",
  question: `<p>Find the damped radian frequency ω<sub>d</sub> of this parallel RLC circuit.</p>${ENES205.figs.par("100 Ω", "640 mH", "25 µF")}`,
  input: {kind: "num", accept: [150.0], unit: "rad/s", label: "ω<sub>d</sub>"},
  steps: [
   [`α and ω₀`, `α = 1/(2RC), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 200 s<sup>−1</sup>, ω<sub>0</sub> = 250 rad/s: underdamped</p>`],
   [`Damped frequency`, `ω<sub>d</sub> = √(ω<sub>0</sub>² − α²).`,
    `<p>ω<sub>d</sub> = √(250² − 200²) = <b>150 rad/s</b></p>`],
   [`Interpret`, `The response is e<sup>−αt</sup>(B<sub>1</sub>cos ω<sub>d</sub>t + B<sub>2</sub>sin ω<sub>d</sub>t).`,
    `<p>It rings at f<sub>d</sub> = 23.9 Hz and the envelope decays with 1/α = 5 ms.</p>`]
  ],
  answer: `<b>ω<sub>d</sub> = 150 rad/s</b>`
 },
 {
  variantOf: "L08-12",
  question: `<p>The capacitor is uncharged and i<sub>L</sub>(0) = 60 mA (downward). Write v(t) = e<sup>−αt</sup>(B<sub>1</sub>cos ω<sub>d</sub>t + B<sub>2</sub>sin ω<sub>d</sub>t) and find B<sub>2</sub>.</p>${ENES205.figs.par("100 Ω", "640 mH", "25 µF")}`,
  input: {kind: "num", accept: [-16.0], unit: "V", label: "B<sub>2</sub>"},
  steps: [
   [`α, ω₀, ω_d`, `α = 1/(2RC), ω<sub>0</sub> = 1/√(LC), ω<sub>d</sub> = √(ω<sub>0</sub>² − α²).`,
    `<p>α = 200 s<sup>−1</sup>, ω<sub>0</sub> = 250 rad/s, ω<sub>d</sub> = 150 rad/s</p>`],
   [`Initial value`, `v(0) = B<sub>1</sub>.`,
    `<p>B<sub>1</sub> = 0</p>`],
   [`Initial slope`, `dv/dt(0<sup>+</sup>) = i<sub>C</sub>(0<sup>+</sup>)/C = (−V<sub>0</sub>/R − I<sub>0</sub>)/C = −αB<sub>1</sub> + ω<sub>d</sub>B<sub>2</sub>.`,
    `<p>dv/dt(0<sup>+</sup>) = (0 − 0.06)/25 µF = −2400 V/s<br>B<sub>2</sub> = −2400/150 = <b>−16 V</b></p>`],
   [`Result`, ``,
    `<p>v = −16e<sup>−200t</sup> sin 150t V</p>`]
  ],
  answer: `<b>B<sub>2</sub> = −16 V</b>`
 },
 {
  variantOf: "L08-13",
  question: `<p>The capacitor is charged and the switch closes at t = 0. What resistance R critically damps this series RLC circuit?</p>${ENES205.figs.ser("R = ?", "400 mH", "100 nF", null, "V_0")}`,
  input: {kind: "num", accept: [4000.0], unit: "Ω", label: "R"},
  steps: [
   [`Series α`, `Series RLC: α = R/(2L), ω<sub>0</sub> = 1/√(LC).`,
    `<p>ω<sub>0</sub> = 1/√(0.4 × 100 nF) = 5000 rad/s</p>`],
   [`Critical`, `α = ω<sub>0</sub> ⇒ R = 2L·ω<sub>0</sub> = 2√(L/C).`,
    `<p>R = 2√(0.4/0.0000001) = <b>4000 Ω</b></p>`],
   [`Compare with parallel`, `Parallel needs R = ½√(L/C); in series a larger R adds damping.`,
    `<p>Any R &gt; 4000 Ω gives an overdamped series response.</p>`]
  ],
  answer: `<b>R = 4000 Ω</b>`
 },
 {
  variantOf: "L08-14",
  question: `<p>v(0) = 8 V and the inductor carries no current at t = 0. Show that the response is critically damped, find v(t) and the time when v crosses zero.</p>${ENES205.figs.par("250 Ω", "1 H", "4 µF")}`,
  input: {kind: "num", accept: [2.0], unit: "ms", label: "Zero-crossing time"},
  steps: [
   [`Classify`, `α = 1/(2RC), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 500 s<sup>−1</sup> = ω<sub>0</sub>: critically damped, v = (D<sub>1</sub>t + D<sub>2</sub>)e<sup>−αt</sup></p>`],
   [`Initial value`, `v(0) = D<sub>2</sub>.`,
    `<p>D<sub>2</sub> = 8 V</p>`],
   [`Initial slope`, `dv/dt(0) = (−V<sub>0</sub>/R − I<sub>0</sub>)/C = D<sub>1</sub> − αD<sub>2</sub>.`,
    `<p>dv/dt(0) = −8000 V/s ⇒ D<sub>1</sub> = −8000 + 500(8) = −4000 V/s</p>`],
   [`Zero crossing`, `e<sup>−αt</sup> is never zero, so D<sub>1</sub>t + D<sub>2</sub> = 0.`,
    `<p>v = (−4000t + 8)e<sup>−500t</sup> V<br>t = 8/4000 = <b>2 ms</b></p>`]
  ],
  answer: `<b>t = 2 ms</b>`
 },
 {
  variantOf: "L08-15",
  question: `<p>The capacitor is charged to 25 V and the inductor has no current when the switch closes at t = 0. Find di/dt at t = 0<sup>+</sup>.</p>${ENES205.figs.ser("250 Ω", "250 mH", "4 µF", null, "25 V")}`,
  input: {kind: "num", accept: [100.0], unit: "A/s", label: "di/dt(0<sup>+</sup>)"},
  steps: [
   [`Continuity`, `i<sub>L</sub> cannot jump, so i(0<sup>+</sup>) = 0; v<sub>C</sub> cannot jump either.`,
    `<p>i(0<sup>+</sup>) = 0, v<sub>C</sub>(0<sup>+</sup>) = 25 V</p>`],
   [`KVL at 0⁺`, `With no current there is no drop across R, so the whole capacitor voltage appears across L.`,
    `<p>v<sub>L</sub>(0<sup>+</sup>) = 25 V</p>`],
   [`Inductor law`, `v<sub>L</sub> = L di/dt.`,
    `<p>di/dt(0<sup>+</sup>) = 25/0.25 = <b>100 A/s</b></p>`]
  ],
  answer: `<b>100 A/s</b>`
 },
 {
  variantOf: "L08-16",
  question: `<p>The circuit is at rest when the switch closes at t = 0. When does v<sub>C</sub> reach its first (largest) peak?</p>${ENES205.figs.ser("280 Ω", "200 mH", "2 µF", "50 V", null)}`,
  input: {kind: "num", accept: [2.21591], unit: "ms", label: "t<sub>peak</sub>"},
  steps: [
   [`α, ω₀, ω_d (series)`, `α = R/(2L), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 700 s<sup>−1</sup>, ω<sub>0</sub> = 1580 rad/s ⇒ underdamped, ω<sub>d</sub> = 1420 rad/s</p>`],
   [`Form`, `v<sub>C</sub>(0) = 0 and dv<sub>C</sub>/dt(0) = i(0)/C = 0.`,
    `<p>v<sub>C</sub> = 50 − 50e<sup>−αt</sup>(cos ω<sub>d</sub>t + (α/ω<sub>d</sub>)sin ω<sub>d</sub>t)</p>`],
   [`First peak`, `dv<sub>C</sub>/dt ∝ e<sup>−αt</sup>sin ω<sub>d</sub>t, which is first zero again at ω<sub>d</sub>t = π.`,
    `<p>t = π/1420 = <b>2.22 ms</b>, where v<sub>C</sub> = 50(1 + e<sup>−απ/ω<sub>d</sub></sup>) = 60.6 V</p>`]
  ],
  answer: `<b>t ≈ 2.22 ms</b>`
 },
 {
  variantOf: "L08-17",
  question: `<p>No energy is stored before the switch closes at t = 0. Find i(t). How large is the largest current?</p>${ENES205.figs.ser("1 kΩ", "1 H", "6.25 µF", "20 V", null)}`,
  input: {kind: "num", accept: [15.749], unit: "mA", label: "i<sub>max</sub>"},
  steps: [
   [`Roots`, `Series: α = R/(2L), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 500, ω<sub>0</sub> = 400: overdamped, s<sub>1,2</sub> = −200, −800 s<sup>−1</sup></p>`],
   [`Current`, `i(0) = 0 and L di/dt(0) = V<sub>s</sub> (C is uncharged, R carries no current), so i = K(e<sup>s₁t</sup> − e<sup>s₂t</sup>) with K(s<sub>1</sub> − s<sub>2</sub>) = V<sub>s</sub>/L.`,
    `<p>K = 20/(1 × 600) = 33.3 mA<br>i = 33.3(e<sup>−200t</sup> − e<sup>−800t</sup>) mA</p>`],
   [`Peak`, `di/dt = 0 ⇒ s<sub>1</sub>e<sup>s₁t</sup> = s<sub>2</sub>e<sup>s₂t</sup> ⇒ t = ln(s<sub>2</sub>/s<sub>1</sub>)/(s<sub>1</sub> − s<sub>2</sub>).`,
    `<p>t = ln(4)/600 = 2.31 ms<br>i<sub>max</sub> = 33.3(0.63 − 0.157) = <b>15.7 mA</b></p>`]
  ],
  answer: `<b>i<sub>max</sub> ≈ 15.7 mA</b> at t ≈ 2.31 ms`
 },
 {
  variantOf: "L08-18",
  question: `<p>No energy is stored when the dc source is applied at t = 0. Find the largest value reached by the inductor current i<sub>L</sub>.</p>${ENES205.figs.par("250 Ω", "400 mH", "10 µF", "50 mA, t ≥ 0")}`,
  input: {kind: "num", accept: [62.6913], unit: "mA", label: "Peak i<sub>L</sub>"},
  steps: [
   [`Roots`, `α = 1/(2RC), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 200 s<sup>−1</sup>, ω<sub>0</sub> = 500 rad/s: underdamped, ω<sub>d</sub> = 458 rad/s</p>`],
   [`Form`, `Solve for i<sub>L</sub>; its final value is the source current (L shorts R and C).`,
    `<p>i<sub>L</sub> = 50 + e<sup>−αt</sup>(B<sub>1</sub>′cos ω<sub>d</sub>t + B<sub>2</sub>′sin ω<sub>d</sub>t) mA</p>`],
   [`Constants`, `i<sub>L</sub>(0) = 0; di<sub>L</sub>/dt(0) = v(0)/L = 0.`,
    `<p>B<sub>1</sub>′ = −50 mA, B<sub>2</sub>′ = αB<sub>1</sub>′/ω<sub>d</sub> = −21.8 mA</p>`],
   [`Peak`, `di<sub>L</sub>/dt ∝ e<sup>−αt</sup>sin ω<sub>d</sub>t: first zero again at t = π/ω<sub>d</sub>.`,
    `<p>t = 6.86 ms: i<sub>L</sub> = 50(1 + e<sup>−1.37</sup>) = <b>62.7 mA</b></p>`]
  ],
  answer: `<b>62.7 mA</b>`
 },
 {
  variantOf: "L08-19",
  question: `<p>A 15 mV step is applied at t = 0. Find v<sub>o</sub>(t) and the time at which the second op amp saturates.</p>${ENES205.ckt({"w": 13.4, "h": 2.9, "alt": "Two cascaded integrating amplifiers: v_g = 15 mV through R_1 = 50 kΩ to the − input of op amp 1 with C_1 = 200 nF as feedback; its output v_o1 feeds R_2 = 250 kΩ to the − input of op amp 2 with C_2 = 400 nF as feedback; output v_o; ±12 V supplies", "parts": [["term", 0, 1, "v_g = 15 mV", "l"], ["R", 0, 1, 2.2, 1, "50 kΩ"], ["w", 2.2, 1, 3, 1], ["dot", 2.4, 1], ["p", [[2.4, 1], [2.4, -0.2]]], ["C", 2.4, -0.2, 5.6, -0.2, "200 nF"], ["p", [[5.6, -0.2], [5.6, 1.5]]], ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3], ["dot", 5.6, 1.5], ["w", 5, 1.5, 6.0, 1.5], ["w", 6.0, 1.5, 6.0, 1], ["t", 5.95, 2.0, "v_{o1}"], ["R", 6.0, 1, 8.2, 1, "250 kΩ"], ["w", 8.2, 1, 9.0, 1], ["dot", 8.4, 1], ["p", [[8.4, 1], [8.4, -0.2]]], ["C", 8.4, -0.2, 11.6, -0.2, "400 nF"], ["p", [[11.6, -0.2], [11.6, 1.5]]], ["opamp", 9.0, 1.5], ["p", [[9.0, 2], [8.6, 2], [8.6, 2.3]]], ["gnd", 8.6, 2.3], ["dot", 11.6, 1.5], ["w", 11, 1.5, 12, 1.5], ["term", 12, 1.5, "v_o", "r"], ["t", 4.6, 2.75, "±12 V supplies"]], "x0": -1.4, "y0": -0.4})}`,
  input: {kind: "num", accept: [1.26491], unit: "s", label: "t<sub>sat</sub>"},
  steps: [
   [`Stage 1`, `dv<sub>o1</sub>/dt = −v<sub>g</sub>/(R<sub>1</sub>C<sub>1</sub>).`,
    `<p>1/(R<sub>1</sub>C<sub>1</sub>) = 100 s<sup>−1</sup> ⇒ v<sub>o1</sub> = −1.5t V</p>`],
   [`Stage 2`, `dv<sub>o</sub>/dt = −v<sub>o1</sub>/(R<sub>2</sub>C<sub>2</sub>), so d²v<sub>o</sub>/dt² = v<sub>g</sub>/(R<sub>1</sub>C<sub>1</sub>R<sub>2</sub>C<sub>2</sub>).`,
    `<p>1/(R<sub>2</sub>C<sub>2</sub>) = 10 s<sup>−1</sup>: d²v<sub>o</sub>/dt² = 100 × 10 × 0.015 = 15 V/s²<br>v<sub>o</sub> = 7.5t² V</p>`],
   [`Saturation`, `Check which op amp reaches the supply first.`,
    `<p>7.5t² = 12 ⇒ t = <b>1.26 s</b>; then v<sub>o1</sub> = −1.9 V, still inside the supplies ✔</p>`]
  ],
  answer: `<b>t ≈ 1.26 s</b>`
 },
 {
  variantOf: "L08-20",
  question: `<p>This is the natural response of an RLC circuit. What kind of response is it?</p>${ENES205.plot({"alt": "Natural response v(t)/V_0: a cosine that keeps the same amplitude for all time", "x": [0, 12], "y": [-1.2, 1.2], "lines": [[[0.0, 1.0], [0.1, 0.9801], [0.2, 0.9211], [0.3, 0.8253], [0.4, 0.6967], [0.5, 0.5403], [0.6, 0.3624], [0.7, 0.17], [0.8, -0.0292], [0.9, -0.2272], [1.0, -0.4161], [1.1, -0.5885], [1.2, -0.7374], [1.3, -0.8569], [1.4, -0.9422], [1.5, -0.99], [1.6, -0.9983], [1.7, -0.9668], [1.8, -0.8968], [1.9, -0.791], [2.0, -0.6536], [2.1, -0.4903], [2.2, -0.3073], [2.3, -0.1122], [2.4, 0.0875], [2.5, 0.2837], [2.6, 0.4685], [2.7, 0.6347], [2.8, 0.7756], [2.9, 0.8855], [3.0, 0.9602], [3.1, 0.9965], [3.2, 0.9932], [3.3, 0.9502], [3.4, 0.8694], [3.5, 0.7539], [3.6, 0.6084], [3.7, 0.4385], [3.8, 0.2513], [3.9, 0.054], [4.0, -0.1455], [4.1, -0.3392], [4.2, -0.5193], [4.3, -0.6787], [4.4, -0.8111], [4.5, -0.9111], [4.6, -0.9748], [4.7, -0.9997], [4.8, -0.9847], [4.9, -0.9304], [5.0, -0.8391], [5.1, -0.7143], [5.2, -0.561], [5.3, -0.3853], [5.4, -0.1943], [5.5, 0.0044], [5.6, 0.203], [5.7, 0.3935], [5.8, 0.5683], [5.9, 0.7204], [6.0, 0.8439], [6.1, 0.9336], [6.2, 0.9862], [6.3, 0.9994], [6.4, 0.9728], [6.5, 0.9074], [6.6, 0.8059], [6.7, 0.6722], [6.8, 0.5117], [6.9, 0.3308], [7.0, 0.1367], [7.1, -0.0628], [7.2, -0.2598], [7.3, -0.4465], [7.4, -0.6154], [7.5, -0.7597], [7.6, -0.8737], [7.7, -0.953], [7.8, -0.9942], [7.9, -0.9958], [8.0, -0.9577], [8.1, -0.8814], [8.2, -0.7699], [8.3, -0.6278], [8.4, -0.4607], [8.5, -0.2752], [8.6, -0.0787], [8.7, 0.1209], [8.8, 0.3157], [8.9, 0.498], [9.0, 0.6603], [9.1, 0.7964], [9.2, 0.9006], [9.3, 0.969], [9.4, 0.9988], [9.5, 0.9887], [9.6, 0.9392], [9.7, 0.8523], [9.8, 0.7314], [9.9, 0.5813], [10.0, 0.4081], [10.1, 0.2186], [10.2, 0.0204], [10.3, -0.1787], [10.4, -0.3706], [10.5, -0.5477], [10.6, -0.703], [10.7, -0.8303], [10.8, -0.9245], [10.9, -0.9818], [11.0, -1.0], [11.1, -0.9783], [11.2, -0.9176], [11.3, -0.8203], [11.4, -0.6903], [11.5, -0.5328], [11.6, -0.3541], [11.7, -0.1612], [11.8, 0.038], [11.9, 0.2358], [12.0, 0.4242]]], "xt": [0, 4, 8, 12], "yt": [-1, 0, 1], "xl": "t [ms]", "yl": "v/V_0"})}`,
  choices: [`Overdamped`, `Critically damped`, `Underdamped`, `Undamped (lossless, rings forever)`],
  correct: ["D"],
  steps: [
   [`Over- or critically damped`, `These never oscillate; v crosses zero at most once.`,
    `<p>The graph crosses zero many times, so it is neither.</p>`],
   [`Oscillating responses`, `Look at the amplitude.`,
    `<p>It oscillates with constant amplitude: α = 0, the roots are ±jω<sub>0</sub>; there is no resistance to dissipate energy.</p>`]
  ],
  answer: `<b>Undamped (lossless, rings forever)</b>`
 },
 {
  variantOf: "L08-21",
  question: `<p>The charged capacitor is switched into the series loop at t = 0. At what frequency (in Hz) does the current ring?</p>${ENES205.figs.ser("40 Ω", "20 mH", "2 µF", null, "15 V")}`,
  input: {kind: "num", accept: [779.697], unit: "Hz", label: "f<sub>d</sub>"},
  steps: [
   [`Series α and ω₀`, `α = R/(2L) for series (not 1/(2RC)).`,
    `<p>α = 40/(2 × 0.02) = 1000 s<sup>−1</sup>, ω<sub>0</sub> = 5000 rad/s</p>`],
   [`Damped frequency`, `ω<sub>d</sub> = √(ω<sub>0</sub>² − α²).`,
    `<p>ω<sub>d</sub> = 4900 rad/s</p>`],
   [`Hertz`, `f = ω/(2π).`,
    `<p>f<sub>d</sub> = 4900/(2π) = <b>780 Hz</b></p>`]
  ],
  answer: `<b>780 Hz</b>`
 }
]);

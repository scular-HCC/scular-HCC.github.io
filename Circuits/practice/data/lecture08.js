/* Lecture 8 practice problems: Natural and Step Responses of RLC Circuits (Nilsson & Riedel §8.1–8.5). */
ENES205.figs = ENES205.figs || {};
/* Lecture 8 figures: RLC circuits */
ENES205.figs.par = function (r, l, c, src) {
  var x = src ? 1.6 : 0, p = [];
  if (src) p.push(["I", 0, 2.2, 0, 0, src, { side: "l" }], ["dot", x, 0], ["dot", x, 2.2]);
  p.push(["R", x, 0, x, 2.2, r, { side: "r" }], ["L", x + 2.4, 0, x + 2.4, 2.2, l, { side: "r" }], ["arr", x + 2.05, 0.75, x + 2.05, 1.45, "i_L", "l"],
         ["C", x + 4.6, 0, x + 4.6, 2.2, c, { side: "r" }], ["pm", x + 6.0, 0.6, x + 6.0, 1.6, "v"],
         ["w", 0, 0, x + 4.6, 0], ["w", 0, 2.2, x + 4.6, 2.2], ["dot", x + 2.4, 0], ["dot", x + 2.4, 2.2]);
  return ENES205.ckt({ w: x + 6.1, h: 2.2, x0: src ? -1.6 : 0, alt: (src ? "A " + src + " current source (arrow up) in parallel with " : "Parallel ") + "R = " + r + ", L = " + l + " and C = " + c + "; v across them (+ on top); i_L downward in the inductor", parts: p });
};
ENES205.figs.ser = function (r, l, c, vs, v0) {
  /* vs: a source switched in at t = 0; otherwise the charged capacitor (v0) is switched into the loop */
  var p = [["R", 1.4, 0, 3, 0, r], ["L", 3, 0, 4.6, 0, l], ["C", 4.6, 0, 4.6, 2.2, c, { side: "l" }], ["pm", 5.15, 0.6, 5.15, 1.6, "v_C"], ["w", 0, 2.2, 4.6, 2.2]];
  if (vs) p.push(["V", 0, 0.9, 0, 2.2, vs, { side: "l" }], ["w", 0, 0, 0, 0.9], ["S", 0, 0, 1.4, 0, "t = 0"]);
  else p.push(["w", 0, 0, 1.4, 0], ["S", 0, 0, 0, 2.2, "closes at t = 0", { side: "l" }], ["arr", 0.6, 0.75, 0.6, 1.45, "i", "r"], ["t", 4.6, 2.65, "v_C(0) = " + v0]);
  return ENES205.ckt({ w: 5.4, h: 2.2, x0: vs ? 0 : -1.4, alt: "Series loop: " + (vs ? vs + " source and a switch that closes at t = 0, " : "a switch that closes at t = 0, ") + "R = " + r + ", L = " + l + " and C = " + c + "; v_C + on top" + (vs ? "" : "; v_C(0) = " + v0 + "; i flows the way the capacitor discharges (down through the switch)"), parts: p });
};

ENES205.addQuestions(8, [
 {
  topic: `Classifying a parallel RLC response`, ref: `Lecture 8 §8.1–8.2 — three kinds of natural response`, slide: 6, difficulty: 1,
  question: `<p>Find α and ω<sub>0</sub> for this parallel RLC circuit and classify its natural response.</p>${ENES205.figs.par("500 Ω", "50 mH", "0.2 µF")}`,
  choices: [`α = 5000 s<sup>−1</sup>, ω<sub>0</sub> = 10 000 rad/s, underdamped (ω<sub>d</sub> = 8660 rad/s)`,
            `α = 5000 s<sup>−1</sup>, ω<sub>0</sub> = 10 000 rad/s, overdamped`,
            `α = 5000 s<sup>−1</sup>, ω<sub>0</sub> = 5000 rad/s, critically damped`,
            `α = 10 000 s<sup>−1</sup>, ω<sub>0</sub> = 5000 rad/s, overdamped`],
  correct: ["A"],
  steps: [
   [`Neper frequency`, `Parallel RLC: α = 1/(2RC).`,
    `<p>α = 1/(2 × 500 × 0.2×10<sup>−6</sup>) = 5000 s<sup>−1</sup></p>`],
   [`Resonant frequency`, `ω<sub>0</sub> = 1/√(LC).`,
    `<p>ω<sub>0</sub> = 1/√(0.05 × 0.2×10<sup>−6</sup>) = 1/√(10<sup>−8</sup>) = 10 000 rad/s</p>`],
   [`Classify`, `α &lt; ω<sub>0</sub> → complex roots → underdamped; ω<sub>d</sub> = √(ω<sub>0</sub><sup>2</sup> − α<sup>2</sup>).`,
    `<p>Underdamped, ω<sub>d</sub> = √(10<sup>8</sup> − 2.5×10<sup>7</sup>) = 8660 rad/s</p>`]
  ],
  answer: `<b>α = 5000 s<sup>−1</sup>, ω<sub>0</sub> = 10 000 rad/s: underdamped</b>`
 },
 {
  topic: `An overdamped natural response`, ref: `Lecture 8 §8.2 — Example 1, an overdamped response`, slide: 8, difficulty: 3,
  question: `<p>At t = 0, v(0) = 12 V and i<sub>L</sub>(0) = 0.</p>
<p>Find v(t) and the time at which v first crosses zero.</p>${ENES205.figs.par("200 Ω", "0.25 H", "1 µF")}`,
  input: { kind: "num", accept: [0.4621], unit: "ms", label: "Zero-crossing time" },
  steps: [
   [`α, ω₀ and the roots`, `α = 1/(2RC), ω<sub>0</sub> = 1/√(LC), s = −α ± √(α<sup>2</sup> − ω<sub>0</sub><sup>2</sup>).`,
    `<p>α = 2500 s<sup>−1</sup>, ω<sub>0</sub> = 2000 rad/s: overdamped.<br>s<sub>1,2</sub> = −2500 ± 1500 = −1000, −4000 s<sup>−1</sup></p>`],
   [`Initial slope`, `i<sub>C</sub>(0<sup>+</sup>) = −V<sub>0</sub>/R − I<sub>0</sub>; dv/dt(0<sup>+</sup>) = i<sub>C</sub>(0<sup>+</sup>)/C.`,
    `<p>i<sub>C</sub>(0<sup>+</sup>) = −12/200 − 0 = −60 mA, &nbsp; dv/dt(0<sup>+</sup>) = −60 000 V/s</p>`],
   [`Two equations`, `v = A<sub>1</sub>e<sup>s₁t</sup> + A<sub>2</sub>e<sup>s₂t</sup>: match v(0) and dv/dt(0).`,
    `<p>A<sub>1</sub> + A<sub>2</sub> = 12, &nbsp; −1000A<sub>1</sub> − 4000A<sub>2</sub> = −60 000<br>A<sub>2</sub> = 16, A<sub>1</sub> = −4: &nbsp; v = −4e<sup>−1000t</sup> + 16e<sup>−4000t</sup> V</p>`],
   [`Zero crossing`, `Set the two terms equal and take logs.`,
    `<p>4e<sup>−1000t</sup> = 16e<sup>−4000t</sup> ⇒ e<sup>3000t</sup> = 4 ⇒ t = ln 4/3000 = <b>0.462 ms</b></p>`]
  ],
  answer: `<b>v = −4e<sup>−1000t</sup> + 16e<sup>−4000t</sup> V; zero at t ≈ 0.462 ms</b>`
 },
 {
  topic: `Critical damping`, ref: `Lecture 8 §8.2 — Your turn 1, critical damping`, slide: 10, difficulty: 2,
  question: `<p>What resistance R makes this parallel RLC circuit critically damped?</p>${ENES205.figs.par("R = ?", "0.2 H", "5 µF")}`,
  input: { kind: "num", accept: [100], unit: "Ω", label: "R" },
  steps: [
   [`Condition`, `Critical damping: α = ω<sub>0</sub>.`,
    `<p>1/(2RC) = 1/√(LC)</p>`],
   [`Solve for R`, `Rearrange: R = ½√(L/C).`,
    `<p>R = ½√(0.2/5×10<sup>−6</sup>) = ½√40 000 = ½ × 200 = <b>100 Ω</b></p>`],
   [`Check and interpret`, `In a parallel RLC, larger R means smaller α.`,
    `<p>α = 1/(2 × 100 × 5 µ) = 1000 = ω<sub>0</sub> ✔. R &gt; 100 Ω gives an underdamped (ringing) response.</p>`]
  ],
  answer: `<b>R = 100 Ω</b>`
 },
 {
  topic: `A series RLC discharge`, ref: `Lecture 8 §8.4 — Example 4, a series RLC discharges`, slide: 16, difficulty: 3,
  question: `<p>The 1 µF capacitor is charged to 40 V when the switch closes at t = 0 (the inductor has no current). Find i(t). What is the amplitude B<sub>2</sub> in i = B<sub>2</sub>e<sup>−αt</sup> sin ω<sub>d</sub>t?</p>${ENES205.figs.ser("1200 Ω", "1 H", "1 µF", null, "40 V")}`,
  input: { kind: "num", accept: [50], unit: "mA", label: "B<sub>2</sub>" },
  steps: [
   [`α and ω₀ (series)`, `Series RLC: α = R/(2L), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 1200/2 = 600 s<sup>−1</sup>, &nbsp; ω<sub>0</sub> = 1/√(10<sup>−6</sup>) = 1000 rad/s</p>`],
   [`Classify`, `α &lt; ω<sub>0</sub>.`,
    `<p>Underdamped: ω<sub>d</sub> = √(1000<sup>2</sup> − 600<sup>2</sup>) = 800 rad/s</p>`],
   [`Initial conditions`, `i(0<sup>+</sup>) = i<sub>L</sub>(0<sup>−</sup>) = 0, so B<sub>1</sub> = 0. KVL at 0<sup>+</sup>: no current, so no drop across R.`,
    `<p>v<sub>L</sub>(0<sup>+</sup>) = 40 V, &nbsp; di/dt(0<sup>+</sup>) = 40/1 = 40 A/s</p>`],
   [`Match the slope`, `d/dt[B<sub>2</sub>e<sup>−αt</sup>sin ω<sub>d</sub>t] at 0 is ω<sub>d</sub>B<sub>2</sub>.`,
    `<p>800B<sub>2</sub> = 40 ⇒ B<sub>2</sub> = 0.05 A = <b>50 mA</b><br>i = 50e<sup>−600t</sup> sin 800t mA</p>`]
  ],
  answer: `<b>i = 50e<sup>−600t</sup> sin 800t mA</b>`
 },
 {
  topic: `Series RLC step response and overshoot`, ref: `Lecture 8 §8.4 — Example 5, series RLC step response`, slide: 17, difficulty: 3,
  question: `<p>The same R, L and C, at rest, are switched onto a 40 V source at t = 0. Find v<sub>C</sub>(t) and its peak value.</p>${ENES205.figs.ser("1200 Ω", "1 H", "1 µF", "40 V")}`,
  input: { kind: "num", accept: [43.79], unit: "V", label: "Peak v<sub>C</sub>" },
  steps: [
   [`Form of the answer`, `Same α = 600, ω<sub>d</sub> = 800. The final value: C is open, so V<sub>f</sub> = 40 V.`,
    `<p>v<sub>C</sub> = 40 + e<sup>−600t</sup>(B<sub>1</sub>′cos 800t + B<sub>2</sub>′sin 800t)</p>`],
   [`Initial value`, `v<sub>C</sub>(0) = 0.`, `<p>40 + B<sub>1</sub>′ = 0 ⇒ B<sub>1</sub>′ = −40 V</p>`],
   [`Initial slope`, `dv<sub>C</sub>/dt(0) = i(0)/C = 0, so −αB<sub>1</sub>′ + ω<sub>d</sub>B<sub>2</sub>′ = 0.`,
    `<p>B<sub>2</sub>′ = αB<sub>1</sub>′/ω<sub>d</sub> = 600(−40)/800 = −30 V<br>v<sub>C</sub> = 40 − e<sup>−600t</sup>(40 cos 800t + 30 sin 800t) V</p>`],
   [`Peak`, `The first peak is at t = π/ω<sub>d</sub>, where cos = −1 and sin = 0.`,
    `<p>t = π/800 = 3.93 ms, &nbsp; v<sub>C</sub> = 40(1 + e<sup>−600π/800</sup>) = 40(1.095) = <b>43.8 V</b> (about 9.5% overshoot)</p>`]
  ],
  answer: `<b>Peak v<sub>C</sub> ≈ 43.8 V</b> at t ≈ 3.93 ms`
 },
 {
  topic: `Parallel RLC step response`, ref: `Lecture 8 §8.3 — Example 3, parallel RLC step response`, slide: 14, difficulty: 3,
  question: `<p>No energy is stored when the 10 mA dc source is applied at t = 0. Find i<sub>L</sub> at t = 1 ms.</p>${ENES205.figs.par("200 Ω", "0.25 H", "1 µF", "10 mA, t ≥ 0")}`,
  input: { kind: "num", accept: [5.156], unit: "mA", label: "i<sub>L</sub>(1 ms)" },
  steps: [
   [`Roots`, `Same α, ω<sub>0</sub> as the natural response: α = 2500, ω<sub>0</sub> = 2000.`,
    `<p>Overdamped, s<sub>1,2</sub> = −1000, −4000 s<sup>−1</sup></p>`],
   [`Form`, `Solve for i<sub>L</sub>: the final value is the source current (L is a short).`,
    `<p>i<sub>L</sub> = 10 + A<sub>1</sub>e<sup>−1000t</sup> + A<sub>2</sub>e<sup>−4000t</sup> mA</p>`],
   [`Initial value and slope`, `i<sub>L</sub>(0) = 0; di<sub>L</sub>/dt(0) = v(0)/L = 0.`,
    `<p>A<sub>1</sub> + A<sub>2</sub> = −10, &nbsp; −1000A<sub>1</sub> − 4000A<sub>2</sub> = 0 ⇒ A<sub>1</sub> = −4A<sub>2</sub><br>A<sub>2</sub> = 3.33, A<sub>1</sub> = −13.33 mA</p>`],
   [`Evaluate at 1 ms`, `e<sup>−1</sup> = 0.368, e<sup>−4</sup> = 0.0183.`,
    `<p>i<sub>L</sub> = 10 − 13.33(0.368) + 3.33(0.0183) = <b>5.16 mA</b></p>`]
  ],
  answer: `<b>i<sub>L</sub>(1 ms) ≈ 5.16 mA</b>`
 },
 {
  topic: `Second-order concepts`, ref: `Lecture 8 §8.4 — series vs parallel; concept check`, slide: 21, difficulty: 2,
  question: `<p>Which statements are true? Select all that apply.</p>`,
  multi: true,
  choices: [`Raising R in a <b>series</b> RLC adds damping (less ringing).`,
            `Raising R in a <b>parallel</b> RLC adds damping (less ringing).`,
            `In a parallel RLC step response we solve for i<sub>L</sub> because its final value is simply the source current.`,
            `Critical damping is the fastest response that does not overshoot.`,
            `To find the two constants you need v(0<sup>+</sup>) and v(∞).`],
  correct: ["A", "C", "D"],
  steps: [
   [`Effect of R`, `Series: α = R/(2L). Parallel: α = 1/(2RC).`,
    `<p>A ✔: larger R, larger α. B is false: in parallel, larger R gives smaller α and more ringing.</p>`],
   [`Step responses`, `What is i<sub>L</sub> as t → ∞ when L is a short?`,
    `<p>C ✔. D ✔.</p>`],
   [`Constants`, `The forms have two unknown constants after the final value is known.`,
    `<p>E is false: you need the initial <b>value and slope</b> at t = 0<sup>+</sup>.</p>`]
  ],
  answer: `<b>A, C and D</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  topic: `Classifying from R, L and C`, ref: `Lecture 8 §8.2 — concept check 1, parallel RLC`, slide: 21, difficulty: 1,
  question: `<p>What kind of natural response does this parallel RLC circuit have?</p>${ENES205.figs.par("1 kΩ", "10 mH", "1 µF")}`,
  choices: [`Underdamped`, `Overdamped`, `Critically damped`, `Undamped (lossless, rings forever)`],
  correct: ["A"],
  steps: [
   [`Neper frequency`, `Parallel: α = 1/(2RC).`,
    `<p>α = 1/(2 × 1000 × 1 µF) = 500 s<sup>−1</sup></p>`],
   [`Resonant frequency`, `ω<sub>0</sub> = 1/√(LC).`,
    `<p>ω<sub>0</sub> = 1/√(0.01 × 0.000001) = 10000 rad/s</p>`],
   [`Compare`, `α &gt; ω<sub>0</sub>: overdamped; α = ω<sub>0</sub>: critical; α &lt; ω<sub>0</sub>: underdamped. Undamped needs α = 0 (R → ∞ in parallel).`,
    `<p>α &lt; ω<sub>0</sub> ⇒ <b>underdamped</b></p>`]
  ],
  answer: `<b>Underdamped</b> (α = 500 s<sup>−1</sup>, ω<sub>0</sub> = 10000 rad/s)`
 },
 {
  topic: `Roots of an overdamped circuit`, ref: `Lecture 8 §8.2 — Example 1, the characteristic roots`, slide: 8, difficulty: 2,
  question: `<p>Find the characteristic roots s<sub>1</sub> and s<sub>2</sub> of this parallel RLC circuit. Enter the root closer to zero, s<sub>1</sub>.</p>${ENES205.figs.par("100 Ω", "625 mH", "10 µF")}`,
  input: {kind: "num", accept: [-200.0], unit: "s<sup>−1</sup>", label: "s<sub>1</sub>"},
  steps: [
   [`α and ω₀`, `α = 1/(2RC), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 500 s<sup>−1</sup>, ω<sub>0</sub> = 400 rad/s: α &gt; ω<sub>0</sub>, overdamped</p>`],
   [`Roots`, `s<sub>1,2</sub> = −α ± √(α² − ω<sub>0</sub>²).`,
    `<p>√(500² − 400²) = 300<br>s<sub>1</sub> = <b>−200 s<sup>−1</sup></b>, s<sub>2</sub> = −800 s<sup>−1</sup></p>`],
   [`Check`, `s<sub>1</sub>s<sub>2</sub> = ω<sub>0</sub>² and s<sub>1</sub> + s<sub>2</sub> = −2α.`,
    `<p>(−200)(−800) = 160000 = ω<sub>0</sub>² ✔</p>`]
  ],
  answer: `<b>s<sub>1</sub> = −200 s<sup>−1</sup></b>, s<sub>2</sub> = −800 s<sup>−1</sup>`
 },
 {
  topic: `The initial slope dv/dt(0⁺)`, ref: `Lecture 8 §8.2 — finding the constants from i<sub>C</sub>(0<sup>+</sup>)`, slide: 7, difficulty: 2,
  question: `<p>At t = 0 the capacitor voltage is v(0) = 10 V and the inductor carries i<sub>L</sub>(0) = 100 mA downward. Find dv/dt at t = 0<sup>+</sup>.</p>${ENES205.figs.par("250 Ω", "100 mH", "10 µF")}`,
  input: {kind: "num", accept: [-14.0], unit: "kV/s", label: "dv/dt(0<sup>+</sup>)"},
  steps: [
   [`KCL at the top node`, `The three downward currents sum to zero: v/R + i<sub>L</sub> + i<sub>C</sub> = 0.`,
    `<p>i<sub>C</sub>(0<sup>+</sup>) = −10/250 − 0.1 = −140 mA</p>`],
   [`Capacitor law`, `i<sub>C</sub> = C dv/dt.`,
    `<p>dv/dt(0<sup>+</sup>) = −0.14/10 µF = <b>−14 kV/s</b></p>`],
   [`Use`, `With v(0) this is the second equation for the two constants.`,
    `<p>The voltage starts by falling, since both the resistor and the inductor draw current from the capacitor.</p>`]
  ],
  answer: `<b>dv/dt(0<sup>+</sup>) = −14 kV/s</b>`
 },
 {
  topic: `Damped frequency of ringing`, ref: `Lecture 8 §8.2 — Example 2, an underdamped response`, slide: 9, difficulty: 1,
  question: `<p>Find the damped radian frequency ω<sub>d</sub> of this parallel RLC circuit.</p>${ENES205.figs.par("125 Ω", "400 mH", "10 µF")}`,
  input: {kind: "num", accept: [300.0], unit: "rad/s", label: "ω<sub>d</sub>"},
  steps: [
   [`α and ω₀`, `α = 1/(2RC), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 400 s<sup>−1</sup>, ω<sub>0</sub> = 500 rad/s: underdamped</p>`],
   [`Damped frequency`, `ω<sub>d</sub> = √(ω<sub>0</sub>² − α²).`,
    `<p>ω<sub>d</sub> = √(500² − 400²) = <b>300 rad/s</b></p>`],
   [`Interpret`, `The response is e<sup>−αt</sup>(B<sub>1</sub>cos ω<sub>d</sub>t + B<sub>2</sub>sin ω<sub>d</sub>t).`,
    `<p>It rings at f<sub>d</sub> = 47.7 Hz and the envelope decays with 1/α = 2.5 ms.</p>`]
  ],
  answer: `<b>ω<sub>d</sub> = 300 rad/s</b>`
 },
 {
  topic: `Constants of an underdamped response`, ref: `Lecture 8 §8.2 — Example 2, B<sub>1</sub> and B<sub>2</sub>`, slide: 9, difficulty: 3,
  question: `<p>The capacitor is uncharged and i<sub>L</sub>(0) = 100 mA (downward). Write v(t) = e<sup>−αt</sup>(B<sub>1</sub>cos ω<sub>d</sub>t + B<sub>2</sub>sin ω<sub>d</sub>t) and find B<sub>2</sub>.</p>${ENES205.figs.par("200 Ω", "200 mH", "10 µF")}`,
  input: {kind: "num", accept: [-15.1186], unit: "V", label: "B<sub>2</sub>"},
  steps: [
   [`α, ω₀, ω_d`, `α = 1/(2RC), ω<sub>0</sub> = 1/√(LC), ω<sub>d</sub> = √(ω<sub>0</sub>² − α²).`,
    `<p>α = 250 s<sup>−1</sup>, ω<sub>0</sub> = 707 rad/s, ω<sub>d</sub> = 661 rad/s</p>`],
   [`Initial value`, `v(0) = B<sub>1</sub>.`,
    `<p>B<sub>1</sub> = 0</p>`],
   [`Initial slope`, `dv/dt(0<sup>+</sup>) = i<sub>C</sub>(0<sup>+</sup>)/C = (−V<sub>0</sub>/R − I<sub>0</sub>)/C = −αB<sub>1</sub> + ω<sub>d</sub>B<sub>2</sub>.`,
    `<p>dv/dt(0<sup>+</sup>) = (0 − 0.1)/10 µF = −10000 V/s<br>B<sub>2</sub> = −10000/661 = <b>−15.1 V</b></p>`],
   [`Result`, ``,
    `<p>v = −15.1e<sup>−250t</sup> sin 661t V</p>`]
  ],
  answer: `<b>B<sub>2</sub> = −15.1 V</b>`
 },
 {
  topic: `Critical resistance of a series RLC`, ref: `Lecture 8 §8.4 — concept check 4, R = 2√(L/C)`, slide: 21, difficulty: 2,
  question: `<p>The capacitor is charged and the switch closes at t = 0. What resistance R critically damps this series RLC circuit?</p>${ENES205.figs.ser("R = ?", "100 mH", "400 nF", null, "V_0")}`,
  input: {kind: "num", accept: [1000.0], unit: "Ω", label: "R"},
  steps: [
   [`Series α`, `Series RLC: α = R/(2L), ω<sub>0</sub> = 1/√(LC).`,
    `<p>ω<sub>0</sub> = 1/√(0.1 × 400 nF) = 5000 rad/s</p>`],
   [`Critical`, `α = ω<sub>0</sub> ⇒ R = 2L·ω<sub>0</sub> = 2√(L/C).`,
    `<p>R = 2√(0.1/0.0000004) = <b>1000 Ω</b></p>`],
   [`Compare with parallel`, `Parallel needs R = ½√(L/C); in series a larger R adds damping.`,
    `<p>Any R &gt; 1000 Ω gives an overdamped series response.</p>`]
  ],
  answer: `<b>R = 1000 Ω</b>`
 },
 {
  topic: `Zero crossing of a critically damped response`, ref: `Lecture 8 §8.2 — Your turn 1(b)–(c), critical damping`, slide: 10, difficulty: 3,
  question: `<p>v(0) = 10 V and i<sub>L</sub>(0) = 10 mA (downward) at t = 0. Show that the response is critically damped, find v(t) and the time when v crosses zero.</p>${ENES205.figs.par("500 Ω", "1 H", "1 µF")}`,
  input: {kind: "num", accept: [0.5], unit: "ms", label: "Zero-crossing time"},
  steps: [
   [`Classify`, `α = 1/(2RC), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 1000 s<sup>−1</sup> = ω<sub>0</sub>: critically damped, v = (D<sub>1</sub>t + D<sub>2</sub>)e<sup>−αt</sup></p>`],
   [`Initial value`, `v(0) = D<sub>2</sub>.`,
    `<p>D<sub>2</sub> = 10 V</p>`],
   [`Initial slope`, `dv/dt(0) = (−V<sub>0</sub>/R − I<sub>0</sub>)/C = D<sub>1</sub> − αD<sub>2</sub>.`,
    `<p>dv/dt(0) = −30000 V/s ⇒ D<sub>1</sub> = −30000 + 1000(10) = −20000 V/s</p>`],
   [`Zero crossing`, `e<sup>−αt</sup> is never zero, so D<sub>1</sub>t + D<sub>2</sub> = 0.`,
    `<p>v = (−20000t + 10)e<sup>−1000t</sup> V<br>t = 10/20000 = <b>0.5 ms</b></p>`]
  ],
  answer: `<b>t = 0.5 ms</b>`
 },
 {
  topic: `Initial rate of change of a series current`, ref: `Lecture 8 §8.4 — Example 4, di/dt(0<sup>+</sup>) = V<sub>0</sub>/L`, slide: 16, difficulty: 1,
  question: `<p>The capacitor is charged to 60 V and the inductor has no current when the switch closes at t = 0. Find di/dt at t = 0<sup>+</sup>.</p>${ENES205.figs.ser("400 Ω", "500 mH", "2 µF", null, "60 V")}`,
  input: {kind: "num", accept: [120.0], unit: "A/s", label: "di/dt(0<sup>+</sup>)"},
  steps: [
   [`Continuity`, `i<sub>L</sub> cannot jump, so i(0<sup>+</sup>) = 0; v<sub>C</sub> cannot jump either.`,
    `<p>i(0<sup>+</sup>) = 0, v<sub>C</sub>(0<sup>+</sup>) = 60 V</p>`],
   [`KVL at 0⁺`, `With no current there is no drop across R, so the whole capacitor voltage appears across L.`,
    `<p>v<sub>L</sub>(0<sup>+</sup>) = 60 V</p>`],
   [`Inductor law`, `v<sub>L</sub> = L di/dt.`,
    `<p>di/dt(0<sup>+</sup>) = 60/0.5 = <b>120 A/s</b></p>`]
  ],
  answer: `<b>120 A/s</b>`
 },
 {
  topic: `When does the step response peak?`, ref: `Lecture 8 §8.4 — Example 5, the first peak at π/ω<sub>d</sub>`, slide: 17, difficulty: 2,
  question: `<p>The circuit is at rest when the switch closes at t = 0. When does v<sub>C</sub> reach its first (largest) peak?</p>${ENES205.figs.ser("160 Ω", "100 mH", "10 µF", "24 V", null)}`,
  input: {kind: "num", accept: [5.23599], unit: "ms", label: "t<sub>peak</sub>"},
  steps: [
   [`α, ω₀, ω_d (series)`, `α = R/(2L), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 800 s<sup>−1</sup>, ω<sub>0</sub> = 1000 rad/s ⇒ underdamped, ω<sub>d</sub> = 600 rad/s</p>`],
   [`Form`, `v<sub>C</sub>(0) = 0 and dv<sub>C</sub>/dt(0) = i(0)/C = 0.`,
    `<p>v<sub>C</sub> = 24 − 24e<sup>−αt</sup>(cos ω<sub>d</sub>t + (α/ω<sub>d</sub>)sin ω<sub>d</sub>t)</p>`],
   [`First peak`, `dv<sub>C</sub>/dt ∝ e<sup>−αt</sup>sin ω<sub>d</sub>t, which is first zero again at ω<sub>d</sub>t = π.`,
    `<p>t = π/600 = <b>5.24 ms</b>, where v<sub>C</sub> = 24(1 + e<sup>−απ/ω<sub>d</sub></sup>) = 24.4 V</p>`]
  ],
  answer: `<b>t ≈ 5.24 ms</b>`
 },
 {
  topic: `Largest current in an overdamped series step`, ref: `Lecture 8 §8.4 — Your turn 2, an overdamped series step`, slide: 18, difficulty: 3,
  question: `<p>No energy is stored before the switch closes at t = 0. Find i(t). How large is the largest current?</p>${ENES205.figs.ser("500 Ω", "100 mH", "2.5 µF", "40 V", null)}`,
  input: {kind: "num", accept: [62.9961], unit: "mA", label: "i<sub>max</sub>"},
  steps: [
   [`Roots`, `Series: α = R/(2L), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 2500, ω<sub>0</sub> = 2000: overdamped, s<sub>1,2</sub> = −1000, −4000 s<sup>−1</sup></p>`],
   [`Current`, `i(0) = 0 and L di/dt(0) = V<sub>s</sub> (C is uncharged, R carries no current), so i = K(e<sup>s₁t</sup> − e<sup>s₂t</sup>) with K(s<sub>1</sub> − s<sub>2</sub>) = V<sub>s</sub>/L.`,
    `<p>K = 40/(0.1 × 3000) = 133 mA<br>i = 133(e<sup>−1000t</sup> − e<sup>−4000t</sup>) mA</p>`],
   [`Peak`, `di/dt = 0 ⇒ s<sub>1</sub>e<sup>s₁t</sup> = s<sub>2</sub>e<sup>s₂t</sup> ⇒ t = ln(s<sub>2</sub>/s<sub>1</sub>)/(s<sub>1</sub> − s<sub>2</sub>).`,
    `<p>t = ln(4)/3000 = 0.462 ms<br>i<sub>max</sub> = 133(0.63 − 0.157) = <b>63 mA</b></p>`]
  ],
  answer: `<b>i<sub>max</sub> ≈ 63 mA</b> at t ≈ 0.462 ms`
 },
 {
  topic: `Overshoot of a parallel step response`, ref: `Lecture 8 §8.3 — step response of a parallel RLC, underdamped case`, slide: 13, difficulty: 3,
  question: `<p>No energy is stored when the dc source is applied at t = 0. Find the largest value reached by the inductor current i<sub>L</sub>.</p>${ENES205.figs.par("500 Ω", "500 mH", "2 µF", "20 mA, t ≥ 0")}`,
  input: {kind: "num", accept: [23.2607], unit: "mA", label: "Peak i<sub>L</sub>"},
  steps: [
   [`Roots`, `α = 1/(2RC), ω<sub>0</sub> = 1/√(LC).`,
    `<p>α = 500 s<sup>−1</sup>, ω<sub>0</sub> = 1000 rad/s: underdamped, ω<sub>d</sub> = 866 rad/s</p>`],
   [`Form`, `Solve for i<sub>L</sub>; its final value is the source current (L shorts R and C).`,
    `<p>i<sub>L</sub> = 20 + e<sup>−αt</sup>(B<sub>1</sub>′cos ω<sub>d</sub>t + B<sub>2</sub>′sin ω<sub>d</sub>t) mA</p>`],
   [`Constants`, `i<sub>L</sub>(0) = 0; di<sub>L</sub>/dt(0) = v(0)/L = 0.`,
    `<p>B<sub>1</sub>′ = −20 mA, B<sub>2</sub>′ = αB<sub>1</sub>′/ω<sub>d</sub> = −11.5 mA</p>`],
   [`Peak`, `di<sub>L</sub>/dt ∝ e<sup>−αt</sup>sin ω<sub>d</sub>t: first zero again at t = π/ω<sub>d</sub>.`,
    `<p>t = 3.63 ms: i<sub>L</sub> = 20(1 + e<sup>−1.81</sup>) = <b>23.3 mA</b></p>`]
  ],
  answer: `<b>23.3 mA</b>`
 },
 {
  topic: `Cascaded integrators: when does the output saturate?`, ref: `Lecture 8 §8.5 — Example 6, two cascaded integrating amplifiers`, slide: 20, difficulty: 3,
  question: `<p>A 40 mV step is applied at t = 0. Find v<sub>o</sub>(t) and the time at which the second op amp saturates.</p>${ENES205.ckt({"w": 13.4, "h": 2.9, "alt": "Two cascaded integrating amplifiers: v_g = 40 mV through R_1 = 100 kΩ to the − input of op amp 1 with C_1 = 500 nF as feedback; its output v_o1 feeds R_2 = 200 kΩ to the − input of op amp 2 with C_2 = 1 µF as feedback; output v_o; ±10 V supplies", "parts": [["term", 0, 1, "v_g = 40 mV", "l"], ["R", 0, 1, 2.2, 1, "100 kΩ"], ["w", 2.2, 1, 3, 1], ["dot", 2.4, 1], ["p", [[2.4, 1], [2.4, -0.2]]], ["C", 2.4, -0.2, 5.6, -0.2, "500 nF"], ["p", [[5.6, -0.2], [5.6, 1.5]]], ["opamp", 3, 1.5], ["p", [[3, 2], [2.6, 2], [2.6, 2.3]]], ["gnd", 2.6, 2.3], ["dot", 5.6, 1.5], ["w", 5, 1.5, 6.0, 1.5], ["w", 6.0, 1.5, 6.0, 1], ["t", 5.95, 2.0, "v_{o1}"], ["R", 6.0, 1, 8.2, 1, "200 kΩ"], ["w", 8.2, 1, 9.0, 1], ["dot", 8.4, 1], ["p", [[8.4, 1], [8.4, -0.2]]], ["C", 8.4, -0.2, 11.6, -0.2, "1 µF"], ["p", [[11.6, -0.2], [11.6, 1.5]]], ["opamp", 9.0, 1.5], ["p", [[9.0, 2], [8.6, 2], [8.6, 2.3]]], ["gnd", 8.6, 2.3], ["dot", 11.6, 1.5], ["w", 11, 1.5, 12, 1.5], ["term", 12, 1.5, "v_o", "r"], ["t", 4.6, 2.75, "±10 V supplies"]], "x0": -1.4, "y0": -0.4})}`,
  input: {kind: "num", accept: [2.23607], unit: "s", label: "t<sub>sat</sub>"},
  steps: [
   [`Stage 1`, `dv<sub>o1</sub>/dt = −v<sub>g</sub>/(R<sub>1</sub>C<sub>1</sub>).`,
    `<p>1/(R<sub>1</sub>C<sub>1</sub>) = 20 s<sup>−1</sup> ⇒ v<sub>o1</sub> = −0.8t V</p>`],
   [`Stage 2`, `dv<sub>o</sub>/dt = −v<sub>o1</sub>/(R<sub>2</sub>C<sub>2</sub>), so d²v<sub>o</sub>/dt² = v<sub>g</sub>/(R<sub>1</sub>C<sub>1</sub>R<sub>2</sub>C<sub>2</sub>).`,
    `<p>1/(R<sub>2</sub>C<sub>2</sub>) = 5 s<sup>−1</sup>: d²v<sub>o</sub>/dt² = 20 × 5 × 0.04 = 4 V/s²<br>v<sub>o</sub> = 2t² V</p>`],
   [`Saturation`, `Check which op amp reaches the supply first.`,
    `<p>2t² = 10 ⇒ t = <b>2.24 s</b>; then v<sub>o1</sub> = −1.79 V, still inside the supplies ✔</p>`]
  ],
  answer: `<b>t ≈ 2.24 s</b>`
 },
 {
  topic: `Reading the response type from a graph`, ref: `Lecture 8 §8.2 — three kinds of natural response`, slide: 6, difficulty: 1,
  question: `<p>This is the natural response of an RLC circuit. What kind of response is it?</p>${ENES205.plot({"alt": "Natural response v(t)/V_0: an oscillation whose amplitude shrinks inside a decaying exponential envelope", "x": [0, 12], "y": [-1.2, 1.2], "lines": [[[0.0, 1.0], [0.1, 0.9559], [0.2, 0.8761], [0.3, 0.7657], [0.4, 0.6304], [0.5, 0.4768], [0.6, 0.3119], [0.7, 0.1427], [0.8, -0.0239], [0.9, -0.1814], [1.0, -0.3241], [1.1, -0.447], [1.2, -0.5463], [1.3, -0.6191], [1.4, -0.664], [1.5, -0.6804], [1.6, -0.6692], [1.7, -0.6321], [1.8, -0.5718], [1.9, -0.4919], [2.0, -0.3965], [2.1, -0.29], [2.2, -0.1773], [2.3, -0.0631], [2.4, 0.048], [2.5, 0.1518], [2.6, 0.2446], [2.7, 0.3232], [2.8, 0.3851], [2.9, 0.4289], [3.0, 0.4536], [3.1, 0.4591], [3.2, 0.4463], [3.3, 0.4164], [3.4, 0.3716], [3.5, 0.3143], [3.6, 0.2473], [3.7, 0.1739], [3.8, 0.0972], [3.9, 0.0204], [4.0, -0.0535], [4.1, -0.1217], [4.2, -0.1817], [4.3, -0.2316], [4.4, -0.27], [4.5, -0.2958], [4.6, -0.3087], [4.7, -0.3087], [4.8, -0.2966], [4.9, -0.2733], [5.0, -0.2404], [5.1, -0.1996], [5.2, -0.1529], [5.3, -0.1024], [5.4, -0.0504], [5.5, 0.0011], [5.6, 0.0501], [5.7, 0.0946], [5.8, 0.1333], [5.9, 0.1648], [6.0, 0.1883], [6.1, 0.2032], [6.2, 0.2093], [6.3, 0.2069], [6.4, 0.1964], [6.5, 0.1787], [6.6, 0.1548], [6.7, 0.1259], [6.8, 0.0935], [6.9, 0.0589], [7.0, 0.0238], [7.1, -0.0106], [7.2, -0.0429], [7.3, -0.072], [7.4, -0.0968], [7.5, -0.1165], [7.6, -0.1307], [7.7, -0.139], [7.8, -0.1414], [7.9, -0.1382], [8.0, -0.1296], [8.1, -0.1163], [8.2, -0.0991], [8.3, -0.0788], [8.4, -0.0564], [8.5, -0.0329], [8.6, -0.0092], [8.7, 0.0137], [8.8, 0.035], [8.9, 0.0538], [9.0, 0.0696], [9.1, 0.0819], [9.2, 0.0903], [9.3, 0.0948], [9.4, 0.0953], [9.5, 0.092], [9.6, 0.0852], [9.7, 0.0754], [9.8, 0.0631], [9.9, 0.0489], [10.0, 0.0335], [10.1, 0.0175], [10.2, 0.0016], [10.3, -0.0136], [10.4, -0.0275], [10.5, -0.0397], [10.6, -0.0497], [10.7, -0.0572], [10.8, -0.0621], [10.9, -0.0644], [11.0, -0.0639], [11.1, -0.061], [11.2, -0.0558], [11.3, -0.0487], [11.4, -0.0399], [11.5, -0.0301], [11.6, -0.0195], [11.7, -0.0087], [11.8, 0.002], [11.9, 0.012], [12.0, 0.0211]]], "xt": [0, 4, 8, 12], "yt": [-1, 0, 1], "xl": "t [ms]", "yl": "v/V_0"})}`,
  choices: [`Overdamped`, `Underdamped`, `Critically damped`, `Undamped (lossless, rings forever)`],
  correct: ["B"],
  steps: [
   [`Over- or critically damped`, `These never oscillate; v crosses zero at most once.`,
    `<p>The graph crosses zero many times, so it is neither.</p>`],
   [`Oscillating responses`, `Look at the amplitude.`,
    `<p>It oscillates and the oscillation dies away inside an e<sup>−αt</sup> envelope: complex roots with α &gt; 0.</p>`]
  ],
  answer: `<b>Underdamped</b>`
 },
 {
  topic: `Ringing frequency of a series RLC`, ref: `Lecture 8 §8.4 — Example 4, series α = R/(2L)`, slide: 16, difficulty: 2,
  question: `<p>The charged capacitor is switched into the series loop at t = 0. At what frequency (in Hz) does the current ring?</p>${ENES205.figs.ser("100 Ω", "100 mH", "1 µF", null, "20 V")}`,
  input: {kind: "num", accept: [496.961], unit: "Hz", label: "f<sub>d</sub>"},
  steps: [
   [`Series α and ω₀`, `α = R/(2L) for series (not 1/(2RC)).`,
    `<p>α = 100/(2 × 0.1) = 500 s<sup>−1</sup>, ω<sub>0</sub> = 3160 rad/s</p>`],
   [`Damped frequency`, `ω<sub>d</sub> = √(ω<sub>0</sub>² − α²).`,
    `<p>ω<sub>d</sub> = 3120 rad/s</p>`],
   [`Hertz`, `f = ω/(2π).`,
    `<p>f<sub>d</sub> = 3120/(2π) = <b>497 Hz</b></p>`]
  ],
  answer: `<b>497 Hz</b>`
 }
]);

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
 }
]);

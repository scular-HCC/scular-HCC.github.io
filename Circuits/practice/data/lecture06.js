/* Lecture 6 practice problems: Inductance, Capacitance and Mutual Inductance (Nilsson & Riedel §6.1–6.5). */
ENES205.figs = ENES205.figs || {};
/* Lecture 6 figures */
ENES205.figs.lc = function (type, val) {
  var nm = type === "L" ? "inductor" : "capacitor";
  return ENES205.ckt({ w: 0.6, h: 2.4, x0: -0.8, alt: "A " + val + " " + nm + " with current i entering the top terminal and voltage v, + at the top (passive sign convention)",
    parts: [["term", 0, 0], ["w", 0, 0, 0, 0.6], ["arr", 0, 0.08, 0, 0.52, "i", "r"], [type, 0, 0.6, 0, 2.4, val, { side: "r" }], ["term", 0, 2.4],
            ["pm", -0.75, 0.85, -0.75, 2.15, "v"]] });
};
ENES205.figs.pulse = function (ma, ms, cap) {
  /* i(t) plot: a rectangle of height ma from 0 to ms, beside the capacitor */
  var X = 40, Y = 110, wT = 110, hI = 60, k;
  var s = '<svg viewBox="0 0 250 150" width="250" role="img" aria-label="Graph of i(t): ' + ma + ' mA from t = 0 to ' + ms + ' ms, zero otherwise" font-family="Segoe UI, Arial, sans-serif" font-size="15">' +
    '<g stroke="#1a1a1a" stroke-width="1.5" fill="none"><line x1="' + (X - 20) + '" y1="' + Y + '" x2="' + (X + 190) + '" y2="' + Y + '"/><line x1="' + X + '" y1="' + (Y + 10) + '" x2="' + X + '" y2="15"/></g>' +
    '<polygon points="' + (X + 190) + ',' + Y + ' ' + (X + 182) + ',' + (Y - 4) + ' ' + (X + 182) + ',' + (Y + 4) + '" fill="#1a1a1a"/>' +
    '<polygon points="' + X + ',15 ' + (X - 4) + ',23 ' + (X + 4) + ',23" fill="#1a1a1a"/>' +
    '<polyline points="' + (X - 20) + ',' + Y + ' ' + X + ',' + Y + ' ' + X + ',' + (Y - hI) + ' ' + (X + wT) + ',' + (Y - hI) + ' ' + (X + wT) + ',' + Y + ' ' + (X + 180) + ',' + Y + '" fill="none" stroke="#1e6091" stroke-width="3"/>' +
    '<line x1="' + (X - 4) + '" y1="' + (Y - hI) + '" x2="' + (X + 4) + '" y2="' + (Y - hI) + '" stroke="#1a1a1a"/>' +
    '<g fill="#1a1a1a" stroke="none"><text x="' + (X - 7) + '" y="' + (Y - hI + 5) + '" text-anchor="end">' + ma + '</text><text x="' + (X + 8) + '" y="17">i (mA)</text>' +
    '<text x="' + X + '" y="' + (Y + 20) + '" text-anchor="middle">0</text><text x="' + (X + wT) + '" y="' + (Y + 20) + '" text-anchor="middle">' + ms + '</text>' +
    '<text x="' + (X + 192) + '" y="' + (Y + 20) + '" text-anchor="end">t (ms)</text></g></svg>';
  return '<div class="ckt-row">' + ENES205.figs.lc("C", cap) + '<figure class="ckt-fig">' + s + "</figure></div>";
};
ENES205.figs.lcNet = function (l1, la, lb, c1, v1, ca, cb, v2) {
  var a = ENES205.ckt({ w: 3.4, h: 2.2, alt: "(a) Terminal a, " + l1 + " in series with the parallel pair " + la + " and " + lb + ", back to terminal b",
    parts: [["t", -0.6, -0.6, "(a)", "s"], ["term", 0, 0, "a", "l"], ["L", 0, 0, 1.8, 0, l1], ["dot", 1.8, 0], ["L", 1.8, 0, 1.8, 2.2, la, { side: "l" }], ["w", 1.8, 0, 3.2, 0],
            ["L", 3.2, 0, 3.2, 2.2, lb], ["w", 0, 2.2, 3.2, 2.2], ["dot", 1.8, 2.2], ["term", 0, 2.2, "b", "l"]] });
  var b = ENES205.ckt({ w: 3.4, h: 2.2, alt: "(b) Terminal a, " + c1 + " (initial voltage " + v1 + ", + on the a side) in series with the parallel pair " + ca + " and " + cb + " (initial voltage " + v2 + ", + on top), back to terminal b",
    parts: [["t", -0.6, -0.6, "(b)", "s"], ["term", 0, 0, "a", "l"], ["C", 0, 0, 1.8, 0, c1], ["pm", 0.5, 0.45, 1.3, 0.45, v1], ["dot", 1.8, 0], ["C", 1.8, 0, 1.8, 2.2, ca, { side: "l" }], ["w", 1.8, 0, 3.2, 0],
            ["C", 3.2, 0, 3.2, 2.2, cb, { side: "l" }], ["pm", 3.75, 0.5, 3.75, 1.7, v2], ["w", 0, 2.2, 3.2, 2.2], ["dot", 1.8, 2.2], ["term", 0, 2.2, "b", "l"]] });
  return '<div class="ckt-row">' + a + b + "</div>";
};
ENES205.figs.coupled = function (l1, l2, k, dot2) {
  /* dot2: "top" (both dots on top) or "bottom" */
  return ENES205.ckt({ w: 2.2, h: 2.4, x0: -0.6, alt: "Coupled coils " + l1 + " and " + l2 + ", k = " + k + ". Dot on the top of coil 1 and on the " + dot2 + " of coil 2. i_1 and i_2 both enter the top terminals",
    parts: [["term", 0, 0], ["w", 0, 0, 0, 0.6], ["arr", 0, 0.08, 0, 0.52, "i_1", "l"], ["L", 0, 0.6, 0, 2.4, l1, { side: "l", dot: 1 }], ["term", 0, 2.4],
            ["term", 2.2, 0], ["w", 2.2, 0, 2.2, 0.6], ["arr", 2.2, 0.08, 2.2, 0.52, "i_2", "r"], ["L", 2.2, 0.6, 2.2, 2.4, l2, { side: "r", dot: dot2 === "top" ? 1 : 2, dotSide: "r" }], ["term", 2.2, 2.4],
            ["t", 1.1, 1.5, "k = " + k]] });
};


ENES205.addQuestions(6, [
 {
  topic: `Inductor voltage and peak current`, ref: `Lecture 6 §6.1 — Example 1, inductor v, p and w`, slide: 6, difficulty: 2,
  question: `<p>A 100 mH inductor carries i = 0 for t &lt; 0 and i = 8t e<sup>−250t</sup> A for t ≥ 0.</p>
<p>(a) Find v(t). (b) Find the largest current, in mA.</p>${ENES205.figs.lc("L", "100 mH")}`,
  input: { kind: "num", accept: [11.77], unit: "mA", label: "i<sub>max</sub>" },
  steps: [
   [`Voltage`, `v = L di/dt; product rule.`,
    `<p>di/dt = 8(1 − 250t)e<sup>−250t</sup> A/s, &nbsp; v = 0.1 × that = 0.8(1 − 250t)e<sup>−250t</sup> V</p><p>v jumps from 0 to 0.8 V at t = 0: allowed, since only i<sub>L</sub> must be continuous.</p>`],
   [`When is i largest?`, `di/dt = 0 (equivalently v = 0).`,
    `<p>1 − 250t = 0 ⇒ t = 4 ms</p>`],
   [`Peak value`, `Substitute t = 0.004 s.`,
    `<p>i<sub>max</sub> = 8(0.004)e<sup>−1</sup> = <b>11.8 mA</b>; w<sub>max</sub> = ½(0.1)(0.0118)<sup>2</sup> = 6.93 µJ</p>`]
  ],
  answer: `<b>i<sub>max</sub> ≈ 11.8 mA</b> at t = 4 ms`
 },
 {
  topic: `Inductor current from voltage`, ref: `Lecture 6 §6.1 — Your turn 1, current from voltage`, slide: 7, difficulty: 2,
  question: `<p>A 0.5 H inductor has i(0) = 0 and v = 10 e<sup>−20t</sup> V for t ≥ 0. How much energy is stored in it as t → ∞?</p>${ENES205.figs.lc("L", "0.5 H")}`,
  input: { kind: "num", accept: [0.25], unit: "J", label: "w(∞)" },
  steps: [
   [`Integrate`, `i(t) = (1/L)∫<sub>0</sub><sup>t</sup> v dτ + i(0).`,
    `<p>i = (1/0.5)(10/20)(1 − e<sup>−20t</sup>) = 1 − e<sup>−20t</sup> A</p>`],
   [`Final current`, `Let t → ∞.`,
    `<p>i(∞) = 1 A</p>`],
   [`Stored energy`, `w = ½Li<sup>2</sup>.`,
    `<p>w = ½(0.5)(1)<sup>2</sup> = <b>0.25 J</b>, stored for good once v = 0.</p>`]
  ],
  answer: `<b>0.25 J</b>`
 },
 {
  topic: `Capacitor current from voltage`, ref: `Lecture 6 §6.2 — Your turn 2, i = C dv/dt`, slide: 13, difficulty: 1,
  question: `<p>A 5 µF capacitor has v = 0 for t &lt; 0 and v = 40(1 − e<sup>−2000t</sup>) V for t ≥ 0. Find i(0<sup>+</sup>).</p>${ENES205.figs.lc("C", "5 µF")}`,
  input: { kind: "num", accept: [400], unit: "mA", label: "i(0<sup>+</sup>)" },
  steps: [
   [`Differentiate`, `i = C dv/dt.`,
    `<p>i = (5×10<sup>−6</sup>)(40)(2000)e<sup>−2000t</sup> = 0.4 e<sup>−2000t</sup> A</p>`],
   [`At t = 0⁺`, `The exponential is 1.`,
    `<p>i(0<sup>+</sup>) = <b>400 mA</b>, while i(0<sup>−</sup>) = 0: a capacitor current may jump.</p>`],
   [`Continuity check`, `Only the capacitor voltage must be continuous.`,
    `<p>v(0<sup>+</sup>) = 40(1 − 1) = 0 = v(0<sup>−</sup>) ✔. Final energy ½(5 µ)(40)<sup>2</sup> = 4 mJ.</p>`]
  ],
  answer: `<b>i(0<sup>+</sup>) = 400 mA</b>`
 },
 {
  topic: `Continuity of i<sub>L</sub> and v<sub>C</sub>`, ref: `Lecture 6 §6.1–6.2 — continuity and dc behaviour`, slide: 11, difficulty: 2,
  question: `<p>Just before t = 0, a capacitor has v<sub>C</sub>(0<sup>−</sup>) = 0 and an inductor has i<sub>L</sub>(0<sup>−</sup>) = 2 A. Which expressions for t ≥ 0 are physically possible? Select all that apply.</p>`,
  multi: true,
  choices: [`v<sub>C</sub> = 20 e<sup>−500t</sup> V`, `v<sub>C</sub> = 20t e<sup>−500t</sup> V`,
            `i<sub>L</sub> = 2 e<sup>−100t</sup> A`, `i<sub>L</sub> = 2 − 2e<sup>−100t</sup> A`,
            `the inductor voltage jumps from 0 to 10 V at t = 0`],
  correct: ["B", "C", "E"],
  steps: [
   [`Capacitor`, `v<sub>C</sub>(0<sup>+</sup>) must equal v<sub>C</sub>(0<sup>−</sup>) = 0.`,
    `<p>A starts at 20 V: impossible. B starts at 0: possible.</p>`],
   [`Inductor current`, `i<sub>L</sub>(0<sup>+</sup>) must equal 2 A.`,
    `<p>C starts at 2 A: possible. D starts at 0 A: impossible.</p>`],
   [`Inductor voltage`, `Which inductor quantity is allowed to jump?`,
    `<p>E: v<sub>L</sub> can jump; only i<sub>L</sub> must be continuous. Possible.</p>`]
  ],
  answer: `<b>B, C and E</b>`
 },
 {
  topic: `Charging a capacitor with a constant current`, ref: `Lecture 6 §6.2 — Example 2, v = (1/C)∫ i dt`, slide: 12, difficulty: 1,
  question: `<p>An uncharged 1 µF capacitor receives the current pulse shown, then i = 0. What voltage is left on it?</p>${ENES205.figs.pulse(2, 5, "1 µF")}`,
  input: { kind: "num", accept: [10], unit: "V", label: "v" },
  steps: [
   [`Integral form`, `v(t) = (1/C)∫ i dτ + v(0); a constant current gives a ramp.`,
    `<p>v = (1/10<sup>−6</sup>)(0.002)(t) = 2000t V for 0 ≤ t ≤ 5 ms</p>`],
   [`At 5 ms`, `After that i = 0, so v holds.`,
    `<p>v = 2000(0.005) = <b>10 V</b>; trapped energy ½(1 µ)(10)<sup>2</sup> = 50 µJ</p>`]
  ],
  answer: `<b>10 V</b>`
 },
 {
  topic: `Combining L and C with initial values`, ref: `Lecture 6 §6.3 — Example 3`, slide: 16, difficulty: 2,
  question: `<p>Find L<sub>eq</sub> at a–b in (a), and C<sub>eq</sub> and the equivalent initial voltage v<sub>ab</sub>(0) in (b).</p>${ENES205.figs.lcNet("30 mH", "20 mH", "60 mH", "3 µF", "8 V", "2 µF", "4 µF", "−2 V")}`,
  choices: [`45 mH · 2 µF · 6 V`, `110 mH · 9 µF · 10 V`, `45 mH · 9 µF · 6 V`, `15 mH · 2 µF · −10 V`],
  correct: ["A"],
  steps: [
   [`Inductors combine like resistors`, `Parallel: product over sum. Series: add.`,
    `<p>20 ∥ 60 = 1200/80 = 15 mH; &nbsp; L<sub>eq</sub> = 30 + 15 = 45 mH</p>`],
   [`Capacitors combine like conductances`, `Parallel: add. Series: product over sum.`,
    `<p>2 + 4 = 6 µF; &nbsp; C<sub>eq</sub> = (3)(6)/(3 + 6) = 2 µF</p>`],
   [`Initial voltage`, `Series voltages add.`,
    `<p>v<sub>eq</sub>(0) = 8 + (−2) = 6 V</p>`]
  ],
  answer: `<b>L<sub>eq</sub> = 45 mH, C<sub>eq</sub> = 2 µF, v(0) = 6 V</b>`
 },
 {
  topic: `Coupled coils: M and stored energy`, ref: `Lecture 6 §6.4–6.5 — Your turn 3, coupled coils`, slide: 21, difficulty: 2,
  question: `<p>Two coupled coils have L<sub>1</sub> = 8 mH, L<sub>2</sub> = 32 mH and k = 0.75. Find the stored energy when i<sub>1</sub> = 2 A and i<sub>2</sub> = 1 A, as shown (both enter dotted terminals).</p>${ENES205.figs.coupled("8 mH", "32 mH", "0.75", "top")}`,
  input: { kind: "num", accept: [56], unit: "mJ", label: "w" },
  steps: [
   [`Mutual inductance`, `M = k√(L<sub>1</sub>L<sub>2</sub>).`,
    `<p>M = 0.75√(8 × 32) = 0.75 × 16 = 12 mH</p>`],
   [`Sign of the mutual term`, `+M i<sub>1</sub>i<sub>2</sub> when both currents enter (or both leave) dotted terminals.`,
    `<p>w = ½L<sub>1</sub>i<sub>1</sub><sup>2</sup> + ½L<sub>2</sub>i<sub>2</sub><sup>2</sup> + M i<sub>1</sub>i<sub>2</sub></p>`],
   [`Evaluate`, `Use henries.`,
    `<p>w = ½(0.008)(4) + ½(0.032)(1) + (0.012)(2)(1) = 0.016 + 0.016 + 0.024 = <b>56 mJ</b></p><p>With i<sub>2</sub> reversed: 0.016 + 0.016 − 0.024 = 8 mJ.</p>`]
  ],
  answer: `<b>w = 56 mJ</b> (M = 12 mH)`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  topic: `Energy in a capacitor`, ref: `Lecture 6 §6.2 — w = ½Cv²; concept check 3`, slide: 11, difficulty: 1,
  question: `<p>How much energy does a 4 µF capacitor store at 10 V?</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "Capacitor 4 µF: current i enters the + terminal of voltage 10 V", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["C", 0.6, 0, 0.6, 2.4, "4 µF", {"side": "l"}], ["pm", 1.15, 0.6, 1.15, 1.8, "10 V"], ["arr", 0.25, -0.15, 0.25, 0.35, "i", "l"]], "x0": -0.6, "scale": 0.85})}`,
  input: {kind: "num", accept: [200.0], unit: "µJ", label: "Stored energy"},
  steps: [
   [`Formula`, `w = ½Cv², C in farads.`,
    `<p>w = ½ × 4×10<sup>−6</sup> × 10²</p>`],
   [`Evaluate`, ``,
    `<p>w = 200 µJ = <b>200 µJ</b></p>`]
  ],
  answer: `<b>200 µJ</b>`
 },
 {
  topic: `Inductor voltage from a current ramp`, ref: `Lecture 6 §6.1 — v = L di/dt`, slide: 4, difficulty: 1,
  question: `<p>The current in a 20 mH inductor (passive sign convention) is shown. Find the inductor voltage for 0 &lt; t &lt; 2 ms.</p>${ENES205.plot({"alt": "Inductor current: (0 ms, 0 A), (2 ms, 4 A), (5 ms, 4 A), (6 ms, 0 A)", "x": [0, 7], "y": [-0.5, 5.0], "lines": [[[0, 0], [2, 4], [5, 4], [6, 0]]], "xt": [0, 2, 5, 6], "yt": [0, 4], "xl": "t [ms]", "yl": "i [A]"})}`,
  input: {kind: "num", accept: [40.0], unit: "V", label: "v"},
  steps: [
   [`Slope of i(t)`, `di/dt on that straight segment.`,
    `<p>di/dt = (4 − 0) A / (2 ms) = 2000 A/s</p>`],
   [`v = L di/dt`, ``,
    `<p>v = 0.02 × 2000 = <b>40 V</b></p>`],
   [`Where the current is flat`, `di/dt = 0 means v = 0: the inductor acts as a short for constant current.`,
    `<p>v = 0 on the flat part</p>`]
  ],
  answer: `<b>v = 40 V</b>`
 },
 {
  topic: `Peak power into an inductor`, ref: `Lecture 6 §6.1 — Your turn 1(c), maximize x(1 − x)`, slide: 8, difficulty: 3,
  question: `<p>A 2 H inductor with i(0) = 0 has v = 20e<sup>−10t</sup> V for t ≥ 0. What is the largest power it absorbs?</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "Inductor 2 H: current i enters the + terminal of voltage v", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["L", 0.6, 0, 0.6, 2.4, "2 H", {"side": "l"}], ["pm", 1.15, 0.6, 1.15, 1.8, "v"], ["arr", 0.25, -0.15, 0.25, 0.35, "i", "l"]], "x0": -0.6, "scale": 0.85})}`,
  input: {kind: "num", accept: [5.0], unit: "W", label: "p<sub>max</sub>"},
  steps: [
   [`Current`, `i = (1/L)∫v dt + i(0).`,
    `<p>i = (1/2)(20/10)(1 − e<sup>−10t</sup>) = 1(1 − e<sup>−10t</sup>) A</p>`],
   [`Power`, `Let x = e<sup>−10t</sup>.`,
    `<p>p = vi = 20 x(1 − x) W</p>`],
   [`Maximize`, `x(1 − x) peaks at x = ½.`,
    `<p>t = ln2/10 = 69.3 ms, p<sub>max</sub> = 20 × ¼ = <b>5 W</b></p>`]
  ],
  answer: `<b>p<sub>max</sub> = 5 W</b>`
 },
 {
  topic: `Energy left in an inductor`, ref: `Lecture 6 §6.1 — Your turn 1(b), an inductor remembers`, slide: 8, difficulty: 2,
  question: `<p>A 2 H inductor with i(0) = 0 has v = 20e<sup>−10t</sup> V for t ≥ 0. How much energy is stored as t → ∞?</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "Inductor 2 H: current i enters the + terminal of voltage v", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["L", 0.6, 0, 0.6, 2.4, "2 H", {"side": "l"}], ["pm", 1.15, 0.6, 1.15, 1.8, "v"], ["arr", 0.25, -0.15, 0.25, 0.35, "i", "l"]], "x0": -0.6, "scale": 0.85})}`,
  input: {kind: "num", accept: [1.0], unit: "J", label: "w(∞)"},
  steps: [
   [`Final current`, `i(∞) = (1/L)∫<sub>0</sub><sup>∞</sup> v dt.`,
    `<p>i(∞) = (1/2)(20/10) = 1 A</p>`],
   [`Energy`, `w = ½Li².`,
    `<p>w = ½(2)(1)² = <b>1 J</b>, stored for good once v = 0.</p>`]
  ],
  answer: `<b>1 J</b>`
 },
 {
  topic: `A capacitor driven by a current pulse`, ref: `Lecture 6 §6.2 — Example 2, v = (1/C)∫ i dt`, slide: 12, difficulty: 2,
  question: `<p>An uncharged 0.25 µF capacitor receives the current pulse shown (i enters its + terminal). Find v at t = 50 µs.</p>${ENES205.plot({"alt": "Triangular current pulse: rises linearly from 0 to 0.1 A at t = 50 µs, falls back to 0 at 100 µs", "x": [0, 150], "y": [0, 0.13], "lines": [[[0, 0], [50, 0.1], [100, 0], [150, 0]]], "xt": [0, 50, 100], "yt": [0, 0.1], "xl": "t [µs]", "yl": "i [A]", "fill": [[0, 0], [50, 0.1], [50, 0]]})}`,
  input: {kind: "num", accept: [10.0], unit: "V", label: "v(50 µs)"},
  steps: [
   [`Charge delivered`, `q = area under i(t) up to that instant (the shaded triangle).`,
    `<p>q = ½(0.1 A)(50 µs) = 2.5 µC</p>`],
   [`Voltage`, `v = q/C + v(0), v(0) = 0.`,
    `<p>v = 2.5 µC / 0.25 µF = <b>10 V</b></p>`],
   [`At the end of the pulse`, `Twice the area.`,
    `<p>v(100 µs) = 20 V, then constant: the capacitor keeps its charge.</p>`]
  ],
  answer: `<b>v = 10 V</b>`
 },
 {
  topic: `Capacitor current at t = 0<sup>+</sup>`, ref: `Lecture 6 §6.2 — Your turn 2(b), the current may jump`, slide: 14, difficulty: 1,
  question: `<p>A 2 µF capacitor has v = 0 for t &lt; 0 and v = 50(1 − e<sup>−1000t</sup>) V for t ≥ 0. Find i(0<sup>+</sup>).</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "Capacitor 2 µF: current i enters the + terminal of voltage v", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["C", 0.6, 0, 0.6, 2.4, "2 µF", {"side": "l"}], ["pm", 1.15, 0.6, 1.15, 1.8, "v"], ["arr", 0.25, -0.15, 0.25, 0.35, "i", "l"]], "x0": -0.6, "scale": 0.85})}`,
  input: {kind: "num", accept: [100.0], unit: "mA", label: "i(0<sup>+</sup>)"},
  steps: [
   [`Differentiate`, `i = C dv/dt.`,
    `<p>i = 2×10<sup>−6</sup> × 50 × 1000 e<sup>−1000t</sup> = 0.1 e<sup>−1000t</sup> A</p>`],
   [`At 0<sup>+</sup>`, ``,
    `<p>i(0<sup>+</sup>) = <b>100 mA</b>, while i(0<sup>−</sup>) = 0</p>`],
   [`Is that allowed?`, `Only the capacitor voltage must be continuous.`,
    `<p>Yes: v(0<sup>+</sup>) = 0 = v(0<sup>−</sup>), and a capacitor's current may jump.</p>`]
  ],
  answer: `<b>100 mA</b>`
 },
 {
  topic: `Possible capacitor voltages`, ref: `Lecture 6 §6.2 — Your turn 2(d), continuity of v<sub>C</sub>`, slide: 14, difficulty: 2,
  question: `<p>Just before t = 0 a capacitor has v(0<sup>−</sup>) = 0 V. Which of these could be its voltage for t ≥ 0? Select all that apply.</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "Capacitor C: current i enters the + terminal of voltage v", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["C", 0.6, 0, 0.6, 2.4, "C", {"side": "l"}], ["pm", 1.15, 0.6, 1.15, 1.8, "v"], ["arr", 0.25, -0.15, 0.25, 0.35, "i", "l"]], "x0": -0.6, "scale": 0.85})}`,
  multi: true,
  choices: [`20e<sup>−500t</sup> V`, `20t e<sup>−500t</sup> V`, `20(1 − e<sup>−500t</sup>) V`, `20 cos 500t V`],
  correct: ["B", "C"],
  steps: [
   [`The rule`, `A capacitor voltage cannot jump (that would need infinite current).`,
    `<p>Any valid v(t) must start at v(0<sup>+</sup>) = 0 V.</p>`],
   [`Evaluate each at t = 0`, ``,
    `<p>A: v(0<sup>+</sup>) = 20 V ✘<br>B: v(0<sup>+</sup>) = 0 ✔<br>C: v(0<sup>+</sup>) = 0 ✔<br>D: v(0<sup>+</sup>) = 20 V ✘</p>`]
  ],
  answer: `<b>B and C</b>`
 },
 {
  topic: `Equivalent inductance`, ref: `Lecture 6 §6.3 — Example 3(a), inductors combine like resistors`, slide: 16, difficulty: 1,
  question: `<p>Find the equivalent inductance seen from a, b.</p>${ENES205.ckt({"w": 3.8, "h": 2.2, "alt": "60 mH from terminal a along the top to a node; 40 mH and 120 mH in parallel from that node to the bottom rail (terminal b)", "parts": [["term", 0, 0, "a", "l"], ["L", 0, 0, 2, 0, "60 mH"], ["dot", 2, 0], ["L", 2, 0, 2, 2.2, "40 mH", {"side": "l"}], ["w", 2, 0, 3.6, 0], ["L", 3.6, 0, 3.6, 2.2, "120 mH"], ["w", 0, 2.2, 3.6, 2.2], ["dot", 2, 2.2], ["term", 0, 2.2, "b", "l"]]})}`,
  input: {kind: "num", accept: [90.0], unit: "mH", label: "L<sub>eq</sub>"},
  steps: [
   [`Parallel pair`, `Like resistors: product over sum.`,
    `<p>40 ∥ 120 = 4800/160 = 30 mH</p>`],
   [`Series`, `Inductances in series add.`,
    `<p>L<sub>eq</sub> = 60 + 30 = <b>90 mH</b></p>`]
  ],
  answer: `<b>90 mH</b>`
 },
 {
  topic: `Equivalent capacitance`, ref: `Lecture 6 §6.3 — Example 3(b), capacitors combine like conductances`, slide: 16, difficulty: 1,
  question: `<p>Find the equivalent capacitance seen from a, b.</p>${ENES205.ckt({"w": 3.8, "h": 2.2, "alt": "6 µF from terminal a along the top to a node; 4 µF and 8 µF in parallel from that node to the bottom rail (terminal b)", "parts": [["term", 0, 0, "a", "l"], ["C", 0, 0, 2, 0, "6 µF"], ["dot", 2, 0], ["C", 2, 0, 2, 2.2, "4 µF", {"side": "l"}], ["w", 2, 0, 3.6, 0], ["C", 3.6, 0, 3.6, 2.2, "8 µF"], ["w", 0, 2.2, 3.6, 2.2], ["dot", 2, 2.2], ["term", 0, 2.2, "b", "l"]]})}`,
  input: {kind: "num", accept: [4.0], unit: "µF", label: "C<sub>eq</sub>"},
  steps: [
   [`Parallel capacitors add`, `Opposite of resistors.`,
    `<p>4 + 8 = 12 µF</p>`],
   [`Series: product over sum`, ``,
    `<p>C<sub>eq</sub> = 6·12/(6 + 12) = <b>4 µF</b></p>`]
  ],
  answer: `<b>4 µF</b>`
 },
 {
  topic: `Energy in parallel inductors`, ref: `Lecture 6 §6.3 — initial currents and stored energy`, slide: 16, difficulty: 2,
  question: `<p>The two inductors carry the currents shown at t = 0. How much energy is stored in them in total?</p>${ENES205.ckt({"w": 3.2, "h": 2.2, "alt": "40 mH carrying 2 A downward in parallel with 120 mH carrying −0.5 A downward", "parts": [["L", 0.8, 0, 0.8, 2.2, "40 mH", {"side": "l"}], ["L", 3.6, 0, 3.6, 2.2, "120 mH", {"side": "l"}], ["w", 0.8, 0, 3.6, 0], ["w", 0.8, 2.2, 3.6, 2.2], ["arr", 1.15, 0.35, 1.15, 0.85, "2 A", "r"], ["arr", 3.95, 0.35, 3.95, 0.85, "−0.5 A", "r"]]})}`,
  input: {kind: "num", accept: [95.0], unit: "mJ", label: "Total energy"},
  steps: [
   [`Energy of each`, `w = ½Li²: the sign of i does not matter.`,
    `<p>½(0.04)(2)² = 80 mJ<br>½(0.12)(−0.5)² = 15 mJ</p>`],
   [`Add`, ``,
    `<p>w = <b>95 mJ</b></p>`]
  ],
  answer: `<b>95 mJ</b>`
 },
 {
  topic: `Coupling coefficient`, ref: `Lecture 6 §6.4–6.5 — Your turn 3(a), k = M/√(L<sub>1</sub>L<sub>2</sub>)`, slide: 21, difficulty: 1,
  question: `<p>Find the coupling coefficient k.</p>${ENES205.ckt({"w": 3.4, "h": 2.4, "alt": "Two magnetically coupled coils L_1 = 18 mH and L_2 = 50 mH with mutual inductance M = 15 mH; L_1 has its dot at the top; L_2 has its dot at the top", "parts": [["L", 0.4, 0, 0.4, 2.4, "L_1 = 18 mH", {"side": "l", "dot": 1, "dotSide": "r"}], ["L", 3, 0, 3, 2.4, "L_2 = 50 mH", {"side": "r", "dot": 1, "dotSide": "b"}], ["t", 1.7, 1.2, "M = 15 mH"], ["term", 0.4, 0, ""], ["term", 0.4, 2.4, ""], ["term", 3, 0, ""], ["term", 3, 2.4, ""]], "x0": -0.8, "scale": 0.9})}`,
  input: {kind: "num", accept: [0.5], unit: "", label: "k", help: "k is dimensionless"},
  steps: [
   [`Formula`, `M = k√(L<sub>1</sub>L<sub>2</sub>).`,
    `<p>√(18 × 50) = 30 mH</p>`],
   [`Solve for k`, `0 ≤ k ≤ 1.`,
    `<p>k = 15/30 = <b>0.5</b></p>`]
  ],
  answer: `<b>k = 0.5</b>`
 },
 {
  topic: `Mutual inductance from k`, ref: `Lecture 6 §6.4–6.5 — concept check 4`, slide: 23, difficulty: 1,
  question: `<p>L<sub>1</sub> = 1 H, L<sub>2</sub> = 4 H and k = 0.5. Find M.</p>${ENES205.ckt({"w": 3.4, "h": 2.4, "alt": "Two magnetically coupled coils L_1 = 1 H and L_2 = 4 H with mutual inductance M = M; L_1 has its dot at the top; L_2 has its dot at the top", "parts": [["L", 0.4, 0, 0.4, 2.4, "L_1 = 1 H", {"side": "l", "dot": 1, "dotSide": "r"}], ["L", 3, 0, 3, 2.4, "L_2 = 4 H", {"side": "r", "dot": 1, "dotSide": "b"}], ["t", 1.7, 1.2, "M = M"], ["term", 0.4, 0, ""], ["term", 0.4, 2.4, ""], ["term", 3, 0, ""], ["term", 3, 2.4, ""]], "x0": -0.8, "scale": 0.9})}`,
  input: {kind: "num", accept: [1.0], unit: "H", label: "M"},
  steps: [
   [`Formula`, `M = k√(L<sub>1</sub>L<sub>2</sub>).`,
    `<p>√(1 × 4) = 2 H</p>`],
   [`Multiply`, ``,
    `<p>M = 0.5 × 2 = <b>1 H</b>; the most possible (k = 1) is 2 H.</p>`]
  ],
  answer: `<b>M = 1 H</b>`
 },
 {
  topic: `Energy with one current reversed`, ref: `Lecture 6 §6.4–6.5 — Your turn 3(c), the ±Mi<sub>1</sub>i<sub>2</sub> term`, slide: 22, difficulty: 2,
  question: `<p>i<sub>1</sub> = 4 A enters the dotted terminal of L<sub>1</sub>, but i<sub>2</sub> = 2 A <b>leaves</b> the dotted terminal of L<sub>2</sub>. Find the stored energy.</p>${ENES205.ckt({"w": 3.4, "h": 2.4, "alt": "Two magnetically coupled coils L_1 = 18 mH and L_2 = 50 mH with mutual inductance M = 15 mH; L_1 has its dot at the top; L_2 has its dot at the top", "parts": [["L", 0.4, 0, 0.4, 2.4, "L_1 = 18 mH", {"side": "l", "dot": 1, "dotSide": "r"}], ["L", 3, 0, 3, 2.4, "L_2 = 50 mH", {"side": "r", "dot": 1, "dotSide": "b"}], ["t", 1.7, 1.2, "M = 15 mH"], ["term", 0.4, 0, ""], ["term", 0.4, 2.4, ""], ["term", 3, 0, ""], ["term", 3, 2.4, ""]], "x0": -0.8, "scale": 0.9})}`,
  input: {kind: "num", accept: [0.124], unit: "J", label: "Stored energy"},
  steps: [
   [`Self terms`, `½L<sub>1</sub>i<sub>1</sub>² and ½L<sub>2</sub>i<sub>2</sub>².`,
    `<p>0.144 J + 0.1 J</p>`],
   [`Mutual term sign`, `+M i<sub>1</sub>i<sub>2</sub> when both currents enter (or both leave) dots; − otherwise.`,
    `<p>One enters, one leaves: −M i<sub>1</sub>i<sub>2</sub> = −0.12 J</p>`],
   [`Total`, ``,
    `<p>w = 0.144 + 0.1 − 0.12 = <b>0.124 J</b> (it would be 0.364 J with both entering dots)</p>`]
  ],
  answer: `<b>0.124 J</b>`
 },
 {
  topic: `The dot convention in a mesh equation`, ref: `Lecture 6 §6.4–6.5 — Example 4, mesh equations for coupled coils`, slide: 19, difficulty: 3,
  question: `<p>In the KVL equation for mesh 1 (summing voltage drops clockwise), what is the mutual-inductance term?</p>${ENES205.ckt({"w": 5, "h": 2.4, "alt": "Mesh 1: source v_g, R_1 along the top, coil L_1 down its right side (dot at the top). Mesh 2: coil L_2 down its left side (dot at the top), R_2 along the top and down the right. M couples the coils. Both mesh currents are clockwise", "parts": [["V", 0, 0, 0, 2.4, "v_g", {"side": "l"}], ["R", 0, 0, 2, 0, "R_1"], ["L", 2, 0, 2, 2.4, "L_1", {"side": "l", "dot": 1, "dotSide": "r"}], ["w", 0, 2.4, 2, 2.4], ["L", 3, 0, 3, 2.4, "L_2", {"side": "r", "dot": 1, "dotSide": "b"}], ["R", 3, 0, 5, 0, "R_2"], ["w", 5, 0, 5, 2.4], ["w", 3, 2.4, 5, 2.4], ["t", 2.5, -0.3, "M"], ["mesh", 1, 1.2, "i_1"], ["mesh", 4.1, 1.2, "i_2"]]})}`,
  choices: [`+M di<sub>2</sub>/dt`, `+M di<sub>1</sub>/dt`, `−M di<sub>2</sub>/dt`, `−M di<sub>1</sub>/dt`],
  correct: ["C"],
  steps: [
   [`Which current induces the voltage in L<sub>1</sub>?`, `The mutual term in coil 1 comes from the current in coil 2.`,
    `<p>It involves di<sub>2</sub>/dt.</p>`],
   [`Where is its + mark?`, `Current entering a dot makes + at the other coil's dot; entering an undotted end makes + at the undotted end.`,
    `<p>i<sub>2</sub> flows up through L<sub>2</sub>, entering at the bottom, which is undotted: the induced + in L<sub>1</sub> is at its undotted end (bottom).</p>`],
   [`Sign in mesh 1`, `+ if i<sub>1</sub> enters L<sub>1</sub> at that + mark.`,
    `<p>i<sub>1</sub> enters L<sub>1</sub> at the top, so the term is <b>−M di<sub>2</sub>/dt</b>.</p>`]
  ],
  answer: `<b>−M di<sub>2</sub>/dt</b>`
 }
]);

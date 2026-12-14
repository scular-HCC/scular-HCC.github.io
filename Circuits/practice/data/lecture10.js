/* Lecture 10 practice problems: Sinusoidal Steady-State Power I (Nilsson & Riedel §10.1–10.5). */
ENES205.figs = ENES205.figs || {};
/* Lecture 10 figures: ac power */
ENES205.figs.load = function () { return ENES205.elem({ name: "Z", v: "v", i: "i" }); };
ENES205.figs.pulses = function (vm, frac) {
  /* three periods of a pulse train: vm volts for frac of each period T */
  var X = 40, Y = 110, T = 70, H = 60, pts = [[X - 15, Y]], k;
  for (k = 0; k < 3; k++) pts.push([X + k * T, Y], [X + k * T, Y - H], [X + k * T + frac * T, Y - H], [X + k * T + frac * T, Y]);
  pts.push([X + 3 * T + 10, Y]);
  var s = '<svg viewBox="0 0 300 150" width="300" role="img" aria-label="Pulse train: ' + vm + ' V for ' + (frac === 1 / 3 ? "one third" : frac === 1 / 4 ? "one quarter" : frac) + ' of each period T, 0 V otherwise" font-family="Segoe UI, Arial, sans-serif" font-size="15">' +
    '<g stroke="#1a1a1a" stroke-width="1.5"><line x1="' + (X - 20) + '" y1="' + Y + '" x2="' + (X + 3 * T + 40) + '" y2="' + Y + '"/><line x1="' + X + '" y1="' + (Y + 8) + '" x2="' + X + '" y2="15"/>' +
    '<line x1="' + (X - 4) + '" y1="' + (Y - H) + '" x2="' + (X + 4) + '" y2="' + (Y - H) + '"/></g>' +
    '<polyline points="' + pts.map(function (q) { return q.join(","); }).join(" ") + '" fill="none" stroke="#1e6091" stroke-width="3"/>' +
    '<g fill="#1a1a1a"><text x="' + (X - 7) + '" y="' + (Y - H + 5) + '" text-anchor="end">' + vm + '</text><text x="' + (X + 8) + '" y="18">v (V)</text>' +
    '<text x="' + X + '" y="' + (Y + 20) + '" text-anchor="middle">0</text><text x="' + (X + frac * T) + '" y="' + (Y + 20) + '" text-anchor="middle">' + (frac === 1 / 3 ? "T/3" : frac === 1 / 4 ? "T/4" : "") + '</text>' +
    '<text x="' + (X + T) + '" y="' + (Y + 20) + '" text-anchor="middle">T</text><text x="' + (X + 2 * T) + '" y="' + (Y + 20) + '" text-anchor="middle">2T</text>' +
    '<text x="' + (X + 3 * T + 40) + '" y="' + (Y + 20) + '" text-anchor="end">t</text></g></svg>';
  return '<figure class="ckt-fig">' + s + "</figure>";
};
ENES205.figs.lineLoad = function (vs, zline, zl) {
  return ENES205.ckt({ w: 4, h: 2.2, x0: -1.6, alt: "Source " + vs + " feeding a load Z_L = " + zl + " through a line impedance " + zline + "; I is the line current",
    parts: [["V", 0, 0, 0, 2.2, vs, { side: "l" }], ["Z", 0, 0, 2.2, 0, "line: " + zline], ["w", 2.2, 0, 3.6, 0], ["Z", 3.6, 0, 3.6, 2.2, zl, { side: "r", inside: "Z_L" }],
            ["w", 0, 2.2, 3.6, 2.2], ["arr", 2.5, 0.3, 3.2, 0.3, "I", "b"]] });
};
ENES205.figs.acPar = function (vs, r, c) {
  return ENES205.ckt({ w: 3.6, h: 2.2, x0: -1.2, alt: "Source " + vs + " across " + r + " in parallel with a capacitor " + c + "; I is the source current",
    parts: [["V", 0, 0, 0, 2.2, vs, { side: "l" }], ["w", 0, 0, 3.2, 0], ["w", 0, 2.2, 3.2, 2.2], ["R", 1.8, 0, 1.8, 2.2, r, { side: "r" }], ["C", 3.2, 0, 3.2, 2.2, c, { side: "r" }],
            ["dot", 1.8, 0], ["dot", 1.8, 2.2], ["arr", 0.5, -0.25, 1.2, -0.25, "I", "a"]] });
};
ENES205.figs.rlSer = function (vs, r, l) {
  return ENES205.ckt({ w: 2.8, h: 2.2, y0: -0.8, alt: "Source v_s = " + vs + " driving " + r + " in series with " + l,
    parts: [["V", 0, 0, 0, 2.2, "v_s", { side: "l" }], ["R", 0, 0, 2.6, 0, r], ["L", 2.6, 0, 2.6, 2.2, l, { side: "r" }], ["w", 0, 2.2, 2.6, 2.2], ["t", 1.3, -0.75, "v_s = " + vs]] });
};


ENES205.addQuestions(10, [
 {
  topic: `Average and reactive power`, ref: `Lecture 10 §10.1 — Example 1, instantaneous power`, slide: 5, difficulty: 1,
  question: `<p>At the load's terminals (passive sign convention, as shown) v = 120 cos(ωt + 20°) V and i = 6 cos(ωt − 40°) A. Find the average power P.</p>${ENES205.figs.load()}`,
  input: { kind: "num", accept: [180], unit: "W", label: "P" },
  steps: [
   [`Power factor angle`, `θ = θ<sub>v</sub> − θ<sub>i</sub>.`,
    `<p>θ = 20° − (−40°) = 60°</p>`],
   [`Amplitude product`, `P = (V<sub>m</sub>I<sub>m</sub>/2) cos θ, Q = (V<sub>m</sub>I<sub>m</sub>/2) sin θ.`,
    `<p>V<sub>m</sub>I<sub>m</sub>/2 = (120)(6)/2 = 360</p>`],
   [`P and Q`, `cos 60° = 0.5, sin 60° = 0.866.`,
    `<p>P = 360(0.5) = <b>180 W</b>, &nbsp; Q = 360(0.866) = 312 var, pf = 0.5 lagging</p>`]
  ],
  answer: `<b>P = 180 W</b> (Q ≈ 312 var)`
 },
 {
  topic: `Leading or lagging power factor`, ref: `Lecture 10 §10.2 — power factor, Example 2`, slide: 6, difficulty: 1,
  question: `<p>The load shown has v = 100 cos ωt V and i = 5 cos(ωt + 30°) A. Which description is correct?</p>${ENES205.figs.load()}`,
  choices: [`pf = 0.866 leading, Q &lt; 0, capacitive (R–C) load`, `pf = 0.866 lagging, Q &gt; 0, inductive (R–L) load`,
            `pf = 0.5 leading, Q &lt; 0, capacitive load`, `pf = 0.866 leading, Q &gt; 0, inductive load`],
  correct: ["A"],
  steps: [
   [`Angle`, `θ = θ<sub>v</sub> − θ<sub>i</sub>.`, `<p>θ = 0 − 30° = −30°</p>`],
   [`pf value and label`, `pf = cos θ; the label says where the current is relative to the voltage.`,
    `<p>pf = cos 30° = 0.866; the current leads the voltage → <b>leading</b></p>`],
   [`Sign of Q`, `Q = (V<sub>m</sub>I<sub>m</sub>/2) sin θ.`,
    `<p>Q = 250 sin(−30°) = −125 var &lt; 0: the load delivers reactive power, like a capacitor (ICE).</p>`]
  ],
  answer: `<b>A: 0.866 leading, Q &lt; 0, capacitive</b>`
 },
 {
  topic: `rms of a pulse train`, ref: `Lecture 10 §10.3 — Example 3, rms of a pulse train`, slide: 11, difficulty: 2,
  question: `<p>This pulse train (12 V for one third of each period) is applied to an 8 Ω resistor. How much average power does it deliver?</p>${ENES205.figs.pulses(12, 1 / 3)}`,
  input: { kind: "num", accept: [6], unit: "W", label: "P" },
  steps: [
   [`Mean of the square`, `v<sup>2</sup> = 144 for T/3 and 0 otherwise.`,
    `<p>(1/T)(144 · T/3) = 48 V<sup>2</sup></p>`],
   [`rms`, `Square root of the mean square.`,
    `<p>V<sub>rms</sub> = √48 = 6.93 V (the average is only 4 V)</p>`],
   [`Power`, `P = V<sub>rms</sub><sup>2</sup>/R.`,
    `<p>P = 48/8 = <b>6 W</b></p>`]
  ],
  answer: `<b>P = 6 W</b> (V<sub>rms</sub> ≈ 6.93 V)`
 },
 {
  topic: `A load described by its power`, ref: `Lecture 10 §10.4 — Example 4, power triangle`, slide: 13, difficulty: 2,
  question: `<p>The load shown is at 120 V (rms) and absorbs 1.8 kW at 0.6 pf lagging. Find the rms load current.</p>${ENES205.figs.load()}`,
  input: { kind: "num", accept: [25], unit: "A", label: "I<sub>rms</sub>" },
  steps: [
   [`Apparent power`, `|S| = P/pf.`,
    `<p>|S| = 1800/0.6 = 3000 VA</p>`],
   [`Reactive power`, `θ = cos<sup>−1</sup> 0.6 = 53.13°; lagging means Q &gt; 0.`,
    `<p>Q = 3000 sin 53.13° = 2400 var: S = 1800 + j2400 VA</p>`],
   [`Current and impedance`, `I<sub>rms</sub> = |S|/V<sub>rms</sub>.`,
    `<p>I<sub>rms</sub> = 3000/120 = <b>25 A</b>; Z = (120/25)∠53.13° = 2.88 + j3.84 Ω</p>`]
  ],
  answer: `<b>I<sub>rms</sub> = 25 A</b>`
 },
 {
  topic: `Power balance with S = VI*`, ref: `Lecture 10 §10.5 — Example 5, power balance`, slide: 16, difficulty: 2,
  question: `<p>The source voltage is rms. Find the average power absorbed by the load Z<sub>L</sub>.</p>${ENES205.figs.lineLoad("200∠0° V", "1 + j1 Ω", "11 + j15 Ω")}`,
  input: { kind: "num", accept: [1100], unit: "W", label: "P<sub>load</sub>" },
  steps: [
   [`Current`, `Series impedances add.`,
    `<p>Z = 12 + j16 = 20∠53.13° Ω, &nbsp; I = 200/20∠53.13° = 10∠−53.13° A (rms)</p>`],
   [`Complex power of each impedance`, `S = |I|<sup>2</sup>Z.`,
    `<p>Line: 100(1 + j1) = 100 + j100 VA; &nbsp; Load: 100(11 + j15) = 1100 + j1500 VA</p>`],
   [`Balance`, `S<sub>source</sub> = VI*.`,
    `<p>S<sub>source</sub> = 200(10∠53.13°) = 1200 + j1600 VA = line + load ✔<br>P<sub>load</sub> = <b>1100 W</b></p>`]
  ],
  answer: `<b>P<sub>load</sub> = 1100 W</b>`
 },
 {
  topic: `Complex power from V²/Z*`, ref: `Lecture 10 §10.5 — Your turn 2, an R–C load`, slide: 17, difficulty: 2,
  question: `<p>The source is 240 V (rms). Find the rms source current I.</p>${ENES205.figs.acPar("240 V rms", "48 Ω", "−j64 Ω")}`,
  input: { kind: "num", accept: [6.25], unit: "A", label: "|I|" },
  steps: [
   [`Each branch`, `S = |V|<sup>2</sup>/Z*.`,
    `<p>S<sub>R</sub> = 57 600/48 = 1200 W; &nbsp; S<sub>C</sub> = 57 600/(j64) = −j900 VA</p>`],
   [`Total`, `Complex powers add.`,
    `<p>S = 1200 − j900 = 1500∠−36.87° VA, pf = 0.8 leading</p>`],
   [`Current`, `|I| = |S|/|V|.`,
    `<p>|I| = 1500/240 = <b>6.25 A</b>. Branch magnitudes 5 + 3.75 = 8.75 A do not add to it.</p>`]
  ],
  answer: `<b>|I| = 6.25 A</b>`
 },
 {
  topic: `Amplitude vs rms phasors`, ref: `Lecture 10 §10.5 — Your turn 3, amplitudes and pf`, slide: 19, difficulty: 2,
  question: `<p>The source is given as an amplitude, not rms. Find the average power delivered.</p>${ENES205.figs.rlSer("200 cos 500t V", "30 Ω", "80 mH")}`,
  input: { kind: "num", accept: [240], unit: "W", label: "P" },
  steps: [
   [`Impedance and current`, `Z<sub>L</sub> = jωL.`,
    `<p>Z = 30 + j40 = 50∠53.13° Ω, &nbsp; I = 200/50∠53.13° = 4∠−53.13° A (amplitude)</p>`],
   [`Complex power`, `With amplitude phasors, S = ½VI*.`,
    `<p>S = ½(200)(4∠53.13°) = 400∠53.13° = 240 + j320 VA</p>`],
   [`Check`, `P = ½I<sub>m</sub><sup>2</sup>R.`,
    `<p>½(4)<sup>2</sup>(30) = <b>240 W</b> ✔, pf = 0.6 lagging</p>`]
  ],
  answer: `<b>P = 240 W</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  topic: `Reactive power from v and i`, ref: `Lecture 10 §10.1 — Example 1, P and Q`, slide: 5, difficulty: 1,
  question: `<p>At the load's terminals (passive sign convention) v = 150 cos(ωt + 10°) V and i = 4 cos(ωt − 35°) A. Find the reactive power Q absorbed by the load.</p>${ENES205.figs.load()}`,
  input: {kind: "num", accept: [212.132], unit: "var", label: "Q"},
  steps: [
   [`Power factor angle`, `θ = θ<sub>v</sub> − θ<sub>i</sub>.`,
    `<p>θ = 10° − (−35°) = 45°</p>`],
   [`Reactive power`, `Q = (V<sub>m</sub>I<sub>m</sub>/2) sin θ.`,
    `<p>Q = (150 × 4/2) sin(45°) = <b>212 var</b></p>`],
   [`Interpret`, `Q &gt; 0: inductive (absorbs vars); Q &lt; 0: capacitive (delivers vars).`,
    `<p>P = 212 W; the load is inductive.</p>`]
  ],
  answer: `<b>Q = 212 var</b>`
 },
 {
  topic: `Range of the instantaneous power`, ref: `Lecture 10 §10.1 — Example 1, the range of p(t)`, slide: 5, difficulty: 2,
  question: `<p>v = 200 cos ωt V and i = 5 cos(ωt − 30°) A at a load. What is the largest value of the instantaneous power p(t)?</p>${ENES205.plot({"alt": "Instantaneous power p(t) over one cycle of ωt from 0 to 360 degrees: it oscillates at twice the source frequency about its average P = 433 W", "x": [0, 360], "y": [-216.98729810778065, 1083.0127018922194], "lines": [[[0.0, 866.03], [4.0, 827.02], [8.0, 780.34], [12.0, 726.91], [16.0, 667.75], [20.0, 604.02], [24.0, 536.97], [28.0, 467.89], [32.0, 398.13], [36.0, 329.06], [40.0, 262.0], [44.0, 198.28], [48.0, 139.12], [52.0, 85.68], [56.0, 39.01], [60.0, 0.0], [64.0, -30.58], [68.0, -52.14], [72.0, -64.25], [76.0, -66.68], [80.0, -59.39], [84.0, -42.52], [88.0, -16.38], [92.0, 18.49], [96.0, 61.44], [100.0, 111.62], [104.0, 168.05], [108.0, 229.64], [112.0, 295.19], [116.0, 363.43], [120.0, 433.01], [124.0, 502.6], [128.0, 570.83], [132.0, 636.38], [136.0, 697.97], [140.0, 754.41], [144.0, 804.59], [148.0, 847.53], [152.0, 882.41], [156.0, 908.54], [160.0, 925.42], [164.0, 932.71], [168.0, 930.27], [172.0, 918.16], [176.0, 896.6], [180.0, 866.03], [184.0, 827.02], [188.0, 780.34], [192.0, 726.91], [196.0, 667.75], [200.0, 604.02], [204.0, 536.97], [208.0, 467.89], [212.0, 398.13], [216.0, 329.06], [220.0, 262.0], [224.0, 198.28], [228.0, 139.12], [232.0, 85.68], [236.0, 39.01], [240.0, 0.0], [244.0, -30.58], [248.0, -52.14], [252.0, -64.25], [256.0, -66.68], [260.0, -59.39], [264.0, -42.52], [268.0, -16.38], [272.0, 18.49], [276.0, 61.44], [280.0, 111.62], [284.0, 168.05], [288.0, 229.64], [292.0, 295.19], [296.0, 363.43], [300.0, 433.01], [304.0, 502.6], [308.0, 570.83], [312.0, 636.38], [316.0, 697.97], [320.0, 754.41], [324.0, 804.59], [328.0, 847.53], [332.0, 882.41], [336.0, 908.54], [340.0, 925.42], [344.0, 932.71], [348.0, 930.27], [352.0, 918.16], [356.0, 896.6], [360.0, 866.03]], [[0, 433.01270189221935], [360, 433.01270189221935]]], "xt": [0, 90, 180, 270, 360], "yt": [0, [433.01, "P"]], "xl": "ωt [°]", "yl": "p [W]"})}`,
  input: {kind: "num", accept: [933.013], unit: "W", label: "p<sub>max</sub>"},
  steps: [
   [`P and Q`, `θ = θ<sub>v</sub> − θ<sub>i</sub>; P = (V<sub>m</sub>I<sub>m</sub>/2)cos θ, Q = (V<sub>m</sub>I<sub>m</sub>/2)sin θ.`,
    `<p>θ = 30°: P = 433 W, Q = 250 var</p>`],
   [`p(t)`, `p = P + P cos 2ωt − Q sin 2ωt. The oscillating part has amplitude √(P² + Q²) = V<sub>m</sub>I<sub>m</sub>/2.`,
    `<p>Amplitude = 500 W</p>`],
   [`Range`, `p swings from P − V<sub>m</sub>I<sub>m</sub>/2 to P + V<sub>m</sub>I<sub>m</sub>/2.`,
    `<p>p<sub>max</sub> = 433 + 500 = <b>933 W</b>; p<sub>min</sub> = −67 W (energy flows back to the source)</p>`]
  ],
  answer: `<b>933 W</b>`
 },
 {
  topic: `What is in the box?`, ref: `Lecture 10 §10.2 — Your turn 1, what is in the box?`, slide: 8, difficulty: 2,
  question: `<p>At the terminals of a box (passive convention) v = 50 cos(ωt − 15°) V and i = 3 cos(ωt + 30°) A. What could be in the box?</p>${ENES205.figs.load()}`,
  choices: [`A resistor and a capacitor (P &gt; 0, Q &lt; 0)`, `A resistor and an inductor (P &gt; 0, Q &gt; 0)`, `Only an inductor (P = 0, Q &gt; 0)`, `A source: it delivers average power (P &lt; 0)`],
  correct: ["A"],
  steps: [
   [`Angle`, `θ = θ<sub>v</sub> − θ<sub>i</sub>.`,
    `<p>θ = −15° − 30° = −45°</p>`],
   [`P and Q`, `(V<sub>m</sub>I<sub>m</sub>/2)cos θ and sin θ.`,
    `<p>P = 53 W, Q = −53 var</p>`],
   [`Interpret`, `Absorbing P needs a resistor; the sign of Q tells L (+) or C (−); negative P needs a source.`,
    `<p><b>A resistor and a capacitor (P &gt; 0, Q &lt; 0)</b></p>`]
  ],
  answer: `<b>A resistor and a capacitor (P &gt; 0, Q &lt; 0)</b>`
 },
 {
  topic: `Reactive power from P and pf`, ref: `Lecture 10 §10.2 — leading vs lagging power factor; concept check 1`, slide: 6, difficulty: 2,
  question: `<p>A load absorbs 4.5 kW at a power factor of 0.9 leading. Find its reactive power Q (with sign).</p>${ENES205.figs.load()}`,
  input: {kind: "num", accept: [-2.17945], unit: "kvar", label: "Q"},
  steps: [
   [`Sign`, `Leading: current leads voltage, capacitive, Q &lt; 0. Lagging: inductive, Q &gt; 0.`,
    `<p>Leading ⇒ Q &lt; 0</p>`],
   [`Angle`, `θ = ±cos<sup>−1</sup>(pf).`,
    `<p>θ = −25.8°</p>`],
   [`Q`, `Q = P tan θ.`,
    `<p>Q = 4.5 tan(−25.8°) = <b>−2.18 kvar</b></p>`]
  ],
  answer: `<b>Q = −2.18 kvar</b>`
 },
 {
  topic: `Peak value from rms`, ref: `Lecture 10 §10.3 — concept check 3, V<sub>m</sub> = √2 V<sub>rms</sub>`, slide: 10, difficulty: 1,
  question: `<p>What is the peak value of a 230 V (rms) sinusoid?</p>${ENES205.plot({"alt": "One period of a 50 Hz sinusoid with the rms level 230 V drawn as a dashed line below the peak", "x": [0, 20.0], "y": [-406.5863991822648, 406.5863991822648], "lines": [[[0.0, 325.2691], [0.333333, 323.4873], [0.666667, 318.1612], [1.0, 309.3493], [1.333333, 297.1481], [1.666667, 281.6913], [2.0, 263.1482], [2.333333, 241.7221], [2.666667, 217.6475], [3.0, 191.1884], [3.333333, 162.6346], [3.666667, 132.2989], [4.0, 100.5137], [4.333333, 67.6273], [4.666667, 33.9999], [5.0, 0.0], [5.333333, -33.9999], [5.666667, -67.6273], [6.0, -100.5137], [6.333333, -132.2989], [6.666667, -162.6346], [7.0, -191.1884], [7.333333, -217.6475], [7.666667, -241.7221], [8.0, -263.1482], [8.333333, -281.6913], [8.666667, -297.1481], [9.0, -309.3493], [9.333333, -318.1612], [9.666667, -323.4873], [10.0, -325.2691], [10.333333, -323.4873], [10.666667, -318.1612], [11.0, -309.3493], [11.333333, -297.1481], [11.666667, -281.6913], [12.0, -263.1482], [12.333333, -241.7221], [12.666667, -217.6475], [13.0, -191.1884], [13.333333, -162.6346], [13.666667, -132.2989], [14.0, -100.5137], [14.333333, -67.6273], [14.666667, -33.9999], [15.0, -0.0], [15.333333, 33.9999], [15.666667, 67.6273], [16.0, 100.5137], [16.333333, 132.2989], [16.666667, 162.6346], [17.0, 191.1884], [17.333333, 217.6475], [17.666667, 241.7221], [18.0, 263.1482], [18.333333, 281.6913], [18.666667, 297.1481], [19.0, 309.3493], [19.333333, 318.1612], [19.666667, 323.4873], [20.0, 325.2691]], [[0, 230], [20.0, 230]]], "xt": [0, [20.0, "20"]], "yt": [0, [230, "230 rms"]], "xl": "t [ms]", "yl": "v [V]", "marks": [[0, 325.269, "V_m = ?"]]})}`,
  input: {kind: "num", accept: [325.269], unit: "V", label: "V<sub>m</sub>"},
  steps: [
   [`rms of a sinusoid`, `V<sub>rms</sub> = V<sub>m</sub>/√2.`,
    `<p>V<sub>m</sub> = √2 V<sub>rms</sub></p>`],
   [`Evaluate`, ``,
    `<p>V<sub>m</sub> = 1.414 × 230 = <b>325 V</b></p>`]
  ],
  answer: `<b>325 V</b>`
 },
 {
  topic: `rms of a two-level waveform`, ref: `Lecture 10 §10.3 — Example 3, the rms definition`, slide: 11, difficulty: 2,
  question: `<p>Find the rms value of this periodic voltage.</p>${ENES205.plot({"alt": "Periodic waveform: 10 V for the first 0.5 of each period T, then −5 V for the rest, shown for three periods", "x": [0, 3], "y": [-7.5, 13.0], "lines": [[[0, -5], [0, 10], [0.5, 10], [0.5, -5], [1, -5], [1, 10], [1.5, 10], [1.5, -5], [2, -5], [2, 10], [2.5, 10], [2.5, -5], [3, -5]]], "xt": [0, [0.5, "0.5T"], [1, "T"], [2, "2T"], [3, "3T"]], "yt": [-5, 0, 10], "xl": "t", "yl": "v [V]"})}`,
  input: {kind: "num", accept: [7.90569], unit: "V", label: "V<sub>rms</sub>"},
  steps: [
   [`Square it`, `v² is constant on each piece.`,
    `<p>v² = 100 V² for 0.5T and 25 V² for 0.5T</p>`],
   [`Mean`, `Average of v² over one period.`,
    `<p>0.5(100) + 0.5(25) = 62.5 V²</p>`],
   [`Root`, ``,
    `<p>V<sub>rms</sub> = √62.5 = <b>7.91 V</b> (the average is only 2.5 V)</p>`]
  ],
  answer: `<b>7.91 V</b>`
 },
 {
  topic: `Load reactance from its power`, ref: `Lecture 10 §10.4 — Example 4, the load impedance`, slide: 13, difficulty: 2,
  question: `<p>The load is at 480 V (rms) and absorbs 36 kW at 0.8 pf lagging. Model it as Z = R + jX. Find X.</p>${ENES205.figs.load()}`,
  input: {kind: "num", accept: [3.072], unit: "Ω", label: "X"},
  steps: [
   [`Apparent power and current`, `|S| = P/pf, I<sub>rms</sub> = |S|/V<sub>rms</sub>.`,
    `<p>|S| = 45 kVA, I = 93.8 A</p>`],
   [`Impedance`, `|Z| = V/I; angle = cos<sup>−1</sup>(pf), positive for lagging.`,
    `<p>|Z| = 5.12 Ω, θ = 36.9°</p>`],
   [`Reactance`, `X = |Z| sin θ.`,
    `<p>Z = 4.1 + j3.07 Ω ⇒ <b>X = 3.07 Ω</b></p>`]
  ],
  answer: `<b>X = 3.07 Ω</b>`
 },
 {
  topic: `Reactive power absorbed by the line`, ref: `Lecture 10 §10.5 — Example 5, power balance`, slide: 16, difficulty: 2,
  question: `<p>The source voltage is rms. How much reactive power does the line absorb?</p>${ENES205.figs.lineLoad("120∠0° V", "0.5 + j1 Ω", "11.5 + j8 Ω")}`,
  input: {kind: "num", accept: [64.0], unit: "var", label: "Q<sub>line</sub>"},
  steps: [
   [`Current`, `I = V/(Z<sub>line</sub> + Z<sub>L</sub>).`,
    `<p>I = 120/(12 + j9 Ω) = 8∠−36.9° A rms</p>`],
   [`Line`, `S = I<sub>rms</sub>²Z.`,
    `<p>S<sub>line</sub> = 64(0.5 + j1) = 32 + j64 VA ⇒ <b>Q = 64 var</b></p>`],
   [`Balance`, `S<sub>source</sub> = S<sub>line</sub> + S<sub>load</sub>.`,
    `<p>S<sub>load</sub> = 736 + j512 VA; S<sub>source</sub> = VI* = 768 + j576 VA ✔</p>`]
  ],
  answer: `<b>64 var</b>`
 },
 {
  topic: `Power factor of an R–C load`, ref: `Lecture 10 §10.5 — Your turn 2, S = V²/Z*`, slide: 17, difficulty: 2,
  question: `<p>The source is 120 V (rms). Find the power factor seen by the source.</p>${ENES205.figs.acPar("120 V rms", "24 Ω", "−j18 Ω")}`,
  input: {kind: "num", accept: [0.6], unit: "", label: "pf"},
  steps: [
   [`Each element`, `S = V<sub>rms</sub>²/Z*.`,
    `<p>S<sub>R</sub> = 120²/24 = 600 W; S<sub>C</sub> = 120²/(j18) = −j800 VA</p>`],
   [`Total`, `Add complex powers.`,
    `<p>S = 600 − j800 VA, |S| = 1000 VA</p>`],
   [`Power factor`, `pf = P/|S|; Q &lt; 0 ⇒ leading.`,
    `<p>pf = 600/1000 = <b>0.6 leading</b></p>`]
  ],
  answer: `<b>pf = 0.6 leading</b>`
 },
 {
  topic: `Apparent powers do not add`, ref: `Lecture 10 §10.5 — concept check 4, complex power is conserved`, slide: 21, difficulty: 1,
  question: `<p>Two loads in parallel absorb S<sub>1</sub> = 3 + j4 kVA and S<sub>2</sub> = 3 − j4 kVA. What is the total apparent power |S| delivered by the source?</p>${ENES205.ckt({"w": 6.4, "h": 2.2, "alt": "A source feeding two loads in parallel: load 1 absorbs 3 + j4 kVA, load 2 absorbs 3 − j4 kVA", "parts": [["V", 0, 0, 0, 2.2, "V_s", {"side": "l"}], ["w", 0, 0, 4.6, 0], ["w", 0, 2.2, 4.6, 2.2], ["Z", 1.8, 0, 1.8, 2.2, "3 + j4 kVA", {"side": "r", "inside": "1"}], ["Z", 4.6, 0, 4.6, 2.2, "3 − j4 kVA", {"side": "r", "inside": "2"}], ["dot", 1.8, 0], ["dot", 1.8, 2.2]], "x0": -1.0})}`,
  input: {kind: "num", accept: [6.0], unit: "kVA", label: "|S|"},
  steps: [
   [`Add complex powers`, `Complex power is conserved: ΣP and ΣQ add separately.`,
    `<p>S = 6 kVA</p>`],
   [`Magnitude`, `|S| = √(P² + Q²).`,
    `<p>|S| = <b>6 kVA</b></p>`],
   [`Trap`, `Adding |S<sub>1</sub>| + |S<sub>2</sub>| is wrong.`,
    `<p>5 + 5 = 10 kVA ≠ 6 kVA</p>`]
  ],
  answer: `<b>6 kVA</b>`
 },
 {
  topic: `Current phasor from S`, ref: `Lecture 10 §10.5 — Your turn 2(c), I* = S/V`, slide: 17, difficulty: 2,
  question: `<p>A load at V = 120∠0° V (rms) absorbs S = 2400 + j1800 VA. What is the rms current phasor I?</p>${ENES205.figs.load()}`,
  choices: [`25∠36.9° A`, `20∠−36.9° A`, `25∠−36.9° A`, `35.4∠−36.9° A`],
  correct: ["C"],
  steps: [
   [`Conjugate`, `S = VI* ⇒ I* = S/V.`,
    `<p>I* = (2400 + j1800)/120 = 25∠36.9°</p>`],
   [`Undo the conjugate`, `Flip the sign of the angle.`,
    `<p>I = <b>25∠−36.9° A</b> (lagging: inductive)</p>`]
  ],
  answer: `<b>25∠−36.9° A</b>`
 },
 {
  topic: `Capacitor for unity power factor`, ref: `Lecture 10 §10.5 — Your turn 3(d), a capacitor across the source`, slide: 19, difficulty: 3,
  question: `<p>The source is given as an amplitude. What capacitor placed directly across the source makes the source see a unity power factor?</p>${ENES205.figs.rlSer("200 cos 500t V", "30 Ω", "80 mH")}`,
  input: {kind: "num", accept: [32.0], unit: "µF", label: "C"},
  steps: [
   [`Current (amplitude)`, `Z = R + jωL.`,
    `<p>Z = 30 + j40 = 50∠53.1° Ω ⇒ I<sub>m</sub> = 4 A</p>`],
   [`Reactive power`, `Q = ½I<sub>m</sub>²X (amplitude phasors carry the ½).`,
    `<p>Q = ½(4)²(40) = 320 var</p>`],
   [`Cancel it`, `The capacitor must supply Q: ½V<sub>m</sub>²ωC = Q.`,
    `<p>C = 2(320)/(200² × 500) = <b>32 µF</b></p>`]
  ],
  answer: `<b>C = 32 µF</b>`
 },
 {
  topic: `Power in an ideal reactive element`, ref: `Lecture 10 §10.1 — power in R, L and C; concept check 2`, slide: 4, difficulty: 1,
  question: `<p>What average power P and reactive power Q does an ideal inductor absorb in sinusoidal steady state?</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "An ideal inductor with v (+ on top) and i flowing down into the + terminal", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["L", 0.6, 0, 0.6, 2.4, "L", {"side": "l"}], ["pm", 1.2, 0.75, 1.2, 1.65, "v"], ["arr", 0.25, -0.3, 0.25, 0.2, "i", "l"]], "x0": -1.0})}`,
  choices: [`P = V<sub>rms</sub>I<sub>rms</sub> and Q = 0.`, `P = I<sub>rms</sub>²X<sub>L</sub> and Q = 0.`, `P = 0 and Q &lt; 0: it delivers reactive power.`, `P = 0 and Q &gt; 0: it stores energy and returns it every cycle.`],
  correct: ["D"],
  steps: [
   [`Angle`, `P = V<sub>rms</sub>I<sub>rms</sub>cos θ, Q = V<sub>rms</sub>I<sub>rms</sub>sin θ.`,
    `<p>θ<sub>v</sub> − θ<sub>i</sub> = +90° for an inductor.</p>`],
   [`Result`, `cos(±90°) = 0.`,
    `<p><b>P = 0 and Q &gt; 0: it stores energy and returns it every cycle.</b></p>`]
  ],
  answer: `<b>P = 0 and Q &gt; 0: it stores energy and returns it every cycle.</b>`
 },
 {
  topic: `Sizing by apparent power`, ref: `Lecture 10 §10.4 — the power triangle; |S| sizes the wires`, slide: 12, difficulty: 1,
  question: `<p>A load absorbs 9 kW at 0.75 pf lagging. What apparent power must the supply be rated for?</p>${ENES205.plot({"alt": "Power triangle: P = 9 kW along the horizontal axis, Q = 7.94 kvar vertical, hypotenuse |S|", "x": [0, 11.25], "y": [-0.45, 10.768430113151904], "lines": [[[0, 0], [9, 0], [9, 7.937253933193772], [0, 0]]], "xt": [0, [9, "P = 9"]], "yt": [0, [7.937253933193772, "Q"]], "xl": "kW", "yl": "kvar", "marks": [[4.5, 3.968626966596886, "|S| = ?"]]})}`,
  input: {kind: "num", accept: [12.0], unit: "kVA", label: "|S|"},
  steps: [
   [`Power triangle`, `pf = P/|S| = cos θ.`,
    `<p>|S| = 9/0.75 = <b>12 kVA</b></p>`],
   [`Check`, `Q = √(|S|² − P²).`,
    `<p>Q = 7.94 kvar; √(9² + 7.94²) = 12 ✔</p>`]
  ],
  answer: `<b>12 kVA</b>`
 }
]);

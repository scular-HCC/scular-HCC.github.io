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
 }
]);

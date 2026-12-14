/* Lecture 9 practice problems: Sinusoidal Steady-State Analysis (Nilsson & Riedel §9.1–9.11). */
ENES205.figs = ENES205.figs || {};
/* Lecture 9 figures: phasor-domain circuits */
ENES205.figs.acSer = function (vs, r, l, c) {
  return ENES205.ckt({ w: 3.8, h: 2.2, y0: -0.8, alt: "Series loop: source v_s = " + vs + ", R = " + r + ", L = " + l + ", C = " + c + "; i clockwise",
    parts: [["V", 0, 0, 0, 2.2, "v_s", { side: "l" }], ["R", 0, 0, 1.8, 0, r], ["L", 1.8, 0, 3.6, 0, l], ["C", 3.6, 0, 3.6, 2.2, c, { side: "r" }],
            ["w", 0, 2.2, 3.6, 2.2], ["arr", 2.3, 2.45, 1.3, 2.45, "i", "b"], ["t", 1.8, -0.75, "v_s = " + vs]] });
};
ENES205.figs.acDiv = function (vs, r, rb, lb, c) {
  return ENES205.ckt({ w: 3.6, h: 2.4, y0: -0.8, alt: "Source v_s = " + vs + " in series with " + r + " to a node; from the node to the bottom rail: " + rb + " in series with " + lb + ", and in parallel a capacitor " + c + " carrying i_C downward",
    parts: [["V", 0, 0, 0, 2.4, "v_s", { side: "l" }], ["R", 0, 0, 1.8, 0, r], ["dot", 1.8, 0], ["R", 1.8, 0, 1.8, 1.2, rb, { side: "l" }], ["L", 1.8, 1.2, 1.8, 2.4, lb, { side: "l" }],
            ["w", 1.8, 0, 3.4, 0], ["C", 3.4, 0, 3.4, 2.4, c, { side: "r" }], ["arr", 3.05, 0.85, 3.05, 1.55, "i_C", "l"], ["w", 0, 2.4, 3.4, 2.4], ["dot", 1.8, 2.4],
            ["t", 0.9, -0.75, "v_s = " + vs]] });
};
ENES205.figs.acThev = function (vs, r, zx, zl) {
  return ENES205.ckt({ w: 4.6, h: 2.2, x0: -1.1, alt: "Source " + vs + " in series with " + r + " to terminal a; " + zx + " from a to b; load Z_L = " + zl + " across a–b carrying I_L",
    parts: [["V", 0, 0, 0, 2.2, vs, { side: "l" }], ["R", 0, 0, 1.8, 0, r], ["dot", 1.8, 0], ["L", 1.8, 0, 1.8, 2.2, zx, { side: "l" }], ["w", 1.8, 0, 3, 0], ["term", 3, 0, "a", "a"],
            ["w", 0, 2.2, 3, 2.2], ["dot", 1.8, 2.2], ["term", 3, 2.2, "b", "b"], ["w", 3, 0, 4.4, 0], ["w", 3, 2.2, 4.4, 2.2],
            ["Z", 4.4, 0, 4.4, 2.2, zl, { side: "r", inside: "Z_L" }], ["arr", 3.5, -0.25, 4.1, -0.25, "I_L", "a"]] });
};
ENES205.figs.acNode = function (is, r, zl, zc) {
  return ENES205.ckt({ w: 6.4, h: 2.2, x0: -0.9, alt: "Current source " + is + " (arrow up) into the top node; from the top node to the reference: " + r + ", an inductor " + zl + " and a capacitor " + zc + "; V is the top-node voltage",
    parts: [["I", 0, 2.2, 0, 0, is, { side: "l" }], ["R", 1.6, 0, 1.6, 2.2, r], ["L", 3.2, 0, 3.2, 2.2, zl], ["C", 4.8, 0, 4.8, 2.2, zc],
            ["w", 0, 0, 4.8, 0], ["w", 0, 2.2, 4.8, 2.2], ["dot", 1.6, 0], ["dot", 3.2, 0], ["dot", 1.6, 2.2], ["dot", 3.2, 2.2], ["pm", 6.3, 0.6, 6.3, 1.6, "V"], ["gnd", 2.4, 2.2]] });
};
ENES205.figs.xfmr = function (vs, ratio, zl) {
  return ENES205.ckt({ w: 4.4, h: 2.2, x0: -1.1, y0: -0.4, alt: "Source " + vs + " directly across the primary of an ideal " + ratio + " transformer (N_1 : N_2); the secondary feeds a load " + zl + " with voltage V_2 and current I_2; the primary current is I_1",
    parts: [["V", 0, 0, 0, 2.2, vs, { side: "l" }], ["w", 0, 0, 1.6, 0], ["w", 0, 2.2, 1.6, 2.2], ["L", 1.6, 0, 1.6, 2.2, "", { dot: 1, dotSide: "r" }], ["L", 2.6, 0, 2.6, 2.2, "", { dot: 1, dotSide: "l" }],
            ["w", 2.03, 0.45, 2.03, 1.75], ["w", 2.17, 0.45, 2.17, 1.75], ["t", 2.1, -0.35, ratio], ["arr", 0.5, -0.25, 1.1, -0.25, "I_1", "a"], ["arr", 3.1, -0.25, 3.7, -0.25, "I_2", "a"],
            ["w", 2.6, 0, 4.2, 0], ["w", 2.6, 2.2, 4.2, 2.2], ["pm", 3.35, 0.6, 3.35, 1.6, "V_2"], ["Z", 4.2, 0, 4.2, 2.2, zl, { side: "r", inside: "Z_L" }]] });
};


ENES205.addQuestions(9, [
 {
  topic: `Reading a sinusoid`, ref: `Lecture 9 §9.1 — Example 1, reading a sinusoid`, slide: 6, difficulty: 1,
  question: `<p>v(t) = 340 cos(100πt + 45°) V. Find f, V<sub>rms</sub> and v(5 ms). Enter v(5 ms).</p>`,
  input: { kind: "num", accept: [-240.4], unit: "V", label: "v(5 ms)" },
  steps: [
   [`Frequency and rms`, `ω = 2πf; V<sub>rms</sub> = V<sub>m</sub>/√2.`,
    `<p>f = 100π/2π = 50 Hz, T = 20 ms, V<sub>rms</sub> = 340/√2 = 240 V</p>`],
   [`Convert ωt to degrees`, `Keep radians and degrees apart: ×180/π before adding 45°.`,
    `<p>ωt = 100π(0.005) = 0.5π rad = 90°</p>`],
   [`Evaluate`, `cos 135° = −0.7071.`,
    `<p>v = 340 cos(90° + 45°) = 340(−0.7071) = <b>−240 V</b></p>`]
  ],
  answer: `<b>v(5 ms) ≈ −240 V</b> (f = 50 Hz, V<sub>rms</sub> ≈ 240 V)`
 },
 {
  topic: `Adding sinusoids with phasors`, ref: `Lecture 9 §9.3 — Example 2, adding two sinusoids`, slide: 9, difficulty: 2,
  question: `<p>Find v = v<sub>1</sub> + v<sub>2</sub> with v<sub>1</sub> = 60 cos 400t V and v<sub>2</sub> = 80 sin 400t V.</p>`,
  choices: [`100 cos(400t − 53.13°) V`, `140 cos(400t) V`, `100 cos(400t + 53.13°) V`, `100 cos(400t − 36.87°) V`],
  correct: ["A"],
  steps: [
   [`Write both as cosines`, `sin θ = cos(θ − 90°).`,
    `<p>v<sub>2</sub> = 80 cos(400t − 90°)</p>`],
   [`Phasors`, `V<sub>m</sub>∠φ; convert to rectangular to add.`,
    `<p>V<sub>1</sub> = 60∠0° = 60, &nbsp; V<sub>2</sub> = 80∠−90° = −j80</p>`],
   [`Add and convert back`, `|V| = √(60<sup>2</sup> + 80<sup>2</sup>), angle = tan<sup>−1</sup>(−80/60).`,
    `<p>V = 60 − j80 = 100∠−53.13° ⇒ v = 100 cos(400t − 53.13°) V</p>`]
  ],
  answer: `<b>v = 100 cos(400t − 53.13°) V</b>`
 },
 {
  topic: `A series RLC in steady state`, ref: `Lecture 9 §9.4–9.6 — Example 3, a series RLC circuit`, slide: 12, difficulty: 2,
  question: `<p>Find the steady-state current i(t).</p>${ENES205.figs.acSer("150 cos 2000t V", "30 Ω", "30 mH", "25 µF")}`,
  choices: [`3 cos(2000t − 53.13°) A`, `3 cos(2000t + 53.13°) A`, `5 cos(2000t) A`, `1.88 cos(2000t − 69.4°) A`],
  correct: ["A"],
  steps: [
   [`Impedances`, `Z<sub>L</sub> = jωL, Z<sub>C</sub> = −j/(ωC).`,
    `<p>Z<sub>L</sub> = j(2000)(0.03) = j60 Ω, &nbsp; Z<sub>C</sub> = −j/(2000 × 25×10<sup>−6</sup>) = −j20 Ω</p>`],
   [`Total impedance`, `Series impedances add.`,
    `<p>Z = 30 + j60 − j20 = 30 + j40 = 50∠53.13° Ω</p>`],
   [`Current`, `I = V/Z; divide magnitudes, subtract angles.`,
    `<p>I = 150∠0° / 50∠53.13° = 3∠−53.13° A ⇒ i = 3 cos(2000t − 53.13°) A. The current lags: the circuit is inductive.</p>`]
  ],
  answer: `<b>i = 3 cos(2000t − 53.13°) A</b>`
 },
 {
  topic: `Impedance and current division`, ref: `Lecture 9 §9.6 — Your turn 1, impedance and current division`, slide: 13, difficulty: 3,
  question: `<p>Find the amplitude of the capacitor current i<sub>C</sub>.</p>${ENES205.figs.acDiv("40 cos 1000t V", "2 Ω", "4 Ω", "4 mH", "125 µF")}`,
  input: { kind: "num", accept: [4], unit: "A", label: "|I<sub>C</sub>|" },
  steps: [
   [`Impedances at ω = 1000`, `jωL and −j/(ωC).`,
    `<p>Z<sub>L</sub> = j4 Ω, &nbsp; Z<sub>C</sub> = −j/(1000 × 125 µ) = −j8 Ω</p>`],
   [`Parallel combination`, `Product over sum with complex numbers.`,
    `<p>(4 + j4)(−j8) / (4 + j4 − j8) = (32 − j32)/(4 − j4) = 8 Ω (purely real)</p>`],
   [`Source current and parallel voltage`, `Z = 2 + 8 = 10 Ω.`,
    `<p>I<sub>s</sub> = 40/10 = 4∠0° A, &nbsp; V<sub>p</sub> = 8 × 4 = 32∠0° V</p>`],
   [`Branch currents`, `I = V<sub>p</sub>/Z for each branch.`,
    `<p>I<sub>C</sub> = 32/(−j8) = j4 = <b>4∠90° A</b>; I<sub>RL</sub> = 32/(4 + j4) = 4 − j4 = 5.66∠−45° A.<br>Amplitudes do not add (4 + 5.66 ≠ 4), but the phasors do: j4 + 4 − j4 = 4 ✔</p>`]
  ],
  answer: `<b>|I<sub>C</sub>| = 4 A</b> (i<sub>C</sub> = 4 cos(1000t + 90°) A)`
 },
 {
  topic: `A phasor Thévenin equivalent`, ref: `Lecture 9 §9.7 — Example 4, a Thévenin equivalent`, slide: 17, difficulty: 2,
  question: `<p>Find the amplitude of the load current I<sub>L</sub>.</p>${ENES205.figs.acThev("50∠0° V", "10 Ω", "j10 Ω", "5 − j5 Ω")}`,
  input: { kind: "num", accept: [3.536], unit: "A", label: "|I<sub>L</sub>|" },
  steps: [
   [`V<sub>Th</sub>`, `Voltage divider with impedances.`,
    `<p>V<sub>Th</sub> = 50 · j10/(10 + j10) = 25 + j25 = 35.4∠45° V</p>`],
   [`Z<sub>Th</sub>`, `Source off (short); 10 ∥ j10.`,
    `<p>Z<sub>Th</sub> = (10)(j10)/(10 + j10) = 5 + j5 Ω</p>`],
   [`Load current`, `The load reactance cancels X<sub>Th</sub>.`,
    `<p>Z<sub>Th</sub> + Z<sub>L</sub> = 10 Ω, &nbsp; I<sub>L</sub> = 35.4∠45°/10 = <b>3.54∠45° A</b></p>`]
  ],
  answer: `<b>|I<sub>L</sub>| ≈ 3.54 A</b> (at 45°)`
 },
 {
  topic: `Node-voltage method with phasors`, ref: `Lecture 9 §9.8 — Example 5, node-voltage method`, slide: 18, difficulty: 2,
  question: `<p>Find |V|.</p>${ENES205.figs.acNode("5∠0° A", "4 Ω", "j4 Ω", "−j2 Ω")}`,
  input: { kind: "num", accept: [14.14], unit: "V", label: "|V|" },
  steps: [
   [`KCL in admittances`, `Sum the currents leaving: V/Z for each element.`,
    `<p>V(1/4 + 1/j4 + 1/(−j2)) = 5</p>`],
   [`Admittances`, `1/j = −j.`,
    `<p>1/4 = 0.25, &nbsp; 1/j4 = −j0.25, &nbsp; 1/(−j2) = +j0.5 ⇒ Y = 0.25 + j0.25 S</p>`],
   [`Solve`, `V = 5/Y.`,
    `<p>V = 5/(0.25 + j0.25) = 10 − j10 = <b>14.1∠−45° V</b></p>`]
  ],
  answer: `<b>|V| ≈ 14.1 V</b> (V = 14.1∠−45° V)`
 },
 {
  topic: `An ideal transformer`, ref: `Lecture 9 §9.11 — Example 7, an ideal transformer`, slide: 23, difficulty: 2,
  question: `<p>The transformer is ideal. Find |V<sub>2</sub>|, the load voltage amplitude.</p>${ENES205.figs.xfmr("200∠0° V", "4 : 1", "3 + j4 Ω")}`,
  input: { kind: "num", accept: [50], unit: "V", label: "|V<sub>2</sub>|" },
  steps: [
   [`Shortcut`, `With no source impedance, V<sub>2</sub> = V<sub>1</sub>(N<sub>2</sub>/N<sub>1</sub>).`,
    `<p>V<sub>2</sub> = 200/4 = 50 V</p>`],
   [`Check with the reflected load`, `Z<sub>in</sub> = (N<sub>1</sub>/N<sub>2</sub>)<sup>2</sup>Z<sub>L</sub>.`,
    `<p>Z<sub>in</sub> = 16(3 + j4) = 48 + j64 = 80∠53.13° Ω, &nbsp; I<sub>1</sub> = 200/80∠53.13° = 2.5∠−53.13° A</p>`],
   [`Secondary current and voltage`, `N<sub>1</sub>I<sub>1</sub> = N<sub>2</sub>I<sub>2</sub>.`,
    `<p>I<sub>2</sub> = 4I<sub>1</sub> = 10∠−53.13° A, &nbsp; V<sub>2</sub> = (10∠−53.13°)(5∠53.13°) = <b>50∠0° V</b> ✔</p>`]
  ],
  answer: `<b>|V<sub>2</sub>| = 50 V</b>`
 },
 {
  topic: `Phasor concepts`, ref: `Lecture 9 — concept check`, slide: 24, difficulty: 1,
  question: `<p>Which statements are true? Select all that apply.</p>`,
  multi: true,
  choices: [`The impedance of a 10 mH inductor at 60 Hz is about j3.77 Ω.`,
            `In a capacitor the current lags the voltage by 90°.`,
            `Phasors of sources at different frequencies can be added directly.`,
            `An 8 Ω speaker behind an ideal 4 : 1 transformer looks like 128 Ω to the amplifier.`,
            `Impedance is a complex number but not a phasor.`],
  correct: ["A", "D", "E"],
  steps: [
   [`Inductor impedance`, `Z = jωL with ω = 2πf.`,
    `<p>A ✔: 2π(60)(0.01) = 3.77 Ω.</p>`],
   [`Phase in a capacitor`, `ELI the ICE man.`,
    `<p>B is false: in a capacitor the current <b>leads</b> the voltage by 90°.</p>`],
   [`Frequencies, transformers, impedance`, `Z depends on ω; Z<sub>in</sub> = (N<sub>1</sub>/N<sub>2</sub>)<sup>2</sup>Z<sub>L</sub>.`,
    `<p>C is false: use superposition, one frequency at a time. D ✔: 4<sup>2</sup> × 8 = 128 Ω. E ✔.</p>`]
  ],
  answer: `<b>A, D and E</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  topic: `Evaluating a sinusoid`, ref: `Lecture 9 §9.1 — Example 1, v(2 ms)`, slide: 6, difficulty: 1,
  question: `<p>v(t) = 100 cos(100πt − 60°) V. Find v at t = 4 ms.</p>${ENES205.plot({"alt": "Sinusoid of amplitude 100 V and period 20 ms over two periods, starting at 50 V at t = 0", "x": [0, 40.0], "y": [-125.0, 125.0], "lines": [[[0.0, 50.0], [0.4, 60.4599], [0.8, 69.9663], [1.2, 78.3693], [1.6, 85.5364], [2.0, 91.3545], [2.4, 95.7319], [2.8, 98.5996], [3.2, 99.9123], [3.6, 99.6493], [4.0, 97.8148], [4.4, 94.4376], [4.8, 89.5712], [5.2, 83.2921], [5.6, 75.6995], [6.0, 66.9131], [6.4, 57.0714], [6.8, 46.3296], [7.2, 34.8572], [7.6, 22.8351], [8.0, 10.4528], [8.4, -2.0942], [8.8, -14.6083], [9.2, -26.892], [9.6, -38.7516], [10.0, -50.0], [10.4, -60.4599], [10.8, -69.9663], [11.2, -78.3693], [11.6, -85.5364], [12.0, -91.3545], [12.4, -95.7319], [12.8, -98.5996], [13.2, -99.9123], [13.6, -99.6493], [14.0, -97.8148], [14.4, -94.4376], [14.8, -89.5712], [15.2, -83.2921], [15.6, -75.6995], [16.0, -66.9131], [16.4, -57.0714], [16.8, -46.3296], [17.2, -34.8572], [17.6, -22.8351], [18.0, -10.4528], [18.4, 2.0942], [18.8, 14.6083], [19.2, 26.892], [19.6, 38.7516], [20.0, 50.0], [20.4, 60.4599], [20.8, 69.9663], [21.2, 78.3693], [21.6, 85.5364], [22.0, 91.3545], [22.4, 95.7319], [22.8, 98.5996], [23.2, 99.9123], [23.6, 99.6493], [24.0, 97.8148], [24.4, 94.4376], [24.8, 89.5712], [25.2, 83.2921], [25.6, 75.6995], [26.0, 66.9131], [26.4, 57.0714], [26.8, 46.3296], [27.2, 34.8572], [27.6, 22.8351], [28.0, 10.4528], [28.4, -2.0942], [28.8, -14.6083], [29.2, -26.892], [29.6, -38.7516], [30.0, -50.0], [30.4, -60.4599], [30.8, -69.9663], [31.2, -78.3693], [31.6, -85.5364], [32.0, -91.3545], [32.4, -95.7319], [32.8, -98.5996], [33.2, -99.9123], [33.6, -99.6493], [34.0, -97.8148], [34.4, -94.4376], [34.8, -89.5712], [35.2, -83.2921], [35.6, -75.6995], [36.0, -66.9131], [36.4, -57.0714], [36.8, -46.3296], [37.2, -34.8572], [37.6, -22.8351], [38.0, -10.4528], [38.4, 2.0942], [38.8, 14.6083], [39.2, 26.892], [39.6, 38.7516], [40.0, 50.0]]], "xt": [0, [20.0, "20"], [40.0, "40"]], "yt": [-100, 0, 100], "xl": "t [ms]", "yl": "v [V]", "marks": [[4, 97.8148, "t = 4 ms"]]})}`,
  input: {kind: "num", accept: [97.8148], unit: "V", label: "v(4 ms)"},
  steps: [
   [`ωt in degrees`, `ω = 2πf; convert ωt from radians to degrees (× 180/π) before adding the phase.`,
    `<p>ωt = 2π(50)(0.004) rad = 72°</p>`],
   [`Evaluate`, ``,
    `<p>v = 100 cos(72° − 60°) = 100 cos(12°) = <b>97.8 V</b></p>`]
  ],
  answer: `<b>97.8 V</b>`
 },
 {
  topic: `When is the first peak?`, ref: `Lecture 9 §9.1 — Example 1, the first peak after t = 0`, slide: 6, difficulty: 2,
  question: `<p>v(t) = 50 cos(800πt − 72°) V. At what time after t = 0 does v first reach its positive peak?</p>${ENES205.plot({"alt": "Sinusoid of amplitude 50 V and period 2.5 ms over two periods, starting at 15.5 V at t = 0", "x": [0, 5.0], "y": [-62.5, 62.5], "lines": [[[0.0, 15.4508], [0.05, 21.289], [0.1, 26.7913], [0.15, 31.8712], [0.2, 36.4484], [0.25, 40.4508], [0.3, 43.8153], [0.35, 46.4888], [0.4, 48.4292], [0.45, 49.6057], [0.5, 50.0], [0.55, 49.6057], [0.6, 48.4292], [0.65, 46.4888], [0.7, 43.8153], [0.75, 40.4508], [0.8, 36.4484], [0.85, 31.8712], [0.9, 26.7913], [0.95, 21.289], [1.0, 15.4508], [1.05, 9.3691], [1.1, 3.1395], [1.15, -3.1395], [1.2, -9.3691], [1.25, -15.4508], [1.3, -21.289], [1.35, -26.7913], [1.4, -31.8712], [1.45, -36.4484], [1.5, -40.4508], [1.55, -43.8153], [1.6, -46.4888], [1.65, -48.4292], [1.7, -49.6057], [1.75, -50.0], [1.8, -49.6057], [1.85, -48.4292], [1.9, -46.4888], [1.95, -43.8153], [2.0, -40.4508], [2.05, -36.4484], [2.1, -31.8712], [2.15, -26.7913], [2.2, -21.289], [2.25, -15.4508], [2.3, -9.3691], [2.35, -3.1395], [2.4, 3.1395], [2.45, 9.3691], [2.5, 15.4508], [2.55, 21.289], [2.6, 26.7913], [2.65, 31.8712], [2.7, 36.4484], [2.75, 40.4508], [2.8, 43.8153], [2.85, 46.4888], [2.9, 48.4292], [2.95, 49.6057], [3.0, 50.0], [3.05, 49.6057], [3.1, 48.4292], [3.15, 46.4888], [3.2, 43.8153], [3.25, 40.4508], [3.3, 36.4484], [3.35, 31.8712], [3.4, 26.7913], [3.45, 21.289], [3.5, 15.4508], [3.55, 9.3691], [3.6, 3.1395], [3.65, -3.1395], [3.7, -9.3691], [3.75, -15.4508], [3.8, -21.289], [3.85, -26.7913], [3.9, -31.8712], [3.95, -36.4484], [4.0, -40.4508], [4.05, -43.8153], [4.1, -46.4888], [4.15, -48.4292], [4.2, -49.6057], [4.25, -50.0], [4.3, -49.6057], [4.35, -48.4292], [4.4, -46.4888], [4.45, -43.8153], [4.5, -40.4508], [4.55, -36.4484], [4.6, -31.8712], [4.65, -26.7913], [4.7, -21.289], [4.75, -15.4508], [4.8, -9.3691], [4.85, -3.1395], [4.9, 3.1395], [4.95, 9.3691], [5.0, 15.4508]]], "xt": [0, [2.5, "2.5"], [5.0, "5"]], "yt": [-50, 0, 50], "xl": "t [ms]", "yl": "v [V]"})}`,
  input: {kind: "num", accept: [0.5], unit: "ms", label: "t<sub>peak</sub>"},
  steps: [
   [`Period`, `T = 1/f.`,
    `<p>T = 1/400 = 2.5 ms</p>`],
   [`Peak condition`, `cos is 1 when its argument is 0°, 360°, …`,
    `<p>A negative phase delays the waveform: the peak where ωt = 72° comes after t = 0.</p>`],
   [`Fraction of a period`, `t = (angle/360°)T.`,
    `<p>t = (72°/360°)(2.5 ms) = <b>0.5 ms</b></p>`]
  ],
  answer: `<b>0.5 ms</b>`
 },
 {
  topic: `Phasor of a sine`, ref: `Lecture 9 §9.3 — the phasor transform; sin ωt = cos(ωt − 90°)`, slide: 8, difficulty: 1,
  question: `<p>What is the phasor of v(t) = 25 sin(500t + 30°) V?</p>${ENES205.plot({"alt": "Sinusoid of amplitude 25 V and period 12.6 ms over two periods, starting at 12.5 V at t = 0", "x": [0, 25.132741228718345], "y": [-31.25, 31.25], "lines": [[[0.0, 12.5], [0.251327, 15.115], [0.502655, 17.4916], [0.753982, 19.5923], [1.00531, 21.3841], [1.256637, 22.8386], [1.507964, 23.933], [1.759292, 24.6499], [2.010619, 24.9781], [2.261947, 24.9123], [2.513274, 24.4537], [2.764602, 23.6094], [3.015929, 22.3928], [3.267256, 20.823], [3.518584, 18.9249], [3.769911, 16.7283], [4.021239, 14.2678], [4.272566, 11.5824], [4.523893, 8.7143], [4.775221, 5.7088], [5.026548, 2.6132], [5.277876, -0.5236], [5.529203, -3.6521], [5.78053, -6.723], [6.031858, -9.6879], [6.283185, -12.5], [6.534513, -15.115], [6.78584, -17.4916], [7.037168, -19.5923], [7.288495, -21.3841], [7.539822, -22.8386], [7.79115, -23.933], [8.042477, -24.6499], [8.293805, -24.9781], [8.545132, -24.9123], [8.796459, -24.4537], [9.047787, -23.6094], [9.299114, -22.3928], [9.550442, -20.823], [9.801769, -18.9249], [10.053096, -16.7283], [10.304424, -14.2678], [10.555751, -11.5824], [10.807079, -8.7143], [11.058406, -5.7088], [11.309734, -2.6132], [11.561061, 0.5236], [11.812388, 3.6521], [12.063716, 6.723], [12.315043, 9.6879], [12.566371, 12.5], [12.817698, 15.115], [13.069025, 17.4916], [13.320353, 19.5923], [13.57168, 21.3841], [13.823008, 22.8386], [14.074335, 23.933], [14.325663, 24.6499], [14.57699, 24.9781], [14.828317, 24.9123], [15.079645, 24.4537], [15.330972, 23.6094], [15.5823, 22.3928], [15.833627, 20.823], [16.084954, 18.9249], [16.336282, 16.7283], [16.587609, 14.2678], [16.838937, 11.5824], [17.090264, 8.7143], [17.341591, 5.7088], [17.592919, 2.6132], [17.844246, -0.5236], [18.095574, -3.6521], [18.346901, -6.723], [18.598229, -9.6879], [18.849556, -12.5], [19.100883, -15.115], [19.352211, -17.4916], [19.603538, -19.5923], [19.854866, -21.3841], [20.106193, -22.8386], [20.35752, -23.933], [20.608848, -24.6499], [20.860175, -24.9781], [21.111503, -24.9123], [21.36283, -24.4537], [21.614157, -23.6094], [21.865485, -22.3928], [22.116812, -20.823], [22.36814, -18.9249], [22.619467, -16.7283], [22.870795, -14.2678], [23.122122, -11.5824], [23.373449, -8.7143], [23.624777, -5.7088], [23.876104, -2.6132], [24.127432, 0.5236], [24.378759, 3.6521], [24.630086, 6.723], [24.881414, 9.6879], [25.132741, 12.5]]], "xt": [0, [12.5664, "12.6"], [25.1327, "25.1"]], "yt": [-25, 0, 25], "xl": "t [ms]", "yl": "v [V]"})}`,
  choices: [`25∠30° V`, `25∠−60° V`, `25∠120° V`, `17.7∠−60° V`],
  correct: ["B"],
  steps: [
   [`Write it as a cosine`, `Phasors are defined from cosines: sin x = cos(x − 90°).`,
    `<p>v = 25 cos(500t − 60°) V</p>`],
   [`Read off amplitude and phase`, `V<sub>m</sub>cos(ωt + φ) ↔ V<sub>m</sub>∠φ. The phasor uses the amplitude, not the rms value.`,
    `<p><b>V = 25∠−60° V</b></p>`]
  ],
  answer: `<b>25∠−60° V</b>`
 },
 {
  topic: `Inductive reactance at power-line frequency`, ref: `Lecture 9 §9.4 — concept check 1, a 10 mH inductor at 60 Hz`, slide: 24, difficulty: 1,
  question: `<p>A 170 V-peak, 60 Hz source drives the inductor. Find the amplitude of the current.</p>${ENES205.ckt({"w": 3.2, "h": 2.2, "alt": "A source 170 cos(2π·60t) V connected directly across a 10 mH inductor; i flows clockwise, down through the element", "parts": [["V", 0, 0, 0, 2.2, "170 cos(2π·60t) V", {"side": "l"}], ["w", 0, 0, 2.2, 0], ["L", 2.2, 0, 2.2, 2.2, "10 mH", {"side": "r"}], ["w", 0, 2.2, 2.2, 2.2], ["arr", 0.7, -0.25, 1.5, -0.25, "i", "a"]], "x0": -1.6, "y0": -0.4})}`,
  input: {kind: "num", accept: [45.0939], unit: "A", label: "I<sub>m</sub>"},
  steps: [
   [`Impedance`, `Z<sub>L</sub> = jωL with ω = 2πf.`,
    `<p>Z<sub>L</sub> = j(2π × 60)(0.01) = j3.77 Ω</p>`],
   [`Ohm's law with phasors`, `|I| = |V|/|Z|.`,
    `<p>I<sub>m</sub> = 170/3.77 = <b>45.1 A</b>, lagging the voltage by 90°</p>`]
  ],
  answer: `<b>45.1 A</b> (|Z<sub>L</sub>| = 3.77 Ω)`
 },
 {
  topic: `Which leads: current or voltage?`, ref: `Lecture 9 §9.4 — concept check 2, phase of V vs I`, slide: 10, difficulty: 1,
  question: `<p>A sinusoidal source drives an ideal capacitor in steady state. How is the current related to the voltage?</p>${ENES205.ckt({"w": 3.2, "h": 2.2, "alt": "A source V_m cos ωt connected directly across a C capacitor; i flows clockwise, down through the element", "parts": [["V", 0, 0, 0, 2.2, "V_m cos ωt", {"side": "l"}], ["w", 0, 0, 2.2, 0], ["C", 2.2, 0, 2.2, 2.2, "C", {"side": "r"}], ["w", 0, 2.2, 2.2, 2.2], ["arr", 0.7, -0.25, 1.5, -0.25, "i", "a"]], "x0": -1.6, "y0": -0.4})}`,
  choices: [`The current leads the voltage by 90°.`, `The current lags the voltage by 90°.`, `They are in phase.`, `The current leads the voltage by 45°.`],
  correct: ["A"],
  steps: [
   [`Phasor relation`, `Capacitor: I = jωC V. Inductor: I = V/(jωL).`,
    `<p>Multiplying by j adds +90°.</p>`],
   [`Conclusion`, `Memory aid: ELI the ICE man (L: E before I; C: I before E).`,
    `<p><b>The current leads the voltage by 90°.</b></p>`]
  ],
  answer: `<b>The current leads the voltage by 90°.</b>`
 },
 {
  topic: `Inductor voltage larger than the source`, ref: `Lecture 9 §9.6 — Example 3, each element voltage`, slide: 12, difficulty: 2,
  question: `<p>Find the amplitude of the inductor voltage in steady state.</p>${ENES205.figs.acSer("50 cos 4000t V", "40 Ω", "20 mH", "5 µF")}`,
  input: {kind: "num", accept: [80.0], unit: "V", label: "|V<sub>L</sub>|"},
  steps: [
   [`Impedances`, `Z<sub>L</sub> = jωL, Z<sub>C</sub> = −j/(ωC).`,
    `<p>Z<sub>L</sub> = j80 Ω, Z<sub>C</sub> = −j50 Ω</p>`],
   [`Series total and current`, `Z = R + j(X<sub>L</sub> − X<sub>C</sub>).`,
    `<p>Z = 40 + j30 Ω = 50∠36.9° Ω<br>|I| = 50/50 = 1 A</p>`],
   [`Inductor voltage`, `|V<sub>L</sub>| = |I| X<sub>L</sub>.`,
    `<p>|V<sub>L</sub>| = 1 × 80 = <b>80 V</b>: more than the 50 V source, which is possible because V<sub>L</sub> and V<sub>C</sub> partly cancel.</p>`]
  ],
  answer: `<b>80 V</b>`
 },
 {
  topic: `Phase of the current in a series RLC`, ref: `Lecture 9 §9.6 — Example 3, does the current lead or lag?`, slide: 12, difficulty: 2,
  question: `<p>Find the phase angle of the steady-state current i (with the source at 0°).</p>${ENES205.figs.acSer("100 cos 2000t V", "30 Ω", "10 mH", "12.5 µF")}`,
  input: {kind: "num", accept: [33.6901], unit: "°", label: "θ<sub>i</sub>"},
  steps: [
   [`Impedances`, `Z<sub>L</sub> = jωL, Z<sub>C</sub> = −j/(ωC).`,
    `<p>j20 Ω and −j40 Ω</p>`],
   [`Total`, `Z = R + jX.`,
    `<p>Z = 30 − j20 Ω = 36.1∠−33.7° Ω</p>`],
   [`Current`, `I = V/Z: the angle of I is 0° minus the angle of Z.`,
    `<p>I = 100∠0° / 36.1∠−33.7° = 2.77∠33.7° A<br>θ<sub>i</sub> = <b>33.7°</b>: the circuit is capacitive, so the current leads</p>`]
  ],
  answer: `<b>33.7°</b>`
 },
 {
  topic: `Source current through a mixed network`, ref: `Lecture 9 §9.6 — Your turn 1, the impedance seen by the source`, slide: 13, difficulty: 3,
  question: `<p>Find the amplitude of the steady-state source current.</p>${ENES205.figs.acDiv("30 cos 1000t V", "4 Ω", "6 Ω", "8 mH", "100 µF")}`,
  input: {kind: "num", accept: [1.52696], unit: "A", label: "|I<sub>s</sub>|"},
  steps: [
   [`Impedances`, `At ω = 1000 rad/s.`,
    `<p>R–L branch: 6 + j8 Ω; capacitor: −j10 Ω</p>`],
   [`Parallel combination`, `Z<sub>1</sub>Z<sub>2</sub>/(Z<sub>1</sub> + Z<sub>2</sub>).`,
    `<p>(6 + j8 Ω)(−j10 Ω) / (6 − j2 Ω) = 15 − j5 Ω</p>`],
   [`Seen by the source`, `Add the series resistor.`,
    `<p>Z = 4 + 15 − j5 Ω = 19 − j5 Ω = 19.6∠−14.7° Ω</p>`],
   [`Current`, `|I<sub>s</sub>| = |V<sub>s</sub>|/|Z|.`,
    `<p>|I<sub>s</sub>| = 30/19.6 = <b>1.53 A</b></p>`]
  ],
  answer: `<b>1.53 A</b>`
 },
 {
  topic: `Thévenin equivalent in the phasor domain`, ref: `Lecture 9 §9.7 — Example 4, V<sub>Th</sub> and Z<sub>Th</sub>`, slide: 17, difficulty: 2,
  question: `<p>Remove the load. What is the Thévenin equivalent at terminals a–b?</p>${ENES205.figs.acThev("100∠0° V", "10 Ω", "j10 Ω", "load")}`,
  choices: [`V<sub>Th</sub> = 70.7∠45° V, Z<sub>Th</sub> = 10 + j10 Ω`, `V<sub>Th</sub> = 70.7∠−45° V, Z<sub>Th</sub> = 5 + j5 Ω`, `V<sub>Th</sub> = 100∠0° V, Z<sub>Th</sub> = 5 + j5 Ω`, `V<sub>Th</sub> = 70.7∠45° V, Z<sub>Th</sub> = 5 + j5 Ω`],
  correct: ["D"],
  steps: [
   [`Open-circuit voltage`, `Voltage divider across the j-branch.`,
    `<p>V<sub>Th</sub> = 100 × j10/(10 + j10 Ω) = 50 + j50 V = 70.7∠45° V</p>`],
   [`Source off`, `Short the voltage source: R ∥ jX.`,
    `<p>Z<sub>Th</sub> = (10)(j10)/(10 + j10 Ω) = 5 + j5 Ω</p>`]
  ],
  answer: `<b>V<sub>Th</sub> = 70.7∠45° V, Z<sub>Th</sub> = 5 + j5 Ω</b>`
 },
 {
  topic: `Mesh currents with phasors`, ref: `Lecture 9 §9.9 — Example 6, mesh-current method`, slide: 19, difficulty: 3,
  question: `<p>Find the amplitude of the mesh current I<sub>1</sub>.</p>${ENES205.ckt({"w": 5.8, "h": 2.4, "alt": "Two meshes: source 50∠0° V (+ on top) and 5 Ω in mesh 1; a capacitor −j5 Ω shared between the meshes; j10 Ω inductor and 5 Ω in mesh 2; mesh currents I_1 and I_2 clockwise", "parts": [["V", 0, 0, 0, 2.4, "50∠0° V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "5 Ω"], ["C", 2.2, 0, 2.2, 2.4, "−j5 Ω", {"side": "r"}], ["L", 2.2, 0, 4.8, 0, "j10 Ω"], ["R", 4.8, 0, 4.8, 2.4, "5 Ω", {"side": "r"}], ["w", 0, 2.4, 4.8, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 1.1, 1.2, "I_1"], ["mesh", 3.9, 1.2, "I_2"]], "x0": -1.4})}`,
  input: {kind: "num", accept: [4.71405], unit: "A", label: "|I<sub>1</sub>|"},
  steps: [
   [`Mesh 1`, `Sum of drops around mesh 1 = source.`,
    `<p>(5 − j5 Ω)I<sub>1</sub> − (−j5 Ω)I<sub>2</sub> = 50</p>`],
   [`Mesh 2`, `No source in mesh 2.`,
    `<p>−(−j5 Ω)I<sub>1</sub> + (5 + j5 Ω)I<sub>2</sub> = 0</p>`],
   [`Solve`, `Cramer's rule or substitution, in complex arithmetic.`,
    `<p>I<sub>1</sub> = 3.33 + j3.33 A = 4.71∠45° A<br>I<sub>2</sub> = 3.33∠−90° A</p>`],
   [`Answer`, ``,
    `<p>|I<sub>1</sub>| = <b>4.71 A</b></p>`]
  ],
  answer: `<b>|I<sub>1</sub>| = 4.71 A</b>`
 },
 {
  topic: `Two sources, one node`, ref: `Lecture 9 §9.8 — Your turn 2, two sources, one node`, slide: 20, difficulty: 3,
  question: `<p>v<sub>1</sub> = 30 cos 1000t V and v<sub>2</sub> = 30 sin 1000t V (L = 5 mH, C = 100 µF; the phasor circuit is shown). Find the amplitude of the node voltage.</p>${ENES205.ckt({"w": 5.0, "h": 2.4, "alt": "Left source 30∠0° (+ on top) through 5 Ω to the top node; inductor j5 Ω from the node to the bottom rail; capacitor −j10 Ω from the node to a right source 30∠−90° (+ on top); node voltage V", "parts": [["V", 0, 0, 0, 2.4, "30∠0°", {"side": "l"}], ["R", 0, 0, 2.2, 0, "5 Ω"], ["dot", 2.2, 0], ["L", 2.2, 0, 2.2, 2.4, "j5 Ω", {"side": "l"}], ["C", 2.2, 0, 4.4, 0, "−j10 Ω"], ["V", 4.4, 0, 4.4, 2.4, "30∠−90°", {"side": "r"}], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 2.4], ["t", 2.2, -0.45, "V"], ["gnd", 2.2, 2.4]], "x0": -1.5, "y0": -0.6})}`,
  input: {kind: "num", accept: [40.2492], unit: "V", label: "|V|"},
  steps: [
   [`Phasors`, `sin → cos(ωt − 90°); Z<sub>L</sub> = jωL, Z<sub>C</sub> = −j/(ωC).`,
    `<p>V<sub>1</sub> = 30, V<sub>2</sub> = −j30 V; Z<sub>L</sub> = j5, Z<sub>C</sub> = −j10 Ω</p>`],
   [`Node equation`, `Sum of currents leaving the node = 0.`,
    `<p>(V − 30)/5 + V/(j5) + (V + j30)/(−j10) = 0</p>`],
   [`Solve`, `Collect V.`,
    `<p>V(0.2 − j0.1) = 9<br>V = 36 + j18 V = 40.2∠26.6° V</p>`],
   [`Answer`, ``,
    `<p>|V| = <b>40.2 V</b>: v = 40.2 cos(1000t + 26.6°) V</p>`]
  ],
  answer: `<b>40.2 V</b>`
 },
 {
  topic: `Impedance seen through a transformer`, ref: `Lecture 9 §9.11 — concept check 4, Z<sub>in</sub> = (N<sub>1</sub>/N<sub>2</sub>)²Z<sub>L</sub>`, slide: 24, difficulty: 1,
  question: `<p>An 8 Ω speaker is connected through an ideal 4 : 1 transformer. What impedance does the amplifier see?</p>${ENES205.figs.xfmr("V_s", "4 : 1", "8 Ω")}`,
  input: {kind: "num", accept: [128.0], unit: "Ω", label: "Z<sub>in</sub>"},
  steps: [
   [`Reflected impedance`, `Z<sub>in</sub> = (N<sub>1</sub>/N<sub>2</sub>)² Z<sub>L</sub>.`,
    `<p>Z<sub>in</sub> = 4² × 8 = <b>128 Ω</b></p>`],
   [`Why it works`, `V<sub>1</sub> = aV<sub>2</sub> and I<sub>1</sub> = I<sub>2</sub>/a, so V<sub>1</sub>/I<sub>1</sub> = a²(V<sub>2</sub>/I<sub>2</sub>).`,
    `<p>A step-down transformer makes a small load look large to the source.</p>`]
  ],
  answer: `<b>128 Ω</b>`
 },
 {
  topic: `Primary current of an ideal transformer`, ref: `Lecture 9 §9.11 — Example 7, I<sub>1</sub> and I<sub>2</sub>`, slide: 23, difficulty: 2,
  question: `<p>The transformer is ideal. Find the amplitude of the primary current I<sub>1</sub>.</p>${ENES205.figs.xfmr("240∠0° V", "2 : 1", "6 + j8 Ω")}`,
  input: {kind: "num", accept: [6.0], unit: "A", label: "|I<sub>1</sub>|"},
  steps: [
   [`Reflect the load`, `Z<sub>in</sub> = a²Z<sub>L</sub>.`,
    `<p>Z<sub>in</sub> = 2²(6 + j8 Ω) = 24 + j32 Ω = 40∠53.1° Ω</p>`],
   [`Primary current`, `The source sees Z<sub>in</sub> directly.`,
    `<p>I<sub>1</sub> = 240/40∠53.1° = 6∠−53.1° A ⇒ |I<sub>1</sub>| = <b>6 A</b></p>`],
   [`Check`, `N<sub>1</sub>I<sub>1</sub> = N<sub>2</sub>I<sub>2</sub>.`,
    `<p>I<sub>2</sub> = 2I<sub>1</sub> = 12∠−53.1° A; V<sub>2</sub> = I<sub>2</sub>Z<sub>L</sub> = 120∠0° V = V<sub>1</sub>/2 ✔</p>`]
  ],
  answer: `<b>6 A</b>`
 },
 {
  topic: `Steady-state amplitude after switching on`, ref: `Lecture 9 §9.2 — transient plus steady state in an RL circuit`, slide: 7, difficulty: 2,
  question: `<p>The switch closes at t = 0. Long after, what is the amplitude of the current i?</p>${ENES205.ckt({"w": 4.4, "h": 2.2, "alt": "Source 100 cos 377t V (+ on top), a switch that closes at t = 0, 10 Ω and 50 mH in series; current i clockwise", "parts": [["V", 0, 0, 0, 2.2, "100 cos 377t V", {"side": "l"}], ["S", 0, 0, 1.4, 0, "t = 0"], ["R", 1.4, 0, 3.4, 0, "10 Ω"], ["L", 3.4, 0, 3.4, 2.2, "50 mH", {"side": "r"}], ["w", 0, 2.2, 3.4, 2.2], ["arr", 2.0, 2.45, 1.2, 2.45, "i", "b"]], "x0": -2.2, "y0": -0.4})}`,
  input: {kind: "num", accept: [4.68641], unit: "A", label: "Steady-state amplitude"},
  steps: [
   [`Steady state is a sinusoid`, `The transient −(V<sub>m</sub>/|Z|)cos θ e<sup>−t/τ</sup> dies out (τ = L/R); what remains is (V<sub>m</sub>/|Z|)cos(ωt − θ).`,
    `<p>τ = 5 ms</p>`],
   [`|Z| and θ`, `|Z| = √(R² + ω²L²), θ = tan<sup>−1</sup>(ωL/R).`,
    `<p>ωL = 18.9 Ω ⇒ |Z| = 21.3 Ω, θ = 62.1°</p>`],
   [`Amplitude`, ``,
    `<p>I<sub>m</sub> = 100/21.3 = <b>4.69 A</b>, lagging the source by 62.1°; the transient starts at −2.2 A so that i(0) = 0</p>`]
  ],
  answer: `<b>4.69 A</b>`
 },
 {
  topic: `Sources at different frequencies`, ref: `Lecture 9 §9.7 — concept check 3, superposition across frequencies`, slide: 16, difficulty: 2,
  question: `<p>How should you find the steady-state current in the capacitor?</p>${ENES205.ckt({"w": 6.8, "h": 2.2, "alt": "Two sources in one circuit: 10 cos 1000t V on the left and 5 cos 3000t V on the right, joined through a resistor, an inductor and a capacitor", "parts": [["V", 0, 0, 0, 2.2, "10 cos 1000t V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "R"], ["dot", 2.2, 0], ["C", 2.2, 0, 2.2, 2.2, "C", {"side": "l"}], ["L", 2.2, 0, 4.4, 0, "L"], ["V", 4.4, 0, 4.4, 2.2, "5 cos 3000t V", {"side": "r"}], ["w", 0, 2.2, 4.4, 2.2], ["dot", 2.2, 2.2]], "x0": -2.6})}`,
  choices: [`Add the two source phasors and solve once at the average frequency.`, `Add the two answer phasors, then inverse-transform once.`, `Solve once per frequency (other source off, impedances at that ω) and add the two answers in the time domain.`, `Solve once at the higher frequency; the lower one is negligible.`],
  correct: ["C"],
  steps: [
   [`Can the phasors be combined?`, `A phasor stands for one frequency only.`,
    `<p>Impedances depend on ω, and phasors at different ω carry different e<sup>jωt</sup> factors, so they cannot be added.</p>`],
   [`Superposition`, `Superposition still holds because the circuit is linear.`,
    `<p><b>Solve once per frequency (other source off, impedances at that ω) and add the two answers in the time domain.</b></p>`]
  ],
  answer: `<b>Solve once per frequency (other source off, impedances at that ω) and add the two answers in the time domain.</b>`
 },
 {
  topic: `Capacitor voltage from its current`, ref: `Lecture 9 §9.4 — V = I/(jωC)`, slide: 10, difficulty: 2,
  question: `<p>The current is i = 2 cos(1000t + 30°) A. What is the phasor of the capacitor voltage v?</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "A capacitor C = 50 µF carrying i = 2 cos(1000t) downward, with v + on top", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["C", 0.6, 0, 0.6, 2.4, "50 µF", {"side": "l"}], ["pm", 1.2, 0.75, 1.2, 1.65, "v"], ["arr", 0.25, -0.3, 0.25, 0.2, "i", "l"]], "x0": -1.4})}`,
  choices: [`40∠−60° V`, `40∠120° V`, `40∠30° V`, `0.1∠120° V`],
  correct: ["A"],
  steps: [
   [`Impedance`, `Z<sub>C</sub> = 1/(jωC) = −j/(ωC).`,
    `<p>Z<sub>C</sub> = −j20 Ω = 20∠−90° Ω</p>`],
   [`V = Z I`, `Multiply magnitudes, add angles.`,
    `<p>V = (20∠−90°)(2∠30°) = <b>40∠−60° V</b>: the voltage lags the current by 90°</p>`]
  ],
  answer: `<b>40∠−60° V</b>`
 }
]);

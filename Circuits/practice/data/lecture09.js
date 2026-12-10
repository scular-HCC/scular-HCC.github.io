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
 }
]);

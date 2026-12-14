/* Lecture 9: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(9, [
 {
  variantOf: "L09-1",
  question: `<p>v(t) = 170 cos(120πt − 30°) V. Find f, V<sub>rms</sub> and v(2.5 ms). Enter v(2.5 ms).</p>`,
  input: { kind: "num", accept: [155.3], unit: "V", label: "v(2.5 ms)" },
  steps: [
   [`Frequency and rms`, `ω = 2πf; V<sub>rms</sub> = V<sub>m</sub>/√2.`, `<p>f = 60 Hz, V<sub>rms</sub> = 170/√2 = 120 V</p>`],
   [`ωt in degrees`, `×180/π.`, `<p>ωt = 120π(0.0025) = 0.3π rad = 54°</p>`],
   [`Evaluate`, `cos(54° − 30°) = cos 24°.`, `<p>v = 170(0.9135) = <b>155.3 V</b></p>`]
  ],
  answer: `<b>v(2.5 ms) ≈ 155 V</b> (f = 60 Hz, V<sub>rms</sub> ≈ 120 V)`
 },
 {
  variantOf: "L09-2",
  question: `<p>Find v = v<sub>1</sub> + v<sub>2</sub> with v<sub>1</sub> = 30 cos 500t V and v<sub>2</sub> = −40 sin 500t V.</p>`,
  choices: [`50 cos(500t − 53.13°) V`, `70 cos(500t) V`, `50 cos(500t + 53.13°) V`, `50 cos(500t + 36.87°) V`],
  correct: ["C"],
  steps: [
   [`Write as cosines`, `−sin θ = cos(θ + 90°).`, `<p>v<sub>2</sub> = 40 cos(500t + 90°)</p>`],
   [`Phasors`, `Rectangular form.`, `<p>V<sub>1</sub> = 30, &nbsp; V<sub>2</sub> = 40∠90° = j40</p>`],
   [`Add`, `|V| and angle.`, `<p>V = 30 + j40 = 50∠53.13° ⇒ v = 50 cos(500t + 53.13°) V</p>`]
  ],
  answer: `<b>v = 50 cos(500t + 53.13°) V</b>`
 },
 {
  variantOf: "L09-3",
  question: `<p>Find the steady-state current i(t).</p>${ENES205.figs.acSer("100 cos 1000t V", "60 Ω", "20 mH", "10 µF")}`,
  choices: [`1 cos(1000t − 53.13°) A`, `1 cos(1000t + 53.13°) A`, `1.67 cos(1000t) A`, `0.83 cos(1000t + 33.7°) A`],
  correct: ["B"],
  steps: [
   [`Impedances`, `jωL and −j/(ωC).`, `<p>Z<sub>L</sub> = j20 Ω, &nbsp; Z<sub>C</sub> = −j100 Ω</p>`],
   [`Total`, `Add in series.`, `<p>Z = 60 + j20 − j100 = 60 − j80 = 100∠−53.13° Ω</p>`],
   [`Current`, `I = V/Z.`, `<p>I = 100∠0°/100∠−53.13° = 1∠53.13° A: the current leads (capacitive).</p>`]
  ],
  answer: `<b>i = cos(1000t + 53.13°) A</b>`
 },
 {
  variantOf: "L09-4",
  question: `<p>Find the amplitude of the capacitor current i<sub>C</sub>.</p>${ENES205.figs.acDiv("75 cos 1000t V", "5 Ω", "5 Ω", "5 mH", "100 µF")}`,
  input: { kind: "num", accept: [5], unit: "A", label: "|I<sub>C</sub>|" },
  steps: [
   [`Impedances`, `ω = 1000.`, `<p>Z<sub>L</sub> = j5 Ω, &nbsp; Z<sub>C</sub> = −j10 Ω</p>`],
   [`Parallel combination`, `Product over sum.`, `<p>(5 + j5)(−j10)/(5 − j5) = (50 − j50)/(5 − j5) = 10 Ω</p>`],
   [`Source current, parallel voltage`, `Z = 5 + 10 = 15 Ω.`, `<p>I<sub>s</sub> = 75/15 = 5 A, &nbsp; V<sub>p</sub> = 50∠0° V</p>`],
   [`Capacitor current`, `V<sub>p</sub>/Z<sub>C</sub>.`, `<p>I<sub>C</sub> = 50/(−j10) = j5 = <b>5∠90° A</b></p>`]
  ],
  answer: `<b>|I<sub>C</sub>| = 5 A</b>`
 },
 {
  variantOf: "L09-5",
  question: `<p>Find the amplitude of the load current I<sub>L</sub>.</p>${ENES205.figs.acThev("100∠0° V", "20 Ω", "j20 Ω", "30 − j10 Ω")}`,
  input: { kind: "num", accept: [1.768], unit: "A", label: "|I<sub>L</sub>|" },
  steps: [
   [`V<sub>Th</sub>`, `Divider.`, `<p>V<sub>Th</sub> = 100 · j20/(20 + j20) = 50 + j50 = 70.7∠45° V</p>`],
   [`Z<sub>Th</sub>`, `20 ∥ j20.`, `<p>Z<sub>Th</sub> = 10 + j10 Ω</p>`],
   [`Load current`, `Add Z<sub>L</sub>.`, `<p>Z<sub>Th</sub> + Z<sub>L</sub> = 40 Ω, &nbsp; I<sub>L</sub> = 70.7∠45°/40 = <b>1.77∠45° A</b></p>`]
  ],
  answer: `<b>|I<sub>L</sub>| ≈ 1.77 A</b>`
 },
 {
  variantOf: "L09-6",
  question: `<p>Find |V|.</p>${ENES205.figs.acNode("6∠0° A", "5 Ω", "j5 Ω", "−j2.5 Ω")}`,
  input: { kind: "num", accept: [21.21], unit: "V", label: "|V|" },
  steps: [
   [`KCL in admittances`, `Y = 1/R + 1/Z<sub>L</sub> + 1/Z<sub>C</sub>.`, `<p>0.2 − j0.2 + j0.4 = 0.2 + j0.2 S</p>`],
   [`Solve`, `V = I/Y.`, `<p>V = 6/(0.2 + j0.2) = 15 − j15 = <b>21.2∠−45° V</b></p>`]
  ],
  answer: `<b>|V| ≈ 21.2 V</b>`
 },
 {
  variantOf: "L09-7",
  question: `<p>The transformer is ideal. Find |I<sub>1</sub>|, the primary current amplitude.</p>${ENES205.figs.xfmr("120∠0° V", "3 : 1", "4 − j3 Ω")}`,
  input: { kind: "num", accept: [2.667], unit: "A", label: "|I<sub>1</sub>|" },
  steps: [
   [`Reflected load`, `Z<sub>in</sub> = (N<sub>1</sub>/N<sub>2</sub>)<sup>2</sup>Z<sub>L</sub>.`, `<p>Z<sub>in</sub> = 9(4 − j3) = 36 − j27 = 45∠−36.87° Ω</p>`],
   [`Primary current`, `I<sub>1</sub> = V/Z<sub>in</sub>.`, `<p>I<sub>1</sub> = 120/45∠−36.87° = <b>2.67∠36.87° A</b></p>`],
   [`Check`, `V<sub>2</sub> = 40 V, I<sub>2</sub> = 3I<sub>1</sub>.`, `<p>|I<sub>2</sub>| = 8 A = 40/5 ✔</p>`]
  ],
  answer: `<b>|I<sub>1</sub>| ≈ 2.67 A</b>`
 },
 {
  variantOf: "L09-8",
  question: `<p>Which statements are true? Select all that apply.</p>`,
  multi: true,
  choices: [`The impedance of a 100 µF capacitor at 60 Hz is about −j26.5 Ω.`,
            `In an inductor the current lags the voltage by 90°.`,
            `A resistor's impedance changes with frequency.`,
            `A 50 Ω load behind an ideal 2 : 1 transformer looks like 25 Ω at the primary.`,
            `The phasor of 10 sin ωt is 10∠−90°.`],
  correct: ["A", "B", "E"],
  steps: [
   [`Capacitor impedance`, `Z = −j/(ωC), ω = 377.`, `<p>A ✔: 1/(377 × 10<sup>−4</sup>) = 26.5 Ω.</p>`],
   [`Phase`, `ELI the ICE man.`, `<p>B ✔. C is false: Z<sub>R</sub> = R at every frequency.</p>`],
   [`Transformer and phasors`, `(N<sub>1</sub>/N<sub>2</sub>)<sup>2</sup>Z<sub>L</sub>; sin θ = cos(θ − 90°).`, `<p>D is false: 4 × 50 = 200 Ω. E ✔.</p>`]
  ],
  answer: `<b>A, B and E</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  variantOf: "L09-9",
  question: `<p>v(t) = 311 cos(100πt + 30°) V. Find v at t = 2 ms.</p>${ENES205.plot({"alt": "Sinusoid of amplitude 311 V and period 20 ms over two periods, starting at 269 V at t = 0", "x": [0, 40.0], "y": [-388.75, 388.75], "lines": [[[0.0, 269.3339], [0.4, 247.7208], [0.8, 222.201], [1.2, 193.177], [1.6, 161.1064], [2.0, 126.4951], [2.4, 89.8889], [2.8, 51.8651], [3.2, 13.0233], [3.6, -26.0238], [4.0, -64.6605], [4.4, -102.2775], [4.8, -138.2815], [5.2, -172.1048], [5.6, -203.2138], [6.0, -231.118], [6.4, -255.3774], [6.8, -275.6093], [7.2, -291.4947], [7.6, -302.783], [8.0, -309.2963], [8.4, -310.9318], [8.8, -307.6637], [9.2, -299.5436], [9.6, -286.6994], [10.0, -269.3339], [10.4, -247.7208], [10.8, -222.201], [11.2, -193.177], [11.6, -161.1064], [12.0, -126.4951], [12.4, -89.8889], [12.8, -51.8651], [13.2, -13.0233], [13.6, 26.0238], [14.0, 64.6605], [14.4, 102.2775], [14.8, 138.2815], [15.2, 172.1048], [15.6, 203.2138], [16.0, 231.118], [16.4, 255.3774], [16.8, 275.6093], [17.2, 291.4947], [17.6, 302.783], [18.0, 309.2963], [18.4, 310.9318], [18.8, 307.6637], [19.2, 299.5436], [19.6, 286.6994], [20.0, 269.3339], [20.4, 247.7208], [20.8, 222.201], [21.2, 193.177], [21.6, 161.1064], [22.0, 126.4951], [22.4, 89.8889], [22.8, 51.8651], [23.2, 13.0233], [23.6, -26.0238], [24.0, -64.6605], [24.4, -102.2775], [24.8, -138.2815], [25.2, -172.1048], [25.6, -203.2138], [26.0, -231.118], [26.4, -255.3774], [26.8, -275.6093], [27.2, -291.4947], [27.6, -302.783], [28.0, -309.2963], [28.4, -310.9318], [28.8, -307.6637], [29.2, -299.5436], [29.6, -286.6994], [30.0, -269.3339], [30.4, -247.7208], [30.8, -222.201], [31.2, -193.177], [31.6, -161.1064], [32.0, -126.4951], [32.4, -89.8889], [32.8, -51.8651], [33.2, -13.0233], [33.6, 26.0238], [34.0, 64.6605], [34.4, 102.2775], [34.8, 138.2815], [35.2, 172.1048], [35.6, 203.2138], [36.0, 231.118], [36.4, 255.3774], [36.8, 275.6093], [37.2, 291.4947], [37.6, 302.783], [38.0, 309.2963], [38.4, 310.9318], [38.8, 307.6637], [39.2, 299.5436], [39.6, 286.6994], [40.0, 269.3339]]], "xt": [0, [20.0, "20"], [40.0, "40"]], "yt": [-311, 0, 311], "xl": "t [ms]", "yl": "v [V]", "marks": [[2, 126.4951, "t = 2 ms"]]})}`,
  input: {kind: "num", accept: [126.495], unit: "V", label: "v(2 ms)"},
  steps: [
   [`ωt in degrees`, `ω = 2πf; convert ωt from radians to degrees (× 180/π) before adding the phase.`,
    `<p>ωt = 2π(50)(0.002) rad = 36°</p>`],
   [`Evaluate`, ``,
    `<p>v = 311 cos(36° + 30°) = 311 cos(66°) = <b>126 V</b></p>`]
  ],
  answer: `<b>126 V</b>`
 },
 {
  variantOf: "L09-10",
  question: `<p>v(t) = 80 cos(120πt + 45°) V. At what time after t = 0 does v first reach its positive peak?</p>${ENES205.plot({"alt": "Sinusoid of amplitude 80 V and period 16.7 ms over two periods, starting at 56.6 V at t = 0", "x": [0, 33.333333333333336], "y": [-100.0, 100.0], "lines": [[[0.0, 56.5685], [0.333333, 49.0326], [0.666667, 40.7233], [1.0, 31.7718], [1.333333, 22.3193], [1.666667, 12.5148], [2.0, 2.5129], [2.333333, -7.5287], [2.666667, -17.4515], [3.0, -27.099], [3.333333, -36.3192], [3.666667, -44.9667], [4.0, -52.9049], [4.333333, -60.0089], [4.666667, -66.1664], [5.0, -71.2805], [5.333333, -75.2705], [5.666667, -78.0733], [6.0, -79.645], [6.333333, -79.9605], [6.666667, -79.0151], [7.0, -76.8235], [7.333333, -73.4204], [7.666667, -68.8594], [8.0, -63.2124], [8.333333, -56.5685], [8.666667, -49.0326], [9.0, -40.7233], [9.333333, -31.7718], [9.666667, -22.3193], [10.0, -12.5148], [10.333333, -2.5129], [10.666667, 7.5287], [11.0, 17.4515], [11.333333, 27.099], [11.666667, 36.3192], [12.0, 44.9667], [12.333333, 52.9049], [12.666667, 60.0089], [13.0, 66.1664], [13.333333, 71.2805], [13.666667, 75.2705], [14.0, 78.0733], [14.333333, 79.645], [14.666667, 79.9605], [15.0, 79.0151], [15.333333, 76.8235], [15.666667, 73.4204], [16.0, 68.8594], [16.333333, 63.2124], [16.666667, 56.5685], [17.0, 49.0326], [17.333333, 40.7233], [17.666667, 31.7718], [18.0, 22.3193], [18.333333, 12.5148], [18.666667, 2.5129], [19.0, -7.5287], [19.333333, -17.4515], [19.666667, -27.099], [20.0, -36.3192], [20.333333, -44.9667], [20.666667, -52.9049], [21.0, -60.0089], [21.333333, -66.1664], [21.666667, -71.2805], [22.0, -75.2705], [22.333333, -78.0733], [22.666667, -79.645], [23.0, -79.9605], [23.333333, -79.0151], [23.666667, -76.8235], [24.0, -73.4204], [24.333333, -68.8594], [24.666667, -63.2124], [25.0, -56.5685], [25.333333, -49.0326], [25.666667, -40.7233], [26.0, -31.7718], [26.333333, -22.3193], [26.666667, -12.5148], [27.0, -2.5129], [27.333333, 7.5287], [27.666667, 17.4515], [28.0, 27.099], [28.333333, 36.3192], [28.666667, 44.9667], [29.0, 52.9049], [29.333333, 60.0089], [29.666667, 66.1664], [30.0, 71.2805], [30.333333, 75.2705], [30.666667, 78.0733], [31.0, 79.645], [31.333333, 79.9605], [31.666667, 79.0151], [32.0, 76.8235], [32.333333, 73.4204], [32.666667, 68.8594], [33.0, 63.2124], [33.333333, 56.5685]]], "xt": [0, [16.6667, "16.7"], [33.3333, "33.3"]], "yt": [-80, 0, 80], "xl": "t [ms]", "yl": "v [V]"})}`,
  input: {kind: "num", accept: [14.5833], unit: "ms", label: "t<sub>peak</sub>"},
  steps: [
   [`Period`, `T = 1/f.`,
    `<p>T = 1/60 = 16.7 ms</p>`],
   [`Peak condition`, `cos is 1 when its argument is 0°, 360°, …`,
    `<p>A positive phase means the peak (ωt + 45° = 0) happened before t = 0; the next one is at ωt + 45° = 360°.</p>`],
   [`Fraction of a period`, `t = (angle/360°)T.`,
    `<p>t = (315°/360°)(16.7 ms) = <b>14.6 ms</b></p>`]
  ],
  answer: `<b>14.6 ms</b>`
 },
 {
  variantOf: "L09-11",
  question: `<p>What is the phasor of v(t) = 10 sin(200t − 20°) V?</p>${ENES205.plot({"alt": "Sinusoid of amplitude 10 V and period 31.4 ms over two periods, starting at −3.42 V at t = 0", "x": [0, 62.83185307179586], "y": [-12.5, 12.5], "lines": [[[0.0, -3.4202], [0.628319, -2.2155], [1.256637, -0.9758], [1.884956, 0.2792], [2.513274, 1.5299], [3.141593, 2.7564], [3.769911, 3.9394], [4.39823, 5.0603], [5.026548, 6.1015], [5.654867, 7.0463], [6.283185, 7.8801], [6.911504, 8.5896], [7.539822, 9.1636], [8.168141, 9.5931], [8.796459, 9.8714], [9.424778, 9.9939], [10.053096, 9.9588], [10.681415, 9.7667], [11.309734, 9.4206], [11.938052, 8.9259], [12.566371, 8.2904], [13.194689, 7.5241], [13.823008, 6.6393], [14.451326, 5.6497], [15.079645, 4.571], [15.707963, 3.4202], [16.336282, 2.2155], [16.9646, 0.9758], [17.592919, -0.2792], [18.221237, -1.5299], [18.849556, -2.7564], [19.477874, -3.9394], [20.106193, -5.0603], [20.734512, -6.1015], [21.36283, -7.0463], [21.991149, -7.8801], [22.619467, -8.5896], [23.247786, -9.1636], [23.876104, -9.5931], [24.504423, -9.8714], [25.132741, -9.9939], [25.76106, -9.9588], [26.389378, -9.7667], [27.017697, -9.4206], [27.646015, -8.9259], [28.274334, -8.2904], [28.902652, -7.5241], [29.530971, -6.6393], [30.159289, -5.6497], [30.787608, -4.571], [31.415927, -3.4202], [32.044245, -2.2155], [32.672564, -0.9758], [33.300882, 0.2792], [33.929201, 1.5299], [34.557519, 2.7564], [35.185838, 3.9394], [35.814156, 5.0603], [36.442475, 6.1015], [37.070793, 7.0463], [37.699112, 7.8801], [38.32743, 8.5896], [38.955749, 9.1636], [39.584067, 9.5931], [40.212386, 9.8714], [40.840704, 9.9939], [41.469023, 9.9588], [42.097342, 9.7667], [42.72566, 9.4206], [43.353979, 8.9259], [43.982297, 8.2904], [44.610616, 7.5241], [45.238934, 6.6393], [45.867253, 5.6497], [46.495571, 4.571], [47.12389, 3.4202], [47.752208, 2.2155], [48.380527, 0.9758], [49.008845, -0.2792], [49.637164, -1.5299], [50.265482, -2.7564], [50.893801, -3.9394], [51.52212, -5.0603], [52.150438, -6.1015], [52.778757, -7.0463], [53.407075, -7.8801], [54.035394, -8.5896], [54.663712, -9.1636], [55.292031, -9.5931], [55.920349, -9.8714], [56.548668, -9.9939], [57.176986, -9.9588], [57.805305, -9.7667], [58.433623, -9.4206], [59.061942, -8.9259], [59.69026, -8.2904], [60.318579, -7.5241], [60.946897, -6.6393], [61.575216, -5.6497], [62.203535, -4.571], [62.831853, -3.4202]]], "xt": [0, [31.4159, "31.4"], [62.8319, "62.8"]], "yt": [-10, 0, 10], "xl": "t [ms]", "yl": "v [V]"})}`,
  choices: [`10∠−20° V`, `10∠70° V`, `10∠−110° V`, `7.07∠−110° V`],
  correct: ["C"],
  steps: [
   [`Write it as a cosine`, `Phasors are defined from cosines: sin x = cos(x − 90°).`,
    `<p>v = 10 cos(200t − 110°) V</p>`],
   [`Read off amplitude and phase`, `V<sub>m</sub>cos(ωt + φ) ↔ V<sub>m</sub>∠φ. The phasor uses the amplitude, not the rms value.`,
    `<p><b>V = 10∠−110° V</b></p>`]
  ],
  answer: `<b>10∠−110° V</b>`
 },
 {
  variantOf: "L09-12",
  question: `<p>A 325 V-peak, 50 Hz source drives the inductor. Find the amplitude of the current.</p>${ENES205.ckt({"w": 3.2, "h": 2.2, "alt": "A source 325 cos(2π·50t) V connected directly across a 50 mH inductor; i flows clockwise, down through the element", "parts": [["V", 0, 0, 0, 2.2, "325 cos(2π·50t) V", {"side": "l"}], ["w", 0, 0, 2.2, 0], ["L", 2.2, 0, 2.2, 2.2, "50 mH", {"side": "r"}], ["w", 0, 2.2, 2.2, 2.2], ["arr", 0.7, -0.25, 1.5, -0.25, "i", "a"]], "x0": -1.6, "y0": -0.4})}`,
  input: {kind: "num", accept: [20.6901], unit: "A", label: "I<sub>m</sub>"},
  steps: [
   [`Impedance`, `Z<sub>L</sub> = jωL with ω = 2πf.`,
    `<p>Z<sub>L</sub> = j(2π × 50)(0.05) = j15.7 Ω</p>`],
   [`Ohm's law with phasors`, `|I| = |V|/|Z|.`,
    `<p>I<sub>m</sub> = 325/15.7 = <b>20.7 A</b>, lagging the voltage by 90°</p>`]
  ],
  answer: `<b>20.7 A</b> (|Z<sub>L</sub>| = 15.7 Ω)`
 },
 {
  variantOf: "L09-13",
  question: `<p>A sinusoidal source drives an ideal inductor in steady state. How is the current related to the voltage?</p>${ENES205.ckt({"w": 3.2, "h": 2.2, "alt": "A source V_m cos ωt connected directly across a L inductor; i flows clockwise, down through the element", "parts": [["V", 0, 0, 0, 2.2, "V_m cos ωt", {"side": "l"}], ["w", 0, 0, 2.2, 0], ["L", 2.2, 0, 2.2, 2.2, "L", {"side": "r"}], ["w", 0, 2.2, 2.2, 2.2], ["arr", 0.7, -0.25, 1.5, -0.25, "i", "a"]], "x0": -1.6, "y0": -0.4})}`,
  choices: [`The current leads the voltage by 90°.`, `The current lags the voltage by 90°.`, `They are in phase.`, `The current leads the voltage by 45°.`],
  correct: ["B"],
  steps: [
   [`Phasor relation`, `Capacitor: I = jωC V. Inductor: I = V/(jωL).`,
    `<p>Dividing by j subtracts 90°.</p>`],
   [`Conclusion`, `Memory aid: ELI the ICE man (L: E before I; C: I before E).`,
    `<p><b>The current lags the voltage by 90°.</b></p>`]
  ],
  answer: `<b>The current lags the voltage by 90°.</b>`
 },
 {
  variantOf: "L09-14",
  question: `<p>Find the amplitude of the inductor voltage in steady state.</p>${ENES205.figs.acSer("120 cos 1000t V", "60 Ω", "150 mH", "10 µF")}`,
  input: {kind: "num", accept: [230.466], unit: "V", label: "|V<sub>L</sub>|"},
  steps: [
   [`Impedances`, `Z<sub>L</sub> = jωL, Z<sub>C</sub> = −j/(ωC).`,
    `<p>Z<sub>L</sub> = j150 Ω, Z<sub>C</sub> = −j100 Ω</p>`],
   [`Series total and current`, `Z = R + j(X<sub>L</sub> − X<sub>C</sub>).`,
    `<p>Z = 60 + j50 Ω = 78.1∠39.8° Ω<br>|I| = 120/78.1 = 1.54 A</p>`],
   [`Inductor voltage`, `|V<sub>L</sub>| = |I| X<sub>L</sub>.`,
    `<p>|V<sub>L</sub>| = 1.54 × 150 = <b>230 V</b>: more than the 120 V source, which is possible because V<sub>L</sub> and V<sub>C</sub> partly cancel.</p>`]
  ],
  answer: `<b>230 V</b>`
 },
 {
  variantOf: "L09-15",
  question: `<p>Find the phase angle of the steady-state current i (with the source at 0°).</p>${ENES205.figs.acSer("60 cos 1000t V", "10 Ω", "40 mH", "50 µF")}`,
  input: {kind: "num", accept: [-63.4349], unit: "°", label: "θ<sub>i</sub>"},
  steps: [
   [`Impedances`, `Z<sub>L</sub> = jωL, Z<sub>C</sub> = −j/(ωC).`,
    `<p>j40 Ω and −j20 Ω</p>`],
   [`Total`, `Z = R + jX.`,
    `<p>Z = 10 + j20 Ω = 22.4∠63.4° Ω</p>`],
   [`Current`, `I = V/Z: the angle of I is 0° minus the angle of Z.`,
    `<p>I = 60∠0° / 22.4∠63.4° = 2.68∠−63.4° A<br>θ<sub>i</sub> = <b>−63.4°</b>: the circuit is inductive, so the current lags</p>`]
  ],
  answer: `<b>−63.4°</b>`
 },
 {
  variantOf: "L09-16",
  question: `<p>Find the amplitude of the steady-state source current.</p>${ENES205.figs.acDiv("60 cos 500t V", "5 Ω", "8 Ω", "32 mH", "100 µF")}`,
  input: {kind: "num", accept: [1.33333], unit: "A", label: "|I<sub>s</sub>|"},
  steps: [
   [`Impedances`, `At ω = 500 rad/s.`,
    `<p>R–L branch: 8 + j16 Ω; capacitor: −j20 Ω</p>`],
   [`Parallel combination`, `Z<sub>1</sub>Z<sub>2</sub>/(Z<sub>1</sub> + Z<sub>2</sub>).`,
    `<p>(8 + j16 Ω)(−j20 Ω) / (8 − j4 Ω) = 40 Ω</p>`],
   [`Seen by the source`, `Add the series resistor.`,
    `<p>Z = 5 + 40 Ω = 45 Ω = 45∠0° Ω</p>`],
   [`Current`, `|I<sub>s</sub>| = |V<sub>s</sub>|/|Z|.`,
    `<p>|I<sub>s</sub>| = 60/45 = <b>1.33 A</b></p>`]
  ],
  answer: `<b>1.33 A</b>`
 },
 {
  variantOf: "L09-17",
  question: `<p>Remove the load. What is the Thévenin equivalent at terminals a–b?</p>${ENES205.figs.acThev("60∠0° V", "8 Ω", "j6 Ω", "load")}`,
  choices: [`V<sub>Th</sub> = 36∠53.1° V, Z<sub>Th</sub> = 2.88 + j3.84 Ω`, `V<sub>Th</sub> = 36∠53.1° V, Z<sub>Th</sub> = 8 + j6 Ω`, `V<sub>Th</sub> = 48∠−36.9° V, Z<sub>Th</sub> = 2.88 + j3.84 Ω`, `V<sub>Th</sub> = 60∠0° V, Z<sub>Th</sub> = 2.88 + j3.84 Ω`],
  correct: ["A"],
  steps: [
   [`Open-circuit voltage`, `Voltage divider across the j-branch.`,
    `<p>V<sub>Th</sub> = 60 × j6/(8 + j6 Ω) = 21.6 + j28.8 V = 36∠53.1° V</p>`],
   [`Source off`, `Short the voltage source: R ∥ jX.`,
    `<p>Z<sub>Th</sub> = (8)(j6)/(8 + j6 Ω) = 2.88 + j3.84 Ω</p>`]
  ],
  answer: `<b>V<sub>Th</sub> = 36∠53.1° V, Z<sub>Th</sub> = 2.88 + j3.84 Ω</b>`
 },
 {
  variantOf: "L09-18",
  question: `<p>Find the amplitude of the mesh current I<sub>1</sub>.</p>${ENES205.ckt({"w": 5.8, "h": 2.4, "alt": "Two meshes: source 120∠0° V (+ on top) and 6 Ω in mesh 1; a capacitor −j8 Ω shared between the meshes; j4 Ω inductor and 4 Ω in mesh 2; mesh currents I_1 and I_2 clockwise", "parts": [["V", 0, 0, 0, 2.4, "120∠0° V", {"side": "l"}], ["R", 0, 0, 2.2, 0, "6 Ω"], ["C", 2.2, 0, 2.2, 2.4, "−j8 Ω", {"side": "r"}], ["L", 2.2, 0, 4.8, 0, "j4 Ω"], ["R", 4.8, 0, 4.8, 2.4, "4 Ω", {"side": "r"}], ["w", 0, 2.4, 4.8, 2.4], ["dot", 2.2, 0], ["dot", 2.2, 2.4], ["mesh", 1.1, 1.2, "I_1"], ["mesh", 3.9, 1.2, "I_2"]], "x0": -1.4})}`,
  input: {kind: "num", accept: [8.57143], unit: "A", label: "|I<sub>1</sub>|"},
  steps: [
   [`Mesh 1`, `Sum of drops around mesh 1 = source.`,
    `<p>(6 − j8 Ω)I<sub>1</sub> − (−j8 Ω)I<sub>2</sub> = 120</p>`],
   [`Mesh 2`, `No source in mesh 2.`,
    `<p>−(−j8 Ω)I<sub>1</sub> + (4 − j4 Ω)I<sub>2</sub> = 0</p>`],
   [`Solve`, `Cramer's rule or substitution, in complex arithmetic.`,
    `<p>I<sub>1</sub> = 8.57 A = 8.57∠0° A<br>I<sub>2</sub> = 12.1∠−45° A</p>`],
   [`Answer`, ``,
    `<p>|I<sub>1</sub>| = <b>8.57 A</b></p>`]
  ],
  answer: `<b>|I<sub>1</sub>| = 8.57 A</b>`
 },
 {
  variantOf: "L09-19",
  question: `<p>v<sub>1</sub> = 10 cos 500t V and v<sub>2</sub> = 10 sin 500t V (L = 8 mH, C = 1 mF; the phasor circuit is shown). Find the amplitude of the node voltage.</p>${ENES205.ckt({"w": 5.0, "h": 2.4, "alt": "Left source 10∠0° (+ on top) through 2 Ω to the top node; inductor j4 Ω from the node to the bottom rail; capacitor −j2 Ω from the node to a right source 10∠−90° (+ on top); node voltage V", "parts": [["V", 0, 0, 0, 2.4, "10∠0°", {"side": "l"}], ["R", 0, 0, 2.2, 0, "2 Ω"], ["dot", 2.2, 0], ["L", 2.2, 0, 2.2, 2.4, "j4 Ω", {"side": "l"}], ["C", 2.2, 0, 4.4, 0, "−j2 Ω"], ["V", 4.4, 0, 4.4, 2.4, "10∠−90°", {"side": "r"}], ["w", 0, 2.4, 4.4, 2.4], ["dot", 2.2, 2.4], ["t", 2.2, -0.45, "V"], ["gnd", 2.2, 2.4]], "x0": -1.5, "y0": -0.6})}`,
  input: {kind: "num", accept: [17.8885], unit: "V", label: "|V|"},
  steps: [
   [`Phasors`, `sin → cos(ωt − 90°); Z<sub>L</sub> = jωL, Z<sub>C</sub> = −j/(ωC).`,
    `<p>V<sub>1</sub> = 10, V<sub>2</sub> = −j10 V; Z<sub>L</sub> = j4, Z<sub>C</sub> = −j2 Ω</p>`],
   [`Node equation`, `Sum of currents leaving the node = 0.`,
    `<p>(V − 10)/2 + V/(j4) + (V + j10)/(−j2) = 0</p>`],
   [`Solve`, `Collect V.`,
    `<p>V(0.5 + j0.25) = 10<br>V = 16 − j8 V = 17.9∠−26.6° V</p>`],
   [`Answer`, ``,
    `<p>|V| = <b>17.9 V</b>: v = 17.9 cos(500t − 26.6°) V</p>`]
  ],
  answer: `<b>17.9 V</b>`
 },
 {
  variantOf: "L09-20",
  question: `<p>An 4 Ω speaker is connected through an ideal 10 : 1 transformer. What impedance does the amplifier see?</p>${ENES205.figs.xfmr("V_s", "10 : 1", "4 Ω")}`,
  input: {kind: "num", accept: [400.0], unit: "Ω", label: "Z<sub>in</sub>"},
  steps: [
   [`Reflected impedance`, `Z<sub>in</sub> = (N<sub>1</sub>/N<sub>2</sub>)² Z<sub>L</sub>.`,
    `<p>Z<sub>in</sub> = 10² × 4 = <b>400 Ω</b></p>`],
   [`Why it works`, `V<sub>1</sub> = aV<sub>2</sub> and I<sub>1</sub> = I<sub>2</sub>/a, so V<sub>1</sub>/I<sub>1</sub> = a²(V<sub>2</sub>/I<sub>2</sub>).`,
    `<p>A step-down transformer makes a small load look large to the source.</p>`]
  ],
  answer: `<b>400 Ω</b>`
 },
 {
  variantOf: "L09-21",
  question: `<p>The transformer is ideal. Find the amplitude of the primary current I<sub>1</sub>.</p>${ENES205.figs.xfmr("120∠0° V", "3 : 1", "4 − j3 Ω")}`,
  input: {kind: "num", accept: [2.66667], unit: "A", label: "|I<sub>1</sub>|"},
  steps: [
   [`Reflect the load`, `Z<sub>in</sub> = a²Z<sub>L</sub>.`,
    `<p>Z<sub>in</sub> = 3²(4 − j3 Ω) = 36 − j27 Ω = 45∠−36.9° Ω</p>`],
   [`Primary current`, `The source sees Z<sub>in</sub> directly.`,
    `<p>I<sub>1</sub> = 120/45∠−36.9° = 2.67∠36.9° A ⇒ |I<sub>1</sub>| = <b>2.67 A</b></p>`],
   [`Check`, `N<sub>1</sub>I<sub>1</sub> = N<sub>2</sub>I<sub>2</sub>.`,
    `<p>I<sub>2</sub> = 3I<sub>1</sub> = 8∠36.9° A; V<sub>2</sub> = I<sub>2</sub>Z<sub>L</sub> = 40∠0° V = V<sub>1</sub>/3 ✔</p>`]
  ],
  answer: `<b>2.67 A</b>`
 },
 {
  variantOf: "L09-22",
  question: `<p>The switch closes at t = 0. Long after, what is the amplitude of the current i?</p>${ENES205.ckt({"w": 4.4, "h": 2.2, "alt": "Source 40 cos 1000t V (+ on top), a switch that closes at t = 0, 30 Ω and 40 mH in series; current i clockwise", "parts": [["V", 0, 0, 0, 2.2, "40 cos 1000t V", {"side": "l"}], ["S", 0, 0, 1.4, 0, "t = 0"], ["R", 1.4, 0, 3.4, 0, "30 Ω"], ["L", 3.4, 0, 3.4, 2.2, "40 mH", {"side": "r"}], ["w", 0, 2.2, 3.4, 2.2], ["arr", 2.0, 2.45, 1.2, 2.45, "i", "b"]], "x0": -2.2, "y0": -0.4})}`,
  input: {kind: "num", accept: [0.8], unit: "A", label: "Steady-state amplitude"},
  steps: [
   [`Steady state is a sinusoid`, `The transient −(V<sub>m</sub>/|Z|)cos θ e<sup>−t/τ</sup> dies out (τ = L/R); what remains is (V<sub>m</sub>/|Z|)cos(ωt − θ).`,
    `<p>τ = 1.33 ms</p>`],
   [`|Z| and θ`, `|Z| = √(R² + ω²L²), θ = tan<sup>−1</sup>(ωL/R).`,
    `<p>ωL = 40 Ω ⇒ |Z| = 50 Ω, θ = 53.1°</p>`],
   [`Amplitude`, ``,
    `<p>I<sub>m</sub> = 40/50 = <b>0.8 A</b>, lagging the source by 53.1°; the transient starts at −0.48 A so that i(0) = 0</p>`]
  ],
  answer: `<b>0.8 A</b>`
 },
 {
  variantOf: "L09-23",
  question: `<p>How should you find the steady-state current in the capacitor?</p>${ENES205.ckt({"w": 6.8, "h": 2.2, "alt": "Two sources in one circuit: a 12 V dc source on the left and 5 cos 3000t V on the right, joined through a resistor, an inductor and a capacitor", "parts": [["V", 0, 0, 0, 2.2, "12 V dc", {"side": "l"}], ["R", 0, 0, 2.2, 0, "R"], ["dot", 2.2, 0], ["C", 2.2, 0, 2.2, 2.2, "C", {"side": "l"}], ["L", 2.2, 0, 4.4, 0, "L"], ["V", 4.4, 0, 4.4, 2.2, "5 cos 3000t V", {"side": "r"}], ["w", 0, 2.2, 4.4, 2.2], ["dot", 2.2, 2.2]], "x0": -2.0})}`,
  choices: [`Treat the dc source as a phasor 12∠0° at ω = 3000 rad/s and solve once.`, `Ignore the dc source: capacitors block dc everywhere in the circuit.`, `Solve the dc part with L shorted and C open, solve the ac part with phasors, and add the two results in the time domain.`, `Add 12 to the phasor of the ac source and solve once.`],
  correct: ["C"],
  steps: [
   [`Can the phasors be combined?`, `A phasor stands for one frequency only.`,
    `<p>dc is the ω = 0 case: Z<sub>L</sub> = 0 (short) and Z<sub>C</sub> → ∞ (open). It needs its own solution, just like a second frequency.</p>`],
   [`Superposition`, `Superposition still holds because the circuit is linear.`,
    `<p><b>Solve the dc part with L shorted and C open, solve the ac part with phasors, and add the two results in the time domain.</b></p>`]
  ],
  answer: `<b>Solve the dc part with L shorted and C open, solve the ac part with phasors, and add the two results in the time domain.</b>`
 },
 {
  variantOf: "L09-24",
  question: `<p>The current is i = 0.5 cos(2000t − 45°) A. What is the phasor of the capacitor voltage v?</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "A capacitor C = 10 µF carrying i = 0.5 cos(2000t) downward, with v + on top", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["C", 0.6, 0, 0.6, 2.4, "10 µF", {"side": "l"}], ["pm", 1.2, 0.75, 1.2, 1.65, "v"], ["arr", 0.25, -0.3, 0.25, 0.2, "i", "l"]], "x0": -1.4})}`,
  choices: [`25∠45° V`, `25∠−45° V`, `0.01∠45° V`, `25∠−135° V`],
  correct: ["D"],
  steps: [
   [`Impedance`, `Z<sub>C</sub> = 1/(jωC) = −j/(ωC).`,
    `<p>Z<sub>C</sub> = −j50 Ω = 50∠−90° Ω</p>`],
   [`V = Z I`, `Multiply magnitudes, add angles.`,
    `<p>V = (50∠−90°)(0.5∠−45°) = <b>25∠−135° V</b>: the voltage lags the current by 90°</p>`]
  ],
  answer: `<b>25∠−135° V</b>`
 }
]);

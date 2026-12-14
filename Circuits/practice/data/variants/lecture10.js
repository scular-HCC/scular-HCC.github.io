/* Lecture 10: a second, similar problem for each question (variantOf = the original's id). */
ENES205.addQuestions(10, [
 {
  variantOf: "L10-1",
  question: `<p>At the load's terminals (as shown) v = 240 cos(ωt − 10°) V and i = 5 cos(ωt − 70°) A. Find the average power P.</p>${ENES205.figs.load()}`,
  input: { kind: "num", accept: [300], unit: "W", label: "P" },
  steps: [
   [`Phase difference`, `θ = θ<sub>v</sub> − θ<sub>i</sub>.`, `<p>θ = −10° − (−70°) = 60°</p>`],
   [`Average power`, `P = ½V<sub>m</sub>I<sub>m</sub> cos θ.`, `<p>P = ½(240)(5)(0.5) = <b>300 W</b>; Q = ½(240)(5) sin 60° = 520 var</p>`]
  ],
  answer: `<b>P = 300 W</b>`
 },
 {
  variantOf: "L10-2",
  question: `<p>The load shown has v = 200 cos(ωt + 10°) V and i = 4 cos(ωt − 50°) A. Which description is correct?</p>${ENES205.figs.load()}`,
  choices: [`pf = 0.5 leading, Q &lt; 0, capacitive load`, `pf = 0.5 lagging, Q &gt; 0, inductive (R–L) load`,
            `pf = 0.866 lagging, Q &gt; 0, inductive load`, `pf = 0.5 lagging, Q &lt; 0, capacitive load`],
  correct: ["B"],
  steps: [
   [`Angle`, `θ = θ<sub>v</sub> − θ<sub>i</sub>.`, `<p>θ = 10° − (−50°) = 60°: current lags voltage.</p>`],
   [`Classify`, `pf = cos θ; θ &gt; 0 ⇒ Q &gt; 0, inductive, lagging.`, `<p>pf = cos 60° = 0.5 lagging</p>`]
  ],
  answer: `<b>B: 0.5 lagging, Q &gt; 0, inductive</b>`
 },
 {
  variantOf: "L10-3",
  question: `<p>This pulse train (20 V for one quarter of each period) is applied to a 10 Ω resistor. How much average power does it deliver?</p>${ENES205.figs.pulses(20, 1 / 4)}`,
  input: { kind: "num", accept: [10], unit: "W", label: "P" },
  steps: [
   [`rms value`, `V<sub>rms</sub><sup>2</sup> = (1/T)∫v<sup>2</sup> dt.`, `<p>V<sub>rms</sub><sup>2</sup> = 400 × ¼ = 100 V<sup>2</sup> (V<sub>rms</sub> = 10 V)</p>`],
   [`Power`, `P = V<sub>rms</sub><sup>2</sup>/R.`, `<p>P = 100/10 = <b>10 W</b></p>`]
  ],
  answer: `<b>P = 10 W</b>`
 },
 {
  variantOf: "L10-4",
  question: `<p>The load shown is at 230 V (rms) and absorbs 3.68 kW at 0.8 pf lagging. Find the rms load current.</p>${ENES205.figs.load()}`,
  input: { kind: "num", accept: [20], unit: "A", label: "I<sub>rms</sub>" },
  steps: [
   [`Apparent power`, `|S| = P/pf.`, `<p>|S| = 3680/0.8 = 4600 VA</p>`],
   [`Current`, `|S| = V<sub>rms</sub>I<sub>rms</sub>.`, `<p>I = 4600/230 = <b>20 A</b>; Q = 2760 var</p>`]
  ],
  answer: `<b>I<sub>rms</sub> = 20 A</b>`
 },
 {
  variantOf: "L10-5",
  question: `<p>The source voltage is rms. Find the average power absorbed by the load Z<sub>L</sub>.</p>${ENES205.figs.lineLoad("120∠0° V", "0.5 + j1 Ω", "5.5 + j7 Ω")}`,
  input: { kind: "num", accept: [792], unit: "W", label: "P<sub>load</sub>" },
  steps: [
   [`Current`, `Total impedance in series.`, `<p>Z = 6 + j8 = 10∠53.13° Ω, &nbsp; |I| = 120/10 = 12 A rms</p>`],
   [`Load power`, `P = |I|<sup>2</sup>R<sub>L</sub>.`, `<p>P<sub>load</sub> = 144 × 5.5 = <b>792 W</b>; line 72 W; total 864 W = 120 × 12 × 0.6 ✔</p>`]
  ],
  answer: `<b>P<sub>load</sub> = 792 W</b>`
 },
 {
  variantOf: "L10-6",
  question: `<p>The source is 120 V (rms). Find the rms source current I.</p>${ENES205.figs.acPar("120 V rms", "30 Ω", "−j40 Ω")}`,
  input: { kind: "num", accept: [5], unit: "A", label: "|I|" },
  steps: [
   [`Branch powers`, `S = V<sup>2</sup>/Z* for each branch.`, `<p>P = 120<sup>2</sup>/30 = 480 W, &nbsp; Q = 120<sup>2</sup>/(−40) = −360 var</p>`],
   [`Current`, `|S| = V|I|.`, `<p>|S| = 600 VA ⇒ |I| = 600/120 = <b>5 A</b></p>`]
  ],
  answer: `<b>|I| = 5 A</b>`
 },
 {
  variantOf: "L10-7",
  question: `<p>The source is given as an amplitude, not rms. Find the average power delivered.</p>${ENES205.figs.rlSer("100 cos 1000t V", "40 Ω", "30 mH")}`,
  input: { kind: "num", accept: [80], unit: "W", label: "P" },
  steps: [
   [`Impedance`, `jωL = j30.`, `<p>Z = 40 + j30 = 50∠36.87° Ω</p>`],
   [`Current amplitude`, `I<sub>m</sub> = V<sub>m</sub>/|Z|.`, `<p>I<sub>m</sub> = 100/50 = 2 A</p>`],
   [`Power`, `With amplitudes, P = ½I<sub>m</sub><sup>2</sup>R.`, `<p>P = ½(4)(40) = <b>80 W</b></p>`]
  ],
  answer: `<b>P = 80 W</b>`
 },

 /* ---- Set 2 (December 2026): more problems aligned with the lecture examples and Your-turn exercises ---- */
 {
  variantOf: "L10-8",
  question: `<p>At the load's terminals (passive sign convention) v = 80 cos(ωt − 20°) V and i = 5 cos(ωt + 30°) A. Find the reactive power Q absorbed by the load.</p>${ENES205.figs.load()}`,
  input: {kind: "num", accept: [-153.209], unit: "var", label: "Q"},
  steps: [
   [`Power factor angle`, `θ = θ<sub>v</sub> − θ<sub>i</sub>.`,
    `<p>θ = −20° − (30°) = −50°</p>`],
   [`Reactive power`, `Q = (V<sub>m</sub>I<sub>m</sub>/2) sin θ.`,
    `<p>Q = (80 × 5/2) sin(−50°) = <b>−153 var</b></p>`],
   [`Interpret`, `Q &gt; 0: inductive (absorbs vars); Q &lt; 0: capacitive (delivers vars).`,
    `<p>P = 129 W; the load is capacitive.</p>`]
  ],
  answer: `<b>Q = −153 var</b>`
 },
 {
  variantOf: "L10-9",
  question: `<p>v = 120 cos ωt V and i = 8 cos(ωt − 60°) A at a load. What is the largest value of the instantaneous power p(t)?</p>${ENES205.plot({"alt": "Instantaneous power p(t) over one cycle of ωt from 0 to 360 degrees: it oscillates at twice the source frequency about its average P = 240 W", "x": [0, 360], "y": [-383.99999999999994, 864.0], "lines": [[[0.0, 480.0], [4.0, 419.81], [8.0, 356.12], [12.0, 290.17], [16.0, 223.25], [20.0, 156.65], [24.0, 91.67], [28.0, 29.58], [32.0, -28.41], [36.0, -81.18], [40.0, -127.7], [44.0, -167.06], [48.0, -198.5], [52.0, -221.41], [56.0, -235.33], [60.0, -240.0], [64.0, -235.33], [68.0, -221.41], [72.0, -198.5], [76.0, -167.06], [80.0, -127.7], [84.0, -81.18], [88.0, -28.41], [92.0, 29.58], [96.0, 91.67], [100.0, 156.65], [104.0, 223.25], [108.0, 290.17], [112.0, 356.12], [116.0, 419.81], [120.0, 480.0], [124.0, 535.52], [128.0, 585.28], [132.0, 628.33], [136.0, 663.81], [140.0, 691.05], [144.0, 709.51], [148.0, 718.83], [152.0, 718.83], [156.0, 709.51], [160.0, 691.05], [164.0, 663.81], [168.0, 628.33], [172.0, 585.28], [176.0, 535.52], [180.0, 480.0], [184.0, 419.81], [188.0, 356.12], [192.0, 290.17], [196.0, 223.25], [200.0, 156.65], [204.0, 91.67], [208.0, 29.58], [212.0, -28.41], [216.0, -81.18], [220.0, -127.7], [224.0, -167.06], [228.0, -198.5], [232.0, -221.41], [236.0, -235.33], [240.0, -240.0], [244.0, -235.33], [248.0, -221.41], [252.0, -198.5], [256.0, -167.06], [260.0, -127.7], [264.0, -81.18], [268.0, -28.41], [272.0, 29.58], [276.0, 91.67], [280.0, 156.65], [284.0, 223.25], [288.0, 290.17], [292.0, 356.12], [296.0, 419.81], [300.0, 480.0], [304.0, 535.52], [308.0, 585.28], [312.0, 628.33], [316.0, 663.81], [320.0, 691.05], [324.0, 709.51], [328.0, 718.83], [332.0, 718.83], [336.0, 709.51], [340.0, 691.05], [344.0, 663.81], [348.0, 628.33], [352.0, 585.28], [356.0, 535.52], [360.0, 480.0]], [[0, 240.00000000000006], [360, 240.00000000000006]]], "xt": [0, 90, 180, 270, 360], "yt": [0, [240.0, "P"]], "xl": "ωt [°]", "yl": "p [W]"})}`,
  input: {kind: "num", accept: [720.0], unit: "W", label: "p<sub>max</sub>"},
  steps: [
   [`P and Q`, `θ = θ<sub>v</sub> − θ<sub>i</sub>; P = (V<sub>m</sub>I<sub>m</sub>/2)cos θ, Q = (V<sub>m</sub>I<sub>m</sub>/2)sin θ.`,
    `<p>θ = 60°: P = 240 W, Q = 416 var</p>`],
   [`p(t)`, `p = P + P cos 2ωt − Q sin 2ωt. The oscillating part has amplitude √(P² + Q²) = V<sub>m</sub>I<sub>m</sub>/2.`,
    `<p>Amplitude = 480 W</p>`],
   [`Range`, `p swings from P − V<sub>m</sub>I<sub>m</sub>/2 to P + V<sub>m</sub>I<sub>m</sub>/2.`,
    `<p>p<sub>max</sub> = 240 + 480 = <b>720 W</b>; p<sub>min</sub> = −240 W (energy flows back to the source)</p>`]
  ],
  answer: `<b>720 W</b>`
 },
 {
  variantOf: "L10-10",
  question: `<p>At the terminals of a box (passive convention) v = 50 cos(ωt − 15°) V and i = 2 cos(ωt + 135°) A. What could be in the box?</p>${ENES205.figs.load()}`,
  choices: [`A resistor and an inductor (P &gt; 0, Q &gt; 0)`, `A resistor and a capacitor (P &gt; 0, Q &lt; 0)`, `A source: it delivers average power (P &lt; 0)`, `Only an inductor (P = 0, Q &gt; 0)`],
  correct: ["C"],
  steps: [
   [`Angle`, `θ = θ<sub>v</sub> − θ<sub>i</sub>.`,
    `<p>θ = −15° − 135° = −150°</p>`],
   [`P and Q`, `(V<sub>m</sub>I<sub>m</sub>/2)cos θ and sin θ.`,
    `<p>P = −43.3 W, Q = −25 var</p>`],
   [`Interpret`, `Absorbing P needs a resistor; the sign of Q tells L (+) or C (−); negative P needs a source.`,
    `<p><b>A source: it delivers average power (P &lt; 0)</b></p>`]
  ],
  answer: `<b>A source: it delivers average power (P &lt; 0)</b>`
 },
 {
  variantOf: "L10-11",
  question: `<p>A load absorbs 12 kW at a power factor of 0.75 lagging. Find its reactive power Q (with sign).</p>${ENES205.figs.load()}`,
  input: {kind: "num", accept: [10.583], unit: "kvar", label: "Q"},
  steps: [
   [`Sign`, `Leading: current leads voltage, capacitive, Q &lt; 0. Lagging: inductive, Q &gt; 0.`,
    `<p>Lagging ⇒ Q &gt; 0</p>`],
   [`Angle`, `θ = ±cos<sup>−1</sup>(pf).`,
    `<p>θ = 41.4°</p>`],
   [`Q`, `Q = P tan θ.`,
    `<p>Q = 12 tan(41.4°) = <b>10.6 kvar</b></p>`]
  ],
  answer: `<b>Q = 10.6 kvar</b>`
 },
 {
  variantOf: "L10-12",
  question: `<p>What is the peak value of a 120 V (rms) sinusoid?</p>${ENES205.plot({"alt": "One period of a 60 Hz sinusoid with the rms level 120 V drawn as a dashed line below the peak", "x": [0, 16.666666666666668], "y": [-212.13203435596427, 212.13203435596427], "lines": [[[0.0, 169.7056], [0.277778, 168.776], [0.555556, 165.9972], [0.833333, 161.3996], [1.111111, 155.0338], [1.388889, 146.9694], [1.666667, 137.2947], [1.944444, 126.1159], [2.222222, 113.5552], [2.5, 99.7505], [2.777778, 84.8528], [3.055556, 69.0255], [3.333333, 52.4419], [3.611111, 35.2838], [3.888889, 17.7391], [4.166667, 0.0], [4.444444, -17.7391], [4.722222, -35.2838], [5.0, -52.4419], [5.277778, -69.0255], [5.555556, -84.8528], [5.833333, -99.7505], [6.111111, -113.5552], [6.388889, -126.1159], [6.666667, -137.2947], [6.944444, -146.9694], [7.222222, -155.0338], [7.5, -161.3996], [7.777778, -165.9972], [8.055556, -168.776], [8.333333, -169.7056], [8.611111, -168.776], [8.888889, -165.9972], [9.166667, -161.3996], [9.444444, -155.0338], [9.722222, -146.9694], [10.0, -137.2947], [10.277778, -126.1159], [10.555556, -113.5552], [10.833333, -99.7505], [11.111111, -84.8528], [11.388889, -69.0255], [11.666667, -52.4419], [11.944444, -35.2838], [12.222222, -17.7391], [12.5, -0.0], [12.777778, 17.7391], [13.055556, 35.2838], [13.333333, 52.4419], [13.611111, 69.0255], [13.888889, 84.8528], [14.166667, 99.7505], [14.444444, 113.5552], [14.722222, 126.1159], [15.0, 137.2947], [15.277778, 146.9694], [15.555556, 155.0338], [15.833333, 161.3996], [16.111111, 165.9972], [16.388889, 168.776], [16.666667, 169.7056]], [[0, 120], [16.666666666666668, 120]]], "xt": [0, [16.667, "16.7"]], "yt": [0, [120, "120 rms"]], "xl": "t [ms]", "yl": "v [V]", "marks": [[0, 169.706, "V_m = ?"]]})}`,
  input: {kind: "num", accept: [169.706], unit: "V", label: "V<sub>m</sub>"},
  steps: [
   [`rms of a sinusoid`, `V<sub>rms</sub> = V<sub>m</sub>/√2.`,
    `<p>V<sub>m</sub> = √2 V<sub>rms</sub></p>`],
   [`Evaluate`, ``,
    `<p>V<sub>m</sub> = 1.414 × 120 = <b>170 V</b></p>`]
  ],
  answer: `<b>170 V</b>`
 },
 {
  variantOf: "L10-13",
  question: `<p>Find the rms value of this periodic voltage.</p>${ENES205.plot({"alt": "Periodic waveform: 15 V for the first 0.25 of each period T, then 5 V for the rest, shown for three periods", "x": [0, 3], "y": [-1.0, 19.5], "lines": [[[0, 5], [0, 15], [0.25, 15], [0.25, 5], [1, 5], [1, 15], [1.25, 15], [1.25, 5], [2, 5], [2, 15], [2.25, 15], [2.25, 5], [3, 5]]], "xt": [0, [0.25, "0.25T"], [1, "T"], [2, "2T"], [3, "3T"]], "yt": [0, 5, 15], "xl": "t", "yl": "v [V]"})}`,
  input: {kind: "num", accept: [8.66025], unit: "V", label: "V<sub>rms</sub>"},
  steps: [
   [`Square it`, `v² is constant on each piece.`,
    `<p>v² = 225 V² for 0.25T and 25 V² for 0.75T</p>`],
   [`Mean`, `Average of v² over one period.`,
    `<p>0.25(225) + 0.75(25) = 75 V²</p>`],
   [`Root`, ``,
    `<p>V<sub>rms</sub> = √75 = <b>8.66 V</b> (the average is only 7.5 V)</p>`]
  ],
  answer: `<b>8.66 V</b>`
 },
 {
  variantOf: "L10-14",
  question: `<p>The load is at 240 V (rms) and absorbs 4.8 kW at 0.6 pf lagging. Model it as Z = R + jX. Find X.</p>${ENES205.figs.load()}`,
  input: {kind: "num", accept: [5.76], unit: "Ω", label: "X"},
  steps: [
   [`Apparent power and current`, `|S| = P/pf, I<sub>rms</sub> = |S|/V<sub>rms</sub>.`,
    `<p>|S| = 8 kVA, I = 33.3 A</p>`],
   [`Impedance`, `|Z| = V/I; angle = cos<sup>−1</sup>(pf), positive for lagging.`,
    `<p>|Z| = 7.2 Ω, θ = 53.1°</p>`],
   [`Reactance`, `X = |Z| sin θ.`,
    `<p>Z = 4.32 + j5.76 Ω ⇒ <b>X = 5.76 Ω</b></p>`]
  ],
  answer: `<b>X = 5.76 Ω</b>`
 },
 {
  variantOf: "L10-15",
  question: `<p>The source voltage is rms. How much reactive power does the line absorb?</p>${ENES205.figs.lineLoad("240∠0° V", "1 + j2 Ω", "15 + j10 Ω")}`,
  input: {kind: "num", accept: [288.0], unit: "var", label: "Q<sub>line</sub>"},
  steps: [
   [`Current`, `I = V/(Z<sub>line</sub> + Z<sub>L</sub>).`,
    `<p>I = 240/(16 + j12 Ω) = 12∠−36.9° A rms</p>`],
   [`Line`, `S = I<sub>rms</sub>²Z.`,
    `<p>S<sub>line</sub> = 144(1 + j2) = 144 + j288 VA ⇒ <b>Q = 288 var</b></p>`],
   [`Balance`, `S<sub>source</sub> = S<sub>line</sub> + S<sub>load</sub>.`,
    `<p>S<sub>load</sub> = 2160 + j1440 VA; S<sub>source</sub> = VI* = 2304 + j1728 VA ✔</p>`]
  ],
  answer: `<b>288 var</b>`
 },
 {
  variantOf: "L10-16",
  question: `<p>The source is 200 V (rms). Find the power factor seen by the source.</p>${ENES205.figs.acPar("200 V rms", "40 Ω", "−j50 Ω")}`,
  input: {kind: "num", accept: [0.780869], unit: "", label: "pf"},
  steps: [
   [`Each element`, `S = V<sub>rms</sub>²/Z*.`,
    `<p>S<sub>R</sub> = 200²/40 = 1000 W; S<sub>C</sub> = 200²/(j50) = −j800 VA</p>`],
   [`Total`, `Add complex powers.`,
    `<p>S = 1000 − j800 VA, |S| = 1280 VA</p>`],
   [`Power factor`, `pf = P/|S|; Q &lt; 0 ⇒ leading.`,
    `<p>pf = 1000/1280 = <b>0.781 leading</b></p>`]
  ],
  answer: `<b>pf = 0.781 leading</b>`
 },
 {
  variantOf: "L10-17",
  question: `<p>Two loads in parallel absorb S<sub>1</sub> = 4 + j3 kVA and S<sub>2</sub> = 2 + j5 kVA. What is the total apparent power |S| delivered by the source?</p>${ENES205.ckt({"w": 6.4, "h": 2.2, "alt": "A source feeding two loads in parallel: load 1 absorbs 4 + j3 kVA, load 2 absorbs 2 + j5 kVA", "parts": [["V", 0, 0, 0, 2.2, "V_s", {"side": "l"}], ["w", 0, 0, 4.6, 0], ["w", 0, 2.2, 4.6, 2.2], ["Z", 1.8, 0, 1.8, 2.2, "4 + j3 kVA", {"side": "r", "inside": "1"}], ["Z", 4.6, 0, 4.6, 2.2, "2 + j5 kVA", {"side": "r", "inside": "2"}], ["dot", 1.8, 0], ["dot", 1.8, 2.2]], "x0": -1.0})}`,
  input: {kind: "num", accept: [10.0], unit: "kVA", label: "|S|"},
  steps: [
   [`Add complex powers`, `Complex power is conserved: ΣP and ΣQ add separately.`,
    `<p>S = 6 + j8 kVA</p>`],
   [`Magnitude`, `|S| = √(P² + Q²).`,
    `<p>|S| = <b>10 kVA</b></p>`],
   [`Trap`, `Adding |S<sub>1</sub>| + |S<sub>2</sub>| is wrong.`,
    `<p>5 + 5.39 = 10.4 kVA ≠ 10 kVA</p>`]
  ],
  answer: `<b>10 kVA</b>`
 },
 {
  variantOf: "L10-18",
  question: `<p>A load at V = 240∠0° V (rms) absorbs S = 1200 − j900 VA. What is the rms current phasor I?</p>${ENES205.figs.load()}`,
  choices: [`6.25∠36.9° A`, `6.25∠−36.9° A`, `5∠36.9° A`, `8.84∠36.9° A`],
  correct: ["A"],
  steps: [
   [`Conjugate`, `S = VI* ⇒ I* = S/V.`,
    `<p>I* = (1200 − j900)/240 = 6.25∠−36.9°</p>`],
   [`Undo the conjugate`, `Flip the sign of the angle.`,
    `<p>I = <b>6.25∠36.9° A</b> (leading: capacitive)</p>`]
  ],
  answer: `<b>6.25∠36.9° A</b>`
 },
 {
  variantOf: "L10-19",
  question: `<p>The source is given as an amplitude. What capacitor placed directly across the source makes the source see a unity power factor?</p>${ENES205.figs.rlSer("50 cos 2000t V", "8 Ω", "3 mH")}`,
  input: {kind: "num", accept: [30.0], unit: "µF", label: "C"},
  steps: [
   [`Current (amplitude)`, `Z = R + jωL.`,
    `<p>Z = 8 + j6 = 10∠36.9° Ω ⇒ I<sub>m</sub> = 5 A</p>`],
   [`Reactive power`, `Q = ½I<sub>m</sub>²X (amplitude phasors carry the ½).`,
    `<p>Q = ½(5)²(6) = 75 var</p>`],
   [`Cancel it`, `The capacitor must supply Q: ½V<sub>m</sub>²ωC = Q.`,
    `<p>C = 2(75)/(50² × 2000) = <b>30 µF</b></p>`]
  ],
  answer: `<b>C = 30 µF</b>`
 },
 {
  variantOf: "L10-20",
  question: `<p>What average power P and reactive power Q does an ideal capacitor absorb in sinusoidal steady state?</p>${ENES205.ckt({"w": 1.6, "h": 2.4, "alt": "An ideal capacitor with v (+ on top) and i flowing down into the + terminal", "parts": [["term", 0.6, 0], ["term", 0.6, 2.4], ["C", 0.6, 0, 0.6, 2.4, "C", {"side": "l"}], ["pm", 1.2, 0.75, 1.2, 1.65, "v"], ["arr", 0.25, -0.3, 0.25, 0.2, "i", "l"]], "x0": -1.0})}`,
  choices: [`P = V<sub>rms</sub>I<sub>rms</sub> and Q = 0.`, `P = 0 and Q &lt; 0: it delivers reactive power.`, `P = 0 and Q &gt; 0: it absorbs reactive power.`, `P = I<sub>rms</sub>²X<sub>C</sub> and Q = 0.`],
  correct: ["B"],
  steps: [
   [`Angle`, `P = V<sub>rms</sub>I<sub>rms</sub>cos θ, Q = V<sub>rms</sub>I<sub>rms</sub>sin θ.`,
    `<p>θ<sub>v</sub> − θ<sub>i</sub> = −90° for a capacitor.</p>`],
   [`Result`, `cos(±90°) = 0.`,
    `<p><b>P = 0 and Q &lt; 0: it delivers reactive power.</b></p>`]
  ],
  answer: `<b>P = 0 and Q &lt; 0: it delivers reactive power.</b>`
 },
 {
  variantOf: "L10-21",
  question: `<p>A load absorbs 3.2 kW at 0.8 pf lagging. What apparent power must the supply be rated for?</p>${ENES205.plot({"alt": "Power triangle: P = 3.2 kW along the horizontal axis, Q = 2.4 kvar vertical, hypotenuse |S|", "x": [0, 4.0], "y": [-0.16000000000000003, 3.2799999999999994], "lines": [[[0, 0], [3.2, 0], [3.2, 2.3999999999999995], [0, 0]]], "xt": [0, [3.2, "P = 3.2"]], "yt": [0, [2.3999999999999995, "Q"]], "xl": "kW", "yl": "kvar", "marks": [[1.6, 1.1999999999999997, "|S| = ?"]]})}`,
  input: {kind: "num", accept: [4.0], unit: "kVA", label: "|S|"},
  steps: [
   [`Power triangle`, `pf = P/|S| = cos θ.`,
    `<p>|S| = 3.2/0.8 = <b>4 kVA</b></p>`],
   [`Check`, `Q = √(|S|² − P²).`,
    `<p>Q = 2.4 kvar; √(3.2² + 2.4²) = 4 ✔</p>`]
  ],
  answer: `<b>4 kVA</b>`
 }
]);

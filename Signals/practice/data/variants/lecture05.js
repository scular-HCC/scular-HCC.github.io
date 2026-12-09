/* Lecture 5: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(5, [

    {
      id: "L05-1a", variantOf: "L05-1",
      question: R`A $250$ Hz sinusoid $x(t) = 2\cos(\Omega t + \phi)$ is sampled at $f_s = 2$ kHz. What is the relationship between the sampling period $T_s$ and the period $T$ of $x(t)$?`,
      choices: [R`$T_s = T/8$`, R`$T_s = T/4$`, R`$T_s = 8T$`, R`$T_s = T/250$`],
      correct: ["A"],
      steps: [
        { title: "Both periods",
          hint: R`$T = 1/f$ and $T_s = 1/f_s$.`,
          work: R`$T = 1/250 = 4$ ms and $T_s = 1/2000 = 0.5$ ms.` },
        { title: "Samples per period",
          hint: R`How many sampling periods fit in one analog period?`,
          work: R`$T/T_s = 4/0.5 = 8$, so $T = 8T_s$, i.e. $T_s = T/8$: eight samples per cycle.` }
      ],
      answer: R`<b>A</b>: $\;T_s = T/8$.`
    },

    {
      id: "L05-1b", variantOf: "L05-1",
      question: R`A sinusoid $x(t)$ with period $T$ is sampled every $T_s$ seconds. The sample sequence repeats every $5$ samples, and over those $5$ samples the analog sinusoid completes exactly $2$ cycles (no fewer samples cover a whole number of cycles). What is $T_s$?`,
      choices: [R`$T_s = T/5$`, R`$T_s = 2T/5$`, R`$T_s = 5T/2$`, R`$T_s = T/2$`],
      correct: ["B"],
      steps: [
        { title: "Equate the time spans",
          hint: R`$5$ sampling periods cover the same time as $2$ analog periods.`,
          work: R`$$5T_s = 2T \;\Longrightarrow\; T_s = \frac{2T}{5}$$` },
        { title: "Interpret",
          hint: R`How many samples per cycle is that? Is it above the Nyquist minimum of 2?`,
          work: R`$T/T_s = 2.5$ samples per cycle: fewer than in the original question, but still more than $2$, so the sinusoid is not aliased.` }
      ],
      answer: R`<b>B</b>: $\;T_s = 2T/5$.`
    },

    {
      id: "L05-2a", variantOf: "L05-2",
      question: R`$x(t) = 2\cos(\Omega t + \phi)$ is sampled with $T_s = T/8$, where $T$ is its period. Which (one or more) of the following describe the sample sequence $x[n] = x(nT_s)$?`,
      choices: [
        R`$x[n] = 2\cos\left(\dfrac{\pi n}{4} + \phi\right)$`,
        R`$x[n] = 2\cos\left(\dfrac{7\pi n}{4} - \phi\right)$`,
        R`$x[n] = 2\cos\left(\dfrac{9\pi n}{4} + \phi\right)$`,
        R`$x[n] = 2\cos\left(\dfrac{\pi n}{8} + \phi\right)$`
      ],
      multi: true,
      correct: ["A", "B", "C"],
      steps: [
        { title: "Compute ω",
          hint: R`$\omega = \Omega T_s$ with $\Omega = 2\pi/T$.`,
          work: R`$$\omega = \frac{2\pi}{T}\cdot\frac{T}{8} = \frac{\pi}{4} \;\Rightarrow\; x[n] = 2\cos\left(\frac{\pi n}{4} + \phi\right)$$ That is A.` },
        { title: "Reduce the others mod 2π",
          hint: R`Subtract $2\pi$ from each frequency; use $\cos(-\theta) = \cos\theta$ when the phase sign is flipped.`,
          work: R`B. $\tfrac{7\pi}{4} - 2\pi = -\tfrac{\pi}{4}$: $\;2\cos(-\tfrac{\pi n}{4} - \phi) = 2\cos(\tfrac{\pi n}{4} + \phi)$ ✓<br>
                  C. $\tfrac{9\pi}{4} - 2\pi = \tfrac{\pi}{4}$ ✓<br>
                  D. frequency $\pi/8$ ✗` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>C</b>.`
    },

    {
      id: "L05-2b", variantOf: "L05-2",
      question: R`$x(t) = \cos(\Omega t + \phi)$ is sampled with $T_s = 2T/5$, where $T$ is its period. Which (one or more) of the following describe $x[n] = x(nT_s)$?`,
      choices: [
        R`$x[n] = \cos\left(\dfrac{4\pi n}{5} + \phi\right)$`,
        R`$x[n] = \cos\left(\dfrac{6\pi n}{5} - \phi\right)$`,
        R`$x[n] = \cos\left(\dfrac{6\pi n}{5} + \phi\right)$`,
        R`$x[n] = \cos\left(\dfrac{2\pi n}{5} + \phi\right)$`
      ],
      multi: true,
      correct: ["A", "B"],
      steps: [
        { title: "Compute ω",
          hint: R`$\omega = \Omega T_s = \frac{2\pi}{T}\cdot\frac{2T}{5}$.`,
          work: R`$\omega = 4\pi/5$, so A is correct.` },
        { title: "Reduce the others",
          hint: R`$\tfrac{6\pi}{5} - 2\pi = ?$ Which phase sign goes with that alias?`,
          work: R`$\tfrac{6\pi}{5} - 2\pi = -\tfrac{4\pi}{5}$, so $\cos(\tfrac{6\pi n}{5} \mp \phi) = \cos(\tfrac{4\pi n}{5} \pm \phi)$.<br>
                  B (phase $-\phi$) ✓; C (phase $+\phi$) gives $\cos(\tfrac{4\pi n}{5} - \phi)$ ✗; D has the wrong frequency ✗.` }
      ],
      answer: R`<b>A</b> and <b>B</b>.`
    },

    {
      id: "L05-3a", variantOf: "L05-3",
      question: R`Let $x(t) = \cos(100\pi t + 0.9)$, $t$ in seconds. For which (one or more) values of $T_s$ is $x[n] = x(nT_s)$ given by $$x[n] = \cos(0.4\pi n + 0.9)\ ?$$`,
      choices: [R`$4$ ms`, R`$16$ ms`, R`$24$ ms`, R`$36$ ms`],
      multi: true,
      correct: ["A", "C"],
      steps: [
        { title: "Watch the phase sign",
          hint: R`The target phase is $+0.9$, the same as $x(t)$. Must $\omega$ reduce to $+0.4\pi$ or $-0.4\pi$?`,
          work: R`Same phase sign ⇒ $\omega = 100\pi T_s$ must reduce to $+0.4\pi$ (mod $2\pi$).` },
        { title: "Test each period",
          hint: R`Compute $100\pi T_s$ and reduce to $(-\pi, \pi]$.`,
          work: R`$4$ ms: $0.4\pi$ ✓<br>
                  $16$ ms: $1.6\pi \equiv -0.4\pi$ → $\cos(0.4\pi n - 0.9)$ ✗<br>
                  $24$ ms: $2.4\pi \equiv 0.4\pi$ ✓<br>
                  $36$ ms: $3.6\pi \equiv -0.4\pi$ ✗` }
      ],
      answer: R`<b>A</b> and <b>C</b>.`
    },

    {
      id: "L05-3b", variantOf: "L05-3",
      question: R`Let $x(t) = \cos(400\pi t - 0.5)$, $t$ in seconds. For which (one or more) values of $T_s$ is $x[n] = x(nT_s)$ given by $$x[n] = \cos(0.6\pi n + 0.5)\ ?$$`,
      choices: [R`$1.5$ ms`, R`$3.5$ ms`, R`$6.5$ ms`, R`$8.5$ ms`],
      multi: true,
      correct: ["B", "D"],
      steps: [
        { title: "Watch the phase sign",
          hint: R`The phase flips from $-0.5$ to $+0.5$. Which alias does that need?`,
          work: R`A flipped phase needs $\omega \equiv -0.6\pi$, since $\cos(-0.6\pi n - 0.5) = \cos(0.6\pi n + 0.5)$.` },
        { title: "Test each period",
          hint: R`$\omega = 400\pi T_s$; reduce mod $2\pi$.`,
          work: R`$1.5$ ms: $0.6\pi$ → $\cos(0.6\pi n - 0.5)$ ✗<br>
                  $3.5$ ms: $1.4\pi \equiv -0.6\pi$ ✓<br>
                  $6.5$ ms: $2.6\pi \equiv 0.6\pi$ ✗<br>
                  $8.5$ ms: $3.4\pi \equiv -0.6\pi$ ✓` }
      ],
      answer: R`<b>B</b> and <b>D</b>.`
    }

  ]);
})();

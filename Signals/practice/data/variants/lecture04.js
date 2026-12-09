/* Lecture 4: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(4, [

    {
      id: "L04-1a", variantOf: "L04-1",
      question: R`The sum $$A\cos\left(\Omega t + \frac{\pi}{3}\right) + A\cos\left(\Omega t - \frac{\pi}{3}\right)$$ also equals`,
      choices: [R`$2A\cos(\Omega t)$`, R`$A\cos(\Omega t)$`, R`$\sqrt3\,A\cos(\Omega t)$`, R`$A\cos(2\Omega t)$`],
      correct: ["B"],
      steps: [
        { title: "Sum-to-product",
          hint: R`$\cos\alpha + \cos\beta = 2\cos\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}$.`,
          work: R`$$\frac{\alpha+\beta}{2} = \Omega t, \quad \frac{\alpha-\beta}{2} = \frac{\pi}{3} \;\Rightarrow\; 2A\cos\frac{\pi}{3}\cos(\Omega t) = A\cos(\Omega t)$$` },
        { title: "Phasor check",
          hint: R`Add the phasors $Ae^{j\pi/3}$ and $Ae^{-j\pi/3}$.`,
          work: R`$Ae^{j\pi/3} + Ae^{-j\pi/3} = 2A\cos(\pi/3) = A$: amplitude $A$, phase $0$ ✓. The frequency never changes, which rules out D.` }
      ],
      answer: R`<b>B</b>: $\;A\cos(\Omega t)$.`
    },

    {
      id: "L04-1b", variantOf: "L04-1",
      question: R`The difference $$A\cos\left(\Omega t + \frac{\pi}{4}\right) - A\cos\left(\Omega t - \frac{\pi}{4}\right)$$ also equals`,
      choices: [R`$\sqrt2\,A\cos(\Omega t)$`, R`$-\sqrt2\,A\sin(\Omega t)$`, R`$0$`, R`$\sqrt2\,A\sin(\Omega t)$`],
      correct: ["B"],
      steps: [
        { title: "Subtract the phasors",
          hint: R`The phasors are $Ae^{j\pi/4}$ and $Ae^{-j\pi/4}$. Use $e^{j\theta} - e^{-j\theta} = 2j\sin\theta$.`,
          work: R`$$Ae^{j\pi/4} - Ae^{-j\pi/4} = 2jA\sin\frac{\pi}{4} = j\sqrt2\,A = \sqrt2\,A\,e^{j\pi/2}$$` },
        { title: "Back to a sinusoid",
          hint: R`Phasor $\sqrt2 A e^{j\pi/2}$ means amplitude $\sqrt2 A$, phase $\pi/2$. What is $\cos(\theta + \pi/2)$?`,
          work: R`$$\sqrt2\,A\cos\left(\Omega t + \frac{\pi}{2}\right) = -\sqrt2\,A\sin(\Omega t)$$
                  Check at $t = 0$: $A\cos\frac{\pi}{4} - A\cos\frac{\pi}{4} = 0$ and $-\sqrt2 A\sin 0 = 0$ ✓` }
      ],
      answer: R`<b>B</b>: $\;-\sqrt2\,A\sin(\Omega t)$.`
    },

    {
      id: "L04-2a", variantOf: "L04-2",
      question: R`How many distinct values does $$x[n] = \cos\left(\frac{\pi n}{3}\right)$$ take as $n$ ranges over all integers?`,
      choices: [R`$3$`, R`$4$`, R`$6$`, R`$7$`],
      correct: ["B"],
      steps: [
        { title: "Find the period",
          hint: R`Solve $\frac{\pi}{3}N = 2\pi k$ for the smallest positive integer $N$.`,
          work: R`$N = 6k$, so the period is $N = 6$.` },
        { title: "List one period and count",
          hint: R`Evaluate $\cos(\pi n/3)$ for $n = 0, \dots, 5$.`,
          work: R`$1,\ \tfrac12,\ -\tfrac12,\ -1,\ -\tfrac12,\ \tfrac12$. The distinct values are $\{1, \tfrac12, -\tfrac12, -1\}$: $4$ values. The period $6$ (choice C) is the trap.` }
      ],
      answer: R`<b>B</b>: $\;4$ distinct values.`
    },

    {
      id: "L04-2b", variantOf: "L04-2",
      question: R`How many distinct values does $$x[n] = \cos\left(\frac{2\pi n}{5}\right)$$ take as $n$ ranges over all integers?`,
      choices: [R`$3$`, R`$5$`, R`$10$`, R`Infinitely many`],
      correct: ["A"],
      steps: [
        { title: "Find the period",
          hint: R`$\omega = 2\pi/5$ is $2\pi$ divided by an integer.`,
          work: R`$\frac{2\pi}{5}N = 2\pi k \Rightarrow N = 5$.` },
        { title: "Use even symmetry",
          hint: R`Compare $x[1]$ with $x[4]$ and $x[2]$ with $x[3]$: $\cos(2\pi - \theta) = \cos\theta$.`,
          work: R`$x[0] = 1$, $\;x[1] = x[4] = \cos\frac{2\pi}{5}$, $\;x[2] = x[3] = \cos\frac{4\pi}{5}$. So there are $3$ distinct values.` }
      ],
      answer: R`<b>A</b>: $\;3$ distinct values.`
    },

    {
      id: "L04-3a", variantOf: "L04-3",
      question: R`A discrete-time sinusoid $\cos(\omega n + \phi)$ repeats exactly every $9$ samples, and with no shorter period. Which value of $\omega$ is consistent with this?`,
      choices: [R`$\omega = 5\pi/9$`, R`$\omega = 4\pi/7$`, R`$\omega = 4\pi/9$`, R`$\omega = 2\pi/3$`],
      correct: ["C"],
      steps: [
        { title: "Condition for period N",
          hint: R`The pattern repeats every $N$ samples when $\omega N$ is a multiple of $2\pi$.`,
          work: R`Period $9$ requires $\omega = 2\pi k/9$ with $k$ an integer sharing no factor with $9$.` },
        { title: "Test the choices",
          hint: R`Write each $\omega$ as $2\pi k/N$ in lowest terms.`,
          work: R`A. $5\pi/9 = 2\pi\cdot 5/18$: period $18$ ✗<br>
                  B. $4\pi/7 = 2\pi\cdot 2/7$: period $7$ ✗<br>
                  C. $4\pi/9 = 2\pi\cdot 2/9$: period $9$ ✓<br>
                  D. $2\pi/3 = 2\pi\cdot 3/9$: period $3$ ✗ (too short)` }
      ],
      answer: R`<b>C</b>: $\;\omega = 4\pi/9$.`
    },

    {
      id: "L04-3b", variantOf: "L04-3",
      question: R`A discrete-time sinusoid $\cos(\omega n + \phi)$ has fundamental period exactly $10$ samples. Which (one or more) of the following values of $\omega$ are consistent with this?`,
      choices: [R`$\omega = 3\pi/5$`, R`$\omega = 2\pi/5$`, R`$\omega = 3\pi/10$`, R`$\omega = \pi/5$`],
      multi: true,
      correct: ["A", "D"],
      steps: [
        { title: "Condition for period 10",
          hint: R`$\omega = 2\pi k/10$ with $\gcd(k, 10) = 1$.`,
          work: R`So $\omega = 2\pi k/10 = k\pi/5$ with $k \in \{1, 3, 7, 9\}$ (mod 10).` },
        { title: "Test the choices",
          hint: R`Write each as $k\pi/5$ and check $k$.`,
          work: R`A. $3\pi/5$: $k = 3$ ✓<br>
                  B. $2\pi/5$: $k = 2$, period $5$ ✗<br>
                  C. $3\pi/10 = 2\pi\cdot 3/20$: period $20$ ✗<br>
                  D. $\pi/5$: $k = 1$ ✓` }
      ],
      answer: R`<b>A</b> and <b>D</b>.`
    },

    {
      id: "L04-4a", variantOf: "L04-4",
      question: R`For which of the following sampling rates $f_s$ is the sequence of samples of $$x(t) = \cos(30\pi t + 0.5)$$ constant in (discrete) time? All values are in samples/second.`,
      choices: [R`$f_s = 4.0$`, R`$f_s = 5.0$`, R`$f_s = 6.0$`, R`$f_s = 10.0$`],
      correct: ["B"],
      steps: [
        { title: "When are the samples constant?",
          hint: R`The samples are constant when $\omega = 2\pi f/f_s$ is a multiple of $2\pi$, i.e. $f/f_s$ is an integer.`,
          work: R`$2\pi f = 30\pi \Rightarrow f = 15$ Hz, so we need $15/f_s \in \mathbb{Z}$.` },
        { title: "Test each rate",
          hint: R`Compute $\omega = 30\pi/f_s$ and reduce mod $2\pi$.`,
          work: R`$f_s = 4$: $7.5\pi \equiv -0.5\pi$ ✗<br>
                  $f_s = 5$: $6\pi \equiv 0$ ✓ constant, $x[n] = \cos 0.5$<br>
                  $f_s = 6$: $5\pi \equiv \pi$, alternating ✗<br>
                  $f_s = 10$: $3\pi \equiv \pi$, alternating ✗` }
      ],
      answer: R`<b>B</b>: $\;f_s = 5.0$.`
    },

    {
      id: "L04-4b", variantOf: "L04-4",
      question: R`For which (one or more) of the following sampling rates is the sequence of samples of $$x(t) = \cos(24\pi t + 0.3)$$ alternating, i.e. $x[n] = c\,(-1)^n$ for a constant $c$?`,
      choices: [R`$f_s = 6.0$`, R`$f_s = 8.0$`, R`$f_s = 12.0$`, R`$f_s = 24.0$`],
      multi: true,
      correct: ["B", "D"],
      steps: [
        { title: "Condition for alternating samples",
          hint: R`$(-1)^n = \cos(\pi n)$: the discrete frequency must be an odd multiple of $\pi$.`,
          work: R`$f = 12$ Hz and $\omega = 24\pi/f_s$. We need $\omega \equiv \pi \pmod{2\pi}$.` },
        { title: "Test each rate",
          hint: R`Compute $24\pi/f_s$ for each choice.`,
          work: R`$f_s = 6$: $4\pi \equiv 0$, constant ✗<br>
                  $f_s = 8$: $3\pi \equiv \pi$ ✓<br>
                  $f_s = 12$: $2\pi \equiv 0$, constant ✗<br>
                  $f_s = 24$: $\pi$ ✓<br>
                  Then $x[n] = \cos(\pi n + 0.3) = \cos(0.3)\,(-1)^n$.` }
      ],
      answer: R`<b>B</b> and <b>D</b>.`
    }

  ]);
})();

/* Lecture 19: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(19, [

    {
      id: "L19-1a", variantOf: "L19-1",
      question: R`$x(t)$ has period $2$ s with $x = 1$ on $[0, 1)$ and $x = -1$ on $[1, 2)$. $\;y(t)$ has period $4$ s with $y = 2$ on $[0, 2)$ and $y = 0$ on $[2, 4)$. The inner product $\langle\mathbf{x}, \mathbf{y}\rangle = \frac{1}{T_0}\int_{T_0}x(t)y^{*}(t)\,dt$ equals`,
      choices: [R`$0$`, R`$1/2$`, R`$1$`, R`$2$`],
      correct: ["A"],
      steps: [
        { title: "Common period",
          hint: R`$\operatorname{lcm}(2, 4)$.`,
          work: R`$T_0 = 4$ s. Over $[0, 4)$, $x$ is $1, -1, 1, -1$ on successive unit intervals.` },
        { title: "Integrate the product",
          hint: R`$y$ is nonzero only on $[0, 2)$.`,
          work: R`$\int_0^4 xy\,dt = (1)(2)(1) + (-1)(2)(1) = 0$, so $\langle\mathbf{x}, \mathbf{y}\rangle = 0$: the signals are orthogonal.` }
      ],
      answer: R`<b>A</b>: $\;0$.`
    },

    {
      id: "L19-1b", variantOf: "L19-1",
      question: R`$x(t)$ and $y(t)$ both have period $3$ s. On $[0, 3)$, $x = 2$ for $t < 1$ and $0$ otherwise, while $y(t) = t$. The inner product $\langle\mathbf{x}, \mathbf{y}\rangle$ equals`,
      choices: [R`$1/3$`, R`$2/3$`, R`$1$`, R`$3$`],
      correct: ["A"],
      steps: [
        { title: "Set up the integral",
          hint: R`Only $[0, 1)$ contributes.`,
          work: R`$$\int_0^3 x(t)y(t)\,dt = \int_0^1 2t\,dt = 1$$` },
        { title: "Normalise",
          hint: R`Divide by $T_0$.`,
          work: R`$\langle\mathbf{x}, \mathbf{y}\rangle = 1/3$. C forgets the $1/T_0$.` }
      ],
      answer: R`<b>A</b>: $\;1/3$.`
    },

    {
      id: "L19-2a", variantOf: "L19-2",
      question: R`$x(t)$ is periodic with $T_0 = 4$ s; over one period $x = 2$ on $[0, 1)$, $x = -1$ on $[1, 3)$ and $x = 0$ on $[3, 4)$. The value of $X_0$ is`,
      choices: [R`$0$`, R`$1/4$`, R`$1$`, R`$-1/4$`],
      correct: ["A"],
      steps: [
        { title: "DC = average",
          hint: R`$X_0 = \frac{1}{T_0}\int_{T_0}x(t)\,dt$: signed area over one period, divided by $T_0$.`,
          work: R`Signed area $= 2(1) + (-1)(2) + 0 = 0$, so $X_0 = 0$.` }
      ],
      answer: R`<b>A</b>: $\;0$.`
    },

    {
      id: "L19-2b", variantOf: "L19-2",
      question: R`$x(t)$ is a sawtooth with period $T_0 = 2$ s: $x(t) = t$ on $[0, 2)$, repeated. The value of $X_0$ is`,
      choices: [R`$1/2$`, R`$1$`, R`$2$`, R`$0$`],
      correct: ["B"],
      steps: [
        { title: "Area of one period",
          hint: R`A triangle with base $2$ and height $2$.`,
          work: R`$\int_0^2 t\,dt = 2$.` },
        { title: "Average",
          hint: R`Divide by $T_0$.`,
          work: R`$X_0 = 2/2 = 1$: the midpoint of a ramp from $0$ to $2$.` }
      ],
      answer: R`<b>B</b>: $\;1$.`
    },

    {
      id: "L19-3a", variantOf: "L19-3",
      question: R`$x(t)$ is periodic with period $T_0$ and $s(t) = x(t - T_0)$. If $\{S_k\}$ and $\{X_k\}$ are their Fourier coefficients, which statement is true?`,
      choices: [
        R`$S_k = X_k$ for all $k$.`,
        R`$S_k = X_k$ for all $k$ but one.`,
        R`$S_k = X_k$ only for finitely many $k$.`,
        R`There is no $k$ with $S_k = X_k$.`
      ],
      correct: ["A"],
      steps: [
        { title: "Delay rule",
          hint: R`$x(t - t_0) \leftrightarrow e^{-jk\Omega_0 t_0}X_k$.`,
          work: R`With $t_0 = T_0$: $e^{-jk\Omega_0 T_0} = e^{-j2\pi k} = 1$.` },
        { title: "Interpret",
          hint: R`What does a delay by a full period do to a periodic signal?`,
          work: R`Nothing: $s(t) = x(t)$, so every coefficient matches.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L19-3b", variantOf: "L19-3",
      question: R`$x(t)$ is a $\pm1$ square wave with period $T_0$ and 50% duty cycle (zero average), and $s(t) = x(t - T_0/2)$. Which statement is true?`,
      choices: [
        R`$S_k = X_k$ for all $k$.`,
        R`$S_k = X_k$ for all $k$ but one.`,
        R`$S_k = X_k$ exactly for the even $k$.`,
        R`There is no $k$ with $S_k = X_k$.`
      ],
      correct: ["C"],
      steps: [
        { title: "Delay rule",
          hint: R`$e^{-jk\Omega_0 T_0/2} = e^{-jk\pi}$.`,
          work: R`$S_k = (-1)^k X_k$.` },
        { title: "Which coefficients agree?",
          hint: R`For even $k$ the factor is $1$. For odd $k$, is $X_k$ zero?`,
          work: R`Even $k$: equal (both are $0$ for this square wave). Odd $k$: $X_k \ne 0$ and $S_k = -X_k$, so they differ. (Indeed $s = -x$.)` }
      ],
      answer: R`<b>C</b>.`
    },

    {
      id: "L19-4a", variantOf: "L19-4",
      question: R`If $s(t)$ is periodic with period $T_0 = 2$ s, then $\displaystyle\int_0^2 s(t)\cos(3\pi t)\,dt =$`,
      choices: [R`$S_3 + S_{-3}$`, R`$2(S_3 + S_{-3})$`, R`$(S_3 + S_{-3})/2$`, R`$S_3 - S_{-3}$`],
      correct: ["A"],
      steps: [
        { title: "Exponentials",
          hint: R`$\Omega_0 = \pi$, so $3\pi t = 3\Omega_0 t$. Use $\int_{T_0}s(t)e^{-jk\Omega_0 t}dt = T_0 S_k$.`,
          work: R`$$\int_0^2 s(t)\frac{e^{j3\pi t} + e^{-j3\pi t}}{2}dt = \frac{2S_{-3} + 2S_3}{2}$$` },
        { title: "Simplify",
          hint: R`The $T_0 = 2$ cancels the $\frac12$.`,
          work: R`$= S_3 + S_{-3}$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L19-4b", variantOf: "L19-4",
      question: R`If $s(t)$ is periodic with period $T_0 = 4$ s, then $\displaystyle\int_0^4 s(t)\sin(\pi t)\,dt =$`,
      choices: [R`$2j(S_2 - S_{-2})$`, R`$j(S_2 - S_{-2})$`, R`$2j(S_{-2} - S_2)$`, R`$4j(S_2 - S_{-2})$`],
      correct: ["A"],
      steps: [
        { title: "Which harmonic?",
          hint: R`$\Omega_0 = 2\pi/4 = \pi/2$.`,
          work: R`$\pi t = 2\Omega_0 t$: harmonic $k = 2$.` },
        { title: "Exponentials",
          hint: R`$\sin\theta = (e^{j\theta} - e^{-j\theta})/(2j)$; $\int_{T_0}s e^{+j2\Omega_0 t}dt = 4S_{-2}$.`,
          work: R`$$\frac{4S_{-2} - 4S_2}{2j} = \frac{2(S_{-2} - S_2)}{j} = -2j(S_{-2} - S_2) = 2j(S_2 - S_{-2})$$` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L19-5a", variantOf: "L19-5",
      question: R`One period of $s(t)$, with $T_0 = 4$, is $s = 1$ on $[-1, 1)$ and $0$ on the rest of $[-2, 2)$. Which equation is correct (for $k \ne 0$)?`,
      choices: [
        R`$S_k = \dfrac{\sin(k\pi/2)}{k\pi}$`,
        R`$S_k = \dfrac{\sin(k\pi/2)}{2k\pi}$`,
        R`$S_k = \dfrac{2\sin(k\pi/2)}{k\pi}$`,
        R`$S_k = \dfrac{\sin(k\pi/4)}{k\pi}$`
      ],
      correct: ["A"],
      steps: [
        { title: "Set up",
          hint: R`$\Omega_0 = \pi/2$. The signal is even, so use the cosine.`,
          work: R`$$S_k = \frac14\int_{-1}^{1}\cos\frac{k\pi t}{2}\,dt$$` },
        { title: "Evaluate",
          hint: R`$\int_{-1}^{1}\cos(at)\,dt = 2\sin(a)/a$ with $a = k\pi/2$.`,
          work: R`$$S_k = \frac14\cdot\frac{2\sin(k\pi/2)}{k\pi/2} = \frac{\sin(k\pi/2)}{k\pi}$$` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L19-5b", variantOf: "L19-5",
      question: R`One period of $s(t)$, with $T_0 = 8$, is $s = 2$ on $[-1, 1)$, $s = 1$ on $[-2, -1) \cup [1, 2)$, and $0$ on the rest of $[-4, 4)$. Which equation is correct (for $k \ne 0$)?`,
      choices: [
        R`$S_k = \dfrac{\sin(k\pi/2) - \sin(k\pi/4)}{k\pi}$`,
        R`$S_k = \dfrac{\sin(k\pi/2) + \sin(k\pi/4)}{k\pi}$`,
        R`$S_k = \dfrac{\sin(k\pi/2) + 2\sin(k\pi/4)}{k\pi}$`,
        R`$S_k = \dfrac{\sin(k\pi/2) + \sin(k\pi/4)}{2k\pi}$`
      ],
      correct: ["B"],
      steps: [
        { title: "Split into two pulses",
          hint: R`$s$ is a height-1 pulse on $[-2, 2)$ plus a height-1 pulse on $[-1, 1)$.`,
          work: R`By linearity, $S_k$ is the sum of the two pulses' coefficients.` },
        { title: "Coefficient of each pulse",
          hint: R`With $\Omega_0 = \pi/4$, a unit pulse on $[-\tau, \tau)$ gives $\frac18\cdot\frac{2\sin(k\pi\tau/4)}{k\pi/4} = \frac{\sin(k\pi\tau/4)}{k\pi}$.`,
          work: R`$\tau = 2$: $\dfrac{\sin(k\pi/2)}{k\pi}$; $\;\tau = 1$: $\dfrac{\sin(k\pi/4)}{k\pi}$.` },
        { title: "Add",
          hint: R`Both pulses are positive.`,
          work: R`$$S_k = \frac{\sin(k\pi/2) + \sin(k\pi/4)}{k\pi}$$ (Compare the original, where the inner pulse was negative.)` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L19-6a", variantOf: "L19-6",
      question: R`A rectangular pulse train with period $T_0 = 4$ s has height $2$ on $[-1, 1]$ and $0$ elsewhere in each period. It is input to an ideal lowpass filter with cutoff $f_c = 0.3$ Hz, unit gain and zero delay. The output is`,
      choices: [
        R`$y(t) = 1 + \dfrac{4}{\pi}\cos(\pi t/2)$`,
        R`$y(t) = 1 + \dfrac{2}{\pi}\cos(\pi t/2)$`,
        R`$y(t) = 1$`,
        R`$y(t) = 2 + \dfrac{4}{\pi}\cos(\pi t/2)$`
      ],
      correct: ["A"],
      steps: [
        { title: "Which harmonics pass?",
          hint: R`$f_0 = 1/4 = 0.25$ Hz. Compare multiples of $f_0$ with $0.3$.`,
          work: R`Only $k = 0$ and $k = \pm1$ pass ($2f_0 = 0.5 > 0.3$).` },
        { title: "Coefficients",
          hint: R`$X_0$ is the average; $X_1 = \frac14\int_{-1}^{1}2\cos(\pi t/2)\,dt$.`,
          work: R`$X_0 = 4/4 = 1$; $\;X_1 = \frac12\cdot\frac{2\sin(\pi/2)}{\pi/2} = \frac{2}{\pi}$.` },
        { title: "Recombine",
          hint: R`$X_1e^{j\Omega_0 t} + X_{-1}e^{-j\Omega_0 t} = 2X_1\cos(\Omega_0 t)$ for real, even $x$.`,
          work: R`$y(t) = 1 + \dfrac{4}{\pi}\cos(\pi t/2)$. B forgets to double; D uses the pulse height as the DC value.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L19-6b", variantOf: "L19-6",
      question: R`The same pulse train (period $4$ s, height $2$ on $[-1, 1]$) is input to an ideal lowpass filter with cutoff $f_c = 0.6$ Hz. The output is`,
      choices: [
        R`$y(t) = 1 + \dfrac{4}{\pi}\cos(\pi t/2)$`,
        R`$y(t) = 1 + \dfrac{4}{\pi}\cos(\pi t/2) + \dfrac{2}{\pi}\cos(\pi t)$`,
        R`$y(t) = x(t)$`,
        R`$y(t) = 1 + \dfrac{4}{\pi}\cos(\pi t/2) - \dfrac{4}{3\pi}\cos(3\pi t/2)$`
      ],
      correct: ["A"],
      steps: [
        { title: "Which harmonics pass?",
          hint: R`$f_0 = 0.25$ Hz; now $k = 2$ ($0.5$ Hz) also passes, but $k = 3$ ($0.75$ Hz) does not.`,
          work: R`Harmonics $0, \pm1, \pm2$ pass.` },
        { title: "The second harmonic",
          hint: R`$X_2 = \frac14\int_{-1}^{1}2\cos(\pi t)\,dt$.`,
          work: R`$X_2 = \frac12\cdot\frac{2\sin\pi}{\pi} = 0$: a 50% duty-cycle pulse train has no even harmonics.` },
        { title: "Output",
          hint: R`Same terms as with $f_c = 0.3$ Hz.`,
          work: R`$y(t) = 1 + \frac{4}{\pi}\cos(\pi t/2)$, unchanged. D would need $f_c > 0.75$ Hz.` }
      ],
      answer: R`<b>A</b>.`
    }

  ]);
})();

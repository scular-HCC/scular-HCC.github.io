/* Lecture 24: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(24, [

    {
      id: "L24-1a", variantOf: "L24-1",
      question: R`An LTI system maps the unit step $x[n] = u[n]$ to $y[n] = \delta[n] - \delta[n-2]$. Its impulse response is`,
      choices: [
        R`$h[n] = \delta[n] - \delta[n-1] - \delta[n-2] + \delta[n-3]$`,
        R`$h[n] = \delta[n] - \delta[n-2]$`,
        R`$h[n] = \delta[n] - \delta[n-1]$`,
        R`$h[n] = \delta[n] + \delta[n-1]$`
      ],
      correct: ["A"],
      steps: [
        { title: "Turn the input into an impulse",
          hint: R`What filter $\mathbf{g}$ turns a step into $\boldsymbol{\delta}$?`,
          work: R`$u[n] - u[n-1] = \delta[n]$, so $\mathbf{g} = \delta[n] - \delta[n-1]$.` },
        { title: "Apply g to the output",
          hint: R`$\mathbf{h} = \mathbf{y} * \mathbf{g}$.`,
          work: R`$(\delta[n] - \delta[n-2]) * (\delta[n] - \delta[n-1]) = \delta[n] - \delta[n-1] - \delta[n-2] + \delta[n-3]$.` },
        { title: "Check",
          hint: R`Running sum of $\mathbf{h}$.`,
          work: R`$u * \mathbf{h}$ is the running sum $1, 0, -1, 0, 0, \dots = \delta[n] - \delta[n-2]$ ✓. B is $\mathbf{y}$ itself.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L24-1b", variantOf: "L24-1",
      question: R`An LTI system maps $x[n] = 2^{-n}u[n]$ to $y[n] = \delta[n] + \delta[n-1]$. Its impulse response is`,
      choices: [
        R`$h[n] = \delta[n] + \tfrac12\delta[n-1] - \tfrac12\delta[n-2]$`,
        R`$h[n] = \delta[n] - \tfrac12\delta[n-1]$`,
        R`$h[n] = \delta[n] + \delta[n-1]$`,
        R`$h[n] = \delta[n] + \tfrac32\delta[n-1] + \tfrac12\delta[n-2]$`
      ],
      correct: ["A"],
      steps: [
        { title: "Turn the input into an impulse",
          hint: R`$x[n] - \tfrac12x[n-1] = ?$`,
          work: R`For $n \ge 1$ the terms cancel; at $n = 0$ only $x[0] = 1$ survives: $\mathbf{g} = \delta[n] - \tfrac12\delta[n-1]$.` },
        { title: "Apply g to the output",
          hint: R`$\mathbf{h} = \mathbf{y} * \mathbf{g}$.`,
          work: R`$(1, 1) * (1, -\tfrac12) = (1,\ \tfrac12,\ -\tfrac12)$. B is $\mathbf{g}$ itself; D uses $+\tfrac12$ in $\mathbf{g}$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L24-2a", variantOf: "L24-2",
      question: R`An LTI system has $|H(e^{j\omega})| = 2$ for $|\omega| \le \pi/2$ and $0$ for $\pi/2 < |\omega| \le \pi$, with $\angle H(e^{j\omega}) = -2\omega$. Which (one or more) statements are true?`,
      choices: [
        R`If $x[n] = \cos(\pi n/4) + \cos(3\pi n/4)$, then $y[n] = 2\cos(\pi n/4 - \pi/2)$.`,
        R`If $x[n] = \cos(\omega_0 n)$ with $0 \le \omega_0 \le \pi/2$, then $y[n] = 2\cos(\omega_0 n - 2)$.`,
        R`If $x$ is periodic with period $L = 3$, then $y$ is constant in time.`,
        R`If $x = \boldsymbol{\delta}$, then $y$ has finite duration.`
      ],
      multi: true,
      correct: ["A", "C"],
      steps: [
        { title: "Test A and B",
          hint: R`The phase $-2\omega$ is a delay of $2$ samples: $\cos(\omega_0(n - 2))$.`,
          work: R`A ✓: $3\pi/4$ is blocked; $\pi/4$ passes with gain $2$ and phase $-\pi/2$.<br>
                  B ✗: the phase shift is $-2\omega_0$, not $-2$.` },
        { title: "Test C and D",
          hint: R`Period $3$ ⇒ frequencies $0$ and $\pm 2\pi/3$.`,
          work: R`C ✓: $2\pi/3 > \pi/2$ is blocked, so only DC (doubled) survives.<br>
                  D ✗: an ideal (brick-wall) response has an infinitely long, sinc-like impulse response.` }
      ],
      answer: R`<b>A</b> and <b>C</b>.`
    },

    {
      id: "L24-2b", variantOf: "L24-2",
      question: R`An ideal highpass system has $H(e^{j\omega}) = 1$ for $\pi/2 \le |\omega| \le \pi$ and $0$ for $|\omega| < \pi/2$. Which (one or more) statements are true?`,
      choices: [
        R`If $x[n] = 3 + (-1)^n$, then $y[n] = (-1)^n$.`,
        R`If $x$ is periodic with period $L = 4$, then $y$ has zero average over each period.`,
        R`If $x[n] = \cos(\pi n/3)$, then $y[n] = 0$.`,
        R`If $x = \boldsymbol{\delta}$, then $y$ has finite duration.`
      ],
      multi: true,
      correct: ["A", "B", "C"],
      steps: [
        { title: "Test A and B",
          hint: R`DC is blocked; $\omega = \pi$ passes with gain $1$.`,
          work: R`A ✓: the $3$ is removed and $(-1)^n = \cos\pi n$ passes.<br>
                  B ✓: the DC component ($k = 0$) is removed; $\pi/2$ and $\pi$ pass.` },
        { title: "Test C and D",
          hint: R`Is $\pi/3$ in the passband?`,
          work: R`C ✓: $\pi/3 < \pi/2$ is blocked.<br>
                  D ✗: ideal filters have infinite-duration impulse responses.` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>C</b>.`
    }

  ]);
})();

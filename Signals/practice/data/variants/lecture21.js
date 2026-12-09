/* Lecture 21: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  var PH = [
    R`$y[n] = x[n] + ax[n-1] + ax[n-2] + x[n-3]$`,
    R`$y[n] = x[n] + ax[n-1] + bx[n-2] + ax[n-3] + x[n-4]$`,
    R`$y[n] = x[n] + ax[n-1] - ax[n-2] - x[n-3]$`,
    R`$y[n] = x[n] + ax[n-1] - ax[n-3] - x[n-4]$`
  ];
  ENES222.addQuestions(21, [

    {
      id: "L21-1a", variantOf: "L21-1",
      question: R`The FIR filter $y[n] = 2x[n] - x[n-1] + 2x[n-2]$ has frequency response`,
      choices: [
        R`$H(e^{j\omega}) = e^{-j\omega}(4\cos\omega - 1)$`,
        R`$H(e^{j\omega}) = e^{-j\omega}(2\cos\omega - 1)$`,
        R`$H(e^{j\omega}) = e^{j\omega}(4\cos\omega - 1)$`,
        R`$H(e^{j\omega}) = e^{-j\omega}(4\cos\omega + 1)$`
      ],
      correct: ["A"],
      steps: [
        { title: "Factor the midpoint",
          hint: R`The coefficients $(2, -1, 2)$ are symmetric about $k = 1$.`,
          work: R`$H = 2 - e^{-j\omega} + 2e^{-j2\omega} = e^{-j\omega}\left[2(e^{j\omega} + e^{-j\omega}) - 1\right]$.` },
        { title: "Pair the terms",
          hint: R`$e^{j\omega} + e^{-j\omega} = 2\cos\omega$.`,
          work: R`$H = e^{-j\omega}(4\cos\omega - 1)$. B forgets the doubling; C has the delay sign backwards.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L21-1b", variantOf: "L21-1",
      question: R`The FIR filter $y[n] = x[n] + x[n-1] + x[n-2] + x[n-3]$ has frequency response`,
      choices: [
        R`$e^{-j3\omega/2}\left(2\cos(3\omega/2) + 2\cos(\omega/2)\right)$`,
        R`$e^{-j3\omega/2}\left(\cos(3\omega/2) + \cos(\omega/2)\right)$`,
        R`$e^{-j2\omega}\left(2\cos 2\omega + 2\cos\omega\right)$`,
        R`$e^{j3\omega/2}\left(2\cos(3\omega/2) + 2\cos(\omega/2)\right)$`
      ],
      correct: ["A"],
      steps: [
        { title: "Find the midpoint",
          hint: R`Four taps, order $M = 3$: the centre is at $k = 3/2$.`,
          work: R`$H = e^{-j3\omega/2}\left[e^{j3\omega/2} + e^{j\omega/2} + e^{-j\omega/2} + e^{-j3\omega/2}\right]$.` },
        { title: "Pair the terms",
          hint: R`Pair $\pm 3\omega/2$ and $\pm\omega/2$.`,
          work: R`$H = e^{-j3\omega/2}\left(2\cos\tfrac{3\omega}{2} + 2\cos\tfrac{\omega}{2}\right)$. Check: $H(e^{j0}) = 4$ ✓.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L21-2a", variantOf: "L21-2",
      question: R`If an FIR filter has $H(e^{j\omega}) = 4j\,e^{-j\omega}\sin\omega$, its input-output relationship is`,
      choices: [
        R`$y[n] = 2x[n] - 2x[n-2]$`,
        R`$y[n] = -2x[n] + 2x[n-2]$`,
        R`$y[n] = 4x[n] - 4x[n-2]$`,
        R`$y[n] = x[n] - x[n-2]$`
      ],
      correct: ["A"],
      steps: [
        { title: "Inverse Euler",
          hint: R`$2j\sin\theta = e^{j\theta} - e^{-j\theta}$.`,
          work: R`$4j\sin\omega = 2(e^{j\omega} - e^{-j\omega})$.` },
        { title: "Multiply out",
          hint: R`Multiply by $e^{-j\omega}$.`,
          work: R`$H = 2 - 2e^{-j2\omega}$, so $\mathbf{b} = (2, 0, -2)$ and $y[n] = 2x[n] - 2x[n-2]$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L21-2b", variantOf: "L21-2",
      question: R`If an FIR filter has $H(e^{j\omega}) = e^{-j\omega}(3 + 2\cos\omega)$, its input-output relationship is`,
      choices: [
        R`$y[n] = x[n] + 3x[n-1] + x[n-2]$`,
        R`$y[n] = 2x[n] + 3x[n-1] + 2x[n-2]$`,
        R`$y[n] = x[n] + 3x[n-1] - x[n-2]$`,
        R`$y[n] = 3x[n] + x[n-1] + 3x[n-2]$`
      ],
      correct: ["A"],
      steps: [
        { title: "Inverse Euler",
          hint: R`$2\cos\omega = e^{j\omega} + e^{-j\omega}$.`,
          work: R`$H = e^{-j\omega}\left(3 + e^{j\omega} + e^{-j\omega}\right) = 1 + 3e^{-j\omega} + e^{-j2\omega}$.` },
        { title: "Read off b",
          hint: R`The coefficient of $e^{-jk\omega}$ is $b_k$.`,
          work: R`$\mathbf{b} = (1, 3, 1)$. B doubles the outer taps by mistake.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L21-3a", variantOf: "L21-3",
      question: R`The FIR filter $y[n] = x[n] + x[n-1] + x[n-2]$ receives $x[n] = A\cos\omega n$. For which $\omega$ is the output the same regardless of $A$?`,
      choices: [R`$\pi/3$`, R`$\pi/2$`, R`$2\pi/3$`, R`$\pi$`],
      correct: ["C"],
      steps: [
        { title: "When is the output independent of A?",
          hint: R`The output amplitude is $A|H(e^{j\omega})|$: it must be zero.`,
          work: R`We need a null: $|H(e^{j\omega})| = 0$.` },
        { title: "Find the null",
          hint: R`$H = e^{-j\omega}(1 + 2\cos\omega)$.`,
          work: R`$1 + 2\cos\omega = 0 \Rightarrow \cos\omega = -\tfrac12 \Rightarrow \omega = 2\pi/3$, where $y[n] = 0$ for every $A$.` }
      ],
      answer: R`<b>C</b>: $\;2\pi/3$.`
    },

    {
      id: "L21-3b", variantOf: "L21-3",
      question: R`The FIR filter $y[n] = x[n] - x[n-2]$ receives $x[n] = A\cos\omega n$. For which $\omega$ is the output the same regardless of $A$?`,
      choices: [R`$\pi/4$`, R`$\pi/2$`, R`$3\pi/4$`, R`$\pi$`],
      correct: ["D"],
      steps: [
        { title: "Frequency response",
          hint: R`Factor out $e^{-j\omega}$.`,
          work: R`$H = e^{-j\omega}(e^{j\omega} - e^{-j\omega}) = 2j\,e^{-j\omega}\sin\omega$.` },
        { title: "Nulls",
          hint: R`Where is $\sin\omega = 0$?`,
          work: R`At $\omega = 0$ and $\omega = \pi$. Of the choices, only $\pi$ ($\cos\pi n - \cos\pi(n-2) = 0$). At $\pi/2$ the gain is maximal ($|H| = 2$).` }
      ],
      answer: R`<b>D</b>: $\;\pi$.`
    },

    {
      id: "L21-4a", variantOf: "L21-4",
      question: R`An FIR filter has $H(e^{j\omega_0}) = 1 + j\sqrt3$. If $x[n] = \cos\omega_0 n$, then $y[n] =$`,
      choices: [
        R`$2\cos(\omega_0 n + \pi/3)$`,
        R`$2\cos(\omega_0 n + \pi/6)$`,
        R`$4\cos(\omega_0 n + \pi/3)$`,
        R`$2\cos(\omega_0 n - \pi/3)$`
      ],
      correct: ["A"],
      steps: [
        { title: "Magnitude and angle",
          hint: R`First quadrant: $\tan^{-1}(\sqrt3/1)$.`,
          work: R`$|H| = \sqrt{1 + 3} = 2$; $\angle H = \pi/3$.` },
        { title: "Output",
          hint: R`Scale by $|H|$, add $\angle H$.`,
          work: R`$y[n] = 2\cos(\omega_0 n + \pi/3)$. B inverts the ratio; C uses $|H|^2$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L21-4b", variantOf: "L21-4", difficulty: 2,
      question: R`An FIR filter has $H(e^{j\omega_0}) = -2 - 2j$. If $x[n] = 3\cos(\omega_0 n + \pi/4)$, then $y[n] =$`,
      choices: [
        R`$6\sqrt2\cos(\omega_0 n - \pi/2)$`,
        R`$6\sqrt2\cos(\omega_0 n + \pi/2)$`,
        R`$2\sqrt2\cos(\omega_0 n - \pi/2)$`,
        R`$6\sqrt2\cos(\omega_0 n - 3\pi/4)$`
      ],
      correct: ["A"],
      steps: [
        { title: "Magnitude and angle",
          hint: R`Third quadrant! $\tan^{-1}(1) = \pi/4$ is not the angle.`,
          work: R`$|H| = 2\sqrt2$; $\angle H = -3\pi/4$.` },
        { title: "Output",
          hint: R`Multiply amplitudes, add phases.`,
          work: R`Amplitude $3 \cdot 2\sqrt2 = 6\sqrt2$; phase $\pi/4 - 3\pi/4 = -\pi/2$. B uses the wrong quadrant; C forgets the input amplitude; D forgets the input phase.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L21-5a", variantOf: "L21-5",
      question: R`An FIR filter's magnitude response has $|H(e^{j0})| = 4$ and $|H(e^{j\pi})| = 2$, with no nulls. Which filter is consistent with this?`,
      choices: [
        R`$y[n] = 0.5x[n] + 3x[n-1] + 0.5x[n-2]$`,
        R`$y[n] = x[n] + 2x[n-1] + x[n-2]$`,
        R`$y[n] = x[n] + 3x[n-1] + x[n-2]$`,
        R`$y[n] = x[n] + x[n-1] + x[n-2]$`
      ],
      correct: ["A"],
      steps: [
        { title: "General form",
          hint: R`For $\mathbf{b} = (a, c, a)$, $|H| = |c + 2a\cos\omega|$.`,
          work: R`$|H(e^{j0})| = |c + 2a|$ and $|H(e^{j\pi})| = |c - 2a|$.` },
        { title: "Test each",
          hint: R`Compute both values.`,
          work: R`A: $4, 2$ ✓ &nbsp; B: $4, 0$ (null) &nbsp; C: $5, 1$ &nbsp; D: $3, 1$ (and a null at $2\pi/3$).` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L21-5b", variantOf: "L21-5",
      question: R`An FIR filter's magnitude response has a null at $\omega = \pi/2$ and $|H(e^{j0})| = 3$. Which filter is consistent with this?`,
      choices: [
        R`$y[n] = 1.5x[n] + 1.5x[n-2]$`,
        R`$y[n] = x[n] + x[n-1] + x[n-2]$`,
        R`$y[n] = 3x[n] + 3x[n-2]$`,
        R`$y[n] = 1.5x[n] - 1.5x[n-2]$`
      ],
      correct: ["A"],
      steps: [
        { title: "Null at π/2",
          hint: R`With $\mathbf{b} = (a, c, a)$, $|H(e^{j\pi/2})| = |c|$.`,
          work: R`We need $c = 0$: only the outer taps. This rules out B (whose null is at $2\pi/3$).` },
        { title: "DC gain",
          hint: R`$|H(e^{j0})| = |\sum b_k|$.`,
          work: R`A: $3$ ✓ &nbsp; C: $6$ ✗ &nbsp; D: $0$ ✗ (its nulls are at $0$ and $\pi$).` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L21-6a", variantOf: "L21-6",
      question: R`An FIR filter has linear phase: between jumps its phase falls with slope $-2$, and just above $\omega = 0$ the phase is $0$. Which relationship ($a, b \ne 0$) is consistent with this?`,
      choices: PH,
      correct: ["B"],
      steps: [
        { title: "Slope → order",
          hint: R`Slope $= -M/2$.`,
          work: R`$M = 4$: B or D.` },
        { title: "Intercept → symmetry",
          hint: R`Symmetric $\mathbf{b}$ gives an intercept of $0$ or $\pi$; antisymmetric gives $\pm\pi/2$.`,
          work: R`Intercept $0$ ⇒ symmetric ⇒ B.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L21-6b", variantOf: "L21-6",
      question: R`An FIR filter has linear phase: between jumps its phase falls with slope $-2$, and just above $\omega = 0$ the phase is $+\pi/2$. Which relationship ($a, b \ne 0$) is consistent with this?`,
      choices: PH,
      correct: ["D"],
      steps: [
        { title: "Slope → order",
          hint: R`Slope $= -M/2$.`,
          work: R`$M = 4$: B or D.` },
        { title: "Intercept → symmetry",
          hint: R`An extra $\pm\pi/2$ signals antisymmetry.`,
          work: R`D: $\mathbf{b} = (1, a, 0, -a, -1)$ is antisymmetric, and $H = e^{-j2\omega}\cdot 2j\left[\sin 2\omega + a\sin\omega\right]$, whose phase near $0$ is $+\pi/2$ (for $a > -2$).` }
      ],
      answer: R`<b>D</b>.`
    },

    {
      id: "L21-7a", variantOf: "L21-7",
      question: R`The filter $y[n] = x[n] - 2x[n-1] + x[n-2]$ receives $x[n] = 3^n$ for all $n$. The output is`,
      choices: [R`$y[n] = \tfrac49\cdot 3^n$`, R`$y[n] = 4\cdot 3^n$`, R`$y[n] = 0$`, R`$y[n] = \tfrac49\cdot 3^{n-2}$`],
      correct: ["A"],
      steps: [
        { title: "Eigen-sequence",
          hint: R`$x[n] = z_0^n$ with $z_0 = 3$, so $y[n] = H(3)\,3^n$.`,
          work: R`$H(z) = 1 - 2z^{-1} + z^{-2}$.` },
        { title: "Evaluate",
          hint: R`$z_0^{-1} = 1/3$.`,
          work: R`$H(3) = 1 - \tfrac23 + \tfrac19 = \tfrac49$, so $y[n] = \tfrac49\cdot 3^n$. B evaluates $1 - 2z + z^2$ at $z = 3$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L21-7b", variantOf: "L21-7",
      question: R`The filter $y[n] = x[n] - 4x[n-1] + 4x[n-2]$ receives $x[n] = 2^n$ for all $n$. The output is`,
      choices: [R`$y[n] = 0$`, R`$y[n] = 2^n$`, R`$y[n] = 2^{n-2}$`, R`$y[n] = 9\cdot 2^n$`],
      correct: ["A"],
      steps: [
        { title: "Evaluate H at z₀",
          hint: R`$z_0 = 2$, $z_0^{-1} = \tfrac12$.`,
          work: R`$H(2) = 1 - 4\left(\tfrac12\right) + 4\left(\tfrac14\right) = 0$.` },
        { title: "Interpret",
          hint: R`$H(z) = (1 - 2z^{-1})^2$.`,
          work: R`$z = 2$ is a zero of $H$, so the filter blocks $2^n$ completely: $y[n] = 0$. D evaluates $1 - 4z + 4z^2$ at $z = 2$ instead of using $z^{-1}$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L21-8a", variantOf: "L21-8",
      question: R`When $x[0:3] = [\,2\ \ 1\ \ -1\ \ 3\,]^T$ (zero elsewhere) is applied to an FIR filter, the output is $y[0:6] = \mathbf{c}$ (zero elsewhere). If $$\tilde{x}[0:9] = [\,2\ \ 1\ \ -1\ \ 3\ \ 0\ \ 0\ \ -2\ \ -1\ \ 1\ \ -3\,]^T$$ is applied to the same filter, the output is`,
      choices: [
        R`$\tilde{y}[0:12] = [\mathbf{c}\,;\,\mathbf{0}_6] - [\mathbf{0}_6\,;\,\mathbf{c}]$`,
        R`$\tilde{y}[0:11] = [\mathbf{c}\,;\,\mathbf{0}_5] - [\mathbf{0}_5\,;\,\mathbf{c}]$`,
        R`$\tilde{y}[0:12] = [\mathbf{c}\,;\,\mathbf{0}_6] + [\mathbf{0}_6\,;\,\mathbf{c}]$`,
        R`None of the above.`
      ],
      correct: ["A"],
      steps: [
        { title: "Decompose the input",
          hint: R`The last four entries are the negative of $\mathbf{x}$. Where do they start?`,
          work: R`$\tilde{x}[n] = x[n] - x[n - 6]$.` },
        { title: "Output",
          hint: R`Linearity and time invariance; $\mathbf{c}$ has $7$ entries.`,
          work: R`$\tilde{y}[n] = y[n] - y[n - 6]$: length $7 + 6 = 13$, indices $0$ to $12$, which is choice A.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L21-8b", variantOf: "L21-8",
      question: R`When $x[0:2] = [\,1\ \ 2\ \ -1\,]^T$ (zero elsewhere) is applied to an FIR filter, the output is $y[0:4] = \mathbf{c}$ (zero elsewhere). If $$\tilde{x}[0:5] = [\,3\ \ 6\ \ -3\ \ 1\ \ 2\ \ -1\,]^T$$ is applied to the same filter, the output is`,
      choices: [
        R`$\tilde{y}[0:7] = [3\mathbf{c}\,;\,\mathbf{0}_3] + [\mathbf{0}_3\,;\,\mathbf{c}]$`,
        R`$\tilde{y}[0:7] = [\mathbf{c}\,;\,\mathbf{0}_3] + [\mathbf{0}_3\,;\,3\mathbf{c}]$`,
        R`$\tilde{y}[0:8] = [3\mathbf{c}\,;\,\mathbf{0}_4] + [\mathbf{0}_4\,;\,\mathbf{c}]$`,
        R`None of the above.`
      ],
      correct: ["A"],
      steps: [
        { title: "Decompose the input",
          hint: R`Compare the first three entries and the last three with $\mathbf{x}$.`,
          work: R`$\tilde{x}[n] = 3x[n] + x[n - 3]$.` },
        { title: "Output",
          hint: R`$\mathbf{c}$ has $5$ entries.`,
          work: R`$\tilde{y}[n] = 3y[n] + y[n - 3]$: length $5 + 3 = 8$, indices $0$ to $7$. B swaps the scale factors.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L21-9a", variantOf: "L21-9",
      question: R`In which (one or more) cases is $\mathbf{h} * \mathbf{x} = \lambda\mathbf{x}$ for some constant $\lambda$?`,
      choices: [
        R`$\mathbf{h}$ arbitrary; $x[n] = (-0.5)^n$ for all $n$`,
        R`$\mathbf{h}$ arbitrary; $x[n] = e^{j\pi n/4}$ for all $n$`,
        R`$\mathbf{h}$ arbitrary; $x[n] = 2^n$ for $n \ge 0$ and $0$ for $n < 0$`,
        R`$h[\,\cdot\,] = \delta[\,\cdot - 3\,]$; $\mathbf{x}$ periodic with period $4$`
      ],
      multi: true,
      correct: ["A", "B"],
      steps: [
        { title: "Two-sided exponentials",
          hint: R`$z_0^n$ for all $n$ is an eigen-sequence with $\lambda = H(z_0)$; $z_0$ may be negative or complex.`,
          work: R`A ✓ ($z_0 = -0.5$); B ✓ ($z_0 = e^{j\pi/4}$).` },
        { title: "The others",
          hint: R`A one-sided exponential has a start-up transient; a delay is a multiple of the identity only if it is a whole number of periods.`,
          work: R`C ✗: at $n = 0$ only $h[0]$ contributes, so the shape is not reproduced in general.<br>
                  D ✗: $x[n - 3] \ne x[n]$ when the period is $4$.` }
      ],
      answer: R`<b>A</b> and <b>B</b>.`
    },

    {
      id: "L21-9b", variantOf: "L21-9",
      question: R`In which (one or more) cases is $\mathbf{h} * \mathbf{x} = \lambda\mathbf{x}$ for some constant $\lambda$?`,
      choices: [
        R`$\mathbf{h}$ arbitrary; $x[n] = \sin(\pi n/3)$ for all $n$`,
        R`$h[\,\cdot\,] = \delta[\,\cdot - 6\,]$; $\mathbf{x}$ periodic with period $3$`,
        R`$h[\,\cdot\,] = \delta[\,\cdot\,] + \delta[\,\cdot - 1\,]$; $x[n] = (-1)^n$ for all $n$`,
        R`$\mathbf{h}$ arbitrary; $x[n] = 1$ for all $n$`
      ],
      multi: true,
      correct: ["B", "C", "D"],
      steps: [
        { title: "Test A and B",
          hint: R`A real sinusoid is two exponentials with (in general) different gains.`,
          work: R`A ✗: an arbitrary filter shifts the phase, so the output is not a multiple of $\sin(\pi n/3)$.<br>
                  B ✓: a delay of $6$ is two whole periods, so $\lambda = 1$.` },
        { title: "Test C and D",
          hint: R`Both inputs are $z_0^n$: $z_0 = -1$ and $z_0 = 1$.`,
          work: R`C ✓: $\lambda = H(-1) = 1 + (-1)^{-1} = 0$ (a zero output is still $0\cdot\mathbf{x}$).<br>
                  D ✓: $\lambda = H(1) = \sum_k h[k]$.` }
      ],
      answer: R`<b>B</b>, <b>C</b> and <b>D</b>.`
    }

  ]);
})();

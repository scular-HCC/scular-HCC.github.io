/* Lecture 18: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(18, [

    {
      id: "L18-1a", variantOf: "L18-1",
      question: R`The sum of three continuous-time sinusoids of frequencies $15$, $35$ and $60$ Hz is periodic with fundamental frequency`,
      choices: [R`$1$ Hz`, R`$5$ Hz`, R`$15$ Hz`, R`$110$ Hz`],
      correct: ["B"],
      steps: [
        { title: "Fundamental = gcd",
          hint: R`The fundamental is the largest $f_0$ that divides every frequency.`,
          work: R`$\gcd(15, 35, 60) = 5$ Hz.` },
        { title: "Check the harmonics",
          hint: R`Divide each frequency by $5$.`,
          work: R`$15 = 3(5)$, $35 = 7(5)$, $60 = 12(5)$: harmonics $3, 7, 12$ ✓. Period $T_0 = 0.2$ s.` }
      ],
      answer: R`<b>B</b>: $\;5$ Hz.`
    },

    {
      id: "L18-1b", variantOf: "L18-1",
      question: R`The sum of three continuous-time sinusoids of frequencies $2.5$, $4$ and $10$ Hz is periodic with fundamental frequency`,
      choices: [R`$0.5$ Hz`, R`$1$ Hz`, R`$2.5$ Hz`, R`$2$ Hz`],
      correct: ["A"],
      steps: [
        { title: "Clear the fraction",
          hint: R`Work in half-hertz: $2.5 = 5 \times 0.5$, and so on.`,
          work: R`In units of $0.5$ Hz the frequencies are $5$, $8$, $20$, with $\gcd = 1$.` },
        { title: "Fundamental",
          hint: R`Convert back to hertz.`,
          work: R`$f_0 = 1 \times 0.5 = 0.5$ Hz (harmonics $5, 8, 20$; $T_0 = 2$ s). Choice B forgets that $2.5$ is not a multiple of $1$.` }
      ],
      answer: R`<b>A</b>: $\;0.5$ Hz.`
    },

    {
      id: "L18-2a", variantOf: "L18-2",
      question: R`The sum of two continuous-time sinusoids of frequencies $1.5$ Hz and $2.5$ Hz is`,
      choices: [
        R`periodic with fundamental frequency $0.5$ Hz`,
        R`periodic with fundamental frequency $1$ Hz`,
        R`periodic with fundamental frequency $4$ Hz`,
        R`not periodic`
      ],
      correct: ["A"],
      steps: [
        { title: "Ratio test",
          hint: R`Is $f_1/f_2$ rational?`,
          work: R`$1.5/2.5 = 3/5$: rational, so the sum is periodic.` },
        { title: "Fundamental",
          hint: R`Largest $f_0$ with $1.5 = mf_0$ and $2.5 = nf_0$.`,
          work: R`$f_0 = 0.5$ Hz (harmonics $3$ and $5$). The difference frequency $1$ Hz (B) is not a common divisor of $1.5$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L18-2b", variantOf: "L18-2",
      question: R`The sum of two continuous-time sinusoids of frequencies $\pi$ Hz and $3\pi$ Hz is`,
      choices: [
        R`not periodic, because $\pi$ is irrational`,
        R`periodic with fundamental frequency $\pi$ Hz`,
        R`periodic with fundamental frequency $1$ Hz`,
        R`periodic with fundamental frequency $2\pi$ Hz`
      ],
      correct: ["B"],
      steps: [
        { title: "Ratio test",
          hint: R`Periodicity depends on the ratio of the frequencies, not on the frequencies themselves.`,
          work: R`$\pi/(3\pi) = 1/3$: rational, so the sum is periodic. Choice A is the trap.` },
        { title: "Fundamental",
          hint: R`Is $3\pi$ a multiple of $\pi$?`,
          work: R`$f_0 = \pi$ Hz, with harmonics $1$ and $3$; $T_0 = 1/\pi$ s.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L18-3a", variantOf: "L18-3",
      question: R`A plot of a finite Fourier series $x(t) = \sum_{k=0}^{M} A_k\cos(k\Omega_0 t + \phi_k)$ spans $t \in [0, 0.6]$ s and shows exactly three periods. The value of $\Omega_0$, in rad/s, is`,
      choices: [R`$10\pi/3$`, R`$5$`, R`$10\pi$`, R`$20\pi$`],
      correct: ["C"],
      steps: [
        { title: "Period",
          hint: R`Three periods in $0.6$ s.`,
          work: R`$T_0 = 0.6/3 = 0.2$ s.` },
        { title: "Angular frequency",
          hint: R`$\Omega_0 = 2\pi/T_0$.`,
          work: R`$\Omega_0 = 2\pi/0.2 = 10\pi$ rad/s. A treats the whole window as one period; B is $f_0$ in hertz.` }
      ],
      answer: R`<b>C</b>: $\;10\pi$ rad/s.`
    },

    {
      id: "L18-3b", variantOf: "L18-3",
      question: R`The signal $x(t) = 2\cos(6\pi t) + \cos(10\pi t + 1)$ is written as $\sum_k A_k\cos(k\Omega_0 t + \phi_k)$ with the largest possible $\Omega_0$. Then $\Omega_0$, in rad/s, equals`,
      choices: [R`$2\pi$`, R`$6\pi$`, R`$4\pi$`, R`$16\pi$`],
      correct: ["A"],
      steps: [
        { title: "Common divisor",
          hint: R`$\Omega_0$ is the gcd of $6\pi$ and $10\pi$.`,
          work: R`$\gcd(6\pi, 10\pi) = 2\pi$ rad/s ($f_0 = 1$ Hz).` },
        { title: "Harmonic indices",
          hint: R`Divide each frequency by $\Omega_0$.`,
          work: R`$k = 3$ and $k = 5$. C is the difference frequency, which does not divide $6\pi$.` }
      ],
      answer: R`<b>A</b>: $\;2\pi$ rad/s.`
    },

    {
      id: "L18-4a", variantOf: "L18-4",
      question: R`The signal $x(t) = 4\cos^2(\pi t)$ is written as a finite Fourier series $\sum_{k=0}^{M} A_k\cos(k\Omega_0 t + \phi_k)$ with all $A_k$ nonzero, using the true period of $x(t)$. Then`,
      choices: [
        R`$M = 1$ and $\Omega_0 = 2\pi$`,
        R`$M = 2$ and $\Omega_0 = \pi$`,
        R`$M = 0$`,
        R`$M = 2$ and $\Omega_0 = 2\pi$`
      ],
      correct: ["A"],
      steps: [
        { title: "Expand the square",
          hint: R`$\cos^2\theta = \frac{1 + \cos 2\theta}{2}$.`,
          work: R`$x(t) = 2 + 2\cos(2\pi t)$.` },
        { title: "Period and M",
          hint: R`What is the period of $\cos(2\pi t)$?`,
          work: R`$T_0 = 1$ s, so $\Omega_0 = 2\pi$ and the series is DC plus the first harmonic: $M = 1$. B uses the period of $\cos(\pi t)$, which is not the period of $x$ (and would make $A_1 = 0$).` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L18-4b", variantOf: "L18-4",
      question: R`The signal $x(t) = \sin^3(t)$ is expanded as a Fourier series with $\Omega_0 = 1$ rad/s. Which harmonics $k \ge 1$ have nonzero amplitude?`,
      choices: [R`$k = 1$ only`, R`$k = 1$ and $k = 3$`, R`$k = 1, 2, 3$`, R`$k = 3$ only`],
      correct: ["B"],
      steps: [
        { title: "Power-reduction identity",
          hint: R`$\sin^3\theta = \frac{3\sin\theta - \sin 3\theta}{4}$ (expand $\left(\frac{e^{j\theta} - e^{-j\theta}}{2j}\right)^3$ if you don't remember it).`,
          work: R`$x(t) = \tfrac34\sin t - \tfrac14\sin 3t$.` },
        { title: "Read the harmonics",
          hint: R`Which multiples of $\Omega_0 = 1$ appear?`,
          work: R`Harmonics $1$ and $3$; no DC and no $k = 2$ (an odd function cubed stays odd, with odd harmonics only).` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L18-5a", variantOf: "L18-5",
      question: R`In which (one or more) of the following cases does $x(t) = \sum_k X_k e^{jk\Omega_0 t}$ correspond to a real-valued signal?`,
      choices: [
        R`$X_0 = 2$, $X_1 = 1 + j$, $X_{-1} = 1 - j$; all others zero`,
        R`$X_0 = j$; all others zero`,
        R`$X_k = e^{-|k|}$ for all $k$`,
        R`$X_k = k\,e^{-|k|}$ for all $k$`
      ],
      multi: true,
      correct: ["A", "C"],
      steps: [
        { title: "Reality condition",
          hint: R`$x$ real ⇔ $X_{-k} = X_k^{*}$ for every $k$ (so $X_0$ must be real).`,
          work: R`A. $X_{-1} = (1 + j)^{*}$ ✓ and $X_0$ real ✓<br>
                  B. $X_0 = j$ is not real ✗` },
        { title: "Test C and D",
          hint: R`For real coefficients the condition becomes $X_{-k} = X_k$ (even).`,
          work: R`C. real and even ✓<br>
                  D. real and odd: $X_{-k} = -X_k \ne X_k^{*}$ ✗ (it gives a purely imaginary signal)` }
      ],
      answer: R`<b>A</b> and <b>C</b>.`
    },

    {
      id: "L18-5b", variantOf: "L18-5",
      question: R`In which (one or more) of the following cases does $x(t) = \sum_k X_k e^{jk\Omega_0 t}$ correspond to a real-valued signal?`,
      choices: [
        R`$X_1 = 2j$, $X_{-1} = -2j$; all others zero`,
        R`$X_1 = 2j$, $X_{-1} = 2j$; all others zero`,
        R`$X_k = 1/(1 + k^2)$ for all $k$`,
        R`$X_k = 1/(1 + jk)$ for all $k$`
      ],
      multi: true,
      correct: ["A", "C", "D"],
      steps: [
        { title: "Test A and B",
          hint: R`$(2j)^{*} = -2j$.`,
          work: R`A ✓ (it is $-4\sin(\Omega_0 t)$). B ✗: it gives $4j\cos(\Omega_0 t)$, purely imaginary.` },
        { title: "Test C and D",
          hint: R`Compute $X_{-k}$ and $X_k^{*}$ for each.`,
          work: R`C. real and even ✓<br>
                  D. $X_{-k} = \dfrac{1}{1 - jk} = \left(\dfrac{1}{1 + jk}\right)^{*} = X_k^{*}$ ✓` }
      ],
      answer: R`<b>A</b>, <b>C</b> and <b>D</b>.`
    },

    {
      id: "L18-6a", variantOf: "L18-6",
      question: R`In order for <code>z = 200*ifft(b, 200); x = real(z)</code> to generate 200 samples of $$x(t) = 2 + 3\cos(20\pi t + 0.5) + \cos(50\pi t - 1)$$ over one period $[0, T_0)$, <code>b</code> should be`,
      choices: [
        R`<code>[ 2 3*exp(j*0.5) exp(-j*1) ].'</code>`,
        R`<code>[ 2 0 3*exp(j*0.5) 0 0 exp(-j*1) ].'</code>`,
        R`<code>[ 2 0 3*exp(j*0.5) 0 exp(-j*1) ].'</code>`,
        R`<code>[ 2 0 3*exp(j*0.5) 0 0 exp(-j*1) 0 ].'</code>`
      ],
      correct: ["B"],
      steps: [
        { title: "Harmonic numbers",
          hint: R`Find $f$ for each term and their gcd.`,
          work: R`$f = 10$ and $25$ Hz; $f_0 = 5$ Hz, so the harmonics are $k = 2$ and $k = 5$.` },
        { title: "Build b",
          hint: R`Entry $k$ (counting from 0) holds $A_ke^{j\phi_k}$; the last entry must be the highest harmonic.`,
          work: R`Indices $0$ (DC), $2$ and $5$, zeros at $1, 3, 4$, length $6$: choice B. D's trailing zero would change the period.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L18-6b", variantOf: "L18-6",
      question: R`For <code>z = 300*ifft(b, 300); x = real(z)</code> to generate 300 samples over one period of $$x(t) = 1 + 4\cos(16\pi t - 0.2) + 2\cos(24\pi t + 0.9) + 0.5\cos(40\pi t),$$ <code>b</code> should be`,
      choices: [
        R`<code>[ 1 0 4*exp(-j*0.2) 2*exp(j*0.9) 0 0.5 ].'</code>`,
        R`<code>[ 1 4*exp(-j*0.2) 2*exp(j*0.9) 0.5 ].'</code>`,
        R`<code>[ 1 0 4*exp(-j*0.2) 0 2*exp(j*0.9) 0 0.5 ].'</code>`,
        R`<code>[ 1 0 4*exp(j*0.2) 2*exp(-j*0.9) 0 0.5 ].'</code>`
      ],
      correct: ["A"],
      steps: [
        { title: "Harmonic numbers",
          hint: R`$f = 8, 12, 20$ Hz. What is their gcd?`,
          work: R`$f_0 = 4$ Hz: harmonics $2, 3, 5$.` },
        { title: "Build b",
          hint: R`Place $A_ke^{j\phi_k}$ at index $k$; keep the phase signs.`,
          work: R`$[\,1,\ 0,\ 4e^{-j0.2},\ 2e^{j0.9},\ 0,\ 0.5\,]$: choice A. D flips the phase signs; C spaces the terms as harmonics $2, 4, 6$.` }
      ],
      answer: R`<b>A</b>.`
    }

  ]);
})();

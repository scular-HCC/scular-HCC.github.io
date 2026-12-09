/* Lecture 20: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  var EO = [
    R`$Y_k = (X_k + X_{-k})/2$`,
    R`$Y_k = (X_k - X_{-k})/2$`,
    R`$Y_k$ is real-valued`,
    R`$Y_k$ is purely imaginary`
  ];
  ENES222.addQuestions(20, [

    {
      id: "L20-1a", variantOf: "L20-1",
      question: R`$x(t)$ and $y(t)$ are periodic with $T_0 = 6$. Over $[-3, 3)$: $x = 2$ on $[0, 1)$ and $0$ elsewhere; $y = 1$ on $(-1, 1)$ and $0$ elsewhere. Which (one or more) of the following are true for all $k$?`,
      choices: EO, multi: true,
      correct: ["A", "C"],
      steps: [
        { title: "Reflect x",
          hint: R`$x(-t) = 2$ on $(-1, 0]$.`,
          work: R`$x(t) + x(-t) = 2$ on $(-1, 1)$ and $0$ elsewhere.` },
        { title: "Even or odd part?",
          hint: R`Compare $\tfrac12\left(x(t) + x(-t)\right)$ with $y$.`,
          work: R`$\tfrac12(x(t) + x(-t)) = 1$ on $(-1, 1)$: exactly $y$. So $y$ is the even part, $Y_k = (X_k + X_{-k})/2$ ✓ (A).` },
        { title: "Real or imaginary?",
          hint: R`$y$ is real and even.`,
          work: R`Real and even ⇒ real coefficients ✓ (C). They are not purely imaginary ($Y_0 = 1/3$), so D ✗.` }
      ],
      answer: R`<b>A</b> and <b>C</b>.`
    },

    {
      id: "L20-1b", variantOf: "L20-1",
      question: R`$x(t)$ and $y(t)$ are periodic with $T_0 = 6$. Over $[-3, 3)$: $x = 1$ on $[0, 2)$ and $0$ elsewhere; $y = \tfrac12$ on $(0, 2)$, $y = -\tfrac12$ on $(-2, 0)$ and $0$ elsewhere. Which (one or more) of the following are true for all $k$?`,
      choices: EO, multi: true,
      correct: ["B", "D"],
      steps: [
        { title: "Reflect x",
          hint: R`$x(-t) = 1$ on $(-2, 0]$.`,
          work: R`$\tfrac12(x(t) - x(-t)) = \tfrac12$ on $(0, 2)$ and $-\tfrac12$ on $(-2, 0)$.` },
        { title: "Identify y",
          hint: R`Which part matches?`,
          work: R`That is $y$: the odd part, so $Y_k = (X_k - X_{-k})/2$ ✓ (B).` },
        { title: "Real or imaginary?",
          hint: R`$y$ is real and odd.`,
          work: R`Real and odd ⇒ purely imaginary coefficients ✓ (D), so C ✗ (apart from the trivial $Y_0 = 0$).` }
      ],
      answer: R`<b>B</b> and <b>D</b>.`
    },

    {
      id: "L20-2a", variantOf: "L20-2",
      question: R`$r(t)$ and $x(t)$ are periodic with $T_0 = 8$. Over $[0, 8)$: $r = 1$ on $[0, 2)$ and $0$ elsewhere; $x = 0$ on $[2, 4)$ and $-1$ elsewhere. What is the relationship between $\{R_k\}$ and $\{X_k\}$?`,
      choices: [
        R`$X_k = R_k e^{-jk\pi/2}$ for all $k$`,
        R`$X_0 = -3/4$; and for $k \ne 0$, $X_k = R_k e^{-jk\pi/2}$`,
        R`$X_0 = -3/4$; and for $k \ne 0$, $X_k = R_k e^{jk\pi/2}$`,
        R`$X_0 = R_0 + 1$; and for $k \ne 0$, $X_k = R_k e^{-jk\pi/4}$`
      ],
      correct: ["B"],
      steps: [
        { title: "Shift and lift",
          hint: R`Where is the "pulse" of $x$? By how much is it lowered?`,
          work: R`$r(t - 2) = 1$ on $[2, 4)$, and subtracting $1$ gives $0$ there and $-1$ elsewhere: $x(t) = r(t - 2) - 1$.` },
        { title: "Transform",
          hint: R`$\Omega_0 = \pi/4$; a delay of $2$ multiplies by $e^{-jk\Omega_0 \cdot 2}$; the constant only changes DC.`,
          work: R`$X_k = R_ke^{-jk\pi/2}$ for $k \ne 0$; $X_0 = R_0 - 1 = \tfrac14 - 1 = -\tfrac34$.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L20-2b", variantOf: "L20-2",
      question: R`$r(t)$ and $x(t)$ are periodic with $T_0 = 6$. Over $[-3, 3)$: $r = 1$ on $[0, 1)$ and $0$ elsewhere; $x = 2$ on $[-1, 0)$ and $0$ elsewhere. Then for all $k$,`,
      choices: [
        R`$X_k = 2R_k e^{jk\pi/3}$`,
        R`$X_k = 2R_k e^{-jk\pi/3}$`,
        R`$X_k = R_k e^{jk\pi/3}$`,
        R`$X_k = 2R_k e^{jk\pi/6}$`
      ],
      correct: ["A"],
      steps: [
        { title: "Relate the signals",
          hint: R`$x$ is a taller copy of $r$, one unit earlier.`,
          work: R`$x(t) = 2r(t + 1)$: an advance by $1$ and a scale by $2$.` },
        { title: "Transform",
          hint: R`$\Omega_0 = 2\pi/6 = \pi/3$; an advance gives $e^{+jk\Omega_0}$.`,
          work: R`$X_k = 2R_ke^{jk\pi/3}$. B is a delay; D uses the wrong $\Omega_0$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L20-3a", variantOf: "L20-3",
      question: R`$x(t)$ is periodic with $T_0 = 8$, and $y(t) = x(t - 2) + x(t + 2)$. For each $k$, $Y_k$ equals`,
      choices: [R`$X_k\cos(\pi k/4)$`, R`$X_k\cos(\pi k/2)$`, R`$2X_k\cos(\pi k/4)$`, R`$2X_k\cos(\pi k/2)$`],
      correct: ["D"],
      steps: [
        { title: "Two shifts",
          hint: R`$\Omega_0 = \pi/4$, so a shift by $2$ gives the phase $k\pi/2$.`,
          work: R`$Y_k = X_k\left(e^{-jk\pi/2} + e^{jk\pi/2}\right)$.` },
        { title: "Combine",
          hint: R`$e^{j\theta} + e^{-j\theta} = 2\cos\theta$.`,
          work: R`$Y_k = 2X_k\cos(\pi k/2)$.` }
      ],
      answer: R`<b>D</b>.`
    },

    {
      id: "L20-3b", variantOf: "L20-3",
      question: R`$x(t)$ is periodic with $T_0 = 8$, and $y(t) = x(t - 1) - x(t + 1)$. For each $k$, $Y_k$ equals`,
      choices: [R`$-2jX_k\sin(\pi k/4)$`, R`$2jX_k\sin(\pi k/4)$`, R`$2X_k\cos(\pi k/4)$`, R`$-2jX_k\sin(\pi k/2)$`],
      correct: ["A"],
      steps: [
        { title: "Two shifts",
          hint: R`$\Omega_0 = \pi/4$.`,
          work: R`$Y_k = X_k\left(e^{-jk\pi/4} - e^{jk\pi/4}\right)$.` },
        { title: "Combine",
          hint: R`$e^{j\theta} - e^{-j\theta} = 2j\sin\theta$, and here the order is reversed.`,
          work: R`$Y_k = -2jX_k\sin(\pi k/4)$. B has the sign reversed.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L20-4a", variantOf: "L20-4",
      question: R`$r(t)$ is periodic with $T_0 = 8$, and $y(t) = r(t)\cos(\pi t/2)$. For each $k$, $Y_k$ equals`,
      choices: [
        R`$\dfrac{R_{k-2} + R_{k+2}}{2}$`,
        R`$\dfrac{R_{k-2} - R_{k+2}}{2j}$`,
        R`$\dfrac{R_{k-4} + R_{k+4}}{2}$`,
        R`$R_{k-2} + R_{k+2}$`
      ],
      correct: ["A"],
      steps: [
        { title: "Harmonic of the carrier",
          hint: R`$\Omega_0 = \pi/4$. Solve $\pi/2 = m\Omega_0$.`,
          work: R`$m = 2$.` },
        { title: "Modulation rule",
          hint: R`$\cos(m\Omega_0 t) = \tfrac12\left(e^{jm\Omega_0 t} + e^{-jm\Omega_0 t}\right)$; multiplying by $e^{jm\Omega_0 t}$ shifts the coefficients by $m$.`,
          work: R`$Y_k = \tfrac12\left(R_{k-2} + R_{k+2}\right)$. D forgets the $\tfrac12$; B is the rule for a sine.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L20-4b", variantOf: "L20-4",
      question: R`$r(t)$ is periodic with $T_0 = 4$, and $y(t) = r(t)\sin(3\pi t/2)$. For each $k$, $Y_k$ equals`,
      choices: [
        R`$\dfrac{R_{k-3} - R_{k+3}}{2j}$`,
        R`$\dfrac{R_{k+3} - R_{k-3}}{2j}$`,
        R`$\dfrac{R_{k-3} + R_{k+3}}{2}$`,
        R`$\dfrac{R_{k-6} - R_{k+6}}{2j}$`
      ],
      correct: ["A"],
      steps: [
        { title: "Harmonic of the carrier",
          hint: R`$\Omega_0 = 2\pi/4 = \pi/2$.`,
          work: R`$3\pi/2 = 3\Omega_0$, so $m = 3$.` },
        { title: "Modulation rule",
          hint: R`$\sin\theta = (e^{j\theta} - e^{-j\theta})/(2j)$.`,
          work: R`$Y_k = \dfrac{R_{k-3} - R_{k+3}}{2j}$. B reverses the sign; D doubles the shift.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L20-5a", variantOf: "L20-5",
      question: R`$s(t)$ is real, periodic with $T_0 = 0.01$ s, and contains no harmonics above the fifth. Then $x(t) = s(t)\cos(4000\pi t)$ is the sum of at most`,
      choices: [
        R`eleven real sinusoids with frequencies in $[1{,}500, 2{,}500]$ Hz`,
        R`six real sinusoids with frequencies in $[2{,}000, 2{,}500]$ Hz`,
        R`eleven real sinusoids with frequencies in $[2{,}000, 2{,}500]$ Hz`,
        R`twenty-one real sinusoids with frequencies in $[1{,}500, 2{,}500]$ Hz`
      ],
      correct: ["A"],
      steps: [
        { title: "Components of s",
          hint: R`$f_0 = 1/T_0$; count DC plus harmonics.`,
          work: R`$f_0 = 100$ Hz: DC plus $100, \dots, 500$ Hz, i.e. $6$ components. Carrier $f_c = 2000$ Hz.` },
        { title: "After modulation",
          hint: R`DC → one sinusoid at $f_c$; each harmonic → two, at $f_c \pm f$.`,
          work: R`$1 + 2(5) = 11$ sinusoids spanning $[1500, 2500]$ Hz.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L20-5b", variantOf: "L20-5",
      question: R`$s(t)$ is real, periodic with $T_0 = 0.05$ s, and contains no harmonics above the eighth. Then $x(t) = s(t)\sin(1000\pi t)$ is the sum of at most`,
      choices: [
        R`seventeen real sinusoids with frequencies in $[340, 660]$ Hz`,
        R`nine real sinusoids with frequencies in $[500, 660]$ Hz`,
        R`sixteen real sinusoids with frequencies in $[340, 660]$ Hz`,
        R`seventeen real sinusoids with frequencies in $[0, 660]$ Hz`
      ],
      correct: ["A"],
      steps: [
        { title: "Components of s",
          hint: R`$f_0 = 1/0.05$.`,
          work: R`$f_0 = 20$ Hz: DC plus harmonics up to $160$ Hz. Carrier $f_c = 500$ Hz (a sine shifts frequencies just as a cosine does).` },
        { title: "After modulation",
          hint: R`Count the DC term once.`,
          work: R`$1 + 2(8) = 17$ sinusoids in $[500 - 160, 500 + 160] = [340, 660]$ Hz. C forgets the DC term.` }
      ],
      answer: R`<b>A</b>.`
    }

  ]);
})();

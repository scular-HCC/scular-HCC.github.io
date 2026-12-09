/* Lecture 13: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(13, [

    {
      id: "L13-1a", variantOf: "L13-1",
      question: R`The DFT of a real vector $\mathbf{x} = x[0:7]$ is nonzero only at $k = 0$, $k = 2$ and $k = 6$. Which of the following could $\mathbf{x}$ be?`,
      choices: [
        R`$[\,3\ \ 1\ \ -1\ \ 1\ \ 3\ \ 1\ \ -1\ \ 1\,]^T$`,
        R`$[\,2\ \ 0\ \ 0\ \ 0\ \ 2\ \ 0\ \ 0\ \ 0\,]^T$`,
        R`$[\,1\ \ 2\ \ 1\ \ 2\ \ 1\ \ 2\ \ 1\ \ 2\,]^T$`,
        R`$[\,0\ \ 1\ \ 2\ \ 3\ \ 0\ \ 1\ \ 2\ \ 3\,]^T$`
      ],
      correct: ["A"],
      steps: [
        { title: "What kind of signal?",
          hint: R`Bins $2$ and $6$ are the frequency $\omega = 2\pi\cdot2/8 = \pi/2$. Which bins does a period-4 pattern use?`,
          work: R`$x[n] = \alpha + \beta\cos(\pi n/2 + \phi)$: period $4$ with no $k = 4$ (alternating) part, so $X[4] = \sum(-1)^n x[n] = 0$.` },
        { title: "Test the choices",
          hint: R`All except C repeat every 4. Compute the alternating sum for each.`,
          work: R`A. alternating sum $3 - 1 - 1 - 1 + 3 - 1 - 1 - 1 = 0$ ✓ (it is $1 + 2\cos(\pi n/2)$)<br>
                  B. alternating sum $4$: uses $k = 4$ too ✗<br>
                  C. period $2$: bins $0$ and $4$ only ✗<br>
                  D. alternating sum $-4$ ✗` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L13-1b", variantOf: "L13-1",
      question: R`The DFT of $\mathbf{x} = x[0:7]$ is nonzero only at $k = 4$. Which of the following could $\mathbf{x}$ be?`,
      choices: [
        R`$[\,1\ \ -1\ \ 1\ \ -1\ \ 1\ \ -1\ \ 1\ \ -1\,]^T$`,
        R`$[\,1\ \ 0\ \ -1\ \ 0\ \ 1\ \ 0\ \ -1\ \ 0\,]^T$`,
        R`$[\,2\ \ 0\ \ 2\ \ 0\ \ 2\ \ 0\ \ 2\ \ 0\,]^T$`,
        R`$[\,1\ \ 1\ \ -1\ \ -1\ \ 1\ \ 1\ \ -1\ \ -1\,]^T$`
      ],
      correct: ["A"],
      steps: [
        { title: "Single bin at k = N/2",
          hint: R`The Fourier sinusoid for $k = 4$, $N = 8$ is $e^{j\pi n} = ?$`,
          work: R`$x[n] = c(-1)^n$, with zero sum (no $k = 0$).` },
        { title: "Test the choices",
          hint: R`Check the sum (must be $0$) and whether the signal alternates.`,
          work: R`A ✓. B is $\cos(\pi n/2)$: bins $2, 6$ ✗. C has sum $8$ ($k = 0$ and $4$) ✗. D has period $4$: bins $2, 6$ ✗.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L13-2a", variantOf: "L13-2",
      question: R`The DFT of $\mathbf{x} = x[0:9]$ is real-valued and nonzero only at $k = 3$ and $k = 7$. Which signal could $\mathbf{x}$ be?`,
      choices: [R`$\sin(3\pi n/5)$`, R`$\cos(3\pi n/5)$`, R`$\cos(3\pi n/5) + \sin(3\pi n/5)$`, R`$\cos(\pi n/5)$`],
      correct: ["B"],
      steps: [
        { title: "Frequency",
          hint: R`$\omega = 2\pi k/N$ with $k = 3$, $N = 10$.`,
          work: R`$\omega = 3\pi/5$. D has $\omega = \pi/5$ (bins 1, 9) ✗.` },
        { title: "Phase",
          hint: R`For $A\cos(\omega n + \phi)$, $X[3] = \frac{NA}{2}e^{j\phi}$. When is that real?`,
          work: R`Real ⇒ $\phi = 0$ or $\pi$. A cosine has $\phi = 0$ ✓; a sine has $\phi = -\pi/2$ (imaginary) ✗; C has $\phi = -\pi/4$ (complex) ✗.` }
      ],
      answer: R`<b>B</b>: $\;\cos(3\pi n/5)$.`
    },

    {
      id: "L13-2b", variantOf: "L13-2",
      question: R`The DFT of $\mathbf{x} = x[0:11]$ is purely imaginary and nonzero only at $k = 2$ and $k = 10$. Which signal could $\mathbf{x}$ be?`,
      choices: [R`$\cos(\pi n/3)$`, R`$4\sin(\pi n/3)$`, R`$\sin(\pi n/6)$`, R`$\sin(\pi n/3 + \pi/4)$`],
      correct: ["B"],
      steps: [
        { title: "Frequency",
          hint: R`$\omega = 2\pi\cdot 2/12$.`,
          work: R`$\omega = \pi/3$, which rules out C ($\pi/6$).` },
        { title: "Phase",
          hint: R`Purely imaginary $X[2]$ means $\phi = \pm\pi/2$.`,
          work: R`$4\sin(\pi n/3) = 4\cos(\pi n/3 - \pi/2)$: $X[2] = 24e^{-j\pi/2} = -24j$, $X[10] = 24j$ ✓. A gives real values; D gives $\phi = -\pi/4$.` }
      ],
      answer: R`<b>B</b>: $\;4\sin(\pi n/3)$.`
    },

    {
      id: "L13-3a", variantOf: "L13-3",
      question: R`The DFT of $\mathbf{s} = s[0:15]$ is nonzero only at $$S[3] = 40e^{-j0.8} \quad\text{and}\quad S[13] = 40e^{j0.8}.$$ Which equation gives $s[n]$?`,
      choices: [
        R`$s[n] = 5\cos\left(\dfrac{3\pi n}{8} - 0.8\right)$`,
        R`$s[n] = 40\cos\left(\dfrac{3\pi n}{8} - 0.8\right)$`,
        R`$s[n] = 5\cos\left(\dfrac{3\pi n}{16} - 0.8\right)$`,
        R`$s[n] = 5\cos\left(\dfrac{3\pi n}{8} + 0.8\right)$`
      ],
      correct: ["A"],
      steps: [
        { title: "Invert the relations",
          hint: R`$A = 2|S[k]|/N$, $\;\omega = 2\pi k/N$, $\;\phi = \angle S[k]$ at the positive-frequency bin.`,
          work: R`$$A = \frac{2(40)}{16} = 5, \qquad \omega = \frac{2\pi(3)}{16} = \frac{3\pi}{8}, \qquad \phi = -0.8$$` },
        { title: "The distractors",
          hint: R`Which choice forgets $2/N$? Which forgets the $2$ in $2\pi k/N$? Which reads the phase from $k = 13$?`,
          work: R`B keeps $40$; C uses $\pi k/N$; D takes the phase of $S[13]$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L13-3b", variantOf: "L13-3",
      question: R`The DFT of $\mathbf{s} = s[0:9]$ is nonzero only at $S[2] = 15j$ and $S[8] = -15j$. Which equation gives $s[n]$?`,
      choices: [
        R`$s[n] = 3\sin(2\pi n/5)$`,
        R`$s[n] = -3\sin(2\pi n/5)$`,
        R`$s[n] = 3\cos(2\pi n/5)$`,
        R`$s[n] = 15\cos(2\pi n/5 + \pi/2)$`
      ],
      correct: ["B"],
      steps: [
        { title: "Amplitude, frequency, phase",
          hint: R`$|S[2]| = 15$, $\angle S[2] = \pi/2$, $N = 10$.`,
          work: R`$A = 2(15)/10 = 3$, $\;\omega = 2\pi(2)/10 = 2\pi/5$, $\;\phi = \pi/2$: $s[n] = 3\cos(2\pi n/5 + \pi/2)$.` },
        { title: "Rewrite with a sine",
          hint: R`$\cos(\theta + \pi/2) = -\sin\theta$.`,
          work: R`$s[n] = -3\sin(2\pi n/5)$. Check: a plain sine gives $X[k] = -jNA/2$ at the positive bin; here the sign is flipped, so the sine is negated ✓` }
      ],
      answer: R`<b>B</b>: $\;-3\sin(2\pi n/5)$.`
    },

    {
      id: "L13-4a", variantOf: "L13-4",
      question: R`If $y[n] = 3 + 4\cos(\pi n/5)$ for $n = 0:19$, the nonzero entries of its DFT $Y[0:19]$ are`,
      choices: [
        R`$Y[0] = 60$, $Y[2] = 40$, $Y[18] = 40$`,
        R`$Y[0] = 60$, $Y[2] = 80$, $Y[18] = 80$`,
        R`$Y[0] = 3$, $Y[2] = 2$, $Y[18] = 2$`,
        R`$Y[0] = 60$, $Y[1] = 40$, $Y[19] = 40$`
      ],
      correct: ["A"],
      steps: [
        { title: "DC term",
          hint: R`A constant $c$ gives $Y[0] = Nc$.`,
          work: R`$Y[0] = 20(3) = 60$.` },
        { title: "Cosine term",
          hint: R`$k = \omega N/(2\pi)$; each of the two bins gets $NA/2$.`,
          work: R`$k = \frac{\pi}{5}\cdot\frac{20}{2\pi} = 2$, partner $18$; value $20(4)/2 = 40$, real because the phase is $0$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L13-4b", variantOf: "L13-4",
      question: R`If $y[n] = -1 + 6\sin(\pi n/2)$ for $n = 0:7$, the nonzero entries of its DFT $Y[0:7]$ are`,
      choices: [
        R`$Y[0] = -8$, $Y[2] = 24j$, $Y[6] = -24j$`,
        R`$Y[0] = -8$, $Y[2] = -24j$, $Y[6] = 24j$`,
        R`$Y[0] = -1$, $Y[2] = -3j$, $Y[6] = 3j$`,
        R`$Y[0] = -8$, $Y[4] = -24j$, $Y[4] = 24j$`
      ],
      correct: ["B"],
      steps: [
        { title: "DC term",
          hint: R`$Nc$ with $c = -1$.`,
          work: R`$Y[0] = -8$.` },
        { title: "Sine term",
          hint: R`$\sin\theta = (e^{j\theta} - e^{-j\theta})/(2j)$: the positive bin gets $-jNA/2$.`,
          work: R`$k = \frac{\pi}{2}\cdot\frac{8}{2\pi} = 2$, partner $6$. $\;Y[2] = -j\,\frac{8\cdot6}{2} = -24j$, $\;Y[6] = 24j$.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L13-5a", variantOf: "L13-5",
      question: R`The DFT of a real-valued vector $\mathbf{x} = x[0:5]$ is $$\mathbf{X} = [\,3\ \ \ 1 - 2j\ \ \ 4 + j\ \ \ X_3\ \ \ X_4\ \ \ X_5\,]^T.$$ Which (one or more) of the following are true?`,
      choices: [R`$X_3$ must be real.`, R`$X_4 = 4 - j$`, R`$X_5 = 1 - 2j$`, R`$X_3$ is unrestricted.`],
      multi: true,
      correct: ["A", "B"],
      steps: [
        { title: "Conjugate symmetry",
          hint: R`For real $\mathbf{x}$ with $N = 6$: $X[6 - k] = X[k]^{*}$.`,
          work: R`$X_4 = X[2]^{*} = 4 - j$ ✓; $\;X_5 = X[1]^{*} = 1 + 2j$, so C ✗.` },
        { title: "The middle bin",
          hint: R`For $k = 3$, $6 - k = k$.`,
          work: R`$X_3 = X_3^{*}$: it must be real ✓ (A), so it is not unrestricted ✗ (D).` }
      ],
      answer: R`<b>A</b> and <b>B</b>.`
    },

    {
      id: "L13-5b", variantOf: "L13-5",
      question: R`The DFT of a real-valued vector $\mathbf{x} = x[0:4]$ (odd length $N = 5$) is $$\mathbf{X} = [\,2\ \ \ 1 + j\ \ \ -3j\ \ \ X_3\ \ \ X_4\,]^T.$$ Which (one or more) of the following are true?`,
      choices: [R`$X_3 = 3j$`, R`$X_4 = 1 - j$`, R`$X_3$ must be real.`, R`$X_0 = 2$ had to be real.`],
      multi: true,
      correct: ["A", "B", "D"],
      steps: [
        { title: "Conjugate symmetry",
          hint: R`$X[5 - k] = X[k]^{*}$.`,
          work: R`$X_3 = X[2]^{*} = 3j$ ✓; $\;X_4 = X[1]^{*} = 1 - j$ ✓.` },
        { title: "Which bins must be real?",
          hint: R`Which $k$ satisfy $5 - k \equiv k \pmod 5$?`,
          work: R`Only $k = 0$: $X[0] = \sum x[n]$ is real ✓ (D). With odd $N$ there is no middle bin, so C ✗ (indeed $X_3 = 3j$).` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>D</b>.`
    }

  ]);
})();

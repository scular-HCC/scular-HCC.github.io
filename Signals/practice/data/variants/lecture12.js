/* Lecture 12: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  var W4 = R`\begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & -j & -1 & j \\ 1 & -1 & 1 & -1 \\ 1 & j & -1 & -j \end{bmatrix}`;
  ENES222.addQuestions(12, [

    {
      id: "L12-1a", variantOf: "L12-1",
      question: R`What is the smallest vector length $N$ for which both $\omega = 5\pi/9$ and $\omega' = 3\pi/10$ are Fourier (DFT) frequencies?`,
      choices: [R`$38$`, R`$90$`, R`$180$`, R`$360$`],
      correct: ["C"],
      steps: [
        { title: "Condition for each frequency",
          hint: R`$\omega$ is a DFT frequency iff $\omega N/(2\pi)$ is an integer.`,
          work: R`$\dfrac{5N}{18} \in \mathbb{Z} \Rightarrow 18 \mid N$ (since $\gcd(5, 18) = 1$), and $\dfrac{3N}{20} \in \mathbb{Z} \Rightarrow 20 \mid N$.` },
        { title: "Least common multiple",
          hint: R`Factor $18$ and $20$.`,
          work: R`$\operatorname{lcm}(2\cdot3^2,\ 2^2\cdot5) = 2^2\cdot3^2\cdot5 = 180$. Check: $k = 5(180)/18 = 50$, $k' = 3(180)/20 = 27$ ✓` }
      ],
      answer: R`<b>C</b>: $\;N = 180$.`
    },

    {
      id: "L12-1b", variantOf: "L12-1",
      question: R`What is the smallest vector length $N$ for which both $\omega = 2\pi/15$ and $\omega' = 4\pi/21$ are Fourier (DFT) frequencies?`,
      choices: [R`$105$`, R`$210$`, R`$315$`, R`$36$`],
      correct: ["A"],
      steps: [
        { title: "Condition for each frequency",
          hint: R`Compute $\omega N/(2\pi)$ for each.`,
          work: R`$N/15 \in \mathbb{Z} \Rightarrow 15 \mid N$; $\;2N/21 \in \mathbb{Z} \Rightarrow 21 \mid N$ (since $\gcd(2, 21) = 1$).` },
        { title: "Least common multiple",
          hint: R`$15 = 3\cdot5$, $21 = 3\cdot7$.`,
          work: R`$\operatorname{lcm} = 3\cdot5\cdot7 = 105$. Choice C multiplies $15 \times 21$ without removing the shared factor $3$.` }
      ],
      answer: R`<b>A</b>: $\;N = 105$.`
    },

    {
      id: "L12-2a", variantOf: "L12-2",
      question: R`What is the smallest $N$ such that the $N\times N$ matrix $\mathbf{V}$ of Fourier sinusoids contains the entry $$-\frac12 - j\frac{\sqrt3}{2}\ ?$$`,
      choices: [R`$2$`, R`$3$`, R`$6$`, R`$12$`],
      correct: ["B"],
      steps: [
        { title: "Polar form",
          hint: R`Find the modulus and angle.`,
          work: R`Modulus $1$; third quadrant with reference angle $\pi/3$, so the angle is $4\pi/3$ (or $-2\pi/3$).` },
        { title: "Condition on N",
          hint: R`Need $4\pi/3 = 2\pi m/N$.`,
          work: R`$m = 2N/3 \in \mathbb{Z} \Rightarrow 3 \mid N$, so $N = 3$: it is $e^{j2\pi\cdot2/3}$, the entry at $kn \equiv 2 \pmod 3$.` }
      ],
      answer: R`<b>B</b>: $\;N = 3$.`
    },

    {
      id: "L12-2b", variantOf: "L12-2",
      question: R`What is the smallest $N$ such that the $N\times N$ matrix $\mathbf{V}$ of Fourier sinusoids contains the entry $$-\frac{\sqrt2}{2} - j\frac{\sqrt2}{2}\ ?$$`,
      choices: [R`$4$`, R`$8$`, R`$16$`, R`$5$`],
      correct: ["B"],
      steps: [
        { title: "Polar form",
          hint: R`Third quadrant, on the diagonal.`,
          work: R`Modulus $1$, angle $5\pi/4$.` },
        { title: "Condition on N",
          hint: R`$5\pi/4 = 2\pi m/N$.`,
          work: R`$m = 5N/8 \in \mathbb{Z} \Rightarrow 8 \mid N$; smallest $N = 8$.` }
      ],
      answer: R`<b>B</b>: $\;N = 8$.`
    },

    {
      id: "L12-3a", variantOf: "L12-3",
      question: R`If $\mathbf{s} = [\,3\ \ 1\ \ -2\ \ 4\ \ 0\ \ 5\,]^T$ has DFT $S[0:5]$, then $S[3]$ equals`,
      choices: [R`$-9$`, R`$9$`, R`$11$`, R`$1 - 3\sqrt3\,j$`],
      correct: ["A"],
      steps: [
        { title: "The middle bin",
          hint: R`For $N = 6$, $k = 3$: $e^{-j2\pi(3)n/6} = ?$`,
          work: R`$e^{-j\pi n} = (-1)^n$, so $S[3]$ is the alternating sum.` },
        { title: "Alternating sum",
          hint: R`$+s_0 - s_1 + s_2 - s_3 + s_4 - s_5$.`,
          work: R`$3 - 1 - 2 - 4 + 0 - 5 = -9$. It must be real for real $\mathbf{s}$, which rules out D.` }
      ],
      answer: R`<b>A</b>: $\;S[3] = -9$.`
    },

    {
      id: "L12-3b", variantOf: "L12-3",
      question: R`If $\mathbf{s} = [\,2\ \ 1\ \ 0\ \ 3\,]^T$ has DFT $S[0:3]$, then $S[1]$ equals`,
      choices: [R`$2 - 2j$`, R`$2 + 2j$`, R`$-2$`, R`$6$`],
      correct: ["B"],
      steps: [
        { title: "The kernel for N = 4, k = 1",
          hint: R`$e^{-j2\pi n/4} = (-j)^n$.`,
          work: R`The coefficients are $1, -j, -1, j$.` },
        { title: "Sum",
          hint: R`$S[1] = s_0 - js_1 - s_2 + js_3$.`,
          work: R`$2 - j - 0 + 3j = 2 + 2j$. Choice A uses $+j$ for $n = 1$ (the inverse-DFT sign).` }
      ],
      answer: R`<b>B</b>: $\;2 + 2j$.`
    },

    {
      id: "L12-4a", variantOf: "L12-4",
      question: R`Let $\mathbf{x} = x_{0:7}$. Which entry of the DFT $\mathbf{X}$ equals $$x_0 - jx_1 - x_2 + jx_3 + x_4 - jx_5 - x_6 + jx_7\ ?$$`,
      choices: [R`$X[1]$`, R`$X[2]$`, R`$X[4]$`, R`$X[6]$`],
      correct: ["B"],
      steps: [
        { title: "Coefficient pattern",
          hint: R`The coefficients are $(-j)^n$.`,
          work: R`$1, -j, -1, j, \dots = (-j)^n$.` },
        { title: "Match the kernel",
          hint: R`Solve $e^{-j2\pi k/8} = -j$.`,
          work: R`$e^{-j\pi k/4} = e^{-j\pi/2} \Rightarrow k = 2$. (The conjugate pattern $j^n$ would be $X[6]$.)` }
      ],
      answer: R`<b>B</b>: $\;X[2]$.`
    },

    {
      id: "L12-4b", variantOf: "L12-4",
      question: R`Let $\mathbf{x} = x_{0:11}$. Which entry of the DFT $\mathbf{X}$ equals $$\sum_{n=0}^{11} x_n\,e^{j\pi n/6}\ ?$$`,
      choices: [R`$X[1]$`, R`$X[6]$`, R`$X[11]$`, R`$X[2]$`],
      correct: ["C"],
      steps: [
        { title: "Match the kernel",
          hint: R`The DFT kernel is $e^{-j2\pi kn/12} = e^{-j\pi kn/6}$. What $k$ turns that into $e^{+j\pi n/6}$?`,
          work: R`$-k \equiv 1 \pmod{12} \Rightarrow k = 11$.` },
        { title: "Check",
          hint: R`$e^{-j2\pi(11)n/12} = e^{-j2\pi n}e^{j2\pi n/12}$.`,
          work: R`$e^{-j2\pi n}= 1$, so the kernel of $X[11]$ is $e^{j\pi n/6}$ ✓. A positive exponent means a negative frequency, i.e. bin $N - 1$.` }
      ],
      answer: R`<b>C</b>: $\;X[11]$.`
    },

    {
      id: "L12-5a", variantOf: "L12-5",
      question: R`The vector $\mathbf{x} = x[0:11]$ is given by $x[n] = 1 + 2\cos(\pi n/3)$. How many zeros does its DFT $\mathbf{X}$ contain?`,
      choices: [R`None`, R`Three`, R`Nine`, R`Ten`],
      correct: ["C"],
      steps: [
        { title: "Which bins are used?",
          hint: R`The constant goes to $k = 0$. Is $\pi/3$ a DFT frequency for $N = 12$?`,
          work: R`$\frac{\pi}{3}\cdot\frac{12}{2\pi} = 2$, so the cosine uses $k = 2$ and $k = 12 - 2 = 10$.` },
        { title: "Count",
          hint: R`Nonzero bins: $0, 2, 10$.`,
          work: R`$X[0] = 12$, $X[2] = X[10] = 12$; the other $9$ entries are zero.` }
      ],
      answer: R`<b>C</b>: nine zeros.`
    },

    {
      id: "L12-5b", variantOf: "L12-5",
      question: R`The vector $\mathbf{x} = x[0:9]$ is given by $x[n] = \cos(\pi n)$. How many zeros does its DFT $\mathbf{X}$ contain?`,
      choices: [R`Eight`, R`Nine`, R`Ten`, R`None`],
      correct: ["B"],
      steps: [
        { title: "Which bin?",
          hint: R`$\omega_0 = \pi$; compute $\omega_0 N/(2\pi)$ for $N = 10$.`,
          work: R`$k = 5$, and its partner $N - k = 5$ is the same bin.` },
        { title: "Count",
          hint: R`$\cos(\pi n) = (-1)^n = e^{j\pi n}$: a single exponential.`,
          work: R`Only $X[5] = 10$ is nonzero, so $9$ entries are zero. The usual "two bins" collapse into one at the half-sampling-rate frequency.` }
      ],
      answer: R`<b>B</b>: nine zeros.`
    },

    {
      id: "L12-6a", variantOf: "L12-6",
      question: R`Which (one or more) of the following statements about the DFT $\mathbf{X}$ of a length-$N$ vector $\mathbf{x}$ are true?`,
      choices: [
        R`$X[0]$ equals the sum of the entries of $\mathbf{x}$.`,
        R`If $\mathbf{x}$ is real-valued, then $X[N - k] = X[k]^{*}$.`,
        R`If every entry of $\mathbf{x}$ equals $1$, then $\mathbf{X}$ has exactly one nonzero entry.`,
        R`$\mathbf{X}$ has length $2N$, because each entry carries an amplitude and a phase.`
      ],
      multi: true,
      correct: ["A", "B", "C"],
      steps: [
        { title: "Test A and B",
          hint: R`What is the kernel for $k = 0$? What does conjugating the analysis equation do for real $\mathbf{x}$?`,
          work: R`A. $e^{0} = 1$, so $X[0] = \sum x[n]$ ✓<br>
                  B. circular conjugate symmetry ✓` },
        { title: "Test C and D",
          hint: R`The all-ones vector is the $k = 0$ Fourier sinusoid.`,
          work: R`C. $\mathbf{X} = [\,N\ \ 0\ \cdots\ 0\,]^T$ ✓ (orthogonality of the columns)<br>
                  D. ✗ The DFT matrix is $N\times N$; each complex entry carries both amplitude and phase.` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>C</b>.`
    },

    {
      id: "L12-6b", variantOf: "L12-6",
      question: R`Which (one or more) of the following statements about the DFT $\mathbf{X}$ of a length-$N$ vector $\mathbf{x}$ are true?`,
      choices: [
        R`$\mathbf{x}$ can always be recovered from $\mathbf{X}$.`,
        R`If $\mathbf{X}$ is real-valued, then $\mathbf{x}$ must be real-valued.`,
        R`Doubling $\mathbf{x}$ doubles $\mathbf{X}$.`,
        R`If $\mathbf{x} = [\,1\ \ 0\ \cdots\ 0\,]^T$, then every entry of $\mathbf{X}$ equals $1$.`
      ],
      multi: true,
      correct: ["A", "C", "D"],
      steps: [
        { title: "Test A and C",
          hint: R`Is the DFT matrix invertible? Is the DFT linear?`,
          work: R`A. $\mathbf{x} = \frac1N\mathbf{V}\mathbf{X}$ ✓<br>
                  C. $\mathbf{X} = \mathbf{V}^H\mathbf{x}$ is linear ✓` },
        { title: "Test B and D",
          hint: R`For B try $\mathbf{X} = [\,0\ \ N\ \ 0 \cdots 0\,]^T$. For D, only $n = 0$ contributes.`,
          work: R`B. ✗ That $\mathbf{X}$ gives $x[n] = e^{j2\pi n/N}$, which is complex.<br>
                  D. $X[k] = x[0]e^{0} = 1$ for every $k$ ✓` }
      ],
      answer: R`<b>A</b>, <b>C</b> and <b>D</b>.`
    },

    {
      id: "L12-7a", variantOf: "L12-7",
      question: R`If $$\begin{bmatrix} s_0 \\ s_1 \\ s_2 \\ s_3 \end{bmatrix} = ` + W4 + R`\begin{bmatrix} r_0 \\ r_1 \\ r_2 \\ r_3 \end{bmatrix},$$ which (two) of the following statements are correct?`,
      choices: [
        R`$\mathbf{s}$ is the DFT of $\mathbf{r}$.`,
        R`$\mathbf{r}$ is the inverse DFT of $\mathbf{s}$.`,
        R`$\mathbf{r}$ is the DFT of $\mathbf{s}$.`,
        R`$\mathbf{s}^{*}$ is the DFT of $\mathbf{r}^{*}$.`
      ],
      multi: true,
      correct: ["A", "B"],
      steps: [
        { title: "Identify the matrix",
          hint: R`Is the $(1,1)$ entry $-j$ or $+j$?`,
          work: R`Entry $(k, n)$ is $e^{-j2\pi kn/4}$: this is the DFT matrix $\mathbf{W}$ itself. So $\mathbf{s} = \mathbf{Wr}$ is the DFT of $\mathbf{r}$ ✓ (A), and $\mathbf{r} = \frac14\mathbf{W}^{*}\mathbf{s}$ is the inverse DFT of $\mathbf{s}$ ✓ (B).` },
        { title: "Rule out C and D",
          hint: R`Apply $\mathbf{W}$ to $\mathbf{s}$; conjugate $\mathbf{s} = \mathbf{Wr}$.`,
          work: R`C. $\mathbf{Ws} = \mathbf{W}^2\mathbf{r}$, which is $4\,r[(-n)\bmod 4]$, not $\mathbf{r}$ ✗<br>
                  D. $\mathbf{s}^{*} = \mathbf{W}^{*}\mathbf{r}^{*}$, an inverse-type transform ✗` }
      ],
      answer: R`<b>A</b> and <b>B</b>.`
    },

    {
      id: "L12-7b", variantOf: "L12-7",
      question: R`Let $\mathbf{W}$ be the $4\times4$ DFT matrix and suppose $\mathbf{s} = \mathbf{W}^{*}\mathbf{r}$ (conjugate DFT matrix, no $1/4$). Which (one or more) of the following are correct?`,
      choices: [
        R`$\mathbf{r} = \tfrac14\mathbf{W}\mathbf{s}$`,
        R`$\mathbf{s}$ is $4$ times the inverse DFT of $\mathbf{r}$.`,
        R`$\mathbf{r}$ is the DFT of $\mathbf{s}$.`,
        R`$\mathbf{s}^{*} = \mathbf{W}\mathbf{r}^{*}$`
      ],
      multi: true,
      correct: ["A", "B", "D"],
      steps: [
        { title: "Invert",
          hint: R`$\mathbf{W}\mathbf{W}^{*} = 4\mathbf{I}$.`,
          work: R`$\mathbf{Ws} = \mathbf{WW}^{*}\mathbf{r} = 4\mathbf{r} \Rightarrow \mathbf{r} = \frac14\mathbf{Ws}$ ✓ (A). So the DFT of $\mathbf{s}$ is $4\mathbf{r}$, not $\mathbf{r}$ ✗ (C).` },
        { title: "Inverse DFT and conjugation",
          hint: R`The inverse DFT is $\frac14\mathbf{W}^{*}$.`,
          work: R`B. $\mathbf{s} = 4\cdot\frac14\mathbf{W}^{*}\mathbf{r}$ ✓<br>
                  D. conjugating $\mathbf{s} = \mathbf{W}^{*}\mathbf{r}$ gives $\mathbf{s}^{*} = \mathbf{W}\mathbf{r}^{*}$ ✓` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>D</b>.`
    }

  ]);
})();

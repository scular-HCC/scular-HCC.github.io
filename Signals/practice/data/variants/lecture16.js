/* Lecture 16: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(16, [

    {
      id: "L16-1a", variantOf: "L16-1",
      question: R`The circular convolution of $[\,1\ \ -1\ \ 2\ \ 3\,]^T$ and $[\,a\ \ b\ \ c\ \ d\,]^T$ produces a vector whose entry $y[1]$ equals`,
      choices: [R`$-a + b + 3c + 2d$`, R`$a - b + 2c + 3d$`, R`$-a + b + 2c + 3d$`, R`$3a + 2b - c + d$`],
      correct: ["A"],
      steps: [
        { title: "One output sample",
          hint: R`$y[1] = \sum_m h[m]\,x[(1 - m) \bmod 4]$ with $\mathbf{h} = [\,1\ -1\ 2\ 3\,]$.`,
          work: R`$$y[1] = h[0]x[1] + h[1]x[0] + h[2]x[3] + h[3]x[2]$$` },
        { title: "Substitute",
          hint: R`Indices wrap: $1 - 2 \equiv 3$, $1 - 3 \equiv 2$.`,
          work: R`$y[1] = b - a + 2d + 3c$. Choice C pairs $h[2]$ with $c$ and $h[3]$ with $d$, forgetting the reversal.` }
      ],
      answer: R`<b>A</b>: $\;-a + b + 3c + 2d$.`
    },

    {
      id: "L16-1b", variantOf: "L16-1",
      question: R`The circular convolution of $[\,1\ \ 2\ \ 4\ \ 8\,]^T$ and $[\,a\ \ b\ \ c\ \ d\,]^T$ produces a vector whose <em>first</em> entry $y[0]$ equals`,
      choices: [R`$a + 2b + 4c + 8d$`, R`$a + 8b + 4c + 2d$`, R`$8a + 4b + 2c + d$`, R`$2a + 4b + 8c + d$`],
      correct: ["B"],
      steps: [
        { title: "One output sample",
          hint: R`$y[0] = \sum_m h[m]\,x[(-m) \bmod 4]$.`,
          work: R`$$y[0] = h[0]x[0] + h[1]x[3] + h[2]x[2] + h[3]x[1] = a + 2d + 4c + 8b$$` },
        { title: "Interpret",
          hint: R`Which entry of $\mathbf{x}$ is paired with $h[0]$?`,
          work: R`$h[0]$ always pairs with $x[n]$; the rest of $\mathbf{x}$ is circularly reversed: $a, d, c, b$. A is the plain inner product, not a convolution.` }
      ],
      answer: R`<b>B</b>: $\;a + 8b + 4c + 2d$.`
    },

    {
      id: "L16-2a", variantOf: "L16-2",
      question: R`Signals $\mathbf{x}$ and $\mathbf{y}$ of length 4 have DFTs $\mathbf{X} = [\,3\ \ -1\ \ 2\ \ -5\,]^T$ and $\mathbf{Y} = [\,0\ \ 0\ \ 8\ \ 0\,]^T$. The element-wise product $s[n] = x[n]y[n]$ has DFT`,
      choices: [R`$[\,4\ \ -10\ \ 6\ \ -2\,]^T$`, R`$[\,2\ \ -5\ \ 3\ \ -1\,]^T$`, R`$[\,16\ \ -40\ \ 24\ \ -8\,]^T$`, R`$[\,0\ \ 0\ \ 16\ \ 0\,]^T$`],
      correct: ["A"],
      steps: [
        { title: "Product ↔ convolution / N",
          hint: R`$\mathbf{S} = \frac1N\,\mathbf{X}\circledast\mathbf{Y}$.`,
          work: R`With a single nonzero $Y[2] = 8$: $S[k] = \frac14 X[k-2]\cdot 8 = 2X[k-2]$.` },
        { title: "Shift and scale",
          hint: R`Shift $\mathbf{X}$ circularly by 2, then double.`,
          work: R`$X[k-2] = [\,2\ -5\ 3\ -1\,]$, so $\mathbf{S} = [\,4\ \ -10\ \ 6\ \ -2\,]^T$. C forgets the $1/N$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L16-2b", variantOf: "L16-2",
      question: R`Signals $\mathbf{x}$ and $\mathbf{y}$ of length 4 have DFTs $\mathbf{X} = [\,3\ \ -1\ \ 2\ \ -5\,]^T$ and $\mathbf{Y} = [\,4\ \ 0\ \ 0\ \ 0\,]^T$. The element-wise product $s[n] = x[n]y[n]$ has DFT`,
      choices: [R`$[\,12\ \ -4\ \ 8\ \ -20\,]^T$`, R`$[\,3\ \ -1\ \ 2\ \ -5\,]^T$`, R`$[\,3\ \ -5\ \ 2\ \ -1\,]^T$`, R`$[\,12\ \ 0\ \ 0\ \ 0\,]^T$`],
      correct: ["B"],
      steps: [
        { title: "What is y?",
          hint: R`A DFT with only $Y[0] = N$ is the DFT of which signal?`,
          work: R`$y[n] = \frac14\cdot 4 = 1$ for all $n$, so $\mathbf{s} = \mathbf{x}$.` },
        { title: "Confirm with the theorem",
          hint: R`$S[k] = \frac14\sum_m Y[m]X[k-m]$.`,
          work: R`$S[k] = \frac14\cdot4\cdot X[k] = X[k]$ ✓. A forgets the $1/N$.` }
      ],
      answer: R`<b>B</b>: $\;\mathbf{S} = \mathbf{X}$.`
    },

    {
      id: "L16-3a", variantOf: "L16-3",
      question: R`If $$\boldsymbol{\sigma} = \begin{bmatrix} 2 & 3 & -1 & 0 \\ 0 & 2 & 3 & -1 \\ -1 & 0 & 2 & 3 \\ 3 & -1 & 0 & 2 \end{bmatrix}\boldsymbol{\epsilon},$$ which (one or more) of the following are true?`,
      choices: [
        R`The DFT of $\boldsymbol{\sigma}$ is the element-wise product of the DFTs of $\boldsymbol{\epsilon}$ and $[\,2\ \ 0\ \ -1\ \ 3\,]^T$.`,
        R`The DFT of $\boldsymbol{\sigma}$ is the element-wise product of the DFTs of $\boldsymbol{\epsilon}$ and $[\,2\ \ 3\ \ -1\ \ 0\,]^T$.`,
        R`$\boldsymbol{\sigma} = [\,2\ \ 0\ \ -1\ \ 3\,]^T \circledast \boldsymbol{\epsilon}$`,
        R`$\sigma_0 = 2\epsilon_0 + 3\epsilon_1 - \epsilon_2$`
      ],
      multi: true,
      correct: ["A", "C", "D"],
      steps: [
        { title: "Generating vector",
          hint: R`Each column is the previous one shifted down. The generating vector is the first column, not the first row.`,
          work: R`$\mathbf{h} = [\,2\ \ 0\ \ -1\ \ 3\,]^T$, so $\boldsymbol{\sigma} = \mathbf{h}\circledast\boldsymbol{\epsilon}$ ✓ (C) and $\Sigma[k] = H[k]E[k]$ ✓ (A). B uses the first row ✗.` },
        { title: "Check D",
          hint: R`Row 0 of the matrix times $\boldsymbol{\epsilon}$.`,
          work: R`$\sigma_0 = 2\epsilon_0 + 3\epsilon_1 - \epsilon_2 + 0\epsilon_3$ ✓` }
      ],
      answer: R`<b>A</b>, <b>C</b> and <b>D</b>.`
    },

    {
      id: "L16-3b", variantOf: "L16-3",
      question: R`If $\boldsymbol{\sigma} = [\,1\ \ 2\ \ 0\ \ 0\,]^T \circledast \boldsymbol{\epsilon}$, then $\boldsymbol{\sigma} = \mathbf{C}\boldsymbol{\epsilon}$ where $\mathbf{C} =$`,
      choices: [
        R`$\begin{bmatrix} 1&2&0&0 \\ 0&1&2&0 \\ 0&0&1&2 \\ 2&0&0&1 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1&0&0&2 \\ 2&1&0&0 \\ 0&2&1&0 \\ 0&0&2&1 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1&2&0&0 \\ 2&1&0&0 \\ 0&0&1&2 \\ 0&0&2&1 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1&0&0&0 \\ 2&1&0&0 \\ 0&2&1&0 \\ 0&0&2&1 \end{bmatrix}$`
      ],
      correct: ["B"],
      steps: [
        { title: "Build the circulant",
          hint: R`The first column is $\mathbf{h}$; each next column is shifted down by one, wrapping around.`,
          work: R`Columns: $[1,2,0,0]$, $[0,1,2,0]$, $[0,0,1,2]$, $[2,0,0,1]$: choice B.` },
        { title: "Check one entry",
          hint: R`$\sigma_0 = h[0]\epsilon_0 + h[1]\epsilon_3 + \dots$`,
          work: R`$\sigma_0 = \epsilon_0 + 2\epsilon_3$, matching row 0 of B ✓. D is the linear (non-circular) convolution matrix; it misses the wrap-around $2$.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L16-4a", variantOf: "L16-4",
      question: R`If $\mathbf{x}$ is real-valued of length $N > 2$, which (one or more) of the following signals have a real-valued DFT?`,
      choices: [
        R`$\mathbf{R}\mathbf{x}\circledast\mathbf{R}\mathbf{x}$`,
        R`$\mathbf{x}\circledast\mathbf{x} + \mathbf{R}(\mathbf{x}\circledast\mathbf{x})$`,
        R`$\mathbf{P}\mathbf{x}\circledast\mathbf{R}\mathbf{P}\mathbf{x}$`,
        R`$\mathbf{x}\circledast\mathbf{x}^{*}$`
      ],
      multi: true,
      correct: ["B", "C"],
      steps: [
        { title: "Transform each",
          hint: R`For real $\mathbf{x}$: $\mathbf{Rx} \leftrightarrow X^{*}$, and $\mathbf{R}$ of any real signal conjugates its DFT.`,
          work: R`A. $(X^{*})^2$ ✗<br>
                  B. $X^2 + (X^2)^{*} = 2\operatorname{Re}\{X^2\}$ ✓<br>
                  D. $\mathbf{x}^{*} = \mathbf{x}$, so $X^2$ ✗` },
        { title: "Test C",
          hint: R`$\mathbf{Px} \leftrightarrow W^{-k}X$; $\mathbf{RPx} \leftrightarrow W^{k}X[-k] = W^{k}X^{*}$.`,
          work: R`Product: $W^{-k}X \cdot W^{k}X^{*} = |X|^2$, real ✓ (the shift cancels, like the autocorrelation).` }
      ],
      answer: R`<b>B</b> and <b>C</b>.`
    },

    {
      id: "L16-4b", variantOf: "L16-4",
      question: R`For a real-valued $\mathbf{x}$, which (one or more) of the following equal $\mathbf{P}(\mathbf{x}\circledast\mathbf{R}\mathbf{x})$, the autocorrelation delayed by one sample?`,
      choices: [
        R`$\mathbf{P}\mathbf{x}\circledast\mathbf{R}\mathbf{x}$`,
        R`$\mathbf{x}\circledast\mathbf{P}\mathbf{R}\mathbf{x}$`,
        R`$\mathbf{x}\circledast\mathbf{R}\mathbf{P}\mathbf{x}$`,
        R`$\mathbf{P}\mathbf{x}\circledast\mathbf{P}\mathbf{R}\mathbf{x}$`
      ],
      multi: true,
      correct: ["A", "B"],
      steps: [
        { title: "Target in frequency",
          hint: R`$\mathbf{P}(\cdot) \leftrightarrow W^{-k}(\cdot)$.`,
          work: R`Target: $W^{-k}|X[k]|^2$.` },
        { title: "Transform each choice",
          hint: R`Note $\mathbf{RP} = \mathbf{P}^{-1}\mathbf{R}$: reversing turns a delay into an advance.`,
          work: R`A. $W^{-k}X\cdot X^{*}$ ✓<br>
                  B. $X\cdot W^{-k}X^{*}$ ✓<br>
                  C. $X\cdot W^{k}X^{*}$: advanced, not delayed ✗<br>
                  D. $W^{-2k}|X|^2$: delayed twice ✗` }
      ],
      answer: R`<b>A</b> and <b>B</b>.`
    },

    {
      id: "L16-5a", variantOf: "L16-5",
      question: R`Suppose the DFT of $[\,a\ \ b\ \ c\,]^T$ contains no zero entries. Which (one or more) of the following vectors are certain to have a DFT with exactly three nonzero entries?`,
      choices: [
        R`$[\,a\ \ b\ \ c\ \ a\ \ b\ \ c\,]^T$`,
        R`$[\,a\ \ b\ \ c\ \ a\ \ b\ \ c\ \ a\ \ b\ \ c\,]^T$`,
        R`$[\,a\ \ b\ \ c\ \ a\,]^T$`,
        R`$[\,a\ \ c\ \ b\ \ a\ \ c\ \ b\,]^T$`
      ],
      multi: true,
      correct: ["A", "B", "D"],
      steps: [
        { title: "Repetition rule",
          hint: R`$r$ repetitions of a length-$L$ block: nonzero only at multiples of $r$, where $X[rm] = rX_L[m]$.`,
          work: R`A and B repeat $[\,a\ b\ c\,]$ 2 and 3 times: exactly $3$ nonzero bins each ✓. C is not a whole number of repetitions ✗.` },
        { title: "Test D",
          hint: R`$[\,a\ c\ b\,]$ is the circular reversal of $[\,a\ b\ c\,]$. Can its DFT have zeros?`,
          work: R`Its DFT is $X_3[-m]$, a reordering of the original nonzero values, so two repetitions give exactly $3$ nonzero bins ✓` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>D</b>.`
    },

    {
      id: "L16-5b", variantOf: "L16-5",
      question: R`Suppose the DFT of $[\,a\ \ b\ \ c\ \ d\,]^T$ contains no zero entries. Which (one or more) of the following length-8 vectors are certain to have a DFT with exactly four <em>zero</em> entries?`,
      choices: [
        R`$[\,a\ \ b\ \ c\ \ d\ \ a\ \ b\ \ c\ \ d\,]^T$`,
        R`$[\,a\ \ b\ \ c\ \ d\ \ 0\ \ 0\ \ 0\ \ 0\,]^T$`,
        R`$[\,d\ \ a\ \ b\ \ c\ \ d\ \ a\ \ b\ \ c\,]^T$`,
        R`$[\,a\ \ b\ \ a\ \ b\ \ c\ \ d\ \ c\ \ d\,]^T$`
      ],
      multi: true,
      correct: ["A", "C"],
      steps: [
        { title: "Two repetitions",
          hint: R`A length-8 vector that repeats a length-4 block twice has nonzero DFT only at even $k$.`,
          work: R`A: bins $0, 2, 4, 6$ equal $2X_4[k/2] \ne 0$; bins $1, 3, 5, 7$ are zero ✓` },
        { title: "Test B, C and D",
          hint: R`C repeats a shifted block. B is zero-padded. D is not periodic with period 4.`,
          work: R`C. block $[\,d\ a\ b\ c\,] = \mathbf{P}[\,a\ b\ c\ d\,]$, whose DFT $W^{-m}X_4[m]$ has no zeros ✓<br>
                  B. zero-padding only interpolates: odd bins are generally nonzero, and nothing is certain ✗<br>
                  D. not two copies of one block ✗` }
      ],
      answer: R`<b>A</b> and <b>C</b>.`
    },

    {
      id: "L16-6a", variantOf: "L16-6",
      question: R`Consider $x[n] = a + b\cos(n\pi/2) + c(-1)^n$ for all integers $n$, with $a, b, c$ nonzero. Which (one or more) of the following vectors are certain to have a DFT with exactly four nonzero entries?`,
      choices: [R`$x[0:3]$`, R`$x[0:5]$`, R`$x[0:7]$`, R`$x[0:9]$`],
      multi: true,
      correct: ["A", "C"],
      steps: [
        { title: "Count the frequencies",
          hint: R`Expand the cosine with Euler. How many distinct complex exponentials are there?`,
          work: R`Frequencies $0$, $\pm\pi/2$, $\pi$: four in all.` },
        { title: "Condition on N",
          hint: R`$\pi/2 = 2\pi k/N$ needs $k = N/4$ to be an integer.`,
          work: R`Need $4 \mid N$. $N = 4$ ✓ (bins $0, 1, 3, 2$) and $N = 8$ ✓ (bins $0, 2, 6, 4$). $N = 6$ and $N = 10$ ✗: $\pi/2$ is not a DFT frequency there, so it leaks into every bin.` }
      ],
      answer: R`<b>A</b> and <b>C</b>.`
    },

    {
      id: "L16-6b", variantOf: "L16-6",
      question: R`Consider $x[n] = a\cos(2\pi n/5) + b\sin(4\pi n/5)$ for all integers $n$, with $a, b$ nonzero. Which (one or more) of the following vectors are certain to have a DFT with exactly four nonzero entries?`,
      choices: [R`$x[0:4]$`, R`$x[0:3]$`, R`$x[0:9]$`, R`$x[0:11]$`],
      multi: true,
      correct: ["A", "C"],
      steps: [
        { title: "Count the frequencies",
          hint: R`Is there a DC term?`,
          work: R`$\pm 2\pi/5$ and $\pm 4\pi/5$: four exponentials, no DC.` },
        { title: "Condition on N",
          hint: R`$2\pi/5 = 2\pi k/N \Rightarrow k = N/5$.`,
          work: R`Need $5 \mid N$: $N = 5$ ✓ (bins $1, 4, 2, 3$; bin $0$ empty) and $N = 10$ ✓ (bins $2, 8, 4, 6$). $N = 4$ and $N = 12$ ✗.` }
      ],
      answer: R`<b>A</b> and <b>C</b>.`
    }

  ]);
})();

/* Lecture 23: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(23, [

    {
      id: "L23-1a", variantOf: "L23-1",
      question: R`An FIR filter of order $M = 3$ (with $b_0, b_3 \ne 0$) receives an input that is nonzero exactly for $n = 2, 3, \dots, 9$. The first and last nonzero output indices $(n_1, n_2)$ are`,
      choices: [R`$(2, 11)$`, R`$(2, 12)$`, R`$(0, 12)$`, R`$(3, 12)$`],
      correct: ["B"],
      steps: [
        { title: "Length rule",
          hint: R`The output starts when the first input sample enters and ends $M$ samples after the last one.`,
          work: R`$n_1 = 2$, $n_2 = 9 + 3 = 12$. The ends are nonzero because $b_0x[2] \ne 0$ and $b_3x[9] \ne 0$.` }
      ],
      answer: R`<b>B</b>: $\;(2, 12)$.`
    },

    {
      id: "L23-1b", variantOf: "L23-1",
      question: R`An FIR filter of order $M = 4$ (with $b_0, b_4 \ne 0$) receives an input that is nonzero exactly for $n = -2, -1, \dots, 5$. Then $(n_1, n_2)$ equals`,
      choices: [R`$(-2, 9)$`, R`$(-2, 10)$`, R`$(0, 9)$`, R`$(2, 9)$`],
      correct: ["A"],
      steps: [
        { title: "Length rule",
          hint: R`Negative indices behave the same way.`,
          work: R`$n_1 = -2$, $n_2 = 5 + 4 = 9$. Length $8 + 4 = 12$ ✓.` }
      ],
      answer: R`<b>A</b>: $\;(-2, 9)$.`
    },

    {
      id: "L23-2a", variantOf: "L23-2",
      question: R`An FIR filter with $\mathbf{b} = [\,1\ \ 2\ \ -1\,]$ receives $x[0:3] = [\,2\ \ -1\ \ 3\ \ 1\,]$ (zero elsewhere). Using a convolution table, $y_2$ equals`,
      choices: [R`$-1$`, R`$3$`, R`$8$`, R`$7$`],
      correct: ["A"],
      steps: [
        { title: "Align",
          hint: R`$y_2 = b_0x_2 + b_1x_1 + b_2x_0$.`,
          work: R`$y_2 = 1(3) + 2(-1) + (-1)(2) = 3 - 2 - 2 = -1$.` },
        { title: "Check",
          hint: R`Full convolution.`,
          work: R`$\mathbf{y} = [\,2,\ 3,\ \mathbf{-1},\ 8,\ -1,\ -1\,]$ ✓` }
      ],
      answer: R`<b>A</b>: $\;-1$.`
    },

    {
      id: "L23-2b", variantOf: "L23-2",
      question: R`An FIR filter with $\mathbf{b} = [\,2\ \ -1\ \ 1\,]$ receives $x[0:4] = [\,1\ \ 0\ \ -2\ \ 3\ \ 1\,]$ (zero elsewhere). $y_4$ equals`,
      choices: [R`$-3$`, R`$3$`, R`$7$`, R`$-1$`],
      correct: ["A"],
      steps: [
        { title: "Align",
          hint: R`$y_4 = b_0x_4 + b_1x_3 + b_2x_2$.`,
          work: R`$y_4 = 2(1) + (-1)(3) + 1(-2) = 2 - 3 - 2 = -3$.` },
        { title: "Check",
          hint: R`Full convolution.`,
          work: R`$\mathbf{y} = [\,2,\ -1,\ -3,\ 8,\ \mathbf{-3},\ 2,\ 1\,]$ ✓` }
      ],
      answer: R`<b>A</b>: $\;-3$.`
    },

    {
      id: "L23-3a", variantOf: "L23-3",
      question: R`The filter $y[n] = x[n] - x[n-3]$ produced $y[0:7] = [\,1\ \ 1\ \ 1\ \ 0\ \ 0\ \ -1\ \ -1\ \ -1\,]$ (zero elsewhere). The input was`,
      choices: [
        R`$x[0:4] = [\,1\ \ 1\ \ 1\ \ 1\ \ 1\,]$`,
        R`$x[0:2] = [\,1\ \ 1\ \ 1\,]$`,
        R`$x[0:7] = [\,1\ \ 1\ \ 1\ \ 1\ \ 1\ \ 1\ \ 1\ \ 1\,]$`,
        R`$x[0:4] = [\,1\ \ 1\ \ 1\ \ -1\ \ -1\,]$`
      ],
      correct: ["A"],
      steps: [
        { title: "Runs",
          hint: R`For a run of $L$ ones, the output has $3$ ones, $L - 3$ zeros, then $3$ minus ones.`,
          work: R`Two zeros ⇒ $L - 3 = 2$ ⇒ $L = 5$.` },
        { title: "Verify",
          hint: R`Total length $L + 3$.`,
          work: R`$5 + 3 = 8$ samples ✓.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L23-3b", variantOf: "L23-3",
      question: R`The filter $y[n] = x[n] + x[n-2]$ produced $y[0:5] = [\,1\ \ 1\ \ 2\ \ 2\ \ 1\ \ 1\,]$ (zero elsewhere). The input was`,
      choices: [
        R`$x[0:3] = [\,1\ \ 1\ \ 1\ \ 1\,]$`,
        R`$x[0:5] = [\,1\ \ 1\ \ 1\ \ 1\ \ 1\ \ 1\,]$`,
        R`$x[0:1] = [\,1\ \ 1\,]$`,
        R`$x[0:3] = [\,1\ \ 1\ \ 2\ \ 2\,]$`
      ],
      correct: ["A"],
      steps: [
        { title: "Length",
          hint: R`Output length $=$ input length $+ 2$.`,
          work: R`$6 = L + 2$ ⇒ $L = 4$: A or D.` },
        { title: "Solve recursively",
          hint: R`$x[n] = y[n] - x[n-2]$.`,
          work: R`$x[0] = 1$, $x[1] = 1$, $x[2] = 2 - 1 = 1$, $x[3] = 2 - 1 = 1$ ⇒ A. (D would give $[1\ 1\ 3\ 3\ 2\ 2]$.)` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L23-4a", variantOf: "L23-4",
      question: R`$\mathbf{b}$ and $\mathbf{s}$ have lengths $4$ and $7$. Which circular convolution produces $[\,\mathbf{b} * \mathbf{s}\,;\,\mathbf{0}_3\,]$?`,
      choices: [
        R`$[\mathbf{b}\,;\,\mathbf{0}_6] \circledast [\mathbf{s}\,;\,\mathbf{0}_3]$`,
        R`$[\mathbf{b}\,;\,\mathbf{0}_8] \circledast [\mathbf{s}\,;\,\mathbf{0}_5]$`,
        R`$[\mathbf{b}\,;\,\mathbf{0}_9] \circledast [\mathbf{s}\,;\,\mathbf{0}_6]$`,
        R`$[\mathbf{b}\,;\,\mathbf{0}_{10}] \circledast [\mathbf{s}\,;\,\mathbf{0}_7]$`
      ],
      correct: ["C"],
      steps: [
        { title: "Linear length",
          hint: R`$4 + 7 - 1$.`,
          work: R`$\mathbf{b} * \mathbf{s}$ has length $10$; with three zeros the target has length $13$.` },
        { title: "Pad to 13",
          hint: R`Both padded vectors must have length $13$.`,
          work: R`$4 + 9 = 13$ and $7 + 6 = 13$: choice C. A gives $\mathbf{b} * \mathbf{s}$ with no zeros; B and D give the wrong number of zeros.` }
      ],
      answer: R`<b>C</b>.`
    },

    {
      id: "L23-4b", variantOf: "L23-4",
      question: R`$\mathbf{b}$ and $\mathbf{s}$ both have length $5$. Which circular convolution produces exactly $\mathbf{b} * \mathbf{s}$ (no extra zeros)?`,
      choices: [
        R`$[\mathbf{b}\,;\,\mathbf{0}_4] \circledast [\mathbf{s}\,;\,\mathbf{0}_4]$`,
        R`$[\mathbf{b}\,;\,\mathbf{0}_3] \circledast [\mathbf{s}\,;\,\mathbf{0}_3]$`,
        R`$[\mathbf{b}\,;\,\mathbf{0}_5] \circledast [\mathbf{s}\,;\,\mathbf{0}_5]$`,
        R`$\mathbf{b} \circledast \mathbf{s}$`
      ],
      correct: ["A"],
      steps: [
        { title: "Required length",
          hint: R`$5 + 5 - 1$.`,
          work: R`$N = 9$, so pad each with $4$ zeros.` },
        { title: "The others",
          hint: R`Shorter aliases; longer adds zeros.`,
          work: R`B ($N = 8$) and D ($N = 5$) alias; C ($N = 10$) gives $[\,\mathbf{b} * \mathbf{s};\,0\,]$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L23-5a", variantOf: "L23-5",
      question: R`Which (one or more) of the following can be computed by circularly convolving two vectors of the same finite length?`,
      choices: [
        R`The response of an FIR filter of order $10$ to a periodic input of period $4$.`,
        R`The linear convolution of two vectors of lengths $3$ and $5$.`,
        R`The response of an FIR filter to an arbitrary infinite-duration input that is not periodic.`,
        R`The coefficients of the product of two polynomials.`
      ],
      multi: true,
      correct: ["A", "B", "D"],
      steps: [
        { title: "Test A and B",
          hint: R`Folding handles filters longer than the period; zero-padding handles linear convolution.`,
          work: R`A ✓: fold $\mathbf{b}$ modulo $4$, then circularly convolve with one period.<br>
                  B ✓: pad both to length $\ge 7$.` },
        { title: "Test C and D",
          hint: R`Is the output finite or periodic?`,
          work: R`C ✗: the output has infinitely many independent samples, so no finite circular convolution can hold it.<br>
                  D ✓: polynomial multiplication is linear convolution of the coefficient vectors.` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>D</b>.`
    },

    {
      id: "L23-5b", variantOf: "L23-5",
      question: R`$\mathbf{b}$ and $\mathbf{s}$ are finite vectors. Which (one or more) statements are true?`,
      choices: [
        R`If both are zero-padded to a length $\ge \text{len}(\mathbf{b}) + \text{len}(\mathbf{s}) - 1$, their circular convolution equals $\mathbf{b} * \mathbf{s}$ (padded).`,
        R`The $N$-point circular convolution of length-$N$ vectors always equals the first $N$ entries of $\mathbf{b} * \mathbf{s}$.`,
        R`$\mathbf{b} \circledast \mathbf{s} = \mathbf{s} \circledast \mathbf{b}$.`,
        R`Without enough padding, $\mathbf{b} \circledast \mathbf{s}$ is $\mathbf{b} * \mathbf{s}$ folded (aliased) modulo $N$.`
      ],
      multi: true,
      correct: ["A", "C", "D"],
      steps: [
        { title: "Test A and D",
          hint: R`Circular convolution = linear convolution wrapped modulo $N$.`,
          work: R`D ✓ is exactly that statement; A ✓ follows because nothing wraps when $N$ is long enough.` },
        { title: "Test B and C",
          hint: R`What happens to the tail of $\mathbf{b} * \mathbf{s}$?`,
          work: R`B ✗: the tail (entries $N$ to $2N - 2$) wraps onto the first entries and is added to them.<br>
                  C ✓: circular convolution is commutative.` }
      ],
      answer: R`<b>A</b>, <b>C</b> and <b>D</b>.`
    },

    {
      id: "L23-6a", variantOf: "L23-6",
      question: R`The input $x[n] = 3\delta[n] - \delta[n-2]$ is applied to an LTI filter with impulse response $h[\cdot]$. The output is`,
      choices: [
        R`$y[n] = 3\delta[n] - \delta[n-2]$`,
        R`$y[n] = 3h[n] - h[n-2]$`,
        R`$y[n] = 3h[n] - h[n+2]$`,
        R`$y[n] = 3h[n-2] - h[n]$`
      ],
      correct: ["B"],
      steps: [
        { title: "Superposition of impulses",
          hint: R`$\delta[n - d] \to h[n - d]$.`,
          work: R`$y[n] = 3h[n] - h[n-2]$. A would require $h = \delta$.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L23-6b", variantOf: "L23-6",
      question: R`The input $x[n] = \delta[n+2] - 2\delta[n] + \delta[n-1]$ is applied to an LTI filter with impulse response $h[\cdot]$. The output is`,
      choices: [
        R`$y[n] = h[n+2] - 2h[n] + h[n-1]$`,
        R`$y[n] = h[n-2] - 2h[n] + h[n+1]$`,
        R`$y[n] = \delta[n+2] - 2\delta[n] + \delta[n-1]$`,
        R`$y[n] = h[n+2] - 2h[n] + h[n+1]$`
      ],
      correct: ["A"],
      steps: [
        { title: "Superposition of impulses",
          hint: R`Each impulse is replaced by $h$ with the same shift.`,
          work: R`$y[n] = h[n+2] - 2h[n] + h[n-1]$. B reverses the shifts.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L23-7a", variantOf: "L23-7",
      question: R`An FIR filter has $h[n] = 2\delta[n] + \delta[n-1] - \delta[n-4]$. Its coefficient vector is`,
      choices: [
        R`$[\,2\ \ 1\ \ -1\,]^T$`,
        R`$[\,2\ \ 1\ \ 0\ \ 0\ \ -1\,]^T$`,
        R`$[\,-1\ \ 0\ \ 0\ \ 1\ \ 2\,]^T$`,
        R`$[\,2\ \ 1\ \ 0\ \ -1\,]^T$`
      ],
      correct: ["B"],
      steps: [
        { title: "b = h",
          hint: R`List $h[k]$ for $k = 0, \dots, 4$, zeros included.`,
          work: R`$[\,2,\ 1,\ 0,\ 0,\ -1\,]$: order $4$. A and D drop zeros; C is reversed.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L23-7b", variantOf: "L23-7",
      question: R`An FIR filter has $h[n] = -\delta[n-1] + 4\delta[n-3]$. Its coefficient vector is`,
      choices: [
        R`$[\,-1\ \ 4\,]^T$`,
        R`$[\,0\ \ -1\ \ 0\ \ 4\,]^T$`,
        R`$[\,-1\ \ 0\ \ 4\,]^T$`,
        R`$[\,4\ \ 0\ \ -1\ \ 0\,]^T$`
      ],
      correct: ["B"],
      steps: [
        { title: "b = h",
          hint: R`Start at $k = 0$, even though $h[0] = 0$.`,
          work: R`$[\,0,\ -1,\ 0,\ 4\,]$. C drops the leading zero, which removes a delay of one sample.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L23-8a", variantOf: "L23-8",
      question: R`Let $x[n] = a^n$ for $n \ge 2$ and $0$ for $n < 2$. If $x$ is the input to an FIR filter of order $M = 3$ with system function $H(z)$, the smallest $n_0$ such that $y[n] = H(a)a^n$ for all $n \ge n_0$ is`,
      choices: [R`$2$`, R`$3$`, R`$4$`, R`$5$`],
      correct: ["D"],
      steps: [
        { title: "Every tap must see the exponential",
          hint: R`$y[n] = \sum_{k=0}^{3} b_kx[n-k]$ needs $n - k \ge 2$ for all $k \le 3$.`,
          work: R`$n - 3 \ge 2$ ⇒ $n \ge 5$.` }
      ],
      answer: R`<b>D</b>: $\;5$.`
    },

    {
      id: "L23-8b", variantOf: "L23-8",
      question: R`Let $x[n] = a^n u[n]$. If $x$ is the input to an FIR filter of order $M = 4$, the smallest $n_0$ such that $y[n] = H(a)a^n$ for all $n \ge n_0$ is`,
      choices: [R`$0$`, R`$3$`, R`$4$`, R`$5$`],
      correct: ["C"],
      steps: [
        { title: "Memory full",
          hint: R`The oldest tap is $x[n - 4]$.`,
          work: R`$n - 4 \ge 0$ ⇒ $n_0 = 4$ (order $M$, not length $M + 1$).` }
      ],
      answer: R`<b>C</b>: $\;4$.`
    }

  ]);
})();

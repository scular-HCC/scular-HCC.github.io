/* Lecture 22: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(22, [

    {
      id: "L22-1a", variantOf: "L22-1",
      question: R`An FIR filter has $H(1 + j) = 1 - j\sqrt3$. If $x[n] = (\sqrt2)^n\cos(\pi n/4)$ for all $n$, the output is`,
      choices: [
        R`$y[n] = 2(\sqrt2)^n\cos(\pi n/4 - \pi/3)$`,
        R`$y[n] = 2(\sqrt2)^n\cos(\pi n/4 + \pi/3)$`,
        R`$y[n] = (\sqrt2)^n\cos(\pi n/4 - \pi/3)$`,
        R`$y[n] = 2(\sqrt2)^n\cos(\pi n/4 - \pi/6)$`
      ],
      correct: ["A"],
      steps: [
        { title: "Polar form of z₀",
          hint: R`$x[n] = \text{Re}\{z_0^n\}$ for which $z_0$?`,
          work: R`$z_0 = 1 + j = \sqrt2\,e^{j\pi/4}$, so $z_0^n = (\sqrt2)^ne^{j\pi n/4}$ ✓.` },
        { title: "Polar form of H(z₀)",
          hint: R`Fourth quadrant.`,
          work: R`$|H| = \sqrt{1 + 3} = 2$; $\angle H = -\pi/3$.` },
        { title: "Output",
          hint: R`$y[n] = \text{Re}\{H(z_0)z_0^n\}$.`,
          work: R`$y[n] = 2(\sqrt2)^n\cos(\pi n/4 - \pi/3)$. D inverts the tangent ratio.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L22-1b", variantOf: "L22-1",
      question: R`An FIR filter has $H(j/2) = -3$. If $x[n] = 2^{-n}\cos(\pi n/2)$ for all $n$, the output is`,
      choices: [
        R`$y[n] = -3\cdot 2^{-n}\cos(\pi n/2)$`,
        R`$y[n] = 3\cdot 2^{-n}\cos(\pi n/2)$`,
        R`$y[n] = -3\cdot 2^{-n}\sin(\pi n/2)$`,
        R`$y[n] = 3\cdot 2^{-n}\cos(\pi n/2 + \pi/2)$`
      ],
      correct: ["A"],
      steps: [
        { title: "Polar form of z₀",
          hint: R`$\tfrac{j}{2} = \tfrac12e^{j\pi/2}$.`,
          work: R`$z_0^n = 2^{-n}e^{j\pi n/2}$, so $x[n] = \text{Re}\{z_0^n\}$ ✓.` },
        { title: "Polar form of H(z₀)",
          hint: R`A negative real number has angle $\pi$.`,
          work: R`$H = 3e^{j\pi}$.` },
        { title: "Output",
          hint: R`$\cos(\theta + \pi) = -\cos\theta$.`,
          work: R`$y[n] = 3\cdot 2^{-n}\cos(\pi n/2 + \pi) = -3\cdot 2^{-n}\cos(\pi n/2)$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L22-2a", variantOf: "L22-2",
      question: R`The FIR filters $y[n] = x[n] + x[n-1] + x[n-2]$ and $y[n] = x[n] - x[n-1]$ are connected in cascade. The overall input-output relationship is`,
      choices: [
        R`$y[n] = x[n] - x[n-3]$`,
        R`$y[n] = x[n] + x[n-3]$`,
        R`$y[n] = x[n] - x[n-2]$`,
        R`$y[n] = x[n] + 2x[n-1] + 2x[n-2] + x[n-3]$`
      ],
      correct: ["A"],
      steps: [
        { title: "Multiply system functions",
          hint: R`$H = (1 + z^{-1} + z^{-2})(1 - z^{-1})$.`,
          work: R`$= 1 + z^{-1} + z^{-2} - z^{-1} - z^{-2} - z^{-3} = 1 - z^{-3}$.` },
        { title: "Read the filter",
          hint: R`Coefficient of $z^{-k}$ is $b_k$.`,
          work: R`$y[n] = x[n] - x[n-3]$: the geometric-series identity $(1 - a^3) = (1 - a)(1 + a + a^2)$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L22-2b", variantOf: "L22-2",
      question: R`The FIR filters $y[n] = x[n] + 2x[n-1]$ and $y[n] = x[n] - 2x[n-1] + 4x[n-2]$ are connected in cascade. The overall input-output relationship is`,
      choices: [
        R`$y[n] = x[n] + 8x[n-3]$`,
        R`$y[n] = x[n] - 8x[n-3]$`,
        R`$y[n] = x[n] + 4x[n-2] + 8x[n-3]$`,
        R`$y[n] = 2x[n] + 8x[n-3]$`
      ],
      correct: ["A"],
      steps: [
        { title: "Multiply system functions",
          hint: R`$(1 + 2z^{-1})(1 - 2z^{-1} + 4z^{-2})$; look for cancellation.`,
          work: R`$1 - 2z^{-1} + 4z^{-2} + 2z^{-1} - 4z^{-2} + 8z^{-3} = 1 + 8z^{-3}$.` },
        { title: "Read the filter",
          hint: R`Sum of cubes: $1 + a^3 = (1 + a)(1 - a + a^2)$ with $a = 2z^{-1}$.`,
          work: R`$y[n] = x[n] + 8x[n-3]$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L22-3a", variantOf: "L22-3",
      question: R`$x[\cdot]$ is periodic with period $L = 4$: $x[0] = 1$, $x[1] = -2$, $x[2] = 3$, $x[3] = 0$, repeating. It is the input to $$y[n] = x[n] + 2x[n-1] + x[n-2] + 3x[n-4].$$ The output at $n = 17$ is`,
      choices: [R`$-6$`, R`$-9$`, R`$6$`, R`$-2$`],
      correct: ["A"],
      steps: [
        { title: "Reduce the time index",
          hint: R`The output is periodic with period $4$.`,
          work: R`$y[17] = y[1]$.` },
        { title: "Merge terms",
          hint: R`$x[n-4] = x[n]$.`,
          work: R`$y[n] = 4x[n] + 2x[n-1] + x[n-2]$.` },
        { title: "Evaluate",
          hint: R`$x[-1] = x[3] = 0$.`,
          work: R`$y[1] = 4(-2) + 2(1) + 0 = -6$.` }
      ],
      answer: R`<b>A</b>: $\;-6$.`
    },

    {
      id: "L22-3b", variantOf: "L22-3",
      question: R`$x[\cdot]$ is periodic with period $L = 3$: $x[0] = 2$, $x[1] = -1$, $x[2] = 1$, repeating. It is the input to $$y[n] = x[n] - x[n-1] + 2x[n-3] + x[n-5].$$ The output at $n = 20$ is`,
      choices: [R`$4$`, R`$6$`, R`$-2$`, R`$3$`],
      correct: ["B"],
      steps: [
        { title: "Reduce the indices",
          hint: R`$20 \bmod 3$; and $x[n-3] = x[n]$, $x[n-5] = x[n-2]$.`,
          work: R`$y[20] = y[2]$ and $y[n] = 3x[n] - x[n-1] + x[n-2]$.` },
        { title: "Evaluate",
          hint: R`At $n = 2$.`,
          work: R`$y[2] = 3(1) - (-1) + 2 = 6$.` }
      ],
      answer: R`<b>B</b>: $\;6$.`
    },

    {
      id: "L22-4a", variantOf: "L22-4",
      question: R`$x[\cdot]$ is periodic with period $L = 4$ and $\mathbf{s} = x[0:3]$. If $\mathbf{c} = \mathbf{s} \circledast [\,3\ \ 2\ \ 1\ \ 1\,]^T$ equals the first output period $y[0:3]$ of an FIR filter driven by $x$, which (one or more) could be the filter's $\mathbf{b}$?`,
      choices: [
        R`$[\,3\ \ 2\ \ 1\ \ 1\,]^T$`,
        R`$[\,2\ \ 2\ \ 1\ \ 1\ \ 1\,]^T$`,
        R`$[\,3\ \ 1\ \ 1\ \ 1\ \ 0\ \ 1\,]^T$`,
        R`$[\,3\ \ 2\ \ 1\ \ 1\ \ 1\,]^T$`
      ],
      multi: true,
      correct: ["A", "B", "C"],
      steps: [
        { title: "Fold modulo 4",
          hint: R`Add $b[m + 4i]$ onto index $m$.`,
          work: R`A: $[3\ 2\ 1\ 1]$ ✓ &nbsp; B: $[2{+}1\ 2\ 1\ 1] = [3\ 2\ 1\ 1]$ ✓<br>
                  C: $[3{+}0\ 1{+}1\ 1\ 1] = [3\ 2\ 1\ 1]$ ✓ &nbsp; D: $[3{+}1\ 2\ 1\ 1] = [4\ 2\ 1\ 1]$ ✗` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>C</b>.`
    },

    {
      id: "L22-4b", variantOf: "L22-4",
      question: R`$x[\cdot]$ is periodic with period $L = 3$ and $\mathbf{s} = x[0:2]$. If $\mathbf{c} = \mathbf{s} \circledast [\,2\ \ 0\ \ 1\,]^T$ equals the first output period of an FIR filter driven by $x$, which (one or more) could be the filter's $\mathbf{b}$?`,
      choices: [
        R`$[\,2\ \ 0\ \ 1\,]^T$`,
        R`$[\,1\ \ 0\ \ 1\ \ 1\,]^T$`,
        R`$[\,1\ \ 0\ \ 0\ \ 1\ \ 1\ \ 1\,]^T$`,
        R`$[\,2\ \ 0\ \ 1\ \ 0\ \ 1\,]^T$`
      ],
      multi: true,
      correct: ["A", "B"],
      steps: [
        { title: "Fold modulo 3",
          hint: R`Indices $3, 4, 5$ wrap onto $0, 1, 2$.`,
          work: R`A: $[2\ 0\ 1]$ ✓ &nbsp; B: $[1{+}1\ 0\ 1] = [2\ 0\ 1]$ ✓<br>
                  C: $[1{+}1\ 0{+}1\ 0{+}1] = [2\ 1\ 1]$ ✗ &nbsp; D: $[2{+}0\ 0{+}1\ 1] = [2\ 1\ 1]$ ✗` }
      ],
      answer: R`<b>A</b> and <b>B</b>.`
    },

    {
      id: "L22-5a", variantOf: "L22-5",
      question: R`You know an FIR filter's $H(e^{j\omega})$ only at multiples of $\omega = \pi/10$. For which (one or more) inputs can you determine the output?`,
      choices: [
        R`$x[n] = \cos(\pi n/4)$ for all $n$`,
        R`an arbitrary periodic sequence of period $L = 5$`,
        R`an arbitrary periodic sequence of period $L = 8$`,
        R`an arbitrary periodic sequence of period $L = 20$`
      ],
      multi: true,
      correct: ["B", "D"],
      steps: [
        { title: "The known grid",
          hint: R`$\pi m/10 = 2\pi m/20$.`,
          work: R`We know $H$ at the 20-point DFT frequencies. A periodic input of period $L$ needs $H$ at multiples of $2\pi/L$: on the grid iff $L$ divides $20$.` },
        { title: "Test each",
          hint: R`Is $\pi/4$ a multiple of $\pi/10$? Does $L$ divide $20$?`,
          work: R`A ✗ ($\pi/4 = 2.5\pi/10$) &nbsp; B ✓ &nbsp; C ✗ &nbsp; D ✓` }
      ],
      answer: R`<b>B</b> and <b>D</b>.`
    },

    {
      id: "L22-5b", variantOf: "L22-5",
      question: R`You know an FIR filter's $H(e^{j\omega})$ only at multiples of $\omega = \pi/6$. For which (one or more) inputs can you determine the output?`,
      choices: [
        R`$x[n] = \cos(\pi n/3)$ for all $n$`,
        R`$x[n] = (-1)^n$ for all $n$`,
        R`an arbitrary periodic sequence of period $L = 8$`,
        R`an arbitrary periodic sequence of period $L = 6$`
      ],
      multi: true,
      correct: ["A", "B", "D"],
      steps: [
        { title: "The known grid",
          hint: R`$\pi m/6 = 2\pi m/12$.`,
          work: R`The 12-point DFT frequencies. Period $L$ works iff $L$ divides $12$.` },
        { title: "Test each",
          hint: R`$(-1)^n = \cos(\pi n)$.`,
          work: R`A ✓ ($\pi/3 = 2\pi/6$) &nbsp; B ✓ ($\pi = 6\pi/6$) &nbsp; C ✗ ($8 \nmid 12$) &nbsp; D ✓` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>D</b>.`
    }

  ]);
})();

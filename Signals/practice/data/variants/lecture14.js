/* Lecture 14: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  var X8 = R`$$\mathbf{x} = [\,a\ \ b\ \ c\ \ d\ \ e\ \ f\ \ g\ \ h\,]^T$$`;
  ENES222.addQuestions(14, [

    {
      id: "L14-1a", variantOf: "L14-1",
      question: R`If ` + X8 + R`which vector equals $\mathbf{R}\mathbf{P}^2\mathbf{x}$?`,
      choices: [
        R`$[\,c\ \ b\ \ a\ \ h\ \ g\ \ f\ \ e\ \ d\,]^T$`,
        R`$[\,g\ \ f\ \ e\ \ d\ \ c\ \ b\ \ a\ \ h\,]^T$`,
        R`$[\,a\ \ h\ \ g\ \ f\ \ e\ \ d\ \ c\ \ b\,]^T$`,
        R`$[\,g\ \ h\ \ a\ \ b\ \ c\ \ d\ \ e\ \ f\,]^T$`
      ],
      correct: ["B"],
      steps: [
        { title: "Right to left: shift first",
          hint: R`$\mathbf{P}$ moves entries down one place, wrapping around.`,
          work: R`$\mathbf{P}^2\mathbf{x} = [\,g\ \ h\ \ a\ \ b\ \ c\ \ d\ \ e\ \ f\,]^T$.` },
        { title: "Then reverse",
          hint: R`Circular reversal keeps entry $0$ and flips the rest.`,
          work: R`$\mathbf{R}\mathbf{P}^2\mathbf{x} = [\,g\ \ f\ \ e\ \ d\ \ c\ \ b\ \ a\ \ h\,]^T$. Choice A is $\mathbf{P}^2\mathbf{R}\mathbf{x}$: the order matters.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L14-1b", variantOf: "L14-1",
      question: R`If ` + X8 + R`which vector equals $\mathbf{P}^{-1}\mathbf{R}\mathbf{x}$?`,
      choices: [
        R`$[\,b\ \ a\ \ h\ \ g\ \ f\ \ e\ \ d\ \ c\,]^T$`,
        R`$[\,a\ \ h\ \ g\ \ f\ \ e\ \ d\ \ c\ \ b\,]^T$`,
        R`$[\,h\ \ g\ \ f\ \ e\ \ d\ \ c\ \ b\ \ a\,]^T$`,
        R`$[\,h\ \ a\ \ b\ \ c\ \ d\ \ e\ \ f\ \ g\,]^T$`
      ],
      correct: ["C"],
      steps: [
        { title: "Reverse",
          hint: R`Keep $a$ in place, flip the rest.`,
          work: R`$\mathbf{R}\mathbf{x} = [\,a\ \ h\ \ g\ \ f\ \ e\ \ d\ \ c\ \ b\,]^T$.` },
        { title: "Shift up by one",
          hint: R`$\mathbf{P}^{-1}$ moves entries toward lower $n$: $(\mathbf{P}^{-1}\mathbf{y})[n] = y[n+1]$.`,
          work: R`$[\,h\ \ g\ \ f\ \ e\ \ d\ \ c\ \ b\ \ a\,]^T$: the ordinary (non-circular) reversal. Choice A is $\mathbf{PRx}$, shifting the wrong way.` }
      ],
      answer: R`<b>C</b>.`
    },

    {
      id: "L14-2a", variantOf: "L14-2",
      question: R`If ` + X8 + R`and $\mathbf{y} = [\,a\ \ jb\ \ -c\ \ -jd\ \ e\ \ jf\ \ -g\ \ -jh\,]^T$, which (one or more) of the following are true? ($\mathbf{F}$ multiplies entry $n$ by $W^n$, $W = e^{j2\pi/8}$.)`,
      choices: [R`$\mathbf{y} = \mathbf{F}\mathbf{x}$`, R`$\mathbf{y} = \mathbf{F}^2\mathbf{x}$`, R`$\mathbf{y} = \mathbf{F}^{-2}\mathbf{x}$`, R`$\mathbf{y} = \mathbf{F}^{-6}\mathbf{x}$`],
      multi: true,
      correct: ["B", "D"],
      steps: [
        { title: "Find the multiplier",
          hint: R`Compare entry by entry: $y[n] = (?)^n x[n]$.`,
          work: R`$1, j, -1, -j, \dots = j^n$, so $y[n] = j^n x[n]$.` },
        { title: "Write it with W",
          hint: R`$W = e^{j\pi/4}$. Which power is $j = e^{j\pi/2}$? Remember $\mathbf{F}^8 = \mathbf{I}$.`,
          work: R`$j = W^2$, so $\mathbf{y} = \mathbf{F}^2\mathbf{x}$ ✓, and $\mathbf{F}^{-6} = \mathbf{F}^{-6+8} = \mathbf{F}^2$ ✓. $\mathbf{F}^{-2}$ would give $(-j)^n$ ✗.` }
      ],
      answer: R`<b>B</b> and <b>D</b>.`
    },

    {
      id: "L14-2b", variantOf: "L14-2",
      question: R`If $\mathbf{x} = [\,a\ \ b\ \ c\ \ d\ \ e\ \ f\,]^T$ and $\mathbf{y} = [\,a\ \ -b\ \ c\ \ -d\ \ e\ \ -f\,]^T$ (length $N = 6$), which (one or more) of the following are true?`,
      choices: [R`$\mathbf{y} = \mathbf{F}\mathbf{x}$`, R`$\mathbf{y} = \mathbf{F}^3\mathbf{x}$`, R`$\mathbf{y} = \mathbf{F}^{-3}\mathbf{x}$`, R`$\mathbf{y} = \mathbf{F}^6\mathbf{x}$`],
      multi: true,
      correct: ["B", "C"],
      steps: [
        { title: "Find the multiplier",
          hint: R`$y[n] = (-1)^n x[n]$. With $N = 6$, $W = e^{j\pi/3}$. Which power is $-1$?`,
          work: R`$-1 = e^{j\pi} = W^3$, so $\mathbf{y} = \mathbf{F}^3\mathbf{x}$ ✓.` },
        { title: "Equivalent powers",
          hint: R`$\mathbf{F}^6 = \mathbf{I}$ for $N = 6$.`,
          work: R`$\mathbf{F}^{-3} = \mathbf{F}^{3}$ ✓ (since $W^{-3} = -1$ too). $\mathbf{F}^6 = \mathbf{I}$ gives $\mathbf{x}$ ✗.` }
      ],
      answer: R`<b>B</b> and <b>C</b>.`
    },

    {
      id: "L14-3a", variantOf: "L14-3",
      question: R`If ` + X8 + R`and $\mathbf{y} = [\,a\ \ 0\ \ 0\ \ 0\ \ e\ \ 0\ \ 0\ \ 0\,]^T$, then`,
      choices: [
        R`$\mathbf{y} = (\mathbf{x} + \mathbf{F}^4\mathbf{x})/2$`,
        R`$\mathbf{y} = (\mathbf{x} + \mathbf{F}^2\mathbf{x} + \mathbf{F}^4\mathbf{x} + \mathbf{F}^6\mathbf{x})/4$`,
        R`$\mathbf{y} = (\mathbf{F}^2\mathbf{x} + \mathbf{F}^{-2}\mathbf{x})/2$`,
        R`$\mathbf{y} = (\mathbf{x} + \mathbf{F}^2\mathbf{x})/2$`
      ],
      correct: ["B"],
      steps: [
        { title: "The mask needed",
          hint: R`We need a factor that is $1$ when $n$ is a multiple of $4$ and $0$ otherwise.`,
          work: R`$\dfrac{1 + j^n + (-1)^n + (-j)^n}{4}$ is a geometric sum of the 4th roots of unity: it equals $1$ when $4 \mid n$ and $0$ otherwise.` },
        { title: "Match the operators",
          hint: R`$\mathbf{F}^2 \to j^n$, $\mathbf{F}^4 \to (-1)^n$, $\mathbf{F}^6 \to (-j)^n$.`,
          work: R`So $\mathbf{y} = (\mathbf{x} + \mathbf{F}^2\mathbf{x} + \mathbf{F}^4\mathbf{x} + \mathbf{F}^6\mathbf{x})/4$. Choice A keeps every second entry; C gives $\cos(\pi n/2)x[n]$, which keeps $-c$ and $-g$.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L14-3b", variantOf: "L14-3",
      question: R`If ` + X8 + R`and $\mathbf{y} = [\,a\ \ 0\ \ -c\ \ 0\ \ e\ \ 0\ \ -g\ \ 0\,]^T$, then`,
      choices: [
        R`$\mathbf{y} = (\mathbf{F}^2\mathbf{x} + \mathbf{F}^{-2}\mathbf{x})/2$`,
        R`$\mathbf{y} = (\mathbf{F}^2\mathbf{x} - \mathbf{F}^{-2}\mathbf{x})/2$`,
        R`$\mathbf{y} = (\mathbf{x} + \mathbf{F}^4\mathbf{x})/2$`,
        R`$\mathbf{y} = (\mathbf{F}^4\mathbf{x} - \mathbf{x})/2$`
      ],
      correct: ["A"],
      steps: [
        { title: "Find the multiplier",
          hint: R`The multiplier is $1, 0, -1, 0, 1, 0, -1, 0$. Which cosine is that?`,
          work: R`$\cos(\pi n/2)$.` },
        { title: "Inverse Euler",
          hint: R`$\cos\theta = (e^{j\theta} + e^{-j\theta})/2$, and $e^{j\pi n/2} = W^{2n}$.`,
          work: R`$\cos(\pi n/2) = (W^{2n} + W^{-2n})/2$, so $\mathbf{y} = (\mathbf{F}^2\mathbf{x} + \mathbf{F}^{-2}\mathbf{x})/2$. Choice C keeps the even entries without the sign flips.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L14-4a", variantOf: "L14-4",
      question: R`If $\mathbf{x}$ has length $N = 24$, then $\mathbf{y} = (\mathbf{F}^4 - \mathbf{F}^{-4})\mathbf{x}$ is also given by`,
      choices: [
        R`$y[n] = 2j\,x[n]\sin(\pi n/3)$`,
        R`$y[n] = 2\,x[n]\sin(\pi n/3)$`,
        R`$y[n] = 2\,x[n]\cos(\pi n/3)$`,
        R`$y[n] = 2j\,x[n]\sin(\pi n/6)$`
      ],
      correct: ["A"],
      steps: [
        { title: "Inverse Euler for sine",
          hint: R`$e^{j\theta} - e^{-j\theta} = 2j\sin\theta$.`,
          work: R`$y[n] = (W^{4n} - W^{-4n})x[n] = 2j\sin\left(\dfrac{2\pi\cdot4n}{24}\right)x[n]$.` },
        { title: "Simplify",
          hint: R`$2\pi\cdot4/24 = ?$`,
          work: R`$y[n] = 2j\,x[n]\sin(\pi n/3)$. B forgets the factor $j$; D halves the frequency.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L14-4b", variantOf: "L14-4",
      question: R`If $\mathbf{x}$ has length $N = 20$, then $\mathbf{y} = \tfrac12(\mathbf{F}^5 + \mathbf{F}^{-5})\mathbf{x}$ is also given by`,
      choices: [
        R`$y[n] = x[n]\cos(\pi n/2)$`,
        R`$y[n] = 2x[n]\cos(\pi n/2)$`,
        R`$y[n] = x[n]\cos(\pi n/4)$`,
        R`$y[n] = x[n]\cos(\pi n/10)$`
      ],
      correct: ["A"],
      steps: [
        { title: "Inverse Euler",
          hint: R`$(W^{5n} + W^{-5n})/2 = \cos(2\pi\cdot5n/N)$.`,
          work: R`$\dfrac{2\pi\cdot5}{20} = \dfrac{\pi}{2}$, so $y[n] = x[n]\cos(\pi n/2)$. The $\tfrac12$ cancels the $2$ from Euler, ruling out B.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L14-5a", variantOf: "L14-5",
      question: R`If $\mathbf{x} = [\,2\ \ 1 + j\ \ 3j\ \ 4\,]^T$ and $\mathbf{y} = [\,2\ \ 1 - j\ \ -3j\ \ 4\,]^T$, the DFTs are related by`,
      choices: [R`$\mathbf{Y} = \mathbf{R}\mathbf{X}$`, R`$\mathbf{Y} = \mathbf{X}^{*}$`, R`$\mathbf{Y} = \mathbf{R}\mathbf{X}^{*}$`, R`$\mathbf{Y} = -\mathbf{X}^{*}$`],
      correct: ["C"],
      steps: [
        { title: "Time-domain relationship",
          hint: R`Compare $\mathbf{y}$ with $\mathbf{x}$ entry by entry: is it reversed, conjugated, or both?`,
          work: R`Same order, every entry conjugated: $\mathbf{y} = \mathbf{x}^{*}$.` },
        { title: "DFT 3",
          hint: R`$\sum_n x^{*}[n]W^{-kn} = \left(\sum_n x[n]W^{kn}\right)^{*}$.`,
          work: R`$Y[k] = X[-k]^{*}$, i.e. $\mathbf{Y} = \mathbf{R}\mathbf{X}^{*}$. (Choice B would need both conjugation and reversal in time.)` }
      ],
      answer: R`<b>C</b>.`
    },

    {
      id: "L14-5b", variantOf: "L14-5",
      question: R`If $\mathbf{x} = [\,2\ \ 1 + j\ \ 3j\ \ 4\,]^T$ and $\mathbf{y} = [\,2\ \ 4\ \ 3j\ \ 1 + j\,]^T$, the DFTs are related by`,
      choices: [R`$\mathbf{Y} = \mathbf{R}\mathbf{X}$`, R`$\mathbf{Y} = \mathbf{X}^{*}$`, R`$\mathbf{Y} = \mathbf{R}\mathbf{X}^{*}$`, R`$\mathbf{Y} = \mathbf{P}\mathbf{X}$`],
      correct: ["A"],
      steps: [
        { title: "Time-domain relationship",
          hint: R`Entry $0$ stays; are the others flipped?`,
          work: R`$\mathbf{y} = \mathbf{R}\mathbf{x}$ (no conjugation).` },
        { title: "DFT 4",
          hint: R`Substitute $m = -n$ in $\sum_n x[-n]W^{-kn}$.`,
          work: R`$Y[k] = \sum_m x[m]W^{km} = X[-k]$, so $\mathbf{Y} = \mathbf{R}\mathbf{X}$. Since $\mathbf{x}$ is complex, $X[-k] \ne X[k]^{*}$ in general, so B and C are wrong.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L14-6a", variantOf: "L14-6",
      question: R`If $\mathbf{x} = [\,2\ \ 1 + j\ \ 3j\ \ 4\,]^T$ and $\mathbf{s} = [\,0\ \ 1\ \ 3\ \ 0\,]^T$, the DFTs $\mathbf{X}$ and $\mathbf{S}$ are related by`,
      choices: [
        R`$\mathbf{S} = (\mathbf{X} - \mathbf{R}\mathbf{X}^{*})/(2j)$`,
        R`$\mathbf{S} = (\mathbf{X} - \mathbf{X}^{*})/(2j)$`,
        R`$\mathbf{S} = (\mathbf{X} + \mathbf{R}\mathbf{X}^{*})/2$`,
        R`$\mathbf{S} = (\mathbf{X} - \mathbf{R}\mathbf{X}^{*})/2$`
      ],
      correct: ["A"],
      steps: [
        { title: "Express s in terms of x",
          hint: R`Compare $\mathbf{s}$ with the real and imaginary parts of $\mathbf{x}$.`,
          work: R`$\mathbf{s} = \operatorname{Im}\{\mathbf{x}\} = \dfrac{\mathbf{x} - \mathbf{x}^{*}}{2j}$.` },
        { title: "Transform term by term",
          hint: R`$\mathbf{x}^{*} \leftrightarrow \mathbf{R}\mathbf{X}^{*}$.`,
          work: R`$\mathbf{S} = \dfrac{\mathbf{X} - \mathbf{R}\mathbf{X}^{*}}{2j}$. Choice C is the DFT of $\operatorname{Re}\{\mathbf{x}\}$; B forgets the reversal.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L14-6b", variantOf: "L14-6",
      question: R`If $\mathbf{x} = [\,4\ \ 1\ \ 2\ \ 3\,]^T$ (real) and $\mathbf{s} = [\,4\ \ 2\ \ 2\ \ 2\,]^T$, which (one or more) of the following are true?`,
      choices: [
        R`$\mathbf{S} = (\mathbf{X} + \mathbf{R}\mathbf{X})/2$`,
        R`$\mathbf{S} = (\mathbf{X} + \mathbf{X}^{*})/2$`,
        R`$\mathbf{S} = (\mathbf{X} + \mathbf{R}\mathbf{X}^{*})/2$`,
        R`$\mathbf{S} = \mathbf{X}^{*}$`
      ],
      multi: true,
      correct: ["A", "B"],
      steps: [
        { title: "Express s in terms of x",
          hint: R`Compute $\mathbf{R}\mathbf{x}$ and average it with $\mathbf{x}$.`,
          work: R`$\mathbf{R}\mathbf{x} = [\,4\ \ 3\ \ 2\ \ 1\,]^T$ and $(\mathbf{x} + \mathbf{R}\mathbf{x})/2 = [\,4\ \ 2\ \ 2\ \ 2\,]^T = \mathbf{s}$: the circularly even part.` },
        { title: "Transform",
          hint: R`$\mathbf{Rx} \leftrightarrow \mathbf{RX}$. For real $\mathbf{x}$, how are $\mathbf{RX}$ and $\mathbf{X}^{*}$ related?`,
          work: R`$\mathbf{S} = (\mathbf{X} + \mathbf{RX})/2$ ✓. For real $\mathbf{x}$, $\mathbf{RX} = \mathbf{X}^{*}$, so B ✓ ($\mathbf{S} = \operatorname{Re}\{\mathbf{X}\}$). C equals $(\mathbf{X} + \mathbf{X})/2 = \mathbf{X}$ ✗; D ✗.` }
      ],
      answer: R`<b>A</b> and <b>B</b>.`
    }

  ]);
})();

/* Lecture 15: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  var PAIR8 = R`$$[\,a\ \ b\ \ c\ \ d\ \ e\ \ f\ \ g\ \ h\,]^T \;\overset{\text{DFT}}{\longleftrightarrow}\; [\,A\ \ B\ \ C\ \ D\ \ E\ \ F\ \ G\ \ H\,]^T,$$`;
  var PAIR6 = R`$$[\,a\ \ b\ \ c\ \ d\ \ e\ \ f\,]^T \;\overset{\text{DFT}}{\longleftrightarrow}\; [\,A\ \ B\ \ C\ \ D\ \ E\ \ F\,]^T,$$`;
  ENES222.addQuestions(15, [

    {
      id: "L15-1a", variantOf: "L15-1",
      difficulty: 2,
      question: R`If ` + PAIR8 + R`then the DFT of $[\,a\ \ -b\ \ c\ \ -d\ \ e\ \ -f\ \ g\ \ -h\,]^T$ is`,
      choices: [
        R`$[\,A\ \ -B\ \ C\ \ -D\ \ E\ \ -F\ \ G\ \ -H\,]^T$`,
        R`$[\,E\ \ F\ \ G\ \ H\ \ A\ \ B\ \ C\ \ D\,]^T$`,
        R`$[\,E\ \ D\ \ C\ \ B\ \ A\ \ H\ \ G\ \ F\,]^T$`,
        R`$[\,-A\ \ B\ \ -C\ \ D\ \ -E\ \ F\ \ -G\ \ H\,]^T$`
      ],
      correct: ["B"],
      steps: [
        { title: "Name the operation",
          hint: R`Negating odd-indexed entries multiplies by $(-1)^n$. Which power of $W = e^{j2\pi/8}$ is $-1$?`,
          work: R`$(-1)^n = W^{4n}$: modulation by $\mathbf{F}^4$.` },
        { title: "Modulation ↔ circular shift",
          hint: R`$\mathbf{F}^m\mathbf{x} \leftrightarrow X[k - m]$.`,
          work: R`The spectrum shifts circularly by $4$: $V[k] = X[k-4]$, giving $[\,E\ F\ G\ H\ A\ B\ C\ D\,]^T$. Check $V[0]$: the sum of the new vector, $a - b + c - \dots$, equals $X[4] = E$ ✓` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L15-1b", variantOf: "L15-1",
      question: R`If ` + PAIR8 + R`then the DFT of $[\,e\ \ f\ \ g\ \ h\ \ a\ \ b\ \ c\ \ d\,]^T$ is`,
      choices: [
        R`$[\,E\ \ F\ \ G\ \ H\ \ A\ \ B\ \ C\ \ D\,]^T$`,
        R`$[\,A\ \ -B\ \ C\ \ -D\ \ E\ \ -F\ \ G\ \ -H\,]^T$`,
        R`$[\,A\ \ H\ \ G\ \ F\ \ E\ \ D\ \ C\ \ B\,]^T$`,
        R`$[\,E\ \ -F\ \ G\ \ -H\ \ A\ \ -B\ \ C\ \ -D\,]^T$`
      ],
      correct: ["B"],
      steps: [
        { title: "Name the operation",
          hint: R`Is the new vector a circular shift of $\mathbf{x}$? By how much?`,
          work: R`It is $\mathbf{P}^4\mathbf{x}$ (equally $\mathbf{P}^{-4}\mathbf{x}$): a circular shift by half the length.` },
        { title: "Shift ↔ modulation",
          hint: R`$\mathbf{P}^m\mathbf{x} \leftrightarrow W^{-mk}X[k]$. What is $W^{-4k}$?`,
          work: R`$W^{-4k} = e^{-j\pi k} = (-1)^k$, so the DFT is $[\,A\ -B\ C\ -D\ E\ -F\ G\ -H\,]^T$: the dual of question a.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L15-2a", variantOf: "L15-2",
      question: R`If ` + PAIR6 + R`which vector $\mathbf{x}$ has DFT $\mathbf{X} = [\,2A\ \ B\ \ -C\ \ -2D\ \ -E\ \ F\,]^T$?`,
      choices: [
        R`$[\,b + f\ \ c + a\ \ d + b\ \ e + c\ \ f + d\ \ a + e\,]^T$`,
        R`$[\,e + c\ \ f + d\ \ a + e\ \ b + f\ \ c + a\ \ d + b\,]^T$`,
        R`$[\,2a\ \ b\ \ -c\ \ -2d\ \ -e\ \ f\,]^T$`,
        R`$[\,a + b\ \ b + c\ \ c + d\ \ d + e\ \ e + f\ \ f + a\,]^T$`
      ],
      correct: ["A"],
      steps: [
        { title: "Recognise the multiplier",
          hint: R`The multiplier is $[\,2\ \ 1\ \ -1\ \ -2\ \ -1\ \ 1\,]$. Compare with $2\cos(2\pi k/6)$.`,
          work: R`$2\cos(2\pi k/6) = W^{k} + W^{-k}$ with $W = e^{j2\pi/6}$: exactly $[\,2, 1, -1, -2, -1, 1\,]$.` },
        { title: "Back to time",
          hint: R`$W^{k}X[k] \leftrightarrow x[n+1]$ and $W^{-k}X[k] \leftrightarrow x[n-1]$.`,
          work: R`$x'[n] = x[n+1] + x[n-1]$: $\;[\,b + f,\ c + a,\ d + b,\ e + c,\ f + d,\ a + e\,]$. Choice B uses a shift of $2$, which goes with $2\cos(4\pi k/6)$ (the original question).` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L15-2b", variantOf: "L15-2",
      question: R`If ` + PAIR6 + R`which vector $\mathbf{x}$ has DFT $\mathbf{X} = [\,0\ \ 2B\ \ 0\ \ 2D\ \ 0\ \ 2F\,]^T$?`,
      choices: [
        R`$[\,a + d\ \ b + e\ \ c + f\ \ d + a\ \ e + b\ \ f + c\,]^T$`,
        R`$[\,0\ \ 2b\ \ 0\ \ 2d\ \ 0\ \ 2f\,]^T$`,
        R`$[\,a - d\ \ b - e\ \ c - f\ \ d - a\ \ e - b\ \ f - c\,]^T$`,
        R`$[\,a - b\ \ b - c\ \ c - d\ \ d - e\ \ e - f\ \ f - a\,]^T$`
      ],
      correct: ["C"],
      steps: [
        { title: "Recognise the multiplier",
          hint: R`The multiplier is $[\,0\ 2\ 0\ 2\ 0\ 2\,] = 1 - (-1)^k$. Which power of $W$ is $(-1)^k$?`,
          work: R`$(-1)^k = W^{-3k}$ for $N = 6$, so the multiplier is $1 - W^{-3k}$.` },
        { title: "Back to time",
          hint: R`$W^{-3k}X[k] \leftrightarrow x[n-3]$.`,
          work: R`$x'[n] = x[n] - x[n-3]$: $[\,a - d,\ b - e,\ c - f,\ d - a,\ e - b,\ f - c\,]$. Choice A ($x[n] + x[n-3]$) would keep the even bins instead.` }
      ],
      answer: R`<b>C</b>.`
    },

    {
      id: "L15-3a", variantOf: "L15-3",
      question: R`If $\mathbf{x}$ is a real-valued vector of length $N > 2$, which (one or more) of the following $\mathbf{s}$ have the same magnitude spectrum as $\mathbf{x}$?`,
      choices: [R`$\mathbf{s} = \mathbf{P}^3\mathbf{x}$`, R`$\mathbf{s} = 2\mathbf{x}$`, R`$\mathbf{s} = \mathbf{F}^2\mathbf{x}$`, R`$\mathbf{s} = \mathbf{R}\mathbf{P}\mathbf{x}$`],
      multi: true,
      correct: ["A", "D"],
      steps: [
        { title: "Test A and B",
          hint: R`A delay multiplies each bin by a unit-magnitude factor. Scaling multiplies every bin by 2.`,
          work: R`A. $S[k] = W^{-3k}X[k]$, $|S[k]| = |X[k]|$ ✓<br>
                  B. $|S[k]| = 2|X[k]|$ ✗` },
        { title: "Test C and D",
          hint: R`Modulation moves bins. For D, use $|X[-k]| = |X[k]|$ (real $\mathbf{x}$).`,
          work: R`C. $S[k] = X[k-2]$: shifted ✗<br>
                  D. $S[k] = W^{k}X[-k]$, so $|S[k]| = |X[-k]| = |X[k]|$ ✓` }
      ],
      answer: R`<b>A</b> and <b>D</b>.`
    },

    {
      id: "L15-3b", variantOf: "L15-3",
      question: R`If $\mathbf{x}$ is a <em>complex</em>-valued vector of length $N > 2$, which (one or more) of the following $\mathbf{s}$ are guaranteed to have the same magnitude spectrum as $\mathbf{x}$?`,
      choices: [R`$\mathbf{s} = \mathbf{R}\mathbf{x}$`, R`$\mathbf{s} = \mathbf{P}\mathbf{x}$`, R`$\mathbf{s} = (\mathbf{R}\mathbf{x})^{*}$`, R`$\mathbf{s} = \mathbf{x}^{*}$`],
      multi: true,
      correct: ["B", "C"],
      steps: [
        { title: "What changes for complex x",
          hint: R`For complex $\mathbf{x}$ there is no conjugate symmetry: $|X[-k]|$ need not equal $|X[k]|$.`,
          work: R`Any operation that reverses the spectrum can now change the magnitude at a given $k$.` },
        { title: "Test each",
          hint: R`Write $S[k]$ for each.`,
          work: R`A. $X[-k]$ ✗ (reversed)<br>
                  B. $W^{-k}X[k]$ ✓<br>
                  C. $X[k]^{*}$ ✓ (DFT of $(\mathbf{Rx})^{*}$)<br>
                  D. $X[-k]^{*}$ ✗ (reversed)` }
      ],
      answer: R`<b>B</b> and <b>C</b>.`
    },

    {
      id: "L15-4a", variantOf: "L15-4",
      question: R`A length-16 vector $\mathbf{x}$ has DFT that is nonzero only at $X[1] = X[15] = 3$. If $y[n] = 2x[n]\cos(\pi n/2)$, then $\mathbf{Y}$ is nonzero only at`,
      choices: [
        R`$k = 3, 5, 11, 13$, each equal to $3$`,
        R`$k = 5, 13$, each equal to $3$`,
        R`$k = 3, 5, 11, 13$, each equal to $6$`,
        R`$k = 1, 5, 11, 15$, each equal to $3$`
      ],
      correct: ["A"],
      steps: [
        { title: "Modulation rule",
          hint: R`$2x[n]\cos(\omega_0 n) \leftrightarrow X[k - m] + X[k + m]$ with $\omega_0 = 2\pi m/N$.`,
          work: R`$\pi/2 = 2\pi m/16 \Rightarrow m = 4$: two copies of $\mathbf{X}$, shifted by $\pm4$.` },
        { title: "Place the copies",
          hint: R`Shift bins $1$ and $15$ by $+4$ and by $-4$, mod 16.`,
          work: R`$+4$: $5$ and $19 \equiv 3$. $\;-4$: $-3 \equiv 13$ and $11$. Each copy has value $3$, and no two land on the same bin.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L15-4b", variantOf: "L15-4",
      question: R`A length-16 vector $\mathbf{x}$ is constant, $x[n] = \tfrac12$, so $X[0] = 8$ and all other bins are $0$. If $y[n] = 2x[n]\sin(\pi n/4)$, then`,
      choices: [
        R`$Y[2] = -8j$ and $Y[14] = 8j$, all other bins $0$`,
        R`$Y[2] = 8j$ and $Y[14] = -8j$, all other bins $0$`,
        R`$Y[2] = Y[14] = 8$, all other bins $0$`,
        R`$Y[4] = -8j$ and $Y[12] = 8j$, all other bins $0$`
      ],
      correct: ["A"],
      steps: [
        { title: "Frequency shift",
          hint: R`$\pi/4 = 2\pi m/16$.`,
          work: R`$m = 2$, so the single bin at $k = 0$ is copied to $k = 2$ and $k = -2 \equiv 14$.` },
        { title: "Sine rule",
          hint: R`$2x[n]\sin(\omega_0 n) \leftrightarrow -j\left(X[k-m] - X[k+m]\right)$.`,
          work: R`$Y[2] = -j(X[0] - X[4]) = -8j$ and $Y[14] = -j(X[12] - X[0]) = 8j$. Check: $y[n] = \sin(\pi n/4)$, whose DFT at $k = 2$ is $-jN/2 = -8j$ ✓` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L15-5a", variantOf: "L15-5",
      question: R`A vector $\mathbf{x}$ is real-valued and circularly symmetric ($\mathbf{x} = \mathbf{R}\mathbf{x}$). Which (one or more) of the following are true?`,
      choices: [
        R`$\mathbf{X}$ is real-valued.`,
        R`$X[k] = X[N - k]$ for every $k$.`,
        R`$\mathbf{X}$ is purely imaginary.`,
        R`$x[n] = -x[N - n]$ for every $n$.`
      ],
      multi: true,
      correct: ["A", "B"],
      steps: [
        { title: "Use both properties",
          hint: R`Real ⇒ $X[-k] = X[k]^{*}$. Symmetric ⇒ $X[-k] = X[k]$.`,
          work: R`Together, $X[k] = X[k]^{*}$: real ✓ (A), and even ✓ (B).` },
        { title: "Rule out C and D",
          hint: R`Which signals have purely imaginary DFTs?`,
          work: R`C describes real and odd signals ✗. D is the odd condition, contradicting $\mathbf{x} = \mathbf{Rx}$ (unless $\mathbf{x} = \mathbf{0}$) ✗.` }
      ],
      answer: R`<b>A</b> and <b>B</b>.`
    },

    {
      id: "L15-5b", variantOf: "L15-5",
      question: R`The DFT of a length-4 vector is $\mathbf{X} = [\,1\ \ 2\ \ 0\ \ 0\,]^T$ (real-valued but not even). Which (one or more) of the following are true about $\mathbf{x}$?`,
      choices: [
        R`$\mathbf{x}$ must be real-valued.`,
        R`$x[N - n] = x[n]^{*}$ for every $n$.`,
        R`$x[0]$ is real.`,
        R`$\mathbf{x}$ is circularly symmetric.`
      ],
      multi: true,
      correct: ["B", "C"],
      steps: [
        { title: "Duality of the symmetry rules",
          hint: R`A real spectrum means $\mathbf{X} = \mathbf{X}^{*}$. What does conjugating the spectrum do in time?`,
          work: R`$\mathbf{X}^{*}$ is the DFT of $(\mathbf{Rx})^{*}$, so $\mathbf{X}$ real ⇔ $\mathbf{x} = (\mathbf{Rx})^{*}$, i.e. $x[N-n] = x[n]^{*}$ ✓ (B). At $n = 0$ this gives $x[0] = x[0]^{*}$: real ✓ (C).` },
        { title: "Compute to rule out A and D",
          hint: R`$x[n] = \frac14\sum_k X[k]e^{j2\pi kn/4}$.`,
          work: R`$\mathbf{x} = \tfrac14[\,3\ \ 1 + 2j\ \ -1\ \ 1 - 2j\,]^T$: complex ✗ (A), and $x[1] \ne x[3]$ ✗ (D). $\mathbf{X}$ is not even, so $\mathbf{x}$ cannot be real.` }
      ],
      answer: R`<b>B</b> and <b>C</b>.`
    },

    {
      id: "L15-6a", variantOf: "L15-6",
      question: R`Given $[\,1\ \ 2\ \ 4\ \ 8\,]^T \overset{\text{DFT}}{\longleftrightarrow} [\,15\ \ -3 + 6j\ \ -5\ \ -3 - 6j\,]^T$, which vector is the DFT of $[\,15\ \ -3 + 6j\ \ -5\ \ -3 - 6j\,]^T$?`,
      choices: [R`$[\,4\ \ 8\ \ 16\ \ 32\,]^T$`, R`$[\,4\ \ 32\ \ 16\ \ 8\,]^T$`, R`$[\,1\ \ 8\ \ 4\ \ 2\,]^T$`, R`$[\,32\ \ 16\ \ 8\ \ 4\,]^T$`],
      correct: ["B"],
      steps: [
        { title: "Duality",
          hint: R`$\text{DFT}\{\mathbf{X}\} = N\,\mathbf{R}\mathbf{x}$.`,
          work: R`$\text{DFT}\{\mathbf{X}\}[n] = 4\,x[-n]$.` },
        { title: "Evaluate",
          hint: R`Circular reversal of $[\,1\ 2\ 4\ 8\,]$ keeps $1$ first.`,
          work: R`$\mathbf{R}\mathbf{x} = [\,1\ 8\ 4\ 2\,]$, so the DFT is $[\,4\ \ 32\ \ 16\ \ 8\,]^T$. Check: entry $0$ is $15 - 3 + 6j - 5 - 3 - 6j = 4$ ✓` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L15-6b", variantOf: "L15-6",
      question: R`Given $[\,1\ \ 2\ \ 4\ \ 8\,]^T \overset{\text{DFT}}{\longleftrightarrow} [\,15\ \ -3 + 6j\ \ -5\ \ -3 - 6j\,]^T$, which vector is the DFT of the conjugate spectrum $[\,15\ \ -3 - 6j\ \ -5\ \ -3 + 6j\,]^T$?`,
      choices: [R`$[\,4\ \ 32\ \ 16\ \ 8\,]^T$`, R`$[\,1\ \ 2\ \ 4\ \ 8\,]^T$`, R`$[\,4\ \ 8\ \ 16\ \ 32\,]^T$`, R`$[\,16\ \ 8\ \ 4\ \ 32\,]^T$`],
      correct: ["C"],
      steps: [
        { title: "Conjugate inside the sum",
          hint: R`$\sum_k X[k]^{*}W^{-kn} = \left(\sum_k X[k]W^{kn}\right)^{*}$. What is $\sum_k X[k]W^{kn}$?`,
          work: R`By the synthesis equation, $\sum_k X[k]W^{kn} = N\,x[n]$.` },
        { title: "Evaluate",
          hint: R`$\mathbf{x}$ is real, so conjugating does nothing.`,
          work: R`$\text{DFT}\{\mathbf{X}^{*}\} = N\,\mathbf{x}^{*} = 4[\,1\ 2\ 4\ 8\,] = [\,4\ \ 8\ \ 16\ \ 32\,]^T$. (Equivalently, $\mathbf{X}^{*} = \mathbf{RX}$ for real $\mathbf{x}$, and the extra reversal undoes the one from duality.)` }
      ],
      answer: R`<b>C</b>.`
    }

  ]);
})();

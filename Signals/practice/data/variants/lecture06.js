/* Lecture 6: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(6, [

    {
      id: "L06-1a", variantOf: "L06-1",
      question: R`Which (one or more) of the following frequencies (in Hz) are aliases of $f = 40$ Hz when the sampling rate is $f_s = 300$ samples per second?`,
      choices: [R`$260$`, R`$340$`, R`$600$`, R`$640$`],
      multi: true,
      correct: ["A", "B", "D"],
      steps: [
        { title: "List the two alias families",
          hint: R`Aliases of $f$ are $f + kf_s$ and $-f + kf_s$.`,
          work: R`$$40 + 300k:\ 340,\ 640,\ 940,\dots \qquad -40 + 300k:\ 260,\ 560,\ 860,\dots$$` },
        { title: "Check each choice",
          hint: R`Is $f' - 40$ or $f' + 40$ a multiple of $300$?`,
          work: R`$260$ ✓, $\;340$ ✓, $\;640$ ✓. $\;600$: $560$ and $640$ are not multiples of $300$ ✗ (it is a multiple of $f_s$ itself, an alias of $0$ Hz).` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>D</b>.`
    },

    {
      id: "L06-1b", variantOf: "L06-1",
      question: R`Which (one or more) of the following frequencies (in Hz) are aliases of $f = 125$ Hz when $f_s = 400$ samples per second?`,
      choices: [R`$275$`, R`$325$`, R`$525$`, R`$725$`],
      multi: true,
      correct: ["A", "C"],
      steps: [
        { title: "List the two alias families",
          hint: R`Add and subtract multiples of $400$ to $\pm 125$.`,
          work: R`$$125 + 400k:\ 525,\ 925,\dots \qquad -125 + 400k:\ 275,\ 675,\ 1075,\dots$$` },
        { title: "Check each choice",
          hint: R`Test $f' \mp 125$ for divisibility by $400$.`,
          work: R`$275$ ✓, $\;525$ ✓. $\;325$: $200$, $450$ ✗. $\;725$: $600$, $850$ ✗.` }
      ],
      answer: R`<b>A</b> and <b>C</b>.`
    },

    {
      id: "L06-2a", variantOf: "L06-2",
      question: R`What is the highest sampling rate $f_s$ such that $f$ and $4f$ (both positive) are aliases of each other?`,
      choices: [R`$f_s = f$`, R`$f_s = 3f$`, R`$f_s = 5f$`, R`$f_s = 8f$`],
      correct: ["C"],
      steps: [
        { title: "Alias condition",
          hint: R`$f$ and $f'$ alias when $f' - f = kf_s$ or $f' + f = kf_s$.`,
          work: R`$$4f - f = 3f = kf_s \quad\text{or}\quad 4f + f = 5f = kf_s$$` },
        { title: "Largest rate",
          hint: R`Take $k = 1$ in each family and compare.`,
          work: R`The candidates are $3f$ and $5f$; the largest is $f_s = 5f$. Check: $\omega = 2\pi/5$ and $\omega' = 8\pi/5 \equiv -2\pi/5$, a folded alias ✓` }
      ],
      answer: R`<b>C</b>: $\;f_s = 5f$.`
    },

    {
      id: "L06-2b", variantOf: "L06-2",
      question: R`For which (one or more) of the following sampling rates are $f$ and $5f$ (both positive) aliases of each other?`,
      choices: [R`$f_s = 2f$`, R`$f_s = 3f$`, R`$f_s = 5f$`, R`$f_s = 6f$`],
      multi: true,
      correct: ["A", "B", "D"],
      steps: [
        { title: "Alias condition",
          hint: R`Either $5f - f$ or $5f + f$ must be a multiple of $f_s$.`,
          work: R`$f_s$ must divide $4f$ or $6f$ (an integer number of times).` },
        { title: "Test the choices",
          hint: R`Divide $4f$ and $6f$ by each candidate.`,
          work: R`$2f$: $4f = 2\cdot 2f$ ✓<br>
                  $3f$: $6f = 2\cdot 3f$ ✓<br>
                  $5f$: neither $4f$ nor $6f$ is a multiple ✗<br>
                  $6f$: $6f = 1\cdot 6f$ ✓` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>D</b>.`
    },

    {
      id: "L06-3a", variantOf: "L06-3",
      question: R`The discrete-time sinusoid $x[n] = \cos(0.36\pi n + 0.8)$ is obtained by sampling $x(t)$ at $f_s = 400$ samples/sec. If the frequency $f$ of $x(t)$ lies in $[400, 600]$ Hz, then`,
      choices: [R`$x(t) = \cos(944\pi t + 0.8)$`, R`$x(t) = \cos(944\pi t - 0.8)$`, R`$x(t) = \cos(656\pi t + 0.8)$`, R`$x(t) = \cos(656\pi t - 0.8)$`],
      correct: ["A"],
      steps: [
        { title: "Base frequency and candidates",
          hint: R`$f_0 = \dfrac{\omega}{2\pi}f_s$. Then list $f_0 + 400k$ (same phase) and $-f_0 + 400k$ (flipped phase).`,
          work: R`$f_0 = 0.18 \times 400 = 72$ Hz. Same-phase: $472, 872, \dots$; flipped-phase: $328, 728, \dots$` },
        { title: "Pick the one in the band",
          hint: R`Which candidate is in $[400, 600]$, and which family is it from?`,
          work: R`Only $472$ Hz, from the same-phase family: $x(t) = \cos(2\pi\cdot 472\,t + 0.8) = \cos(944\pi t + 0.8)$.` }
      ],
      answer: R`<b>A</b>: $\;x(t) = \cos(944\pi t + 0.8)$.`
    },

    {
      id: "L06-3b", variantOf: "L06-3",
      question: R`With $x[n] = \cos(0.36\pi n + 0.8)$ and $f_s = 400$ samples/sec as before, suppose instead the frequency of $x(t)$ lies in $[600, 800]$ Hz. Then`,
      choices: [R`$x(t) = \cos(1744\pi t + 0.8)$`, R`$x(t) = \cos(1456\pi t + 0.8)$`, R`$x(t) = \cos(1456\pi t - 0.8)$`, R`$x(t) = \cos(1744\pi t - 0.8)$`],
      correct: ["C"],
      steps: [
        { title: "Candidates",
          hint: R`Reuse the two lists: $72 + 400k$ and $-72 + 400k$.`,
          work: R`Same-phase: $472, 872$; flipped-phase: $328, 728$. Only $728$ Hz lies in $[600, 800]$.` },
        { title: "Phase",
          hint: R`$728 = -72 + 800$ belongs to which family?`,
          work: R`The flipped-phase family, so the phase becomes $-0.8$: $x(t) = \cos(1456\pi t - 0.8)$.` }
      ],
      answer: R`<b>C</b>: $\;x(t) = \cos(1456\pi t - 0.8)$.`
    },

    {
      id: "L06-4a", variantOf: "L06-4",
      question: R`$x[n] = \cos(0.6\pi n - 1.2)$ is obtained by sampling $x(t)$ at $f_s = 1000$ samples/sec. If the frequency of $x(t)$ lies in $[1000, 1500]$ Hz, then`,
      choices: [R`$x(t) = \cos(2600\pi t + 1.2)$`, R`$x(t) = \cos(2600\pi t - 1.2)$`, R`$x(t) = \cos(3400\pi t + 1.2)$`, R`$x(t) = \cos(1400\pi t + 1.2)$`],
      correct: ["B"],
      steps: [
        { title: "Base frequency and candidates",
          hint: R`$f_0 = 0.3 \times 1000$.`,
          work: R`$f_0 = 300$ Hz. Same-phase: $1300, 2300$; flipped-phase: $700, 1700$.` },
        { title: "Pick the one in the band",
          hint: R`Which is in $[1000, 1500]$?`,
          work: R`$1300$ Hz, same-phase family: $x(t) = \cos(2600\pi t - 1.2)$.` }
      ],
      answer: R`<b>B</b>: $\;x(t) = \cos(2600\pi t - 1.2)$.`
    },

    {
      id: "L06-4b", variantOf: "L06-4",
      question: R`With $x[n] = \cos(0.6\pi n - 1.2)$ and $f_s = 1000$ samples/sec, suppose the frequency of $x(t)$ lies in $[1500, 2000]$ Hz. Then`,
      choices: [R`$x(t) = \cos(3400\pi t - 1.2)$`, R`$x(t) = \cos(2600\pi t + 1.2)$`, R`$x(t) = \cos(4600\pi t - 1.2)$`, R`$x(t) = \cos(3400\pi t + 1.2)$`],
      correct: ["D"],
      steps: [
        { title: "Candidates",
          hint: R`Same two lists as before.`,
          work: R`Only $1700 = -300 + 2000$ Hz lies in $[1500, 2000]$.` },
        { title: "Phase",
          hint: R`Folded alias ⇒ phase sign?`,
          work: R`It is a folded alias, so the phase flips to $+1.2$: $x(t) = \cos(3400\pi t + 1.2)$. Choice A has the right frequency but the wrong phase.` }
      ],
      answer: R`<b>D</b>: $\;x(t) = \cos(3400\pi t + 1.2)$.`
    },

    {
      id: "L06-5a", variantOf: "L06-5",
      question: R`Which (if any) of the following continuous-time signals produce $$x[n] = 5\cos(0.4\pi n)$$ when $f_s = 20$ samples/sec?`,
      choices: [
        R`$x(t) = 2\cos(8\pi t) + 3\cos(72\pi t)$`,
        R`$x(t) = 5\cos(48\pi t)$`,
        R`$x(t) = 4\cos(8\pi t) + \cos(28\pi t)$`,
        R`$x(t) = 5\cos(12\pi t)$`
      ],
      multi: true,
      correct: ["A", "B"],
      steps: [
        { title: "Sample each component",
          hint: R`A component at $f$ Hz becomes $\omega = 2\pi f/20$, reduced mod $2\pi$. Sampling is linear.`,
          work: R`Target: $\omega = 0.4\pi$ ($f_0 = 4$ Hz), amplitude $5$.` },
        { title: "Test A and B",
          hint: R`$f = 36$ Hz and $f = 24$ Hz: what do they reduce to?`,
          work: R`A. $4$ Hz → $0.4\pi$; $36$ Hz → $3.6\pi \equiv -0.4\pi$ → $3\cos(0.4\pi n)$. Sum $5\cos(0.4\pi n)$ ✓<br>
                  B. $24$ Hz → $2.4\pi \equiv 0.4\pi$ ✓` },
        { title: "Test C and D",
          hint: R`$f = 14$ Hz and $f = 6$ Hz?`,
          work: R`C. $14$ Hz → $1.4\pi \equiv -0.6\pi$: a different frequency ✗<br>
                  D. $6$ Hz → $0.6\pi$ ✗` }
      ],
      answer: R`<b>A</b> and <b>B</b>.`
    },

    {
      id: "L06-5b", variantOf: "L06-5",
      question: R`Which (if any) of the following continuous-time signals produce $$x[n] = 4\cos(0.5\pi n + 1)$$ when $f_s = 100$ samples/sec?`,
      choices: [
        R`$x(t) = 4\cos(50\pi t + 1)$`,
        R`$x(t) = 4\cos(150\pi t - 1)$`,
        R`$x(t) = 4\cos(150\pi t + 1)$`,
        R`$x(t) = 2\cos(250\pi t + 1) + 2\cos(50\pi t + 1)$`
      ],
      multi: true,
      correct: ["A", "B", "D"],
      steps: [
        { title: "Frequencies after sampling",
          hint: R`$\omega = 2\pi f/100$. List $f$ for each component first.`,
          work: R`$25$ Hz → $0.5\pi$; $\;75$ Hz → $1.5\pi \equiv -0.5\pi$; $\;125$ Hz → $2.5\pi \equiv 0.5\pi$.` },
        { title: "Track the phase",
          hint: R`A folded alias ($-0.5\pi$) flips the phase sign.`,
          work: R`A ✓ directly.<br>
                  B. $4\cos(-0.5\pi n - 1) = 4\cos(0.5\pi n + 1)$ ✓<br>
                  C. $4\cos(-0.5\pi n + 1) = 4\cos(0.5\pi n - 1)$ ✗ wrong phase<br>
                  D. $2\cos(0.5\pi n + 1) + 2\cos(0.5\pi n + 1)$ ✓` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>D</b>.`
    },

    {
      id: "L06-6a", variantOf: "L06-6",
      question: R`An analog signal is a sum of sinusoids with frequencies anywhere in $[300, 450]$ Hz. For which (one or more) sampling rates is aliasing avoided?`,
      choices: [R`$f_s = 1000$`, R`$f_s = 800$`, R`$f_s = 500$`, R`$f_s = 350$`],
      multi: true,
      correct: ["A", "C"],
      steps: [
        { title: "What aliasing needs",
          hint: R`Two band frequencies $f, f'$ alias if $f - f' = kf_s$ ($k \ne 0$) or $f + f' = kf_s$. What ranges do the differences and sums cover?`,
          work: R`Differences: $(0, 150]$. Sums: $[600, 900]$. Aliasing is avoided when $f_s > 150$ and no multiple of $f_s$ lands in $[600, 900]$.` },
        { title: "Test each rate",
          hint: R`List the multiples of each $f_s$ near $[600, 900]$.`,
          work: R`$1000$: $1000 > 900$ ✓<br>
                  $800$: $800 \in [600, 900]$ ✗<br>
                  $500$: $500 < 600$ and $1000 > 900$ ✓<br>
                  $350$: $700 \in [600, 900]$ ✗` },
        { title: "Interpret",
          hint: R`Is $500$ below the Nyquist rate $2f_{\max} = 900$?`,
          work: R`Yes. $500$ Hz works because the band is narrow and sits between multiples of $f_s/2$ (bandpass sampling). At $f_s = 500$, $300$–$450$ Hz map to $\omega = 1.2\pi$–$1.8\pi$, which fold to distinct frequencies in $[0.2\pi, 0.8\pi]$: folded, but with no collisions.` }
      ],
      answer: R`<b>A</b> and <b>C</b>.`
    },

    {
      id: "L06-6b", variantOf: "L06-6",
      question: R`An analog signal is a sum of sinusoids with frequencies anywhere in $[200, 300]$ Hz. If sampled at rate $f_s$, aliasing will be avoided provided`,
      choices: [R`$f_s = 600$`, R`$f_s = 500$`, R`$f_s = 700$`, R`$f_s = 250$`],
      correct: ["C"],
      steps: [
        { title: "Ranges of differences and sums",
          hint: R`Compute the smallest and largest $f - f'$ and $f + f'$.`,
          work: R`Differences: $(0, 100]$. Sums: $[400, 600]$.` },
        { title: "Test each rate",
          hint: R`A rate fails if one of its multiples lies in $[400, 600]$.`,
          work: R`$600$: in $[400, 600]$ ✗ (300 Hz folds onto itself at $\omega = \pi$)<br>
                  $500$ ✗<br>
                  $700$: above $600$ ✓<br>
                  $250$: $2 \times 250 = 500$ ✗` }
      ],
      answer: R`<b>C</b>: $\;f_s = 700$, above the Nyquist rate $2 \times 300 = 600$.`
    }

  ]);
})();

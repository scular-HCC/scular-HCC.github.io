/* Lecture 17: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  var PAD = R`$$\mathbf{x} = [\,a\ \ b\ \ c\ \ 0\ \ 0\ \ 0\ \ 0\ \ 0\ \ 0\ \ 0\ \ 0\ \ 0\,]^T \;\overset{\text{DFT}}{\longleftrightarrow}\; [\,X_0\ \ X_1\ \cdots\ X_{11}\,]^T,$$`;
  ENES222.addQuestions(17, [

    {
      id: "L17-1a", variantOf: "L17-1",
      question: R`If ` + PAD + R`then the DFT of $[\,a\ \ b\ \ c\ \ 0\ \ 0\ \ 0\,]^T$ is`,
      choices: [
        R`$[\,X_0\ \ X_1\ \ X_2\ \ X_3\ \ X_4\ \ X_5\,]^T$`,
        R`$[\,X_0\ \ X_2\ \ X_4\ \ X_6\ \ X_8\ \ X_{10}\,]^T$`,
        R`$[\,X_0\ \ X_{10}\ \ X_8\ \ X_6\ \ X_4\ \ X_2\,]^T$`,
        R`$[\,X_0\ \ X_6\ \ X_0\ \ X_6\ \ X_0\ \ X_6\,]^T$`
      ],
      correct: ["B"],
      steps: [
        { title: "Same data, coarser grid",
          hint: R`Both DFTs sample the same function $a + be^{-j\omega} + ce^{-j2\omega}$. At which frequencies?`,
          work: R`The 12-point DFT samples $\omega = 2\pi k/12$; the 6-point DFT samples $\omega = 2\pi m/6 = 2\pi(2m)/12$.` },
        { title: "Match the bins",
          hint: R`$U[m] = X[2m]$.`,
          work: R`$[\,X_0\ X_2\ X_4\ X_6\ X_8\ X_{10}\,]^T$: every second bin.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L17-1b", variantOf: "L17-1",
      question: R`If ` + PAD + R`then the DFT of $[\,a\ \ 0\ \ 0\ \ 0\ \ c\ \ b\,]^T$ is`,
      choices: [
        R`$[\,X_0\ \ X_2\ \ X_4\ \ X_6\ \ X_8\ \ X_{10}\,]^T$`,
        R`$[\,X_0\ \ X_{10}\ \ X_8\ \ X_6\ \ X_4\ \ X_2\,]^T$`,
        R`$[\,X_0\ \ X_5\ \ X_4\ \ X_3\ \ X_2\ \ X_1\,]^T$`,
        R`$[\,X_0\ \ 0\ \ X_4\ \ 0\ \ X_8\ \ 0\,]^T$`
      ],
      correct: ["B"],
      steps: [
        { title: "Write the 6-point DFT",
          hint: R`$c$ sits at $n = 4$ and $b$ at $n = 5$. Rewrite $e^{-j2\pi(5)m/6}$ and $e^{-j2\pi(4)m/6}$ with positive exponents.`,
          work: R`$$U[m] = a + c\,e^{-j2\pi 4m/6} + b\,e^{-j2\pi 5m/6} = a + b\,e^{j2\pi m/6} + c\,e^{j4\pi m/6}$$` },
        { title: "Match with X",
          hint: R`$X[k] = a + b\,e^{-j2\pi k/12} + c\,e^{-j4\pi k/12}$. Try $k = -2m$.`,
          work: R`$X[-2m] = a + b\,e^{j2\pi m/6} + c\,e^{j4\pi m/6} = U[m]$ ✓. So $U = [\,X_0\ X_{10}\ X_8\ X_6\ X_4\ X_2\,]^T$: the new vector is a circular reversal, which reverses the spectrum.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L17-2a", variantOf: "L17-2",
      question: R`Let <code>x = rand(5,1); DFT1 = fft(x,10); DFT2 = fft(x,24);</code> What is the smallest $N$ such that <code>fft(x,N)</code> contains DFT1 and DFT2 as subvectors?`,
      choices: [R`$34$`, R`$60$`, R`$120$`, R`$240$`],
      correct: ["C"],
      steps: [
        { title: "When do the bins line up?",
          hint: R`The $M$-point DFT appears inside the $N$-point DFT iff $M \mid N$.`,
          work: R`Need $10 \mid N$ and $24 \mid N$.` },
        { title: "Least common multiple",
          hint: R`$10 = 2\cdot5$, $24 = 2^3\cdot3$.`,
          work: R`$N = 2^3\cdot3\cdot5 = 120$. Then DFT1 sits at every 12th bin and DFT2 at every 5th. $240 = 10\times24$ also works but is not the smallest.` }
      ],
      answer: R`<b>C</b>: $\;N = 120$.`
    },

    {
      id: "L17-2b", variantOf: "L17-2",
      question: R`Let <code>x = rand(4,1)</code>. What is the smallest $N$ such that <code>fft(x,N)</code> contains <code>fft(x,6)</code>, <code>fft(x,9)</code> and <code>fft(x,15)</code> as subvectors?`,
      choices: [R`$30$`, R`$45$`, R`$90$`, R`$810$`],
      correct: ["C"],
      steps: [
        { title: "Divisibility",
          hint: R`$N$ must be a multiple of all three lengths.`,
          work: R`$6 = 2\cdot3$, $9 = 3^2$, $15 = 3\cdot5$.` },
        { title: "Least common multiple",
          hint: R`Take the highest power of each prime.`,
          work: R`$N = 2\cdot3^2\cdot5 = 90$. ($30$ misses the factor $9$; $45$ misses the factor $2$; $810 = 6\cdot9\cdot15$ is not the smallest.)` }
      ],
      answer: R`<b>C</b>: $\;N = 90$.`
    },

    {
      id: "L17-3a", variantOf: "L17-3",
      question: R`$s(t) = a\cos(30\pi t + 0.4) + b\cos(80\pi t - 1.1)$ is sampled at $f_s = 200$ samples/sec, and the DFT of $s[0:L-1]$ is computed. What is the smallest $L > 4$ such that the DFT has exactly four nonzero entries?`,
      choices: [R`$20$`, R`$80$`, R`$40$`, R`$200$`],
      correct: ["C"],
      steps: [
        { title: "Discrete frequencies",
          hint: R`$\omega = 2\pi f/f_s$ with $f_1 = 15$, $f_2 = 40$ Hz.`,
          work: R`$\omega_1 = 2\pi(15)/200 = 3\pi/20$, $\;\omega_2 = 2\pi(40)/200 = 2\pi/5$.` },
        { title: "Condition on L",
          hint: R`Each must equal $2\pi k/L$ with integer $k$.`,
          work: R`$k_1 = 3L/40 \Rightarrow 40 \mid L$; $\;k_2 = L/5 \Rightarrow 5 \mid L$. Smallest: $L = 40$ (bins $3, 37, 8, 32$).` }
      ],
      answer: R`<b>C</b>: $\;L = 40$.`
    },

    {
      id: "L17-3b", variantOf: "L17-3",
      question: R`$s(t) = a\cos(20\pi t + 0.3) + b\cos(90\pi t - 0.6)$ is sampled at $f_s = 120$ samples/sec, and the DFT of $s[0:L-1]$ is computed. What is the smallest $L > 4$ such that the DFT has exactly four nonzero entries?`,
      choices: [R`$12$`, R`$24$`, R`$48$`, R`$120$`],
      correct: ["B"],
      steps: [
        { title: "Discrete frequencies",
          hint: R`$f_1 = 10$ Hz, $f_2 = 45$ Hz.`,
          work: R`$\omega_1 = \pi/6$, $\;\omega_2 = 2\pi(45)/120 = 3\pi/4$.` },
        { title: "Condition on L",
          hint: R`$k_1 = L/12$, $\;k_2 = 3L/8$.`,
          work: R`$12 \mid L$ and $8 \mid L$ (since $\gcd(3, 8) = 1$): $L = \operatorname{lcm}(12, 8) = 24$.` }
      ],
      answer: R`<b>B</b>: $\;L = 24$.`
    },

    {
      id: "L17-4a", variantOf: "L17-4",
      question: R`A signal $s(t)$ is a DC offset plus two sinusoids. It is sampled at $f_s = 100$ samples/s and the DFT of $s[0:19]$ is nonzero only at $$S[0] = 30, \quad S[3] = 25e^{j1.2}, \quad S[7] = 10e^{-j0.4}$$ and their conjugate partners $S[17]$, $S[13]$. Then $s(t) =$`,
      choices: [
        R`$1.5 + 2.5\cos(30\pi t + 1.2) + \cos(70\pi t - 0.4)$`,
        R`$30 + 25\cos(30\pi t + 1.2) + 10\cos(70\pi t - 0.4)$`,
        R`$1.5 + 2.5\cos(15\pi t + 1.2) + \cos(35\pi t - 0.4)$`,
        R`$1.5 + 1.25\cos(30\pi t + 1.2) + 0.5\cos(70\pi t - 0.4)$`
      ],
      correct: ["A"],
      steps: [
        { title: "Bins to frequencies",
          hint: R`$f = kf_s/N$.`,
          work: R`$k = 3$: $f = 15$ Hz ($30\pi$ rad/s); $\;k = 7$: $f = 35$ Hz ($70\pi$ rad/s).` },
        { title: "Amplitudes and DC",
          hint: R`Amplitude $= 2|S[k]|/N$; DC $= S[0]/N$.`,
          work: R`DC $= 30/20 = 1.5$; $\;A_1 = 50/20 = 2.5$; $\;A_2 = 20/20 = 1$. Phases are read directly: $1.2$ and $-0.4$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L17-4b", variantOf: "L17-4",
      question: R`A signal $s(t)$ is sampled at $f_s = 64$ samples/s and the DFT of $s[0:15]$ is nonzero only at $$S[0] = -8, \quad S[2] = 16e^{-j\pi/2}, \quad S[14] = 16e^{j\pi/2}.$$ Then $s(t) =$`,
      choices: [
        R`$-0.5 + 2\sin(16\pi t)$`,
        R`$0.5 + 2\sin(16\pi t)$`,
        R`$-0.5 + 2\cos(16\pi t)$`,
        R`$-0.5 + 2\sin(8\pi t)$`
      ],
      correct: ["A"],
      steps: [
        { title: "DC and frequency",
          hint: R`DC $= S[0]/N$; $f = kf_s/N$.`,
          work: R`DC $= -8/16 = -0.5$; $\;f = 2(64)/16 = 8$ Hz, i.e. $16\pi$ rad/s.` },
        { title: "Amplitude and phase",
          hint: R`$A = 2|S[2]|/N$; a phase of $-\pi/2$ turns cosine into sine.`,
          work: R`$A = 32/16 = 2$, $\;\phi = -\pi/2$: $\;2\cos(16\pi t - \pi/2) = 2\sin(16\pi t)$. B ignores the sign of $S[0]$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L17-5a", variantOf: "L17-5",
      question: R`A noisy sinusoid with $f < f_s/2$ is sampled at $f_s = 200$/s and a 400-point DFT is computed. Its magnitude has two clear peaks, at $k = 60$ and $k = 340$. The most likely value of $f$ is`,
      choices: [R`$15$ Hz`, R`$30$ Hz`, R`$60$ Hz`, R`$170$ Hz`],
      correct: ["B"],
      steps: [
        { title: "Which peak?",
          hint: R`A real sinusoid gives a pair at $k$ and $N - k$. Use the one below $N/2$.`,
          work: R`$340 = 400 - 60$, so the pair is $k = 60$ and its mirror.` },
        { title: "Convert",
          hint: R`$f = kf_s/N$.`,
          work: R`$f = 60 \times 200/400 = 30$ Hz. (C reads $k$ as hertz; D converts the mirror peak.)` }
      ],
      answer: R`<b>B</b>: $\;30$ Hz.`
    },

    {
      id: "L17-5b", variantOf: "L17-5",
      question: R`A noisy sinusoid is sampled at $f_s = 1000$/s. The DFT magnitude, plotted against normalized frequency $\omega/2\pi \in [0, 1)$, has peaks near $0.12$ and $0.88$. The most likely value of $f$ is`,
      choices: [R`$60$ Hz`, R`$120$ Hz`, R`$240$ Hz`, R`$880$ Hz`],
      correct: ["B"],
      steps: [
        { title: "Read the axis",
          hint: R`The two peaks are mirror images about $0.5$.`,
          work: R`The positive-frequency peak is at $\omega_0/2\pi \approx 0.12$.` },
        { title: "Convert",
          hint: R`$f = (\omega/2\pi)\,f_s$.`,
          work: R`$f \approx 0.12 \times 1000 = 120$ Hz. A assumes the axis spans $[0, \pi]$.` }
      ],
      answer: R`<b>B</b>: $\;120$ Hz.`
    },

    {
      id: "L17-6a", variantOf: "L17-6",
      question: R`A complex sinusoid $e^{j\omega_0 n}$, $n = 0:L-1$, is zero-padded to length $N \gg L$ and its DFT magnitude is plotted against $\omega/2\pi \in [0, 1)$. A single main lobe is centred at $0.35$, with smaller side lobes on both sides. The most likely $\omega_0$ is`,
      choices: [R`$0.35\pi$`, R`$0.7\pi$`, R`$0.65\pi$`, R`$1.3\pi$`],
      correct: ["B"],
      steps: [
        { title: "One lobe means a complex exponential",
          hint: R`Why is there no mirror image?`,
          work: R`$e^{j\omega_0 n}$ has a single frequency, so the Dirichlet kernel has one main lobe centred on $\omega_0$.` },
        { title: "Convert",
          hint: R`$\omega_0 = 2\pi \times (\text{axis value})$.`,
          work: R`$\omega_0 = 2\pi(0.35) = 0.7\pi$. Choice A misreads the axis as spanning $[0, \pi]$.` }
      ],
      answer: R`<b>B</b>: $\;0.7\pi$.`
    },

    {
      id: "L17-6b", variantOf: "L17-6",
      question: R`A <em>real</em> sinusoid $\cos(\omega_0 n)$, $n = 0:L-1$, is zero-padded to length $N \gg L$ and its DFT magnitude is plotted against $\omega/2\pi \in [0, 1)$. Two main lobes appear, centred at $0.1$ and $0.9$. The most likely $\omega_0$ is`,
      choices: [R`$0.1\pi$`, R`$0.2\pi$`, R`$0.9\pi$`, R`$1.8\pi$`],
      correct: ["B"],
      steps: [
        { title: "Two lobes",
          hint: R`$\cos(\omega_0 n) = \frac12 e^{j\omega_0 n} + \frac12 e^{-j\omega_0 n}$.`,
          work: R`One lobe at $\omega_0$ and one at $-\omega_0 \equiv 2\pi - \omega_0$: $0.1$ and $0.9$ on the axis.` },
        { title: "Convert",
          hint: R`Use the lobe below $0.5$.`,
          work: R`$\omega_0 = 2\pi(0.1) = 0.2\pi$. ($1.8\pi \equiv -0.2\pi$ is the same cosine, but not the principal value offered as the frequency.)` }
      ],
      answer: R`<b>B</b>: $\;0.2\pi$.`
    }

  ]);
})();

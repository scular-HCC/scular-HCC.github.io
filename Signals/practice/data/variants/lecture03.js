/* Lecture 3: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(3, [

    {
      id: "L03-1a", variantOf: "L03-1",
      question: R`If $\angle z = 2\pi/9$, for which (one or more) of the following choices of $n$ is $z^n$ real-valued?`,
      choices: [R`$n = 18$`, R`$n = 6$`, R`$n = 27$`, R`$n = 12$`],
      multi: true,
      correct: ["A", "C"],
      steps: [
        { title: "The rule for powers",
          hint: R`What is $\angle(z^n)$? When is a nonzero complex number real?`,
          work: R`$\angle(z^n) = n\angle z = 2n\pi/9$. The power is real when this is a multiple of $\pi$.` },
        { title: "Find which n work",
          hint: R`$2n/9$ must be an integer. Do $2$ and $9$ share a factor?`,
          work: R`$2n/9 \in \mathbb{Z} \iff 9 \mid n$ (since $\gcd(2, 9) = 1$). So $n = 18$ ✓ and $n = 27$ ✓; $6$ and $12$ are not multiples of $9$ ✗.` }
      ],
      answer: R`<b>A</b> and <b>C</b>.`
    },

    {
      id: "L03-1b", variantOf: "L03-1",
      question: R`If $\angle z = \pi/10$, for which (one or more) of the following choices of $n$ is $z^n$ <em>purely imaginary</em>?`,
      choices: [R`$n = 5$`, R`$n = 10$`, R`$n = 15$`, R`$n = 20$`],
      multi: true,
      correct: ["A", "C"],
      steps: [
        { title: "Condition on the angle",
          hint: R`Purely imaginary means the angle is $\pi/2$ plus a multiple of $\pi$.`,
          work: R`$$\frac{n\pi}{10} = \frac{\pi}{2} + m\pi \iff n = 5 + 10m$$ i.e. $n$ is an odd multiple of $5$.` },
        { title: "Test the choices",
          hint: R`Which choices are odd multiples of 5? What happens for even multiples?`,
          work: R`$n = 5$: angle $\pi/2$ ✓. $\;n = 15$: angle $3\pi/2$ ✓.<br>
                  $n = 10$ and $n = 20$ give angles $\pi$ and $2\pi$: real, not imaginary ✗.` }
      ],
      answer: R`<b>A</b> and <b>C</b>.`
    },

    {
      id: "L03-2a", variantOf: "L03-2",
      question: R`Four points lie on a circle of radius $3$: $$z_k = 3e^{j(\pi/4 + k\pi/2)}, \qquad k = 0, 1, 2, 3.$$ Each of them satisfies`,
      choices: [R`$z^4 = 81$`, R`$z^4 = -81$`, R`$z^2 = 9j$`, R`$z^2 = -9j$`],
      correct: ["B"],
      steps: [
        { title: "Powers in polar form",
          hint: R`$z = re^{j\theta} \Rightarrow z^n = r^n e^{jn\theta}$. Four equally spaced points suggest $n = 4$.`,
          work: R`$$z_k^4 = 3^4 e^{j(\pi + 2k\pi)} = 81 e^{j\pi} = -81$$ for every $k$.` },
        { title: "Why the square fails",
          hint: R`Compute $z_k^2$ for $k = 0$ and $k = 1$.`,
          work: R`$z_k^2 = 9e^{j(\pi/2 + k\pi)}$ alternates between $9j$ and $-9j$, so neither C nor D holds for every point. A would need angles that are multiples of $\pi/2$, without the $\pi/4$ offset.` }
      ],
      answer: R`<b>B</b>: $\;z^4 = -81$.`
    },

    {
      id: "L03-2b", variantOf: "L03-2",
      question: R`Which (one or more) of the following are cube roots of $8j$, i.e. satisfy $z^3 = 8j$?`,
      choices: [R`$\sqrt3 + j$`, R`$-\sqrt3 + j$`, R`$-2j$`, R`$2j$`],
      multi: true,
      correct: ["A", "B", "C"],
      steps: [
        { title: "Write 8j in polar form",
          hint: R`Modulus and angle of $8j$?`,
          work: R`$8j = 8e^{j\pi/2}$, and also $8e^{j(\pi/2 + 2k\pi)}$ for any integer $k$.` },
        { title: "Take the cube roots",
          hint: R`Cube root of the modulus; divide the angle (with its $2k\pi$) by 3.`,
          work: R`$$z_k = 2e^{j(\pi/6 + 2k\pi/3)}: \quad \text{angles } \frac{\pi}{6},\ \frac{5\pi}{6},\ \frac{3\pi}{2}$$
                  $2e^{j\pi/6} = \sqrt3 + j$, $\;2e^{j5\pi/6} = -\sqrt3 + j$, $\;2e^{j3\pi/2} = -2j$.` },
        { title: "Check D",
          hint: R`Compute $(2j)^3$ directly.`,
          work: R`$(2j)^3 = 8j^3 = -8j \ne 8j$ ✗, while $(-2j)^3 = -8j^3 = 8j$ ✓.` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>C</b>.`
    },

    {
      id: "L03-3a", variantOf: "L03-3",
      question: R`The complex number $$z = e^{j\pi/4} + e^{-j\pi/4} - j\left(e^{j\pi/4} - e^{-j\pi/4}\right)$$ also equals`,
      choices: [R`$0$`, R`$\sqrt2$`, R`$2\sqrt2$`, R`$2\sqrt2\,j$`],
      correct: ["C"],
      steps: [
        { title: "Inverse Euler relations",
          hint: R`$e^{j\theta} + e^{-j\theta} = ?$ and $e^{j\theta} - e^{-j\theta} = ?$`,
          work: R`$e^{j\pi/4} + e^{-j\pi/4} = 2\cos\frac{\pi}{4} = \sqrt2$ and $e^{j\pi/4} - e^{-j\pi/4} = 2j\sin\frac{\pi}{4} = j\sqrt2$.` },
        { title: "Combine",
          hint: R`The second group is multiplied by $-j$.`,
          work: R`$$z = \sqrt2 - j(j\sqrt2) = \sqrt2 + \sqrt2 = 2\sqrt2$$` }
      ],
      answer: R`<b>C</b>: $\;2\sqrt2$.`
    },

    {
      id: "L03-3b", variantOf: "L03-3",
      question: R`The complex number $$z = \frac{e^{j2\pi/3} - e^{-j2\pi/3}}{2j} + \frac{e^{j\pi} + e^{-j\pi}}{2}$$ also equals`,
      choices: [R`$\sqrt3/2 + 1$`, R`$\sqrt3/2 - 1$`, R`$-3/2$`, R`$j\sqrt3/2 - 1$`],
      correct: ["B"],
      steps: [
        { title: "Recognise sine and cosine",
          hint: R`Each fraction is exactly one of the inverse Euler formulas.`,
          work: R`$$\frac{e^{j\theta} - e^{-j\theta}}{2j} = \sin\theta, \qquad \frac{e^{j\theta} + e^{-j\theta}}{2} = \cos\theta$$` },
        { title: "Evaluate",
          hint: R`$\sin(2\pi/3)$ and $\cos\pi$?`,
          work: R`$$z = \sin\frac{2\pi}{3} + \cos\pi = \frac{\sqrt3}{2} - 1$$ The result is real: the $2j$ in the denominator cancels the $j$ in $2j\sin\theta$.` }
      ],
      answer: R`<b>B</b>: $\;\sqrt3/2 - 1$.`
    },

    {
      id: "L03-4a", variantOf: "L03-4",
      question: R`The sinusoid $x(t) = 3\cos(\Omega t + \phi)$ reaches its maximum value $3$ at $t = 0.1$ s and next at $t = 0.5$ s, with a minimum at $t = 0.3$ s in between. Which value of $\phi$ is correct?`,
      choices: [R`$0$`, R`$\pi$`, R`$\pi/2$`, R`$-\pi/2$`],
      correct: ["D"],
      steps: [
        { title: "Period and frequency",
          hint: R`Successive maxima are one period apart.`,
          work: R`$$T = 0.5 - 0.1 = 0.4\text{ s}, \qquad \Omega = \frac{2\pi}{T} = 5\pi\text{ rad/s}$$` },
        { title: "Solve for the phase",
          hint: R`At a maximum the total argument $\Omega t + \phi$ is a multiple of $2\pi$.`,
          work: R`$$5\pi(0.1) + \phi = 2k\pi \Rightarrow \phi = -\frac{\pi}{2} + 2k\pi \Rightarrow \phi = -\frac{\pi}{2}$$` },
        { title: "Check",
          hint: R`Evaluate $x(0.3)$.`,
          work: R`$x(t) = 3\cos(5\pi t - \pi/2) = 3\sin(5\pi t)$, and $x(0.3) = 3\sin(1.5\pi) = -3$ ✓ (minimum).` }
      ],
      answer: R`<b>D</b>: $\;\phi = -\pi/2$.`
    },

    {
      id: "L03-4b", variantOf: "L03-4",
      question: R`The sinusoid $x(t) = 4\cos(\Omega t + \phi)$ reaches its minimum value $-4$ at $t = 0.05$ s and next at $t = 0.25$ s. Which value of $\phi$ is correct?`,
      choices: [R`$0$`, R`$\pi$`, R`$\pi/2$`, R`$-\pi/2$`],
      correct: ["C"],
      steps: [
        { title: "Period and frequency",
          hint: R`Successive minima are one period apart.`,
          work: R`$$T = 0.25 - 0.05 = 0.2\text{ s}, \qquad \Omega = 10\pi\text{ rad/s}$$` },
        { title: "Solve for the phase",
          hint: R`At a minimum the argument is $\pi$ plus a multiple of $2\pi$.`,
          work: R`$$10\pi(0.05) + \phi = \pi + 2k\pi \Rightarrow \frac{\pi}{2} + \phi = \pi + 2k\pi \Rightarrow \phi = \frac{\pi}{2}$$` },
        { title: "Check",
          hint: R`Rewrite $x(t)$ with a sine and evaluate at $t = 0.05$.`,
          work: R`$x(t) = 4\cos(10\pi t + \pi/2) = -4\sin(10\pi t)$, so $x(0.05) = -4\sin(\pi/2) = -4$ ✓.` }
      ],
      answer: R`<b>C</b>: $\;\phi = \pi/2$.`
    },

    {
      id: "L03-5a", variantOf: "L03-5",
      question: R`$x(t) = A\cos(\Omega t + \phi)$ is such that $x(t) \ge 2$ for one third of each period; it takes $0.05$ seconds for the value of the sinusoid to drop from $2$ to $0$; and $x(0) = 2$ with $x'(0) < 0$. Determine $A$, $\Omega$ and $\phi$.`,
      steps: [
        { title: "Amplitude",
          hint: R`With $\theta = \Omega t + \phi$, $\cos\theta \ge 2/A$ on an interval of width $2\cos^{-1}(2/A)$. Set that equal to one third of $2\pi$.`,
          work: R`$$2\cos^{-1}\!\left(\frac{2}{A}\right) = \frac{2\pi}{3} \Rightarrow \frac{2}{A} = \cos\frac{\pi}{3} = \frac12 \Rightarrow A = 4$$` },
        { title: "Frequency",
          hint: R`On the falling edge, at what phase is $x = 2$? At what phase is $x = 0$?`,
          work: R`$x = 2$ at $\theta = \pi/3$ and $x = 0$ at $\theta = \pi/2$: $\Delta\theta = \pi/6$ in $0.05$ s, so
                  $$\Omega = \frac{\pi/6}{0.05} = \frac{10\pi}{3}\text{ rad/s}$$` },
        { title: "Phase",
          hint: R`$4\cos\phi = 2$ has two solutions; use the sign of $x'(0) = -A\Omega\sin\phi$.`,
          work: R`$\cos\phi = 1/2 \Rightarrow \phi = \pm\pi/3$. $\;x'(0) < 0 \Rightarrow \sin\phi > 0 \Rightarrow \phi = \pi/3$.` }
      ],
      answer: R`$A = 4$, $\;\Omega = \dfrac{10\pi}{3}$ rad/s ($f = 5/3$ Hz), $\;\phi = \dfrac{\pi}{3}$.`
    },

    {
      id: "L03-5b", variantOf: "L03-5",
      question: R`$x(t) = A\cos(\Omega t + \phi)$ is such that $x(t) \ge 5$ for one quarter of each period; it takes $0.01$ seconds for the value of the sinusoid to drop from $5$ to $0$; and $x(0) = -5$ with $x'(0) < 0$. Determine $A$, $\Omega$ and $\phi$.`,
      steps: [
        { title: "Amplitude",
          hint: R`The interval where $\cos\theta \ge 5/A$ has width $2\cos^{-1}(5/A)$; set it to $2\pi/4$.`,
          work: R`$$\cos^{-1}\!\left(\frac{5}{A}\right) = \frac{\pi}{4} \Rightarrow \frac{5}{A} = \frac{\sqrt2}{2} \Rightarrow A = 5\sqrt2$$` },
        { title: "Frequency",
          hint: R`$x = 5$ on the falling edge at $\theta = \pi/4$; $x = 0$ at $\theta = \pi/2$.`,
          work: R`$\Delta\theta = \pi/4$ in $0.01$ s: $\;\Omega = \dfrac{\pi/4}{0.01} = 25\pi$ rad/s.` },
        { title: "Phase",
          hint: R`Solve $5\sqrt2\cos\phi = -5$, then use the sign of $\sin\phi$.`,
          work: R`$\cos\phi = -1/\sqrt2 \Rightarrow \phi = \pm 3\pi/4$. $\;x'(0) = -A\Omega\sin\phi < 0 \Rightarrow \sin\phi > 0 \Rightarrow \phi = 3\pi/4$.` }
      ],
      answer: R`$A = 5\sqrt2$, $\;\Omega = 25\pi$ rad/s ($f = 12.5$ Hz), $\;\phi = \dfrac{3\pi}{4}$.`
    }

  ]);
})();

/*
 * Lecture 1: practice variants (two per worksheet question).
 * Each sets variantOf to the original's id and inherits its ref, slide, topic and difficulty.
 * Same format as data/lecture01.js.
 */
(function () {
  var R = String.raw;
  ENES222.addQuestions(1, [

    {
      id: "L01-1a", variantOf: "L01-1",
      question: R`The complex number $z = -1 + j\sqrt{3}$. Its modulus and angle are given by`,
      choices: [
        R`$|z| = 2$ and $\angle z = -\pi/3$`,
        R`$|z| = 2$ and $\angle z = 2\pi/3$`,
        R`$|z| = 4$ and $\angle z = 2\pi/3$`,
        R`$|z| = 2$ and $\angle z = \pi/3$`
      ],
      correct: ["B"],
      steps: [
        { title: "Modulus",
          hint: R`Use $|z| = \sqrt{x^2 + y^2}$ with $x = -1$, $y = \sqrt3$.`,
          work: R`$$|z| = \sqrt{(-1)^2 + (\sqrt3)^2} = \sqrt{1 + 3} = 2$$` },
        { title: "Quadrant and reference angle",
          hint: R`$x < 0$ and $y > 0$: which quadrant? The reference angle is $\tan^{-1}(|y|/|x|)$.`,
          work: R`$z$ is in the second quadrant. The reference angle is $\tan^{-1}(\sqrt3/1) = \pi/3$.` },
        { title: "Angle",
          hint: R`In the second quadrant the angle is $\pi$ minus the reference angle. A calculator's $\tan^{-1}(y/x)$ would give $-\pi/3$: why is that wrong?`,
          work: R`$$\angle z = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$$
                  $\tan^{-1}(\sqrt3/(-1)) = -\pi/3$ points into the fourth quadrant, the opposite direction, so choice A is the trap.` }
      ],
      answer: R`<b>B</b>: $\;|z| = 2$ and $\angle z = 2\pi/3$.`
    },

    {
      id: "L01-1b", variantOf: "L01-1",
      question: R`The complex number $z = -3 - 3j$. Its modulus and angle are given by`,
      choices: [
        R`$|z| = 18$ and $\angle z = -3\pi/4$`,
        R`$|z| = 3\sqrt2$ and $\angle z = \pi/4$`,
        R`$|z| = 3\sqrt2$ and $\angle z = 3\pi/4$`,
        R`$|z| = 3\sqrt2$ and $\angle z = -3\pi/4$`
      ],
      correct: ["D"],
      steps: [
        { title: "Modulus",
          hint: R`Square both parts, add, then take the square root. Don't forget the square root.`,
          work: R`$$|z| = \sqrt{(-3)^2 + (-3)^2} = \sqrt{18} = 3\sqrt2$$` },
        { title: "Angle",
          hint: R`Both parts are negative: which quadrant? $|x| = |y|$ puts $z$ on a diagonal.`,
          work: R`$z$ is in the third quadrant on the diagonal, so the reference angle is $\pi/4$ and
                  $$\angle z = -\pi + \frac{\pi}{4} = -\frac{3\pi}{4}$$
                  (equivalently $5\pi/4$). $\tan^{-1}((-3)/(-3)) = \pi/4$ forgets the quadrant.` }
      ],
      answer: R`<b>D</b>: $\;|z| = 3\sqrt2$ and $\angle z = -3\pi/4$.`
    },

    {
      id: "L01-2a", variantOf: "L01-2",
      question: R`If $z_1 = 1 + 3j$ and $z_2 = 4 + 3j$, what is the angle of the difference $z_1 - z_2$?`,
      choices: [R`$0$`, R`$\pi/2$`, R`$\pi$`, R`$-\pi/2$`],
      correct: ["C"],
      steps: [
        { title: "Subtract",
          hint: R`Subtract real parts and imaginary parts separately.`,
          work: R`$$z_1 - z_2 = (1 - 4) + j(3 - 3) = -3$$` },
        { title: "Angle of the result",
          hint: R`Where on the complex plane is $-3$?`,
          work: R`$-3$ lies on the negative real axis, so $\angle(z_1 - z_2) = \pi$.
                  Geometrically, $z_1 - z_2$ is the arrow from $z_2$ to $z_1$, which points left.` }
      ],
      answer: R`<b>C</b>: $\;\angle(z_1 - z_2) = \pi$.`
    },

    {
      id: "L01-2b", variantOf: "L01-2",
      question: R`If $z_1 = 2 - j$ and $z_2 = -1 + 2j$, what is the angle of the difference $z_1 - z_2$?`,
      choices: [R`$\pi/4$`, R`$-\pi/4$`, R`$3\pi/4$`, R`$-3\pi/4$`],
      correct: ["B"],
      steps: [
        { title: "Subtract",
          hint: R`Watch the signs when subtracting negative parts.`,
          work: R`$$z_1 - z_2 = \big(2 - (-1)\big) + j(-1 - 2) = 3 - 3j$$` },
        { title: "Angle of the result",
          hint: R`$x > 0$, $y < 0$ and $|x| = |y|$.`,
          work: R`$3 - 3j$ is in the fourth quadrant on the diagonal:
                  $$\angle(z_1 - z_2) = \tan^{-1}(-1) = -\frac{\pi}{4}$$` }
      ],
      answer: R`<b>B</b>: $\;\angle(z_1 - z_2) = -\pi/4$.`
    },

    {
      id: "L01-3a", variantOf: "L01-3",
      question: R`If $z_1 = 4 - j$ and $z_2 = -1 + 5j$, what is the value of $|z_1 + z_2|$?`,
      choices: [R`$\sqrt{41}$`, R`$5$`, R`$\sqrt{17} + \sqrt{26}$`, R`None of the above`],
      correct: ["B"],
      steps: [
        { title: "Add componentwise",
          hint: R`Add the real parts, then the imaginary parts.`,
          work: R`$$z_1 + z_2 = (4 - 1) + j(-1 + 5) = 3 + 4j$$` },
        { title: "Take the modulus",
          hint: R`$|x + jy| = \sqrt{x^2 + y^2}$.`,
          work: R`$$|z_1 + z_2| = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$$
                  Choice C adds the moduli $|z_1| + |z_2|$, which is only an upper bound.` }
      ],
      answer: R`<b>B</b>: $\;|z_1 + z_2| = 5$.`
    },

    {
      id: "L01-3b", variantOf: "L01-3",
      question: R`If $z_1 = -2 + 3j$ and $z_2 = -4 - j$, what is the value of $|z_1 + z_2|$?`,
      choices: [R`$\sqrt{20}$`, R`$\sqrt{13} + \sqrt{17}$`, R`$2\sqrt{10}$`, R`None of the above`],
      correct: ["C"],
      steps: [
        { title: "Add componentwise",
          hint: R`Two negative real parts add up; the imaginary parts partly cancel.`,
          work: R`$$z_1 + z_2 = (-2 - 4) + j(3 - 1) = -6 + 2j$$` },
        { title: "Take the modulus",
          hint: R`Simplify the square root by pulling out a perfect square.`,
          work: R`$$|z_1 + z_2| = \sqrt{36 + 4} = \sqrt{40} = 2\sqrt{10} \approx 6.32$$
                  Sanity check: $|z_1| + |z_2| = \sqrt{13} + \sqrt{17} \approx 7.73 \ge 6.32$ ✓` }
      ],
      answer: R`<b>C</b>: $\;|z_1 + z_2| = 2\sqrt{10}$.`
    }

  ]);
})();

/* Lecture 2: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(2, [

    {
      id: "L02-1a", variantOf: "L02-1",
      question: R`A circle crosses the imaginary axis at $5j$ and $-3j$, and the real axis at $\pm\sqrt{15}$. Which equation describes it?`,
      choices: [R`$|z| = 4$`, R`$|z - j| = 4$`, R`$|z + j| = 4$`, R`$|z - j| = 5$`],
      correct: ["B"],
      steps: [
        { title: "Centre and radius",
          hint: R`The two imaginary-axis crossings are the ends of a diameter (the circle is symmetric about that axis). Their midpoint is the centre.`,
          work: R`$$z_0 = \frac{5 + (-3)}{2}\,j = j, \qquad R = \frac{5 - (-3)}{2} = 4$$` },
        { title: "Check with the real-axis crossings",
          hint: R`Is $\sqrt{15}$ at distance $4$ from $j$?`,
          work: R`$$|\sqrt{15} - j| = \sqrt{15 + 1} = 4\ ✓$$
                  So the circle is $|z - z_0| = R$ with $z_0 = j$, $R = 4$: $\;|z - j| = 4$.` }
      ],
      answer: R`<b>B</b>: $\;|z - j| = 4$.`
    },

    {
      id: "L02-1b", variantOf: "L02-1",
      question: R`A circle crosses the real axis at $-6$ and $2$, and the imaginary axis at $\pm 2\sqrt3\,j$. Which equation describes it?`,
      choices: [R`$|z - 2| = 4$`, R`$|z + 2| = 16$`, R`$|z + 2| = 4$`, R`$|z| = 4$`],
      correct: ["C"],
      steps: [
        { title: "Centre and radius",
          hint: R`The real-axis crossings are the ends of a diameter.`,
          work: R`$$z_0 = \frac{-6 + 2}{2} = -2, \qquad R = \frac{2 - (-6)}{2} = 4$$` },
        { title: "Write the locus",
          hint: R`$|z - z_0| = R$. What is $z - (-2)$? Is the right side $R$ or $R^2$?`,
          work: R`$|z - (-2)| = 4$, i.e. $|z + 2| = 4$. Check: $|2\sqrt3\,j + 2| = \sqrt{12 + 4} = 4$ ✓.
                  Choice B uses $R^2$, which belongs in $(x+2)^2 + y^2 = 16$, not in the modulus form.` }
      ],
      answer: R`<b>C</b>: $\;|z + 2| = 4$.`
    },

    {
      id: "L02-2a", variantOf: "L02-2",
      question: R`Which (one or more) of the following equations describe the line $y = -x$?`,
      choices: [R`$|z - 1| = |z + j|$`, R`$|z - j| = |z + 1|$`, R`$|z - 2| = |z - 2j|$`, R`$|z + 3| = |z - 3j|$`],
      multi: true,
      correct: ["A", "B", "D"],
      steps: [
        { title: "Interpret the equation",
          hint: R`$|z - a| = |z - b|$ is the set of points equidistant from $a$ and $b$. What line is that?`,
          work: R`It is the perpendicular bisector of the segment from $a$ to $b$. A quick test: substitute $z = x + jy$, square both sides and simplify.` },
        { title: "Test A and B",
          hint: R`Expand $(x-1)^2 + y^2 = x^2 + (y+1)^2$ for A.`,
          work: R`A. $(x-1)^2 + y^2 = x^2 + (y+1)^2 \Rightarrow -2x = 2y \Rightarrow y = -x$ ✓<br>
                  B. $x^2 + (y-1)^2 = (x+1)^2 + y^2 \Rightarrow -2y = 2x \Rightarrow y = -x$ ✓` },
        { title: "Test C and D",
          hint: R`The points $a$ and $b$ must be mirror images across $y = -x$.`,
          work: R`C. $2$ and $2j$ are mirror images across $y = x$, so the bisector is $y = x$ ✗<br>
                  D. $(x+3)^2 + y^2 = x^2 + (y-3)^2 \Rightarrow 6x = -6y \Rightarrow y = -x$ ✓` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>D</b>.`
    },

    {
      id: "L02-2b", variantOf: "L02-2",
      question: R`Which (one or more) of the following equations describe the vertical line $\operatorname{Re}\{z\} = 1$?`,
      choices: [R`$|z| = |z - 2|$`, R`$|z - j| = |z - 2 - j|$`, R`$|z - 1| = |z + 1|$`, R`$|z - 2j| = |z - 2|$`],
      multi: true,
      correct: ["A", "B"],
      steps: [
        { title: "What the line needs",
          hint: R`For a vertical bisector, $a$ and $b$ must be at the same height, placed symmetrically about $x = 1$.`,
          work: R`$a$ and $b$ must have equal imaginary parts and real parts averaging to $1$.` },
        { title: "Test each choice",
          hint: R`Find the midpoint of $a$ and $b$, and check whether the segment is horizontal.`,
          work: R`A. $0$ and $2$: horizontal, midpoint $1$ ✓<br>
                  B. $j$ and $2 + j$: horizontal, midpoint $1 + j$ ✓<br>
                  C. $1$ and $-1$: midpoint $0$, bisector $x = 0$ ✗<br>
                  D. $2j$ and $2$: bisector $y = x$ ✗` }
      ],
      answer: R`<b>A</b> and <b>B</b>.`
    },

    {
      id: "L02-3a", variantOf: "L02-3",
      question: R`The product $(3 + 2j)(1 - 4j)$ equals`,
      choices: [R`$3 - 8j$`, R`$11 - 10j$`, R`$-5 - 10j$`, R`$11 - 14j$`],
      correct: ["B"],
      steps: [
        { title: "Expand (FOIL)",
          hint: R`Multiply each term of the first factor by each term of the second.`,
          work: R`$$(3 + 2j)(1 - 4j) = 3 - 12j + 2j - 8j^2$$` },
        { title: "Use j² = −1 and collect",
          hint: R`$-8j^2 = ?$`,
          work: R`$$3 - 10j + 8 = 11 - 10j$$
                  Check: $|3 + 2j|\,|1 - 4j| = \sqrt{13}\sqrt{17} = \sqrt{221}$ and $|11 - 10j| = \sqrt{121 + 100} = \sqrt{221}$ ✓` }
      ],
      answer: R`<b>B</b>: $\;11 - 10j$.`
    },

    {
      id: "L02-3b", variantOf: "L02-3",
      question: R`The product $(-1 + 2j)(4 + 3j)$ equals`,
      choices: [R`$-4 + 6j$`, R`$2 + 5j$`, R`$-10 + 5j$`, R`$-10 + 11j$`],
      correct: ["C"],
      steps: [
        { title: "Expand (FOIL)",
          hint: R`Four products: first, outer, inner, last.`,
          work: R`$$(-1 + 2j)(4 + 3j) = -4 - 3j + 8j + 6j^2$$` },
        { title: "Use j² = −1 and collect",
          hint: R`$6j^2 = -6$.`,
          work: R`$$-4 - 6 + 5j = -10 + 5j$$
                  Check: $\sqrt5 \cdot 5 = \sqrt{125}$ and $|-10 + 5j| = \sqrt{125}$ ✓` }
      ],
      answer: R`<b>C</b>: $\;-10 + 5j$.`
    },

    {
      id: "L02-4a", variantOf: "L02-4",
      question: R`Which (one or more) of the following expressions equals $$\frac{4 + 2j}{j}\ ?$$`,
      choices: [R`$2 + 4j$`, R`$20/(2 + 4j)$`, R`$(1 - j)(3 - j)$`, R`$-4 + 2j$`],
      multi: true,
      correct: ["B", "C"],
      steps: [
        { title: "Simplify the target",
          hint: R`$1/j = -j$.`,
          work: R`$$\frac{4 + 2j}{j} = (4 + 2j)(-j) = -4j - 2j^2 = 2 - 4j$$` },
        { title: "Test each choice",
          hint: R`For B, multiply top and bottom by the conjugate of $2 + 4j$.`,
          work: R`A. $2 + 4j$ is the conjugate ✗<br>
                  B. $\dfrac{20(2 - 4j)}{4 + 16} = 2 - 4j$ ✓<br>
                  C. $3 - j - 3j + j^2 = 2 - 4j$ ✓<br>
                  D. $-4 + 2j 
e 2 - 4j$ ✗` }
      ],
      answer: R`<b>B</b> and <b>C</b> (both equal $2 - 4j$).`
    },

    {
      id: "L02-4b", variantOf: "L02-4",
      question: R`Which (one or more) of the following expressions equals $$\frac{5 - 5j}{1 + 2j}\ ?$$`,
      choices: [R`$-1 - 3j$`, R`$10/(-1 + 3j)$`, R`$(1 + j)(-2 - j)$`, R`$-1 + 3j$`],
      multi: true,
      correct: ["A", "B", "C"],
      steps: [
        { title: "Simplify the target",
          hint: R`Multiply top and bottom by $(1 + 2j)^{*} = 1 - 2j$.`,
          work: R`$$\frac{(5 - 5j)(1 - 2j)}{1^2 + 2^2} = \frac{5 - 10j - 5j + 10j^2}{5} = \frac{-5 - 15j}{5} = -1 - 3j$$` },
        { title: "Test each choice",
          hint: R`Simplify B with its conjugate; expand C.`,
          work: R`A ✓<br>
                  B. $\dfrac{10(-1 - 3j)}{1 + 9} = -1 - 3j$ ✓<br>
                  C. $-2 - j - 2j - j^2 = -1 - 3j$ ✓<br>
                  D. the conjugate of the answer ✗` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>C</b> (all equal $-1 - 3j$).`
    },

    {
      id: "L02-5a", variantOf: "L02-5",
      question: R`If $z_1$ has modulus $2$ and angle $\pi/6$, and $z_2$ has modulus $3$ and angle $\pi/3$, then $z_1 z_2$ equals`,
      choices: [R`$6$`, R`$6j$`, R`$5j$`, R`$3\sqrt3 + 3j$`],
      correct: ["B"],
      steps: [
        { title: "Multiply in polar form",
          hint: R`Moduli multiply; angles add.`,
          work: R`$$|z_1 z_2| = 2 \cdot 3 = 6, \qquad \angle(z_1 z_2) = \frac{\pi}{6} + \frac{\pi}{3} = \frac{\pi}{2}$$` },
        { title: "Convert to rectangular form",
          hint: R`Angle $\pi/2$ points straight up.`,
          work: R`$$z_1 z_2 = 6e^{j\pi/2} = 6j$$ Choice C adds the moduli instead of multiplying them.` }
      ],
      answer: R`<b>B</b>: $\;6j$.`
    },

    {
      id: "L02-5b", variantOf: "L02-5",
      question: R`If $z_1$ has modulus $4$ and angle $3\pi/4$, and $z_2$ has modulus $1/2$ and angle $\pi/2$, then $z_1 z_2$ equals`,
      choices: [R`$-\sqrt2 + j\sqrt2$`, R`$\sqrt2 - j\sqrt2$`, R`$2j$`, R`$-\sqrt2 - j\sqrt2$`],
      correct: ["D"],
      steps: [
        { title: "Multiply in polar form",
          hint: R`Moduli multiply; angles add.`,
          work: R`$$|z_1 z_2| = 4 \cdot \tfrac12 = 2, \qquad \angle(z_1 z_2) = \frac{3\pi}{4} + \frac{\pi}{2} = \frac{5\pi}{4}$$` },
        { title: "Convert to rectangular form",
          hint: R`$5\pi/4$ is in the third quadrant, on the diagonal.`,
          work: R`$$2\left(\cos\tfrac{5\pi}{4} + j\sin\tfrac{5\pi}{4}\right) = 2\left(-\tfrac{\sqrt2}{2} - j\tfrac{\sqrt2}{2}\right) = -\sqrt2 - j\sqrt2$$` }
      ],
      answer: R`<b>D</b>: $\;-\sqrt2 - j\sqrt2$.`
    },

    {
      id: "L02-6a", variantOf: "L02-6",
      question: R`If the complex number $z$ has modulus $r$ and angle $\theta$, which of the following is true about $$w = 2j\,z^{*}\ ?$$`,
      choices: [
        R`$|w| = 2r$ and $\angle w = \theta + \pi/2$`,
        R`$|w| = 2r$ and $\angle w = \pi/2 - \theta$`,
        R`$|w| = 2r$ and $\angle w = -\theta$`,
        R`$|w| = -2r$ and $\angle w = \pi/2 - \theta$`
      ],
      correct: ["B"],
      steps: [
        { title: "Polar form of each factor",
          hint: R`What are the modulus and angle of $2j$? Of $z^{*}$?`,
          work: R`$2j = 2e^{j\pi/2}$ and $z^{*} = re^{-j\theta}$.` },
        { title: "Multiply",
          hint: R`Moduli multiply; angles add.`,
          work: R`$$|w| = 2r, \qquad \angle w = \frac{\pi}{2} + (-\theta) = \frac{\pi}{2} - \theta$$
                  D is impossible: a modulus is never negative.` }
      ],
      answer: R`<b>B</b>: $\;|w| = 2r$ and $\angle w = \pi/2 - \theta$.`
    },

    {
      id: "L02-6b", variantOf: "L02-6",
      question: R`If the complex number $z$ has modulus $r$ and angle $\theta$, which of the following is true about $$w = (1 + j)\,z\ ?$$`,
      choices: [
        R`$|w| = \sqrt2\,r$ and $\angle w = \theta + \pi/4$`,
        R`$|w| = 2r$ and $\angle w = \theta + \pi/4$`,
        R`$|w| = \sqrt2\,r$ and $\angle w = \pi\theta/4$`,
        R`$|w| = \sqrt2\,r$ and $\angle w = \theta - \pi/4$`
      ],
      correct: ["A"],
      steps: [
        { title: "Polar form of 1 + j",
          hint: R`Find its modulus and angle.`,
          work: R`$|1 + j| = \sqrt2$, $\;\angle(1 + j) = \pi/4$, so $1 + j = \sqrt2\,e^{j\pi/4}$.` },
        { title: "Multiply",
          hint: R`Multiplying by $\sqrt2\,e^{j\pi/4}$ scales and rotates.`,
          work: R`$$|w| = \sqrt2\,r, \qquad \angle w = \theta + \frac{\pi}{4}$$
                  B uses $1 + 1 = 2$ as the modulus; C multiplies angles instead of adding them.` }
      ],
      answer: R`<b>A</b>: $\;|w| = \sqrt2\,r$ and $\angle w = \theta + \pi/4$.`
    },

    {
      id: "L02-7a", variantOf: "L02-7",
      question: R`$z_1$ has angle $\theta$, and $z_2$ points in exactly the opposite direction, so $\angle z_2 = \theta + \pi$. Which (one or more) of the following statements are correct?`,
      choices: [
        R`$z_2/z_1$ is real-valued.`,
        R`If $\theta = \pi/4$, then $z_1 z_2$ is real-valued.`,
        R`For every $\theta$, $z_1^{*} z_2$ is real-valued.`,
        R`If $\theta = \pi/3$, then $z_1^3$ is real-valued.`
      ],
      multi: true,
      correct: ["A", "C", "D"],
      steps: [
        { title: "The rules you need",
          hint: R`Angles add under multiplication, subtract under division, and negate under conjugation. When is a number real?`,
          work: R`Real ⇔ angle is a multiple of $\pi$.` },
        { title: "Test each statement",
          hint: R`Compute the angle of each expression in terms of $\theta$.`,
          work: R`A. $\angle(z_2/z_1) = \pi$: real (negative) ✓<br>
                  B. $\angle(z_1 z_2) = 2\theta + \pi = 3\pi/2$: purely imaginary ✗<br>
                  C. $\angle(z_1^{*} z_2) = -\theta + \theta + \pi = \pi$: real ✓<br>
                  D. $\angle(z_1^3) = 3\theta = \pi$: real ✓` }
      ],
      answer: R`<b>A</b>, <b>C</b> and <b>D</b>.`
    },

    {
      id: "L02-7b", variantOf: "L02-7",
      question: R`$z_1$ has angle $\theta$, and $z_2$ is at a right angle clockwise from it, so $\angle z_2 = \theta - \pi/2$. Which (one or more) of the following statements are correct?`,
      choices: [
        R`$z_1/z_2$ is purely imaginary.`,
        R`If $\theta = \pi/4$, then $z_1 z_2$ is real-valued.`,
        R`If $\theta = \pi/6$, then $z_2^3$ is real-valued.`,
        R`If $\theta = \pi/3$, then $z_1^{*}/z_2$ is real-valued.`
      ],
      multi: true,
      correct: ["A", "B", "C"],
      steps: [
        { title: "The rules you need",
          hint: R`Real ⇔ angle a multiple of $\pi$; purely imaginary ⇔ angle an odd multiple of $\pi/2$.`,
          work: R`$\angle(z_1 z_2) = \angle z_1 + \angle z_2$, $\;\angle(z_1/z_2) = \angle z_1 - \angle z_2$, $\;\angle z^{*} = -\angle z$.` },
        { title: "Test each statement",
          hint: R`Substitute the given $\theta$ only after writing the angle in terms of $\theta$.`,
          work: R`A. $\theta - (\theta - \pi/2) = \pi/2$ ✓<br>
                  B. $2\theta - \pi/2 = 0$ ✓<br>
                  C. $3(\theta - \pi/2) = 3(-\pi/3) = -\pi$ ✓<br>
                  D. $-\theta - (\theta - \pi/2) = -2\theta + \pi/2 = -\pi/6$ ✗` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>C</b>.`
    }

  ]);
})();

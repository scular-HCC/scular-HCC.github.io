/*
 * Lecture 2: Complex Multiplication and Division (with lines and circles)
 * Source: ENES 222 Worksheets 02 and 03 (questions that draw on Lecture 2).
 * See lecture01.js for the question format.
 */
(function () {
  var R = String.raw;
  ENES222.addQuestions(2, [

    {
      id: "L02-1",
      source: "Worksheet 02 · Q5",
      ref: "Lecture 2 §1 — Geometry on the Complex Plane: Circles and Lines",
      slide: 3,
      topic: "Circles as loci",
      difficulty: 1,
      question: R`Which of the following equations describes the circle shown below?`,
      figure: { src: "figures/w02_B_fig04.png",
                alt: "Circle in the complex plane crossing the imaginary axis at 8 and at −2, and the real axis at −4 and 4; its centre is at 3j and its radius is 5." },
      choices: [ R`$|z| = 4$`, R`$|z| = 5$`, R`$|z - 3| = 5$`, R`$|z - 3j| = 5$` ],
      correct: ["D"],
      steps: [
        { title: "Recall the circle locus",
          hint: R`$|z - z_0|$ is the distance from $z$ to $z_0$. What set of points is a fixed distance $R$ from $z_0$?`,
          work: R`$|z - z_0| = R$ is the circle of radius $R$ centred at $z_0$. So we need the centre and radius from the plot.` },
        { title: "Find the centre and radius",
          hint: R`The circle crosses the imaginary axis at $8$ and $-2$. Since the circle is symmetric about the imaginary axis, those two points are the ends of a diameter.`,
          work: R`$$z_0 = \frac{8 + (-2)}{2}\,j = 3j, \qquad R = \frac{8 - (-2)}{2} = 5$$` },
        { title: "Check with the other crossings",
          hint: R`The circle also crosses the real axis at $\pm 4$. Are those points 5 away from $3j$?`,
          work: R`Distance from $3j$ to $4$: $\sqrt{4^2 + 3^2} = 5$ ✓` },
        { title: "Match the choice",
          hint: R`Where is the centre of each choice?`,
          work: R`The locus is $|z - 3j| = 5$. A and B are centred at the origin; C is centred at $3$ on the <i>real</i> axis.` }
      ],
      answer: R`<b>D</b>: $\;|z - 3j| = 5$.`
    },

    {
      id: "L02-2",
      source: "Worksheet 02 · Q6",
      ref: "Lecture 2 §1 — Geometry on the Complex Plane: Circles and Lines",
      slide: 3,
      topic: "Lines as loci",
      difficulty: 2,
      question: R`Which (one or more) of the following equations describe the line $L$ shown below?`,
      figure: { src: "figures/w02_B_fig05.png",
                alt: "Complex plane with a straight line L through the origin, rising at an angle of pi/4 to the real axis." },
      choices: [ R`$|z - 1| = |z - j|$`, R`$|z - 1| = |z + j|$`, R`$|z - 2| = |z - 2j|$`, R`$|z + 1| = |z + j|$` ],
      multi: true,
      correct: ["A", "C", "D"],
      steps: [
        { title: "Interpret the equation",
          hint: R`$|z - a| = |z - b|$ says $z$ is the same distance from $a$ as from $b$. What shape is that?`,
          work: R`The locus $|z - a| = |z - b|$ is the <b>perpendicular bisector</b> of the segment joining $a$ and $b$.` },
        { title: "Describe L",
          hint: R`L passes through the origin at angle $\pi/4$. Write it as an equation in $x$ and $y$.`,
          work: R`$L$ is the line $y = x$.` },
        { title: "Test A and B",
          hint: R`For each pair $a, b$: find the midpoint and the slope of the segment; the bisector passes through the midpoint with the negative-reciprocal slope.`,
          work: R`<b>A.</b> $a = 1$, $b = j$: segment $(1,0)\to(0,1)$, midpoint $(\tfrac12,\tfrac12)$, slope $-1$, so the bisector has slope $+1$ through the origin: $y = x$ ✓<br>
                  <b>B.</b> $a = 1$, $b = -j$: midpoint $(\tfrac12,-\tfrac12)$, bisector $y = -x$ ✗` },
        { title: "Test C and D",
          hint: R`Same test. For D you can also square both sides with $z = x + jy$ to confirm.`,
          work: R`<b>C.</b> $a = 2$, $b = 2j$: midpoint $(1,1)$, bisector $y = x$ ✓<br>
                  <b>D.</b> $a = -1$, $b = -j$: midpoint $(-\tfrac12,-\tfrac12)$, bisector $y = x$ ✓
                  $$(x+1)^2 + y^2 = x^2 + (y+1)^2 \;\Longrightarrow\; 2x + 1 = 2y + 1 \;\Longrightarrow\; y = x\ ✓$$` }
      ],
      answer: R`<b>A, C and D</b>.`
    },

    {
      id: "L02-3",
      source: "Worksheet 03 · Q1",
      ref: "Lecture 2 §2 — Complex Multiplication in Rectangular Form",
      slide: 7,
      topic: "Multiplication (rectangular)",
      difficulty: 1,
      question: R`The product $(2 - j)(1 - 3j)$ equals`,
      choices: [ R`$-1 - 5j$`, R`$-5 - 5j$`, R`$-1 - 7j$`, R`$5 - 7j$` ],
      correct: ["C"],
      steps: [
        { title: "Expand (FOIL)",
          hint: R`Multiply each term in the first bracket by each term in the second: four products.`,
          work: R`$$(2 - j)(1 - 3j) = 2 - 6j - j + 3j^2$$` },
        { title: "Use j² = −1 and collect",
          hint: R`Replace $j^2$ with $-1$, then collect real and imaginary parts.`,
          work: R`$$2 - 7j + 3(-1) = -1 - 7j$$` },
        { title: "Check with moduli",
          hint: R`The modulus of a product is the product of the moduli.`,
          work: R`$|2 - j| = \sqrt5$ and $|1 - 3j| = \sqrt{10}$, so the product has modulus $\sqrt{50}$. And $|-1 - 7j| = \sqrt{1 + 49} = \sqrt{50}$ ✓` }
      ],
      answer: R`<b>C</b>: $\;-1 - 7j$.`
    },

    {
      id: "L02-4",
      source: "Worksheet 03 · Q2",
      ref: "Lecture 2 §4 — Complex Division",
      slide: 13,
      topic: "Division",
      difficulty: 2,
      question: R`Which (one or more) of the following expressions equals $$\frac{3 + j}{j}\ ?$$`,
      choices: [ R`$10/(1 + 3j)$`, R`$1 + 3j$`, R`$1 - 3j$`, R`$-(1 + j)(1 + 2j)$` ],
      multi: true,
      correct: ["A", "C", "D"],
      steps: [
        { title: "Simplify the target",
          hint: R`What is $1/j$? Multiply top and bottom by $j^* = -j$, or remember $j \cdot (-j) = 1$.`,
          work: R`$1/j = -j$, so
                  $$\frac{3 + j}{j} = (3 + j)(-j) = -3j - j^2 = 1 - 3j$$` },
        { title: "Test choice A",
          hint: R`Rationalise: multiply top and bottom by the conjugate of the denominator.`,
          work: R`$$\frac{10}{1 + 3j} = \frac{10(1 - 3j)}{(1 + 3j)(1 - 3j)} = \frac{10(1 - 3j)}{1 + 9} = 1 - 3j\ ✓$$` },
        { title: "Test choices B, C and D",
          hint: R`B and C can be compared directly. For D, expand the product first, then apply the minus sign.`,
          work: R`<b>B.</b> $1 + 3j$ is the conjugate, not equal ✗<br>
                  <b>C.</b> $1 - 3j$ ✓<br>
                  <b>D.</b> $-(1 + j)(1 + 2j) = -(1 + 2j + j + 2j^2) = -(-1 + 3j) = 1 - 3j$ ✓` }
      ],
      answer: R`<b>A, C and D</b> (all equal $1 - 3j$).`
    },

    {
      id: "L02-5",
      source: "Worksheet 03 · Q3",
      ref: "Lecture 2 §3 — Complex Multiplication in Polar Form",
      slide: 8,
      topic: "Multiplication (polar)",
      difficulty: 2,
      question: R`If $z_1$ has modulus $1$ and angle $-\pi/3$, and $z_2$ has modulus $2$ and angle $\pi/12$, then $z_1 z_2$ equals`,
      choices: [ R`$2$`, R`$-2j$`, R`$\sqrt{2} + j\sqrt{2}$`, R`$\sqrt{2} - j\sqrt{2}$` ],
      correct: ["D"],
      steps: [
        { title: "Multiply in polar form",
          hint: R`In polar form, moduli multiply and angles add. Use a common denominator of 12 for the angles.`,
          work: R`$$|z_1 z_2| = 1 \cdot 2 = 2, \qquad \angle(z_1 z_2) = -\frac{4\pi}{12} + \frac{\pi}{12} = -\frac{3\pi}{12} = -\frac{\pi}{4}$$` },
        { title: "Convert to rectangular form",
          hint: R`$x = r\cos\theta$, $y = r\sin\theta$, with $\cos(\pi/4) = \sin(\pi/4) = \sqrt2/2$. Mind the sign of the angle.`,
          work: R`$$z_1 z_2 = 2\left(\cos\frac{\pi}{4} - j\sin\frac{\pi}{4}\right) = 2\left(\frac{\sqrt2}{2} - j\frac{\sqrt2}{2}\right) = \sqrt2 - j\sqrt2$$` }
      ],
      answer: R`<b>D</b>: $\;\sqrt{2} - j\sqrt{2}$.`
    },

    {
      id: "L02-6",
      source: "Worksheet 02 · Q2",
      ref: "Lecture 2 §3 — Complex Multiplication in Polar Form",
      slide: 8,
      topic: "Scaling & rotation",
      difficulty: 2,
      question: R`If the complex number $z$ has modulus $r$ and angle $\theta$, which of the following is true about the complex number $$w = -3z\ ?$$`,
      choices: [
        R`$|w| = 3|z|$ and $\angle w = -\theta$`,
        R`$|w| = 3|z|$ and $\angle w = \theta + \pi$`,
        R`$|w| = -3|z|$ and $\angle w = \theta$`,
        R`$|w| = 9|z|$ and $\angle w = -\theta$`
      ],
      correct: ["B"],
      steps: [
        { title: "Write −3 in polar form",
          hint: R`$-3$ is a complex number too. How far is it from the origin, and in which direction does it point?`,
          work: R`$-3$ has modulus $3$ and lies on the negative real axis, so its angle is $\pi$: $\;-3 = 3e^{j\pi}$.` },
        { title: "Apply the multiplication rule",
          hint: R`Moduli multiply, angles add.`,
          work: R`$$|w| = 3|z|, \qquad \angle w = \angle z + \pi = \theta + \pi$$` },
        { title: "Eliminate the distractors",
          hint: R`Can a modulus be negative? Does negating a number conjugate it?`,
          work: R`C is impossible: a modulus is never negative. Negating rotates by half a turn; it does not conjugate, so the angle is not $-\theta$ (A, D).` }
      ],
      answer: R`<b>B</b>: $\;|w| = 3|z|$ and $\angle w = \theta + \pi$.`
    },

    {
      id: "L02-7",
      source: "Worksheet 03 · Q5",
      ref: "Lecture 2 §5–6 — The Complex Conjugate; The Inverse in Polar Form",
      slide: 14,
      topic: "Division & conjugate (polar)",
      difficulty: 3,
      question: R`If $z_1$ and $z_2$ are as plotted below, where ■ denotes a right angle, which (one or more) of the following statements are correct?`,
      figure: { src: "figures/w03_B_fig01.png",
                alt: "Complex plane with z1 at angle theta above the real axis and z2 a quarter turn counterclockwise from it; a small filled square at the origin marks the right angle between them." },
      choices: [
        R`$z_2/z_1$ is purely imaginary.`,
        R`If $\theta = \pi/4$, then $z_1 z_2$ is real-valued.`,
        R`If $\theta = \pi/4$, then $z_1^{*}/z_2$ is real-valued.`,
        R`If $\theta = \pi/6$, then $(z_1)^4/z_2$ is real-valued.`
      ],
      multi: true,
      correct: ["A", "B", "C", "D"],
      steps: [
        { title: "Angles from the figure",
          hint: R`$\angle z_1 = \theta$. The right angle tells you how far $z_2$ is rotated from $z_1$.`,
          work: R`$$\angle z_1 = \theta, \qquad \angle z_2 = \theta + \frac{\pi}{2}$$` },
        { title: "The rules you need",
          hint: R`What happens to angles under division and conjugation? Which angles make a number real, and which make it purely imaginary?`,
          work: R`$$\angle\!\left(\frac{z_1}{z_2}\right) = \angle z_1 - \angle z_2, \qquad \angle(z^{*}) = -\angle z$$
                  Real ⇔ angle is a multiple of $\pi$. Purely imaginary ⇔ angle is an odd multiple of $\pi/2$.` },
        { title: "Test A and B",
          hint: R`Compute the angle of each expression in terms of $\theta$, then substitute.`,
          work: R`<b>A.</b> $\angle(z_2/z_1) = (\theta + \tfrac{\pi}{2}) - \theta = \tfrac{\pi}{2}$ for every $\theta$: purely imaginary ✓<br>
                  <b>B.</b> $\angle(z_1 z_2) = 2\theta + \tfrac{\pi}{2}$; at $\theta = \pi/4$ this is $\pi$: real ✓` },
        { title: "Test C and D",
          hint: R`For C, the conjugate negates $\theta$. For D, the fourth power multiplies the angle by 4.`,
          work: R`<b>C.</b> $\angle(z_1^{*}/z_2) = -\theta - (\theta + \tfrac{\pi}{2}) = -2\theta - \tfrac{\pi}{2}$; at $\theta = \pi/4$ this is $-\pi$: real ✓<br>
                  <b>D.</b> $\angle(z_1^4/z_2) = 4\theta - (\theta + \tfrac{\pi}{2}) = 3\theta - \tfrac{\pi}{2}$; at $\theta = \pi/6$ this is $0$: real ✓` }
      ],
      answer: R`<b>A, B, C and D</b>: all four statements are correct.`
    }

  ]);
})();

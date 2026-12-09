/* Lecture 10: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(10, [

    {
      id: "L10-1a", variantOf: "L10-1",
      question: R`Vectors $\mathbf{a}$ and $\mathbf{b}$ have $\|\mathbf{a}\| = 3$ and $\|\mathbf{b}\| = 5$, and $\mathbf{b} - \mathbf{a}$ is orthogonal to $\mathbf{a}$. Which (one or more) of the following are true?`,
      choices: [
        R`$\langle\mathbf{a}, \mathbf{b}\rangle = 9$`,
        R`$\|\mathbf{b} - \mathbf{a}\| = 4$`,
        R`$\mathbf{a}$ and $\mathbf{b}$ are orthogonal.`,
        R`$\langle\mathbf{a}, \mathbf{b}\rangle = 15$`
      ],
      multi: true,
      correct: ["A", "B"],
      steps: [
        { title: "Right angle ⇒ zero inner product",
          hint: R`Expand $\langle\mathbf{a}, \mathbf{b} - \mathbf{a}\rangle = 0$.`,
          work: R`$\langle\mathbf{a}, \mathbf{b}\rangle - \|\mathbf{a}\|^2 = 0 \Rightarrow \langle\mathbf{a}, \mathbf{b}\rangle = 9$ ✓ (A), so not $0$ (C ✗) and not $\|\mathbf{a}\|\|\mathbf{b}\| = 15$ (D ✗).` },
        { title: "Pythagoras",
          hint: R`$\mathbf{b} = \mathbf{a} + (\mathbf{b} - \mathbf{a})$ with orthogonal parts.`,
          work: R`$\|\mathbf{b}\|^2 = \|\mathbf{a}\|^2 + \|\mathbf{b} - \mathbf{a}\|^2 \Rightarrow 25 = 9 + \|\mathbf{b} - \mathbf{a}\|^2 \Rightarrow \|\mathbf{b} - \mathbf{a}\| = 4$ ✓` }
      ],
      answer: R`<b>A</b> and <b>B</b>.`
    },

    {
      id: "L10-1b", variantOf: "L10-1",
      question: R`Let $\mathbf{a} = (2, 1)$ and $\mathbf{b} = (-1, 2)$. Which (one or more) of the following are true?`,
      choices: [
        R`$\mathbf{a}$ and $\mathbf{b}$ are orthogonal.`,
        R`$\|\mathbf{a} + \mathbf{b}\|^2 = \|\mathbf{a}\|^2 + \|\mathbf{b}\|^2$`,
        R`$\mathbf{a}$ and $\mathbf{b} - \mathbf{a}$ are orthogonal.`,
        R`$\|\mathbf{a} + \mathbf{b}\| = \|\mathbf{a} - \mathbf{b}\|$`
      ],
      multi: true,
      correct: ["A", "B", "D"],
      steps: [
        { title: "Inner product",
          hint: R`$\langle\mathbf{a}, \mathbf{b}\rangle = a_1b_1 + a_2b_2$.`,
          work: R`$\langle\mathbf{a}, \mathbf{b}\rangle = -2 + 2 = 0$: orthogonal ✓ (A), so Pythagoras holds ✓ (B).` },
        { title: "Test C and D",
          hint: R`Expand $\|\mathbf{a} \pm \mathbf{b}\|^2$; the cross term is $\pm 2\langle\mathbf{a}, \mathbf{b}\rangle$.`,
          work: R`C. $\langle\mathbf{a}, \mathbf{b} - \mathbf{a}\rangle = 0 - 5 = -5$ ✗<br>
                  D. both equal $\|\mathbf{a}\|^2 + \|\mathbf{b}\|^2 = 10$ because the cross term is $0$ ✓ (the diagonals of a rectangle are equal)` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>D</b>.`
    },

    {
      id: "L10-2a", variantOf: "L10-2",
      question: R`The angle between $\mathbf{a} = [\,1\ \ 2\ \ 2\ \ 4\,]^T$ and $\mathbf{b} = [\,1\ \ -1\ \ 1\ \ 1\,]^T$ equals`,
      choices: [R`$\pi/3$`, R`$\cos^{-1}(1/20)$`, R`$\pi/6$`, R`$2\pi/3$`],
      correct: ["A"],
      steps: [
        { title: "Inner product and norms",
          hint: R`Remember to take square roots of the squared norms.`,
          work: R`$\langle\mathbf{a}, \mathbf{b}\rangle = 1 - 2 + 2 + 4 = 5$, $\;\|\mathbf{a}\| = \sqrt{25} = 5$, $\;\|\mathbf{b}\| = \sqrt4 = 2$.` },
        { title: "Angle",
          hint: R`$\cos\theta = \langle\mathbf{a}, \mathbf{b}\rangle / (\|\mathbf{a}\|\|\mathbf{b}\|)$.`,
          work: R`$\cos\theta = 5/10 = 1/2 \Rightarrow \theta = \pi/3$. Choice B divides by the squared norms ($25 \cdot 4$).` }
      ],
      answer: R`<b>A</b>: $\;\pi/3$.`
    },

    {
      id: "L10-2b", variantOf: "L10-2",
      question: R`The angle between $\mathbf{a} = [\,-2\ \ -2\ \ -1\,]^T$ and $\mathbf{b} = [\,1\ \ 4\ \ -1\,]^T$ equals`,
      choices: [R`$\pi/4$`, R`$3\pi/4$`, R`$\cos^{-1}(-1/18)$`, R`$2\pi/3$`],
      correct: ["B"],
      steps: [
        { title: "Inner product and norms",
          hint: R`Compute $\langle\mathbf{a}, \mathbf{b}\rangle$, $\|\mathbf{a}\|$ and $\|\mathbf{b}\|$.`,
          work: R`$\langle\mathbf{a}, \mathbf{b}\rangle = -2 - 8 + 1 = -9$, $\;\|\mathbf{a}\| = 3$, $\;\|\mathbf{b}\| = \sqrt{18} = 3\sqrt2$.` },
        { title: "Angle",
          hint: R`Which standard angle has cosine $-1/\sqrt2$?`,
          work: R`$\cos\theta = \dfrac{-9}{9\sqrt2} = -\dfrac{1}{\sqrt2} \Rightarrow \theta = \dfrac{3\pi}{4}$. A negative cosine means an obtuse angle, ruling out A.` }
      ],
      answer: R`<b>B</b>: $\;3\pi/4$.`
    },

    {
      id: "L10-3a", variantOf: "L10-3",
      question: R`The projection of $\mathbf{b} = [\,9\ \ -3\ \ 6\,]^T$ onto $\mathbf{a} = [\,1\ \ -2\ \ 2\,]^T$ is`,
      choices: [R`$\mathbf{a}$`, R`$3\mathbf{a}$`, R`$-3\mathbf{a}$`, R`$9\mathbf{a}$`],
      correct: ["B"],
      steps: [
        { title: "Projection formula",
          hint: R`$\hat{\mathbf{b}} = \dfrac{\langle\mathbf{a}, \mathbf{b}\rangle}{\|\mathbf{a}\|^2}\mathbf{a}$.`,
          work: R`$\langle\mathbf{a}, \mathbf{b}\rangle = 9 + 6 + 12 = 27$, $\;\|\mathbf{a}\|^2 = 9$, so $\hat{\mathbf{b}} = 3\mathbf{a}$.` },
        { title: "Check orthogonality of the error",
          hint: R`$\mathbf{b} - \hat{\mathbf{b}}$ must be orthogonal to $\mathbf{a}$.`,
          work: R`$\mathbf{b} - 3\mathbf{a} = (6, 3, 0)$ and $\langle(6,3,0), \mathbf{a}\rangle = 6 - 6 + 0 = 0$ ✓. Choice D divides by $\|\mathbf{a}\|$ instead of $\|\mathbf{a}\|^2$.` }
      ],
      answer: R`<b>B</b>: $\;3\mathbf{a}$.`
    },

    {
      id: "L10-3b", variantOf: "L10-3",
      question: R`The projection of $\mathbf{b} = [\,1\ \ 4\ \ 3\ \ -4\,]^T$ onto $\mathbf{a} = [\,2\ \ 0\ \ -1\ \ 2\,]^T$ is`,
      choices: [R`$\mathbf{a}$`, R`$-\mathbf{a}/3$`, R`$\mathbf{b} + \mathbf{a}$`, R`$-\mathbf{a}$`],
      correct: ["D"],
      steps: [
        { title: "Projection formula",
          hint: R`Compute $\langle\mathbf{a}, \mathbf{b}\rangle$ and $\|\mathbf{a}\|^2$.`,
          work: R`$\langle\mathbf{a}, \mathbf{b}\rangle = 2 + 0 - 3 - 8 = -9$, $\;\|\mathbf{a}\|^2 = 4 + 1 + 4 = 9$, so $\hat{\mathbf{b}} = -\mathbf{a}$.` },
        { title: "Interpret",
          hint: R`What does the negative coefficient say about the angle?`,
          work: R`The projection points opposite to $\mathbf{a}$: the angle between them is obtuse. Check: $\langle\mathbf{b} + \mathbf{a}, \mathbf{a}\rangle = -9 + 9 = 0$ ✓` }
      ],
      answer: R`<b>D</b>: $\;-\mathbf{a}$.`
    },

    {
      id: "L10-4a", variantOf: "L10-4",
      question: R`Vectors $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$ are mutually orthogonal with $\|\mathbf{u}\| = 2$, $\|\mathbf{v}\| = 1$, $\|\mathbf{w}\| = 3$. If $\mathbf{s} = \mathbf{u} + 4\mathbf{v} - \mathbf{w}$, then $\|\mathbf{s}\|^2 =$`,
      choices: [R`$17$`, R`$21$`, R`$29$`, R`$\sqrt{29}$`],
      correct: ["C"],
      steps: [
        { title: "Pythagoras",
          hint: R`Cross terms vanish: $\|\sum c_i\mathbf{u}_i\|^2 = \sum c_i^2\|\mathbf{u}_i\|^2$.`,
          work: R`$$\|\mathbf{s}\|^2 = 1^2(4) + 4^2(1) + (-1)^2(9) = 4 + 16 + 9 = 29$$
                  A forgets to square the coefficients; B forgets to square the norms; D is $\|\mathbf{s}\|$, not its square.` }
      ],
      answer: R`<b>C</b>: $\;29$.`
    },

    {
      id: "L10-4b", variantOf: "L10-4",
      question: R`$\mathbf{u}$ and $\mathbf{v}$ are orthonormal (orthogonal, each of length $1$). If $\mathbf{s} = 3\mathbf{u} + 4\mathbf{v}$ and $\mathbf{t} = \mathbf{u} - 2\mathbf{v}$, then $\langle\mathbf{s}, \mathbf{t}\rangle =$`,
      choices: [R`$-5$`, R`$11$`, R`$5$`, R`$-8$`],
      correct: ["A"],
      steps: [
        { title: "Expand by bilinearity",
          hint: R`$\langle\mathbf{u}, \mathbf{u}\rangle = \langle\mathbf{v}, \mathbf{v}\rangle = 1$ and $\langle\mathbf{u}, \mathbf{v}\rangle = 0$.`,
          work: R`$$\langle 3\mathbf{u} + 4\mathbf{v},\ \mathbf{u} - 2\mathbf{v}\rangle = 3(1) + 4(-2)(1) + 0 = 3 - 8 = -5$$
                  With orthonormal vectors the inner product is just the dot product of the coefficient vectors $(3, 4)\cdot(1, -2)$.` }
      ],
      answer: R`<b>A</b>: $\;-5$.`
    },

    {
      id: "L10-5a", variantOf: "L10-5",
      question: R`Vectors $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$ each have length $1$, and the angle between any two of them is $2\pi/3$. If $\mathbf{x} = \mathbf{u} + \mathbf{v} + \mathbf{w}$, then $\|\mathbf{x}\|^2 =$`,
      choices: [R`$0$`, R`$3$`, R`$6$`, R`$3/2$`],
      correct: ["A"],
      steps: [
        { title: "Pairwise inner products",
          hint: R`$\langle\mathbf{u}, \mathbf{v}\rangle = \|\mathbf{u}\|\|\mathbf{v}\|\cos\theta$.`,
          work: R`Each pair: $1 \cdot 1 \cdot \cos\frac{2\pi}{3} = -\frac12$.` },
        { title: "Expand",
          hint: R`Three squared norms plus twice the three cross terms.`,
          work: R`$$\|\mathbf{x}\|^2 = 3(1) + 2\left(-\tfrac12 - \tfrac12 - \tfrac12\right) = 3 - 3 = 0$$
                  So $\mathbf{x} = \mathbf{0}$: three unit vectors $120^\circ$ apart cancel (like three-phase currents).` }
      ],
      answer: R`<b>A</b>: $\;0$.`
    },

    {
      id: "L10-5b", variantOf: "L10-5",
      question: R`Vectors $\mathbf{u}$ and $\mathbf{v}$ each have length $3$ and the angle between them is $\pi/3$. Then $\|\mathbf{u} - \mathbf{v}\|^2 =$`,
      choices: [R`$27$`, R`$18$`, R`$9$`, R`$0$`],
      correct: ["C"],
      steps: [
        { title: "Expand",
          hint: R`$\|\mathbf{u} - \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2 - 2\langle\mathbf{u}, \mathbf{v}\rangle$.`,
          work: R`$\langle\mathbf{u}, \mathbf{v}\rangle = 9\cos\frac{\pi}{3} = \frac92$, so $\|\mathbf{u} - \mathbf{v}\|^2 = 9 + 9 - 9 = 9$.` },
        { title: "Interpret",
          hint: R`What triangle do $\mathbf{u}$, $\mathbf{v}$ and $\mathbf{u} - \mathbf{v}$ form?`,
          work: R`Two sides of length $3$ at $60^\circ$: an equilateral triangle, so the third side also has length $3$ ✓. Choice A uses $+$ for the cross term; B ignores it.` }
      ],
      answer: R`<b>C</b>: $\;9$.`
    },

    {
      id: "L10-6a", variantOf: "L10-6",
      question: R`If $$\begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & -1 & 1 & -1 \\ 1 & 1 & -1 & -1 \\ 1 & -1 & -1 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} b_1 \\ b_2 \\ b_3 \\ b_4 \end{bmatrix},$$ then $x_3$ equals`,
      choices: [
        R`$\dfrac{b_1 + b_2 - b_3 - b_4}{4}$`,
        R`$\dfrac{b_1 + b_2 - b_3 - b_4}{2}$`,
        R`$\dfrac{b_1 - b_2 + b_3 - b_4}{4}$`,
        R`$\dfrac{b_1 + b_2 - b_3 - b_4}{16}$`
      ],
      correct: ["A"],
      steps: [
        { title: "Orthogonal columns",
          hint: R`Check that the columns are mutually orthogonal. Then $x_k = \langle\mathbf{m}_k, \mathbf{b}\rangle / \|\mathbf{m}_k\|^2$.`,
          work: R`Every pair of columns has inner product $0$ (each has two matching and two opposite signs), and each column has $\|\mathbf{m}_k\|^2 = 4$.` },
        { title: "Find x₃",
          hint: R`Use column 3: read down the third column.`,
          work: R`$\mathbf{m}_3 = (1, 1, -1, -1)$, so $$x_3 = \frac{\langle\mathbf{m}_3, \mathbf{b}\rangle}{4} = \frac{b_1 + b_2 - b_3 - b_4}{4}$$
                  Choice C uses column 2 (that is $x_2$); D divides by $16$ instead of $\|\mathbf{m}_3\|^2 = 4$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L10-6b", variantOf: "L10-6",
      question: R`If $$\begin{bmatrix} 1 & 2 & 2 \\ 2 & 1 & -2 \\ 2 & -2 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} b_1 \\ b_2 \\ b_3 \end{bmatrix},$$ then $x_2$ equals`,
      choices: [
        R`$\dfrac{2b_1 + b_2 - 2b_3}{3}$`,
        R`$\dfrac{2b_1 + b_2 - 2b_3}{9}$`,
        R`$\dfrac{2b_1 + b_2 + 2b_3}{9}$`,
        R`$\dfrac{b_1 + 2b_2 + 2b_3}{9}$`
      ],
      correct: ["B"],
      steps: [
        { title: "Orthogonal columns",
          hint: R`Check $\langle\mathbf{m}_1, \mathbf{m}_2\rangle$, $\langle\mathbf{m}_1, \mathbf{m}_3\rangle$, $\langle\mathbf{m}_2, \mathbf{m}_3\rangle$.`,
          work: R`$\mathbf{m}_1 = (1,2,2)$, $\mathbf{m}_2 = (2,1,-2)$, $\mathbf{m}_3 = (2,-2,1)$: inner products $2 + 2 - 4 = 0$, $2 - 4 + 2 = 0$, $4 - 2 - 2 = 0$ ✓. Each has $\|\mathbf{m}_k\|^2 = 9$.` },
        { title: "Find x₂",
          hint: R`$x_2 = \langle\mathbf{m}_2, \mathbf{b}\rangle / \|\mathbf{m}_2\|^2$.`,
          work: R`$$x_2 = \frac{2b_1 + b_2 - 2b_3}{9}$$ Choice A divides by $\|\mathbf{m}_2\| = 3$ instead of $\|\mathbf{m}_2\|^2$.` }
      ],
      answer: R`<b>B</b>.`
    }

  ]);
})();

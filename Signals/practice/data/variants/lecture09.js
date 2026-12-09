/* Lecture 9: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  var SYS_A = R`$$\begin{array}{rrr|r} 2 & 1 & -1 & 5 \\ 4 & 5 & 1 & 13 \\ -6 & 2 & 3 & -5 \end{array}$$`;
  var SYS_B = R`$$\begin{array}{rrr|r} 1 & 2 & 1 & 1 \\ 2 & 5 & 3 & 2 \\ 1 & 3 & 4 & 3 \end{array}$$`;
  ENES222.addQuestions(9, [

    {
      id: "L09-1a", variantOf: "L09-1",
      question: R`Which (one or more) of the following statements about $$\mathbf{A} = \begin{bmatrix} 2 & 4 \\ 1 & 2 \end{bmatrix}$$ are correct?`,
      choices: [
        R`$\mathbf{Ax} = [\,1\ \ 1\,]^T$ has a solution.`,
        R`$\mathbf{Ax} = [\,4\ \ 2\,]^T$ has multiple solutions.`,
        R`$\mathbf{A}^T$ is invertible.`,
        R`$\mathbf{Ax} = \mathbf{0}$ has a nonzero solution.`
      ],
      multi: true,
      correct: ["B", "D"],
      steps: [
        { title: "Determinant and column space",
          hint: R`Compute $\det\mathbf{A}$. If it is zero, what do the columns have in common?`,
          work: R`$\det\mathbf{A} = 4 - 4 = 0$: singular. Both columns are multiples of $(2, 1)$, so the column space is the line $\{c(2,1)\}$.` },
        { title: "Test each statement",
          hint: R`Is $\mathbf{b}$ on that line? A singular matrix has a nonzero null vector: find one.`,
          work: R`A. $(1, 1)$ is not a multiple of $(2, 1)$: no solution ✗<br>
                  B. $(4, 2) = 2(2, 1)$: solutions exist, and adding any null vector gives more ✓<br>
                  C. $\det\mathbf{A}^T = 0$ ✗<br>
                  D. $\mathbf{x} = (2, -1)$: $\mathbf{Ax} = (4 - 4, 2 - 2) = \mathbf{0}$ ✓` }
      ],
      answer: R`<b>B</b> and <b>D</b>.`
    },

    {
      id: "L09-1b", variantOf: "L09-1",
      question: R`Which (one or more) of the following statements about $$\mathbf{A} = \begin{bmatrix} 1 & 3 \\ 2 & 5 \end{bmatrix}$$ are correct?`,
      choices: [
        R`$\mathbf{A}$ is invertible.`,
        R`$\mathbf{Ax} = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$.`,
        R`$\mathbf{x} = [\,1\ \ 1\,]^T$ solves $\mathbf{Ax} = [\,4\ \ 7\,]^T$.`,
        R`$\mathbf{Ax} = \mathbf{0}$ has a nonzero solution.`
      ],
      multi: true,
      correct: ["A", "B", "C"],
      steps: [
        { title: "Determinant",
          hint: R`$ad - bc$.`,
          work: R`$\det\mathbf{A} = 5 - 6 = -1 \ne 0$: invertible ✓ (A), so every $\mathbf{b}$ gives exactly one solution ✓ (B), and the only solution of $\mathbf{Ax} = \mathbf{0}$ is $\mathbf{0}$ ✗ (D).` },
        { title: "Check C",
          hint: R`Multiply it out.`,
          work: R`$\mathbf{A}(1, 1) = (1 + 3,\ 2 + 5) = (4, 7)$ ✓` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>C</b>.`
    },

    {
      id: "L09-2a", variantOf: "L09-2",
      question: R`The matrix $$\mathbf{A} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$$ represents <em>clockwise</em> rotation by $\theta$. Which matrix is $\mathbf{A}^{-1}$?`,
      choices: [
        R`$\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$`,
        R`$\begin{bmatrix} -\cos\theta & -\sin\theta \\ \sin\theta & -\cos\theta \end{bmatrix}$`,
        R`$\begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$`,
        R`$\begin{bmatrix} \sin\theta & \cos\theta \\ \cos\theta & -\sin\theta \end{bmatrix}$`
      ],
      correct: ["A"],
      steps: [
        { title: "Undo the rotation",
          hint: R`The inverse of a clockwise turn by $\theta$ is a counterclockwise turn by $\theta$.`,
          work: R`$\mathbf{A} = \mathbf{R}(-\theta)$, so $\mathbf{A}^{-1} = \mathbf{R}(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$.` },
        { title: "Check with the transpose",
          hint: R`Rotation matrices are orthogonal: $\mathbf{A}^{-1} = \mathbf{A}^T$.`,
          work: R`$\mathbf{A}^T$ is choice A ✓. Choice C is $\mathbf{A}$ itself; B is $-\mathbf{A}^T$, a rotation by $\theta + \pi$.` }
      ],
      answer: R`<b>A</b>.`
    },

    {
      id: "L09-2b", variantOf: "L09-2",
      question: R`Let $\mathbf{R}(\theta)$ be counterclockwise rotation by $\theta$ and $\mathbf{A} = 3\mathbf{R}(\theta)$. Which matrix is $\mathbf{A}^{-1}$?`,
      choices: [R`$3\,\mathbf{R}(-\theta)$`, R`$\tfrac13\,\mathbf{R}(-\theta)$`, R`$\tfrac13\,\mathbf{R}(\theta)$`, R`$-3\,\mathbf{R}(\theta)$`],
      correct: ["B"],
      steps: [
        { title: "Inverse of a scaled matrix",
          hint: R`$(c\mathbf{M})^{-1} = ?$`,
          work: R`$(c\mathbf{M})^{-1} = \tfrac1c\mathbf{M}^{-1}$ for $c \ne 0$.` },
        { title: "Apply it",
          hint: R`$\mathbf{R}(\theta)^{-1} = \mathbf{R}(-\theta)$.`,
          work: R`$\mathbf{A}^{-1} = \tfrac13\mathbf{R}(-\theta)$: shrink by $3$ and rotate back. Check: $3\mathbf{R}(\theta)\cdot\tfrac13\mathbf{R}(-\theta) = \mathbf{R}(0) = \mathbf{I}$ ✓` }
      ],
      answer: R`<b>B</b>: $\;\tfrac13\mathbf{R}(-\theta)$.`
    },

    {
      id: "L09-3a", variantOf: "L09-3",
      question: R`If $$\mathbf{A}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \quad\text{and}\quad \mathbf{A}\begin{bmatrix} 3 \\ 5 \end{bmatrix} = \begin{bmatrix} 0 \\ 1 \end{bmatrix},$$ then $\mathbf{A}^{-1} =$`,
      choices: [
        R`$\begin{bmatrix} 1 & 2 \\ 3 & 5 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1 & 3 \\ 2 & 5 \end{bmatrix}$`,
        R`$\begin{bmatrix} -5 & 3 \\ 2 & -1 \end{bmatrix}$`,
        R`$\begin{bmatrix} 5 & -3 \\ -2 & 1 \end{bmatrix}$`
      ],
      correct: ["B"],
      steps: [
        { title: "Read the facts backwards",
          hint: R`$\mathbf{Ax} = \mathbf{y}$ means $\mathbf{A}^{-1}\mathbf{y} = \mathbf{x}$.`,
          work: R`$\mathbf{A}^{-1}\mathbf{e}_1 = (1, 2)$ and $\mathbf{A}^{-1}\mathbf{e}_2 = (3, 5)$.` },
        { title: "Assemble the columns",
          hint: R`$\mathbf{A}^{-1}\mathbf{e}_k$ is column $k$ of $\mathbf{A}^{-1}$.`,
          work: R`$\mathbf{A}^{-1} = \begin{bmatrix} 1 & 3 \\ 2 & 5 \end{bmatrix}$. Choice A puts them in rows; C is $\mathbf{A}$ itself.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L09-3b", variantOf: "L09-3",
      question: R`If $$\mathbf{A}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \quad\text{and}\quad \mathbf{A}\begin{bmatrix} 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \end{bmatrix},$$ then $\mathbf{A}^{-1} =$`,
      choices: [
        R`$\begin{bmatrix} 1 & 2 \\ 1 & 3 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$`,
        R`$\begin{bmatrix} 2 & -1 \\ -1 & 1 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1 & 1 \\ 2 & 3 \end{bmatrix}$`
      ],
      correct: ["B"],
      steps: [
        { title: "Invert the facts",
          hint: R`Swap input and output in each fact.`,
          work: R`$\mathbf{A}^{-1}(1, 0) = (1, 1)$ and $\mathbf{A}^{-1}(1, 1) = (2, 3)$.` },
        { title: "Second column by linearity",
          hint: R`$\mathbf{e}_2 = (1, 1) - (1, 0)$.`,
          work: R`$\mathbf{A}^{-1}\mathbf{e}_2 = (2, 3) - (1, 1) = (1, 2)$, so $\mathbf{A}^{-1} = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$.
                  Check: its inverse is $\begin{bmatrix} 2 & -1 \\ -1 & 1 \end{bmatrix}$, which maps $(1,1) \mapsto (1,0)$ ✓ and $(2,3) \mapsto (1,1)$ ✓` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L09-4a", variantOf: "L09-4",
      question: R`You are given $$\mathbf{L} = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 3 & 4 & 1 \end{bmatrix} \quad\text{and}\quad \mathbf{L}^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ c & -4 & 1 \end{bmatrix}.$$ What is $c$?`,
      choices: [R`$-3$`, R`$5$`, R`$11$`, R`$-5$`],
      correct: ["B"],
      steps: [
        { title: "Use one entry of LL⁻¹ = I",
          hint: R`$c$ is at position $(3,1)$. Which entry of the product involves it?`,
          work: R`Row 3 of $\mathbf{L}$ times column 1 of $\mathbf{L}^{-1}$ must equal $0$.` },
        { title: "Compute",
          hint: R`$[3\ \ 4\ \ 1]\cdot[1\ \ -2\ \ c]^T$.`,
          work: R`$$3 - 8 + c = 0 \Rightarrow c = 5$$ Choice A, $-3$, is the trap: it just negates the entry of $\mathbf{L}$.` }
      ],
      answer: R`<b>B</b>: $\;c = 5$.`
    },

    {
      id: "L09-4b", variantOf: "L09-4",
      question: R`You are given $$\mathbf{L} = \begin{bmatrix} 2 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 3 & 1 \end{bmatrix} \quad\text{and}\quad \mathbf{L}^{-1} = \begin{bmatrix} 1/2 & 0 & 0 \\ -1/2 & 1 & 0 \\ c & -3 & 1 \end{bmatrix}.$$ What is $c$?`,
      choices: [R`$0$`, R`$-3/2$`, R`$3/2$`, R`$3$`],
      correct: ["C"],
      steps: [
        { title: "Pick the entry",
          hint: R`Row 3 of $\mathbf{L}$ times column 1 of $\mathbf{L}^{-1}$.`,
          work: R`$$0\cdot\tfrac12 + 3\cdot\left(-\tfrac12\right) + 1\cdot c = 0 \Rightarrow c = \frac32$$` },
        { title: "Cross-check",
          hint: R`Use $\mathbf{L}^{-1}\mathbf{L} = \mathbf{I}$, row 3 times column 1.`,
          work: R`$c\cdot 2 + (-3)(1) + 1\cdot 0 = 3 - 3 = 0$ ✓` }
      ],
      answer: R`<b>C</b>: $\;c = 3/2$.`
    },

    {
      id: "L09-5a", variantOf: "L09-5",
      difficulty: 2,
      question: R`If $$\begin{bmatrix} a & 0 & 0 \\ b & d & 0 \\ c & e & f \end{bmatrix}^{-1} = \begin{bmatrix} p & 0 & 0 \\ q & s & 0 \\ r & t & u \end{bmatrix}, \quad\text{then}\quad \begin{bmatrix} a & b & c \\ 0 & d & e \\ 0 & 0 & f \end{bmatrix}^{-1} =$$`,
      choices: [
        R`$\begin{bmatrix} p & 0 & 0 \\ q & s & 0 \\ r & t & u \end{bmatrix}$`,
        R`$\begin{bmatrix} u & t & r \\ 0 & s & q \\ 0 & 0 & p \end{bmatrix}$`,
        R`$\begin{bmatrix} p & q & r \\ 0 & s & t \\ 0 & 0 & u \end{bmatrix}$`,
        R`$\begin{bmatrix} 1/a & 1/b & 1/c \\ 0 & 1/d & 1/e \\ 0 & 0 & 1/f \end{bmatrix}$`
      ],
      correct: ["C"],
      steps: [
        { title: "Recognise the transpose",
          hint: R`How is the new matrix related to the original $\mathbf{L}$?`,
          work: R`It is $\mathbf{L}^T$.` },
        { title: "Inverse of a transpose",
          hint: R`$(\mathbf{L}^T)^{-1} = (\mathbf{L}^{-1})^T$.`,
          work: R`$(\mathbf{L}^T)^{-1} = \mathbf{M}^T = \begin{bmatrix} p & q & r \\ 0 & s & t \\ 0 & 0 & u \end{bmatrix}$. Choice D inverts entry by entry, which is only right on the diagonal.` }
      ],
      answer: R`<b>C</b>.`
    },

    {
      id: "L09-5b", variantOf: "L09-5",
      question: R`If $$\begin{bmatrix} a & 0 & 0 \\ b & d & 0 \\ c & e & f \end{bmatrix}^{-1} = \begin{bmatrix} p & 0 & 0 \\ q & s & 0 \\ r & t & u \end{bmatrix}, \quad\text{then}\quad \begin{bmatrix} f & e & c \\ 0 & d & b \\ 0 & 0 & a \end{bmatrix}^{-1} =$$`,
      choices: [
        R`$\begin{bmatrix} p & q & r \\ 0 & s & t \\ 0 & 0 & u \end{bmatrix}$`,
        R`$\begin{bmatrix} u & r & t \\ 0 & s & q \\ 0 & 0 & p \end{bmatrix}$`,
        R`$\begin{bmatrix} u & 0 & 0 \\ t & s & 0 \\ r & q & p \end{bmatrix}$`,
        R`$\begin{bmatrix} u & t & r \\ 0 & s & q \\ 0 & 0 & p \end{bmatrix}$`
      ],
      correct: ["D"],
      steps: [
        { title: "Write T with the reversal matrix",
          hint: R`Let $\mathbf{J}$ be the $3\times3$ reversal (anti-identity) matrix. What does $\mathbf{JLJ}$ do to $\mathbf{L}$?`,
          work: R`$\mathbf{JLJ}$ reverses both the rows and the columns of $\mathbf{L}$: $$\mathbf{JLJ} = \begin{bmatrix} f & e & c \\ 0 & d & b \\ 0 & 0 & a \end{bmatrix} = \mathbf{T}.$$` },
        { title: "Invert",
          hint: R`$\mathbf{J}^{-1} = \mathbf{J}$, and $(\mathbf{XYZ})^{-1} = \mathbf{Z}^{-1}\mathbf{Y}^{-1}\mathbf{X}^{-1}$.`,
          work: R`$\mathbf{T}^{-1} = \mathbf{J}\mathbf{L}^{-1}\mathbf{J} = \mathbf{JMJ}$: reverse the rows and columns of $\mathbf{M}$.` },
        { title: "Apply the reversal",
          hint: R`Read $\mathbf{M}$ backwards, from its bottom-right corner.`,
          work: R`$$\mathbf{JMJ} = \begin{bmatrix} u & t & r \\ 0 & s & q \\ 0 & 0 & p \end{bmatrix}$$ Check: the diagonal entries $u = 1/f$, $s = 1/d$, $p = 1/a$ pair with the diagonal of $\mathbf{T}$ ✓` }
      ],
      answer: R`<b>D</b>.`
    },

    {
      id: "L09-6a", variantOf: "L09-6",
      question: R`Gaussian elimination is applied to the augmented system ` + SYS_A + R`using the rule <em>new row = row + m · (pivot row)</em>, with row 1 as the first pivot row. What multiplier $m$ is used for row 3?`,
      choices: [R`$3$`, R`$-3$`, R`$1/3$`, R`$-1/3$`],
      correct: ["A"],
      steps: [
        { title: "The convention",
          hint: R`Choose $m$ so the first entry of the new row is $0$. Check it on row 2 first.`,
          work: R`Row 2: $4 + m(2) = 0 \Rightarrow m = -2$, giving $[\,0\ \ 3\ \ 3 \mid 3\,]$.` },
        { title: "Solve for m on row 3",
          hint: R`$-6 + m(2) = 0$.`,
          work: R`$m = 3$, giving $[\,-6 + 6\ \ \ 2 + 3\ \ \ 3 - 3 \mid -5 + 15\,] = [\,0\ \ 5\ \ 0 \mid 10\,]$.` }
      ],
      answer: R`<b>A</b>: $\;m = 3$.`
    },

    {
      id: "L09-6b", variantOf: "L09-6",
      question: R`After the first stage of elimination on ` + SYS_A + R`the lower rows are $[\,0\ \ 3\ \ 3 \mid 3\,]$ and $[\,0\ \ 5\ \ 0 \mid 10\,]$. With the rule <em>new row = row + m · (pivot row)</em> and $[\,0\ \ 3\ \ 3 \mid 3\,]$ as the second pivot row, what multiplier $m$ is applied to the third row?`,
      choices: [R`$5/3$`, R`$-5/3$`, R`$3/5$`, R`$-3/5$`],
      correct: ["B"],
      steps: [
        { title: "Zero the second entry",
          hint: R`$5 + m(3) = 0$.`,
          work: R`$m = -5/3$.` },
        { title: "Apply it",
          hint: R`Update every entry of the third row.`,
          work: R`$[\,0\ \ 5\ \ 0 \mid 10\,] - \tfrac53[\,0\ \ 3\ \ 3 \mid 3\,] = [\,0\ \ 0\ \ -5 \mid 5\,]$: the system is now upper triangular.` }
      ],
      answer: R`<b>B</b>: $\;m = -5/3$.`
    },

    {
      id: "L09-7a", variantOf: "L09-7",
      question: R`Solve the system ` + SYS_A + R`by Gaussian elimination. What is $x_3$?`,
      choices: [R`$-1$`, R`$1$`, R`$5$`, R`$-5$`],
      correct: ["A"],
      steps: [
        { title: "Eliminate",
          hint: R`Use multipliers $-2$ and $3$ on rows 2 and 3, then $-5/3$ on the new row 3.`,
          work: R`$$\begin{array}{rrr|r} 2 & 1 & -1 & 5 \\ 0 & 3 & 3 & 3 \\ 0 & 0 & -5 & 5 \end{array}$$` },
        { title: "Solve the last equation",
          hint: R`$-5x_3 = 5$.`,
          work: R`$x_3 = -1$.` },
        { title: "Back-substitute (check)",
          hint: R`Use rows 2 and 1, then check row 3 of the original system.`,
          work: R`$3x_2 - 3 = 3 \Rightarrow x_2 = 2$; $\;2x_1 + 2 + 1 = 5 \Rightarrow x_1 = 1$. Check: $-6 + 4 - 3 = -5$ ✓` }
      ],
      answer: R`<b>A</b>: $\;x_3 = -1$ (full solution $(1, 2, -1)$).`
    },

    {
      id: "L09-7b", variantOf: "L09-7",
      question: R`Solve the system ` + SYS_B + R`by Gaussian elimination. What is $x_3$?`,
      choices: [R`$1$`, R`$2$`, R`$0$`, R`$-1$`],
      correct: ["A"],
      steps: [
        { title: "First stage",
          hint: R`Multipliers $-2$ (row 2) and $-1$ (row 3).`,
          work: R`Rows become $[\,0\ \ 1\ \ 1 \mid 0\,]$ and $[\,0\ \ 1\ \ 3 \mid 2\,]$.` },
        { title: "Second stage",
          hint: R`Multiplier $-1$ on the third row.`,
          work: R`$[\,0\ \ 0\ \ 2 \mid 2\,] \Rightarrow x_3 = 1$.` },
        { title: "Back-substitute (check)",
          hint: R`Find $x_2$, then $x_1$.`,
          work: R`$x_2 + 1 = 0 \Rightarrow x_2 = -1$; $\;x_1 - 2 + 1 = 1 \Rightarrow x_1 = 2$. Check row 3: $2 - 3 + 4 = 3$ ✓` }
      ],
      answer: R`<b>A</b>: $\;x_3 = 1$ (full solution $(2, -1, 1)$).`
    }

  ]);
})();

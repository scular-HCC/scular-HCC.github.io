/* Lecture 8: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(8, [

    {
      id: "L08-1a", variantOf: "L08-1",
      question: R`In which (one or more) of the following instances does $\mathbf{AB} = \mathbf{BA}$ hold?`,
      choices: [
        R`$\mathbf{A} = 2\mathbf{I}$ and $\mathbf{B}$ is any square matrix of the same size.`,
        R`$\mathbf{A}$ is a $2\times2$ counterclockwise rotation by $\pi/3$ and $\mathbf{B}$ is a $2\times2$ counterclockwise rotation by $\pi/5$.`,
        R`$\mathbf{A}$ is a $2\times2$ counterclockwise rotation by $\pi/2$ and $\mathbf{B}$ is reflection about the horizontal axis.`,
        R`$\mathbf{A}$ is invertible and $\mathbf{B} = \mathbf{A}^{-1}$.`
      ],
      multi: true,
      correct: ["A", "B", "D"],
      steps: [
        { title: "Test A and B",
          hint: R`A scalar multiple of $\mathbf{I}$ commutes with everything. Does the order of two rotations matter?`,
          work: R`A. $(2\mathbf{I})\mathbf{B} = 2\mathbf{B} = \mathbf{B}(2\mathbf{I})$ ✓<br>
                  B. $\mathbf{R}(\alpha)\mathbf{R}(\beta) = \mathbf{R}(\alpha+\beta) = \mathbf{R}(\beta)\mathbf{R}(\alpha)$ ✓` },
        { title: "Test C",
          hint: R`Multiply $\mathbf{R} = \begin{bmatrix}0&-1\\1&0\end{bmatrix}$ and $\mathbf{F} = \begin{bmatrix}1&0\\0&-1\end{bmatrix}$ in both orders.`,
          work: R`$\mathbf{RF} = \begin{bmatrix}0&1\\1&0\end{bmatrix}$ but $\mathbf{FR} = \begin{bmatrix}0&-1\\-1&0\end{bmatrix}$ ✗` },
        { title: "Test D",
          hint: R`What are $\mathbf{AA}^{-1}$ and $\mathbf{A}^{-1}\mathbf{A}$?`,
          work: R`Both equal $\mathbf{I}$ ✓` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>D</b>.`
    },

    {
      id: "L08-1b", variantOf: "L08-1",
      question: R`In which (one or more) of the following instances does $\mathbf{AB} = \mathbf{BA}$ hold?`,
      choices: [
        R`$\mathbf{A} = \begin{bmatrix}1&1\\0&1\end{bmatrix}$ and $\mathbf{B} = \begin{bmatrix}1&0\\1&1\end{bmatrix}$.`,
        R`$\mathbf{A} = \mathbf{M}^2$ and $\mathbf{B} = \mathbf{M}^3$ for some square matrix $\mathbf{M}$.`,
        R`$\mathbf{A}$ is $2\times3$ and $\mathbf{B}$ is $3\times2$.`,
        R`$\mathbf{A}$ is projection onto the horizontal axis and $\mathbf{B}$ is projection onto the vertical axis (of the same plane).`
      ],
      multi: true,
      correct: ["B", "D"],
      steps: [
        { title: "Test A",
          hint: R`Multiply both ways.`,
          work: R`$\mathbf{AB} = \begin{bmatrix}2&1\\1&1\end{bmatrix}$, $\;\mathbf{BA} = \begin{bmatrix}1&1\\1&2\end{bmatrix}$ ✗` },
        { title: "Test B and C",
          hint: R`Use associativity for B. For C, compare the sizes of $\mathbf{AB}$ and $\mathbf{BA}$.`,
          work: R`B. $\mathbf{M}^2\mathbf{M}^3 = \mathbf{M}^5 = \mathbf{M}^3\mathbf{M}^2$ ✓<br>
                  C. $\mathbf{AB}$ is $2\times2$ and $\mathbf{BA}$ is $3\times3$: they cannot be equal ✗` },
        { title: "Test D",
          hint: R`Write both projections as diagonal matrices.`,
          work: R`$\begin{bmatrix}1&0\\0&0\end{bmatrix}$ and $\begin{bmatrix}0&0\\0&1\end{bmatrix}$ are diagonal; both products are the zero matrix ✓` }
      ],
      answer: R`<b>B</b> and <b>D</b>.`
    },

    {
      id: "L08-2a", variantOf: "L08-2",
      question: R`Let $$\mathbf{A} = \begin{bmatrix} \cos(\pi/6) & -\sin(\pi/6) \\ \sin(\pi/6) & \cos(\pi/6) \end{bmatrix}, \quad \mathbf{B} = \begin{bmatrix} \cos(\pi/4) & \sin(\pi/4) \\ -\sin(\pi/4) & \cos(\pi/4) \end{bmatrix}.$$ Which pair $(m, n)$ gives $\mathbf{A}^m\mathbf{B}^n = -\mathbf{I}$?`,
      choices: [R`$(3, 2)$`, R`$(6, 4)$`, R`$(6, 8)$`, R`$(3, 4)$`],
      correct: ["C"],
      steps: [
        { title: "Identify the angles",
          hint: R`$\mathbf{B}$ has the sine signs swapped compared with the standard rotation.`,
          work: R`$\mathbf{A} = \mathbf{R}(\pi/6)$, $\;\mathbf{B} = \mathbf{R}(-\pi/4)$, and $-\mathbf{I} = \mathbf{R}(\pi)$.` },
        { title: "Test each pair",
          hint: R`Need $m\pi/6 - n\pi/4 \equiv \pi \pmod{2\pi}$.`,
          work: R`$(3,2)$: $\pi/2 - \pi/2 = 0$ ✗<br>
                  $(6,4)$: $\pi - \pi = 0$ ✗<br>
                  $(6,8)$: $\pi - 2\pi = -\pi \equiv \pi$ ✓<br>
                  $(3,4)$: $\pi/2 - \pi = -\pi/2$ ✗` }
      ],
      answer: R`<b>C</b>: $\;(m, n) = (6, 8)$.`
    },

    {
      id: "L08-2b", variantOf: "L08-2",
      question: R`Let $\mathbf{A} = \mathbf{R}(\pi/5)$ and $\mathbf{B} = \begin{bmatrix} \cos(2\pi/3) & \sin(2\pi/3) \\ -\sin(2\pi/3) & \cos(2\pi/3) \end{bmatrix}$, where $\mathbf{R}(\theta)$ is counterclockwise rotation by $\theta$. Which pair $(m, n)$ gives $\mathbf{A}^m\mathbf{B}^n = \mathbf{I}$?`,
      choices: [R`$(5, 3)$`, R`$(10, 2)$`, R`$(5, 6)$`, R`$(10, 3)$`],
      correct: ["D"],
      steps: [
        { title: "Identify the angles",
          hint: R`Which rotation is $\mathbf{B}$?`,
          work: R`$\mathbf{B} = \mathbf{R}(-2\pi/3)$. We need $m\pi/5 - 2n\pi/3 \equiv 0 \pmod{2\pi}$.` },
        { title: "Test each pair",
          hint: R`Compute the total angle and reduce mod $2\pi$.`,
          work: R`$(5,3)$: $\pi - 2\pi = -\pi$ ✗<br>
                  $(10,2)$: $2\pi - 4\pi/3 = 2\pi/3$ ✗<br>
                  $(5,6)$: $\pi - 4\pi = -3\pi \equiv \pi$ ✗<br>
                  $(10,3)$: $2\pi - 2\pi = 0$ ✓ (each factor is $\mathbf{I}$ on its own)` }
      ],
      answer: R`<b>D</b>: $\;(m, n) = (10, 3)$.`
    },

    {
      id: "L08-3a", variantOf: "L08-3",
      question: R`Let $$\mathbf{A} = \begin{bmatrix} a & b & c \\ d & e & f \\ p & q & r \\ s & t & u \end{bmatrix}, \qquad \mathbf{B} = \begin{bmatrix} d & e & f \\ a & b & c \\ a & b & c \\ s & t & u \end{bmatrix}.$$ Then $\mathbf{B} = \mathbf{PA}$, where $\mathbf{P} =$`,
      choices: [
        R`$\begin{bmatrix} 0&1&1&0 \\ 1&0&0&0 \\ 0&0&0&0 \\ 0&0&0&1 \end{bmatrix}$`,
        R`$\begin{bmatrix} 0&1&0&0 \\ 1&0&0&0 \\ 1&0&0&0 \\ 0&0&0&1 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1&0&0&0 \\ 0&1&0&0 \\ 0&1&0&0 \\ 0&0&0&1 \end{bmatrix}$`,
        R`$\begin{bmatrix} 0&1&0&0 \\ 1&0&0&0 \\ 1&0&0&0 \\ 0&0&1&0 \end{bmatrix}$`
      ],
      correct: ["B"],
      steps: [
        { title: "Left multiplication picks rows",
          hint: R`To make row $i$ of $\mathbf{B}$ equal to row $k$ of $\mathbf{A}$, row $i$ of $\mathbf{P}$ must be $\mathbf{e}_k^T$.`,
          work: R`Rows of $\mathbf{B}$ come from rows $2, 1, 1, 4$ of $\mathbf{A}$.` },
        { title: "Build P",
          hint: R`Put a single $1$ in each row of $\mathbf{P}$ at the column of the selected row.`,
          work: R`Rows of $\mathbf{P}$: $\mathbf{e}_2^T, \mathbf{e}_1^T, \mathbf{e}_1^T, \mathbf{e}_4^T$: choice B. Choice A is its transpose (which would act on columns); D picks row 3 last instead of row 4.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L08-3b", variantOf: "L08-3",
      question: R`Let $$\mathbf{A} = \begin{bmatrix} a & b & c \\ d & e & f \end{bmatrix}, \qquad \mathbf{B} = \begin{bmatrix} c & a & a \\ f & d & d \end{bmatrix}.$$ Then $\mathbf{B} = \mathbf{AQ}$, where $\mathbf{Q} =$`,
      choices: [
        R`$\begin{bmatrix} 0&0&1 \\ 1&0&0 \\ 1&0&0 \end{bmatrix}$`,
        R`$\begin{bmatrix} 0&0&1 \\ 0&0&0 \\ 1&1&0 \end{bmatrix}$`,
        R`$\begin{bmatrix} 0&1&1 \\ 0&0&0 \\ 1&0&0 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1&1&0 \\ 0&0&0 \\ 0&0&1 \end{bmatrix}$`
      ],
      correct: ["C"],
      steps: [
        { title: "Right multiplication picks columns",
          hint: R`Column $k$ of $\mathbf{AQ}$ is $\mathbf{A}$ times column $k$ of $\mathbf{Q}$.`,
          work: R`Columns of $\mathbf{B}$ are columns $3, 1, 1$ of $\mathbf{A}$, so the columns of $\mathbf{Q}$ are $\mathbf{e}_3, \mathbf{e}_1, \mathbf{e}_1$.` },
        { title: "Write Q",
          hint: R`Place the vectors $\mathbf{e}_3, \mathbf{e}_1, \mathbf{e}_1$ as columns, not rows.`,
          work: R`$$\mathbf{Q} = \begin{bmatrix} 0&1&1 \\ 0&0&0 \\ 1&0&0 \end{bmatrix}$$ Choice A uses them as rows: its first column $(0,1,1)$ would give $b + c$.` }
      ],
      answer: R`<b>C</b>.`
    },

    {
      id: "L08-4a", variantOf: "L08-4",
      question: R`Let $\mathbf{A}$ be $3\times2$, $$\mathbf{P} = \begin{bmatrix} 0&0&1 \\ 1&0&0 \\ 0&1&0 \end{bmatrix}, \qquad \mathbf{B} = \mathbf{PA}.$$ Then $\mathbf{A} = \mathbf{QB}$, where $\mathbf{Q} =$`,
      choices: [
        R`$\begin{bmatrix} 0&0&1 \\ 1&0&0 \\ 0&1&0 \end{bmatrix}$`,
        R`$\begin{bmatrix} 0&1&0 \\ 0&0&1 \\ 1&0&0 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1&0&0 \\ 0&1&0 \\ 0&0&1 \end{bmatrix}$`,
        R`$\begin{bmatrix} 0&0&1 \\ 0&1&0 \\ 1&0&0 \end{bmatrix}$`
      ],
      correct: ["B"],
      steps: [
        { title: "Solve for Q",
          hint: R`Multiply $\mathbf{B} = \mathbf{PA}$ on the left by $\mathbf{P}^{-1}$. What is the inverse of a permutation matrix?`,
          work: R`$\mathbf{A} = \mathbf{P}^{-1}\mathbf{B}$ and $\mathbf{P}^{-1} = \mathbf{P}^T$, so $\mathbf{Q} = \mathbf{P}^T$.` },
        { title: "Transpose and check",
          hint: R`Track the rows: $\mathbf{PA}$ has rows $(\text{row }3, \text{row }1, \text{row }2)$ of $\mathbf{A}$.`,
          work: R`$\mathbf{P}^T = \begin{bmatrix} 0&1&0 \\ 0&0&1 \\ 1&0&0 \end{bmatrix}$ takes rows $(2, 3, 1)$ of $\mathbf{B}$, i.e. rows $(1, 2, 3)$ of $\mathbf{A}$ ✓` }
      ],
      answer: R`<b>B</b>: $\;\mathbf{Q} = \mathbf{P}^T$.`
    },

    {
      id: "L08-4b", variantOf: "L08-4",
      question: R`Let $\mathbf{A}$ be $2\times4$, $$\mathbf{P} = \begin{bmatrix} 0&0&0&1 \\ 1&0&0&0 \\ 0&1&0&0 \\ 0&0&1&0 \end{bmatrix}, \qquad \mathbf{B} = \mathbf{AP}.$$ Then $\mathbf{A} = \mathbf{BQ}$, where $\mathbf{Q} =$`,
      choices: [
        R`$\begin{bmatrix} 0&1&0&0 \\ 0&0&1&0 \\ 0&0&0&1 \\ 1&0&0&0 \end{bmatrix}$`,
        R`$\begin{bmatrix} 0&0&0&1 \\ 1&0&0&0 \\ 0&1&0&0 \\ 0&0&1&0 \end{bmatrix}$`,
        R`$\begin{bmatrix} 0&0&0&1 \\ 0&0&1&0 \\ 0&1&0&0 \\ 1&0&0&0 \end{bmatrix}$`,
        R`$\mathbf{I}$`
      ],
      correct: ["A"],
      steps: [
        { title: "Solve for Q",
          hint: R`Multiply on the right by $\mathbf{P}^{-1}$.`,
          work: R`$\mathbf{BP}^{-1} = \mathbf{A}$, so $\mathbf{Q} = \mathbf{P}^{-1} = \mathbf{P}^T$.` },
        { title: "Transpose",
          hint: R`Row $i$ of $\mathbf{P}^T$ is column $i$ of $\mathbf{P}$.`,
          work: R`Columns of $\mathbf{P}$ are $\mathbf{e}_2, \mathbf{e}_3, \mathbf{e}_4, \mathbf{e}_1$, so $\mathbf{P}^T$ has those as rows: choice A. Check: $\mathbf{PP}^T = \mathbf{I}$ ✓. Choice B is $\mathbf{P}$ itself, which would shift the columns a second time.` }
      ],
      answer: R`<b>A</b>: $\;\mathbf{Q} = \mathbf{P}^T$.`
    }

  ]);
})();

/* Lecture 7: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  ENES222.addQuestions(7, [

    {
      id: "L07-1a", variantOf: "L07-1",
      question: R`Which (one or more) of the following relationships between $\mathbf{x} = (x_1, x_2, x_3)$ and $y$ represent a linear transformation $\mathbf{R}^3 \to \mathbf{R}$?`,
      choices: [R`$y = 2x_1 - x_3$`, R`$y = x_1 x_2$`, R`$y = x_1 + x_2 + 1$`, R`$y = 0$ for every $\mathbf{x}$`],
      multi: true,
      correct: ["A", "D"],
      steps: [
        { title: "Definition of linearity",
          hint: R`$T(\mathbf{x} + \mathbf{x}') = T(\mathbf{x}) + T(\mathbf{x}')$ and $T(c\mathbf{x}) = cT(\mathbf{x})$. A quick necessary test: is $T(\mathbf{0}) = 0$?`,
          work: R`Any map of the form $y = \mathbf{a}^T\mathbf{x}$ is linear. A map with $T(\mathbf{0}) \ne 0$ cannot be linear.` },
        { title: "Test each choice",
          hint: R`Try $c = 2$ on B; evaluate C at $\mathbf{x} = \mathbf{0}$.`,
          work: R`A. $\mathbf{a} = (2, 0, -1)$ ✓<br>
                  B. $T(2\mathbf{x}) = 4x_1x_2 \ne 2T(\mathbf{x})$ ✗<br>
                  C. $T(\mathbf{0}) = 1 \ne 0$ ✗ (affine, not linear)<br>
                  D. the zero map: $\mathbf{a} = \mathbf{0}$ ✓` }
      ],
      answer: R`<b>A</b> and <b>D</b>.`
    },

    {
      id: "L07-1b", variantOf: "L07-1",
      question: R`Which (one or more) of the following relationships between $\mathbf{x} = (x_1, x_2)$ and $y$ represent a linear transformation $\mathbf{R}^2 \to \mathbf{R}$?`,
      choices: [R`$y = |x_1|$`, R`$y = 3x_2$`, R`$y = x_1^2$`, R`$y$ equals the average of $x_1$ and $x_2$`],
      multi: true,
      correct: ["B", "D"],
      steps: [
        { title: "Look for a counterexample",
          hint: R`A negative scale factor $c = -1$ quickly breaks maps that can't go negative.`,
          work: R`A. $|-x_1| = |x_1| \ne -|x_1|$ ✗<br>
                  C. $(-x_1)^2 = x_1^2 \ne -x_1^2$ ✗` },
        { title: "Confirm the linear ones",
          hint: R`Can B and D be written as $\mathbf{a}^T\mathbf{x}$?`,
          work: R`B. $\mathbf{a} = (0, 3)$ ✓<br>
                  D. $y = \tfrac12 x_1 + \tfrac12 x_2$, $\;\mathbf{a} = (\tfrac12, \tfrac12)$ ✓` }
      ],
      answer: R`<b>B</b> and <b>D</b>.`
    },

    {
      id: "L07-2a", variantOf: "L07-2",
      question: R`Let $A$ be the linear transformation $\mathbf{R}^3 \to \mathbf{R}^3$ with $$A(x_1,\, x_2,\, x_3) = (x_2,\; x_3 - x_1,\; 3x_1).$$ Its matrix $\mathbf{A}$ is`,
      choices: [
        R`$\begin{bmatrix} 0 & -1 & 3 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$`,
        R`$\begin{bmatrix} 0 & 1 & 0 \\ -1 & 0 & 1 \\ 3 & 0 & 0 \end{bmatrix}$`,
        R`$\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & -1 \\ 3 & 0 & 0 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 3 \end{bmatrix}$`
      ],
      correct: ["B"],
      steps: [
        { title: "Rows hold the coefficients",
          hint: R`Row $i$ lists the coefficients of $x_1, x_2, x_3$ in output $y_i$.`,
          work: R`$y_1 = x_2 \Rightarrow [0\ \ 1\ \ 0]$<br>
                  $y_2 = -x_1 + x_3 \Rightarrow [-1\ \ 0\ \ 1]$<br>
                  $y_3 = 3x_1 \Rightarrow [3\ \ 0\ \ 0]$` },
        { title: "Check by columns",
          hint: R`Column 1 should be $A(1, 0, 0)$.`,
          work: R`$A(1,0,0) = (0, -1, 3)$, the first column of B ✓. Choice A is the transpose; C has the sign of $x_1$ and $x_3$ swapped.` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L07-2b", variantOf: "L07-2",
      question: R`Let $A$ be the linear transformation $\mathbf{R}^2 \to \mathbf{R}^3$ with $$A(x_1,\, x_2) = (x_1 + x_2,\; 2x_2,\; -x_1).$$ Its matrix $\mathbf{A}$ is`,
      choices: [
        R`$\begin{bmatrix} 1 & 0 & -1 \\ 1 & 2 & 0 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1 & 1 \\ 2 & 0 \\ 0 & -1 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1 & 1 \\ 0 & 2 \\ -1 & 0 \end{bmatrix}$`,
        R`$\begin{bmatrix} 1 & 1 \\ 0 & 2 \\ 1 & 0 \end{bmatrix}$`
      ],
      correct: ["C"],
      steps: [
        { title: "Size of the matrix",
          hint: R`Inputs have 2 components, outputs 3. Which is rows and which is columns?`,
          work: R`$\mathbf{A}$ maps $\mathbf{R}^2 \to \mathbf{R}^3$, so it is $3 \times 2$: one row per output. That rules out A.` },
        { title: "Build each row",
          hint: R`Coefficients of $x_1$ and $x_2$ in each output.`,
          work: R`$y_1 = x_1 + x_2 \Rightarrow [1\ \ 1]$, $\;y_2 = 2x_2 \Rightarrow [0\ \ 2]$, $\;y_3 = -x_1 \Rightarrow [-1\ \ 0]$.` }
      ],
      answer: R`<b>C</b>.`
    },

    {
      id: "L07-3a", variantOf: "L07-3",
      question: R`Which geometric transformation $\mathbf{R}^2 \to \mathbf{R}^2$ does $$\mathbf{A} = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$$ represent?`,
      choices: [
        R`Projection of a point on the horizontal ($x_1$) axis.`,
        R`Reflection of a point about the horizontal ($x_1$) axis.`,
        R`Reflection of a point about the vertical ($x_2$) axis.`,
        R`Rotation of a vector by $\pi$ radians.`
      ],
      correct: ["C"],
      steps: [
        { title: "Apply the matrix",
          hint: R`Compute $\mathbf{A}(x_1, x_2)$.`,
          work: R`$\mathbf{A}(x_1, x_2) = (-x_1, x_2)$: the horizontal coordinate changes sign, the vertical one is kept.` },
        { title: "Interpret",
          hint: R`Which points stay fixed?`,
          work: R`Points on the vertical axis ($x_1 = 0$) are fixed, and every other point is mirrored across it: a reflection about the $x_2$ axis. Rotation by $\pi$ would be $-\mathbf{I}$; a projection has determinant $0$.` }
      ],
      answer: R`<b>C</b>: reflection about the vertical axis.`
    },

    {
      id: "L07-3b", variantOf: "L07-3",
      question: R`Which geometric transformation $\mathbf{R}^2 \to \mathbf{R}^2$ does $$\mathbf{A} = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$$ represent?`,
      choices: [
        R`Counterclockwise rotation by $\pi/2$ radians.`,
        R`Clockwise rotation by $\pi/2$ radians.`,
        R`Reflection about the line $x_2 = x_1$.`,
        R`Reflection about the line $x_2 = -x_1$.`
      ],
      correct: ["B"],
      steps: [
        { title: "Images of the basis vectors",
          hint: R`The columns of $\mathbf{A}$ are $\mathbf{A}\mathbf{e}_1$ and $\mathbf{A}\mathbf{e}_2$.`,
          work: R`$\mathbf{e}_1 = (1, 0) \mapsto (0, -1)$ and $\mathbf{e}_2 = (0, 1) \mapsto (1, 0)$.` },
        { title: "Interpret",
          hint: R`Where does a vector pointing right end up? Compare with $\mathbf{R}(\theta) = \begin{bmatrix}\cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{bmatrix}$.`,
          work: R`Right turns into down: a clockwise quarter turn. Indeed $\mathbf{A} = \mathbf{R}(-\pi/2)$. Reflections have determinant $-1$, but $\det\mathbf{A} = +1$.` }
      ],
      answer: R`<b>B</b>: clockwise rotation by $\pi/2$.`
    },

    {
      id: "L07-4a", variantOf: "L07-4",
      question: R`If $$\mathbf{A} = \begin{bmatrix} 2 & 1 & -3 \\ 0 & 4 & 1 \end{bmatrix} \quad\text{and}\quad \mathbf{x} = \begin{bmatrix} 3 \\ -1 \\ 2 \end{bmatrix},$$ the product $\mathbf{Ax}$ equals`,
      choices: [R`$\begin{bmatrix} -1 \\ -2 \end{bmatrix}$`, R`$\begin{bmatrix} 1 \\ -2 \end{bmatrix}$`, R`$\begin{bmatrix} -1 \\ 2 \end{bmatrix}$`, R`$\begin{bmatrix} 11 \\ -2 \end{bmatrix}$`],
      correct: ["A"],
      steps: [
        { title: "Row-by-column",
          hint: R`Entry $i$ is (row $i$ of $\mathbf{A}$) $\cdot\ \mathbf{x}$.`,
          work: R`$$y_1 = 2(3) + 1(-1) + (-3)(2) = 6 - 1 - 6 = -1$$
                  $$y_2 = 0(3) + 4(-1) + 1(2) = -4 + 2 = -2$$` }
      ],
      answer: R`<b>A</b>: $\;\mathbf{Ax} = (-1, -2)^T$.`
    },

    {
      id: "L07-4b", variantOf: "L07-4",
      question: R`If $$\mathbf{A} = \begin{bmatrix} 1 & -1 \\ 2 & 3 \\ 0 & 5 \end{bmatrix} \quad\text{and}\quad \mathbf{x} = \begin{bmatrix} 4 \\ -2 \end{bmatrix},$$ the product $\mathbf{Ax}$ equals`,
      choices: [R`$\begin{bmatrix} 2 \\ 14 \\ -10 \end{bmatrix}$`, R`$\begin{bmatrix} 6 \\ -2 \\ 10 \end{bmatrix}$`, R`$\begin{bmatrix} 2 \\ 2 \\ -10 \end{bmatrix}$`, R`$\begin{bmatrix} 6 \\ 2 \\ -10 \end{bmatrix}$`],
      correct: ["D"],
      steps: [
        { title: "Dimensions",
          hint: R`$(3 \times 2)(2 \times 1) = ?$`,
          work: R`The result is $3 \times 1$.` },
        { title: "Row-by-column",
          hint: R`Watch the sign of $(-1)(-2)$.`,
          work: R`$$y_1 = 4 + 2 = 6, \quad y_2 = 8 - 6 = 2, \quad y_3 = 0 - 10 = -10$$` }
      ],
      answer: R`<b>D</b>: $\;\mathbf{Ax} = (6, 2, -10)^T$.`
    },

    {
      id: "L07-5a", variantOf: "L07-5",
      question: R`If $$\mathbf{A}\begin{bmatrix} 3 \\ 1 \end{bmatrix} = \mathbf{u} \quad\text{and}\quad \mathbf{A}\begin{bmatrix} 2 \\ 1 \end{bmatrix} = \mathbf{v},$$ then the first column of $\mathbf{A}$ is`,
      choices: [R`$\mathbf{u} + \mathbf{v}$`, R`$\mathbf{u} - \mathbf{v}$`, R`$2\mathbf{u} - 3\mathbf{v}$`, R`$\mathbf{v} - \mathbf{u}$`],
      correct: ["B"],
      steps: [
        { title: "Write e₁ as a combination",
          hint: R`Find $\alpha, \beta$ with $\alpha(3, 1) + \beta(2, 1) = (1, 0)$.`,
          work: R`$3\alpha + 2\beta = 1$, $\;\alpha + \beta = 0 \Rightarrow \beta = -\alpha$, $\;\alpha = 1$, $\beta = -1$.` },
        { title: "Apply linearity",
          hint: R`$\mathbf{A}\mathbf{e}_1$ is the first column.`,
          work: R`$\mathbf{A}\mathbf{e}_1 = \mathbf{A}(3,1) - \mathbf{A}(2,1) = \mathbf{u} - \mathbf{v}$.` }
      ],
      answer: R`<b>B</b>: $\;\mathbf{u} - \mathbf{v}$.`
    },

    {
      id: "L07-5b", variantOf: "L07-5",
      question: R`If $$\mathbf{A}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \mathbf{u} \quad\text{and}\quad \mathbf{A}\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \mathbf{v},$$ then the <em>second</em> column of $\mathbf{A}$ is`,
      choices: [R`$\mathbf{u} - \mathbf{v}$`, R`$(\mathbf{u} + \mathbf{v})/2$`, R`$(\mathbf{u} - \mathbf{v})/2$`, R`$(\mathbf{v} - \mathbf{u})/2$`],
      correct: ["C"],
      steps: [
        { title: "Write e₂ as a combination",
          hint: R`Find $\alpha, \beta$ with $\alpha(1, 1) + \beta(1, -1) = (0, 1)$.`,
          work: R`$\alpha + \beta = 0$, $\;\alpha - \beta = 1 \Rightarrow \alpha = \tfrac12$, $\beta = -\tfrac12$.` },
        { title: "Apply linearity",
          hint: R`$\mathbf{A}\mathbf{e}_2 = \alpha\mathbf{u} + \beta\mathbf{v}$.`,
          work: R`$\mathbf{A}\mathbf{e}_2 = \tfrac12\mathbf{u} - \tfrac12\mathbf{v} = (\mathbf{u} - \mathbf{v})/2$. (The first column would be $(\mathbf{u} + \mathbf{v})/2$, choice B.)` }
      ],
      answer: R`<b>C</b>: $\;(\mathbf{u} - \mathbf{v})/2$.`
    },

    {
      id: "L07-6a", variantOf: "L07-6",
      question: R`If $$\mathbf{A}\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} = \begin{bmatrix} 3 \\ 1 \end{bmatrix} \quad\text{and}\quad \mathbf{A}\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 2 \\ -1 \end{bmatrix},$$ which (one or more) of the following statements are correct?`,
      choices: [
        R`$\mathbf{A}$ is a $2 \times 3$ matrix.`,
        R`The second column of $\mathbf{A}$ is $[\,2\ \ -1\,]^T$.`,
        R`The first column of $\mathbf{A}$ is $[\,3\ \ 1\,]^T$.`,
        R`$\mathbf{A}\,[\,2\ \ 1\ \ 2\,]^T = [\,8\ \ 1\,]^T$.`
      ],
      multi: true,
      correct: ["A", "B", "D"],
      steps: [
        { title: "Size",
          hint: R`Inputs have 3 components, outputs 2.`,
          work: R`$\mathbf{A}$ is $2 \times 3$ ✓ (A).` },
        { title: "What the data determines",
          hint: R`Write the facts in terms of the columns $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$.`,
          work: R`$\mathbf{a}_1 + \mathbf{a}_3 = (3, 1)$ and $\mathbf{a}_2 = (2, -1)$. So B ✓, but $\mathbf{a}_1$ alone is not determined: C ✗.` },
        { title: "Use superposition for D",
          hint: R`Write $(2, 1, 2)$ as a combination of the two known inputs.`,
          work: R`$(2, 1, 2) = 2(1, 0, 1) + (0, 1, 0)$, so $\mathbf{A}(2,1,2) = 2(3, 1) + (2, -1) = (8, 1)$ ✓` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>D</b>.`
    },

    {
      id: "L07-6b", variantOf: "L07-6",
      question: R`If $$\mathbf{A}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 4 \\ 0 \\ 2 \end{bmatrix} \quad\text{and}\quad \mathbf{A}\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 2 \\ 2 \\ 0 \end{bmatrix},$$ which (one or more) of the following statements are correct?`,
      choices: [
        R`$\mathbf{A}$ is a $2 \times 3$ matrix.`,
        R`The first column of $\mathbf{A}$ is $[\,3\ \ 1\ \ 1\,]^T$.`,
        R`$\mathbf{A}\,[\,0\ \ 2\,]^T = [\,2\ \ -2\ \ 2\,]^T$.`,
        R`The columns of $\mathbf{A}$ cannot be determined from the given information.`
      ],
      multi: true,
      correct: ["B", "C"],
      steps: [
        { title: "Size",
          hint: R`Inputs are in $\mathbf{R}^2$, outputs in $\mathbf{R}^3$.`,
          work: R`$\mathbf{A}$ is $3 \times 2$, so A ✗.` },
        { title: "Solve for the columns",
          hint: R`$\mathbf{a}_1 + \mathbf{a}_2 = (4, 0, 2)$ and $\mathbf{a}_1 - \mathbf{a}_2 = (2, 2, 0)$. Add and subtract.`,
          work: R`$\mathbf{a}_1 = (3, 1, 1)$, $\;\mathbf{a}_2 = (1, -1, 1)$. The two inputs span $\mathbf{R}^2$, so everything is determined: B ✓, D ✗.` },
        { title: "Check C",
          hint: R`$(0, 2) = 2\mathbf{e}_2$.`,
          work: R`$\mathbf{A}(0, 2) = 2\mathbf{a}_2 = (2, -2, 2)$ ✓` }
      ],
      answer: R`<b>B</b> and <b>C</b>.`
    },

    {
      id: "L07-7a", variantOf: "L07-7",
      question: R`If $$\mathbf{A} = \begin{bmatrix} 2 & 0 & -1 \\ 1 & 3 & 1 \end{bmatrix} \quad\text{and}\quad \mathbf{B} = \begin{bmatrix} 1 & 2 \\ 0 & -1 \\ 4 & 1 \end{bmatrix},$$ the product $\mathbf{AB}$ equals`,
      choices: [
        R`$\begin{bmatrix} 2 & 3 \\ 5 & 0 \end{bmatrix}$`,
        R`$\begin{bmatrix} -2 & 3 \\ 5 & 0 \end{bmatrix}$`,
        R`$\begin{bmatrix} -2 & 5 \\ 3 & 0 \end{bmatrix}$`,
        R`$\begin{bmatrix} -2 & 3 \\ 5 & 2 \end{bmatrix}$`
      ],
      correct: ["B"],
      steps: [
        { title: "Size of the product",
          hint: R`$(2\times3)(3\times2)$.`,
          work: R`$\mathbf{AB}$ is $2 \times 2$.` },
        { title: "Compute the four entries",
          hint: R`Entry $(i,k)$ = row $i$ of $\mathbf{A}$ · column $k$ of $\mathbf{B}$.`,
          work: R`$$c_{11} = 2 + 0 - 4 = -2, \quad c_{12} = 4 + 0 - 1 = 3$$
                  $$c_{21} = 1 + 0 + 4 = 5, \quad c_{22} = 2 - 3 + 1 = 0$$` }
      ],
      answer: R`<b>B</b>: $\;\begin{bmatrix} -2 & 3 \\ 5 & 0 \end{bmatrix}$.`
    },

    {
      id: "L07-7b", variantOf: "L07-7",
      question: R`Let $$\mathbf{A} = \begin{bmatrix} 1 & 2 \\ -1 & 0 \\ 3 & 1 \end{bmatrix} \quad\text{and}\quad \mathbf{B} = \begin{bmatrix} 2 & 0 & 1 \\ 1 & -1 & 0 \end{bmatrix}.$$ Which (one or more) of the following statements are correct?`,
      choices: [
        R`$\mathbf{AB}$ is $3 \times 3$.`,
        R`$\mathbf{BA}$ is $2 \times 2$.`,
        R`The $(1,1)$ entry of $\mathbf{AB}$ is $4$.`,
        R`The $(3,2)$ entry of $\mathbf{AB}$ is $1$.`
      ],
      multi: true,
      correct: ["A", "B", "C"],
      steps: [
        { title: "Sizes",
          hint: R`Outer dimensions give the size of a product.`,
          work: R`$(3\times2)(2\times3) = 3\times3$ ✓ and $(2\times3)(3\times2) = 2\times2$ ✓` },
        { title: "Two entries of AB",
          hint: R`Row 1 of $\mathbf{A}$ with column 1 of $\mathbf{B}$; row 3 of $\mathbf{A}$ with column 2 of $\mathbf{B}$.`,
          work: R`$(\mathbf{AB})_{11} = 1(2) + 2(1) = 4$ ✓<br>
                  $(\mathbf{AB})_{32} = 3(0) + 1(-1) = -1 \ne 1$ ✗` }
      ],
      answer: R`<b>A</b>, <b>B</b> and <b>C</b>.`
    },

    {
      id: "L07-8a", variantOf: "L07-8",
      question: R`Let $\mathbf{a}$ and $\mathbf{b}$ be real $n$-dimensional column vectors ($n > 1$). If $$\mathbf{C} = \mathbf{a}\mathbf{b}^T\mathbf{b}\mathbf{a}^T,$$ which (one or more) of the following statements are true?`,
      choices: [
        R`$\mathbf{C}$ is an $n \times n$ matrix.`,
        R`$\mathbf{C}$ is a scalar.`,
        R`$\mathbf{C} = \mathbf{C}^T$.`,
        R`Some entries of $\mathbf{C}$ may be negative, depending on $\mathbf{a}$ and $\mathbf{b}$.`
      ],
      multi: true,
      correct: ["A", "C", "D"],
      steps: [
        { title: "Group the middle factor",
          hint: R`$\mathbf{b}^T\mathbf{b}$ is $(1\times n)(n\times1)$.`,
          work: R`$$\mathbf{C} = \mathbf{a}(\mathbf{b}^T\mathbf{b})\mathbf{a}^T = \|\mathbf{b}\|^2\,\mathbf{a}\mathbf{a}^T,$$ a scalar times an outer product: $n \times n$ ✓, not a scalar ✗.` },
        { title: "Symmetry and signs",
          hint: R`What is $(\mathbf{a}\mathbf{a}^T)^T$? What is entry $(i,j)$ of $\mathbf{a}\mathbf{a}^T$?`,
          work: R`$(\mathbf{a}\mathbf{a}^T)^T = \mathbf{a}\mathbf{a}^T$ ✓. Entry $(i,j)$ is $\|\mathbf{b}\|^2 a_i a_j$, negative when $a_i$, $a_j$ have opposite signs, e.g. $\mathbf{a} = (1, -1)$ ✓.` }
      ],
      answer: R`<b>A</b>, <b>C</b> and <b>D</b>.`
    },

    {
      id: "L07-8b", variantOf: "L07-8",
      question: R`Let $\mathbf{a}$ and $\mathbf{b}$ be real $n$-dimensional column vectors ($n > 1$). If $$\mathbf{C} = \mathbf{a}^T\mathbf{b}\,\mathbf{a}^T,$$ which (one or more) of the following statements are true?`,
      choices: [
        R`$\mathbf{C}$ is a $1 \times n$ row vector.`,
        R`$\mathbf{C}$ is an $n \times n$ matrix.`,
        R`$\mathbf{C}$ is a scalar multiple of $\mathbf{a}^T$.`,
        R`The product is undefined because the inner dimensions do not match.`
      ],
      multi: true,
      correct: ["A", "C"],
      steps: [
        { title: "Track the dimensions",
          hint: R`$(1\times n)(n\times1)(1\times n)$: check each inner pair.`,
          work: R`$\mathbf{a}^T\mathbf{b}$ is $1\times1$, and $(1\times1)(1\times n) = 1\times n$. The product is defined (D ✗) and is a row vector (A ✓, B ✗).` },
        { title: "Interpret",
          hint: R`What kind of object is $\mathbf{a}^T\mathbf{b}$?`,
          work: R`$\mathbf{C} = (\mathbf{a}^T\mathbf{b})\,\mathbf{a}^T = \langle\mathbf{a}, \mathbf{b}\rangle\,\mathbf{a}^T$: $\mathbf{a}^T$ scaled by an inner product ✓` }
      ],
      answer: R`<b>A</b> and <b>C</b>.`
    }

  ]);
})();

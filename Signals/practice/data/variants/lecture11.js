/* Lecture 11: practice variants (two per worksheet question). See lecture01.js. */
(function () {
  var R = String.raw;
  var V = R`\begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & j & -1 & -j \\ 1 & -1 & 1 & -1 \\ 1 & -j & -1 & j \end{bmatrix}`;
  ENES222.addQuestions(11, [

    {
      id: "L11-1a", variantOf: "L11-1",
      question: R`If $\mathbf{u} = [\,j\ \ \ 1\ \ \ 2 - j\,]^T$ and $\mathbf{v} = [\,2\ \ \ 3j\ \ \ 1 + j\,]^T$, then $\langle\mathbf{u}, \mathbf{v}\rangle$ equals`,
      choices: [R`$1 + 4j$`, R`$3 + 6j$`, R`$1 - 4j$`, R`$5 + 4j$`],
      correct: ["A"],
      steps: [
        { title: "Conjugate the first argument",
          hint: R`$\langle\mathbf{u}, \mathbf{v}\rangle = \sum_i u_i^{*}v_i$.`,
          work: R`$$\langle\mathbf{u}, \mathbf{v}\rangle = (-j)(2) + (1)(3j) + (2 + j)(1 + j)$$` },
        { title: "Evaluate",
          hint: R`Expand $(2 + j)(1 + j)$.`,
          work: R`$-2j + 3j + (2 + 2j + j - 1) = j + (1 + 3j) = 1 + 4j$. Without the conjugates you would get $3 + 6j$ (choice B).` }
      ],
      answer: R`<b>A</b>: $\;1 + 4j$.`
    },

    {
      id: "L11-1b", variantOf: "L11-1",
      question: R`If $\mathbf{u} = [\,1 - j\ \ \ 2\ \ \ j\,]^T$ and $\mathbf{v} = [\,1 + j\ \ \ -1\ \ \ 3\,]^T$, then $\langle\mathbf{u}, \mathbf{v}\rangle$ equals`,
      choices: [R`$3j$`, R`$-2 + j$`, R`$-2 - j$`, R`$2 - j$`],
      correct: ["C"],
      steps: [
        { title: "Conjugate the first argument",
          hint: R`$\mathbf{u}^{*} = [\,1 + j\ \ 2\ \ -j\,]$.`,
          work: R`$$\langle\mathbf{u}, \mathbf{v}\rangle = (1 + j)(1 + j) + 2(-1) + (-j)(3)$$` },
        { title: "Evaluate",
          hint: R`$(1 + j)^2 = 2j$.`,
          work: R`$2j - 2 - 3j = -2 - j$. Forgetting the conjugate gives $(1-j)(1+j) - 2 + 3j = 3j$ (choice A).` }
      ],
      answer: R`<b>C</b>: $\;-2 - j$.`
    },

    {
      id: "L11-2a", variantOf: "L11-2",
      question: R`If $\mathbf{u} = [\,j\ \ \ 1\ \ \ 2 - j\,]^T$ and $\mathbf{v} = [\,2\ \ \ 3j\ \ \ 1 + j\,]^T$, then $\|\mathbf{u} + \mathbf{v}\|^2$ equals`,
      choices: [R`$14$`, R`$20$`, R`$24$`, R`$34$`],
      correct: ["C"],
      steps: [
        { title: "Add first",
          hint: R`Add entry by entry.`,
          work: R`$\mathbf{u} + \mathbf{v} = [\,2 + j\ \ \ 1 + 3j\ \ \ 3\,]^T$.` },
        { title: "Sum the squared magnitudes",
          hint: R`$|a + jb|^2 = a^2 + b^2$, never $(a + jb)^2$.`,
          work: R`$$|2 + j|^2 + |1 + 3j|^2 + |3|^2 = 5 + 10 + 9 = 24$$` }
      ],
      answer: R`<b>C</b>: $\;24$.`
    },

    {
      id: "L11-2b", variantOf: "L11-2",
      question: R`If $\mathbf{u} = [\,1 - j\ \ \ 2\ \ \ j\,]^T$ and $\mathbf{v} = [\,1 + j\ \ \ -1\ \ \ 3\,]^T$, then $\|\mathbf{u} - \mathbf{v}\|^2$ equals`,
      choices: [R`$13$`, R`$17$`, R`$23$`, R`$27$`],
      correct: ["C"],
      steps: [
        { title: "Subtract first",
          hint: R`Entry by entry.`,
          work: R`$\mathbf{u} - \mathbf{v} = [\,-2j\ \ \ 3\ \ \ -3 + j\,]^T$.` },
        { title: "Sum the squared magnitudes",
          hint: R`$|-2j|^2 = 4$.`,
          work: R`$$4 + 9 + (9 + 1) = 23$$` }
      ],
      answer: R`<b>C</b>: $\;23$.`
    },

    {
      id: "L11-3a", variantOf: "L11-3",
      question: R`Vectors $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$ are mutually orthogonal, each of norm $1$. If $$\mathbf{x} = 2\mathbf{u} - j\mathbf{v} + \mathbf{w}, \qquad \mathbf{y} = j\mathbf{u} + 3\mathbf{v} - \mathbf{w},$$ then $\langle\mathbf{x}, \mathbf{y}\rangle$ equals`,
      choices: [R`$-1 - j$`, R`$-1 + 5j$`, R`$1 + 5j$`, R`$-1 + j$`],
      correct: ["B"],
      steps: [
        { title: "Orthogonality kills cross terms",
          hint: R`$\langle\mathbf{x}, \mathbf{y}\rangle = \sum_i a_i^{*}b_i\|\mathbf{u}_i\|^2$.`,
          work: R`Coefficients $\mathbf{a} = (2, -j, 1)$, $\mathbf{b} = (j, 3, -1)$, all norms $1$.` },
        { title: "Sum",
          hint: R`$(-j)^{*} = j$.`,
          work: R`$$2(j) + (j)(3) + (1)(-1) = -1 + 5j$$ Without conjugating, $-j \cdot 3 = -3j$ would give $-1 - j$ (choice A).` }
      ],
      answer: R`<b>B</b>: $\;-1 + 5j$.`
    },

    {
      id: "L11-3b", variantOf: "L11-3",
      question: R`Vectors $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$ are mutually orthogonal, each of norm $\sqrt3$. If $$\mathbf{x} = j\mathbf{u} + \mathbf{v}, \qquad \mathbf{y} = (2 - j)\mathbf{u} + 4j\mathbf{v} + 5\mathbf{w},$$ then $\langle\mathbf{x}, \mathbf{y}\rangle$ equals`,
      choices: [R`$-3 + 6j$`, R`$-1 + 2j$`, R`$3 + 18j$`, R`$-3 - 6j$`],
      correct: ["A"],
      steps: [
        { title: "Coefficient products",
          hint: R`$\mathbf{x}$ has no $\mathbf{w}$ term, so the $5\mathbf{w}$ in $\mathbf{y}$ contributes nothing.`,
          work: R`$$(j)^{*}(2 - j) + (1)(4j) = -j(2 - j) + 4j = -2j - 1 + 4j = -1 + 2j$$` },
        { title: "Include the norms",
          hint: R`$\|\mathbf{u}_i\|^2 = 3$.`,
          work: R`$\langle\mathbf{x}, \mathbf{y}\rangle = 3(-1 + 2j) = -3 + 6j$. Choice B forgets the factor $3$.` }
      ],
      answer: R`<b>A</b>: $\;-3 + 6j$.`
    },

    {
      id: "L11-4a", variantOf: "L11-4",
      question: R`If $$` + V + R`\begin{bmatrix} c_0 \\ c_1 \\ c_2 \\ c_3 \end{bmatrix} = \begin{bmatrix} s_0 \\ s_1 \\ s_2 \\ s_3 \end{bmatrix},$$ then $4c_1$ equals`,
      choices: [R`$s_0 + s_1 + s_2 + s_3$`, R`$s_0 + js_1 - s_2 - js_3$`, R`$s_0 - s_1 + s_2 - s_3$`, R`$s_0 - js_1 - s_2 + js_3$`],
      correct: ["D"],
      steps: [
        { title: "Orthogonal columns",
          hint: R`$4c_k = \mathbf{v}_k^H\mathbf{s}$: conjugate column $k$ and take the inner product.`,
          work: R`The columns are orthogonal with squared norm $4$, so $c_k = \mathbf{v}_k^H\mathbf{s}/4$.` },
        { title: "Use column 1",
          hint: R`Column 1 (counting from 0) is $(1, j, -1, -j)$. Conjugate it.`,
          work: R`$\mathbf{v}_1^H = [\,1\ \ -j\ \ -1\ \ j\,]$, so $4c_1 = s_0 - js_1 - s_2 + js_3$. Choice B forgets the conjugate (it is $4c_3$).` }
      ],
      answer: R`<b>D</b>.`
    },

    {
      id: "L11-4b", variantOf: "L11-4",
      question: R`With the same $4\times4$ matrix, $$\mathbf{s} = ` + V + R`\begin{bmatrix} 2 \\ 0 \\ 1 \\ 0 \end{bmatrix}.$$ Then $\mathbf{s} =$`,
      choices: [R`$[\,2\ \ 0\ \ 1\ \ 0\,]^T$`, R`$[\,3\ \ 1\ \ 3\ \ 1\,]^T$`, R`$[\,3\ \ -1\ \ 3\ \ -1\,]^T$`, R`$[\,1\ \ 3\ \ 1\ \ 3\,]^T$`],
      correct: ["B"],
      steps: [
        { title: "Combination of columns",
          hint: R`$\mathbf{Vc} = \sum_k c_k\mathbf{v}_k$. Only $c_0$ and $c_2$ are nonzero.`,
          work: R`$\mathbf{s} = 2\mathbf{v}_0 + \mathbf{v}_2 = 2(1,1,1,1) + (1,-1,1,-1)$.` },
        { title: "Add",
          hint: R`Entry by entry.`,
          work: R`$\mathbf{s} = (3, 1, 3, 1)$. Check: $4c_0 = \mathbf{v}_0^H\mathbf{s} = 8 \Rightarrow c_0 = 2$ ✓` }
      ],
      answer: R`<b>B</b>.`
    },

    {
      id: "L11-5a", variantOf: "L11-5",
      question: R`Vectors $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$ are mutually orthogonal with $\|\mathbf{u}\| = 2$, $\|\mathbf{v}\| = 1$, $\|\mathbf{w}\| = 2$. Let $\mathbf{s} = 3\mathbf{u} - 4\mathbf{v} + j\mathbf{w}$. If $\hat{\mathbf{s}}$ is the projection of $\mathbf{s}$ onto the subspace spanned by $\mathbf{v}$ and $\mathbf{w}$, then $\|\hat{\mathbf{s}}\|^2$ equals`,
      choices: [R`$12$`, R`$20$`, R`$36$`, R`$56$`],
      correct: ["B"],
      steps: [
        { title: "Projection keeps the in-subspace terms",
          hint: R`In an orthogonal basis, projecting drops the terms outside the subspace.`,
          work: R`$\hat{\mathbf{s}} = -4\mathbf{v} + j\mathbf{w}$.` },
        { title: "Norm",
          hint: R`$\|\sum c_i\mathbf{u}_i\|^2 = \sum |c_i|^2\|\mathbf{u}_i\|^2$. What is $|j|^2$?`,
          work: R`$$\|\hat{\mathbf{s}}\|^2 = 16(1) + |j|^2(4) = 16 + 4 = 20$$ Choice A uses $j^2 = -1$ instead of $|j|^2 = 1$; C is the error $\|3\mathbf{u}\|^2$; D is $\|\mathbf{s}\|^2$.` }
      ],
      answer: R`<b>B</b>: $\;20$.`
    },

    {
      id: "L11-5b", variantOf: "L11-5",
      question: R`Vectors $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$ are mutually orthogonal with $\|\mathbf{u}\| = 1$, $\|\mathbf{v}\| = 2$, $\|\mathbf{w}\| = 1$. Let $\mathbf{s} = 2\mathbf{u} + (1 + j)\mathbf{v} - 3\mathbf{w}$. If $\hat{\mathbf{s}}$ is the projection of $\mathbf{s}$ onto the line spanned by $\mathbf{u}$, then $\|\mathbf{s} - \hat{\mathbf{s}}\|$ equals`,
      choices: [R`$\sqrt{17}$`, R`$17$`, R`$\sqrt{11}$`, R`$\sqrt{21}$`],
      correct: ["A"],
      steps: [
        { title: "Error vector",
          hint: R`The projection is $2\mathbf{u}$; the error is everything else.`,
          work: R`$\mathbf{s} - \hat{\mathbf{s}} = (1 + j)\mathbf{v} - 3\mathbf{w}$.` },
        { title: "Its norm",
          hint: R`$|1 + j|^2 = 2$ and $\|\mathbf{v}\|^2 = 4$.`,
          work: R`$$\|\mathbf{s} - \hat{\mathbf{s}}\|^2 = 2(4) + 9(1) = 17 \Rightarrow \|\mathbf{s} - \hat{\mathbf{s}}\| = \sqrt{17}$$ Choice B is the squared norm; C forgets $\|\mathbf{v}\|^2$.` }
      ],
      answer: R`<b>A</b>: $\;\sqrt{17}$.`
    },

    {
      id: "L11-6a", variantOf: "L11-6",
      question: R`Let $$\mathbf{s} = ` + V + R`\begin{bmatrix} 4 \\ 1 \\ 2 \\ 1 \end{bmatrix}.$$ If $\hat{\mathbf{s}}$ has the form $[\,a\ \ a\ \ a\ \ a\,]^T$, the smallest attainable value of $\|\mathbf{s} - \hat{\mathbf{s}}\|^2$ equals`,
      choices: [R`$0$`, R`$6$`, R`$24$`, R`$64$`],
      correct: ["C"],
      steps: [
        { title: "Best a",
          hint: R`The $\mathbf{v}_0$-component of $\mathbf{s} = \mathbf{Vc}$ is carried by $c_0$ alone.`,
          work: R`The columns are orthogonal, so the best $a$ is $c_0 = 4$.` },
        { title: "Residual by Pythagoras",
          hint: R`The residual is $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3$, each column of squared norm $4$.`,
          work: R`$$\|\mathbf{s} - \hat{\mathbf{s}}\|^2 = 4(|c_1|^2 + |c_2|^2 + |c_3|^2) = 4(1 + 4 + 1) = 24$$` },
        { title: "Check directly",
          hint: R`Form $\mathbf{s}$ row by row.`,
          work: R`$\mathbf{s} = (8, 2, 4, 2)$ and $(8-4)^2 + (2-4)^2 + 0 + (2-4)^2 = 16 + 4 + 4 = 24$ ✓` }
      ],
      answer: R`<b>C</b>: $\;24$.`
    },

    {
      id: "L11-6b", variantOf: "L11-6",
      question: R`Let $$\mathbf{s} = ` + V + R`\begin{bmatrix} 3 \\ 2j \\ 1 \\ -2j \end{bmatrix}.$$ If $\hat{\mathbf{s}}$ has the form $[\,a\ \ b\ \ a\ \ b\,]^T$, the smallest attainable value of $\|\mathbf{s} - \hat{\mathbf{s}}\|^2$ equals`,
      choices: [R`$8$`, R`$16$`, R`$32$`, R`$40$`],
      correct: ["C"],
      steps: [
        { title: "Which subspace?",
          hint: R`Write $(a, b, a, b)$ as a combination of $\mathbf{v}_0 = (1,1,1,1)$ and $\mathbf{v}_2 = (1,-1,1,-1)$.`,
          work: R`$(a, b, a, b) = \tfrac{a+b}{2}\mathbf{v}_0 + \tfrac{a-b}{2}\mathbf{v}_2$, so $\hat{\mathbf{s}}$ ranges over $\operatorname{span}\{\mathbf{v}_0, \mathbf{v}_2\}$.` },
        { title: "Residual",
          hint: R`The projection keeps the $c_0$ and $c_2$ terms; the residual keeps $c_1$ and $c_3$.`,
          work: R`$$\|\mathbf{s} - \hat{\mathbf{s}}\|^2 = 4(|2j|^2 + |-2j|^2) = 4(4 + 4) = 32$$` },
        { title: "Check directly",
          hint: R`Compute $\mathbf{s}$ and fit $a$, $b$.`,
          work: R`$\mathbf{s} = (4, -2, 4, 6)$; best $a = 4$, $b = 2$; residual $0 + 16 + 0 + 16 = 32$ ✓` }
      ],
      answer: R`<b>C</b>: $\;32$.`
    }

  ]);
})();

/*
 * Lecture 1: Complex Numbers
 * Source: ENES 222 Worksheet 02 (questions that draw on Lecture 1).
 *
 * QUESTION FORMAT (copy a block to add a question)
 *   id          unique id, "L<lecture>-<n>"
 *   source      where it came from, shown as a tag ("Worksheet 02 · Q1")
 *   ref         lecture section it practises (from the worksheet solutions)
 *   slide       slide number in the HTML lecture deck to link to (optional)
 *   topic       short topic tag
 *   difficulty  1 = basic, 2 = standard, 3 = challenge
 *   question    the problem statement
 *   figure      optional { src: "figures/<file>.png", alt: "full description" }
 *   choices     optional multiple-choice options, in order A, B, C, ...
 *   multi       true when more than one choice can be correct
 *   correct     letters of the correct choices, e.g. ["C"] or ["A", "C", "D"]
 *   steps       [{ title, hint, work }, ...]: hint is shown first, then the work
 *   answer      final answer shown after the last step
 *
 * Math: $...$ inline, $$...$$ displayed (KaTeX). Text may contain HTML.
 * R`...` keeps backslashes as typed, so write \sqrt, \pi, \theta normally.
 * Never type a dollar sign followed directly by an opening brace inside R`...`.
 */
(function () {
  var R = String.raw;
  ENES222.addQuestions(1, [

    {
      id: "L01-1",
      source: "Worksheet 02 · Q1",
      ref: "Lecture 1 §2 — Coordinate Conversions",
      slide: 7,
      topic: "Rectangular → polar",
      difficulty: 1,
      question: R`The complex number $z$ is plotted below. Its modulus and angle are given by`,
      figure: { src: "figures/w02_B_fig01.png",
                alt: "Complex plane with the point z at real part root 2 and imaginary part minus root 2, in the fourth quadrant; dashed lines mark both coordinates." },
      choices: [
        R`$|z| = \sqrt{2}$ and $\angle z = \pi/4$`,
        R`$|z| = \sqrt{2}$ and $\angle z = -\pi/4$`,
        R`$|z| = 2$ and $\angle z = -\pi/4$`,
        R`$|z| = 2$ and $\angle z = -1$`
      ],
      correct: ["C"],
      steps: [
        { title: "Read the coordinates",
          hint: R`Follow the dashed lines from $z$ to each axis. What are $x = \operatorname{Re}\{z\}$ and $y = \operatorname{Im}\{z\}$?`,
          work: R`The dashed lines put $z$ at $x = \sqrt{2}$, $\;y = -\sqrt{2}$.` },
        { title: "Modulus",
          hint: R`The modulus is the distance from the origin: $|z| = \sqrt{x^2 + y^2}$.`,
          work: R`$$|z| = \sqrt{(\sqrt{2})^2 + (-\sqrt{2})^2} = \sqrt{2 + 2} = 2$$` },
        { title: "Angle",
          hint: R`Which quadrant is $z$ in? What does $|x| = |y|$ tell you about the direction?`,
          work: R`$x > 0$ and $y < 0$, so $z$ is in the fourth quadrant, and $|x| = |y|$ puts it on the diagonal:
                  $$\angle z = \tan^{-1}\!\left(\frac{-\sqrt2}{\sqrt2}\right) = \tan^{-1}(-1) = -\frac{\pi}{4}$$
                  No $\pi$ correction is needed because $x > 0$.` },
        { title: "Eliminate the distractors",
          hint: R`Check each choice against both results. Careful with D: is $-1$ rad the same as $-\pi/4$?`,
          work: R`A and B have the wrong modulus. D is a trap: $-1\ \text{rad} \approx -57^\circ$, while $-\pi/4 = -45^\circ$.` }
      ],
      answer: R`<b>C</b>: $\;|z| = 2$ and $\angle z = -\pi/4$.`
    },

    {
      id: "L01-2",
      source: "Worksheet 02 · Q3",
      ref: "Lecture 1 §4 — Vector Interpretation: Scaling and Addition",
      slide: 14,
      topic: "Subtraction",
      difficulty: 1,
      question: R`If $z_1$ and $z_2$ are as plotted below, what is the angle of the difference $z_1 - z_2$?`,
      figure: { src: "figures/w02_B_fig02.png",
                alt: "Complex plane showing z1 at 3 + 2j and z2 at 3 − 2j, one above and one below the real axis at Re = 3." },
      choices: [ R`$0$`, R`$\pi/2$`, R`$\pi$`, R`$-\pi/2$` ],
      correct: ["B"],
      steps: [
        { title: "Read the two points",
          hint: R`Write each point as $x + jy$ from the plot.`,
          work: R`$z_1 = 3 + 2j$ and $z_2 = 3 - 2j$.` },
        { title: "Subtract",
          hint: R`Addition and subtraction are done in rectangular form, part by part. Convert to polar only at the end.`,
          work: R`$$z_1 - z_2 = (3 - 3) + j\big(2 - (-2)\big) = 0 + 4j = 4j$$` },
        { title: "Angle of the result",
          hint: R`Where does a positive multiple of $j$ sit on the complex plane?`,
          work: R`$4j$ lies on the positive imaginary axis, pointing straight up, so
                  $$\angle(z_1 - z_2) = \frac{\pi}{2}$$` }
      ],
      answer: R`<b>B</b>: $\;\angle(z_1 - z_2) = \pi/2$.`
    },

    {
      id: "L01-3",
      source: "Worksheet 02 · Q4",
      ref: "Lecture 1 §4 — Vector Interpretation: Scaling and Addition",
      slide: 14,
      topic: "Addition & modulus",
      difficulty: 1,
      question: R`If $z_1$ and $z_2$ are as plotted below, what is the value of $|z_1 + z_2|$?`,
      figure: { src: "figures/w02_B_fig03.png",
                alt: "Complex plane showing z1 at 3 + 2j and z2 at −2 + 2j, both at height Im = 2 on either side of the imaginary axis." },
      choices: [ R`$\sqrt{17}$`, R`$\sqrt{21}$`, R`$\sqrt{5}$`, R`None of the above` ],
      correct: ["A"],
      steps: [
        { title: "Read the two points",
          hint: R`Both points are at the same height. What are their real parts?`,
          work: R`$z_1 = 3 + 2j$ and $z_2 = -2 + 2j$.` },
        { title: "Add componentwise",
          hint: R`Add the real parts together and the imaginary parts together.`,
          work: R`$$z_1 + z_2 = (3 - 2) + j(2 + 2) = 1 + 4j$$` },
        { title: "Take the modulus",
          hint: R`$|x + jy| = \sqrt{x^2 + y^2}$.`,
          work: R`$$|z_1 + z_2| = \sqrt{1^2 + 4^2} = \sqrt{17} \approx 4.12$$` },
        { title: "Sanity check",
          hint: R`Is $|z_1 + z_2|$ equal to $|z_1| + |z_2|$? Use the triangle inequality to check your answer.`,
          work: R`$|z_1| = \sqrt{13} \approx 3.6$ and $|z_2| = \sqrt{8} \approx 2.8$, so $|z_1 + z_2| \le 6.4$, and $\sqrt{17} \approx 4.1$ fits.
                  Adding moduli ($\sqrt{13} + \sqrt{8}$) is the classic error: it only works when both numbers have the same angle.` }
      ],
      answer: R`<b>A</b>: $\;|z_1 + z_2| = \sqrt{17}$.`
    }

  ]);
})();

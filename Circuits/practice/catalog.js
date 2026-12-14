/*
 * ENES-205 Practice Problems: course catalog
 * ------------------------------------------
 * Exam units and lectures, in the same order as the ENES 205 lecture decks
 * (Nilsson & Riedel, Electric Circuits, 12th ed.).
 * Questions for each lecture live in Circuits/practice/data/lectureNN.js
 * and are attached with ENES205.addQuestions(lectureNumber, [...]).
 *
 * To add a new lecture's questions:
 *   1. Create data/lectureNN.js (copy lecture01.js as a template).
 *   2. Add a <script> tag for it in enes205_practice.html.
 * A second, similar problem for each question lives in data/variants/lectureNN.js
 * (variantOf: the original's id). Circuit diagrams are drawn with ENES205.ckt()
 * from schematic.js; see the notes at the top of that file.
 *
 * Question fields (see lecture01.js for examples):
 *   topic, ref, slide           title, lecture section, slide (= PDF page) to review
 *   difficulty                  1 Basic · 2 Standard · 3 Challenge
 *   question                    HTML
 *   choices + correct [+ multi] multiple choice (letters A, B, C …)
 *   input                       typed answer, checked in the browser:
 *       { kind: "num", accept: [2.53], unit: "µC", tol: 0.01 }
 *            numeric answer in the stated unit; tol is relative (default 1%)
 *       { kind: "text", accept: ["470 uF", …] }   spaces and case ignored
 *   steps                       [title, hint, work] for each step of the hand calculation
 *   answer                      HTML final answer
 */
window.ENES205 = {
  units: [
    { num: 1, title: "Circuit Variables, Elements and Resistive Circuits", exam: "Exam 1", lectures: [
      { num: 1,  title: "Circuit Variables",                       file: "ENES205_Lecture_01_CircuitVariables.pdf" },
      { num: 2,  title: "Circuit Elements",                        file: "ENES205_Lecture_02_CircuitElements.pdf" },
      { num: 3,  title: "Simple Resistive Circuits",               file: "ENES205_Lecture_03_SimpleResistiveCircuits.pdf" }
    ]},
    { num: 2, title: "Analysis Techniques, Op Amps, Inductance and Capacitance", exam: "Exam 2", lectures: [
      { num: 4,  title: "Techniques of Circuit Analysis",          file: "ENES205_Lecture_04_TechniquesOfCircuitAnalysis.pdf" },
      { num: 5,  title: "Operational Amplifiers",                  file: "ENES205_Lecture_05_OperationalAmplifiers.pdf" },
      { num: 6,  title: "Inductance, Capacitance and Mutual Inductance", file: "ENES205_Lecture_06_InductanceCapacitance.pdf" }
    ]},
    { num: 3, title: "Transients, Sinusoidal Steady State and AC Power", exam: "Exam 3", lectures: [
      { num: 7,  title: "First-Order RL and RC Circuits",          file: "ENES205_Lecture_07_FirstOrderCircuits.pdf" },
      { num: 8,  title: "Natural and Step Responses of RLC Circuits", file: "ENES205_Lecture_08_RLCCircuits.pdf" },
      { num: 9,  title: "Sinusoidal Steady-State Analysis",        file: "ENES205_Lecture_09_SinusoidalSteadyState.pdf" },
      { num: 10, title: "AC Power I: P, Q, rms and Complex Power", file: "ENES205_Lecture_10_ACPower1.pdf" },
      { num: 11, title: "AC Power II: pf Correction and Maximum Power", file: "ENES205_Lecture_11_ACPower2.pdf" }
    ]}
  ],

  questions: [],

  /* Attach a lecture's questions. Each question gets lecture = n and an id like L06-3.
     A question with variantOf: "<id>" is a second, similar problem: it inherits ref,
     slide, topic and difficulty when it does not set them, gets the id "<id>b" by
     default, and is listed right after the original. */
  addQuestions: function (lecture, list) {
    var qs = window.ENES205.questions;
    list.forEach(function (q, i) {
      q.lecture = lecture;
      q.steps = q.steps.map(function (s) { return Array.isArray(s) ? { title: s[0], hint: s[1], work: s[2] } : s; });
      var at = -1, orig = null;
      if (q.variantOf) {
        qs.forEach(function (o, k) {
          if (o.id === q.variantOf) { orig = o; at = k; }
          else if (o.variantOf === q.variantOf) at = k;
        });
      }
      if (!orig) {
        if (!q.id) q.id = "L" + (lecture < 10 ? "0" : "") + lecture + "-" + (i + 1);
        if (!q.source) q.source = "Lecture " + lecture + " practice";
        qs.push(q); return;
      }
      if (!q.id) q.id = orig.id + "b";
      ["ref", "slide", "topic", "difficulty"].forEach(function (k) { if (q[k] === undefined) q[k] = orig[k]; });
      if (!q.source) q.source = "Second practice problem";
      qs.splice(at + 1, 0, q);
    });
  }
};

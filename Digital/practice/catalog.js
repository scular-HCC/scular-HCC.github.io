/*
 * ENES-246 Practice Problems: course catalog
 * ------------------------------------------
 * Exam units and lectures, in the same order as enes246.html.
 * Questions for each lecture live in Digital/practice/data/lectureNN.js
 * and are attached with ENES246.addQuestions(lectureNumber, [...]).
 *
 * To add a new lecture's questions:
 *   1. Create data/lectureNN.js (copy lecture01.js as a template).
 *   2. Add a <script> tag for it in enes246_practice.html.
 * A second, similar problem for each Set 2 question lives in data/variants/lectureNN.js
 * (variantOf: the original's id). Logic diagrams, waveforms, bit fields, block and
 * state diagrams are drawn by figures.js (ENES246.gates, .timing, .bits, .block,
 * .states, .levels); see the notes at the top of that file.
 *
 * Question fields (see lecture01.js for examples):
 *   topic, ref, slide           title, lecture section, slide (= PDF page) to review
 *   difficulty                  1 Basic · 2 Standard · 3 Challenge
 *   question                    HTML
 *   choices + correct [+ multi] multiple choice (letters A, B, C …)
 *   input                       typed answer, checked in the browser:
 *       { kind: "expr", vars: "ABCD", m: [minterms], dc: [don't cares], lits: n }
 *            any equivalent Boolean expression is accepted; with lits, a
 *            longer (non-minimal) answer is flagged as "equivalent, not minimal"
 *       { kind: "text", accept: ["1011 0110", …] }   spaces and case ignored
 *       { kind: "num",  accept: [43.75], tol: 0.001 } numeric answer
 *   steps                       [title, hint, work] for each step of the hand calculation
 *   answer                      HTML final answer
 */
window.ENES246 = {
  units: [
    { num: 1, title: "Number Systems, Boolean Algebra and Minimization", exam: "Exam 1", lectures: [
      { num: 1,  title: "Number Systems",                          file: "ENES246_Lecture_01_NumberSystems.pdf" },
      { num: 2,  title: "Binary Codes and Logic",                  file: "ENES246_Lecture_02_BinaryCodesAndLogic.pdf" },
      { num: 3,  title: "Boolean Algebra",                         file: "ENES246_Lecture_03_BooleanAlgebra.pdf" },
      { num: 4,  title: "Canonical Forms",                         file: "ENES246_Lecture_04_CanonicalForms.pdf" },
      { num: 5,  title: "Logic Families",                          file: "ENES246_Lecture_05_LogicFamilies.pdf" },
      { num: 6,  title: "Karnaugh Maps",                           file: "ENES246_Lecture_06_KarnaughMaps.pdf" },
      { num: 7,  title: "NAND, NOR and XOR Implementations",       file: "ENES246_Lecture_07_NandNorXor.pdf" },
      { num: 8,  title: "Tabular Minimization",                    file: "ENES246_Lecture_08_TabularMinimization.pdf" },
      { num: 9,  title: "Review for Exam 1",                       file: "ENES246_Lecture_09_Exam1Review.pdf" }
    ]},
    { num: 2, title: "Combinational Logic", exam: "Exam 2", lectures: [
      { num: 10, title: "Combinational Analysis and Design",       file: "ENES246_Lecture_10_CombinationalDesign.pdf" },
      { num: 12, title: "Decoders and Encoders",                   file: "ENES246_Lecture_12_DecodersEncoders.pdf" },
      { num: 13, title: "Multiplexers",                            file: "ENES246_Lecture_13_Multiplexers.pdf" },
      { num: 14, title: "Adders and Subtractors",                  file: "ENES246_Lecture_14_AddersSubtractors.pdf" },
      { num: 15, title: "Decimal Adders, Multipliers and Comparators", file: "ENES246_Lecture_15_DecimalMultiplyCompare.pdf" },
      { num: 16, title: "Review for Exam 2",                       file: "ENES246_Lecture_16_Exam2Review.pdf" }
    ]},
    { num: 3, title: "Sequential Logic, Registers and Counters", exam: "Exam 3", lectures: [
      { num: 18, title: "Latches",                                 file: "ENES246_Lecture_18_Latches.pdf" },
      { num: 19, title: "Flip-Flops",                              file: "ENES246_Lecture_19_FlipFlops.pdf" },
      { num: 20, title: "State Reduction and Design",              file: "ENES246_Lecture_20_StateReductionDesign.pdf" },
      { num: 21, title: "Registers and Ripple Counters",           file: "ENES246_Lecture_21_RegistersRippleCounters.pdf" },
      { num: 22, title: "Synchronous Counters",                    file: "ENES246_Lecture_22_SynchronousCounters.pdf" },
      { num: 23, title: "Review for Exam 3",                       file: "ENES246_Lecture_23_Exam3Review.pdf" }
    ]},
    { num: 4, title: "Memory, Programmable Logic and Comprehensive Review", exam: "Final", lectures: [
      { num: 25, title: "Random-Access Memory",                    file: "ENES246_Lecture_25_RandomAccessMemory.pdf" },
      { num: 26, title: "Memory Decoding and Hamming Codes",       file: "ENES246_Lecture_26_MemoryDecodingHamming.pdf" },
      { num: 27, title: "Programmable Logic",                      file: "ENES246_Lecture_27_ProgrammableLogic.pdf" },
      { num: 28, title: "Final Exam Prep: Memory and PLDs",        file: "ENES246_Lecture_28_FinalPrepMemoryPLD.pdf" },
      { num: 29, title: "Comprehensive Review",                    file: "ENES246_Lecture_29_ComprehensiveReview.pdf" }
    ]}
  ],

  questions: [],

  /* HTML for a 3- or 4-variable Karnaugh map (Gray-code order).
     vars: "xyz" or "ABCD"; on: minterms that are 1; dc: don't cares (shown as X). */
  kmap: function (vars, on, dc) {
    dc = dc || [];
    var gray = ["00", "01", "11", "10"], n = vars.length;
    var rows = n === 4 ? gray : ["0", "1"], rv = n === 4 ? vars.slice(0, 2) : vars[0], cv = n === 4 ? vars.slice(2) : vars.slice(1);
    var h = '<table class="kmap" aria-label="Karnaugh map"><tr><th>' + rv + " \\ " + cv + "</th>" +
            gray.map(function (g) { return "<th>" + g + "</th>"; }).join("") + "</tr>";
    rows.forEach(function (r) {
      h += "<tr><th>" + r + "</th>";
      gray.forEach(function (c) {
        var m = parseInt(r + c, 2), v = on.indexOf(m) >= 0 ? "1" : dc.indexOf(m) >= 0 ? "X" : "0";
        h += '<td class="' + (v === "1" ? "on" : v === "X" ? "dc" : "") + '" title="m' + m + '">' + v + "</td>";
      });
      h += "</tr>";
    });
    return h + "</table>";
  },

  /* Attach a lecture's questions. Each question gets lecture = n and an id like L06-3.
     A question with variantOf: "<id>" is a second, similar problem: it inherits ref,
     slide, topic and difficulty when it does not set them, gets the id "<id>b" by
     default, and is listed right after the original. */
  addQuestions: function (lecture, list) {
    var qs = window.ENES246.questions;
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

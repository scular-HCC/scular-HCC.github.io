/*
 * ENES-222 Practice Problems: course catalog
 * ------------------------------------------
 * Chapters and lectures, in the same order as signals.html.
 * Questions for each lecture live in Signals/practice/data/lectureNN.js
 * and are attached with ENES222.addQuestions(lectureNumber, [...]).
 *
 * To add a new lecture's questions:
 *   1. Create data/lectureNN.js (copy lecture01.js as a template).
 *   2. Add a <script> tag for it in enes222_practice.html.
 * Practice variants (two per worksheet question) live in
 * data/variants/lectureNN.js; they set variantOf to the original's id.
 */
window.ENES222 = {
  chapters: [
    { num: 1, title: "Numbers, Waveforms and Signals", lectures: [
      { num: 1,  title: "Complex Numbers",                          file: "Lecture 01 - Complex Numbers.html", nb: "Lecture_01_Complex_Numbers.ipynb" },
      { num: 2,  title: "Complex Multiplication and Division",      file: "Lecture 02 - Complex Multiplication and Division.html", nb: "Lecture_02_Complex_Multiplication_and_Division.ipynb" },
      { num: 3,  title: "Complex Exponentials and Sinusoids",       file: "Lecture 03 - Complex Exponentials and Sinusoids.html", nb: "Lecture_03_Complex_Exponentials_Roots_ContTimeSinusoids.ipynb" },
      { num: 4,  title: "Phasors and Discrete-time Sinusoids",      file: "Lecture 04 - Phasors and Discrete-time Sinusoids.html", nb: "Lecture_04_PhasorsDiscrete-timeSinusoids.ipynb" },
      { num: 5,  title: "Sampling Continuous-Time Sinusoids",       file: "Lecture 05 - Sampling Continuous-Time Sinusoids.html", nb: "Lecture_05_SamplingContinuous-timeSinusoids.ipynb" },
      { num: 6,  title: "Aliasing",                                 file: "Lecture 06 - Aliasing.html", nb: "Lecture_06_Aliasing.ipynb" }
    ]},
    { num: 2, title: "Matrices and Systems", lectures: [
      { num: 7,  title: "Matrix-Vector and Matrix-Matrix Products", file: "Lecture 07 - Matrix-Vector and Matrix-Matrix Products.html", nb: "Lecture_07_MatrixVectorProduct_MatrixLinearTransformation_MatrixMatrixProduct.ipynb" },
      { num: 8,  title: "Cascaded Transformations and Permutations",file: "Lecture 08 - Cascaded Transformations and Permutations.html", nb: "Lecture_08_CascadedLinearTransformations.ipynb" },
      { num: 9,  title: "Matrix Inversion and Gaussian Elimination",file: "Lecture 09 - Matrix Inversion and Gaussian Elimination.html", nb: "Lecture_09_MatrixInversion_GaussianElimination.ipynb" },
      { num: 10, title: "Inner Products, Norms, Projection",        file: "Lecture 10 - Inner Products, Norms, Projection.html", nb: "Lecture_10_InnerProducts_Norms_Angles_Projection.ipynb" },
      { num: 11, title: "Complex Matrices and Vectors",             file: "Lecture 11 - Complex Matrices and Vectors.html", nb: "Lecture_11_ComplexMatricesAndVectors.ipynb" }
    ]},
    { num: 3, title: "The Discrete Fourier Transform", lectures: [
      { num: 12, title: "Introduction to the DFT",                  file: "Lecture 12 - Introduction to the DFT.html", nb: "Lecture_12_Introduction_to_the_discrete_Fourier_transform_basicexamples.ipynb" },
      { num: 13, title: "DFT of Real Signals",                      file: "Lecture 13 - DFT of Real Signals.html", nb: "Lecture_13_Examples_of_the_DFT_and_its_inverse_DFT_of_a_real-valuedsignal.ipynb" },
      { num: 14, title: "Circular Shift and Reversal",              file: "Lecture 14 - Circular Shift and Reversal.html", nb: "Lecture_14_Circular_shift_and_reversal_circular_conjugate_symmetry_of_the_DFT_and_IDFT_matrices.ipynb" },
      { num: 15, title: "Shift, Modulation, Duality",               file: "Lecture 15 - Shift, Modulation, Duality.html", nb: "Lecture_15_signal_transformations_and_the_DFT_duality_circular_symmetry_revisited.ipynb" },
      { num: 16, title: "Circular Convolution",                     file: "Lecture 16 - Circular Convolution.html", nb: "Lecture_16_multiplication_and_circular_convolution_periodic_extension_of_a_vector.ipynb" },
      { num: 17, title: "Zero-Padding and Detecting Sinusoids",     file: "Lecture 17 - Zero-Padding and Detecting Sinusoids.html", nb: "Lecture_17_zero-padded_extension_of_a_vector_detection_of_sinusoids_using_the_DFT.ipynb" }
    ]},
    { num: 4, title: "Introduction to Linear Filtering", lectures: [
      { num: 18, title: "Fourier Series Introduction",              file: "Lecture 18 - Fourier Series Introduction.html", nb: "Lecture_18_periodic_signals_in_continuous_time_sums_of_harmonically_related_sinusoids_introduction.ipynb" },
      { num: 19, title: "Fourier Series Coefficients",              file: "Lecture 19 - Fourier Series Coefficients.html", nb: "Lecture_19_orthogonality_of_Fourier_sinusoids_determination_of_Fourier_series_coeficients.ipynb" },
      { num: 20, title: "Fourier Series Properties",                file: "Lecture 20 - Fourier Series Properties.html", nb: "Lecture_20_further_analogies_between_Fourier_series_and_the_DFT.ipynb" },
      { num: 21, title: "FIR Filters and Frequency Response",       file: "Lecture 21 - FIR Filters and Frequency Response.html", nb: "Lecture_21_introduction_to_linear_time-invariant_lters_response_to_FIR_filters_to_sinusoidal.ipynb" },
      { num: 22, title: "FIR Filters for Periodic Inputs",          file: "Lecture 22 - FIR Filters for Periodic Inputs.html", nb: "Lecture_22_response_of_FIR_lters_to_exponential_inputs_continued_response_of_FIR_lters_to_periodic.ipynb" },
      { num: 23, title: "Linear Convolution",                       file: "Lecture 23 - Linear Convolution.html", nb: "Lecture_23_linear_convolution_of_sequences_and_vectors_linear_convolution_as_circular_convolution.ipynb" },
      { num: 24, title: "Z-Transform and Frequency-Selective Filters", file: "Lecture 24 - Z-Transform and Frequency-Selective Filters.html", nb: "Lecture_24_convolution_in_the_z-domain_frequency-selective_lters.ipynb" }
    ]}
  ],

  questions: [],

  /* Attach a lecture's questions. Each question gets lecture = n.
     A question with variantOf: "<id>" is a practice variant of that question:
     it inherits ref, slide, topic and difficulty when it does not set them,
     and is listed right after the original (and its earlier variants). */
  addQuestions: function (lecture, list) {
    var qs = window.ENES222.questions;
    list.forEach(function (q) {
      q.lecture = lecture;
      var at = -1, orig = null;
      if (q.variantOf) {
        qs.forEach(function (o, i) {
          if (o.id === q.variantOf) { orig = o; at = i; }
          else if (o.variantOf === q.variantOf) at = i;
        });
      }
      if (!orig) { qs.push(q); return; }
      ["ref", "slide", "topic", "difficulty"].forEach(function (k) { if (q[k] === undefined) q[k] = orig[k]; });
      if (!q.source) q.source = "Practice variant of " + orig.source;
      qs.splice(at + 1, 0, q);
    });
  }
};

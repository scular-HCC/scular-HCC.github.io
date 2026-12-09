/*
 * ENES-222 Practice Problems: page logic.
 * Questions come from catalog.js and data/lectureNN.js (loaded before this file).
 */
(function () {
  "use strict";

  var BASE = "Signals/practice/";
  var LECTURE_DIR = "Signals/html_Lectures/";
  var STORE_KEY = "enes222-practice-done";
  var LETTERS = "ABCDEFGH";

  var data = window.ENES222;
  var byId = {};
  data.questions.forEach(function (q) { byId[q.id] = q; });

  /* ---------- lookups ---------- */
  var lectureInfo = {};   // lecture num -> { lecture, chapter }
  data.chapters.forEach(function (ch) {
    ch.lectures.forEach(function (lec) { lectureInfo[lec.num] = { lecture: lec, chapter: ch }; });
  });
  function questionsFor(chapterNum, lectureNum) {
    return data.questions.filter(function (q) {
      var info = lectureInfo[q.lecture];
      if (!info || info.chapter.num !== chapterNum) return false;
      return lectureNum === "all" || q.lecture === lectureNum;
    });
  }
  function countFor(lectureNum) {
    return data.questions.filter(function (q) { return q.lecture === lectureNum; }).length;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------- saved progress (this browser only) ---------- */
  function loadDone() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveDone() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(done)); } catch (e) { /* private mode */ }
  }
  var done = loadDone();

  /* ---------- state ---------- */
  var state = { chapter: 1, lecture: "all", list: [], index: 0, revealed: 0, hints: {}, picked: [], feedback: null };

  /* ---------- elements ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var elChapter = $("pp-chapter"), elLecture = $("pp-lecture"), elList = $("pp-list"),
      elMain = $("pp-main"), elCount = $("pp-count");

  /* ---------- math ---------- */
  function typeset(el) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
    }
  }

  /* ---------- sidebar ---------- */
  function buildChapterSelect() {
    elChapter.innerHTML = data.chapters.map(function (ch) {
      var n = ch.lectures.reduce(function (s, l) { return s + countFor(l.num); }, 0);
      return '<option value="' + ch.num + '"' + (n ? "" : " disabled") + ">Chapter " + ch.num + ": " +
             ch.title + (n ? "" : " (coming soon)") + "</option>";
    }).join("");
    elChapter.value = String(state.chapter);
  }

  function buildLectureSelect() {
    var ch = data.chapters.filter(function (c) { return c.num === state.chapter; })[0];
    var opts = ['<option value="all">All lectures in Chapter ' + ch.num + "</option>"];
    ch.lectures.forEach(function (lec) {
      var n = countFor(lec.num);
      opts.push('<option value="' + lec.num + '"' + (n ? "" : " disabled") + ">Lecture " + lec.num + ": " +
                lec.title + (n ? " (" + n + ")" : " (coming soon)") + "</option>");
    });
    elLecture.innerHTML = opts.join("");
    elLecture.value = String(state.lecture);
  }

  function buildList() {
    state.list = questionsFor(state.chapter, state.lecture);
    var html = "", lastLecture = null;
    state.list.forEach(function (q, i) {
      if (q.lecture !== lastLecture) {
        lastLecture = q.lecture;
        html += '<li class="pp-list-head">Lecture ' + q.lecture + ": " + lectureInfo[q.lecture].lecture.title + "</li>";
      }
      html += '<li><button type="button" data-i="' + i + '" class="pp-list-item' +
              (i === state.index ? " is-current" : "") + (done[q.id] ? " is-done" : "") + '">' +
              '<span class="pp-check" aria-hidden="true">' + (done[q.id] ? "✓" : "") + "</span>" +
              "<span>" + q.id + " · " + q.topic + "</span>" +
              (done[q.id] ? '<span class="pp-sr">(understood)</span>' : "") + "</button></li>";
    });
    elList.innerHTML = html || '<li class="pp-empty">No questions yet for this selection.</li>';
    typeset(elList);
    var n = state.list.length, d = state.list.filter(function (q) { return done[q.id]; }).length;
    elCount.textContent = n ? d + " of " + n + " marked understood" : "";
  }

  /* ---------- main panel ---------- */
  function stars(n) {
    var labels = ["", "Basic", "Standard", "Challenge"];
    if (!n) return "";
    return '<span class="pp-diff" title="Difficulty: ' + labels[n] + '">' +
           "●●●".slice(0, n) + '<span class="pp-diff-off">' + "●●●".slice(0, 3 - n) + "</span> " + labels[n] + "</span>";
  }

  function lectureLinks(q) {
    var lec = lectureInfo[q.lecture].lecture;
    var slides = LECTURE_DIR + encodeURIComponent(lec.file) + (q.slide ? "#" + q.slide : "");
    var html = '<div class="pp-ref"><span class="pp-ref-label">Review:</span> ' + q.ref +
               ' <span class="pp-ref-links"><a href="' + slides + '" target="_blank" rel="noopener">Lecture ' +
               lec.num + " slides" + (q.slide ? " (slide " + q.slide + ")" : "") + "</a>";
    if (lec.nb) {
      html += ' · <a href="https://colab.research.google.com/github/scular-HCC/scular-HCC.github.io/blob/main/Signals/Jupyter_Notebooks/' +
              lec.nb + '" target="_blank" rel="noopener">Lecture ' + lec.num + " notebook</a>";
    }
    return html + "</span></div>";
  }

  /* For generated questions whose answer is only letters, spell out the correct choices. */
  function correctChoices(q) {
    if (!q.choices || !q.correct || /[a-z]{3}/.test(q.answer.replace(/<[^>]+>/g, ""))) return "";
    var labs = q.labels || LETTERS.slice(0, q.choices.length).split("");
    return '<ul class="pp-correct">' + q.correct.map(function (c) {
      return "<li><b>" + c + "</b> " + q.choices[labs.indexOf(c)] + "</li>";
    }).join("") + "</ul>";
  }

  function renderQuestion() {
    var q = state.list[state.index];
    if (!q) { elMain.innerHTML = '<div class="pp-card"><p>Select a chapter and lecture to begin.</p></div>'; return; }
    var info = lectureInfo[q.lecture];
    var n = state.list.length;
    var html = "";

    html += '<div class="pp-card pp-qhead">' +
      '<div class="pp-crumbs">Chapter ' + info.chapter.num + " · Lecture " + q.lecture + ": " + info.lecture.title + "</div>" +
      '<div class="pp-titlerow"><h3>' + q.id + " · " + q.topic + "</h3>" +
      '<div class="pp-nav"><button type="button" id="pp-prev"' + (state.index === 0 ? " disabled" : "") + ">◀ Prev</button>" +
      '<span class="pp-pos">' + (state.index + 1) + " of " + n + "</span>" +
      '<button type="button" id="pp-next"' + (state.index === n - 1 ? " disabled" : "") + ">Next ▶</button></div></div>" +
      '<div class="pp-tags"><span class="pp-tag">' + q.source + "</span>" + stars(q.difficulty) + "</div>" +
      lectureLinks(q) + "</div>";

    // question
    html += '<div class="pp-card"><h4 class="pp-label">Question</h4><div class="pp-question">' + q.question + "</div>";
    (q.figures || (q.figure ? [q.figure] : [])).forEach(function (f) {
      html += '<figure class="pp-figure"><img src="' + BASE + f.src + '" alt="' + f.alt.replace(/"/g, "&quot;") + '"></figure>';
    });
    if (q.choices) {
      var type = q.multi ? "checkbox" : "radio";
      html += '<fieldset class="pp-choices"><legend>' + (q.multi ? "Select all that apply:" : "Select one:") + "</legend>";
      q.choices.forEach(function (c, i) {
        var lab = q.labels ? q.labels[i] : LETTERS[i];
        html += '<label class="pp-choice"><input type="' + type + '" name="pp-choice" value="' + lab + '"' +
                (state.picked.indexOf(lab) >= 0 ? " checked" : "") + "> " +
                "<b>" + lab + (q.labels ? "" : ".") + "</b> <span>" + c + "</span></label>";
      });
      html += '</fieldset><div class="pp-checkrow"><button type="button" id="pp-checkans">Check my answer</button>' +
              '<span id="pp-feedback" role="status" aria-live="polite"' +
              (state.feedback ? ' class="' + state.feedback.cls + '">' + state.feedback.text : ">") + "</span></div>";
    }
    html += "</div>";

    // steps
    html += '<div class="pp-card"><div class="pp-stepshead"><h4 class="pp-label">Hand calculation</h4>' +
            '<div><button type="button" id="pp-showall" class="pp-link">Show all steps</button> · ' +
            '<button type="button" id="pp-reset" class="pp-link">Start over</button></div></div>' +
            '<p class="pp-help">Try each step yourself first. Open the hint if you are stuck, then reveal the step to compare.</p>' +
            '<ol class="pp-steps">';
    q.steps.forEach(function (s, i) {
      var shown = i < state.revealed, unlocked = i <= state.revealed, hint = state.hints[i];
      html += '<li class="pp-step' + (shown ? " is-shown" : "") + (unlocked ? "" : " is-locked") + '">' +
              '<div class="pp-step-title">Step ' + (i + 1) + " of " + q.steps.length +
              (shown ? ": " + s.title : unlocked ? "" : ' <span aria-hidden="true">🔒</span><span class="pp-sr">(locked)</span>') + "</div>";
      if (unlocked) {
        if (s.hint) {
          html += hint || shown
            ? '<div class="pp-hint"><span class="pp-hint-label">Hint:</span> ' + s.hint + "</div>"
            : '<button type="button" class="pp-btn-hint" data-hint="' + i + '">💡 Show hint</button> ';
        }
        html += shown
          ? '<div class="pp-work">' + s.work + "</div>"
          : '<button type="button" class="pp-btn-step" data-step="' + i + '">Show step ' + (i + 1) + "</button>";
      }
      html += "</li>";
    });
    html += "</ol>";

    var finished = state.revealed >= q.steps.length;
    html += '<div class="pp-answer' + (finished ? " is-shown" : "") + '"><h4 class="pp-label">Final answer</h4>' +
            (finished ? "<div>" + q.answer + "</div>" + correctChoices(q)
                      : '<div class="pp-muted">Shown after the last step. <span aria-hidden="true">🔒</span></div>') + "</div>";
    html += '<label class="pp-done"><input type="checkbox" id="pp-done"' + (done[q.id] ? " checked" : "") +
            "> I understand this problem</label></div>";

    elMain.innerHTML = html;
    typeset(elMain);
    bindMain(q);
  }

  function bindMain(q) {
    var prev = $("pp-prev"), next = $("pp-next");
    if (prev) prev.onclick = function () { go(state.index - 1); };
    if (next) next.onclick = function () { go(state.index + 1); };
    $("pp-showall").onclick = function () { state.revealed = q.steps.length; renderAndFocus(); };
    $("pp-reset").onclick = function () { state.revealed = 0; state.hints = {}; renderAndFocus(".pp-step"); };
    elMain.querySelectorAll(".pp-btn-hint").forEach(function (b) {
      b.onclick = function () { state.hints[+b.dataset.hint] = true; renderAndFocus(".pp-step:nth-child(" + (+b.dataset.hint + 1) + ") .pp-hint"); };
    });
    elMain.querySelectorAll(".pp-btn-step").forEach(function (b) {
      b.onclick = function () {
        state.revealed = +b.dataset.step + 1;
        renderAndFocus(".pp-step:nth-child(" + (state.revealed + 1) + ") button, .pp-answer.is-shown");
      };
    });
    $("pp-done").onchange = function (e) {
      if (e.target.checked) done[q.id] = true; else delete done[q.id];
      saveDone(); buildList();
    };
    elMain.querySelectorAll('input[name="pp-choice"]').forEach(function (x) {
      x.onchange = function () {
        state.picked = Array.prototype.filter.call(elMain.querySelectorAll('input[name="pp-choice"]'), function (y) { return y.checked; })
                       .map(function (y) { return y.value; });
      };
    });
    var check = $("pp-checkans");
    if (check) check.onclick = function () {
      var picked = state.picked.slice().sort().join(",");
      var fb = $("pp-feedback");
      if (!picked) { state.feedback = { cls: "", text: "Pick an answer first." }; }
      else {
        var ok = picked === q.correct.slice().sort().join(",");
        state.feedback = ok ? { cls: "is-right", text: "✓ Correct! Work through the steps to confirm your reasoning." }
                            : { cls: "is-wrong", text: q.multi ? "✗ Not quite. Check each choice separately; use a hint below."
                                                               : "✗ Not quite. Try again, or use a hint below." };
      }
      fb.textContent = state.feedback.text; fb.className = state.feedback.cls;
    };
  }

  function renderAndFocus(selector) {
    var y = window.scrollY;
    renderQuestion();
    window.scrollTo(0, y);
    if (selector) {
      var el = elMain.querySelector(selector);
      if (el) { if (!el.matches("button")) el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); }
    }
  }

  /* ---------- navigation ---------- */
  function go(i) {
    state.index = Math.max(0, Math.min(i, state.list.length - 1));
    state.revealed = 0; state.hints = {}; state.picked = []; state.feedback = null;
    var q = state.list[state.index];
    if (q) history.replaceState(null, "", "#" + q.id);
    buildList();
    renderQuestion();
  }

  function setChapter(num) {
    state.chapter = num; state.lecture = "all";
    buildLectureSelect(); state.index = 0; go(0);
  }

  elChapter.onchange = function () { setChapter(+elChapter.value); };
  elLecture.onchange = function () {
    state.lecture = elLecture.value === "all" ? "all" : +elLecture.value;
    go(0);
  };
  elList.onclick = function (e) {
    var b = e.target.closest("button[data-i]");
    if (b) { go(+b.dataset.i); $("pp-main").scrollIntoView({ behavior: "smooth", block: "start" }); }
  };
  $("pp-random").onclick = function () {
    if (state.list.length < 2) return;
    var i; do { i = Math.floor(Math.random() * state.list.length); } while (i === state.index);
    go(i);
  };
  $("pp-resetall").onclick = function () {
    if (confirm("Clear all 'I understand' marks saved in this browser?")) { done = {}; saveDone(); buildList(); renderQuestion(); }
  };

  /* ---------- start (optionally from #L01-2 in the URL) ---------- */
  function start() {
    buildChapterSelect();
    var fromHash = byId[location.hash.slice(1)];
    if (fromHash) {
      state.chapter = lectureInfo[fromHash.lecture].chapter.num;
      state.lecture = fromHash.lecture;
    }
    elChapter.value = String(state.chapter);
    buildLectureSelect();
    state.list = questionsFor(state.chapter, state.lecture);
    go(fromHash ? state.list.indexOf(fromHash) : 0);
  }

  if (window.renderMathInElement) start();
  else window.addEventListener("load", start);
})();

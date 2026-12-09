/*
 * ENES-246 Practice Problems: page logic (interactive study tool).
 * Same design as the ENES-222 page (Signals/practice/practice.js), plus typed
 * answers: Boolean expressions are checked by truth table, so any equivalent
 * form is accepted, and a non-minimal answer is flagged.
 * Questions come from catalog.js and data/lectureNN.js (loaded before this file).
 */
(function () {
  "use strict";

  var LECTURE_DIR = "Digital/Lectures/";
  var STORE_KEY = "enes246-practice-done";
  var LETTERS = "ABCDEFGH";

  var data = window.ENES246;
  var byId = {};
  data.questions.forEach(function (q) { byId[q.id] = q; });

  /* ---------- lookups ---------- */
  var lectureInfo = {};   // lecture num -> { lecture, unit }
  data.units.forEach(function (u) {
    u.lectures.forEach(function (lec) { lectureInfo[lec.num] = { lecture: lec, unit: u }; });
  });
  function questionsFor(unitNum, lectureNum) {
    return data.questions.filter(function (q) {
      var info = lectureInfo[q.lecture];
      if (!info || (unitNum !== "all" && info.unit.num !== unitNum)) return false;
      return lectureNum === "all" || q.lecture === lectureNum;
    });
  }
  function countFor(lectureNum) {
    return data.questions.filter(function (q) { return q.lecture === lectureNum; }).length;
  }

  /* ---------- saved progress (this browser only) ---------- */
  function loadDone() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveDone() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(done)); } catch (e) { /* private mode */ }
  }
  var done = loadDone();

  /* ---------- state ---------- */
  var state = { unit: 1, lecture: "all", list: [], index: 0, revealed: 0, hints: {}, picked: [], typed: "", feedback: null };

  /* ---------- elements ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var elUnit = $("pp-chapter"), elLecture = $("pp-lecture"), elList = $("pp-list"),
      elMain = $("pp-main"), elCount = $("pp-count");

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  /* =====================================================================
   * Boolean expression checker
   *   OR: +  |      AND: juxtaposition, * · . &      XOR: ^ ⊕
   *   NOT: postfix ' ′ ’   or prefix ~ ! ¬           constants 0 1
   * ===================================================================== */
  function parseExpr(text, vars) {
    var src = text.replace(/[’′`´]/g, "'").replace(/[·∙•]/g, "*").replace(/⊕/g, "^").replace(/[¬]/g, "~")
                  .replace(/\s+/g, "");
    var pos = 0, lits = 0, varIndex = {};
    vars.split("").forEach(function (v, i) { varIndex[v.toLowerCase()] = i; });
    if (!src) throw new Error("Type an expression first.");

    function peek() { return src[pos]; }
    function startsOperand(c) { return c !== undefined && (/[A-Za-z01(~!]/.test(c)); }
    function parseOr() {
      var node = parseXor();
      while (peek() === "+" || peek() === "|") { pos++; node = { op: "or", a: node, b: parseXor() }; }
      return node;
    }
    function parseXor() {
      var node = parseAnd();
      while (peek() === "^") { pos++; node = { op: "xor", a: node, b: parseAnd() }; }
      return node;
    }
    function parseAnd() {
      var node = parseUnary();
      for (;;) {
        var c = peek();
        if (c === "*" || c === "." || c === "&") { pos++; node = { op: "and", a: node, b: parseUnary() }; }
        else if (startsOperand(c)) { node = { op: "and", a: node, b: parseUnary() }; }
        else return node;
      }
    }
    function parseUnary() {
      var c = peek();
      if (c === "~" || c === "!") { pos++; return { op: "not", a: parseUnary() }; }
      var node = parsePrimary();
      while (peek() === "'") { pos++; node = { op: "not", a: node }; }
      return node;
    }
    function parsePrimary() {
      var c = peek();
      if (c === undefined) throw new Error("The expression ends too early.");
      if (c === "(") {
        pos++; var node = parseOr();
        if (peek() !== ")") throw new Error("A closing parenthesis ) is missing.");
        pos++; return node;
      }
      if (c === "0" || c === "1") { pos++; return { op: "const", v: +c }; }
      if (/[A-Za-z]/.test(c)) {
        var i = varIndex[c.toLowerCase()];
        if (i === undefined) throw new Error("Use only the variables " + vars.split("").join(", ") + " (found " + c + ").");
        pos++; lits++; return { op: "var", i: i };
      }
      throw new Error("Unexpected symbol " + c + ".");
    }
    var tree = parseOr();
    if (pos < src.length) throw new Error("Unexpected symbol " + src[pos] + ".");
    return { tree: tree, lits: lits };
  }
  function evalExpr(n, bits) {
    switch (n.op) {
      case "var": return bits[n.i];
      case "const": return n.v;
      case "not": return 1 - evalExpr(n.a, bits);
      case "and": return evalExpr(n.a, bits) & evalExpr(n.b, bits);
      case "or": return evalExpr(n.a, bits) | evalExpr(n.b, bits);
      case "xor": return evalExpr(n.a, bits) ^ evalExpr(n.b, bits);
    }
  }
  function checkExpr(text, spec) {
    var parsed;
    try { parsed = parseExpr(text, spec.vars); } catch (e) { return { cls: "is-wrong", text: e.message }; }
    var n = spec.vars.length, wrong = [];
    for (var m = 0; m < (1 << n); m++) {
      if (spec.dc && spec.dc.indexOf(m) >= 0) continue;
      var bits = [];
      for (var i = 0; i < n; i++) bits.push((m >> (n - 1 - i)) & 1);
      if (evalExpr(parsed.tree, bits) !== (spec.m.indexOf(m) >= 0 ? 1 : 0)) wrong.push(m);
    }
    if (wrong.length) {
      return { cls: "is-wrong", text: "✗ Not equivalent. Your expression is wrong for " +
        (wrong.length === 1 ? "minterm " : "minterms ") + wrong.slice(0, 6).join(", ") + (wrong.length > 6 ? ", …" : "") +
        ". Use a hint below." };
    }
    if (spec.lits && parsed.lits > spec.lits) {
      return { cls: "is-close", text: "≈ Equivalent, but not minimal: " + parsed.lits + " literals; the minimum is " +
        spec.lits + ". Look for a larger group or a shared factor." };
    }
    return { cls: "is-right", text: "✓ Correct! Equivalent" + (spec.lits ? " and minimal (" + parsed.lits + " literals)" : "") +
      ". Work through the steps to confirm your reasoning." };
  }
  function normText(s) {
    return String(s).toLowerCase().replace(/[’′`´]/g, "'").replace(/[\s_,]+/g, "").replace(/−/g, "-");
  }
  function checkTyped(q, text) {
    var spec = q.input;
    if (!text.trim()) return { cls: "", text: "Type an answer first." };
    if (spec.kind === "expr") return checkExpr(text, spec);
    if (spec.kind === "num") {
      var x = parseFloat(text.replace(/[\s,]/g, "").replace(/−/g, "-"));
      if (isNaN(x)) return { cls: "is-wrong", text: "Enter a number." };
      var ok = spec.accept.some(function (a) { return Math.abs(x - a) <= (spec.tol || 1e-9) * Math.max(1, Math.abs(a)); });
      return ok ? { cls: "is-right", text: "✓ Correct! Work through the steps to confirm your reasoning." }
                : { cls: "is-wrong", text: "✗ Not quite. Check your arithmetic, or use a hint below." };
    }
    var t = normText(text);
    var hit = spec.accept.some(function (a) { return normText(a) === t; });
    return hit ? { cls: "is-right", text: "✓ Correct! Work through the steps to confirm your reasoning." }
               : { cls: "is-wrong", text: "✗ Not quite. Try again, or use a hint below." };
  }

  /* ---------- sidebar ---------- */
  function buildUnitSelect() {
    var opts = data.units.map(function (u) {
      var n = u.lectures.reduce(function (s, l) { return s + countFor(l.num); }, 0);
      return '<option value="' + u.num + '"' + (n ? "" : " disabled") + ">" + u.exam + ": " +
             u.title + (n ? "" : " (coming soon)") + "</option>";
    });
    opts.push('<option value="all">All units (mixed review)</option>');
    elUnit.innerHTML = opts.join("");
    elUnit.value = String(state.unit);
  }

  function buildLectureSelect() {
    var opts, units = state.unit === "all" ? data.units : data.units.filter(function (u) { return u.num === state.unit; });
    opts = ['<option value="all">' + (state.unit === "all" ? "All lectures" : "All lectures for " + units[0].exam) + "</option>"];
    units.forEach(function (u) {
      u.lectures.forEach(function (lec) {
        var n = countFor(lec.num);
        opts.push('<option value="' + lec.num + '"' + (n ? "" : " disabled") + ">Lecture " + lec.num + ": " +
                  lec.title + (n ? " (" + n + ")" : " (coming soon)") + "</option>");
      });
    });
    elLecture.innerHTML = opts.join("");
    elLecture.value = String(state.lecture);
  }

  function buildList() {
    state.list = questionsFor(state.unit, state.lecture);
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
    var n = state.list.length, d = state.list.filter(function (q) { return done[q.id]; }).length;
    elCount.textContent = n ? d + " of " + n + " marked understood" : "";
    var bar = $("pp-progress");
    if (bar) { bar.max = n || 1; bar.value = d; }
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
    var slides = LECTURE_DIR + encodeURIComponent(lec.file) + (q.slide ? "#page=" + q.slide : "");
    return '<div class="pp-ref"><span class="pp-ref-label">Review:</span> ' + q.ref +
           ' <span class="pp-ref-links"><a href="' + slides + '" target="_blank" rel="noopener">Lecture ' +
           lec.num + " slides" + (q.slide ? " (slide " + q.slide + ")" : "") + "</a></span></div>";
  }

  function correctChoices(q) {
    if (!q.choices || !q.correct) return "";
    var labs = q.labels || LETTERS.slice(0, q.choices.length).split("");
    return '<ul class="pp-correct">' + q.correct.map(function (c) {
      return "<li><b>" + c + "</b> " + q.choices[labs.indexOf(c)] + "</li>";
    }).join("") + "</ul>";
  }

  function inputHelp(spec) {
    if (spec.kind === "expr") {
      return "Variables " + spec.vars.split("").join(", ") + ". Write A′ as <code>A'</code>, OR as <code>+</code>, " +
             "AND by writing terms side by side (<code>AB'C</code>), XOR as <code>^</code>; parentheses allowed. " +
             "Any equivalent expression is accepted.";
    }
    if (spec.kind === "num") return "Enter a number" + (spec.unit ? " in " + spec.unit : "") + ".";
    return spec.help || "Spaces and capitals are ignored.";
  }

  function renderQuestion() {
    var q = state.list[state.index];
    if (!q) { elMain.innerHTML = '<div class="pp-card"><p>Select an exam unit and lecture to begin.</p></div>'; return; }
    var info = lectureInfo[q.lecture];
    var n = state.list.length;
    var html = "";

    html += '<div class="pp-card pp-qhead">' +
      '<div class="pp-crumbs">' + info.unit.exam + " · Lecture " + q.lecture + ": " + info.lecture.title + "</div>" +
      '<div class="pp-titlerow"><h3>' + q.id + " · " + q.topic + "</h3>" +
      '<div class="pp-nav"><button type="button" id="pp-prev"' + (state.index === 0 ? " disabled" : "") + ">◀ Prev</button>" +
      '<span class="pp-pos">' + (state.index + 1) + " of " + n + "</span>" +
      '<button type="button" id="pp-next"' + (state.index === n - 1 ? " disabled" : "") + ">Next ▶</button></div></div>" +
      '<div class="pp-tags"><span class="pp-tag">' + q.source + "</span>" + stars(q.difficulty) + "</div>" +
      lectureLinks(q) + "</div>";

    // question
    html += '<div class="pp-card"><h4 class="pp-label">Question</h4><div class="pp-question">' + q.question + "</div>";
    if (q.choices) {
      var type = q.multi ? "checkbox" : "radio";
      html += '<fieldset class="pp-choices"><legend>' + (q.multi ? "Select all that apply:" : "Select one:") + "</legend>";
      q.choices.forEach(function (c, i) {
        var lab = q.labels ? q.labels[i] : LETTERS[i];
        html += '<label class="pp-choice"><input type="' + type + '" name="pp-choice" value="' + lab + '"' +
                (state.picked.indexOf(lab) >= 0 ? " checked" : "") + "> " +
                "<b>" + lab + (q.labels ? "" : ".") + "</b> <span>" + c + "</span></label>";
      });
      html += "</fieldset>";
    } else if (q.input) {
      html += '<div class="pp-typed"><label for="pp-typed-in">' + (q.input.label || "Your answer") + "</label>" +
              '<input type="text" id="pp-typed-in" autocomplete="off" spellcheck="false" value="' + esc(state.typed) + '"' +
              (q.input.placeholder ? ' placeholder="' + esc(q.input.placeholder) + '"' : "") + ' aria-describedby="pp-typed-help">' +
              '<p class="pp-help" id="pp-typed-help">' + inputHelp(q.input) + "</p></div>";
    }
    if (q.choices || q.input) {
      html += '<div class="pp-checkrow"><button type="button" id="pp-checkans">Check my answer</button>' +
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
    var typed = $("pp-typed-in");
    if (typed) {
      typed.oninput = function () { state.typed = typed.value; };
      typed.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); $("pp-checkans").click(); } };
    }
    var check = $("pp-checkans");
    if (check) check.onclick = function () {
      var fb = $("pp-feedback");
      if (q.input) {
        state.feedback = checkTyped(q, state.typed);
      } else {
        var picked = state.picked.slice().sort().join(",");
        if (!picked) { state.feedback = { cls: "", text: "Pick an answer first." }; }
        else {
          var ok = picked === q.correct.slice().sort().join(",");
          state.feedback = ok ? { cls: "is-right", text: "✓ Correct! Work through the steps to confirm your reasoning." }
                              : { cls: "is-wrong", text: q.multi ? "✗ Not quite. Check each choice separately; use a hint below."
                                                                 : "✗ Not quite. Try again, or use a hint below." };
        }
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
    state.revealed = 0; state.hints = {}; state.picked = []; state.typed = ""; state.feedback = null;
    var q = state.list[state.index];
    if (q) history.replaceState(null, "", "#" + q.id);
    buildList();
    renderQuestion();
  }

  function setUnit(v) {
    state.unit = v === "all" ? "all" : +v; state.lecture = "all";
    buildLectureSelect(); state.index = 0; go(0);
  }

  elUnit.onchange = function () { setUnit(elUnit.value); };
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
    // prefer problems not yet marked understood
    var open = state.list.map(function (q, i) { return i; })
                         .filter(function (i) { return !done[state.list[i].id] && i !== state.index; });
    var pool = open.length ? open : state.list.map(function (q, i) { return i; }).filter(function (i) { return i !== state.index; });
    go(pool[Math.floor(Math.random() * pool.length)]);
  };
  $("pp-resetall").onclick = function () {
    if (confirm("Clear all 'I understand' marks saved in this browser?")) { done = {}; saveDone(); buildList(); renderQuestion(); }
  };

  /* ---------- start (optionally from #L06-2 in the URL) ---------- */
  function start() {
    buildUnitSelect();
    var fromHash = byId[location.hash.slice(1)];
    if (fromHash) {
      state.unit = lectureInfo[fromHash.lecture].unit.num;
      state.lecture = fromHash.lecture;
    }
    elUnit.value = String(state.unit);
    buildLectureSelect();
    state.list = questionsFor(state.unit, state.lecture);
    go(fromHash ? state.list.indexOf(fromHash) : 0);
  }

  start();
})();

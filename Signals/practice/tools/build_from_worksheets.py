#!/usr/bin/env python3
"""
Build the ENES-222 practice-problem data files from the worksheet notebooks.

    python3 build_from_worksheets.py /path/to/CourseDevelopment/ENES222/Worksheets

Reads
    <Worksheets>/notebooks/wNN_B.ipynb            question, choices, figures
    <Worksheets>/solutions/wNN_B_solutions.ipynb  method, worked solution, answer
    <Worksheets>/notebooks/figures/wNN_B/*.png    figure images
    hints.txt (next to this script)               step titles and hints (hand-written)
Writes (relative to Signals/practice/)
    data/lectureNN.js   one file per lecture; each question is filed under the
                        lecture its solution cites in its Method line
    figures/*.png       the figures the questions use

Each worked solution is split into steps: the Method paragraph, then each
paragraph of the Solution with the equations and lists that follow it. The
hint shown before each step comes from hints.txt, which must list exactly one
"title :: hint" line per step. Run with --dump to print the steps and their
current hints, to help when writing hints.txt.

Lectures listed in HAND_WRITTEN keep their hand-edited data file and are not
regenerated.
"""
import json
import os
import re
import shutil
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PRACTICE = os.path.dirname(HERE)
HAND_WRITTEN = {1, 2}          # data/lecture01.js and lecture02.js are hand-edited
WORKSHEETS = range(2, 25)
MAX_STEPS = 5

# Slide in each lecture's HTML deck to open for a given notebook section.
# Optional: when a question's lecture/section is listed here, the link opens that slide.
SLIDES = {}


# ---------------------------------------------------------------- helpers
def cells(path):
    nb = json.load(open(path, encoding="utf-8"))
    return [("".join(c["source"]), c["cell_type"]) for c in nb["cells"]]


def md_to_html(blocks):
    """Convert a list of Markdown strings to HTML in one pandoc call.

    Each block is followed by its own numbered marker paragraph; a block whose
    marker does not come out as a paragraph of its own is converted separately.
    """
    md = "".join("%s\n\nZZMARK%dZZ\n\n" % (b, i) for i, b in enumerate(blocks))
    out = run_pandoc(md)
    parts, pos, bad = [], 0, []
    for i in range(len(blocks)):
        m = re.compile(r"<p>ZZMARK%dZZ</p>" % i).search(out, pos)
        if not m or "ZZMARK" in out[pos:m.start()]:
            bad.append(i)
            m = re.compile(r"ZZMARK%dZZ" % i).search(out, pos)
        parts.append(out[pos:m.start()].strip())
        pos = m.end()
    for i in bad:                          # re-convert those blocks one by one
        parts[i] = run_pandoc(blocks[i]).strip()
    if bad:
        print("converted %d block(s) separately" % len(bad))
    return parts


def run_pandoc(md):
    return subprocess.run(
        ["pandoc", "-f", "markdown-implicit_figures", "-t", "html", "--mathjax", "--wrap=none"],
        input=md, capture_output=True, text=True, check=True).stdout


IMG = re.compile(r"!\[([^\]]*)\]\(attachment:([^)]+)\)")


def split_blocks(text):
    """Split Markdown into blocks at blank lines, keeping $$...$$ and lists whole."""
    blocks, cur, in_math = [], [], False
    for line in text.split("\n"):
        if line.strip().count("$$") % 2 == 1:
            in_math = not in_math
        if not line.strip() and not in_math:
            if cur:
                blocks.append("\n".join(cur))
                cur = []
            continue
        cur.append(line)
    if cur:
        blocks.append("\n".join(cur))
    return blocks


def kind(block):
    s = block.lstrip()
    if s.startswith("$$"):
        return "math"
    if re.match(r"([-*]|\d+\.)\s", s):
        return "list"
    if s.startswith("|"):
        return "table"
    return "text"


def list_items(block):
    items, cur = [], []
    for line in block.split("\n"):
        if re.match(r"[-*]\s", line) and cur:
            items.append("\n".join(cur))
            cur = []
        cur.append(line)
    if cur:
        items.append("\n".join(cur))
    return items


# ---------------------------------------------------------------- parse
def parse_question(md):
    """Worksheet question cell -> (stem, figures, choices)."""
    body = re.sub(r"^##\s*\d+\.\s*", "", md.strip())
    figures = [{"src": m.group(2), "alt": m.group(1)} for m in IMG.finditer(body)]
    body = IMG.sub(lambda m: "\n\n![%s](Signals/practice/figures/%s)\n\n" % (m.group(1), m.group(2)), body)
    stem, choices, labels, cur = [], [], [], None
    for line in body.split("\n"):
        m = re.match(r"\s*[-*]\s+\*\*([A-H]\.|\([ivx]+\))\*\*\s*(.*)", line)
        if m:
            cur = [m.group(2)]
            choices.append(cur)
            labels.append(m.group(1).rstrip("."))
        elif cur is not None and line.startswith("  ") and line.strip():
            cur.append(line.strip())
        else:
            cur = None if not line.strip() else cur
            if cur is None:
                stem.append(line)
    return "\n".join(stem).strip(), figures, [" ".join(c) for c in choices], labels


def balanced(text, i):
    """Return the index just past the ')' that closes the '(' at text[i]."""
    depth = 0
    for j in range(i, len(text)):
        depth += {"(": 1, ")": -1}.get(text[j], 0)
        if depth == 0:
            return j + 1
    return len(text)


def strip_rules(md):
    return re.sub(r"^-{3,}\s*$", "", md, flags=re.M).strip()


def parse_solution(md):
    """Solution cell -> dict(method, ref, lecture, method_md, steps_md, answer, after_md)."""
    text = IMG.sub("", md.strip())
    text = re.sub(r"^##\s*Question\s*\d+\s*", "", text)
    ans = list(re.finditer(r"\*\*Answers?:\s*([^*]*)\*\*[ \t]*([^\n]*(?:\n(?!\n)[^\n]*)*)", text))[-1]
    if ans.group(1).strip():               # **Answer: C**  (anything after it is a note)
        answer, after = ans.group(1).strip().rstrip("."), strip_rules(text[ans.end(1) + 2:])
    else:                                  # **Answer:** text to the end of the paragraph
        answer, after = ans.group(2).strip(), strip_rules(text[ans.end():])
    text = text[:ans.start()]

    sol = re.search(r"\*\*Solution\b\.?\s*([^*]*)\*\*\.?", text)
    m = re.search(r"\*\*Method\b\s*[—–-]?\s*", text)
    if m:                                  # **Method — name** more name (Lecture ...): text
        para_end = text.find("\n\n", m.end())
        para_end = len(text) if para_end < 0 else para_end
        paren = text.find("(Lecture", m.end(), para_end)
        if paren < 0:
            paren = text.find("(", m.end(), para_end)
        name = text[m.end():paren if paren >= 0 else para_end]
        name = re.sub(r"\*\*", "", name).strip().rstrip(".:,— ")
        if paren >= 0:
            close = balanced(text, paren)
            ref = text[paren + 1:close - 1].strip()
            body_start = close
        else:
            ref, body_start = "", para_end
        method_md = text[body_start:sol.start() if sol else len(text)].lstrip(" .:,;")
        method_md = method_md.strip()
        restatement_end = m.start()
    else:                                  # **Solution** (Lecture ... — Title).
        paren = text.find("(", sol.end())
        close = balanced(text, paren)
        ref = text[paren + 1:close - 1].strip()
        t = re.search(r"\s—\s*([^;]+)", ref)
        name = t.group(1).strip() if t else "Worked solution"
        method_md = ""
        sol_body = text[close:].lstrip(" .")
    if sol and m:
        sub = sol.group(1).strip(" —–-.")
        sol_body = ("**" + sub[0].upper() + sub[1:] + ".** " if sub else "") + text[sol.end():].lstrip()
    elif m:
        sol_body = ""
    if not name:
        name = topic_of({"ref": ref, "method": "Method"})
    lec = re.search(r"Lecture (\d+)", ref)
    return {"method": name, "ref": ref, "lecture": int(lec.group(1)) if lec else None,
            "method_md": strip_rules(method_md), "steps_md": strip_rules(sol_body),
            "answer": answer, "after_md": after}


def chunk_steps(md):
    """Group solution Markdown into steps: a paragraph plus the maths/lists after it.

    A paragraph that continues a sentence (starts in lower case or with punctuation)
    or a short lead-in stays with its neighbour. A list that checks the choices one
    by one stays whole if short, else is split into pairs of choices.
    """
    chunks = []
    def continues(b):
        return bool(re.match(r"[a-z,;.)]|\$[^$]|where\b|so\b|and\b", b.lstrip()))
    for b in split_blocks(md):
        k = kind(b)
        if k == "list":
            items = list_items(b)
            per_choice = all(re.match(r"[-*]\s+\*\*(\(?[A-H]|\([ivx]+\))", i) for i in items)
            if per_choice and len(b) > 520 and len(items) > 2:
                groups = [items[i:i + 2] for i in range(0, len(items), 2)]
                if chunks and len(chunks[-1]) == 1 and kind(chunks[-1][0]) == "text" and len(chunks[-1][0]) < 200:
                    chunks[-1].append("\n".join(groups.pop(0)))
                for g in groups:
                    chunks.append(["\n".join(g)])
                continue
        if not chunks:
            chunks.append([b])
        elif k != "text" or continues(b):
            chunks[-1].append(b)
        elif len(chunks[-1]) == 1 and kind(chunks[-1][0]) == "text" and \
                (len(chunks[-1][0]) < 110 or chunks[-1][0].rstrip().endswith(":")):
            chunks[-1].append(b)
        else:
            chunks.append([b])
    # merge the shortest neighbours until the step count is reasonable
    while len(chunks) > MAX_STEPS:
        sizes = [len("\n".join(c)) for c in chunks]
        i = min(range(len(chunks) - 1), key=lambda j: sizes[j] + sizes[j + 1])
        chunks[i:i + 2] = [chunks[i] + chunks[i + 1]]
    # fold a tiny trailing remark into the step before it
    if len(chunks) > 1 and len("\n".join(chunks[-1])) < 90 and kind(chunks[-1][0]) == "text":
        last = chunks.pop()
        chunks[-1] += last
    return ["\n\n".join(c) for c in chunks]


def topic_of(sol):
    """Short topic tag: the section title in the reference, else the method name."""
    t = re.search(r"\s—\s*([^;]+)", sol["ref"])
    name = (t.group(1) if t else sol["method"]).strip().rstrip(".")
    name = re.sub(r"\s+\(.*\)$", "", name)                # drop a trailing "(...)" note
    if name.count("$") % 2:
        name = name[:name.rfind("$")].strip()
    return name[:1].upper() + name[1:]


def letters(answer, labels):
    """Correct choices named in the answer line, as labels ("C" or "(ii)")."""
    if labels and labels[0] != "A":
        return [l for l in labels if l in re.findall(r"\([ivx]+\)", answer)]
    return sorted(set(re.findall(r"\b([A-H])\b", answer)))


# ---------------------------------------------------------------- hints
DIFFICULTY = {}   # (worksheet, question) -> 1 basic, 2 standard, 3 challenge


def read_hints(path):
    hints, key = {}, None
    if not os.path.exists(path):
        return hints
    for raw in open(path, encoding="utf-8"):
        line = raw.rstrip("\n")
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        m = re.match(r"==\s*w(\d+)\s+Q(\d+)(?:\s+\[([123])\])?", line)
        if m:
            key = (int(m.group(1)), int(m.group(2)))
            hints[key] = []
            if m.group(3):
                DIFFICULTY[key] = int(m.group(3))
            continue
        title, _, hint = line.partition("::")
        hints[key].append((title.strip(), hint.strip()))
    return hints


# ---------------------------------------------------------------- build
def build(ws_dir, dump=False):
    hints = read_hints(os.path.join(HERE, "hints.txt"))
    by_lecture, problems, used_figs = {}, [], set()
    for w in WORKSHEETS:
        qcells = [c for c, t in cells(os.path.join(ws_dir, "notebooks", "w%02d_B.ipynb" % w))
                  if t == "markdown" and re.match(r"##\s*\d+\.", c)]
        scells = [c for c, t in cells(os.path.join(ws_dir, "solutions", "w%02d_B_solutions.ipynb" % w))
                  if t == "markdown" and c.startswith("## Question")]
        assert len(qcells) == len(scells), "w%02d: question/solution count differs" % w
        for n, (qmd, smd) in enumerate(zip(qcells, scells), start=1):
            stem, figs, choices, labels = parse_question(qmd)
            sol = parse_solution(smd)
            steps = ([("method", sol["method_md"])] if sol["method_md"] else []) + \
                    [("solution", s) for s in chunk_steps(sol["steps_md"])]
            if sol["after_md"]:
                steps.append(("check", sol["after_md"]))
            h = hints.get((w, n))
            if dump:
                print("\n== w%02d Q%d  [Lecture %s] %s" % (w, n, sol["lecture"], sol["method"]))
                print("   Q: " + re.sub(r"\s+", " ", stem)[:300])
                for i, (k, s) in enumerate(steps):
                    cur = h[i] if h and i < len(h) else ("", "")
                    print("   %d. [%s] %s" % (i + 1, k, re.sub(r"\s+", " ", s)[:420]))
                    print("      hint> %s :: %s" % cur)
                print("   ANSWER: " + sol["answer"])
                continue
            if sol["lecture"] in HAND_WRITTEN:
                continue
            if not h or len(h) != len(steps):
                raise SystemExit("hints.txt: w%02d Q%d needs %d 'title :: hint' lines, has %d"
                                 % (w, n, len(steps), len(h or [])))
            problems.append({"w": w, "n": n, "stem": stem, "figs": figs, "choices": choices, "labels": labels,
                             "sol": sol, "steps": steps, "hints": h})
            for f in figs:
                used_figs.add(f["src"])
    if dump:
        return

    # convert all Markdown to HTML in one pandoc call
    md = []
    for p in problems:
        md.append(p["stem"])
        md.extend(p["choices"])
        md.append("**Method — %s.** " % p["sol"]["method"])
        md.extend(s for _, s in p["steps"])
        md.extend(h for _, h in p["hints"])
        md.append(p["sol"]["answer"])
    html = iter(md_to_html(md))

    unwrap = lambda s: re.sub(r"^<p>(.*)</p>$", r"\1", s, flags=re.S) if s.count("<p>") == 1 else s
    for p in problems:
        stem = next(html)
        choices = [unwrap(next(html)) for _ in p["choices"]]
        method_title = unwrap(next(html))
        works = [next(html) for _ in p["steps"]]
        hint_html = [unwrap(next(html)) for _ in p["hints"]]
        answer = unwrap(next(html))
        sol = p["sol"]
        if re.fullmatch(r"[A-H(),ivx\s]+|[A-H(),ivx\s]+ and [A-H()ivx]+", sol["answer"]):
            answer = sol["answer"]
        lec = sol["lecture"]
        steps = []
        for i, ((k, _), work) in enumerate(zip(p["steps"], works)):
            title = p["hints"][i][0]
            if k == "method":
                work = "<p>" + method_title + "</p>" + work
            steps.append({"title": title, "hint": hint_html[i], "work": work})
        corr = letters(sol["answer"], p["labels"])
        q = {
            "source": "Worksheet %02d · Q%d" % (p["w"], p["n"]),
            "ref": sol["ref"],
            "topic": topic_of(sol),
            "question": stem,
            "steps": steps,
            "answer": "<b>" + answer + "</b>",
        }
        if (p["w"], p["n"]) in DIFFICULTY:
            q["difficulty"] = DIFFICULTY[(p["w"], p["n"])]
        if choices:
            q["choices"] = choices
            if p["labels"] and p["labels"][0] != "A":
                q["labels"] = p["labels"]
            q["correct"] = corr
            if len(corr) > 1 or re.search(r"one or more", p["stem"], re.I):
                q["multi"] = True
        slide = SLIDES.get((lec, sol["ref"]))
        if slide:
            q["slide"] = slide
        by_lecture.setdefault(lec, []).append(q)

    os.makedirs(os.path.join(PRACTICE, "data"), exist_ok=True)
    for lec, qs in sorted(by_lecture.items()):
        for i, q in enumerate(qs, start=1):
            q["id"] = "L%02d-%d" % (lec, i)
        out = ["/*", " * Lecture %d practice problems." % lec,
               " * GENERATED by tools/build_from_worksheets.py from the ENES 222 worksheets.",
               " * Edit the worksheet notebooks or tools/hints.txt and re-run; do not edit by hand.",
               " */",
               "ENES222.addQuestions(%d, %s);" % (lec, json.dumps(qs, ensure_ascii=False, indent=1))]
        with open(os.path.join(PRACTICE, "data", "lecture%02d.js" % lec), "w", encoding="utf-8") as fh:
            fh.write("\n".join(out) + "\n")
        print("lecture%02d.js: %d questions" % (lec, len(qs)))

    figdir = os.path.join(PRACTICE, "figures")
    os.makedirs(figdir, exist_ok=True)
    for f in sorted(used_figs):
        shutil.copy(os.path.join(ws_dir, "notebooks", "figures", f.split("_fig")[0], f), figdir)
    print("%d figures copied" % len(used_figs))


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not args:
        raise SystemExit(__doc__)
    build(args[0], dump="--dump" in sys.argv)

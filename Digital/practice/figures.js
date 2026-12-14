/*
 * ENES-246 Practice Problems: small SVG figure drawers.
 * -----------------------------------------------------
 * Each function returns an inline <figure> with an <svg> and alt text (role="img").
 *
 * ENES246.gates({ alt, inputs: ["A","B","C"], gates: [...], outs: [...], rails })
 *   Logic diagram. Inputs run down vertical rails on the left; a reference "A'" adds an
 *   inverter and a complement rail. rails: false gives every gate input its own label.
 *   gate: { id, t: "AND"|"OR"|"NAND"|"NOR"|"XOR"|"XNOR"|"NOT"|"BUF", in: [refs], col,
 *           label (net name at the output), delay (text inside or above the gate), y (fixed centre) }
 *   refs are input names, "X'" (complement rail), gate ids, or "0"/"1".
 *   outs: [{ from: gateId, name: "F" }]
 * ENES246.timing({ alt, signals: [{ name, v: "0110x?" }], unit, marks: [{ at, label }] })
 *   Waveforms. Every character is one time unit: 0, 1, x (unknown), ? (to find, shaded).
 *   Use "1010…" for a clock (one character per half period). marks put dashed lines at unit
 *   boundaries.
 * ENES246.bits({ alt, rows: [{ label, bits, top: [...], bottom: [...], hl: [i,…], gaps: [i,…], point }] })
 *   Rows of bit cells with optional labels above/below each cell (weights, positions).
 * ENES246.block({ alt, w, h, boxes: [...], wires: [[x,y,x,y,…]], text: [[x,y,s,anchor]], dots: [[x,y]] })
 *   Block diagrams in px. box: { x, y, w, h, title, sub, L: [pins], R: [pins], T: [pins], B: [pins] }
 *   pin: "label" or { p: "inside label", x: "outside label", bub: true (active low), clk: true, open: true }
 * ENES246.states({ alt, w, h, states: [{ id, label, x, y, sub }], edges: [{ from, to, label, bend, at }], start })
 *   State diagram; bend curves an edge; at = angle in degrees for a self-loop (default 90 = above).
 * ENES246.levels({ alt, out: { VOH, VOL }, in: { VIH, VIL }, vmax, unit })
 *   Output and input voltage-level bars for noise margins.
 * Text in labels: x' → x with a prime; A_1 or A_{10} → subscripts.
 */
(function () {
  var FONT = 15, INK = "#1a1a1a", ACC = "#1e6091", SOFT = "#5b6b80";

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function rich(s) {
    s = esc(s).replace(/'/g, "\u2032");
    return s.replace(/_(\{([^}]*)\}|([A-Za-z0-9]+))/g, function (m, all, grp, one) {
      var t = grp !== undefined ? grp : one;
      return '<tspan dy="4" font-size="' + (FONT - 3) + '">' + t + '</tspan><tspan dy="-4">\u200b</tspan>';
    });
  }
  function f1(x) { return (Math.round(x * 10) / 10).toString(); }
  function text(x, y, s, anchor, extra) {
    var a = anchor === "s" ? "start" : anchor === "e" ? "end" : "middle";
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + a + '" dominant-baseline="middle"' + (extra || "") + ">" + rich(s) + "</text>";
  }
  function line(x1, y1, x2, y2, extra) {
    return '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '"' + (extra || "") + "/>";
  }
  function poly(pts, extra) {
    var s = [];
    for (var i = 0; i < pts.length; i += 2) s.push(f1(pts[i]) + "," + f1(pts[i + 1]));
    return '<polyline fill="none" points="' + s.join(" ") + '"' + (extra || "") + "/>";
  }
  function dot(x, y) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="3.2" fill="' + INK + '" stroke="none"/>'; }
  function bubble(x, y) { return '<circle cx="' + f1(x + 4) + '" cy="' + f1(y) + '" r="4" fill="#fff"/>'; }
  function wrap(w, h, alt, body) {
    return '<figure class="ckt-fig dg-fig"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + Math.ceil(w) + " " + Math.ceil(h) +
      '" width="' + Math.ceil(w) + '" height="' + Math.ceil(h) + '" role="img" aria-label="' + esc(alt).replace(/"/g, "&quot;") +
      '" font-family="Segoe UI, Arial, sans-serif" font-size="' + FONT + '" stroke="' + INK + '" stroke-width="1.6" fill="none">' +
      '<g fill="' + INK + '" stroke="none"></g>' + body + "</svg></figure>";
  }
  function T(x, y, s, anchor, extra) { return text(x, y, s, anchor, ' fill="' + INK + '" stroke="none"' + (extra || "")); }

  /* ------------------------------------------------------------------ gates */
  var GW = 46;
  function gateSize(g) {
    var k = Math.max(1, g.in.length);
    if (g.t === "NOT" || g.t === "BUF") return { w: g.t === "NOT" ? 38 : 30, h: 28 };
    var h = Math.max(40, 18 * k + 6);
    return { w: Math.max(GW, h / 2 + 18), h: h };
  }
  /* body of a gate whose left edge is at x and centre at cy; returns { svg, out: [x, y], pins: [[x,y],…] } */
  function gateBody(g, x, cy) {
    var sz = gateSize(g), w = sz.w, h = sz.h, t = cy - h / 2, b = cy + h / 2, svg = "", pins = [], k = g.in.length, i, py;
    var neg = /^(NAND|NOR|XNOR|NOT)$/.test(g.t), ox;
    if (g.t === "NOT" || g.t === "BUF") {
      svg += '<path d="M' + f1(x) + "," + f1(cy - 13) + " L" + f1(x + 26) + "," + f1(cy) + " L" + f1(x) + "," + f1(cy + 13) + ' Z" fill="#fff"/>';
      ox = x + 26;
      for (i = 0; i < k; i++) pins.push([x, cy]);
    } else if (g.t === "AND" || g.t === "NAND") {
      var r = h / 2;
      svg += '<path d="M' + f1(x) + "," + f1(t) + " H" + f1(x + w - r) + " A" + f1(r) + "," + f1(r) + " 0 0 1 " + f1(x + w - r) + "," + f1(b) +
             " H" + f1(x) + ' Z" fill="#fff"/>';
      ox = x + w;
      for (i = 0; i < k; i++) pins.push([x, t + h * (i + 1) / (k + 1)]);
    } else {
      var x0 = x + (/XOR|XNOR/.test(g.t) ? 7 : 0);
      svg += '<path d="M' + f1(x0) + "," + f1(t) + " Q" + f1(x0 + w * 0.62) + "," + f1(t) + " " + f1(x0 + w) + "," + f1(cy) +
             " Q" + f1(x0 + w * 0.62) + "," + f1(b) + " " + f1(x0) + "," + f1(b) + " Q" + f1(x0 + w * 0.32) + "," + f1(cy) + " " + f1(x0) + "," + f1(t) + ' Z" fill="#fff"/>';
      if (x0 !== x) svg += '<path d="M' + f1(x) + "," + f1(t) + " Q" + f1(x + w * 0.32) + "," + f1(cy) + " " + f1(x) + "," + f1(b) + '"/>';
      ox = x0 + w;
      for (i = 0; i < k; i++) {
        py = t + h * (i + 1) / (k + 1);
        var s = (py - t) / h;
        pins.push([x + 0.64 * w * s * (1 - s) - (x0 !== x ? 0 : 0), py]);
      }
    }
    if (neg) { svg += bubble(ox, cy); ox += 8; }
    if (g.delay) svg += T(x + (g.t === "NOT" || g.t === "BUF" ? 9 : w / 2 - 3), (g.t === "NOT" || g.t === "BUF") ? cy - 21 : cy, g.delay, "m", ' font-size="12"');
    return { svg: svg, out: [ox, cy], pins: pins, top: t, bot: b, x: x, right: ox };
  }

  function gates(spec) {
    var inputs = spec.inputs || [], G = spec.gates, rails = spec.rails !== false, byId = {}, i, j;
    G.forEach(function (g) { byId[g.id] = g; if (!g.col) g.col = 1; });
    function isGate(r) { return byId[r] !== undefined; }
    function base(r) { return r.replace(/'$/, ""); }
    var used = {}, comp = {};
    G.forEach(function (g) { g.in.forEach(function (r) { if (!isGate(r) && r !== "0" && r !== "1") { used[base(r)] = 1; if (/'$/.test(r)) comp[base(r)] = 1; } }); });
    /* rails */
    var railX = {}, x = 26, top = 30, svg = "";
    if (rails) {
      inputs.forEach(function (v) {
        railX[v] = x;
        if (comp[v]) { railX[v + "'"] = x + 58; x += 58 + 26; } else x += 26;
      });
    }
    var colW = spec.colW || 120, x1 = rails ? x + 34 : 70;
    var colX = function (c) { return x1 + (c - 1) * colW; };
    /* vertical placement */
    var maxCol = 0; G.forEach(function (g) { maxCol = Math.max(maxCol, g.col); });
    var placed = {}, nextY = {}, gap = spec.gap || 18;
    for (var c = 1; c <= maxCol; c++) nextY[c] = top + (rails ? 22 : 6);
    function pinYs(g, cy) { var b = gateBody(g, 0, cy); return b.pins.map(function (p) { return p[1]; }); }
    for (c = 1; c <= maxCol; c++) {
      var inCol = G.filter(function (g) { return g.col === c; });
      inCol.forEach(function (g) {
        var sz = gateSize(g), want;
        if (g.y !== undefined) want = g.y;
        else {
          var srcs = g.in.filter(isGate).filter(function (r) { return placed[r]; });
          if (srcs.length) {
            want = srcs.reduce(function (s, r) { return s + placed[r].cy; }, 0) / srcs.length;
            if (srcs.length === g.in.length && srcs.length > 1) {
              var ys = srcs.map(function (r) { return placed[r].cy; });
              want = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
            }
          } else want = nextY[c] + sz.h / 2;
          want = Math.max(want, nextY[c] + sz.h / 2);
          /* rail wires of later-column gates must not cross earlier bodies */
          if (c > 1) {
            for (var guard = 0; guard < 30; guard++) {
              var ys2 = pinYs(g, want), bad = null;
              g.in.forEach(function (r, k) {
                if (isGate(r) || r === "0" || r === "1") return;
                G.forEach(function (o) {
                  var p = placed[o.id];
                  if (p && o.col < c && ys2[k] > p.top - 4 && ys2[k] < p.bot + 4) bad = Math.max(bad || 0, p.bot + 6 - (ys2[k] - want));
                });
              });
              if (bad === null) break;
              want = Math.max(want + 4, bad);
            }
          }
        }
        var body = gateBody(g, colX(c), want);
        placed[g.id] = { cy: want, top: body.top, bot: body.bot, body: body };
        nextY[c] = body.bot + gap;
      });
    }
    var H = 0, W = 0;
    G.forEach(function (g) { H = Math.max(H, placed[g.id].bot); W = Math.max(W, placed[g.id].body.right); });
    H += 18;
    /* draw rails */
    var railBot = H - 8;
    if (rails) {
      inputs.forEach(function (v) {
        if (!used[v] && !(spec.show || []).length) { /* still draw */ }
        svg += T(railX[v], 12, v, "m", ' font-weight="600"');
        svg += line(railX[v], 22, railX[v], railBot);
        if (comp[v]) {
          var iy = 34;
          svg += dot(railX[v], iy) + line(railX[v], iy, railX[v] + 12, iy);
          svg += gateBody({ t: "NOT", in: [v] }, railX[v] + 12, iy).svg;
          svg += poly([railX[v] + 50, iy, railX[v + "'"], iy, railX[v + "'"], railBot]);
          svg += T(railX[v + "'"] + 8, 50, v + "'", "s", ' font-size="13" fill="' + SOFT + '"');
        }
      });
    }
    /* wires into gate pins */
    var chanCount = {};
    G.forEach(function (g) {
      var p = placed[g.id].body;
      g.in.forEach(function (r, k) {
        var pin = p.pins[k];
        if (r === "0" || r === "1") { svg += line(pin[0] - 22, pin[1], pin[0], pin[1]) + T(pin[0] - 26, pin[1], r, "e"); return; }
        if (!isGate(r)) {
          if (rails) svg += line(railX[r], pin[1], pin[0], pin[1]) + dot(railX[r], pin[1]);
          else { var lx = g.col > 1 ? colX(1) - 26 : pin[0] - 26; svg += line(lx, pin[1], pin[0], pin[1]) + T(lx - 4, pin[1], r, "e"); }
          return;
        }
        var s = placed[r].body.out, n = chanCount[g.id] = (chanCount[g.id] || 0) + 1;
        if (Math.abs(s[1] - pin[1]) < 0.5) svg += line(s[0], s[1], pin[0], pin[1]);
        else {
          var cx = pin[0] - 14 - (n - 1) * 9;
          if (byId[r].col !== g.col - 1) cx = s[0] + 14 + (n - 1) * 9;
          svg += poly([s[0], s[1], cx, s[1], cx, pin[1], pin[0], pin[1]]);
        }
      });
      svg += p.svg;
    });
    /* fan-out dots: a gate output used more than once */
    var fan = {};
    G.forEach(function (g) { g.in.forEach(function (r) { if (isGate(r)) fan[r] = (fan[r] || 0) + 1; }); });
    (spec.outs || []).forEach(function (o) { fan[o.from] = (fan[o.from] || 0) + 1; });
    /* outputs and net labels */
    var outX = W + 34;
    (spec.outs || []).forEach(function (o) {
      var s = placed[o.from].body.out;
      svg += line(s[0], s[1], outX, s[1]) + T(outX + 6, s[1], o.name, "s", ' font-weight="600"');
      if (fan[o.from] > 1) svg += dot(s[0] + 8, s[1]);
    });
    G.forEach(function (g) {
      if (g.label) { var s = placed[g.id].body.out; svg += T(s[0] + 6, s[1] - 11, g.label, "s", ' font-size="13" fill="' + ACC + '"'); }
    });
    var maxName = 0; (spec.outs || []).forEach(function (o) { maxName = Math.max(maxName, String(o.name).length); });
    return wrap(outX + 16 + maxName * 9, H, spec.alt, svg);
  }

  /* ------------------------------------------------------------------ timing */
  function timing(spec) {
    var u = spec.unit || 22, lw = spec.lw || 58, rh = 34, hi = 20, sigs = spec.signals, n = 0, svg = "", topPad = spec.marks ? 20 : 6;
    sigs.forEach(function (s) { n = Math.max(n, s.v.length); });
    var W = lw + n * u + 10, H = topPad + sigs.length * rh + 4;
    for (var k = 0; k <= n; k++) {
      svg += line(lw + k * u, topPad, lw + k * u, H - 4, ' stroke="#e3e8ef" stroke-width="1"');
    }
    (spec.marks || []).forEach(function (m) {
      var mx = lw + m.at * u;
      svg += line(mx, topPad - 4, mx, H - 4, ' stroke="' + ACC + '" stroke-width="1.2" stroke-dasharray="4 3"');
      if (m.label) svg += T(mx, 9, m.label, "m", ' font-size="12" fill="' + ACC + '"');
    });
    sigs.forEach(function (s, r) {
      var y0 = topPad + r * rh + rh - 8, y1 = y0 - hi, v = s.v, pts = [], prev = null;
      svg += T(lw - 8, (y0 + y1) / 2, s.name, "e", ' font-weight="600"');
      for (var i = 0; i < v.length; i++) {
        var c = v[i], xa = lw + i * u, xb = xa + u;
        if (c === "0" || c === "1") {
          var y = c === "1" ? y1 : y0;
          if (!pts.length) pts.push(xa, y);
          else if (prev !== c) pts.push(xa, pts[pts.length - 1], xa, y);
          pts.push(xb, y);
        } else {
          if (pts.length) { svg += poly(pts); pts = []; }
          if (c === "?") svg += '<rect x="' + f1(xa + 1) + '" y="' + f1(y1) + '" width="' + f1(u - 2) + '" height="' + hi + '" fill="#e8eef6" stroke="#9fb3cc" stroke-width="1" stroke-dasharray="3 2"/>';
          else svg += '<path d="M' + f1(xa) + "," + f1(y1) + " H" + f1(xb) + " M" + f1(xa) + "," + f1(y0) + " H" + f1(xb) + '" stroke="' + SOFT + '"/>' +
                      '<path d="M' + f1(xa) + "," + f1(y1) + " L" + f1(xb) + "," + f1(y0) + '" stroke="#c9d2de" stroke-width="1"/>';
        }
        prev = c;
      }
      if (pts.length) svg += poly(pts);
      if (s.after) svg += T(lw + n * u + 4, (y0 + y1) / 2, s.after, "s", ' font-size="12"');
    });
    return wrap(W + (spec.extra || 0), H, spec.alt, svg);
  }

  /* ------------------------------------------------------------------ bits */
  function bits(spec) {
    var cw = spec.cw || 30, ch = 30, lw = spec.lw || 0, svg = "", y = 4, W = 0;
    spec.rows.forEach(function (r) {
      var b = String(r.bits), gx = 0, xs = [], hl = r.hl || [], gaps = r.gaps || [];
      if (r.top) y += 18;
      for (var i = 0; i < b.length; i++) {
        if (gaps.indexOf(i) >= 0) gx += 10;
        if (r.point === i) gx += 12;
        xs.push(lw + i * cw + gx);
      }
      if (r.label) svg += T(lw - 10, y + ch / 2, r.label, "e", ' font-weight="600"');
      for (i = 0; i < b.length; i++) {
        var on = hl.indexOf(i) >= 0;
        svg += '<rect x="' + f1(xs[i]) + '" y="' + f1(y) + '" width="' + cw + '" height="' + ch + '" fill="' + (on ? "#fdeccc" : b[i] === "?" ? "#e8eef6" : "#fff") + '" stroke-width="1.3"/>';
        svg += T(xs[i] + cw / 2, y + ch / 2 + 1, b[i], "m", ' font-family="Consolas, monospace" font-size="16"');
        if (r.top && r.top[i] !== undefined && r.top[i] !== "") svg += T(xs[i] + cw / 2, y - 9, r.top[i], "m", ' font-size="11" fill="' + SOFT + '"');
        if (r.bottom && r.bottom[i] !== undefined && r.bottom[i] !== "") svg += T(xs[i] + cw / 2, y + ch + 10, r.bottom[i], "m", ' font-size="11" fill="' + ACC + '"');
      }
      if (r.point !== undefined) svg += '<circle cx="' + f1(xs[r.point] - 6) + '" cy="' + f1(y + ch - 4) + '" r="2.6" fill="' + INK + '" stroke="none"/>';
      if (r.note) svg += T(xs[b.length - 1] + cw + 10, y + ch / 2, r.note, "s", ' font-size="13"');
      W = Math.max(W, xs[b.length - 1] + cw + (r.note ? 12 + 7.2 * r.note.length : 4));
      y += ch + (r.bottom ? 22 : 10);
    });
    return wrap(W + 4, y, spec.alt, svg);
  }

  /* ------------------------------------------------------------------ block diagrams */
  function pinObj(p) { return typeof p === "string" ? { p: p } : p; }
  function block(spec) {
    var svg = "", S = 26;
    (spec.wires || []).forEach(function (w) { svg += poly(w, w.dash ? ' stroke-dasharray="5 4"' : ""); });
    (spec.boxes || []).forEach(function (b) {
      svg += '<rect x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" fill="#fff" rx="3"' + (b.dash ? ' stroke-dasharray="5 4"' : "") + "/>";
      if (b.title) svg += T(b.x + b.w / 2, b.y + (b.sub ? b.h / 2 - 9 : b.h / 2), b.title, "m", ' font-weight="600"');
      if (b.sub) svg += T(b.x + b.w / 2, b.y + b.h / 2 + 10, b.sub, "m", ' font-size="12" fill="' + SOFT + '"');
      [["L", -1, 0], ["R", 1, 0], ["T", 0, -1], ["B", 0, 1]].forEach(function (sd) {
        var list = b[sd[0]] || [], k = list.length;
        list.forEach(function (pp, i) {
          var p = pinObj(pp), px, py, ex, ey, horiz = sd[2] === 0;
          if (horiz) { py = b.y + b.h * (i + 1) / (k + 1); px = sd[1] < 0 ? b.x : b.x + b.w; ex = px + sd[1] * (p.len || S); ey = py; }
          else { px = b.x + b.w * (i + 1) / (k + 1); py = sd[2] < 0 ? b.y : b.y + b.h; ex = px; ey = py + sd[2] * (p.len || S); }
          if (!p.open) svg += line(p.bub ? px + sd[1] * 8 + 0 : px, p.bub && !horiz ? py + sd[2] * 8 : py, ex, ey);
          if (p.bub) svg += '<circle cx="' + f1(px + sd[1] * 4) + '" cy="' + f1(py + sd[2] * 4) + '" r="4" fill="#fff"/>';
          if (p.clk) svg += poly(sd[1] < 0 ? [px, py - 6, px + 8, py, px, py + 6] : [px - 6, py, px, py - 8 * sd[2], px + 6, py]);
          if (p.p) {
            var ix = horiz ? px - sd[1] * (p.clk ? 12 : 5) : px, iy = horiz ? py : py - sd[2] * 10;
            svg += T(ix, iy, p.p, horiz ? (sd[1] < 0 ? "s" : "e") : "m", ' font-size="13"');
          }
          if (p.x !== undefined) {
            if (horiz) svg += T(ex + sd[1] * 5, ey, p.x, sd[1] < 0 ? "e" : "s");
            else svg += T(ex, ey + sd[2] * 10, p.x, "m");
          }
        });
      });
    });
    (spec.dots || []).forEach(function (d) { svg += dot(d[0], d[1]); });
    (spec.text || []).forEach(function (t) { svg += T(t[0], t[1], t[2], t[3] || "m", t[4] ? ' font-size="' + t[4] + '"' : ""); });
    (spec.gates || []).forEach(function (g) { svg += gateBody(g, g.x, g.y).svg; });
    return wrap(spec.w, spec.h, spec.alt, svg);
  }

  /* ------------------------------------------------------------------ state diagrams */
  function states(spec) {
    var R = spec.r || 24, pos = {}, svg = "", id = "ar" + Math.floor(Math.random() * 1e9);
    svg += '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">' +
           '<path d="M0,0 L10,5 L0,10 z" fill="' + INK + '" stroke="none"/></marker></defs>';
    spec.states.forEach(function (s) { pos[s.id] = s; });
    (spec.edges || []).forEach(function (e) {
      var a = pos[e.from], b = pos[e.to], lab;
      if (e.from === e.to) {
        var ang = (e.at === undefined ? 90 : e.at) * Math.PI / 180, ux = Math.cos(ang), uy = -Math.sin(ang);
        var px = -uy, py = ux, sx = a.x + R * (ux * 0.7 + px * 0.7), sy = a.y + R * (uy * 0.7 + py * 0.7),
            tx = a.x + R * (ux * 0.7 - px * 0.7), ty = a.y + R * (uy * 0.7 - py * 0.7),
            c1x = a.x + ux * 2.6 * R + px * 1.3 * R, c1y = a.y + uy * 2.6 * R + py * 1.3 * R,
            c2x = a.x + ux * 2.6 * R - px * 1.3 * R, c2y = a.y + uy * 2.6 * R - py * 1.3 * R;
        svg += '<path d="M' + f1(sx) + "," + f1(sy) + " C" + f1(c1x) + "," + f1(c1y) + " " + f1(c2x) + "," + f1(c2y) + " " + f1(tx) + "," + f1(ty) + '" marker-end="url(#' + id + ')"/>';
        lab = [a.x + ux * (2.35 * R + 12), a.y + uy * (2.35 * R + 10)];
      } else {
        var dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy), nx = -dy / L, ny = dx / L, bend = e.bend || 0;
        var mx = (a.x + b.x) / 2 + nx * bend, my = (a.y + b.y) / 2 + ny * bend;
        var d1x = mx - a.x, d1y = my - a.y, l1 = Math.sqrt(d1x * d1x + d1y * d1y), d2x = mx - b.x, d2y = my - b.y, l2 = Math.sqrt(d2x * d2x + d2y * d2y);
        var sx2 = a.x + d1x / l1 * R, sy2 = a.y + d1y / l1 * R, tx2 = b.x + d2x / l2 * (R + 1), ty2 = b.y + d2y / l2 * (R + 1);
        var cx = 2 * mx - (sx2 + tx2) / 2, cy = 2 * my - (sy2 + ty2) / 2;
        svg += '<path d="M' + f1(sx2) + "," + f1(sy2) + " Q" + f1(cx) + "," + f1(cy) + " " + f1(tx2) + "," + f1(ty2) + '" marker-end="url(#' + id + ')"/>';
        var side = bend === 0 ? 1 : (bend > 0 ? 1 : -1);
        lab = [mx + nx * 11 * side, my + ny * 11 * side];
      }
      if (e.label) svg += '<text x="' + f1(lab[0]) + '" y="' + f1(lab[1]) + '" text-anchor="middle" dominant-baseline="middle" fill="' + ACC + '" stroke="#fff" stroke-width="4" paint-order="stroke" font-size="13">' + rich(e.label) + "</text>";
    });
    if (spec.start) {
      var s0 = pos[spec.start];
      svg += '<path d="M' + f1(s0.x - R - 26) + "," + f1(s0.y) + " L" + f1(s0.x - R - 1) + "," + f1(s0.y) + '" marker-end="url(#' + id + ')"/>';
    }
    spec.states.forEach(function (s) {
      svg += '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + R + '" fill="#fff"/>';
      if (s.sub) {
        svg += T(s.x, s.y - 7, s.label, "m", ' font-weight="600"') + line(s.x - R + 4, s.y + 2, s.x + R - 4, s.y + 2, ' stroke-width="1"') +
               T(s.x, s.y + 12, s.sub, "m", ' font-size="12"');
      } else svg += T(s.x, s.y, s.label, "m", ' font-weight="600"');
    });
    return wrap(spec.w, spec.h, spec.alt, svg);
  }

  /* ------------------------------------------------------------------ voltage levels */
  function levels(spec) {
    var vmax = spec.vmax || 5, H = 230, top = 14, bot = 200, W = 380, svg = "", u = spec.unit || "V";
    function Y(v) { return bot - (bot - top) * v / vmax; }
    function bar(x, hiV, loV, hiName, loName, title) {
      var s = '<rect x="' + x + '" y="' + f1(Y(vmax)) + '" width="44" height="' + f1(Y(hiV) - Y(vmax)) + '" fill="#e8f5ec" stroke-width="1.2"/>' +
              '<rect x="' + x + '" y="' + f1(Y(loV)) + '" width="44" height="' + f1(Y(0) - Y(loV)) + '" fill="#fdeccc" stroke-width="1.2"/>' +
              '<rect x="' + x + '" y="' + f1(Y(hiV)) + '" width="44" height="' + f1(Y(loV) - Y(hiV)) + '" fill="#f3f3f3" stroke-width="1.2" stroke-dasharray="3 2"/>';
      s += T(x + 22, (Y(vmax) + Y(hiV)) / 2, "HIGH", "m", ' font-size="11"') + T(x + 22, (Y(loV) + Y(0)) / 2, "LOW", "m", ' font-size="11"');
      s += T(x + 50, Y(hiV), hiName + " = " + hiV + " " + u, "s", ' font-size="12"') + T(x + 50, Y(loV), loName + " = " + loV + " " + u, "s", ' font-size="12"');
      s += T(x + 22, bot + 18, title, "m", ' font-size="13" font-weight="600"');
      return s;
    }
    svg += line(50, Y(0), W + 10, Y(0), ' stroke-width="1"') + T(44, Y(0), "0", "e", ' font-size="12"') + T(44, Y(vmax), vmax + " " + u, "e", ' font-size="12"');
    svg += bar(64, spec.out.VOH, spec.out.VOL, "V_{OH}", "V_{OL}", "Output (driver)");
    svg += bar(234, spec.in.VIH, spec.in.VIL, "V_{IH}", "V_{IL}", "Input (load)");
    return wrap(W + 40, H + 6, spec.alt, svg);
  }

  var E = window.ENES246;
  E.gates = gates; E.timing = timing; E.bits = bits; E.block = block; E.states = states; E.levels = levels;
  E.figs = E.figs || {};
})();

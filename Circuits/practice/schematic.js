/*
 * ENES-205 Practice Problems: small SVG schematic drawer.
 * --------------------------------------------------------
* ENES205.ckt({ w, h, alt, parts: [...] }) returns an inline <svg> figure.
 * Coordinates are grid units (1 unit = 60 px); w and h are the grid size.
 *
 * Two-terminal parts: [type, x1, y1, x2, y2, label, opts]
 *   "w"   wire                    "R"  resistor            "L"  inductor
 *   "C"   capacitor               "Z"  impedance box        "S"  switch (opts.closed)
 *   "V"   voltage source, + at (x1,y1)          "I"  current source, arrow from 1 to 2
 *   "VD"  dependent voltage source (diamond), + at (x1,y1)
 *   "ID"  dependent current source (diamond), arrow from 1 to 2
 *   "AM"  ammeter (circle A)      "VM" voltmeter (circle V)   "G"  galvanometer
 *   opts: { side: "l" | "r" | "a" | "b" } puts the label left/right/above/below;
 *         { dot: 1 | 2 } puts a polarity dot near end 1 or 2 (coupled coils);
 *         { dashed: true } draws a dashed (optional) part.
 * Other parts:
 *   ["p", [[x,y], ...]]            polyline wire
 *   ["dot", x, y]                   junction dot
 *   ["term", x, y, label, side]     open terminal circle with a label
 *   ["t", x, y, text, anchor]       text; anchor "s" (start), "m" (middle), "e" (end)
 *   ["pm", x1, y1, x2, y2, label]   + near point 1, − near point 2, label between
 *   ["arr", x1, y1, x2, y2, label, side]  current reference arrow with a label
 *   ["mesh", x, y, label]           clockwise mesh-current symbol
 *   ["gnd", x, y]                   ground symbol
 *   ["opamp", x, y, flip]           op amp: − input at (x, y−0.5), + input at (x, y+0.5),
 *                                   output at (x+2, y); flip puts + on top
 *   ["box", x, y, w, h, label]      dashed rectangle (supernode, "load", …)
 * Text: v_o → v with subscript o; v_{ab} → subscript ab; ^ for superscript.
 */
(function () {
  var S = 60, FONT = 17, INK = "#1a1a1a", ACC = "#1e6091";

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  /* "v_o" / "i_{ab}" / "10^3" -> tspans */
  function rich(s) {
    s = esc(s);
    return s.replace(/([_^])(\{([^}]*)\}|(.))/g, function (m, kind, all, grp, one) {
      var t = grp !== undefined ? grp : one;
      var dy = kind === "_" ? 4 : -6;
      return '<tspan dy="' + dy + '" font-size="' + (FONT - 4) + '">' + t + '</tspan><tspan dy="' + (-dy) + '">​</tspan>';
    });
  }
  function text(x, y, s, anchor, extra) {
    var a = anchor === "s" ? "start" : anchor === "e" ? "end" : "middle";
    return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + a + '" dominant-baseline="middle"' +
           (extra || "") + ">" + rich(s) + "</text>";
  }
  function line(x1, y1, x2, y2, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + (dash ? ' stroke-dasharray="5 4"' : "") + "/>";
  }

  /* Draw a 2-terminal body of length len centred between the points, in a local frame
     where the element runs along +x from (0,0); returns svg in that frame. */
  function body(type, len, o) {
    var h = len / 2, g = "", k;
    switch (type) {
      case "R":
        var pts = ["-" + h + ",0"], n = 6, step = len / n;
        for (k = 0; k < n; k++) pts.push((-h + step * (k + 0.5)).toFixed(1) + "," + (k % 2 ? 8 : -8));
        pts.push(h + ",0");
        return '<polyline fill="none" points="' + pts.join(" ") + '"/>';
      case "L":
        var r = len / 8;
        g = '<path fill="none" d="M' + (-h) + ",0";
        for (k = 0; k < 4; k++) g += " a" + r + "," + r + " 0 0 1 " + 2 * r + ",0";
        return g + '"/>';
      case "C":
        return line(-h, 0, -5, 0) + line(5, 0, h, 0) + line(-5, -12, -5, 12) + line(5, -12, 5, 12);
      case "Z":
        return line(-h, 0, -18, 0) + line(18, 0, h, 0) + '<rect x="-18" y="-11" width="36" height="22" fill="#fff"/>' +
               (o.inside ? '<text x="0" y="1" text-anchor="middle" dominant-baseline="middle" font-weight="700" font-size="14" transform="rotate(' + (-o.rot) + ' 0 1)">' + rich(o.inside) + "</text>" : "");
      case "S":
        return line(-h, 0, -12, 0) + line(12, 0, h, 0) + '<circle cx="-12" cy="0" r="2.5" fill="' + INK + '"/>' +
               '<circle cx="12" cy="0" r="2.5" fill="' + INK + '"/>' + (o.closed ? line(-12, 0, 12, 0) : line(-12, 0, 10, -12));
      case "V": case "I": case "AM": case "VM": case "G":
        g = line(-h, 0, -16, 0) + line(16, 0, h, 0) + '<circle cx="0" cy="0" r="16" fill="#fff"/>';
        if (type === "V") return g + '<text x="-8" y="0" text-anchor="middle" dominant-baseline="middle" transform="rotate(' + (-o.rot) + ' -8 0)">+</text>' +
                                 '<text x="8" y="0" text-anchor="middle" dominant-baseline="middle" transform="rotate(' + (-o.rot) + ' 8 0)">−</text>';
        if (type === "I") return g + line(-9, 0, 7, 0) + '<polygon points="10,0 3,-5 3,5" fill="' + INK + '" stroke="none"/>';
        return g + '<text x="0" y="1" text-anchor="middle" dominant-baseline="middle" font-weight="700" transform="rotate(' + (-o.rot) + ' 0 1)">' +
               (type === "AM" ? "A" : type === "VM" ? "V" : "G") + "</text>";
      case "VD": case "ID":
        g = line(-h, 0, -17, 0) + line(17, 0, h, 0) + '<polygon points="-17,0 0,-15 17,0 0,15" fill="#fff"/>';
        if (type === "VD") return g + '<text x="-8" y="0" text-anchor="middle" dominant-baseline="middle" transform="rotate(' + (-o.rot) + ' -8 0)">+</text>' +
                                  '<text x="8" y="0" text-anchor="middle" dominant-baseline="middle" transform="rotate(' + (-o.rot) + ' 8 0)">−</text>';
        return g + line(-9, 0, 6, 0) + '<polygon points="10,0 3,-5 3,5" fill="' + INK + '" stroke="none"/>';
    }
    return line(-h, 0, h, 0);
  }

  function twoTerm(p) {
    var type = p[0], x1 = p[1] * S, y1 = p[2] * S, x2 = p[3] * S, y2 = p[4] * S, lab = p[5], o = p[6] || {};
    if (type === "w") return line(x1, y1, x2, y2, o.dashed);
    var dx = x2 - x1, dy = y2 - y1, d = Math.sqrt(dx * dx + dy * dy), ang = Math.atan2(dy, dx) * 180 / Math.PI;
    var len = Math.min(d - 8, type === "R" || type === "L" ? 54 : 44);
    var cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
    o.rot = ang;
    var g = '<g' + (o.dashed ? ' stroke-dasharray="5 4"' : "") + ">" +
            line(x1, y1, cx - dx / d * len / 2, cy - dy / d * len / 2) +
            line(cx + dx / d * len / 2, cy + dy / d * len / 2, x2, y2) +
            '<g transform="translate(' + cx + "," + cy + ") rotate(" + ang + ')">' + body(type, len, o) + "</g></g>";
    if (o.dot) {
      var t = o.dot === 1 ? -0.42 : 0.42, nx = -dy / d, ny = dx / d, sgn = (o.dotSide === "b" || o.dotSide === "r") ? 1 : -1;
      g += '<circle cx="' + (cx + dx * t * len / d + nx * 13 * sgn) + '" cy="' + (cy + dy * t * len / d + ny * 13 * sgn) + '" r="3.5" fill="' + INK + '"/>';
    }
    if (lab) {
      var vert = Math.abs(dy) > Math.abs(dx), side = o.side || (vert ? "r" : "a"), off = type === "V" || type === "I" || type === "VD" || type === "ID" || type === "C" ? 26 : 20;
      if (Math.abs(dx) > 1 && Math.abs(dy) > 1) off += 22;
      if (side === "r") g += text(cx + off, cy, lab, "s");
      else if (side === "l") g += text(cx - off, cy, lab, "e");
      else if (side === "b") g += text(cx, cy + off + 2, lab, "m");
      else g += text(cx, cy - off, lab, "m");
    }
    return g;
  }

  function part(p) {
    var t = p[0];
    switch (t) {
      case "p":
        return '<polyline fill="none" points="' + p[1].map(function (q) { return q[0] * S + "," + q[1] * S; }).join(" ") + '"/>';
      case "dot": return '<circle cx="' + p[1] * S + '" cy="' + p[2] * S + '" r="3.5" fill="' + INK + '"/>';
      case "term":
        var tx = p[1] * S, ty = p[2] * S, side = p[4] || "r";
        return '<circle cx="' + tx + '" cy="' + ty + '" r="4.5" fill="#fff"/>' +
               (p[3] ? text(tx + (side === "r" ? 12 : side === "l" ? -12 : 0), ty + (side === "b" ? 16 : side === "a" ? -16 : 0), p[3],
                            side === "r" ? "s" : side === "l" ? "e" : "m", ' font-weight="700"') : "");
      case "t": return text(p[1] * S, p[2] * S, p[3], p[4] || "m");
      case "pm":
        var ax = p[1] * S, ay = p[2] * S, bx = p[3] * S, by = p[4] * S;
        return '<g fill="' + ACC + '" stroke="none">' + text(ax, ay, "+", "m", ' font-weight="700"') + text(bx, by, "−", "m", ' font-weight="700"') +
               (p[5] ? (Math.abs(by - ay) >= Math.abs(bx - ax) ? text((ax + bx) / 2 + 8, (ay + by) / 2, p[5], "s")
                                                                     : text((ax + bx) / 2, (ay + by) / 2 + 2, p[5], "m")) : "") + "</g>";
      case "arr":
        var x1 = p[1] * S, y1 = p[2] * S, x2 = p[3] * S, y2 = p[4] * S, dx = x2 - x1, dy = y2 - y1, d = Math.sqrt(dx * dx + dy * dy);
        var ux = dx / d, uy = dy / d, sd = p[6] || (Math.abs(dy) > Math.abs(dx) ? "r" : "a");
        var lx = (x1 + x2) / 2 + (sd === "r" ? 10 : sd === "l" ? -10 : 0), ly = (y1 + y2) / 2 + (sd === "b" ? 14 : sd === "a" ? -12 : 0);
        return '<g stroke="' + ACC + '" fill="' + ACC + '">' + line(x1, y1, x2 - ux * 7, y2 - uy * 7) +
               '<polygon stroke="none" points="' + x2 + "," + y2 + " " + (x2 - ux * 9 - uy * 5) + "," + (y2 - uy * 9 + ux * 5) + " " +
               (x2 - ux * 9 + uy * 5) + "," + (y2 - uy * 9 - ux * 5) + '"/>' +
               (p[5] ? '<g stroke="none">' + text(lx, ly, p[5], sd === "r" ? "s" : sd === "l" ? "e" : "m") + "</g>" : "") + "</g>";
      case "mesh":
        var mx = p[1] * S, my = p[2] * S;
        return '<g stroke="' + ACC + '" fill="none"><path d="M' + (mx - 12) + "," + (my - 8) + " A14,14 0 1 1 " + (mx - 14) + "," + (my + 4) + '"/>' +
               '<polygon fill="' + ACC + '" stroke="none" points="' + (mx - 14) + "," + (my - 14) + " " + (mx - 6) + "," + (my - 9) + " " + (mx - 15) + "," + (my - 4) + '"/>' +
               '<g fill="' + ACC + '" stroke="none">' + text(mx, my + 1, p[3] || "", "m") + "</g></g>";
      case "gnd":
        var gx = p[1] * S, gy = p[2] * S;
        return line(gx, gy, gx, gy + 8) + line(gx - 12, gy + 8, gx + 12, gy + 8) + line(gx - 7, gy + 13, gx + 7, gy + 13) + line(gx - 2, gy + 18, gx + 2, gy + 18);
      case "opamp":
        var ox = p[1] * S, oy = p[2] * S, top = p[3] ? "+" : "−", bot = p[3] ? "−" : "+";
        return '<polygon fill="#fff" points="' + (ox + 12) + "," + (oy - 54) + " " + (ox + 12) + "," + (oy + 54) + " " + (ox + 104) + "," + oy + '"/>' +
               line(ox, oy - 30, ox + 12, oy - 30) + line(ox, oy + 30, ox + 12, oy + 30) + line(ox + 104, oy, ox + 120, oy) +
               text(ox + 24, oy - 29, top, "m", ' font-weight="700"') + text(ox + 24, oy + 30, bot, "m", ' font-weight="700"');
      case "box":
        return '<rect x="' + p[1] * S + '" y="' + p[2] * S + '" width="' + p[3] * S + '" height="' + p[4] * S +
               '" fill="none" stroke="' + ACC + '" stroke-dasharray="6 4" rx="6"/>' + (p[5] ? '<g fill="' + ACC + '" stroke="none">' +
               text((p[1] + p[3] / 2) * S, p[2] * S - 10, p[5], "m") + "</g>" : "");
    }
    return twoTerm(p);
  }

  window.ENES205.ckt = function (spec) {
    /* x0, y0 (default 0): the smallest grid coordinates used, when parts reach left of or above 0 */
    var X0 = (spec.x0 || 0) * S, Y0 = (spec.y0 || 0) * S, W = spec.w * S - X0, H = spec.h * S - Y0;
    var inner = spec.parts.map(part).join("");
    return '<figure class="ckt-fig"><svg viewBox="' + (X0 - 90) + " " + (Y0 - 45) + " " + (W + 180) + " " + (H + 90) + '" width="' + Math.round((W + 180) * (spec.scale || 1)) +
           '" role="img" aria-label="' + esc(spec.alt || "Circuit diagram") + '" font-family="Segoe UI, Arial, sans-serif" font-size="' + FONT +
           '" stroke="' + INK + '" stroke-width="2" fill="' + INK + '" stroke-linecap="round" stroke-linejoin="round">' +
           inner.replace(/<text /g, '<text stroke="none" ') + "</svg>" +
           (spec.caption ? "<figcaption>" + spec.caption + "</figcaption>" : "") + "</figure>";
  };

  /* A waveform graph.
     ENES205.plot({ alt, x: [xmin, xmax], y: [ymin, ymax], xt: [ticks], yt: [ticks], xl: "t [ms]", yl: "i [mA]",
                    lines: [[[x, y], ...], ...], fill: [[x, y], ...], marks: [[x, y, "label"], ...], w, h })
     A tick is a number or [value, "label"]. fill is a polygon shaded under the first line (an area);
     lines after the first are drawn dashed. w, h: plot area in px (default 400 × 170). */
  window.ENES205.plot = function (s) {
    var W = s.w || 400, H = s.h || 170, L = 62, T = 22, B = 44, R = 70;
    var X = function (x) { return L + (x - s.x[0]) / (s.x[1] - s.x[0]) * W; };
    var Y = function (y) { return T + (s.y[1] - y) / (s.y[1] - s.y[0]) * H; };
    var lab = function (t) { return Array.isArray(t) ? [t[0], t[1]] : [t, String(t).replace(/-/g, "−")]; };
    var g = "", y0 = s.y[0] <= 0 && s.y[1] >= 0 ? 0 : s.y[0], x0 = s.x[0] <= 0 && s.x[1] >= 0 ? 0 : s.x[0];
    (s.yt || []).forEach(function (t) {
      t = lab(t);
      g += '<line x1="' + L + '" y1="' + Y(t[0]) + '" x2="' + (L + W) + '" y2="' + Y(t[0]) + '" stroke="#dde3ea" stroke-width="1"/>' +
           text(X(x0) - 7, Y(t[0]), t[1], "e", ' font-size="14"');
    });
    (s.xt || []).forEach(function (t) {
      t = lab(t);
      g += '<line x1="' + X(t[0]) + '" y1="' + T + '" x2="' + X(t[0]) + '" y2="' + (T + H) + '" stroke="#dde3ea" stroke-width="1"/>' +
           text(X(t[0]), Y(y0) + 15, t[1], "m", ' font-size="14"');
    });
    if (s.fill) g += '<polygon fill="#1e6091" fill-opacity="0.18" stroke="none" points="' + s.fill.map(function (q) { return X(q[0]).toFixed(1) + "," + Y(q[1]).toFixed(1); }).join(" ") + '"/>';
    g += '<g stroke="' + INK + '" stroke-width="1.5">' + line(X(s.x[0]), Y(y0), X(s.x[1]) + 12, Y(y0)) + line(X(x0), T + H, X(x0), T - 10) + "</g>";
    (s.lines || []).forEach(function (pts, k) {
      g += '<polyline fill="none" stroke="' + (k ? "#8a5a00" : ACC) + '" stroke-width="' + (k ? 2 : 2.6) + '"' + (k ? ' stroke-dasharray="6 4"' : "") +
           ' points="' + pts.map(function (q) { return X(q[0]).toFixed(1) + "," + Y(q[1]).toFixed(1); }).join(" ") + '"/>';
    });
    (s.marks || []).forEach(function (m) {
      g += '<circle cx="' + X(m[0]) + '" cy="' + Y(m[1]) + '" r="3.5" fill="' + ACC + '"/>' + (m[2] ? text(X(m[0]) + 7, Y(m[1]) - 11, m[2], "s", ' font-size="14"') : "");
    });
    g += text(X(s.x[1]) + 16, Y(y0), s.xl || "t", "s") + text(X(x0) + 6, T - 12, s.yl || "", "s");
    return '<figure class="ckt-fig"><svg viewBox="0 0 ' + (L + W + R) + " " + (T + H + B) + '" width="' + (L + W + R) + '" role="img" aria-label="' + esc(s.alt || "Graph") +
           '" font-family="Segoe UI, Arial, sans-serif" font-size="' + FONT + '" fill="' + INK + '">' + g.replace(/<text /g, '<text stroke="none" ') + "</svg></figure>";
  };

  /* A single two-terminal element with its voltage polarity and current arrow.
     o: { name, v, i, plusTop (default true), iDown (default true) } */
  window.ENES205.elem = function (o) {
    var pt = o.plusTop !== false, dn = o.iDown !== false;
    return window.ENES205.ckt({ w: 1.4, h: 2.4, scale: 0.85,
      alt: "Element " + (o.name || "") + ": + terminal on the " + (pt ? "top" : "bottom") + ", current arrow pointing " + (dn ? "down" : "up"),
      parts: [["term", 0.6, 0], ["term", 0.6, 2.4], ["Z", 0.6, 0, 0.6, 2.4, "", { inside: o.name || "" }],
              ["pm", 1.05, pt ? 0.75 : 1.65, 1.05, pt ? 1.65 : 0.75, ""], ["t", 1.3, 1.2, o.v || "v", "s"],
              dn ? ["arr", 0.35, -0.05, 0.35, 0.45, ""] : ["arr", 0.35, 0.45, 0.35, -0.05, ""], ["t", 0.25, 0.2, o.i || "i", "e"]] });
  };
})();

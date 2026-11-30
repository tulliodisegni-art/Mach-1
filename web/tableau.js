/* Mach 1 : le « tableau du prof ». Dessine un schéma calculé (poutre, courbe, circuit) à partir d'une petite description,
   avec ses valeurs, et peut le construire étape par étape avec une phrase par étape.
   Dans un cours ou une réponse de l'IA : une ligne seule  [[tableau {"type":"poutre", ...}]]  */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const num = (x, n = 2) => (isFinite(x) ? Number(x).toLocaleString("fr-FR", { maximumFractionDigits: n }) : "—");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function el(tag, attrs, parent, texte) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (texte != null) e.textContent = texte;
    if (parent) parent.append(e);
    return e;
  }
  const couche = (svg) => el("g", { class: "tb-l" }, svg);
  const trait = (g, d, couleur, l = 2.5, extra = {}) => el("path", { d, fill: "none", stroke: couleur, "stroke-width": l, "stroke-linejoin": "round", pathLength: 1, class: "trace", ...extra }, g);
  const texte = (g, x, y, t, o = {}) => el("text", { x, y, "font-size": 11, fill: o.fill || css("--ink"), "text-anchor": o.anchor || "start", "font-weight": o.gras ? 700 : 400 }, g, t);
  const fleche = (g, x1, y1, x2, y2, c, l = 3) => {
    el("line", { x1, y1, x2, y2, stroke: c, "stroke-width": l }, g);
    const a = Math.atan2(y2 - y1, x2 - x1), s = 7;
    el("path", { d: `M${x2} ${y2} L${x2 - s * Math.cos(a - 0.45)} ${y2 - s * Math.sin(a - 0.45)} L${x2 - s * Math.cos(a + 0.45)} ${y2 - s * Math.sin(a + 0.45)} Z`, fill: c }, g);
  };

  /* Petit calculateur de formules, sans eval : nombres, x, + - * / ^, parenthèses, exp ln log sqrt sin cos tan abs, pi, e. */
  function compile(src) {
    const s = String(src).replace(/\s+/g, "").replace(/,/g, ".").replace(/\*\*/g, "^");
    let i = 0;
    const peek = () => s[i];
    function prim() {
      if (peek() === "(") { i++; const v = add(); if (s[i] !== ")") throw new Error("parenthèse"); i++; return v; }
      if (peek() === "-") { i++; const v = puis(); return (x) => -v(x); }
      if (peek() === "+") { i++; return puis(); }
      const m = s.slice(i).match(/^(\d+\.?\d*(?:e[-+]?\d+)?|\.\d+)/i);
      if (m) { i += m[0].length; const v = parseFloat(m[0]); return () => v; }
      const w = s.slice(i).match(/^[a-z]+/i);
      if (w) {
        const n = w[0].toLowerCase(); i += w[0].length;
        if (n === "x" || n === "t") return (x) => x;
        if (n === "pi") return () => Math.PI;
        if (n === "e" && peek() !== "(") return () => Math.E;
        const F = { exp: Math.exp, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, abs: Math.abs }[n];
        if (F && peek() === "(") { const a = prim(); return (x) => F(a(x)); }
      }
      throw new Error("formule illisible");
    }
    function puis() { const b = prim(); if (peek() === "^") { i++; const e = puis(); return (x) => Math.pow(b(x), e(x)); } return b; }
    function mul() { let a = puis(); while (peek() === "*" || peek() === "/") { const o = s[i++], b = puis(), A = a; a = o === "*" ? (x) => A(x) * b(x) : (x) => A(x) / b(x); } return a; }
    function add() { let a = mul(); while (peek() === "+" || peek() === "-") { const o = s[i++], b = mul(), A = a; a = o === "+" ? (x) => A(x) + b(x) : (x) => A(x) - b(x); } return a; }
    const f = add();
    if (i < s.length) throw new Error("formule illisible");
    return f;
  }

  /* ---------- Poutre : réactions, effort tranchant, moment fléchissant ---------- */
  function poutre(svg, sp) {
    const L = +sp.L || 10, uL = sp.unite_L || "m", uF = sp.unite_F || "kN", cons = sp.appuis === "encastrement";
    const P = (sp.charges || []).map((c) => ({ x: Math.min(L, Math.max(0, +c.x || 0)), F: +c.F || 0, nom: c.nom || "" })).filter((c) => c.F);
    const q = +(sp.repartie && sp.repartie.q) || 0, Ftot = P.reduce((s, c) => s + c.F, 0) + q * L;
    let RA, RB = 0, MA = 0;
    if (cons) { RA = Ftot; MA = -(P.reduce((s, c) => s + c.F * c.x, 0) + (q * L * L) / 2); }
    else { RB = (P.reduce((s, c) => s + c.F * c.x, 0) + (q * L * L) / 2) / L; RA = Ftot - RB; }
    const T = (x) => RA - P.reduce((s, c) => s + (x > c.x ? c.F : 0), 0) - q * x;
    const M = (x) => MA + RA * x - P.reduce((s, c) => s + (x > c.x ? c.F * (x - c.x) : 0), 0) - (q * x * x) / 2;
    const N = 240, xs = Array.from({ length: N + 1 }, (_, k) => (k / N) * L);
    const Ts = xs.map(T), Ms = xs.map(M);
    let kmax = 0; Ms.forEach((m, k) => { if (Math.abs(m) > Math.abs(Ms[kmax])) kmax = k; });
    const Mmax = Ms[kmax], xM = xs[kmax], Tmax = Math.max(...Ts.map(Math.abs));
    const x0 = 34, x1 = 318, X = (x) => x0 + (x / L) * (x1 - x0), yP = 62;
    svg.setAttribute("viewBox", "0 0 340 312");
    const bleu = "#3a4fb0", rouge = "#d6455d", vert = "#2f8f6b", orange = "#e8693a";
    // 1. la poutre et ses appuis
    let g = couche(svg);
    el("rect", { x: x0, y: yP - 6, width: x1 - x0, height: 12, rx: 3, fill: "#fde8dc", stroke: orange, "stroke-width": 2 }, g);
    if (cons) { el("rect", { x: x0 - 12, y: yP - 26, width: 12, height: 52, fill: css("--muted") }, g); texte(g, x0 - 4, yP + 42, "A (encastrement)"); }
    else for (const [x, n] of [[x0, "A"], [x1, "B"]]) { el("path", { d: `M${x} ${yP + 6} l-10 16 h20 z`, fill: "none", stroke: css("--ink"), "stroke-width": 2 }, g); texte(g, x, yP + 36, n, { anchor: "middle", gras: true }); }
    texte(g, (x0 + x1) / 2, yP + 36, `L = ${num(L)} ${uL}`, { anchor: "middle", fill: css("--muted") });
    // 2. les charges
    g = couche(svg);
    if (q) { for (let k = 0; k <= 10; k++) fleche(g, X((k / 10) * L), yP - 26, X((k / 10) * L), yP - 8, bleu, 1.5); el("line", { x1: x0, y1: yP - 26, x2: x1, y2: yP - 26, stroke: bleu, "stroke-width": 1.5 }, g); texte(g, x1, yP - 30, `q = ${num(q)} ${uF}/${uL}`, { anchor: "end", fill: bleu }); }
    const tri = P.slice().sort((a, b) => a.x - b.x);
    tri.forEach((c, k) => {
      const lf = 22 + Math.min(1, Math.abs(c.F) / Math.max(...P.map((p) => Math.abs(p.F)))) * 18, haut = yP - 8 - lf - (q ? 22 : 0);
      fleche(g, X(c.x), haut, X(c.x), yP - 7, rouge);
      const voisin = tri[k + 1] && X(tri[k + 1].x) - X(c.x) < 110, gauche = voisin || X(c.x) > 250;
      texte(g, X(c.x) + (gauche ? -4 : 4), haut + 4 + (k % 3 === 2 ? 11 : 0), `${c.nom ? c.nom + " : " : ""}${num(c.F)} ${uF}`, { fill: rouge, anchor: gauche ? "end" : "start" });
    });
    // 3. les réactions
    g = couche(svg);
    fleche(g, x0 + (cons ? 6 : 0), yP + 72, x0 + (cons ? 6 : 0), yP + 46, vert);
    texte(g, x0 + 8, yP + 72, `RA = ${num(RA)} ${uF}${cons ? ` · MA = ${num(Math.abs(MA))} ${uF}·${uL}` : ""}`, { fill: vert, gras: true });
    if (!cons) { fleche(g, x1, yP + 72, x1, yP + 46, vert); texte(g, x1 - 8, yP + 72, `RB = ${num(RB)} ${uF}`, { fill: vert, gras: true, anchor: "end" }); }
    // 4. effort tranchant
    g = couche(svg);
    const yT = 186, hT = 24, sT = Tmax ? hT / Tmax : 1;
    el("line", { x1: x0, y1: yT, x2: x1, y2: yT, stroke: css("--muted"), "stroke-dasharray": "3 3" }, g);
    texte(g, 336, yT - hT - 10, "Effort tranchant T", { fill: bleu, gras: true, anchor: "end" });
    trait(g, "M" + xs.map((x, k) => `${X(x).toFixed(1)},${(yT - Ts[k] * sT).toFixed(1)}`).join(" L"), bleu);
    texte(g, X(0) + 3, yT - Ts[0] * sT - 4, num(Ts[0]), { fill: bleu });
    texte(g, X(L) - 3, yT - Ts[N] * sT + 12, num(Ts[N]), { fill: bleu, anchor: "end" });
    // 5. moment fléchissant (positif vers le bas, comme on le trace souvent sous la poutre)
    g = couche(svg);
    const yM = 248, hM = 36, sM = Mmax ? hM / Math.abs(Mmax) : 1;
    el("line", { x1: x0, y1: yM, x2: x1, y2: yM, stroke: css("--muted"), "stroke-dasharray": "3 3" }, g);
    texte(g, 336, yM - 10, "Moment fléchissant Mf", { fill: vert, gras: true, anchor: "end" });
    const dM = "M" + xs.map((x, k) => `${X(x).toFixed(1)},${(yM + Ms[k] * sM * Math.sign(Mmax || 1)).toFixed(1)}`).join(" L");
    el("path", { d: dM + ` L${X(L)} ${yM} L${X(0)} ${yM} Z`, fill: vert, "fill-opacity": 0.13, stroke: "none" }, g);
    trait(g, dM, vert);
    el("circle", { cx: X(xM), cy: yM + Math.abs(Mmax) * sM, r: 4, fill: vert }, g);
    texte(g, Math.min(Math.max(X(xM), 90), 250), yM + hM + 16, `Mf max = ${num(Math.abs(Mmax))} ${uF}·${uL} à x = ${num(xM)} ${uL}`, { fill: vert, anchor: "middle", gras: true });
    const charges = P.map((c) => `${c.nom ? c.nom + " " : ""}${num(c.F)} ${uF} à ${num(c.x)} ${uL}`).join(", ");
    return {
      etapes: [
        cons ? `On isole la poutre : ${num(L)} ${uL} de long, encastrée en A et libre au bout.` : `On isole la poutre : ${num(L)} ${uL} entre deux appuis simples A et B.`,
        `On place les charges : ${[charges, q ? `une charge répartie de ${num(q)} ${uF}/${uL}` : ""].filter(Boolean).join(" et ")}. Total : ${num(Ftot)} ${uF}.`,
        cons ? `Équilibre (PFS) : l'encastrement reprend tout, RA = ${num(RA)} ${uF}, et un moment MA = ${num(Math.abs(MA))} ${uF}·${uL}.` : `Équilibre (PFS) : moments autour de A, puis somme des forces. RA = ${num(RA)} ${uF} et RB = ${num(RB)} ${uF}, et RA + RB = ${num(Ftot)} ${uF}.`,
        `Effort tranchant T : il part de RA, ${P.length ? "saute à chaque charge ponctuelle" : "descend régulièrement"}${q ? " et descend avec la charge répartie" : ""}. Il passe par zéro là où le moment est le plus grand.`,
        `Moment fléchissant : maximum ${num(Math.abs(Mmax))} ${uF}·${uL} à x = ${num(xM)} ${uL}. C'est la section la plus sollicitée : c'est là qu'on vérifie σ = Mf / (I/v).`,
      ],
      valeurs: [[cons ? "RA (encastrement)" : "RA", num(RA) + " " + uF], cons ? ["MA", num(Math.abs(MA)) + " " + uF + "·" + uL] : ["RB", num(RB) + " " + uF], ["T max", num(Tmax) + " " + uF], ["Mf max", num(Math.abs(Mmax)) + " " + uF + "·" + uL]],
    };
  }

  /* ---------- Courbe y = f(x) ---------- */
  function courbe(svg, sp) {
    const ax = sp.x || {}, ay = sp.y || {}, a = +ax.min || 0, b = isFinite(+ax.max) && +ax.max > a ? +ax.max : a + 10;
    const f = compile(sp.f || "x");
    const N = 200, xs = Array.from({ length: N + 1 }, (_, k) => a + ((b - a) * k) / N), ys = xs.map((x) => { const y = f(x); return isFinite(y) ? y : NaN; });
    const ok = ys.filter(isFinite), as = isFinite(+sp.asymptote) ? +sp.asymptote : null;
    let lo = Math.min(0, ...ok, as ?? 0), hi = Math.max(0, ...ok, as ?? 0); if (hi === lo) hi = lo + 1;
    const marge = (hi - lo) * 0.08; lo -= lo < 0 ? marge : 0; hi += marge;
    svg.setAttribute("viewBox", "0 0 340 230");
    const x0 = 44, x1 = 326, y0 = 196, y1 = 22, X = (x) => x0 + ((x - a) / (b - a)) * (x1 - x0), Y = (y) => y0 - ((y - lo) / (hi - lo)) * (y0 - y1);
    const orange = "#e8693a", bleu = "#3a4fb0";
    // 1. les axes
    let g = couche(svg);
    el("line", { x1: x0, y1: Y(0), x2: x1, y2: Y(0), stroke: css("--ink"), "stroke-width": 1.4 }, g);
    el("line", { x1: x0, y1: y0, x2: x0, y2: y1 - 6, stroke: css("--ink"), "stroke-width": 1.4 }, g);
    texte(g, x1, Y(0) + 26, `${ax.nom || "x"}${ax.unite ? " (" + ax.unite + ")" : ""}`, { anchor: "end", fill: css("--muted") });
    texte(g, x0 + 4, y1 - 8, `${ay.nom || "y"}${ay.unite ? " (" + ay.unite + ")" : ""}`, { fill: css("--muted") });
    for (let k = 0; k <= 4; k++) { const x = a + ((b - a) * k) / 4; el("line", { x1: X(x), y1: Y(0), x2: X(x), y2: Y(0) + 4, stroke: css("--ink") }, g); texte(g, X(x), Y(0) + 15, num(x, 3), { anchor: "middle", fill: css("--muted") }); }
    texte(g, x0 - 5, Y(hi - marge) + 4, num(hi - marge, 3), { anchor: "end", fill: css("--muted") }); texte(g, x0 - 5, Y(0) + 4, "0", { anchor: "end", fill: css("--muted") });
    // 2. les repères
    g = couche(svg);
    if (as != null) { el("line", { x1: x0, y1: Y(as), x2: x1, y2: Y(as), stroke: bleu, "stroke-dasharray": "5 4" }, g); texte(g, x1, Y(as) - 5, `${num(as, 3)}${ay.unite ? " " + ay.unite : ""}`, { anchor: "end", fill: bleu }); }
    (sp.reperes || []).slice(0, 4).forEach((r, k) => { const x = +r.x, y = f(x); if (!isFinite(x) || !isFinite(y)) return; el("line", { x1: X(x), y1: Y(0), x2: X(x), y2: Y(y), stroke: bleu, "stroke-dasharray": "2 3" }, g); el("circle", { cx: X(x), cy: Y(y), r: 4, fill: bleu }, g); texte(g, X(x) + 6, Y(y) + 14 + k * 2, r.label || `${num(y, 3)}`, { fill: bleu }); });
    // 3. la courbe
    g = couche(svg);
    let d = "", lev = true;
    xs.forEach((x, k) => { if (!isFinite(ys[k])) { lev = true; return; } d += (lev ? "M" : "L") + X(x).toFixed(1) + "," + Math.max(4, Math.min(226, Y(ys[k]))).toFixed(1) + " "; lev = false; });
    trait(g, d, orange, 3);
    const yb = ys[N], ya = ys[0];
    return {
      etapes: [
        `On trace les axes : ${ax.nom || "x"} de ${num(a, 3)} à ${num(b, 3)}${ax.unite ? " " + ax.unite : ""}, et ${ay.nom || "y"}${ay.unite ? " en " + ay.unite : ""}.`,
        [as != null ? `La valeur finale visée : ${num(as, 3)}${ay.unite ? " " + ay.unite : ""}.` : "", ...(sp.reperes || []).map((r) => r.label).filter(Boolean)].filter(Boolean).join(" ") || "On place les points remarquables.",
        `On trace ${ay.nom || "y"} = ${sp.f} : elle part de ${num(ya, 3)} et arrive à ${num(yb, 3)}${ay.unite ? " " + ay.unite : ""}.`,
      ],
      valeurs: [["Au début", num(ya, 3) + (ay.unite ? " " + ay.unite : "")], ["À la fin", num(yb, 3) + (ay.unite ? " " + ay.unite : "")]],
    };
  }

  /* ---------- Circuit série ---------- */
  function circuit(svg, sp) {
    const els = (sp.elements || []).slice(0, 5), src = sp.source || {};
    svg.setAttribute("viewBox", "0 0 340 200");
    const xg = 50, xd = 300, yh = 40, yb = 160, orange = "#e8693a", bleu = "#3a4fb0", vert = "#2f8f6b";
    const n = Math.max(1, els.length), pas = (xd - xg) / n;
    // 1. source et fils
    let g = couche(svg);
    el("path", { d: `M${xg} ${yb} V${yh} H${xd} V${yb} H${xg}`, fill: "none", stroke: css("--ink"), "stroke-width": 2 }, g);
    el("rect", { x: xg - 14, y: 88, width: 28, height: 26, fill: css("--bg") }, g);
    el("line", { x1: xg - 14, y1: 92, x2: xg + 14, y2: 92, stroke: css("--ink"), "stroke-width": 3 }, g);
    el("line", { x1: xg - 8, y1: 106, x2: xg + 8, y2: 106, stroke: css("--ink"), "stroke-width": 3 }, g);
    texte(g, xg + 18, 96, "+", { gras: true }); texte(g, xg - 22, 104, src.v || "U", { anchor: "end", gras: true, fill: orange });
    // 2. composants et valeurs
    g = couche(svg);
    els.forEach((e, k) => {
      const cx = xg + pas * (k + 0.5), y = yh, t = String(e.t || "R").toUpperCase();
      el("rect", { x: cx - 24, y: y - 12, width: 48, height: 24, fill: css("--bg") }, g);
      if (t === "R") el("rect", { x: cx - 18, y: y - 7, width: 36, height: 14, fill: css("--card"), stroke: bleu, "stroke-width": 2 }, g);
      else if (t === "C") { el("line", { x1: cx - 18, y1: y, x2: cx - 4, y2: y, stroke: css("--ink"), "stroke-width": 2 }, g); el("line", { x1: cx + 4, y1: y, x2: cx + 18, y2: y, stroke: css("--ink"), "stroke-width": 2 }, g); el("line", { x1: cx - 4, y1: y - 11, x2: cx - 4, y2: y + 11, stroke: bleu, "stroke-width": 3 }, g); el("line", { x1: cx + 4, y1: y - 11, x2: cx + 4, y2: y + 11, stroke: bleu, "stroke-width": 3 }, g); }
      else if (t === "L") el("path", { d: `M${cx - 18} ${y} a4.5 5 0 0 1 9 0 a4.5 5 0 0 1 9 0 a4.5 5 0 0 1 9 0 a4.5 5 0 0 1 9 0`, fill: "none", stroke: bleu, "stroke-width": 2 }, g);
      else { el("line", { x1: cx - 18, y1: y, x2: cx + 18, y2: y, stroke: css("--ink"), "stroke-width": 2 }, g); el("path", { d: `M${cx - 7} ${y - 9} L${cx + 7} ${y} L${cx - 7} ${y + 9} Z`, fill: t === "LED" ? "#ffd27a" : css("--card"), stroke: bleu, "stroke-width": 2 }, g); el("line", { x1: cx + 7, y1: y - 9, x2: cx + 7, y2: y + 9, stroke: bleu, "stroke-width": 2 }, g); if (t === "LED") { fleche(g, cx + 2, y - 14, cx + 10, y - 24, orange, 1.5); } }
      texte(g, cx, y + 28, `${{ R: "R", C: "C", L: "L", D: "D", LED: "LED" }[t] || t}${e.v ? " = " + e.v : ""}`, { anchor: "middle", fill: bleu, gras: true });
    });
    // 3. le courant
    g = couche(svg);
    fleche(g, xd - 40, yb, xd - 80, yb, vert);
    fleche(g, xg + 40, yh - 16, xg + 80, yh - 16, vert, 2);
    texte(g, (xg + xd) / 2, yb + 22, sp.courant || "Le courant I fait le tour de la boucle", { anchor: "middle", fill: vert, gras: true });
    return {
      etapes: [
        `La source ${src.v || ""} alimente une seule boucle : tout est en série, le même courant traverse tout.`,
        `Les composants : ${els.map((e) => `${e.t}${e.v ? " = " + e.v : ""}`).join(", ") || "—"}. Les tensions à leurs bornes s'additionnent pour faire ${src.v || "U"}.`,
        sp.courant ? `Le courant : ${sp.courant}.` : "On suit le courant du + vers le − à l'extérieur de la source.",
      ],
      valeurs: [],
    };
  }

  const TYPES = { poutre, courbe, circuit };

  function rendu(racine, sp) {
    const f = TYPES[sp && sp.type];
    if (!f) { racine.remove(); return; }
    racine.classList.add("tb");
    racine.innerHTML = `<div class="tb-t"><span class="simu-tag">Au tableau</span> ${esc(sp.titre || "")}</div><svg class="tb-svg"></svg><div class="tb-pas hidden"><p class="tb-phrase"></p><div class="tb-nav"><button type="button" class="btn small" data-p>‹</button><span class="tb-n"></span><button type="button" class="btn small" data-l>Lecture</button><button type="button" class="btn small main" data-s>Suivant ›</button></div></div><div class="simu-res"></div><button type="button" class="btn small tb-go">Explique-moi pas à pas</button>`;
    const svg = racine.querySelector("svg");
    let info;
    try { info = f(svg, sp); } catch (e) { racine.innerHTML = `<p class="help">Schéma impossible à dessiner (${esc(e.message)}).</p>`; return; }
    const ls = [...svg.querySelectorAll(".tb-l")], n = ls.length;
    const phrases = Array.isArray(sp.etapes) && sp.etapes.length === n && sp.type !== "poutre" ? sp.etapes.map(String) : info.etapes;
    const res = racine.querySelector(".simu-res");
    res.innerHTML = info.valeurs.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("");
    if (!info.valeurs.length) res.remove();
    const pasEl = racine.querySelector(".tb-pas"), go = racine.querySelector(".tb-go");
    let k = n - 1, minuterie = null;
    const montre = () => {
      ls.forEach((l, i) => l.classList.toggle("tb-on", i <= k));
      racine.querySelector(".tb-phrase").textContent = phrases[k] || "";
      racine.querySelector(".tb-n").textContent = `${k + 1} / ${n}`;
      racine.querySelector("[data-p]").disabled = k === 0;
      racine.querySelector("[data-s]").textContent = k === n - 1 ? "Revoir" : "Suivant ›";
    };
    const stop = () => { clearInterval(minuterie); minuterie = null; racine.querySelector("[data-l]").textContent = "Lecture"; };
    ls.forEach((l) => l.classList.add("tb-on"));
    go.onclick = () => { racine.classList.add("tb-mode"); pasEl.classList.remove("hidden"); go.classList.add("hidden"); k = 0; ls.forEach((l) => l.classList.remove("tb-on")); requestAnimationFrame(() => requestAnimationFrame(montre)); };
    racine.querySelector("[data-p]").onclick = () => { stop(); if (k > 0) { k--; montre(); } };
    racine.querySelector("[data-s]").onclick = () => { stop(); if (k < n - 1) k++; else { k = 0; ls.forEach((l) => l.classList.remove("tb-on")); } requestAnimationFrame(montre); };
    racine.querySelector("[data-l]").onclick = (e) => {
      if (minuterie) return stop();
      e.target.textContent = "Pause";
      if (k === n - 1) { k = 0; ls.forEach((l) => l.classList.remove("tb-on")); requestAnimationFrame(montre); }
      minuterie = setInterval(() => { if (!racine.isConnected || k >= n - 1) return stop(); k++; montre(); }, 3200);
    };
  }

  window.Tableau = {
    lit(json) { try { const o = JSON.parse(json); return o && TYPES[o.type] ? o : null; } catch (e) { return null; } },
    monte(racine) {
      racine.querySelectorAll("[data-tableau]").forEach((d) => {
        if (d.dataset.monte) return; d.dataset.monte = "1";
        const sp = window.Tableau.lit(d.dataset.tableau);
        if (sp) rendu(d, sp); else d.remove();
      });
    },
    compile,
  };
})();

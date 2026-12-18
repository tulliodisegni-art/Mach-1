/* Mach 1 : simulations interactives insérées dans les cours avec une ligne [[simu:nom]].
   Chaque simulation dessine un SVG, des curseurs et des résultats calculés en direct.
   On peut aussi faire glisser certains éléments au doigt (charge sur la poutre, plateau du ressort, manivelle). */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const fmt = (x, n = 0) => (isFinite(x) ? Number(x).toLocaleString("fr-FR", { maximumFractionDigits: n, minimumFractionDigits: n }) : "—");
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

  // Petits outils communs
  function cadre(el, titre, aide) {
    el.innerHTML = `<div class="simu-t"><span class="simu-tag">Interactif</span> ${titre}</div>${aide ? `<div class="simu-aide">${aide}</div>` : ""}<svg class="simu-svg"></svg><div class="simu-ctrl"></div><div class="simu-res"></div>`;
    return { svg: el.querySelector("svg"), ctrl: el.querySelector(".simu-ctrl"), res: el.querySelector(".simu-res") };
  }
  function curseur(ctrl, { nom, min, max, pas = 1, val, unite = "", dec = 0 }, quand) {
    const d = document.createElement("label"); d.className = "simu-c";
    d.innerHTML = `<span class="n">${nom}</span><input type="range" min="${min}" max="${max}" step="${pas}" value="${val}"><span class="v"></span>`;
    const i = d.querySelector("input"), v = d.querySelector(".v");
    const maj = () => { v.textContent = fmt(+i.value, dec) + (unite ? " " + unite : ""); };
    i.addEventListener("input", () => { maj(); quand(); });
    maj(); ctrl.append(d);
    return { get: () => +i.value, set: (x) => { i.value = x; maj(); } };
  }
  function choix(ctrl, nom, options, quand) {
    const d = document.createElement("label"); d.className = "simu-c";
    d.innerHTML = `<span class="n">${nom}</span><select>${options.map((o, k) => `<option value="${k}">${o}</option>`).join("")}</select>`;
    const s = d.querySelector("select"); s.addEventListener("change", quand); ctrl.append(d);
    return { get: () => +s.value };
  }
  function resultats(res, lignes) {
    res.innerHTML = lignes.map(([k, v, etat]) => `<div class="${etat || ""}"><span>${k}</span><b>${v}</b></div>`).join("");
  }
  const el = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.append(e); return e; };
  function pointSvg(svg, ev) { const p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
  function glisser(svg, cible, bouge, fin) {
    // Les écouteurs sont posés sur le SVG, qui reste en place même quand le dessin est refait à chaque mouvement.
    cible.style.cursor = "grab"; cible.style.touchAction = "none";
    cible.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      try { svg.setPointerCapture(e.pointerId); } catch (_) {}
      const mv = (ev) => { if (ev.pointerId === e.pointerId) bouge(pointSvg(svg, ev)); };
      const up = () => { if (fin) fin(); svg.removeEventListener("pointermove", mv); svg.removeEventListener("pointerup", up); svg.removeEventListener("pointercancel", up); };
      svg.addEventListener("pointermove", mv); svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up);
      bouge(pointSvg(svg, e));
    });
  }
  function boucle(racine, f) { // animation qui s'arrête toute seule quand on quitte le cours
    let t0 = performance.now();
    const pas = (t) => { if (!racine.isConnected) return; f((t - t0) / 1000); t0 = t; requestAnimationFrame(pas); };
    requestAnimationFrame(pas);
  }
  const couleurEtat = (r) => (r < 0.6 ? css("--tip-ink") || "#23704a" : r < 1 ? "#c8902b" : css("--warn-ink") || "#b0382c");
  const MATS = [
    { nom: "Acier S235", E: 210000, Re: 235, Rm: 400, A: 0.25 },
    { nom: "Acier C45 traité", E: 210000, Re: 490, Rm: 700, A: 0.14 },
    { nom: "Alu 6061-T6", E: 69000, Re: 240, Rm: 290, A: 0.1 },
    { nom: "Titane TA6V", E: 110000, Re: 880, Rm: 950, A: 0.1 },
    { nom: "Bois (sapin)", E: 11000, Re: 40, Rm: 45, A: 0.01 },
  ];

  // Profil d'engrenage (dents trapézoïdales simples)
  function pathEngrenage(Z, m) {
    const r = (m * Z) / 2, ra = r + m, rf = r - 1.25 * m, p = (2 * Math.PI) / Z, pts = [];
    for (let i = 0; i < Z; i++) {
      const a = i * p;
      for (const [da, rr] of [[-0.5, rf], [-0.27, rf], [-0.15, ra], [0.15, ra], [0.27, rf]]) pts.push([rr * Math.cos(a + da * p), rr * Math.sin(a + da * p)]);
    }
    return "M" + pts.map((q) => q[0].toFixed(2) + "," + q[1].toFixed(2)).join(" L") + "Z";
  }

  const SIMUS = {
    /* ---------- Poutre sur deux appuis ---------- */
    poutre(racine) {
      const { svg, ctrl, res } = cadre(racine, "Poutre sur deux appuis", "Fais glisser la flèche rouge le long de la poutre, ou change l'effort, la hauteur et le matériau.");
      svg.setAttribute("viewBox", "0 0 340 250");
      const L = 2000, b = 40; // mm
      const cF = curseur(ctrl, { nom: "Effort F", min: 0, max: 20, pas: 0.5, val: 8, unite: "kN", dec: 1 }, dessine);
      const cH = curseur(ctrl, { nom: "Hauteur h (b = 40 mm)", min: 20, max: 160, pas: 5, val: 80, unite: "mm" }, dessine);
      const cM = choix(ctrl, "Matériau", MATS.map((m) => m.nom), dessine);
      let a = 1000;
      const x0 = 30, x1 = 310, y0 = 70, sx = (x1 - x0) / L;
      function dessine() {
        svg.innerHTML = "";
        const F = cF.get() * 1000, h = cH.get(), M = MATS[cM.get()], I = (b * h ** 3) / 12, W = I / (h / 2), bb = L - a;
        const fleche = (x) => { // flèche (mm) d'une poutre sur deux appuis, charge F en a
          const [aa, bbb, xx] = x <= a ? [a, bb, x] : [bb, a, L - x];
          return (F * bbb * xx * (L * L - bbb * bbb - xx * xx)) / (6 * M.E * I * L);
        };
        let fmax = 0; const ys = [];
        for (let k = 0; k <= 60; k++) { const x = (L * k) / 60, y = fleche(x); ys.push([x, y]); fmax = Math.max(fmax, y); }
        const Mmax = (F * a * bb) / L, sigma = Mmax / W, ratio = sigma / M.Re;
        const ech = fmax > 0 ? Math.min(45 / fmax, 4000) : 1; // amplification de la déformée pour la voir
        // déformée
        const haut = clamp(h / 8, 6, 18);
        el("path", { d: "M" + ys.map(([x, y]) => `${(x0 + x * sx).toFixed(1)},${(y0 + y * ech).toFixed(1)}`).join(" L"), fill: "none", stroke: couleurEtat(ratio), "stroke-width": haut, "stroke-linecap": "round" }, svg);
        el("line", { x1: x0, y1: y0, x2: x1, y2: y0, stroke: css("--muted"), "stroke-dasharray": "4 4" }, svg);
        for (const x of [x0, x1]) el("path", { d: `M${x} ${y0 + haut / 2} l-10 16 h20 z`, fill: "none", stroke: css("--ink"), "stroke-width": 2 }, svg);
        // réactions
        const RA = (F * bb) / L, RB = (F * a) / L, sc = 30 / 20000;
        for (const [x, R] of [[x0, RA], [x1, RB]]) { const l = Math.max(4, R * sc); el("line", { x1: x, y1: y0 + 26 + l, x2: x, y2: y0 + 26, stroke: "#3a4fb0", "stroke-width": 3 }, svg); el("path", { d: `M${x - 5} ${y0 + 32} l5 -8 l5 8 z`, fill: "#3a4fb0" }, svg); }
        // charge déplaçable
        const xa = x0 + a * sx, ya = y0 + fleche(a) * ech - haut / 2, lf = 14 + cF.get() * 1.6;
        const g = el("g", {}, svg);
        el("line", { x1: xa, y1: ya - lf, x2: xa, y2: ya - 6, stroke: "#d6455d", "stroke-width": 4 }, g);
        el("path", { d: `M${xa - 7} ${ya - 10} l7 10 l7 -10 z`, fill: "#d6455d" }, g);
        el("circle", { cx: xa, cy: ya - lf, r: 11, fill: "#d6455d", opacity: 0.25 }, g);
        el("rect", { x: xa - 22, y: ya - lf - 14, width: 44, height: lf + 14, fill: "transparent" }, g);
        glisser(svg, g, (p) => { a = clamp((p.x - x0) / sx, 50, L - 50); dessine(); });
        // diagramme du moment fléchissant
        const yb = 190, hm = 30, Mref = (20000 * L) / 4;
        el("text", { x: 4, y: yb - 30, "font-size": 11, fill: css("--muted") }, svg).textContent = "Moment fléchissant Mf";
        el("path", { d: `M${x0} ${yb} L${xa} ${yb + (Mmax / Mref) * hm} L${x1} ${yb} Z`, fill: "#2f8f6b", "fill-opacity": 0.22, stroke: "#2f8f6b", "stroke-width": 2.5 }, svg);
        el("text", { x: xa, y: yb + (Mmax / Mref) * hm + 13, "font-size": 11, fill: "#2f8f6b", "text-anchor": "middle" }, svg).textContent = fmt(Mmax / 1e6, 2) + " kN·m";
        el("text", { x: 4, y: y0 + 64, "font-size": 11, fill: "#3a4fb0" }, svg).textContent = `RA = ${fmt(RA / 1000, 1)} kN`;
        el("text", { x: 336, y: y0 + 64, "font-size": 11, fill: "#3a4fb0", "text-anchor": "end" }, svg).textContent = `RB = ${fmt(RB / 1000, 1)} kN`;
        el("text", { x: 170, y: 245, "font-size": 11, fill: css("--muted"), "text-anchor": "middle" }, svg).textContent = `portée 2 m · charge à ${fmt(a / 1000, 2)} m de A · déformée amplifiée`;
        resultats(res, [
          ["Mf max", fmt(Mmax / 1e6, 2) + " kN·m"],
          ["Contrainte σ max", fmt(sigma, 0) + " MPa", ratio >= 1 ? "ko" : ratio > 0.6 ? "moyen" : "ok"],
          ["Limite Re", fmt(M.Re) + " MPa"],
          ["Flèche max", fmt(fmax, 2) + " mm"],
          ["Sécurité Re/σ", sigma > 0 ? fmt(M.Re / sigma, 2) : "—", ratio >= 1 ? "ko" : ratio > 0.6 ? "moyen" : "ok"],
          ["Moment quadratique I", fmt(I / 1e4, 0) + " cm⁴"],
        ]);
      }
      dessine();
    },

    /* ---------- Ressort de compression ---------- */
    ressort(racine) {
      const { svg, ctrl, res } = cadre(racine, "Ressort de compression", "Appuie sur le plateau orange et fais-le descendre, ou règle le fil, l'enroulement et le nombre de spires.");
      svg.setAttribute("viewBox", "0 0 340 230");
      const cd = curseur(ctrl, { nom: "Diamètre du fil d", min: 1, max: 4, pas: 0.1, val: 2, unite: "mm", dec: 1 }, dessine);
      const cD = curseur(ctrl, { nom: "Diamètre moyen D", min: 10, max: 40, pas: 1, val: 20, unite: "mm" }, dessine);
      const cn = curseur(ctrl, { nom: "Spires utiles n", min: 3, max: 15, pas: 1, val: 8 }, dessine);
      let x = 10; // écrasement en mm
      function dessine() {
        svg.innerHTML = "";
        const d = cd.get(), D = cD.get(), n = cn.get(), G = 80000;
        const k = (G * d ** 4) / (8 * D ** 3 * n), L0 = n * (d + 0.4 * D) + 2 * d, Ls = (n + 2) * d;
        x = clamp(x, 0, L0 - Ls);
        const L = L0 - x, F = k * x, tau = (8 * F * D) / (Math.PI * d ** 3), ratio = tau / 800;
        const sy = 150 / Math.max(L0, 60), base = 200, haut = base - L * sy, cx = 120, w = D * 2.6;
        // ressort (vue de côté)
        let pts = [], tours = n + 2, N = Math.round(tours * 16);
        for (let i = 0; i <= N; i++) { const t = i / N, y = base - t * L * sy, ang = t * tours * 2 * Math.PI; pts.push([cx + (w / 2) * Math.sin(ang), y]); }
        el("path", { d: "M" + pts.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" L"), fill: "none", stroke: couleurEtat(ratio), "stroke-width": Math.max(2, d * 1.6), "stroke-linejoin": "round" }, svg);
        el("rect", { x: cx - w / 2 - 16, y: base, width: w + 32, height: 10, rx: 3, fill: css("--muted") }, svg);
        const g = el("g", {}, svg);
        el("rect", { x: cx - w / 2 - 16, y: haut - 12, width: w + 32, height: 12, rx: 3, fill: "#e8693a" }, g);
        el("rect", { x: cx - w / 2 - 30, y: haut - 40, width: w + 60, height: 46, fill: "transparent" }, g);
        el("line", { x1: cx, y1: haut - 44, x2: cx, y2: haut - 16, stroke: "#d6455d", "stroke-width": 3 }, g);
        el("path", { d: `M${cx - 6} ${haut - 22} l6 9 l6 -9 z`, fill: "#d6455d" }, g);
        glisser(svg, g, (p) => { x = clamp((p.y - (base - L0 * sy)) / sy, 0, L0 - Ls); dessine(); });
        el("line", { x1: 40, y1: base - L0 * sy, x2: 210, y2: base - L0 * sy, stroke: css("--muted"), "stroke-dasharray": "4 4" }, svg);
        el("text", { x: 214, y: base - L0 * sy + 4, "font-size": 11, fill: css("--muted") }, svg).textContent = "longueur libre";
        // courbe F(x)
        const gx = 240, gy = 200, gw = 90, gh = 120, xmax = L0 - Ls, Fmax = k * xmax;
        el("line", { x1: gx, y1: gy, x2: gx + gw, y2: gy, stroke: css("--ink") }, svg); el("line", { x1: gx, y1: gy, x2: gx, y2: gy - gh, stroke: css("--ink") }, svg);
        el("line", { x1: gx, y1: gy, x2: gx + gw, y2: gy - gh, stroke: "#3a4fb0", "stroke-width": 2 }, svg);
        el("circle", { cx: gx + (x / xmax) * gw, cy: gy - (x / xmax) * gh, r: 5, fill: "#e8693a" }, svg);
        el("text", { x: gx + gw - 4, y: gy + 14, "font-size": 11, fill: css("--muted") }, svg).textContent = "x";
        el("text", { x: gx - 12, y: gy - gh + 4, "font-size": 11, fill: css("--muted") }, svg).textContent = "F";
        if (L - Ls < 0.5) el("text", { x: 20, y: 22, "font-size": 12, fill: "#b0382c", "font-weight": 700 }, svg).textContent = "Spires jointives !";
        resultats(res, [
          ["Raideur k", fmt(k, 2) + " N/mm"],
          ["Écrasement x", fmt(x, 1) + " mm"],
          ["Effort F = k·x", fmt(F, 0) + " N"],
          ["Course max (à bloc)", fmt(xmax, 1) + " mm"],
          ["Effort à bloc", fmt(Fmax, 0) + " N"],
          ["Contrainte dans le fil", fmt(tau, 0) + " MPa", ratio >= 1 ? "ko" : ratio > 0.6 ? "moyen" : "ok"],
        ]);
      }
      dessine();
    },

    /* ---------- Engrenages ---------- */
    engrenages(racine) {
      const { svg, ctrl, res } = cadre(racine, "Engrenages : vitesse et couple", "Change le nombre de dents : regarde la roue menée ralentir et le couple augmenter.");
      svg.setAttribute("viewBox", "0 0 340 200");
      const cZ1 = curseur(ctrl, { nom: "Dents du pignon Z1", min: 10, max: 40, val: 15 }, maj);
      const cZ2 = curseur(ctrl, { nom: "Dents de la roue Z2", min: 10, max: 80, val: 40 }, maj);
      const cN = curseur(ctrl, { nom: "Vitesse d'entrée N1", min: 0, max: 60, val: 20, unite: "tr/min" }, maj);
      const cC = curseur(ctrl, { nom: "Couple d'entrée C1", min: 1, max: 100, val: 20, unite: "N·m" }, maj);
      let g1, g2, th = 0, Z1, Z2, ech;
      function maj() {
        svg.innerHTML = "";
        Z1 = cZ1.get(); Z2 = cZ2.get();
        const m = 1, a = (m * (Z1 + Z2)) / 2; ech = Math.min(300 / (m * (Z1 + Z2) + 4 * m), 170 / ((Z2 + 2.5) * m));
        const r1 = (m * Z1) / 2 * ech, r2 = (m * Z2) / 2 * ech, cx1 = 170 - (a * ech) / 2 + 0, cx2 = cx1 + a * ech, cy = 95;
        g1 = el("g", { transform: `translate(${cx1} ${cy})` }, svg); g2 = el("g", { transform: `translate(${cx2} ${cy})` }, svg);
        const p1 = el("g", {}, g1), p2 = el("g", {}, g2);
        el("path", { d: pathEngrenage(Z1, m * ech), fill: "#fde8dc", stroke: "#e8693a", "stroke-width": 1.5 }, p1);
        el("line", { x1: 0, y1: 0, x2: 0, y2: -r1 * 0.7, stroke: "#e8693a", "stroke-width": 3 }, p1);
        el("circle", { r: 4, fill: css("--ink") }, p1);
        el("path", { d: pathEngrenage(Z2, m * ech), fill: "#eef1fd", stroke: "#3a4fb0", "stroke-width": 1.5 }, p2);
        el("line", { x1: 0, y1: 0, x2: 0, y2: -r2 * 0.7, stroke: "#3a4fb0", "stroke-width": 3 }, p2);
        el("circle", { r: 4, fill: css("--ink") }, p2);
        g1.p = p1; g2.p = p2; g2.off = Z2 % 2 === 0 ? 180 / Z2 : 0;
        const i = Z1 / Z2, N2 = cN.get() * i, C2 = cC.get() / i * 0.98;
        resultats(res, [
          ["Rapport i = Z1/Z2", fmt(i, 3)],
          ["Vitesse de sortie N2", fmt(N2, 1) + " tr/min"],
          ["Couple de sortie C2 (η = 0,98)", fmt(C2, 1) + " N·m"],
          ["Puissance", fmt(cC.get() * cN.get() * 2 * Math.PI / 60, 1) + " W"],
          ["Entraxe (module 2)", fmt(Z1 + Z2, 0) + " mm"],
          [i < 1 ? "Réducteur" : i > 1 ? "Multiplicateur" : "Même vitesse", i < 1 ? "plus lent, plus de couple" : i > 1 ? "plus vite, moins de couple" : "—"],
        ]);
        pose();
      }
      function pose() {
        if (!g1) return;
        g1.p.setAttribute("transform", `rotate(${th})`);
        g2.p.setAttribute("transform", `rotate(${-th * Z1 / Z2 + 180 + g2.off})`);
      }
      maj();
      boucle(racine, (dt) => { th += (cN.get() * 6) * dt; th %= 360 * Z2; pose(); });
    },

    /* ---------- Bielle-manivelle ---------- */
    bielle(racine) {
      const { svg, ctrl, res } = cadre(racine, "Système bielle-manivelle", "Fais tourner la manivelle au doigt (le point orange), ou laisse-la tourner seule.");
      svg.setAttribute("viewBox", "0 0 340 210");
      const cr = curseur(ctrl, { nom: "Rayon de manivelle r", min: 15, max: 50, val: 35, unite: "mm" }, () => {});
      const cl = curseur(ctrl, { nom: "Longueur de bielle L", min: 60, max: 160, val: 110, unite: "mm" }, () => {});
      const cN = curseur(ctrl, { nom: "Vitesse", min: 0, max: 60, val: 15, unite: "tr/min" }, () => {});
      let th = 0, tient = false;
      const ox = 70, oy = 110;
      const trace = el("g", {}, svg), g = el("g", {}, svg), courbe = el("g", {}, svg);
      function pos(t, r, l) { return r * Math.cos(t) + Math.sqrt(l * l - (r * Math.sin(t)) ** 2); }
      function dessine() {
        g.innerHTML = ""; courbe.innerHTML = ""; trace.innerHTML = "";
        const r = cr.get(), l = Math.max(cl.get(), r * 1.3), s = 0.95;
        const mx = ox + r * s * Math.cos(th), my = oy - r * s * Math.sin(th), px = ox + pos(th, r, l) * s;
        el("circle", { cx: ox, cy: oy, r: r * s, fill: "none", stroke: css("--muted"), "stroke-dasharray": "3 4" }, trace);
        el("rect", { x: ox + (l - r) * s - 20, y: oy - 22, width: (2 * r) * s + 40 + 24, height: 44, fill: "none", stroke: css("--line"), "stroke-width": 3 }, trace);
        el("line", { x1: ox, y1: oy, x2: mx, y2: my, stroke: "#e8693a", "stroke-width": 8, "stroke-linecap": "round" }, g);
        el("line", { x1: mx, y1: my, x2: px, y2: oy, stroke: "#3a4fb0", "stroke-width": 6, "stroke-linecap": "round" }, g);
        el("rect", { x: px - 6, y: oy - 18, width: 30, height: 36, rx: 4, fill: "#8a7d73" }, g);
        el("circle", { cx: ox, cy: oy, r: 6, fill: css("--ink") }, g);
        const poignee = el("circle", { cx: mx, cy: my, r: 9, fill: "#e8693a", stroke: "#fff", "stroke-width": 2 }, g);
        el("circle", { cx: mx, cy: my, r: 22, fill: "transparent" }, g);
        glisser(svg, g, (p) => { tient = true; th = Math.atan2(oy - p.y, p.x - ox); dessine(); clearTimeout(g.t); g.t = setTimeout(() => (tient = false), 1500); });
        // position du piston en fonction de l'angle
        const gx = 20, gy = 200, gw = 300, gh = 30, xmin = l - r, xmax = l + r;
        let d = "";
        for (let k = 0; k <= 72; k++) { const t = (k / 72) * 2 * Math.PI, x = pos(t, r, l); d += (k ? " L" : "M") + (gx + (k / 72) * gw).toFixed(1) + "," + (gy - ((x - xmin) / (xmax - xmin)) * gh).toFixed(1); }
        el("path", { d, fill: "none", stroke: "#3a4fb0", "stroke-width": 1.5 }, courbe);
        const ta = ((th % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        el("circle", { cx: gx + (ta / (2 * Math.PI)) * gw, cy: gy - ((pos(th, r, l) - xmin) / (xmax - xmin)) * gh, r: 4, fill: "#e8693a" }, courbe);
        el("text", { x: gx, y: gy - gh - 6, "font-size": 11, fill: css("--muted") }, courbe).textContent = "position du piston sur un tour";
        const w = (cN.get() * 2 * Math.PI) / 60, dt = 1e-3, v = ((pos(th + dt, r, l) - pos(th, r, l)) / dt) * w;
        let vmax = 0; for (let k = 0; k < 360; k++) { const t = (k * Math.PI) / 180; vmax = Math.max(vmax, Math.abs((pos(t + dt, r, l) - pos(t, r, l)) / dt) * w); }
        resultats(res, [
          ["Course du piston = 2r", fmt(2 * r) + " mm"],
          ["Angle de manivelle", fmt(((ta * 180) / Math.PI), 0) + "°"],
          ["Position du piston", fmt(pos(th, r, l) - xmin, 1) + " mm"],
          ["Vitesse du piston", fmt(Math.abs(v) / 1000, 3) + " m/s"],
          ["Vitesse max", fmt(vmax / 1000, 3) + " m/s"],
          ["Rapport L/r", fmt(l / r, 2)],
        ]);
      }
      dessine();
      boucle(racine, (dt) => { if (!tient) { th += ((cN.get() * 2 * Math.PI) / 60) * dt; } dessine(); });
    },

    /* ---------- Essai de traction ---------- */
    traction(racine) {
      const { svg, ctrl, res } = cadre(racine, "Barre en traction", "Augmente l'effort : la barre s'allonge (élastique), se déforme pour de bon au-delà de Re, puis casse à Rm.");
      svg.setAttribute("viewBox", "0 0 340 200");
      const cF = curseur(ctrl, { nom: "Effort F", min: 0, max: 120, pas: 0.5, val: 20, unite: "kN", dec: 1 }, dessine);
      const cd = curseur(ctrl, { nom: "Diamètre d", min: 6, max: 30, val: 12, unite: "mm" }, dessine);
      const cM = choix(ctrl, "Matériau", MATS.map((m) => m.nom), dessine);
      function dessine() {
        svg.innerHTML = "";
        const M = MATS[cM.get()], F = cF.get() * 1000, d = cd.get(), S = (Math.PI * d * d) / 4, s = F / S;
        // courbe simplifiée : élastique jusqu'à Re, écrouissage jusqu'à Rm
        const ee = M.Re / M.E, eu = M.A * 0.8;
        let eps, etat;
        if (s <= M.Re) { eps = s / M.E; etat = "élastique"; } else if (s < M.Rm) { eps = ee + ((s - M.Re) / (M.Rm - M.Re)) ** 2 * (eu - ee); etat = "plastique"; } else { eps = M.A; etat = "rompue"; }
        // barre
        const L0 = 120, Lv = L0 * (1 + Math.min(eps, M.A) * (etat === "élastique" ? 60 : 3)), ep = clamp(d * 1.2, 8, 30), cy = 50;
        el("rect", { x: 10, y: cy - 22, width: 14, height: 44, fill: css("--muted") }, svg);
        if (etat === "rompue") {
          el("rect", { x: 24, y: cy - ep / 2, width: Lv / 2 - 4, height: ep, fill: "#b0382c" }, svg);
          el("rect", { x: 24 + Lv / 2 + 10, y: cy - ep / 2, width: Lv / 2 - 4, height: ep, fill: "#b0382c" }, svg);
        } else el("rect", { x: 24, y: cy - ep / 2, width: Lv, height: ep, rx: 2, fill: couleurEtat(s / M.Re) }, svg);
        const fx = 24 + Lv + (etat === "rompue" ? 14 : 0);
        el("line", { x1: fx, y1: cy, x2: fx + 26 + F / 4000, y2: cy, stroke: "#d6455d", "stroke-width": 4 }, svg);
        el("path", { d: `M${fx + 26 + F / 4000} ${cy - 7} l10 7 l-10 7 z`, fill: "#d6455d" }, svg);
        // courbe σ-ε
        const gx = 40, gy = 188, gw = 280, gh = 90, smax = M.Rm * 1.1;
        const X = (e) => gx + (e / M.A) * gw, Y = (sg) => gy - (sg / smax) * gh;
        let dpath = `M${gx} ${gy} L${X(ee)} ${Y(M.Re)}`;
        for (let k = 1; k <= 20; k++) { const sg = M.Re + ((M.Rm - M.Re) * k) / 20, e = ee + (k / 20) ** 2 * (eu - ee); dpath += ` L${X(e)} ${Y(sg)}`; }
        dpath += ` L${X(M.A)} ${Y(M.Rm * 0.92)}`;
        el("line", { x1: gx, y1: gy, x2: gx + gw, y2: gy, stroke: css("--ink") }, svg); el("line", { x1: gx, y1: gy, x2: gx, y2: gy - gh - 4, stroke: css("--ink") }, svg);
        el("path", { d: dpath, fill: "none", stroke: "#e8693a", "stroke-width": 2 }, svg);
        el("line", { x1: gx, y1: Y(M.Re), x2: gx + gw, y2: Y(M.Re), stroke: css("--muted"), "stroke-dasharray": "3 3" }, svg);
        el("text", { x: 4, y: Y(M.Re) + 4, "font-size": 10, fill: css("--muted") }, svg).textContent = "Re";
        el("text", { x: 4, y: Y(M.Rm) + 4, "font-size": 10, fill: css("--muted") }, svg).textContent = "Rm";
        el("circle", { cx: X(Math.min(eps, M.A)), cy: Y(Math.min(s, M.Rm)), r: 5, fill: "#3a4fb0" }, svg);
        el("text", { x: gx + gw, y: gy - 4, "font-size": 10, fill: css("--muted"), "text-anchor": "end" }, svg).textContent = "ε";
        resultats(res, [
          ["Section S", fmt(S, 1) + " mm²"],
          ["Contrainte σ = F/S", fmt(s, 0) + " MPa", s >= M.Re ? "ko" : s > 0.6 * M.Re ? "moyen" : "ok"],
          ["État", etat, etat === "élastique" ? "ok" : "ko"],
          ["Allongement relatif ε", fmt(Math.min(eps, M.A) * 100, 3) + " %"],
          ["Allongement d'1 m de barre", fmt(Math.min(eps, M.A) * 1000, 2) + " mm"],
          ["Effort max avant Re", fmt((M.Re * S) / 1000, 1) + " kN"],
        ]);
      }
      dessine();
    },

    /* ---------- Vérin ---------- */
    verin(racine) {
      const { svg, ctrl, res } = cadre(racine, "Vérin double effet", "Règle la pression, le diamètre et le débit : le vérin sort et rentre en temps réel.");
      svg.setAttribute("viewBox", "0 0 340 140");
      const cP = curseur(ctrl, { nom: "Pression p", min: 2, max: 250, val: 6, unite: "bar" }, maj);
      const cD = curseur(ctrl, { nom: "Diamètre piston D", min: 16, max: 160, val: 50, unite: "mm" }, maj);
      const cd = curseur(ctrl, { nom: "Diamètre tige d", min: 6, max: 90, val: 20, unite: "mm" }, maj);
      const cQ = curseur(ctrl, { nom: "Débit Q", min: 1, max: 100, val: 20, unite: "L/min" }, maj);
      const course = 300; let pos = 0, sens = 1, pause = 0, vS = 0, vR = 0;
      const g = el("g", {}, svg);
      function maj() {
        const p = cP.get() / 10, D = cD.get(), d = Math.min(cd.get(), D - 6), S = (Math.PI * D * D) / 4, Sa = (Math.PI * (D * D - d * d)) / 4, Q = (cQ.get() / 60000) * 1e9 / 1000; // mm³/ms → mm/s plus bas
        vS = (cQ.get() * 1e6 / 60) / S; vR = (cQ.get() * 1e6 / 60) / Sa; // mm/s
        resultats(res, [
          ["Effort en sortie p·S", fmt(p * S, 0) + " N"],
          ["Effort en rentrée p·S'", fmt(p * Sa, 0) + " N"],
          ["Vitesse de sortie", fmt(vS, 0) + " mm/s"],
          ["Vitesse de rentrée", fmt(vR, 0) + " mm/s"],
          ["Temps pour 300 mm", fmt(course / vS, 2) + " s"],
          ["Équivalent masse levée", fmt((p * S) / 9.81, 0) + " kg"],
        ]);
      }
      function dessine() {
        g.innerHTML = "";
        const D = cD.get(), d = Math.min(cd.get(), D - 6), h = clamp(D * 0.45, 22, 70), td = clamp(d * 0.45, 5, h - 8), x0 = 20, lc = 170, cy = 65, xp = x0 + 10 + (pos / course) * (lc - 30);
        el("rect", { x: x0, y: cy - h / 2, width: lc, height: h, rx: 4, fill: css("--line"), stroke: css("--ink"), "stroke-width": 2 }, g);
        el("rect", { x: x0 + 2, y: cy - h / 2 + 2, width: xp - x0 - 2, height: h - 4, fill: sens > 0 ? "#f5a77e" : "#cfd6f7" }, g);
        el("rect", { x: xp, y: cy - h / 2 + 2, width: x0 + lc - xp - 2, height: h - 4, fill: sens > 0 ? "#cfd6f7" : "#f5a77e" }, g);
        el("rect", { x: xp, y: cy - h / 2 + 1, width: 12, height: h - 2, fill: "#8a7d73" }, g);
        el("rect", { x: xp + 12, y: cy - td / 2, width: lc + 40, height: td, fill: "#b8b0a8" }, g);
        el("rect", { x: xp + 12 + lc + 40, y: cy - 14, width: 10, height: 28, fill: "#8a7d73" }, g);
        el("text", { x: x0, y: 130, "font-size": 11, fill: css("--muted") }, g).textContent = sens > 0 ? "sortie de tige : pression côté fond (orange)" : "rentrée : pression côté tige (orange)";
      }
      maj();
      boucle(racine, (dt) => {
        if (pause > 0) pause -= dt; else { pos += sens * (sens > 0 ? vS : vR) * dt; if (pos >= course) { pos = course; sens = -1; pause = 0.6; } if (pos <= 0) { pos = 0; sens = 1; pause = 0.6; } }
        dessine();
      });
    },

    /* ---------- Venturi (Bernoulli) ---------- */
    venturi(racine) {
      const { svg, ctrl, res } = cadre(racine, "Venturi : la vitesse monte, la pression baisse", "Resserre le passage ou augmente le débit : regarde les colonnes de pression.");
      svg.setAttribute("viewBox", "0 0 340 190");
      const cQ = curseur(ctrl, { nom: "Débit d'eau Q", min: 10, max: 600, val: 200, unite: "L/min" }, dessine);
      const cd = curseur(ctrl, { nom: "Diamètre au col d2", min: 10, max: 50, val: 25, unite: "mm" }, dessine);
      const D1 = 50, p1 = 1.5e5; // Pa relatifs en entrée
      function dessine() {
        svg.innerHTML = "";
        const Q = cQ.get() / 60000, d2 = cd.get(), S1 = (Math.PI * (D1 / 1000) ** 2) / 4, S2 = (Math.PI * (d2 / 1000) ** 2) / 4;
        const v1 = Q / S1, v2 = Q / S2, p2 = p1 + 0.5 * 1000 * (v1 * v1 - v2 * v2);
        const cy = 140, h1 = 50, h2 = (50 * d2) / D1;
        el("path", { d: `M10 ${cy - h1 / 2} H110 L160 ${cy - h2 / 2} H200 L250 ${cy - h1 / 2} H330 V${cy + h1 / 2} H250 L200 ${cy + h2 / 2} H160 L110 ${cy + h1 / 2} H10 Z`, fill: "#dbe8fb", stroke: css("--ink"), "stroke-width": 2 }, svg);
        // colonnes de pression (1 m d'eau ≈ 0,1 bar)
        const col = (x, p, lab) => { const hc = clamp((p / 1.6e5) * 100, 0, 100); el("rect", { x: x - 6, y: cy - 25 - 105, width: 12, height: 105, fill: "none", stroke: css("--muted") }, svg); el("rect", { x: x - 5, y: cy - 25 - hc, width: 10, height: hc, fill: p < 0 ? "#d6455d" : "#3a4fb0" }, svg); el("text", { x: x + 10, y: cy - 25 - hc + 4, "font-size": 11, fill: css("--ink") }, svg).textContent = lab; };
        col(60, p1, `p1 = ${fmt(p1 / 1e5, 2)} bar`); col(180, p2, `p2 = ${fmt(p2 / 1e5, 2)} bar`);
        // particules
        const n = 8; for (let k = 0; k < n; k++) { const x = ((performance.now() / 1000) * 40 * v1 + (k * 320) / n) % 320 + 10; const zone = x > 160 && x < 200 ? h2 : x > 110 && x < 160 ? h1 - ((x - 110) / 50) * (h1 - h2) : x >= 200 && x < 250 ? h2 + ((x - 200) / 50) * (h1 - h2) : h1; for (const dy of [-0.25, 0.25]) el("circle", { cx: x, cy: cy + dy * zone, r: 2.5, fill: "#3a4fb0" }, svg); }
        resultats(res, [
          ["Vitesse en entrée v1", fmt(v1, 2) + " m/s"],
          ["Vitesse au col v2", fmt(v2, 2) + " m/s"],
          ["Pression au col p2", fmt(p2 / 1e5, 2) + " bar", p2 < -0.9e5 ? "ko" : p2 < 0 ? "moyen" : "ok"],
          ["Chute de pression", fmt((p1 - p2) / 1e5, 2) + " bar"],
          [p2 < -0.9e5 ? "Cavitation !" : "Rapport des sections", p2 < -0.9e5 ? "l'eau se vaporise au col" : fmt(S1 / S2, 2)],
        ]);
      }
      dessine();
      boucle(racine, () => dessine());
    },

    /* ---------- Flambement ---------- */
    flambement(racine) {
      const { svg, ctrl, res } = cadre(racine, "Flambement d'une tige", "Augmente l'effort : au-delà de la charge critique, la tige se dérobe sur le côté.");
      svg.setAttribute("viewBox", "0 0 340 220");
      const cF = curseur(ctrl, { nom: "Effort de compression F", min: 0, max: 40, pas: 0.5, val: 8, unite: "kN", dec: 1 }, dessine);
      const cL = curseur(ctrl, { nom: "Longueur L", min: 200, max: 2000, pas: 50, val: 1000, unite: "mm" }, dessine);
      const cd = curseur(ctrl, { nom: "Diamètre d", min: 8, max: 40, val: 20, unite: "mm" }, dessine);
      const cA = choix(ctrl, "Fixations", ["articulé - articulé (Lf = L)", "encastré - libre (Lf = 2L)", "encastré - articulé (Lf ≈ 0,7L)", "encastré - encastré (Lf = 0,5L)"], dessine);
      function dessine() {
        svg.innerHTML = "";
        const k = [1, 2, 0.7, 0.5][cA.get()], L = cL.get(), d = cd.get(), I = (Math.PI * d ** 4) / 64, Lf = k * L;
        const Fc = (Math.PI ** 2 * 210000 * I) / (Lf * Lf), F = cF.get() * 1000, r = F / Fc, cx = 110, top = 30, bot = 200, H = bot - top;
        const amp = r < 1 ? r * r * 4 : 40 + Math.min((r - 1) * 30, 30);
        let d0 = "";
        for (let i = 0; i <= 40; i++) {
          const t = i / 40; let y;
          if (cA.get() === 0) y = Math.sin(Math.PI * t); else if (cA.get() === 1) y = 1 - Math.cos((Math.PI / 2) * t); else if (cA.get() === 2) y = Math.sin(Math.PI * t) * (1 - t * 0.35) * 1.15; else y = (1 - Math.cos(2 * Math.PI * t)) / 2;
          d0 += (i ? " L" : "M") + (cx + y * amp).toFixed(1) + "," + (bot - t * H).toFixed(1);
        }
        el("path", { d: d0, fill: "none", stroke: couleurEtat(r), "stroke-width": clamp(d / 2.5, 4, 16), "stroke-linecap": "round" }, svg);
        el("rect", { x: cx - 30, y: bot, width: 60, height: 8, fill: css("--muted") }, svg);
        const topX = cx + (cA.get() === 1 ? amp : 0);
        el("line", { x1: topX, y1: top - 26, x2: topX, y2: top - 6, stroke: "#d6455d", "stroke-width": 4 }, svg);
        el("path", { d: `M${topX - 7} ${top - 10} l7 10 l7 -10 z`, fill: "#d6455d" }, svg);
        if (r >= 1) el("text", { x: 190, y: 40, "font-size": 13, fill: "#b0382c", "font-weight": 700 }, svg).textContent = "Flambement !";
        el("text", { x: 190, y: 70, "font-size": 11, fill: css("--muted") }, svg).textContent = `Fc = π²·E·I / Lf²`;
        resultats(res, [
          ["Longueur de flambement Lf", fmt(Lf, 0) + " mm"],
          ["Charge critique Fc", fmt(Fc / 1000, 2) + " kN"],
          ["Effort / Fc", fmt(r * 100, 0) + " %", r >= 1 ? "ko" : r > 1 / 3 ? "moyen" : "ok"],
          ["Sécurité Fc/F", F > 0 ? fmt(Fc / F, 2) : "—", r >= 1 ? "ko" : r > 1 / 3 ? "moyen" : "ok"],
          ["Élancement λ", fmt(Lf / (d / 4), 0)],
        ]);
      }
      dessine();
    },

    /* ---------- Levier / moment ---------- */
    levier(racine) {
      const { svg, ctrl, res } = cadre(racine, "Levier : équilibre des moments", "Fais glisser la charge et le point d'appui : l'effort pour équilibrer change en direct.");
      svg.setAttribute("viewBox", "0 0 340 170");
      const cP = curseur(ctrl, { nom: "Charge", min: 10, max: 500, val: 200, unite: "N" }, dessine);
      let xa = 120, xc = 60; // appui et charge
      const x0 = 20, x1 = 320, y = 90;
      function dessine() {
        svg.innerHTML = "";
        const P = cP.get(), bc = Math.abs(xa - xc), bf = Math.abs(x1 - xa), F = (P * bc) / Math.max(bf, 1);
        el("rect", { x: x0, y: y - 6, width: x1 - x0, height: 12, rx: 4, fill: "#e8693a" }, svg);
        const ga = el("g", {}, svg);
        el("path", { d: `M${xa} ${y + 6} l-16 28 h32 z`, fill: css("--muted") }, ga);
        el("rect", { x: xa - 24, y: y + 4, width: 48, height: 40, fill: "transparent" }, ga);
        glisser(svg, ga, (p) => { xa = clamp(p.x, x0 + 20, x1 - 30); dessine(); });
        const gc = el("g", {}, svg), hc = 14 + P / 12;
        el("rect", { x: xc - 16, y: y - 6 - hc, width: 32, height: hc, rx: 3, fill: "#3a4fb0" }, gc);
        el("text", { x: xc, y: y - 12 - hc, "font-size": 11, "text-anchor": "middle", fill: css("--ink") }, gc).textContent = P + " N";
        el("rect", { x: xc - 24, y: y - 20 - hc, width: 48, height: hc + 20, fill: "transparent" }, gc);
        glisser(svg, gc, (p) => { xc = clamp(p.x, x0 + 16, xa - 10); dessine(); });
        el("line", { x1: x1 - 4, y1: y - 10 - Math.min(F / 6, 60), x2: x1 - 4, y2: y - 8, stroke: "#d6455d", "stroke-width": 4 }, svg);
        el("path", { d: `M${x1 - 11} ${y - 14} l7 10 l7 -10 z`, fill: "#d6455d" }, svg);
        el("text", { x: x1 - 8, y: y - 16 - Math.min(F / 6, 60), "font-size": 11, "text-anchor": "end", fill: "#d6455d" }, svg).textContent = "F = " + fmt(F, 0) + " N";
        el("text", { x: 170, y: 160, "font-size": 11, "text-anchor": "middle", fill: css("--muted") }, svg).textContent = "Charge × son bras = Effort × son bras";
        resultats(res, [
          ["Bras de la charge", fmt(bc * 5, 0) + " mm"],
          ["Bras de l'effort", fmt(bf * 5, 0) + " mm"],
          ["Effort nécessaire F", fmt(F, 0) + " N"],
          ["Gain mécanique", fmt(P / Math.max(F, 0.01), 2) + " ×"],
          ["Réaction sur l'appui", fmt(P + F, 0) + " N"],
        ]);
      }
      dessine();
    },

    /* ---------- Oscillateur masse-ressort-amortisseur ---------- */
    oscillateur(racine) {
      const { svg, ctrl, res } = cadre(racine, "Masse sur ressort : vibrations et résonance", "Tire la masse vers le bas et lâche-la. Puis fais vibrer le support avec la fréquence d'excitation : près de f0, ça s'emballe.");
      svg.setAttribute("viewBox", "0 0 340 220");
      const cm = curseur(ctrl, { nom: "Masse m", min: 2, max: 20, pas: 0.5, val: 10, unite: "kg", dec: 1 }, () => {});
      const ck = curseur(ctrl, { nom: "Raideur k", min: 500, max: 5000, pas: 100, val: 4000, unite: "N/m" }, () => {});
      const cz = curseur(ctrl, { nom: "Amortissement ξ", min: 0.02, max: 1, pas: 0.01, val: 0.05, dec: 2 }, () => {});
      const cf = curseur(ctrl, { nom: "Fréquence d'excitation (0 = arrêt)", min: 0, max: 6, pas: 0.05, val: 0, unite: "Hz", dec: 2 }, () => {});
      let x = 0, v = 0, t = 0, tient = false, base = 0; // x en mm, vers le bas positif
      const hist = [];
      const ax = 90, yTop = 18, yRepos = 120, ech = 0.5; // px par mm
      const sc = el("g", {}, svg), g = el("g", {}, svg);
      function ressortPath(y0, y1) {
        const n = 10, w = 16; let d = `M${ax} ${y0} L${ax} ${y0 + 8}`;
        for (let i = 0; i < n; i++) d += ` L${ax + (i % 2 ? -w : w)} ${y0 + 8 + ((i + 0.5) * (y1 - y0 - 16)) / n}`;
        return d + ` L${ax} ${y1 - 8} L${ax} ${y1}`;
      }
      function dessine() {
        g.innerHTML = ""; sc.innerHTML = "";
        const yb = yTop + base * ech, ym = clamp(yRepos + (x + base) * ech, yb + 40, 205);
        el("rect", { x: ax - 50, y: yb - 10, width: 100, height: 10, fill: css("--muted") }, g);
        el("path", { d: ressortPath(yb, ym - 22), fill: "none", stroke: "#3a4fb0", "stroke-width": 2.5 }, g);
        const xd = ax + 36; // amortisseur
        el("line", { x1: xd, y1: yb, x2: xd, y2: yb + 30, stroke: css("--ink"), "stroke-width": 2 }, g);
        el("path", { d: `M${xd - 9} ${yb + 30} V${ym - 40} H${xd + 9} V${yb + 30}`, fill: "none", stroke: css("--ink"), "stroke-width": 2 }, g);
        el("line", { x1: xd - 6, y1: ym - 46, x2: xd + 6, y2: ym - 46, stroke: css("--ink"), "stroke-width": 3 }, g);
        el("line", { x1: xd, y1: ym - 46, x2: xd, y2: ym - 22, stroke: css("--ink"), "stroke-width": 2 }, g);
        const gm = el("g", {}, g);
        el("rect", { x: ax - 34, y: ym - 22, width: 68, height: 40, rx: 6, fill: "#e8693a" }, gm);
        el("text", { x: ax, y: ym + 3, "font-size": 12, "text-anchor": "middle", fill: "#fff", "font-weight": 700 }, gm).textContent = fmt(cm.get(), 1) + " kg";
        el("rect", { x: ax - 50, y: ym - 30, width: 100, height: 56, fill: "transparent" }, gm);
        glisser(svg, gm, (p) => { tient = true; x = clamp((p.y - yRepos) / ech - base, -60, 150); v = 0; }, () => { tient = false; });
        // courbe x(t) sur les 4 dernières secondes
        const gx = 170, gw = 160, gy = 110;
        el("line", { x1: gx, y1: gy, x2: gx + gw, y2: gy, stroke: css("--line") }, sc);
        el("text", { x: gx, y: 22, "font-size": 11, fill: css("--muted") }, sc).textContent = "déplacement de la masse";
        if (hist.length > 1) {
          const t1 = hist[hist.length - 1][0];
          const d = hist.map(([tt, xx], k) => (k ? "L" : "M") + (gx + gw - ((t1 - tt) / 4) * gw).toFixed(1) + "," + clamp(gy + xx * ech * 0.8, 30, 205).toFixed(1)).join(" ");
          el("path", { d, fill: "none", stroke: "#e8693a", "stroke-width": 2 }, sc);
        }
        const m = cm.get(), k = ck.get(), z = cz.get(), f = cf.get(), w0 = Math.sqrt(k / m), f0 = w0 / (2 * Math.PI), r = f / f0;
        const A = f ? 1 / Math.sqrt((1 - r * r) ** 2 + (2 * z * r) ** 2) : 0;
        resultats(res, [
          ["Fréquence propre f0", fmt(f0, 2) + " Hz"],
          ["Période", fmt(1 / f0, 2) + " s"],
          ["Rapport r = f / f0", f ? fmt(r, 2) : "—", f && Math.abs(r - 1) < 0.25 ? "ko" : ""],
          ["Amplification", f ? fmt(A, 1) + " ×" : "—", !f ? "" : A > 3 ? "ko" : A > 1 ? "moyen" : "ok"],
          ["Pic à la résonance ≈ 1/(2ξ)", fmt(1 / (2 * z), 1) + " ×"],
          ["Isolation (r > √2)", f ? (r > Math.SQRT2 ? "oui" : "non") : "—", f ? (r > Math.SQRT2 ? "ok" : "ko") : ""],
        ]);
      }
      boucle(racine, (dt) => {
        dt = Math.min(dt, 0.05);
        const m = cm.get(), k = ck.get(), c = 2 * cz.get() * Math.sqrt(k * m), f = cf.get(), n = 20, h = dt / n;
        for (let i = 0; i < n; i++) {
          t += h;
          const yb = f ? 6 * Math.sin(2 * Math.PI * f * t) : 0, vb = f ? 6 * 2 * Math.PI * f * Math.cos(2 * Math.PI * f * t) : 0;
          base = yb;
          if (!tient) { // x : déplacement relatif au support (mm)
            const acc = (-k * x - c * v) / m - (f ? -6 * (2 * Math.PI * f) ** 2 * Math.sin(2 * Math.PI * f * t) : 0);
            v += acc * h; x += v * h;
            if (Math.abs(x) > 400) { x = Math.sign(x) * 400; v = 0; }
            void vb;
          }
        }
        hist.push([t, x + base]); while (hist.length && hist[0][0] < t - 4) hist.shift();
        dessine();
      });
    },

    /* ---------- Régulation PID ---------- */
    pid(racine) {
      const { svg, ctrl, res } = cadre(racine, "Régler un PID", "Bouge Kp, Ki et Kd : la courbe orange suit (ou pas) la consigne en pointillés.");
      svg.setAttribute("viewBox", "0 0 340 200");
      const cp = curseur(ctrl, { nom: "Kp (proportionnel)", min: 0, max: 10, pas: 0.1, val: 2, dec: 1 }, calcule);
      const ci = curseur(ctrl, { nom: "Ki (intégral)", min: 0, max: 5, pas: 0.05, val: 0, dec: 2 }, calcule);
      const cd = curseur(ctrl, { nom: "Kd (dérivé)", min: 0, max: 3, pas: 0.05, val: 0, dec: 2 }, calcule);
      const T = 12, gx = 30, gw = 300, gy = 170, gh = 110;
      const X = (t) => gx + (t / T) * gw, Y = (y) => gy - y * gh;
      let pts = [], anim = 0;
      function calcule() {
        const Kp = cp.get(), Ki = ci.get(), Kd = cd.get(), dt = 0.005;
        // système : trois premiers ordres en série (constantes 1 s, 0,5 s, 0,25 s)
        let a = 0, b = 0, y = 0, I = 0, ePrev = 0;
        pts = [];
        for (let t = 0; t <= T; t += dt) {
          const sp = t >= 0.5 ? 1 : 0, e = sp - y;
          I += e * dt; const D = (e - ePrev) / dt; ePrev = e;
          const u = clamp(Kp * e + Ki * I + Kd * D, -20, 20);
          a += ((u - a) / 1) * dt; b += ((a - b) / 0.5) * dt; y += ((b - y) / 0.25) * dt;
          if (Math.round(t / dt) % 10 === 0) pts.push([t, y]);
        }
        anim = 0;
        const fin = pts[pts.length - 1][1], max = Math.max(...pts.map((p) => p[1]));
        let tr = null; for (let k = pts.length - 1; k >= 0; k--) if (Math.abs(pts[k][1] - 1) > 0.05) { tr = k === pts.length - 1 ? null : pts[k + 1][0] - 0.5; break; }
        const instable = !isFinite(fin) || Math.abs(fin) > 3 || pts.slice(-100).some((p) => Math.abs(p[1] - fin) > 0.2) && Math.abs(fin - 1) > 0.05;
        const dep = Math.max(0, (max - 1) * 100), err = (1 - fin) * 100;
        resultats(res, [
          ["Dépassement", instable ? "—" : fmt(dep, 0) + " %", instable ? "ko" : dep > 20 ? "ko" : dep > 10 ? "moyen" : "ok"],
          ["Temps de réponse à 5 %", tr == null ? "jamais" : fmt(tr, 1) + " s", tr == null ? "ko" : tr < 3 ? "ok" : "moyen"],
          ["Erreur finale", instable ? "—" : fmt(err, 1) + " %", instable ? "ko" : Math.abs(err) < 2 ? "ok" : "moyen"],
          ["Verdict", instable ? "instable : ça oscille" : Math.abs(err) >= 2 ? "erreur statique : ajoute Ki" : dep > 20 ? "trop nerveux" : tr != null && tr < 3 ? "bon réglage" : "un peu lent", instable ? "ko" : Math.abs(err) >= 2 || dep > 20 ? "moyen" : "ok"],
        ]);
      }
      function dessine() {
        svg.innerHTML = "";
        for (const yy of [0, 0.5, 1, 1.5]) { el("line", { x1: gx, y1: Y(yy), x2: gx + gw, y2: Y(yy), stroke: css("--line") }, svg); el("text", { x: gx - 4, y: Y(yy) + 4, "font-size": 10, fill: css("--muted"), "text-anchor": "end" }, svg).textContent = String(yy).replace(".", ","); }
        el("path", { d: `M${X(0)} ${Y(0)} H${X(0.5)} V${Y(1)} H${X(T)}`, fill: "none", stroke: css("--ink"), "stroke-dasharray": "5 4", "stroke-width": 1.5 }, svg);
        const n = Math.max(2, Math.floor(pts.length * anim));
        el("path", { d: pts.slice(0, n).map((p, k) => (k ? "L" : "M") + X(p[0]).toFixed(1) + "," + clamp(Y(p[1]), 8, 196).toFixed(1)).join(" "), fill: "none", stroke: "#e8693a", "stroke-width": 2.5 }, svg);
        el("text", { x: gx + gw, y: 196, "font-size": 10, fill: css("--muted"), "text-anchor": "end" }, svg).textContent = "temps (12 s)";
        el("text", { x: gx + 6, y: 16, "font-size": 11, fill: css("--muted") }, svg).textContent = "consigne (pointillés) et mesure (orange)";
      }
      calcule();
      boucle(racine, (dt) => { if (anim < 1) { anim = Math.min(1, anim + dt / 1.2); dessine(); } });
    },

    /* ---------- Aile : portance et décrochage ---------- */
    aile(racine) {
      const { svg, ctrl, res } = cadre(racine, "Aile d'avion : portance et décrochage", "Augmente l'incidence pour porter plus… jusqu'au décrochage. Joue aussi sur la vitesse.");
      svg.setAttribute("viewBox", "0 0 340 190");
      const ca = curseur(ctrl, { nom: "Incidence α", min: -4, max: 22, pas: 0.5, val: 5, unite: "°", dec: 1 }, () => {});
      const cv = curseur(ctrl, { nom: "Vitesse", min: 60, max: 300, pas: 5, val: 180, unite: "km/h" }, () => {});
      const S = 16, rho = 1.225;
      let ph = 0;
      function coeffs(a) {
        if (a <= 14) { const cz = 0.25 + 0.1 * a; return [cz, 0.025 + 0.045 * cz * cz, false]; }
        const cz = Math.max(0.7, 1.65 - 0.12 * (a - 14)); return [cz, 0.15 + 0.03 * (a - 14), true];
      }
      function dessine() {
        svg.innerHTML = "";
        const a = ca.get(), V = cv.get() / 3.6, [cz, cx, dec] = coeffs(a), q = 0.5 * rho * V * V * S, L = q * cz, D = q * cx;
        const cxp = 160, cyp = 100;
        // filets d'air qui défilent
        for (let k = 0; k < 6; k++) {
          const y = 30 + k * 28, haut = y < cyp;
          let d = "";
          for (let i = 0; i <= 40; i++) {
            const xx = i * 8.5, dx = xx - cxp, bosse = Math.exp(-(dx * dx) / 4000) * (haut ? -12 - a * 0.8 : 6 + a * 0.3) * (1 - Math.abs(y - cyp) / 120);
            let yy = y + bosse;
            if (dec && haut && xx > cxp - 10) yy += Math.sin(xx / 9 + ph * 8 + k) * (xx - cxp + 10) * 0.12;
            d += (i ? " L" : "M") + xx.toFixed(1) + "," + yy.toFixed(1);
          }
          el("path", { d, fill: "none", stroke: dec && haut ? "#d6455d" : "#9fb0e8", "stroke-width": 1.4, "stroke-dasharray": "10 8", "stroke-dashoffset": (-ph * 60 * (haut ? 1.3 : 1)).toFixed(1) }, svg);
        }
        const gAile = el("g", { transform: `rotate(${-a} ${cxp} ${cyp})` }, svg);
        el("path", { d: `M${cxp - 70} ${cyp} C${cxp - 60} ${cyp - 22} ${cxp + 10} ${cyp - 24} ${cxp + 80} ${cyp + 2} C${cxp + 10} ${cyp + 6} ${cxp - 50} ${cyp + 10} ${cxp - 70} ${cyp} Z`, fill: "#3a4fb0", stroke: "#2b3a8a", "stroke-width": 1.5 }, gAile);
        const lf = clamp(L / 600, 6, 80), lx = clamp(D / 120, 4, 90);
        el("line", { x1: cxp - 10, y1: cyp - 8, x2: cxp - 10, y2: cyp - 8 - lf, stroke: "#2f8f6b", "stroke-width": 4 }, svg);
        el("path", { d: `M${cxp - 17} ${cyp - 4 - lf} l7 -10 l7 10z`, fill: "#2f8f6b" }, svg);
        el("line", { x1: cxp + 10, y1: cyp, x2: cxp + 10 + lx, y2: cyp, stroke: "#d6455d", "stroke-width": 4 }, svg);
        el("path", { d: `M${cxp + 6 + lx} ${cyp - 7} l10 7 l-10 7z`, fill: "#d6455d" }, svg);
        if (dec) el("text", { x: 170, y: 184, "font-size": 13, "font-weight": 700, fill: "#d6455d", "text-anchor": "middle" }, svg).textContent = "DÉCROCHAGE : l'air se décolle du dessus";
        resultats(res, [
          ["Portance", fmt(L / 1000, 1) + " kN", dec ? "ko" : ""],
          ["Masse portée", fmt(L / 9.81, 0) + " kg"],
          ["Traînée", fmt(D, 0) + " N"],
          ["Finesse Cz/Cx", fmt(cz / cx, 1), dec ? "ko" : cz / cx > 12 ? "ok" : "moyen"],
          ["Cz", fmt(cz, 2)],
          ["Aile", "16 m², niveau de la mer"],
        ]);
      }
      boucle(racine, (dt) => { ph += dt; dessine(); });
    },

    /* ---------- Impression 3D : couches, surplomb, remplissage ---------- */
    impression(racine) {
      const { svg, ctrl, res } = cadre(racine, "Impression 3D : couche par couche", "Change la hauteur de couche, l'angle du surplomb et le remplissage : regarde l'escalier, les supports et le temps.");
      svg.setAttribute("viewBox", "0 0 340 220");
      const ch = curseur(ctrl, { nom: "Hauteur de couche", min: 0.08, max: 0.32, pas: 0.04, val: 0.2, unite: "mm", dec: 2 }, () => { prog = 0; });
      const ca = curseur(ctrl, { nom: "Angle du surplomb (depuis la verticale)", min: 0, max: 65, pas: 1, val: 35, unite: "°" }, () => {});
      const cf = curseur(ctrl, { nom: "Remplissage", min: 5, max: 100, pas: 5, val: 20, unite: "%" }, () => {});
      const sol = 196, H = 90, xg = 40, xb = 80; // pièce : 40 mm de haut, 90 px
      let prog = 0, ph = 0;
      function dessine() {
        svg.innerHTML = "";
        const h = ch.get(), a = (ca.get() * Math.PI) / 180, fill = cf.get() / 100, sup = ca.get() > 45;
        const pas = h * 22, n = Math.ceil(H / pas), xTop = xb + H * Math.tan(a), faites = Math.min(n, Math.floor(prog * n));
        el("rect", { x: 10, y: sol, width: 320, height: 8, rx: 2, fill: css("--muted") }, svg);
        const defs = el("defs", {}, svg), cp = el("clipPath", { id: "cp-imp" + racine.dataset.b }, defs);
        el("rect", { x: xg + 5, y: 0, width: 400, height: 400 }, cp);
        for (let i = 0; i < faites; i++) {
          const y1 = sol - i * pas, y0 = Math.max(sol - H, y1 - pas), xr = xb + (sol - y0) * Math.tan(a) - (sol - y0 - (sol - y1)) * 0, xr0 = xb + (sol - y1) * Math.tan(a);
          // chaque couche s'arrête là où la couche du dessous lui permet : on voit l'escalier
          el("rect", { x: xg, y: y0, width: xr0 + (xr - xr0) * 0 - xg, height: y1 - y0 - 0.6, fill: "#e8693a", opacity: 0.92 }, svg);
          if (sup) el("rect", { x: xr0 + 2, y: y0, width: Math.max(0, xTop - xr0 - 2), height: y1 - y0 - 0.6, fill: "url(#hach" + racine.dataset.b + ")" }, svg);
        }
        const pat = el("pattern", { id: "hach" + racine.dataset.b, width: 6, height: 6, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, defs);
        el("rect", { width: 6, height: 6, fill: css("--line") }, pat); el("line", { x1: 0, y1: 0, x2: 0, y2: 6, stroke: css("--muted"), "stroke-width": 1.2 }, pat);
        // contour final de la pièce
        el("path", { d: `M${xg} ${sol} V${sol - H} H${xTop} L${xb} ${sol} Z`, fill: "none", stroke: css("--ink"), "stroke-dasharray": "3 3", "stroke-width": 1 }, svg);
        // coupe du remplissage
        const cx = 268, cy = 30, cw = 60, chh = 40, d = clamp(6 / fill, 4, 60);
        const gi = el("g", {}, svg);
        el("rect", { x: cx, y: cy, width: cw, height: chh, fill: css("--card"), stroke: "#e8693a", "stroke-width": 4 }, gi);
        let lignes = "";
        for (let t = -chh; t < cw; t += d) lignes += `M${cx + t} ${cy + chh} l${chh} ${-chh} M${cx + t} ${cy} l${chh} ${chh} `;
        const cpi = el("clipPath", { id: "ci" + racine.dataset.b }, defs); el("rect", { x: cx + 2, y: cy + 2, width: cw - 4, height: chh - 4 }, cpi);
        el("path", { d: lignes, stroke: "#e8693a", "stroke-width": 1.5, fill: "none", "clip-path": `url(#ci${racine.dataset.b})` }, gi);
        el("text", { x: cx + cw / 2, y: cy - 8, "font-size": 10.5, "text-anchor": "middle", fill: css("--muted") }, gi).textContent = "remplissage";
        // buse
        if (faites < n) {
          const yb = sol - faites * pas - pas, xr = xb + (sol - yb - pas) * Math.tan(a), xn = xg + ((Math.sin(ph * 3) + 1) / 2) * ((sup ? xTop : xr) - xg);
          el("path", { d: `M${xn - 7} ${yb - 22} h14 v10 l-5 10 h-4 l-5 -10 z`, fill: "#3a4fb0" }, svg);
        } else el("text", { x: 14, y: 44, "font-size": 12, "font-weight": 700, fill: "#2f8f6b" }, svg).textContent = "Pièce terminée";
        if (sup) el("text", { x: xTop - 4, y: sol - 6, "font-size": 10.5, "text-anchor": "end", fill: css("--ink") }, svg).textContent = "supports";
        el("text", { x: 14, y: 22, "font-size": 10.5, fill: css("--muted") }, svg).textContent = "couches dessinées plus épaisses que nature";
        // calculs : pièce de 40 mm de haut, 6 cm³ de murs, 20 cm³ d'intérieur
        const vol = 6000 + 20000 * fill + (sup ? 2500 : 0), debit = 27 * h, min = vol / debit / 60 + (40 / h) * 0.05;
        const res3 = 0.35 + 0.65 * Math.min(1, fill / 0.6);
        resultats(res, [
          ["Nombre de couches", fmt(40 / h, 0)],
          ["Marche d'escalier visible", fmt(h * Math.tan(a), 2) + " mm", h * Math.tan(a) > 0.25 ? "moyen" : "ok"],
          ["Supports", sup ? "oui (plus de 45°)" : "non", sup ? "ko" : "ok"],
          ["Temps estimé", min >= 60 ? Math.floor(min / 60) + " h " + String(Math.round(min % 60)).padStart(2, "0") : fmt(min, 0) + " min"],
          ["Plastique (PLA)", fmt((vol / 1000) * 1.24, 0) + " g"],
          ["Résistance (indicative)", res3 > 0.85 ? "forte" : res3 > 0.55 ? "moyenne" : "faible", res3 > 0.85 ? "ok" : res3 > 0.55 ? "moyen" : "ko"],
        ]);
      }
      boucle(racine, (dt) => { ph += dt; prog += dt / 7; if (prog > 1.25) prog = 0; dessine(); });
    },
    /* ---------- Ajustement : jeu, serrage ou incertain ---------- */
    ajustement(racine) {
      const { svg, ctrl, res } = cadre(racine, "Calculateur d'ajustement", "Choisis un ajustement ISO (ex. H7/g6) et un diamètre, ou tape toi-même les cotes mini et maxi de l'alésage et de l'arbre.");
      svg.setAttribute("viewBox", "0 0 340 200");
      // ISO 286 : 13 tranches de diamètre jusqu'à 500 mm, valeurs en µm
      const TR = [3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500];
      const IT = {
        5: [4, 5, 6, 8, 9, 11, 13, 15, 18, 20, 23, 25, 27],
        6: [6, 8, 9, 11, 13, 16, 19, 22, 25, 29, 32, 36, 40],
        7: [10, 12, 15, 18, 21, 25, 30, 35, 40, 46, 52, 57, 63],
        8: [14, 18, 22, 27, 33, 39, 46, 54, 63, 72, 81, 89, 97],
        9: [25, 30, 36, 43, 52, 62, 74, 87, 100, 115, 130, 140, 155],
        11: [60, 75, 90, 110, 130, 160, 190, 220, 250, 290, 320, 360, 400],
      };
      const ES_ARBRE = { // écart supérieur des arbres a..h
        d: [-20, -30, -40, -50, -65, -80, -100, -120, -145, -170, -190, -210, -230],
        e: [-14, -20, -25, -32, -40, -50, -60, -72, -85, -100, -110, -125, -135],
        f: [-6, -10, -13, -16, -20, -25, -30, -36, -43, -50, -56, -62, -68],
        g: [-2, -4, -5, -6, -7, -9, -10, -12, -14, -15, -17, -18, -20],
        h: Array(13).fill(0),
      };
      const EI_ARBRE = { // écart inférieur des arbres k..p
        k: [0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 4, 5],
        m: [2, 4, 6, 7, 8, 9, 11, 13, 15, 17, 20, 21, 23],
        n: [4, 8, 10, 12, 15, 17, 20, 23, 27, 31, 34, 37, 40],
        p: [6, 12, 15, 18, 22, 26, 32, 37, 43, 50, 56, 62, 68],
      };
      const DELTA = { 6: [0, 3, 3, 3, 4, 5, 6, 7, 7, 9, 9, 11, 13], 7: [0, 4, 6, 7, 8, 9, 11, 13, 15, 17, 20, 21, 23], 8: [0, 6, 7, 9, 12, 14, 16, 19, 23, 26, 29, 32, 34] };
      const tranche = (d) => TR.findIndex((x) => d <= x);
      function arbre(cl, i) { // renvoie [ei, es] en µm
        const l = cl.replace(/\d+/, ""), q = +cl.match(/\d+/)[0], t = IT[q][i];
        if (l === "js") return [-t / 2, t / 2];
        if (ES_ARBRE[l]) return [ES_ARBRE[l][i] - t, ES_ARBRE[l][i]];
        return [EI_ARBRE[l][i], EI_ARBRE[l][i] + t];
      }
      function alesage(cl, i) { // renvoie [EI, ES] en µm
        const l = cl.replace(/\d+/, "").toLowerCase(), q = +cl.match(/\d+/)[0], t = IT[q][i];
        if (l === "js") return [-t / 2, t / 2];
        if (ES_ARBRE[l]) return [-ES_ARBRE[l][i], -ES_ARBRE[l][i] + t]; // F, G, H : symétriques des arbres f, g, h
        const ES = -EI_ARBRE[l][i] + DELTA[q][i]; // K, M, N, P (qualités 6 à 8)
        return [ES - t, ES];
      }
      const AJ = [
        ["H7/g6", "glissant juste (guidage précis)"], ["H7/f7", "tournant (palier lisse)"], ["H8/e8", "tournant large"], ["H11/d11", "très libre (pièces brutes)"],
        ["H7/h6", "glissant (centrage démontable)"], ["H8/h7", "glissant, moins précis"], ["H7/js6", "incertain, montage au maillet"], ["H7/k6", "incertain (moyeu claveté, roulement)"],
        ["H7/m6", "incertain serré (roulement, goupille)"], ["H7/n6", "incertain très serré (presse)"], ["H7/p6", "serré (frettage léger)"],
        ["G7/h6", "glissant (système arbre normal)"], ["F7/h6", "tournant (système arbre normal)"], ["K7/h6", "incertain (système arbre normal)"], ["N7/h6", "incertain serré (système arbre normal)"], ["P7/h6", "serré (système arbre normal)"],
      ];
      const cMode = choix(ctrl, "Saisie", ["Ajustement ISO", "Cotes mini et maxi à la main"], maj);
      const zIso = document.createElement("div"); zIso.className = "simu-ctrl"; zIso.style.marginTop = "0";
      const zMain = document.createElement("div"); zMain.className = "simu-ctrl"; zMain.style.marginTop = "0";
      ctrl.append(zIso, zMain);
      const cD = curseur(zIso, { nom: "Diamètre nominal", min: 2, max: 200, pas: 1, val: 25, unite: "mm" }, maj);
      const cA = choix(zIso, "Ajustement", AJ.map(([a, s]) => `${a} · ${s}`), maj);
      for (const s of ctrl.querySelectorAll("select")) { s.style.gridColumn = "1 / -1"; s.style.gridRow = "2"; s.style.width = "100%"; }
      const champs = {};
      const champ = (cle, nom, val) => {
        const d = document.createElement("label"); d.className = "simu-c";
        d.innerHTML = `<span class="n">${nom}</span><input class="in" type="text" inputmode="decimal" value="${val}" style="width:7.5em;padding:6px 10px;font-size:15px;border-radius:10px;text-align:right">`;
        const i = d.querySelector("input"); i.addEventListener("input", maj); zMain.append(d); champs[cle] = i;
      };
      champ("Amin", "Alésage mini (mm)", "25,000"); champ("Amax", "Alésage maxi (mm)", "25,021");
      champ("Bmin", "Arbre mini (mm)", "24,980"); champ("Bmax", "Arbre maxi (mm)", "24,993");
      const lit = (k) => parseFloat(String(champs[k].value).replace(",", ".").replace(/\s/g, ""));
      function maj() {
        const iso = cMode.get() === 0;
        zIso.style.display = iso ? "" : "none"; zMain.style.display = iso ? "none" : "";
        let nom, Amin, Amax, Bmin, Bmax, titreA = "Alésage", titreB = "Arbre";
        if (iso) {
          const d = cD.get(), i = tranche(d), [ha, ar] = AJ[cA.get()][0].split("/");
          const [EI, ES] = alesage(ha, i), [ei, es] = arbre(ar, i);
          nom = d; Amin = d + EI / 1000; Amax = d + ES / 1000; Bmin = d + ei / 1000; Bmax = d + es / 1000;
          titreA = `Alésage Ø${d} ${ha}`; titreB = `Arbre Ø${d} ${ar}`;
        } else {
          Amin = lit("Amin"); Amax = lit("Amax"); Bmin = lit("Bmin"); Bmax = lit("Bmax");
          if (![Amin, Amax, Bmin, Bmax].every(isFinite)) { svg.innerHTML = ""; resultats(res, [["Saisie", "tape les 4 cotes", "moyen"]]); return; }
          if (Amin > Amax) [Amin, Amax] = [Amax, Amin];
          if (Bmin > Bmax) [Bmin, Bmax] = [Bmax, Bmin];
          nom = Math.round((Amin + Bmax) / 2 * 1000) / 1000;
        }
        const Jmax = Amax - Bmin, Jmin = Amin - Bmax; // en mm
        const type = Jmin >= 0 ? "jeu" : Jmax <= 0 ? "serrage" : "incertain";
        dessine(nom, Amin, Amax, Bmin, Bmax, titreA, titreB, type);
        const um = (x) => (x >= 0 ? "+" : "−") + fmt(Math.abs(x) * 1000, 0) + " µm";
        const mm = (x) => fmt(x, 3) + " mm";
        resultats(res, [
          ["Type d'ajustement", type === "jeu" ? "Avec JEU" : type === "serrage" ? "Avec SERRAGE" : "INCERTAIN", type === "jeu" ? "ok" : type === "serrage" ? "ko" : "moyen"],
          ["Montage", type === "jeu" ? "à la main, ça glisse" : type === "serrage" ? "à la presse ou à chaud" : "au maillet, jeu ou serrage"],
          ["Jeu maxi = Amax − Bmin", um(Jmax)],
          ["Jeu mini = Amin − Bmax", um(Jmin)],
          ["Alésage", mm(Amin) + " à " + mm(Amax)],
          ["Arbre", mm(Bmin) + " à " + mm(Bmax)],
          ["Tolérance alésage", fmt((Amax - Amin) * 1000, 0) + " µm"],
          ["Tolérance de l'ajustement", fmt((Jmax - Jmin) * 1000, 0) + " µm"],
        ]);
      }
      function dessine(nom, Amin, Amax, Bmin, Bmax, tA, tB, type) {
        svg.innerHTML = "";
        const v = [Amin, Amax, Bmin, Bmax].map((x) => (x - nom) * 1000); // écarts en µm
        const hi = Math.max(5, ...v), lo = Math.min(-5, ...v), y0 = 30, y1 = 160;
        const Y = (u) => y1 - ((u - lo) / (hi - lo)) * (y1 - y0);
        el("line", { x1: 20, y1: Y(0), x2: 330, y2: Y(0), stroke: css("--ink"), "stroke-width": 1.5 }, svg);
        el("text", { x: 22, y: Y(0) - 5, "font-size": 10.5, fill: css("--muted") }, svg).textContent = "Ø " + fmt(nom, 3).replace(/,?0+$/, "");
        const zone = (x, a, b, c, t, gauche) => {
          const ya = Y(Math.max(a, b)), yb = Y(Math.min(a, b));
          el("rect", { x, y: ya, width: 70, height: Math.max(2, yb - ya), fill: c, "fill-opacity": 0.25, stroke: c, "stroke-width": 2, rx: 3 }, svg);
          el("text", { x: x + 35, y: 192, "font-size": 11, fill: c, "text-anchor": "middle", "font-weight": 700 }, svg).textContent = t;
          const tx = gauche ? x - 4 : x + 74, an = gauche ? "end" : "start";
          el("text", { x: tx, y: ya + 4, "font-size": 10, fill: c, "text-anchor": an }, svg).textContent = (Math.max(a, b) >= 0 ? "+" : "") + fmt(Math.max(a, b), 0);
          el("text", { x: tx, y: yb + 4, "font-size": 10, fill: c, "text-anchor": an }, svg).textContent = (Math.min(a, b) >= 0 ? "+" : "") + fmt(Math.min(a, b), 0);
        };
        zone(70, v[0], v[1], "#3a4fb0", tA, true);
        zone(220, v[2], v[3], "#d6455d", tB, false);
        // jeu mini et jeu maxi : flèches entre les zones
        const fl = (x, a, b, c, t) => { el("line", { x1: x, y1: Y(a), x2: x, y2: Y(b), stroke: c, "stroke-width": 1.5, "stroke-dasharray": "3 2" }, svg); el("text", { x: x, y: Math.min(Y(a), Y(b)) - 3, "font-size": 9.5, fill: c, "text-anchor": "middle" }, svg).textContent = t; };
        fl(165, v[1], v[2], css("--muted"), "Jmax");
        fl(195, v[0], v[3], css("--muted"), "Jmin");
        el("text", { x: 330, y: 16, "font-size": 12, "text-anchor": "end", "font-weight": 700, fill: type === "jeu" ? "#2f8f6b" : type === "serrage" ? "#b0382c" : "#c8902b" }, svg).textContent = type === "jeu" ? "JEU" : type === "serrage" ? "SERRAGE" : "INCERTAIN";
        el("text", { x: 20, y: 16, "font-size": 10.5, fill: css("--muted") }, svg).textContent = "écarts en µm";
      }
      maj();
    },

    /* ---------- Chaîne de cotes ---------- */
    chaine(racine) {
      const { svg, ctrl, res } = cadre(racine, "Chaîne de cotes : le jeu J = A − B − C", "Un carter de longueur A reçoit deux bagues B et C. Règle les cotes et leurs tolérances : le jeu doit rester entre 0,1 et 0,5 mm.");
      svg.setAttribute("viewBox", "0 0 340 170");
      const cA = curseur(ctrl, { nom: "A (carter)", min: 40, max: 41, pas: 0.05, val: 40.3, unite: "mm", dec: 2 }, dessine);
      const tA = curseur(ctrl, { nom: "Tolérance de A (±)", min: 0, max: 0.2, pas: 0.01, val: 0.1, unite: "mm", dec: 2 }, dessine);
      const cB = curseur(ctrl, { nom: "B (bague 1)", min: 19, max: 21, pas: 0.05, val: 20, unite: "mm", dec: 2 }, dessine);
      const tB = curseur(ctrl, { nom: "Tolérance de B (±)", min: 0, max: 0.2, pas: 0.01, val: 0.05, unite: "mm", dec: 2 }, dessine);
      const cC = curseur(ctrl, { nom: "C (bague 2)", min: 19, max: 21, pas: 0.05, val: 20, unite: "mm", dec: 2 }, dessine);
      const tC = curseur(ctrl, { nom: "Tolérance de C (±)", min: 0, max: 0.2, pas: 0.01, val: 0.05, unite: "mm", dec: 2 }, dessine);
      function dessine() {
        svg.innerHTML = "";
        const A = cA.get(), B = cB.get(), C = cC.get(), a = tA.get(), b = tB.get(), c = tC.get();
        const Jn = A - B - C, Jmax = A + a - (B - b) - (C - c), Jmin = A - a - (B + b) - (C + c);
        const ok = Jmin >= 0.1 - 1e-9 && Jmax <= 0.5 + 1e-9, mord = Jmin < 0;
        const x0 = 30, s = 6.2, K = 60; // px par mm ; le jeu est amplifié (K px par mm) pour être visible
        const X = (mm) => x0 + mm * s;
        const xA = X(B + C) + Jn * K; // paroi droite du carter (jeu amplifié)
        // carter en U
        el("path", { d: `M${X(0) - 10} 40 V100 H${xA + 10} V40 H${xA} V90 H${X(0)} V40 Z`, fill: css("--accent-soft"), stroke: css("--ink"), "stroke-width": 1.5 }, svg);
        el("rect", { x: X(0), y: 50, width: B * s, height: 40, fill: "#3a4fb0", "fill-opacity": 0.25, stroke: "#3a4fb0", "stroke-width": 2 }, svg);
        el("rect", { x: X(B), y: 50, width: C * s, height: 40, fill: "#d6455d", "fill-opacity": 0.25, stroke: "#d6455d", "stroke-width": 2 }, svg);
        el("text", { x: X(B / 2), y: 75, "font-size": 12, "text-anchor": "middle", fill: "#3a4fb0", "font-weight": 700 }, svg).textContent = "B";
        el("text", { x: X(B + C / 2), y: 75, "font-size": 12, "text-anchor": "middle", fill: "#d6455d", "font-weight": 700 }, svg).textContent = "C";
        // vecteurs-cotes
        const vec = (xa, xb, y, t, coul) => { el("line", { x1: xa, y1: y, x2: xb, y2: y, stroke: coul, "stroke-width": 2 }, svg); const d = xb > xa ? -1 : 1; el("path", { d: `M${xb} ${y} l${d * 7} -4 v8 z`, fill: coul }, svg); el("text", { x: (xa + xb) / 2, y: y - 4, "font-size": 11, "text-anchor": "middle", fill: coul }, svg).textContent = t; };
        vec(X(0), xA, 125, "A", css("--ink"));
        const cj = ok ? "#2f8f6b" : "#b0382c";
        el("line", { x1: X(B + C), y1: 28, x2: xA, y2: 28, stroke: cj, "stroke-width": 2 }, svg);
        for (const x of [X(B + C), xA]) el("line", { x1: x, y1: 22, x2: x, y2: 48, stroke: cj, "stroke-width": 1 }, svg);
        vec(X(0), X(B), 145, "B", "#3a4fb0"); vec(X(B), X(B + C), 145, "C", "#d6455d");
        el("text", { x: (X(B + C) + xA) / 2, y: 20, "font-size": 11, fill: cj, "font-weight": 700, "text-anchor": "middle" }, svg).textContent = "J (amplifié)";
        el("text", { x: 10, y: 165, "font-size": 10.5, fill: css("--muted") }, svg).textContent = "Jmax = Amax − Bmin − Cmin   ·   Jmin = Amin − Bmax − Cmax";
        resultats(res, [
          ["Jeu nominal", fmt(Jn, 2) + " mm"],
          ["Exigence", "0,10 à 0,50 mm"],
          ["Jeu maxi", fmt(Jmax, 2) + " mm", Jmax > 0.5 + 1e-9 ? "ko" : "ok"],
          ["Jeu mini", fmt(Jmin, 2) + " mm", Jmin < 0.1 - 1e-9 ? "ko" : "ok"],
          ["IT(J) = IT(A) + IT(B) + IT(C)", fmt(Jmax - Jmin, 2) + " mm", (Jmax - Jmin) > 0.4 + 1e-9 ? "ko" : "ok"],
          ["Verdict", ok ? "condition respectée" : mord ? "ça ne rentre pas toujours" : "hors exigence", ok ? "ok" : "ko"],
        ]);
      }
      dessine();
    },

    /* ---------- Cercle trigonométrique ---------- */
    trigo(racine) {
      const { svg, ctrl, res } = cadre(racine, "Cercle trigonométrique", "Fais tourner le point rouge sur le cercle : cos est l'ombre sur l'axe horizontal, sin sur l'axe vertical.");
      svg.setAttribute("viewBox", "0 0 340 230");
      let a = Math.PI / 6;
      const cx = 115, cy = 115, R = 90;
      const cA = curseur(ctrl, { nom: "Angle", min: 0, max: 360, pas: 1, val: 30, unite: "°" }, () => { a = (cA.get() * Math.PI) / 180; dessine(); });
      function dessine() {
        svg.innerHTML = "";
        const ink = css("--ink"), mu = css("--muted"), c = Math.cos(a), s = Math.sin(a), px = cx + R * c, py = cy - R * s;
        el("line", { x1: cx - R - 14, y1: cy, x2: cx + R + 14, y2: cy, stroke: mu }, svg);
        el("line", { x1: cx, y1: cy + R + 14, x2: cx, y2: cy - R - 14, stroke: mu }, svg);
        el("circle", { cx, cy, r: R, fill: "none", stroke: ink, "stroke-width": 1.5 }, svg);
        const deg = ((a * 180) / Math.PI) % 360, grand = deg > 180 ? 1 : 0;
        if (deg > 0.5) el("path", { d: `M${cx + 24} ${cy} A24 24 0 ${grand} 0 ${cx + 24 * c} ${cy - 24 * s}`, fill: "none", stroke: "#8a5cc2", "stroke-width": 2 }, svg);
        el("line", { x1: cx, y1: cy, x2: px, y2: py, stroke: ink, "stroke-width": 2 }, svg);
        el("line", { x1: cx, y1: cy, x2: px, y2: cy, stroke: "#3a4fb0", "stroke-width": 4 }, svg);
        el("line", { x1: px, y1: cy, x2: px, y2: py, stroke: "#2f8f6b", "stroke-width": 4 }, svg);
        el("text", { x: cx + (R * c) / 2, y: cy + (s >= 0 ? 16 : -8), "font-size": 11, "text-anchor": "middle", fill: "#3a4fb0" }, svg).textContent = "cos";
        el("text", { x: px + (c >= 0 ? 6 : -6), y: cy - (R * s) / 2 + 4, "font-size": 11, "text-anchor": c >= 0 ? "start" : "end", fill: "#2f8f6b" }, svg).textContent = "sin";
        const g = el("g", {}, svg);
        el("circle", { cx: px, cy: py, r: 8, fill: "#d6455d" }, g);
        el("circle", { cx: px, cy: py, r: 20, fill: "transparent" }, g);
        glisser(svg, g, (p) => { a = Math.atan2(cy - p.y, p.x - cx); if (a < 0) a += 2 * Math.PI; cA.set(Math.round((a * 180) / Math.PI)); dessine(); });
        // la sinusoïde déroulée à droite
        const x0 = 225, w = 105, sx = (t) => x0 + (t / (2 * Math.PI)) * w;
        el("line", { x1: x0, y1: cy, x2: x0 + w, y2: cy, stroke: mu }, svg);
        let d = ""; for (let k = 0; k <= 60; k++) { const t = (k / 60) * 2 * Math.PI; d += (k ? "L" : "M") + sx(t).toFixed(1) + " " + (cy - R * Math.sin(t)).toFixed(1); }
        el("path", { d, fill: "none", stroke: "#2f8f6b", "stroke-width": 1.5, opacity: 0.6 }, svg);
        el("line", { x1: px, y1: py, x2: sx(a), y2: py, stroke: "#2f8f6b", "stroke-dasharray": "3 3" }, svg);
        el("circle", { cx: sx(a), cy: py, r: 4, fill: "#2f8f6b" }, svg);
        el("text", { x: x0 + w, y: cy + 14, "font-size": 10, "text-anchor": "end", fill: mu }, svg).textContent = "2π";
        resultats(res, [
          ["Angle", fmt(deg, 0) + " ° = " + fmt(a, 3) + " rad"],
          ["cos", fmt(c, 3)],
          ["sin", fmt(s, 3)],
          ["tan", Math.abs(c) < 1e-3 ? "infinie" : fmt(s / c, 3)],
          ["cos² + sin²", fmt(c * c + s * s, 3)],
        ]);
      }
      dessine();
    },

    /* ---------- Dérivée = pente de la tangente ---------- */
    derivee(racine) {
      const { svg, ctrl, res } = cadre(racine, "Dérivée : la pente de la tangente", "Fais glisser le point sur la courbe : la tangente suit, et sa pente est la dérivée.");
      svg.setAttribute("viewBox", "0 0 340 220");
      const F = [
        { nom: "x²", f: (x) => x * x, d: (x) => 2 * x, a: -2.5, b: 2.5, lo: -1, hi: 6.5, fp: "2x" },
        { nom: "x³ − 3x", f: (x) => x ** 3 - 3 * x, d: (x) => 3 * x * x - 3, a: -2.3, b: 2.3, lo: -5, hi: 5, fp: "3x² − 3" },
        { nom: "sin x", f: Math.sin, d: Math.cos, a: 0, b: 2 * Math.PI, lo: -1.4, hi: 1.4, fp: "cos x" },
        { nom: "eˣ", f: Math.exp, d: Math.exp, a: -2, b: 2, lo: -0.5, hi: 7.5, fp: "eˣ" },
      ];
      const cF = choix(ctrl, "Fonction", F.map((o) => "f(x) = " + o.nom), () => { x = (F[cF.get()].a + F[cF.get()].b) / 2 + 0.6; dessine(); });
      let x = 1;
      const X0 = 30, X1 = 320, Y0 = 200, Y1 = 14;
      function dessine() {
        svg.innerHTML = "";
        const o = F[cF.get()], X = (v) => X0 + ((v - o.a) / (o.b - o.a)) * (X1 - X0), Y = (v) => Y0 - ((v - o.lo) / (o.hi - o.lo)) * (Y0 - Y1);
        x = clamp(x, o.a, o.b);
        const mu = css("--muted");
        if (o.lo < 0 && o.hi > 0) el("line", { x1: X0, y1: Y(0), x2: X1, y2: Y(0), stroke: mu }, svg);
        if (o.a < 0 && o.b > 0) el("line", { x1: X(0), y1: Y0, x2: X(0), y2: Y1, stroke: mu }, svg);
        let d = ""; for (let k = 0; k <= 120; k++) { const v = o.a + ((o.b - o.a) * k) / 120; d += (k ? "L" : "M") + X(v).toFixed(1) + " " + clamp(Y(o.f(v)), -50, 270).toFixed(1); }
        el("path", { d, fill: "none", stroke: "#3a4fb0", "stroke-width": 2.5 }, svg);
        const y = o.f(x), p = o.d(x), h = (o.b - o.a) / 4;
        el("line", { x1: X(x - h), y1: Y(y - p * h), x2: X(x + h), y2: Y(y + p * h), stroke: "#e8693a", "stroke-width": 2.5 }, svg);
        // petit triangle de pente : on avance de 1, on monte de f'(x)
        const u = (o.b - o.a) / 8;
        el("path", { d: `M${X(x)} ${Y(y)} H${X(x + u)} V${Y(y + p * u)}`, fill: "none", stroke: "#2f8f6b", "stroke-width": 1.5, "stroke-dasharray": "3 2" }, svg);
        const g = el("g", {}, svg);
        el("circle", { cx: X(x), cy: Y(y), r: 7, fill: "#d6455d" }, g);
        el("circle", { cx: X(x), cy: Y(y), r: 20, fill: "transparent" }, g);
        glisser(svg, g, (q) => { x = o.a + ((q.x - X0) / (X1 - X0)) * (o.b - o.a); dessine(); });
        resultats(res, [
          ["x", fmt(x, 2)],
          ["f(x) = " + o.nom, fmt(y, 3)],
          ["Pente f'(x) = " + o.fp, fmt(p, 3)],
          ["La fonction", Math.abs(p) < 0.05 ? "est à plat : extremum possible" : p > 0 ? "monte" : "descend"],
        ]);
      }
      dessine();
    },
  };

  window.Simu = {
    noms: Object.keys(SIMUS),
    monte(racine) {
      racine.querySelectorAll("[data-simu]").forEach((d) => {
        const f = SIMUS[d.dataset.simu];
        if (f && !d.dataset.monte) { d.dataset.monte = "1"; try { f(d); } catch (e) { d.textContent = "Simulation indisponible."; console.warn(e); } }
      });
    },
  };
})();

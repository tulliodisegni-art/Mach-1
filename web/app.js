/* Mach 1 : mes cours de génie mécanique, rangés, cherchables et interrogeables.
   - Les cours sont gardés sur le téléphone (IndexedDB) : l'appli marche sans réseau.
   - Avec un compte, ils sont aussi enregistrés dans Supabase (table rc_cours) et suivent sur chaque appareil.
   - L'IA (fonction Edge partagée « ia ») lit les photos, met en forme et répond aux questions. */
(function () {
  "use strict";
  const CFG = window.AP_CFG;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => { const r = (Math.random() * 16) | 0; return (c === "x" ? r : (r & 3) | 8).toString(16); }));
  const now = () => new Date().toISOString();
  const LS = {
    get(k, d) { try { const v = localStorage.getItem("ap_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("ap_" + k, JSON.stringify(v)); } catch (e) {} },
  };

  /* ---------- Stockage sur le téléphone ---------- */
  const DB = {
    db: null,
    open() {
      return new Promise((ok, ko) => {
        const r = indexedDB.open("mach", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("cours", { keyPath: "id" });
        r.onsuccess = () => { DB.db = r.result; ok(); };
        r.onerror = () => ko(r.error);
      });
    },
    all() { return new Promise((ok, ko) => { const r = DB.db.transaction("cours").objectStore("cours").getAll(); r.onsuccess = () => ok(r.result || []); r.onerror = () => ko(r.error); }); },
    put(c) { return new Promise((ok, ko) => { const t = DB.db.transaction("cours", "readwrite"); t.objectStore("cours").put(c); t.oncomplete = () => ok(); t.onerror = () => ko(t.error); }); },
  };
  let mesCours = []; // cours de la personne (y compris supprimés, marqués)
  const visibles = () => {
    const a = mesCours.filter((c) => !c.supprime);
    return LS.get("exemples", true) ? a.concat(window.EXEMPLES.map((e) => ({ ...e, exemple: true }))) : a;
  };
  const trouve = (id) => visibles().find((c) => c.id === id);
  async function enregistre(c) {
    c.updated_at = now();
    c.dirty = true;
    const i = mesCours.findIndex((x) => x.id === c.id);
    if (i >= 0) mesCours[i] = c; else mesCours.push(c);
    await DB.put(c);
    sync();
  }

  /* ---------- Outils de texte ---------- */
  const sansAccent = (ch) => ch.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const norm = (s) => sansAccent(String(s || ""));
  // Normalise caractère par caractère pour retrouver les positions dans le texte d'origine.
  function plages(texte, termes) {
    if (!termes.length) return [];
    let n = "", map = [];
    for (let i = 0; i < texte.length; i++) { const t = sansAccent(texte[i]); for (let k = 0; k < t.length; k++) { n += t[k]; map.push(i); } }
    const res = [];
    for (const t of termes) {
      let p = 0;
      while (t && (p = n.indexOf(t, p)) !== -1) { res.push([map[p], map[p + t.length - 1] + 1]); p += t.length; }
    }
    res.sort((a, b) => a[0] - b[0]);
    const fus = [];
    for (const r of res) { const d = fus[fus.length - 1]; if (d && r[0] <= d[1]) d[1] = Math.max(d[1], r[1]); else fus.push(r.slice()); }
    return fus;
  }
  function surligne(texte, termes) {
    const p = plages(texte, termes);
    let out = "", i = 0;
    for (const [a, b] of p) { out += esc(texte.slice(i, a)) + "<mark>" + esc(texte.slice(a, b)) + "</mark>"; i = b; }
    return out + esc(texte.slice(i));
  }
  const termesDe = (q) => norm(q).split(/[\s,;:!?'’.()]+/).filter((t) => t.length > 0);

  /* ---------- Lecture du format des cours ----------
     ## Titre / ### Sous-titre, **gras**, ==surligné==, `code`, $$ formule $$,
     > Astuce : …  > Attention : …  > À retenir : …  > Note : …
     ? Question  puis  = Réponse   (exercice, réponse cachée)
     - liste, 1. liste, | tableau |, [[image 1|légende]], [[schema:nom|légende]] */
  const AIDE_FORMAT = "## Titre · **gras** · ==surligné== · $$ formule $$ · > Astuce : … · > Attention : … · > À retenir : … · ? Question puis = Réponse (exercice) · - liste · | tableau |";
  const ENCADRES = [
    [/^(astuces?|conseils?)$/i, "astuce", "Astuce"],
    [/^(attention|danger|piège|erreur fréquente)$/i, "attention", "Attention"],
    [/^(à retenir|a retenir|important|essentiel|rappel)$/i, "retenir", "À retenir"],
    [/^(notes?|remarques?|mes notes)$/i, "note", "Note"],
  ];
  function blocs(texte) {
    const L = String(texte || "").replace(/\r/g, "").split("\n");
    const out = [];
    let i = 0;
    while (i < L.length) {
      const l = L[i], t = l.trim();
      if (!t) { i++; continue; }
      let m;
      if ((m = t.match(/^(#{1,3})\s+(.*)$/))) { out.push({ type: m[1].length === 3 ? "h3" : "h2", text: m[2] }); i++; continue; }
      if ((m = t.match(/^\$\$(.*?)\$\$\s*(.*)$/))) { out.push({ type: "formule", text: m[1].trim(), apres: m[2] }); i++; continue; }
      if ((m = t.match(/^\[\[tableau\s+(\{.*\})\s*\]\]$/i))) { const sp = window.Tableau && Tableau.lit(m[1]); if (sp) out.push({ type: "tableau", json: m[1], text: sp.titre || "" }); i++; continue; }
      if ((m = t.match(/^\[\[simu:([\w-]+)\]\]$/i))) { out.push({ type: "simu", nom: m[1].toLowerCase(), text: "" }); i++; continue; }
      if ((m = t.match(/^\[\[(schema:[\w-]+|image\s*\d+)\s*(?:\|(.*))?\]\]$/i))) { out.push({ type: "figure", ref: m[1].replace(/\s+/g, " ").toLowerCase(), text: (m[2] || "").trim() }); i++; continue; }
      if (t.startsWith(">")) {
        let lignes = [];
        while (i < L.length && L[i].trim().startsWith(">")) { lignes.push(L[i].trim().replace(/^>\s?/, "")); i++; }
        let txt = lignes.join("\n"), genre = "note", lab = "";
        const mm = txt.match(/^([^:\n]{2,25}?)\s*:\s*/);
        if (mm) { for (const [re, g, nom] of ENCADRES) if (re.test(mm[1].trim())) { genre = g; lab = nom; txt = txt.slice(mm[0].length); break; } }
        out.push({ type: "encadre", genre, lab, text: txt });
        continue;
      }
      if (/^\?\s/.test(t)) {
        const q = [t.replace(/^\?\s*/, "")]; i++;
        while (i < L.length && L[i].trim() && !/^[=?#>|]/.test(L[i].trim())) { q.push(L[i].trim()); i++; }
        const r = [];
        while (i < L.length && /^=\s?/.test(L[i].trim())) {
          r.push(L[i].trim().replace(/^=\s*/, "")); i++;
          while (i < L.length && L[i].trim() && !/^[=?#>|$]/.test(L[i].trim()) && !/^\[\[/.test(L[i].trim())) { r.push(L[i].trim()); i++; }
        }
        out.push({ type: "exo", text: q.join(" "), rep: r.join("\n") });
        continue;
      }
      if (t.startsWith("|")) {
        const rows = [];
        while (i < L.length && L[i].trim().startsWith("|")) { const r = L[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()); if (!r.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(r); i++; }
        out.push({ type: "table", rows, text: rows.map((r) => r.join(" · ")).join("\n") });
        continue;
      }
      if (/^([-*•]|\d+[.)])\s+/.test(t)) {
        const ordre = /^\d/.test(t), items = [];
        while (i < L.length && /^([-*•]|\d+[.)])\s+/.test(L[i].trim())) { items.push(L[i].trim().replace(/^([-*•]|\d+[.)])\s+/, "")); i++; }
        out.push({ type: ordre ? "ol" : "ul", items, text: items.join("\n") });
        continue;
      }
      const p = [t]; i++;
      while (i < L.length && L[i].trim() && !/^(#{1,3}\s|>|\?\s|=\s|\||[-*•]\s|\d+[.)]\s|\$\$|\[\[)/.test(L[i].trim())) { p.push(L[i].trim()); i++; }
      out.push({ type: "p", text: p.join(" ") });
    }
    return out;
  }
  const brut = (s) => { const codes = []; return String(s || "").replace(/`(.+?)`/g, (_, c) => { codes.push(c); return "\u0000" + (codes.length - 1) + "\u0000"; }).replace(/\*\*(.+?)\*\*/g, "$1").replace(/==(.+?)==/g, "$1").replace(/\[([^\[\]]+?)\]\((https:\/\/[^\s)]+)\)/g, "$1").replace(/\u0000(\d+)\u0000/g, (_, i) => codes[+i]); };
  const texteBloc = (b) => brut(b.type === "exo" ? b.text + " " + b.rep : b.type === "encadre" ? (b.lab ? b.lab + " : " : "") + b.text : b.type === "formule" ? b.text + " " + (b.apres || "") : b.text);
  function enLigne(s) {
    // Le code entre `…` est mis de côté d'abord, pour que ses = ou * ne soient pas pris pour de la mise en forme.
    const codes = [];
    const t = esc(s).replace(/`(.+?)`/g, (_, c) => { codes.push(c); return "\u0000" + (codes.length - 1) + "\u0000"; });
    return t
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/==(.+?)==/g, '<span class="hl">$1</span>')
      .replace(/\$\$(.+?)\$\$/g, "<code>$1</code>")
      .replace(/\[\?\s*(.+?)\s*\?\]/g, '<span class="doute" title="Lecture incertaine">$1</span>')
      .replace(/\[([^\[\]]+?)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\n/g, "<br>")
      .replace(/\u0000(\d+)\u0000/g, (_, i) => "<code>" + codes[+i] + "</code>");
  }
  function htmlCours(c) {
    return blocs(c.contenu).map((b, i) => {
      const d = ` data-b="${i}"`;
      switch (b.type) {
        case "h2": return `<h2${d}>${enLigne(b.text)}</h2>`;
        case "h3": return `<h3${d}>${enLigne(b.text)}</h3>`;
        case "formule": return `<div class="f"${d}>${esc(b.text)}</div>${b.apres ? `<p>${enLigne(b.apres)}</p>` : ""}`;
        case "encadre": return `<div class="box ${b.genre}"${d}>${b.lab ? `<b class="lab">${b.lab}</b>` : ""}<div>${enLigne(b.text)}</div></div>`;
        case "exo": return `<div class="exo"${d}><div class="q"><b>Exercice · </b>${enLigne(b.text)}</div>${b.rep ? `<button type="button" class="voir">Voir la réponse</button><div class="r hidden">${enLigne(b.rep)}</div>` : ""}</div>`;
        case "table": return `<table${d}>${b.rows.map((r, k) => `<tr>${r.map((x) => k === 0 ? `<th>${enLigne(x)}</th>` : `<td>${enLigne(x)}</td>`).join("")}</tr>`).join("")}</table>`;
        case "ul": case "ol": return `<${b.type}${d}>${b.items.map((x) => `<li>${enLigne(x)}</li>`).join("")}</${b.type}>`;
        case "figure": {
          let img = "";
          if (b.ref.startsWith("schema:")) img = (window.SCHEMAS || {})[b.ref.slice(7)] || "";
          else { const n = parseInt(b.ref.replace(/\D/g, ""), 10) - 1; const src = (c.images || [])[n]; if (src) img = `<img src="${esc(src)}" alt="" loading="lazy">`; }
          return img ? `<figure${d}>${img}${b.text ? `<figcaption>${esc(b.text)}</figcaption>` : ""}</figure>` : "";
        }
        case "tableau": return `<div class="tb-box" data-tableau="${esc(b.json)}"${d}></div>`;
        case "simu": return `<div class="simu" data-simu="${esc(b.nom)}"${d}></div>`;
        default: return `<p${d}>${enLigne(b.text)}</p>`;
      }
    }).join("");
  }
  // Surligne les mots cherchés dans un élément déjà affiché.
  function marque(el, termes) {
    if (!termes.length) return;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), noeuds = [];
    while (w.nextNode()) if (!w.currentNode.parentElement.closest("svg,button")) noeuds.push(w.currentNode);
    for (const n of noeuds) {
      const p = plages(n.nodeValue, termes);
      if (!p.length) continue;
      const f = document.createDocumentFragment(); let i = 0;
      for (const [a, b] of p) { f.append(n.nodeValue.slice(i, a)); const m = document.createElement("mark"); m.textContent = n.nodeValue.slice(a, b); f.append(m); i = b; }
      f.append(n.nodeValue.slice(i));
      n.replaceWith(f);
    }
  }

  /* ---------- Couleurs des matières ---------- */
  const TEINTES = ["#e8693a", "#1f3a5f", "#2f8f6b", "#8a5cc2", "#d6455d", "#c8902b", "#2b7fb8", "#6d7a3a"];
  const teinte = (s) => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return TEINTES[h % TEINTES.length]; };
  const initiales = (s) => String(s).split(/\s+/).filter((w) => w.length > 2 || /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || String(s)[0].toUpperCase();

  /* ---------- Navigation ---------- */
  const go = (h) => { if (location.hash !== h) location.hash = h; else route(); };
  const ongletDe = { accueil: "accueil", matiere: "accueil", formules: "accueil", rappel: "accueil", cours: "accueil", chercher: "chercher", ajouter: "ajouter" };
  function montre(vue) {
    $$(".view").forEach((v) => v.classList.toggle("on", v.id === "v-" + vue));
    $$("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === ongletDe[vue]));
  }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1) || "/cours");
    const [, page, arg, arg2] = h.split("/");
    if (page === "m" && arg) { vueMatiere(arg); montre("matiere"); }
    else if (page === "f" && arg) { vueFormules(arg); montre("formules"); }
    else if (page === "r" && arg) { vueRappel(arg); montre("rappel"); }
    else if (page === "c" && arg) { vueCours(arg, arg2 || ""); montre("cours"); }
    else if (page === "chercher") { montre("chercher"); }
    else if (page === "ajouter") { montre("ajouter"); if (!editeur) $("#add-choice").classList.remove("hidden"); }
    else { vueAccueil(); montre("accueil"); }
    if (!(page === "c" && arg2)) window.scrollTo(0, 0);
  }
  addEventListener("hashchange", route);
  $$("#tabs button").forEach((b) => b.onclick = () => go(b.dataset.tab === "accueil" ? "#/cours" : "#/" + b.dataset.tab));

  // Visionneuse plein écran (zoom en touchant l'image), pour comparer le texte avec la page d'origine.
  function voirImage(src) {
    const v = document.createElement("div"); v.className = "visio";
    v.innerHTML = `<div class="visio-bar"><button type="button" class="btn small" data-z>Zoom</button><button type="button" class="btn small" data-x>Fermer</button></div><div class="visio-img"><img src="${esc(src)}" alt=""></div>`;
    document.body.append(v);
    const im = $("img", v), z = () => im.classList.toggle("zoom");
    $("[data-z]", v).onclick = z; im.onclick = z;
    $("[data-x]", v).onclick = () => v.remove();
  }
  function toast(msg, ms = 2600) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.append(t);
    setTimeout(() => t.remove(), ms);
  }

  /* ---------- Ma progression (gardée sur ce téléphone) ----------
     exos : "idCours:bloc" -> "ok" | "ko" ; revises : id -> date ; vus : id -> date de 1re ouverture ; activite : date -> nombre d'actions */
  const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const dateFr = (j) => j.split("-").reverse().join("/");
  function actif() { const a = LS.get("activite", {}); const k = jour(); a[k] = (a[k] || 0) + 1; LS.set("activite", a); }
  function noteExo(id, i, v) {
    const e = LS.get("exos", {}), k = id + ":" + i;
    if (e[k] === v) delete e[k]; else e[k] = v;
    LS.set("exos", e); actif(); return e[k];
  }
  function etatCours(c, E = LS.get("exos", {}), R = LS.get("revises", {})) {
    let n = 0, ok = 0, ko = 0;
    blocs(c.contenu).forEach((b, i) => { if (b.type !== "exo" || !b.rep) return; n++; const v = E[c.id + ":" + i]; if (v === "ok") ok++; else if (v === "ko") ko++; });
    return { n, ok, ko, rev: R[c.id] || "" };
  }
  function blocSuivi(tous) {
    const E = LS.get("exos", {}), R = LS.get("revises", {}), V = LS.get("vus", {}), A = LS.get("activite", {});
    let ok = 0, ko = 0, n = 0, rev = 0;
    const prio = [], entames = [];
    for (const c of tous) {
      const e = etatCours(c, E, R); ok += e.ok; ko += e.ko; n += e.n; if (e.rev) rev++;
      if (e.ko) prio.push({ c, t: `${e.ko} exercice${e.ko > 1 ? "s" : ""} à revoir`, k: e.ko });
      else if (V[c.id] && !e.rev) entames.push({ c, t: `ouvert le ${dateFr(V[c.id])}, pas encore révisé`, d: V[c.id] });
    }
    if (!ok && !ko && !rev && !Object.keys(V).length) return `<div class="card suivi"><b>Ta révision</b><p class="help" style="margin:6px 0 0">Dans un cours, note tes exercices <b>✓ Réussi</b> ou <b>✗ À revoir</b> et coche <b>Révisé</b> en bas : ce qui reste à revoir s'affichera ici.</p></div>`;
    const liste = prio.sort((a, b) => b.k - a.k).concat(entames.sort((a, b) => (a.d < b.d ? -1 : 1))).slice(0, 5);
    // calendrier des 12 dernières semaines (une colonne par semaine, du lundi au dimanche)
    const auj = new Date(); auj.setHours(12); const d = new Date(auj); d.setDate(d.getDate() - 83); while (d.getDay() !== 1) d.setDate(d.getDate() - 1);
    let cases = "", jours = 0;
    while (d <= auj) { const v = A[jour(d)] || 0; if (v) jours++; cases += `<i data-l="${v ? (v < 3 ? 1 : v < 8 ? 2 : 3) : 0}"${jour(d) === jour(auj) ? ' class="auj"' : ""} title="${dateFr(jour(d))} : ${v} action${v > 1 ? "s" : ""}"></i>`; d.setDate(d.getDate() + 1); }
    return `<div class="card suivi">
      <div class="suivi-h"><b>Ta révision</b><span>${jours} jour${jours > 1 ? "s" : ""} de révision en 12 semaines</span></div>
      <div class="kpis"><div><b>${ok}</b><span>exercices réussis sur ${n}</span></div><div><b>${ko}</b><span>à revoir</span></div><div><b>${rev}</b><span>cours révisés sur ${tous.length}</span></div></div>
      <div class="heat" aria-label="Activité des 12 dernières semaines">${cases}</div>
      ${liste.length ? `<div class="section-t" style="margin-top:14px">À revoir en priorité</div><div class="list">${liste.map((x) => `<button class="row" data-c="${esc(x.c.id)}"><span class="dot" style="background:${teinte(x.c.matiere)};width:10px;height:42px;border-radius:6px"></span><span class="txt"><span class="t">${esc(x.c.titre)}</span><span class="s">${esc(x.t)}</span></span><span class="chev">›</span></button>`).join("")}</div>` : ""}
      ${ko ? `<button class="btn small" id="t-arevoir" style="margin-top:10px">Refaire ${ko > 1 ? `mes ${ko} exercices` : "mon exercice"} à revoir en cartes</button>` : ""}
    </div>`;
  }

  /* ---------- Accueil ---------- */
  function vueAccueil() {
    const prenom = LS.get("prenom", "");
    $("#hello").textContent = prenom ? `Bonjour ${prenom}` : "Bonjour";
    const tous = visibles();
    const parM = {};
    for (const c of tous) (parM[c.matiere] = parM[c.matiere] || []).push(c);
    const noms = Object.keys(parM).sort((a, b) => a.localeCompare(b, "fr"));
    $("#matieres").innerHTML = noms.length ? noms.map((m) => {
      const cs = parM[m], cats = new Set(cs.map((c) => c.categorie));
      return `<button class="row" data-m="${esc(m)}"><span class="dot" style="background:${teinte(m)}">${esc(initiales(m))}</span><span class="txt"><span class="t">${esc(m)}</span><span class="s">${cs.length} cours · ${cats.size} catégorie${cats.size > 1 ? "s" : ""}</span></span><span class="chev">›</span></button>`;
    }).join("") : `<div class="empty">Aucun cours pour l'instant.<br>Ajoute ton premier cours avec l'onglet <b>Ajouter</b>.</div>`;
    $$("#matieres .row").forEach((b) => b.onclick = () => go("#/m/" + encodeURIComponent(b.dataset.m)));
    const rec = LS.get("recents", []).map(trouve).filter(Boolean).slice(0, 3);
    $("#recents").innerHTML = rec.length ? `<div class="section-t">Revus récemment</div><div class="list">${rec.map(ligneCours).join("")}</div>` : "";
    lieCours($("#recents"));
    // Pour réviser : un exercice tiré au sort, et les cours qui ont des schémas qu'on peut manipuler.
    const exos = [], interactifs = [];
    for (const c of tous) {
      const bs = blocs(c.contenu);
      bs.forEach((b, i) => { if (b.type === "exo") exos.push([c.id, i]); });
      if (bs.some((b) => b.type === "simu")) interactifs.push(c);
    }
    $("#suivi").innerHTML = blocSuivi(tous);
    lieCours($("#suivi"));
    if ($("#t-arevoir")) $("#t-arevoir").onclick = () => go("#/r/arevoir");
    $("#decouvre").innerHTML = exos.length || interactifs.length ? `<div class="tuiles">
      ${exos.length ? `<button class="tuile" id="t-hasard"><b>Un exercice au hasard</b><span>${exos.length} exercices pour réviser</span></button>` : ""}
      ${exos.length ? `<button class="tuile" id="t-cartes"><b>Cartes de rappel</b><span>Question, puis réponse : fais-les défiler</span></button>` : ""}
      ${interactifs.length ? `<button class="tuile" id="t-simu"><b>Schémas à manipuler</b><span>${interactifs.length} cours interactifs</span></button>` : ""}
    </div><div class="list hidden" id="l-simu">${interactifs.map(ligneCours).join("")}</div>` : "";
    const th = $("#t-hasard"), ts = $("#t-simu");
    if (th) th.onclick = () => { const [id, i] = exos[Math.floor(Math.random() * exos.length)]; go("#/c/" + encodeURIComponent(id) + "/e" + i); };
    if (ts) ts.onclick = () => $("#l-simu").classList.toggle("hidden");
    if ($("#t-cartes")) $("#t-cartes").onclick = () => go("#/r/tout");
    lieCours($("#decouvre"));
  }
  const ligneCours = (c) => {
    const e = etatCours(c), suivi = [e.ko ? `${e.ko} à revoir` : "", e.n && e.ok ? `${e.ok}/${e.n} réussis` : ""].filter(Boolean).join(" · ");
    return `<button class="row" data-c="${esc(c.id)}"><span class="dot" style="background:${teinte(c.matiere)};width:10px;height:42px;border-radius:6px"></span><span class="txt"><span class="t">${esc(c.titre)}${e.rev ? '<span class="badge ok">✓ révisé</span>' : ""}${c.exemple ? '<span class="badge">Bibliothèque</span>' : ""}</span><span class="s">${esc(c.matiere)} · ${esc(c.categorie)}${suivi ? ` · <span class="${e.ko ? "s-ko" : ""}">${suivi}</span>` : ""}</span></span><span class="chev">›</span></button>`;
  };
  const lieCours = (el) => $$("[data-c]", el).forEach((b) => b.onclick = () => go("#/c/" + encodeURIComponent(b.dataset.c)));
  $("#fake-search").onclick = () => { go("#/chercher"); setTimeout(() => $("#q").focus(), 50); };

  /* ---------- Une matière ---------- */
  function vueMatiere(m) {
    const cs = visibles().filter((c) => c.matiere === m);
    const parC = {};
    for (const c of cs) (parC[c.categorie] = parC[c.categorie] || []).push(c);
    const cats = Object.keys(parC).sort((a, b) => a.localeCompare(b, "fr"));
    const R = LS.get("revises", {}), nbRev = cs.filter((c) => R[c.id]).length;
    $("#v-matiere").innerHTML = `<button class="back" onclick="history.back()">‹ Matières</button>
      <div class="head"><div><h1>${esc(m)}</h1><p>${cs.length} cours · ${nbRev} révisé${nbRev > 1 ? "s" : ""}</p></div><span class="dot" style="width:44px;height:44px;border-radius:14px;background:${teinte(m)};color:#fff;display:grid;place-items:center;font-weight:800">${esc(initiales(m))}</span></div>
      <div class="tuiles">${nbFormules(cs) ? `<button class="tuile" data-h="#/f/${esc(encodeURIComponent(m))}"><b>Formules clés</b><span>${nbFormules(cs)} formules d'un coup d'œil</span></button>` : ""}${nbCartes(cs) ? `<button class="tuile" data-h="#/r/${esc(encodeURIComponent(m))}"><b>Cartes de rappel</b><span>${nbCartes(cs)} questions à faire défiler</span></button>` : ""}</div>
      ${cats.map((k) => `<div class="section-t">${esc(k)}</div><div class="list">${parC[k].sort((a, b) => a.titre.localeCompare(b.titre, "fr")).map(ligneCours).join("")}</div>`).join("") || '<div class="empty">Plus de cours dans cette matière.</div>'}`;
    lieCours($("#v-matiere"));
    $$("[data-h]", $("#v-matiere")).forEach((b) => b.onclick = () => go(b.dataset.h));
  }
  const nbFormules = (cs) => cs.reduce((n, c) => n + blocs(c.contenu).filter((b) => b.type === "formule").length, 0);
  const nbCartes = (cs) => cs.reduce((n, c) => n + blocs(c.contenu).filter((b) => b.type === "exo" && b.rep).length, 0);
  const deLaMatiere = (m) => visibles().filter((c) => m === "tout" || c.matiere === m);

  /* ---------- Formules clés d'une matière ---------- */
  function vueFormules(m) {
    const cs = deLaMatiere(m).sort((a, b) => a.categorie.localeCompare(b.categorie, "fr") || a.titre.localeCompare(b.titre, "fr"));
    const parts = cs.map((c) => {
      const bs = blocs(c.contenu); let section = "";
      const fs = [];
      bs.forEach((b, i) => { if (b.type === "h2" || b.type === "h3") section = brut(b.text); if (b.type === "formule") fs.push({ b, i, section }); });
      return fs.length ? `<div class="section-t">${esc(c.titre)}</div><div class="fx-grille">${fs.map(({ b, i, section }) => `<button class="fx" data-c="${esc(c.id)}" data-b="${i}"><span class="fx-f">${esc(b.text)}</span>${b.apres || section ? `<span class="fx-s">${enLigne(b.apres || section)}</span>` : ""}</button>`).join("")}</div>` : "";
    }).join("");
    $("#v-formules").innerHTML = `<button class="back" onclick="history.back()">‹ Retour</button>
      <div class="head"><div><h1>Formules clés</h1><p>${esc(m === "tout" ? "Toutes les matières" : m)} · touche une formule pour voir son cours</p></div></div>
      ${parts || '<div class="empty">Pas encore de formule dans cette matière.<br>Dans un cours, écris une formule seule sur sa ligne entre $$ et $$.</div>'}`;
    $$(".fx", $("#v-formules")).forEach((b) => b.onclick = () => go(`#/c/${encodeURIComponent(b.dataset.c)}/${b.dataset.b}`));
  }

  /* ---------- Cartes de rappel : question, on retourne, réponse ---------- */
  function vueRappel(m) {
    const v = $("#v-rappel");
    let paquet = [];
    const E = LS.get("exos", {}), seulKo = m === "arevoir";
    for (const c of deLaMatiere(seulKo ? "tout" : m)) blocs(c.contenu).forEach((b, i) => { if (b.type === "exo" && b.rep && (!seulKo || E[c.id + ":" + i] === "ko")) paquet.push({ c, i, q: b.text, r: b.rep }); });
    for (let k = paquet.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [paquet[k], paquet[j]] = [paquet[j], paquet[k]]; }
    const total = paquet.length; let sues = 0;
    const titre = m === "tout" ? "Toutes les matières" : seulKo ? "Mes exercices à revoir" : m;
    if (!total) { v.innerHTML = `<button class="back" onclick="history.back()">‹ Retour</button><div class="empty">Pas encore de questions ici.<br>Les exercices de tes cours (lignes « ? » et « = ») deviennent des cartes.</div>`; return; }
    function carte() {
      if (!paquet.length) {
        v.innerHTML = `<button class="back" onclick="history.back()">‹ Retour</button><div class="head"><div><h1>Bravo</h1><p>${esc(titre)}</p></div></div>
          <div class="card" style="text-align:center"><p style="font-size:18px"><b>${total} cartes revues.</b></p><p class="help">Celles marquées « À revoir » sont revenues jusqu'à ce que tu les saches.</p><button class="btn main" id="rp-encore">Recommencer</button></div>`;
        $("#rp-encore").onclick = () => vueRappel(m);
        return;
      }
      const x = paquet[0];
      v.innerHTML = `<button class="back" onclick="history.back()">‹ Retour</button>
        <div class="head"><div><h1>Cartes de rappel</h1><p>${esc(titre)} · ${sues} / ${total} sues</p></div></div>
        <div class="rp-barre"><span style="width:${(sues / total) * 100}%"></span></div>
        <div class="rp-carte" id="rp-c"><div class="rp-face rp-q"><small>${esc(x.c.matiere)} · ${esc(x.c.titre)}</small><div class="rp-txt">${enLigne(x.q)}</div><span class="rp-aide">Touche pour voir la réponse</span></div>
          <div class="rp-face rp-r"><small>Réponse</small><div class="rp-txt">${enLigne(x.r)}</div><span class="rp-aide">Glisse à droite si tu savais, à gauche pour la revoir</span></div></div>
        <div class="rp-btns"><button class="btn" id="rp-non">À revoir</button><button class="btn main" id="rp-oui">Je savais</button></div>
        <button class="btn small rp-voir" id="rp-cours">Voir dans le cours</button>`;
      const el = $("#rp-c");
      el.onclick = () => el.classList.toggle("retournee");
      const suite = (ok) => {
        el.classList.add(ok ? "part-d" : "part-g");
        const e = LS.get("exos", {}); e[x.c.id + ":" + x.i] = ok ? "ok" : "ko"; LS.set("exos", e); actif();
        setTimeout(() => { const y = paquet.shift(); if (ok) sues++; else paquet.splice(Math.min(paquet.length, 3), 0, y); carte(); }, 220);
      };
      $("#rp-oui").onclick = () => suite(true);
      $("#rp-non").onclick = () => suite(false);
      $("#rp-cours").onclick = () => go(`#/c/${encodeURIComponent(x.c.id)}/${x.i}`);
      // glisser au doigt
      let x0 = null;
      el.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
      el.addEventListener("pointermove", (e) => { if (x0 != null && Math.abs(e.clientX - x0) > 8) el.style.transform = `translateX(${e.clientX - x0}px) rotate(${(e.clientX - x0) / 30}deg)`; });
      const fin = (e) => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; el.style.transform = ""; if (Math.abs(dx) > 70) { el.onclick = null; suite(dx > 0); } };
      el.addEventListener("pointerup", fin); el.addEventListener("pointercancel", () => { x0 = null; el.style.transform = ""; });
    }
    carte();
  }

  /* ---------- Un cours ---------- */
  function vueCours(id, cible) {
    const c = trouve(id);
    const v = $("#v-cours");
    if (!c) { v.innerHTML = `<button class="back" onclick="history.back()">‹ Retour</button><div class="empty">Ce cours n'existe plus.</div>`; return; }
    const rec = LS.get("recents", []).filter((x) => x !== id); rec.unshift(id); LS.set("recents", rec.slice(0, 10));
    const vus = LS.get("vus", {}); if (!vus[id]) { vus[id] = jour(); LS.set("vus", vus); }
    const revLe = LS.get("revises", {})[id] || "";
    const [bloc, q] = (cible || "").split("~");
    v.innerHTML = `<button class="back" onclick="history.back()">‹ Retour</button>
      <article class="cours card">
        <div class="crumbs"><span style="color:${teinte(c.matiere)}">●</span> ${esc(c.matiere)} › ${esc(c.categorie)}${c.exemple ? '<span class="badge">Bibliothèque</span>' : ""}</div>
        <h1>${esc(c.titre)}</h1>
        <div id="corps">${htmlCours(c)}</div>
        ${(c.images || []).length ? `<h2>Pages d'origine</h2><div class="thumbs">${c.images.map((s, k) => `<div><img src="${esc(s)}" data-k="${k}" alt=""><small>image ${k + 1}</small></div>`).join("")}</div>` : ""}
      </article>
      <button class="btn full revise${revLe ? " on" : ""}" id="c-revise">${revLe ? `✓ Révisé le ${dateFr(revLe)} (toucher pour annuler)` : "Marquer ce cours comme révisé"}</button>
      ${c.exemple ? `<p class="help" style="text-align:center">Cours de la bibliothèque Mach 1 : tu peux la masquer dans Mon compte.</p>` : `<div class="actions">
        <button class="btn small" id="c-modif">Modifier</button>
        <button class="btn small" id="c-exos">Ajouter des exos (IA)</button>
        <button class="btn small danger" id="c-suppr">Supprimer</button></div>`}`;
    $$(".exo .voir", v).forEach((b) => b.onclick = () => { b.nextElementSibling.classList.toggle("hidden"); b.textContent = b.nextElementSibling.classList.contains("hidden") ? "Voir la réponse" : "Cacher la réponse"; });
    // Noter chaque exercice : réussi ou à revoir (toucher à nouveau pour effacer la note)
    const E = LS.get("exos", {});
    $$(".exo", v).forEach((x) => {
      const r = x.querySelector(".r"); if (!r) return;
      const i = x.dataset.b, peint = (val) => { x.dataset.note = val || ""; $$("[data-n]", x).forEach((b) => b.classList.toggle("on", b.dataset.n === val)); };
      r.insertAdjacentHTML("beforeend", `<div class="note-exo"><button type="button" data-n="ok">✓ Réussi</button><button type="button" data-n="ko">✗ À revoir</button></div>`);
      $$("[data-n]", x).forEach((b) => b.onclick = () => peint(noteExo(c.id, i, b.dataset.n)));
      peint(E[c.id + ":" + i]);
    });
    $("#c-revise", v).onclick = () => {
      const R = LS.get("revises", {});
      if (R[id]) delete R[id]; else { R[id] = jour(); actif(); }
      LS.set("revises", R); vueCours(id, "");
    };
    $$(".thumbs img", v).forEach((im) => im.onclick = () => voirImage(im.src));
    if (window.Simu) Simu.monte($("#corps", v));
    if (window.Tableau) Tableau.monte($("#corps", v));
    if (q) marque($("#corps", v), termesDe(q));
    if (bloc !== undefined && bloc !== "") {
      const quiz = bloc.startsWith("e"), el = $(`[data-b="${bloc.replace(/^e/, "")}"]`, v);
      if (el) { const r = el.querySelector(".r"); if (r && !quiz) r.classList.remove("hidden"); setTimeout(() => { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("flash"); }, 60); }
    }
    if (!c.exemple) {
      $("#c-modif").onclick = () => { ouvreEditeur({ ...c }); go("#/ajouter"); };
      $("#c-suppr").onclick = async () => { if (!confirm(`Supprimer « ${c.titre} » ?`)) return; const m = mesCours.find((x) => x.id === c.id); m.supprime = true; await enregistre(m); toast("Cours supprimé"); go("#/cours"); };
      $("#c-exos").onclick = () => exosIA(c);
    }
  }

  /* ---------- Recherche ---------- */
  let mode = "mots";
  $$(".seg button").forEach((b) => b.onclick = () => {
    mode = b.dataset.mode;
    $$(".seg button").forEach((x) => x.classList.toggle("on", x === b));
    $("#q").placeholder = mode === "mots" ? "Ex. : module, H7, trempe…" : "Ex. : comment calculer un entraxe ?";
    $("#q-ask").classList.toggle("hidden", mode !== "question");
    $("#results").innerHTML = "";
    if (mode === "mots") cherche();
    $("#q").focus();
  });
  $("#q").addEventListener("input", () => { $("#q-clear").classList.toggle("hidden", !$("#q").value); if (mode === "mots") cherche(); });
  $("#q").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); if (mode === "question") demande(); else $("#q").blur(); } });
  $("#q-clear").onclick = () => { $("#q").value = ""; $("#q-clear").classList.add("hidden"); $("#results").innerHTML = ""; $("#q").focus(); };
  $("#btn-ask").onclick = demande;

  function index() {
    const out = [];
    for (const c of visibles()) {
      let titreSection = "";
      blocs(c.contenu).forEach((b, i) => {
        if (b.type === "h2" || b.type === "h3") titreSection = brut(b.text);
        const t = texteBloc(b);
        if (t.trim()) out.push({ c, i, t, n: norm(t), section: titreSection });
      });
    }
    return out;
  }
  function extrait(t, termes, long = 220) {
    const p = plages(t, termes);
    if (t.length <= long || !p.length) return surligne(t.length > long ? t.slice(0, long) + "…" : t, termes);
    const deb = Math.max(0, p[0][0] - 60), fin = Math.min(t.length, deb + long);
    return (deb > 0 ? "…" : "") + surligne(t.slice(deb, fin), termes) + (fin < t.length ? "…" : "");
  }
  function cherche() {
    const q = $("#q").value.trim(), termes = termesDe(q), R = $("#results");
    if (!termes.length) { R.innerHTML = ""; return; }
    const hits = [];
    for (const x of index()) {
      const ctx = norm(x.c.titre + " " + x.c.matiere + " " + x.c.categorie + " " + x.section);
      if (termes.every((t) => x.n.includes(t) || ctx.includes(t)) && termes.some((t) => x.n.includes(t))) hits.push(x);
    }
    if (!hits.length) { R.innerHTML = `<div class="empty">Rien trouvé pour « ${esc(q)} ».<br><button class="btn small" id="go-q" style="margin-top:12px">Poser la question à mes cours</button></div>`; $("#go-q").onclick = () => $('.seg [data-mode="question"]').click(); return; }
    const parCours = new Map();
    for (const h of hits) { if (!parCours.has(h.c.id)) parCours.set(h.c.id, []); parCours.get(h.c.id).push(h); }
    let html = `<p class="help" style="margin:0 4px 10px">${hits.length} passage${hits.length > 1 ? "s" : ""} dans ${parCours.size} cours</p>`;
    for (const [, hs] of parCours) {
      for (const h of hs.slice(0, 4)) html += `<button class="hit" data-go="${esc(h.c.id)}" data-b="${h.i}"><div class="where">${esc(h.c.matiere)} › ${esc(h.c.categorie)}</div><div class="t">${surligne(h.c.titre, termes)}${h.section ? ` <span style="color:var(--muted);font-weight:500">· ${esc(h.section)}</span>` : ""}</div><div class="p">${extrait(h.t, termes)}</div></button>`;
      if (hs.length > 4) html += `<p class="help" style="margin:-4px 8px 12px">+ ${hs.length - 4} autre${hs.length - 4 > 1 ? "s" : ""} passage${hs.length - 4 > 1 ? "s" : ""} dans ce cours</p>`;
    }
    R.innerHTML = html;
    $$("[data-go]", R).forEach((b) => b.onclick = () => go(`#/c/${encodeURIComponent(b.dataset.go)}/${b.dataset.b}~${encodeURIComponent(q)}`));
  }

  /* ---------- IA ---------- */
  async function ia(prompt, images) {
    if (!navigator.onLine) throw new Error("Pas de connexion internet : l'IA a besoin du réseau. La recherche par mots-clés, elle, marche hors ligne.");
    let r;
    try { r = await fetch(CFG.url + "/functions/v1/ia", {
      method: "POST",
      headers: { apikey: CFG.key, "content-type": "application/json" },
      body: JSON.stringify({ prompt, images: images || [] }),
    }); } catch (e) { throw new Error("L'IA est injoignable pour l'instant (réseau). Réessaie dans un moment."); }
    let j = {};
    try { j = await r.json(); } catch (e) {}
    if (!r.ok || !j.text) throw new Error(j.error === "non autorisé" ? "L'IA ne répond qu'à l'appli en ligne (pas en test local)." : j.error || "L'IA ne répond pas, réessaie dans un moment.");
    return j.text.trim();
  }
  const VIDES = new Set("le la les un une des de du d l et ou en au aux a à est sont pour par sur dans avec que qui quoi quel quelle quels quelles comment pourquoi combien ce cet cette ces se sa son ses mon ma mes ton ta tes on il elle je tu nous vous ils elles ne pas plus faut fait faire peut veut quand y".split(" "));
  async function demande() {
    const q = $("#q").value.trim(), R = $("#results");
    if (!q) { $("#q").focus(); return; }
    const termes = termesDe(q).filter((t) => t.length > 2 && !VIDES.has(t)).map((t) => t.length > 6 ? t.slice(0, t.length - 2) : t);
    const scores = index().map((x) => {
      let s = 0;
      for (const t of termes) { const k = x.n.split(t).length - 1; if (k) s += 2 + Math.min(k, 3); if (norm(x.c.titre).includes(t)) s += 1; }
      return { x, s };
    }).filter((o) => o.s > 0).sort((a, b) => b.s - a.s).slice(0, 14);
    R.innerHTML = `<div class="wait"><span class="spin"></span>Je cherche dans tes cours…</div>`;
    $("#btn-ask").disabled = true;
    const extraits = scores.map((o, k) => `[${k + 1}] Cours « ${o.x.c.titre} » (${o.x.c.matiere}${o.x.section ? " › " + o.x.section : ""}) :\n${o.x.t}`).join("\n\n");
    const prompt = `Tu es l'assistant de révision d'un technicien / ingénieur en génie mécanique. Il pose une question pendant son travail.
Réponds en français, clairement et brièvement (10 lignes maximum), en t'appuyant d'abord sur les EXTRAITS DE SES COURS ci-dessous.
Mise en forme autorisée : **gras** pour l'important, listes avec « - », formule seule sur une ligne entre $$ et $$. Pas de titres.
Si les extraits ne suffisent pas, dis-le en une phrase, puis donne quand même la réponse générale correcte en commençant ce passage par « Hors de tes cours : ».
Si un schéma aide à comprendre (poutre chargée, circuit en série, évolution d'une grandeur dans le temps), ajoute UNE ligne seule, juste avant SOURCES, au format exact [[tableau {JSON}]] avec du JSON valide sur une seule ligne, l'un de ces trois :
[[tableau {"type":"poutre","titre":"Camion sur un pont","L":20,"unite_L":"m","unite_F":"kN","appuis":"simples","charges":[{"x":8,"F":60,"nom":"essieu avant"},{"x":12,"F":140,"nom":"essieu arrière"}],"repartie":{"q":0}}]]  (appuis : "simples" ou "encastrement" en x=0 ; x en unite_L depuis l'extrémité gauche)
[[tableau {"type":"courbe","titre":"Charge du condensateur","x":{"nom":"t","unite":"s","min":0,"max":0.5},"y":{"nom":"Uc","unite":"V"},"f":"12*(1-exp(-x/0.1))","asymptote":12,"reperes":[{"x":0.1,"label":"τ : 63 %"}],"etapes":["phrase 1 (axes)","phrase 2 (repères)","phrase 3 (la courbe)"]}]]  (f en fonction de x, avec + - * / ^ exp ln sqrt sin cos)
[[tableau {"type":"circuit","titre":"Circuit RC","source":{"v":"12 V"},"elements":[{"t":"R","v":"1 kΩ"},{"t":"C","v":"100 µF"}],"courant":"I max = 12 mA","etapes":["phrase 1 (source)","phrase 2 (composants)","phrase 3 (courant)"]}]]  (t : R, C, L, D ou LED)
Mets les vraies valeurs de la question. L'appli calcule et dessine le schéma : ne le décris pas en texte. Pas de schéma si ça n'aide pas.
Termine par une dernière ligne exactement au format « SOURCES: 1,3 » avec les numéros des extraits utilisés (ou « SOURCES: aucune »).

QUESTION : ${q}

EXTRAITS DE SES COURS :
${extraits || "(aucun extrait ne correspond)"}`;
    try {
      let rep = await ia(prompt);
      let sources = [];
      rep = rep.replace(/\n?\s*SOURCES?\s*:\s*(.*)\s*$/i, (_, s) => { sources = (s.match(/\d+/g) || []).map(Number).filter((n) => n >= 1 && n <= scores.length); return ""; });
      const vus = new Set();
      const btns = sources.map((n) => scores[n - 1].x).filter((x) => { const k = x.c.id + "/" + x.i; if (vus.has(k)) return false; vus.add(k); return true; });
      R.innerHTML = `<div class="card answer cours"><div>${blocs(rep).map((b) => b.type === "tableau" ? `<div class="tb-box" data-tableau="${esc(b.json)}"></div>` : b.type === "figure" || b.type === "simu" ? "" : b.type === "formule" ? `<div class="f">${esc(b.text)}</div>` : b.type === "ul" || b.type === "ol" ? `<ul>${b.items.map((i) => `<li>${enLigne(i)}</li>`).join("")}</ul>` : `<p>${enLigne(b.type === "encadre" ? b.text : b.text || "")}</p>`).join("")}</div>
        ${btns.length ? `<div class="src">Tiré de :<br>${btns.map((x) => `<button data-go="${esc(x.c.id)}" data-b="${x.i}">${esc(x.c.titre)}${x.section ? " · " + esc(x.section) : ""}</button>`).join("")}</div>` : ""}</div>`;
      $$("[data-go]", R).forEach((b) => b.onclick = () => go(`#/c/${encodeURIComponent(b.dataset.go)}/${b.dataset.b}~${encodeURIComponent(termes.join(" "))}`));
      if (window.Tableau) Tableau.monte(R);
    } catch (e) {
      R.innerHTML = `<div class="card">${esc(e.message)}</div>`;
    } finally { $("#btn-ask").disabled = false; }
  }

  async function exosIA(c) {
    const b = $("#c-exos"); b.disabled = true; b.textContent = "L'IA prépare des exos…";
    try {
      const t = await ia(`Voici un cours de génie mécanique. Écris 3 exercices courts pour aider à le réviser (calcul simple, question de cours, piège classique), avec leur réponse détaillée et juste.
Format STRICT, rien d'autre :
? énoncé de l'exercice
= réponse
(une ligne vide entre chaque exercice ; **gras** autorisé pour les résultats)

TITRE : ${c.titre}
COURS :
${c.contenu.slice(0, 24000)}`);
      const exos = t.split("\n").filter((l) => /^[?=]\s/.test(l.trim()) || !l.trim()).join("\n").trim();
      if (!/^\?/m.test(exos)) throw new Error("L'IA n'a pas renvoyé d'exercices, réessaie.");
      const m = mesCours.find((x) => x.id === c.id);
      m.contenu = m.contenu.trimEnd() + "\n\n## Exercices de révision\n" + exos + "\n";
      await enregistre(m);
      toast("3 exercices ajoutés en bas du cours");
      vueCours(c.id, "");
      setTimeout(() => { const h = $$("#corps h2").pop(); if (h) h.scrollIntoView({ behavior: "smooth" }); }, 80);
    } catch (e) { toast(e.message, 4000); b.disabled = false; b.textContent = "Ajouter des exos (IA)"; }
  }

  /* ---------- Ajouter / modifier un cours ---------- */
  let editeur = null; // cours en cours d'édition
  function ouvreEditeur(c) {
    editeur = c;
    $("#add-choice").classList.add("hidden");
    const E = $("#editor"); E.classList.remove("hidden");
    const ms = [...new Set(visibles().map((x) => x.matiere))].sort(), cs = [...new Set(visibles().map((x) => x.categorie))].sort();
    E.innerHTML = `<button class="back" id="e-back">‹ Annuler</button>
      <h1 style="margin:0 0 6px;font-size:24px">${mesCours.some((x) => x.id === c.id) ? "Modifier le cours" : "Nouveau cours"}</h1>
      <div id="e-wait"></div>
      <label class="f" for="e-titre">Titre</label><input class="in" id="e-titre" value="${esc(c.titre || "")}" placeholder="Ex. : Flexion simple">
      <div class="two">
        <div><label class="f" for="e-mat">Matière</label><input class="in" id="e-mat" list="l-mat" value="${esc(c.matiere || "")}" placeholder="Ex. : RDM"></div>
        <div><label class="f" for="e-cat">Catégorie</label><input class="in" id="e-cat" list="l-cat" value="${esc(c.categorie || "")}" placeholder="Ex. : Flexion"></div>
      </div>
      <datalist id="l-mat">${ms.map((m) => `<option value="${esc(m)}">`).join("")}</datalist>
      <datalist id="l-cat">${cs.map((m) => `<option value="${esc(m)}">`).join("")}</datalist>
      <label class="f" for="e-txt">Contenu du cours</label>
      <div class="tools">
        <button type="button" data-w="**">Gras</button><button type="button" data-w="==">Surligner</button>
        <button type="button" data-l="## ">Titre</button><button type="button" data-l="> Astuce : ">Astuce</button>
        <button type="button" data-l="> À retenir : ">À retenir</button><button type="button" data-l="> Attention : ">Attention</button>
        <button type="button" data-l="? Question\n= Réponse">Exo</button><button type="button" data-l="$$ formule $$">Formule</button>
      </div>
      <textarea class="in" id="e-txt" placeholder="Écris ou colle ton cours ici…">${esc(c.contenu || "")}</textarea>
      <p class="help">${esc(AIDE_FORMAT)}</p>
      <div id="e-imgs"></div>
      <div style="display:grid;gap:10px;margin-top:14px">
        <button class="btn full" id="e-ia">Mettre en forme avec l'IA</button>
        <button class="btn main full" id="e-save">Enregistrer le cours</button>
      </div>`;
    imagesEditeur();
    $("#e-back").onclick = fermeEditeur;
    const ta = $("#e-txt");
    $$(".tools button", E).forEach((b) => b.onclick = () => {
      const a = ta.selectionStart, z = ta.selectionEnd, v = ta.value;
      if (b.dataset.w) { const w = b.dataset.w, sel = v.slice(a, z) || "texte"; ta.value = v.slice(0, a) + w + sel + w + v.slice(z); ta.setSelectionRange(a + w.length, a + w.length + sel.length); }
      else { const deb = v.lastIndexOf("\n", a - 1) + 1, ins = (deb === a ? "" : "\n") + b.dataset.l; ta.value = v.slice(0, a) + ins + v.slice(a); ta.setSelectionRange(a + ins.length, a + ins.length); }
      ta.focus();
    });
    $("#e-ia").onclick = miseEnForme;
    $("#e-save").onclick = async () => {
      lisEditeur();
      if (!editeur.titre) { toast("Donne un titre au cours"); $("#e-titre").focus(); return; }
      if (!editeur.contenu.trim() && !(editeur.images || []).length) { toast("Le cours est vide"); return; }
      editeur.matiere = editeur.matiere || "Divers"; editeur.categorie = editeur.categorie || "Général";
      editeur.created_at = editeur.created_at || now();
      const c2 = editeur; delete c2.exemple;
      await enregistre(c2);
      fermeEditeur(true);
      toast("Cours enregistré");
      go("#/c/" + encodeURIComponent(c2.id));
    };
  }
  function lisEditeur() {
    if (!editeur || !$("#e-titre")) return;
    editeur.titre = $("#e-titre").value.trim(); editeur.matiere = $("#e-mat").value.trim(); editeur.categorie = $("#e-cat").value.trim(); editeur.contenu = $("#e-txt").value;
  }
  function imagesEditeur() {
    const im = editeur.images || [];
    $("#e-imgs").innerHTML = im.length ? `<label class="f">Pages et images jointes : touche-les pour comparer avec le texte</label><div class="thumbs">${im.map((s, k) => `<div><img src="${esc(s)}" alt=""><button type="button" data-k="${k}" aria-label="Retirer">×</button><small>image ${k + 1}</small></div>`).join("")}</div>` : "";
    $$("#e-imgs img").forEach((im) => im.onclick = () => voirImage(im.src));
    $$("#e-imgs button").forEach((b) => b.onclick = () => { if (confirm("Retirer cette image ?")) { editeur.images.splice(+b.dataset.k, 1); imagesEditeur(); } });
  }
  function fermeEditeur(sansQuestion) {
    if (sansQuestion !== true && editeur) { lisEditeur(); if ((editeur.contenu || "").trim() && !confirm("Abandonner ce cours ? Ce qui n'est pas enregistré sera perdu.")) return; }
    editeur = null;
    $("#editor").classList.add("hidden"); $("#editor").innerHTML = "";
    $("#add-choice").classList.remove("hidden");
  }
  const attente = (msg) => { $("#e-wait").innerHTML = msg ? `<div class="wait"><span class="spin"></span>${esc(msg)}</div>` : ""; $$("#editor .btn").forEach((b) => b.disabled = !!msg); };
  const nouveau = () => ({ id: uid(), titre: "", matiere: "", categorie: "", contenu: "", images: [] });

  const CONSIGNE = `Format attendu (texte simple, rien d'autre) :
## pour un titre de partie, ### pour un sous-titre
**gras** pour les mots importants ; ==texte== pour ce qui était surligné ou encadré sur le papier
$$ formule $$ seule sur sa ligne pour chaque formule importante (écrire les symboles en clair : σ, ε, π, ·, ×, √, ², ≤)
- pour les listes ; | col | col | pour les tableaux
> Astuce : …   > À retenir : …   > Attention : …   > Note : …   pour les encadrés
? énoncé   puis   = réponse   pour un exercice (si le cours en contient)
Commence ta réponse par exactement 3 lignes :
TITRE: titre court du cours
MATIERE: matière (ex. Résistance des matériaux, Dessin technique, Matériaux, Fabrication, Construction mécanique, Mécanique des fluides, Thermique, Électricité, Automatisme…)
CATEGORIE: catégorie dans la matière
puis une ligne ---
puis le cours.`;
  function appliqueIA(t, remplacer) {
    const ent = {};
    const m = t.match(/^([\s\S]*?)\n-{3,}\s*\n([\s\S]*)$/);
    let corps = t;
    if (m) { corps = m[2]; m[1].split("\n").forEach((l) => { const k = l.match(/^\s*(TITRE|MATI[EÈ]RE|CAT[EÉ]GORIE)\s*:\s*(.+)$/i); if (k) ent[norm(k[1])] = k[2].trim(); }); }
    corps = corps.replace(/^```\w*\n?|```$/g, "").trim();
    if (!$("#e-titre").value.trim() && ent.titre) $("#e-titre").value = ent.titre;
    if (!$("#e-mat").value.trim() && ent.matiere) $("#e-mat").value = ent.matiere;
    if (!$("#e-cat").value.trim() && ent.categorie) $("#e-cat").value = ent.categorie;
    const ta = $("#e-txt");
    ta.value = remplacer ? corps : (ta.value.trim() ? ta.value.trimEnd() + "\n\n" : "") + corps;
    lisEditeur();
  }
  async function miseEnForme() {
    lisEditeur();
    const txt = editeur.contenu.trim();
    if (!txt) { toast("Écris ou colle d'abord le texte du cours"); return; }
    if (txt.length > 26000) { toast("Texte trop long pour l'IA en une fois : coupe-le en deux cours."); return; }
    attente("L'IA met ton cours en forme…");
    try {
      const t = await ia(`Voici un cours de génie mécanique (texte brut, peut-être mal mis en page). Remets-le en forme proprement SANS rien inventer ni supprimer d'information : garde toutes les explications, valeurs et formules. Corrige seulement les fautes évidentes.
${CONSIGNE}

COURS :
${txt}`);
      appliqueIA(t, true);
      toast("Cours mis en forme. Relis-le puis enregistre.");
    } catch (e) { toast(e.message, 4000); }
    attente("");
  }
  // Lecture des pages : une page par appel, en haute définition, avec une consigne faite pour l'écriture manuscrite.
  const CONSIGNE_MANUSCRIT = `C'est une page d'un cours de génie mécanique, souvent ÉCRITE À LA MAIN (notes d'élève ingénieur ou de technicien).
Recopie fidèlement TOUT ce qui est écrit, dans l'ordre de lecture, sans rien inventer, résumer ni corriger le fond.
Pour bien lire l'écriture manuscrite :
- appuie-toi sur le sens de la phrase et le vocabulaire de la mécanique (contrainte, moment fléchissant, effort tranchant, liaison pivot, roulement, couple, débit, pression, enthalpie, module d'Young, limite élastique, tolérance, ajustement, usinage…) ;
- symboles fréquents : σ τ ε Δ δ ω ρ μ η λ φ θ α β π Σ ∫ √ ≈ ≤ ≥ ≠ → ⇒ ∞ ° ² ³, indices (Re, Rm, Mf, Mt, Igz, I0, Fx, Vc), unités (N, N·m, MPa, GPa, bar, Pa, kW, tr/min, m/s, °C, K, J, W) ;
- abréviations courantes : « cad » = c'est-à-dire, « ds » = dans, « pr » = pour, « qd » = quand, « tjrs » = toujours, « cste » = constante : écris-les en entier ;
- les flèches ⇒ ou → restent des flèches ; les fractions s'écrivent a / b ;
- si un mot ou une valeur reste vraiment illisible, écris ta meilleure lecture entre [? et ?], par exemple [?moment?]. N'en abuse pas.
Mise en forme : ce qui est souligné, encadré, écrit en couleur ou surligné sur la feuille → ==surligné== ; les titres soulignés → ## titre ; les mots importants → **gras**.
Un schéma, un dessin, une courbe ou un tableau dessiné : décris-le en une ligne [[image NUM|description courte du schéma]] à l'endroit où il est, puis recopie les valeurs ou légendes lisibles.`;
  async function lisImages(imgs, debutNum) {
    const echecs = [];
    for (let k = 0; k < imgs.length; k++) {
      attente(imgs.length > 1 ? `L'IA lit la page ${k + 1} sur ${imgs.length}…` : "L'IA lit ta page…");
      try {
        let t;
        try { t = await ia(`${CONSIGNE_MANUSCRIT.replace("NUM", debutNum + k)}\n${k > 0 ? "C'est la suite du même cours : donne quand même les 3 lignes d'en-tête puis --- puis la suite du texte.\n" : ""}${CONSIGNE}`, [imgs[k]]); }
        catch (e) { t = await ia(`${CONSIGNE_MANUSCRIT.replace("NUM", debutNum + k)}\n${CONSIGNE}`, [imgs[k]]); } // un second essai si l'IA a calé
        appliqueIA(t, false);
      } catch (e) { echecs.push(k + 1); }
    }
    if (echecs.length) toast(`Page${echecs.length > 1 ? "s" : ""} ${echecs.join(", ")} non lue${echecs.length > 1 ? "s" : ""} : réessaie avec une photo plus nette.`, 5000);
    const doutes = ($("#e-txt").value.match(/\[\?/g) || []).length;
    if (doutes) toast(`${doutes} passage${doutes > 1 ? "s" : ""} à vérifier, marqué${doutes > 1 ? "s" : ""} [? … ?]. Touche une photo pour comparer.`, 5500);
    return echecs.length;
  }
  async function compresse(source, max = 1400, q = 0.72, net = false) {
    const img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = typeof source === "string" ? source : URL.createObjectURL(source); });
    const r = Math.min(1, max / Math.max(img.width, img.height));
    const cv = document.createElement("canvas"); cv.width = Math.round(img.width * r); cv.height = Math.round(img.height * r);
    const x = cv.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, cv.width, cv.height);
    if (net) x.filter = "contrast(1.2) brightness(1.05)"; // encre plus lisible pour l'IA
    x.drawImage(img, 0, 0, cv.width, cv.height);
    return cv.toDataURL("image/jpeg", q);
  }
  $("#add-texte").onclick = () => { ouvreEditeur(nouveau()); setTimeout(() => $("#e-titre").focus(), 50); };
  $("#add-photo").onclick = () => $("#file-photo").click();
  $("#add-pdf").onclick = () => $("#file-pdf").click();
  $("#file-photo").onchange = async (e) => {
    const fs = Array.from(e.target.files || []).slice(0, 20); e.target.value = "";
    if (!fs.length) return;
    if (!editeur) ouvreEditeur(nouveau());
    attente("Préparation des photos…");
    try {
      const pourIA = [], aGarder = [];
      for (const f of fs) { pourIA.push(await compresse(f, 2200, 0.88, true)); aGarder.push(await compresse(f, 1400, 0.72)); }
      const debut = editeur.images.length + 1;
      editeur.images.push(...aGarder); imagesEditeur();
      const ko = await lisImages(pourIA, debut);
      if (ko < fs.length) toast("Pages lues. Compare avec les photos puis enregistre.");
    } catch (err) { toast(err.message || "Impossible de lire ces photos", 4000); }
    attente("");
  };
  let pdfPret = null;
  function chargePdf() {
    if (window.pdfjsLib) return Promise.resolve();
    return pdfPret = pdfPret || new Promise((ok, ko) => { const s = document.createElement("script"); s.src = "vendor/pdf.min.js"; s.onload = () => { pdfjsLib.GlobalWorkerOptions.workerSrc = "vendor/pdf.worker.min.js"; ok(); }; s.onerror = () => ko(new Error("Lecteur PDF indisponible")); document.head.append(s); });
  }
  $("#file-pdf").onchange = async (e) => {
    const f = e.target.files && e.target.files[0]; e.target.value = "";
    if (!f) return;
    if (!editeur) ouvreEditeur(nouveau());
    attente("Lecture du PDF…");
    try {
      await chargePdf();
      const pdf = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise;
      let texte = "";
      for (let p = 1; p <= pdf.numPages; p++) {
        const tc = await (await pdf.getPage(p)).getTextContent();
        let ligne = "", y = null;
        for (const it of tc.items) { const yy = it.transform ? Math.round(it.transform[5]) : y; if (y !== null && yy !== y) { texte += ligne.trim() + "\n"; ligne = ""; } ligne += it.str + (it.hasEOL ? "\n" : " "); y = yy; }
        texte += ligne.trim() + "\n\n";
      }
      if (!$("#e-titre").value.trim()) $("#e-titre").value = f.name.replace(/\.pdf$/i, "").replace(/[_-]+/g, " ");
      if (texte.replace(/\s/g, "").length > 80 * pdf.numPages) {
        // PDF avec du vrai texte : on le récupère tel quel, puis mise en forme par l'IA si ce n'est pas trop long.
        $("#e-txt").value = ($("#e-txt").value.trim() ? $("#e-txt").value.trimEnd() + "\n\n" : "") + texte.replace(/\n{3,}/g, "\n\n").trim();
        lisEditeur();
        attente("");
        if (texte.length <= 26000) await miseEnForme();
        else toast("Texte du PDF récupéré. Il est long : tu peux le relire et l'enregistrer tel quel.", 4500);
      } else {
        // PDF scanné (des images) : on photographie chaque page et l'IA la lit.
        const n = Math.min(pdf.numPages, 20), imgs = [];
        for (let p = 1; p <= n; p++) {
          attente(`Préparation de la page ${p} sur ${n}…`);
          const page = await pdf.getPage(p), vp0 = page.getViewport({ scale: 1 }), vp = page.getViewport({ scale: Math.min(3, 2200 / Math.max(vp0.width, vp0.height)) });
          const cv = document.createElement("canvas"); cv.width = vp.width; cv.height = vp.height;
          await page.render({ canvasContext: cv.getContext("2d"), viewport: vp }).promise;
          imgs.push(cv.toDataURL("image/jpeg", 0.88));
        }
        const debut = editeur.images.length + 1;
        for (const im of imgs) editeur.images.push(await compresse(im, 1400, 0.72));
        imagesEditeur();
        await lisImages(imgs, debut);
        if (pdf.numPages > 20) toast("Seules les 20 premières pages ont été lues : ajoute la suite dans un autre cours.", 5000);
        else toast("PDF lu. Relis le texte puis enregistre.");
      }
    } catch (err) { toast(err.message || "Impossible de lire ce PDF", 4000); }
    attente("");
  };

  /* ---------- Compte et synchronisation ---------- */
  let sb = null, session = null, googleActif = false, syncEnCours = false, erreurBase = false;
  try { sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, storageKey: "mach-auth", detectSessionInUrl: true, flowType: "pkce" } }); } catch (e) {}
  async function sync() {
    if (!sb || !session || syncEnCours || !navigator.onLine) return;
    syncEnCours = true;
    try {
      const depuis = LS.get("dernier_pull_" + session.user.id, "1970-01-01T00:00:00Z");
      const { data, error } = await sb.from("rc_cours").select("*").gt("updated_at", depuis).order("updated_at").limit(1000);
      if (error) throw error;
      let max = depuis, change = false;
      for (const r of data || []) {
        const l = mesCours.find((x) => x.id === r.id);
        if (!l || !l.dirty || r.updated_at >= l.updated_at) {
          const c = { id: r.id, titre: r.titre, matiere: r.matiere, categorie: r.categorie, contenu: r.contenu, images: r.images || [], supprime: r.supprime, created_at: r.created_at, updated_at: r.updated_at, dirty: false };
          if (l) Object.assign(l, c); else mesCours.push(c);
          await DB.put(l || c); change = true;
        }
        if (r.updated_at > max) max = r.updated_at;
      }
      for (const c of mesCours.filter((x) => x.dirty)) {
        const { error: e2 } = await sb.from("rc_cours").upsert({ id: c.id, user_id: session.user.id, titre: c.titre, matiere: c.matiere, categorie: c.categorie, contenu: c.contenu, images: c.images || [], supprime: !!c.supprime, created_at: c.created_at || c.updated_at, updated_at: c.updated_at });
        if (e2) throw e2;
        c.dirty = false; await DB.put(c);
        if (c.updated_at > max) max = c.updated_at;
      }
      LS.set("dernier_pull_" + session.user.id, max);
      erreurBase = false;
      if (change) rafraichit();
    } catch (e) {
      console.warn("sync", e);
      if (!erreurBase) { erreurBase = true; if (/rc_cours|relation|schema cache/i.test(e.message || "")) toast("La sauvegarde en ligne n'est pas encore activée. Tes cours restent sur ce téléphone.", 4500); }
    }
    syncEnCours = false;
  }
  function rafraichit() { if (!editeur) route(); }
  async function initCompte() {
    if (!sb) return;
    sb.auth.onAuthStateChange((ev, s) => {
      session = s;
      if (s) {
        const meta = s.user.user_metadata || {};
        const p = (meta.given_name || meta.full_name || meta.name || "").split(" ")[0];
        if (p && !LS.get("prenom", "")) { LS.set("prenom", p); rafraichit(); }
        sync();
      }
    });
    const { data } = await sb.auth.getSession(); session = data.session;
    if (session) sync();
    fetch(CFG.url + "/auth/v1/settings", { headers: { apikey: CFG.key } }).then((r) => r.json()).then((j) => { googleActif = !!(j.external && j.external.google); }).catch(() => {});
  }
  addEventListener("online", sync);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) sync(); });

  $("#btn-compte").onclick = feuilleCompte;
  function feuilleCompte() {
    const bg = document.createElement("div"); bg.className = "sheet-bg";
    const nb = mesCours.filter((c) => !c.supprime).length;
    bg.innerHTML = `<div class="sheet" role="dialog" aria-label="Mon compte">
      <h2>Mon compte</h2>
      <div class="card">
        ${session ? `<p style="margin:0 0 4px"><b>Connecté</b> : ${esc(session.user.email || "")}</p><p class="help" style="margin:0 0 12px">Tes ${nb} cours sont sauvegardés en ligne et suivent sur tous tes appareils.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" id="s-sync">Synchroniser</button><button class="btn small danger" id="s-out">Se déconnecter</button></div>`
        : `<p class="help" style="margin:0 0 12px">Sans compte, tes cours restent sur ce téléphone. Connecte-toi pour les sauvegarder et les retrouver partout.</p>
          ${googleActif ? `<button class="btn main full" id="s-google">Continuer avec Google</button><p class="help" style="text-align:center">ou</p>` : ""}
          <input class="in" id="s-mail" type="email" placeholder="Adresse e-mail" autocomplete="email" style="margin-bottom:8px">
          <input class="in" id="s-mdp" type="password" placeholder="Mot de passe (8 caractères minimum)" autocomplete="current-password">
          <div class="two" style="margin-top:10px"><button class="btn ${googleActif ? "" : "main"}" id="s-in">Se connecter</button><button class="btn" id="s-up">Créer un compte</button></div>`}
      </div>
      <div class="card">
        <div class="switch"><span>Ton prénom</span><input class="in" id="s-prenom" value="${esc(LS.get("prenom", ""))}" style="width:55%;padding:8px 12px"></div>
        <label class="switch"><span>Afficher les cours d'exemple</span><input type="checkbox" id="s-ex" ${LS.get("exemples", true) ? "checked" : ""}></label>
        <label class="switch"><span>Thème nuit</span><input type="checkbox" id="s-nuit" ${document.documentElement.dataset.theme === "nuit" ? "checked" : ""}></label>
      </div>
      <div class="card">
        <p style="margin:0 0 10px"><b>Copie de sécurité</b></p>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" id="s-exp">Exporter mes cours</button><button class="btn small" id="s-imp">Importer une copie</button></div>
        <input type="file" id="s-file" accept="application/json,.json" class="hidden">
      </div>
      <button class="btn full" id="s-close">Fermer</button>
    </div>`;
    document.body.append(bg);
    const ferme = () => { bg.remove(); route(); };
    bg.onclick = (e) => { if (e.target === bg) ferme(); };
    $("#s-close", bg).onclick = ferme;
    $("#s-prenom", bg).onchange = (e) => LS.set("prenom", e.target.value.trim());
    $("#s-ex", bg).onchange = (e) => LS.set("exemples", e.target.checked);
    $("#s-nuit", bg).onchange = (e) => { const n = e.target.checked; document.documentElement.dataset.theme = n ? "nuit" : ""; LS.set("theme", n ? "nuit" : "clair"); try { localStorage.setItem("ap_theme", n ? "nuit" : "clair"); } catch (_) {} $('meta[name="theme-color"]').content = n ? "#1d1730" : "#fbf6ef"; };
    $("#s-exp", bg).onclick = () => {
      const data = JSON.stringify({ appli: "Mach 1", date: now(), cours: mesCours.filter((c) => !c.supprime).map(({ dirty, ...c }) => c), progression: { exos: LS.get("exos", {}), revises: LS.get("revises", {}), vus: LS.get("vus", {}), activite: LS.get("activite", {}) } }, null, 1);
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type: "application/json" })); a.download = `mach-cours-${now().slice(0, 10)}.json`; a.click();
    };
    $("#s-imp", bg).onclick = () => $("#s-file", bg).click();
    $("#s-file", bg).onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const j = JSON.parse(await f.text()); let n = 0;
        for (const c of j.cours || []) { if (!c.id || !c.titre) continue; const l = mesCours.find((x) => x.id === c.id); if (l && l.updated_at >= c.updated_at) continue; await enregistre({ ...c, supprime: false }); n++; }
        const P = j.progression || {};
        for (const k of ["exos", "revises", "vus", "activite"]) if (P[k] && typeof P[k] === "object") LS.set(k, { ...P[k], ...LS.get(k, {}) });
        toast(`${n} cours importé${n > 1 ? "s" : ""}`);
      } catch (_) { toast("Fichier illisible"); }
    };
    if (session) {
      $("#s-sync", bg).onclick = async () => { await sync(); toast(erreurBase ? "Synchronisation impossible pour l'instant" : "Cours à jour"); };
      $("#s-out", bg).onclick = async () => { await sb.auth.signOut(); session = null; ferme(); toast("Déconnecté. Tes cours restent sur ce téléphone."); };
    } else if (sb) {
      if (googleActif) $("#s-google", bg).onclick = () => sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname } });
      const cred = () => ({ email: $("#s-mail", bg).value.trim(), password: $("#s-mdp", bg).value });
      $("#s-in", bg).onclick = async () => { const { error } = await sb.auth.signInWithPassword(cred()); if (error) toast(error.message.includes("Invalid") ? "E-mail ou mot de passe incorrect" : error.message, 4000); else { toast("Connecté"); ferme(); } };
      $("#s-up", bg).onclick = async () => {
        const c = cred(); if (c.password.length < 8) { toast("Mot de passe : 8 caractères minimum"); return; }
        const { data, error } = await sb.auth.signUp({ ...c, options: { emailRedirectTo: location.origin + location.pathname } });
        if (error) toast(error.message, 4000); else if (!data.session) toast("Compte créé : ouvre le mail de confirmation, puis reviens te connecter.", 5000); else { toast("Compte créé"); ferme(); }
      };
    }
  }

  /* ---------- Démarrage ---------- */
  (async function () {
    try { await DB.open(); mesCours = await DB.all(); } catch (e) { toast("Stockage indisponible sur ce navigateur"); }
    route();
    initCompte();
  })();
})();

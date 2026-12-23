// Hub: guide list, search across every guide (search-index.js, generated), and the language comparison (compare.js).
(function () {
  const { $, esc, store, LANG, highlight, copy } = MT;
  const SERIES = window.SERIES || [], LESSONS = window.LESSONS || {};
  const GUIDES = window.GUIDES, INDEX = window.SEARCH_INDEX || [], CMP = window.COMPARE || [];
  const nameOf = Object.fromEntries(GUIDES.map(g => [g.id, g.name]));
  $("#app").innerHTML = `<div class="layout no-side"><main id="main" class="main" tabindex="-1"></main></div>`;
  $("#menu-btn").remove();
  const main = $("#main");
  INDEX.forEach(e => (e.hay = [e.g, nameOf[e.g], LANG[e.l]?.name, e.cat, e.sum, ...e.syn.flat()].join(" ")));

  // ── Quick lookup: finds single syntax rows, so the answer shows up without opening a page ──
  const ROWS = INDEX.filter(e => !e.lesson).flatMap(e => e.syn.map(([code, what]) => ({ e, code, what,
    row: (code + " " + what).toLowerCase(), head: e.title.toLowerCase().split(/[^a-z0-9+#]+/), title: (e.title + " " + (e.tags || []).join(" ")).toLowerCase(), where: `${e.g} ${LANG[e.l]?.name || ""} ${nameOf[e.g]}`.toLowerCase() })));
  // Short words such as "c" or "in" must match a whole word; longer ones can match part of one ("sort" finds "sorted").
  const has = (text, w) => w.length > 2 ? text.includes(w) : text.split(/[^a-z0-9+#]+/).includes(w);
  // Words that mean the same thing here. A synonym counts for less than the word you typed. Add groups freely.
  const SAME = ["descending reverse reversed reverseorder largest -rn", "duplicates duplicate unique distinct dedupe", "delete remove erase drop rm discard", "list array vector arraylist",
    "map dict dictionary hashmap hash", "append add push", "length size len count", "print output echo println printf", "folder directory dir folders", "function method def", "join concat concatenate combine",
    "convert parse cast", "loop for while iterate", "error exception errors exceptions", "thread threads parallel concurrent", "null none nullptr nullopt optional missing", "random rand", "copy clone duplicate cp",
    "search find grep", "replace substitute sub sed", "uppercase upper toupper", "lowercase lower tolower", "time date datetime clock", "sleep wait pause", "lambda anonymous", "substring slice substr"].map(g => g.split(" "));
  const alike = w => [...new Set(SAME.filter(g => g.includes(w)).flat())].filter(x => x !== w);
  function lookup(q) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean), out = [];
    ROWS.forEach((r, i) => {
      let score = 0, own = false;
      for (const w of words) {
        const at = r.where.split(/[^a-z0-9+#]+/).includes(w);
        if (at) score += 3;
        else if (has(r.row, w)) { score += r.row.split(/[^a-z0-9+#]+/).includes(w) ? 6 : 4; own = true; }
        else if (has(r.title, w)) { score += 3; own = true; }
        else if (alike(w).some(x => r.row.split(/[^a-z0-9+#-]+/).includes(x))) { score += 3; own = true; }
        else if (alike(w).some(x => has(r.title, x))) { score += 1; own = true; }
        else return;
        if (!at && r.head.some(h => h === w || h === w + "s" || h + "s" === w)) score += 4;   // the topic itself is about this word
      }
      if (own) out.push([score, i, r]);
    });
    return out.sort((a, b) => b[0] - a[0] || a[1] - b[1]).map(x => x[2]);
  }

  const card = g => {
    const n = INDEX.filter(e => e.g === g.id).length;
    const inner = `<span class="glyph" aria-hidden="true">${esc(g.glyph)}</span>`;
    if (g.status === "planned") return `<div class="guide-card planned">${inner}<b>${esc(g.name)}</b><span>${esc(g.desc)}</span></div>`;
    if (g.status === "external") return `<div class="guide-card">${inner}<b>${esc(g.name)}</b><span>${esc(g.desc)}</span><div class="card-links"><a href="${esc(g.url)}">Open site ↗</a></div></div>`;
    return `<div class="guide-card">${inner}<b>${esc(g.name)}</b><span>${esc(g.desc)}</span><div class="card-links"><a href="${g.id}/index.html#sheet">Cheat sheet</a><a href="${g.id}/index.html">All ${n} topics</a></div></div>`;
  };
  const done = new Set((() => { try { return JSON.parse(store.get("mehtut-done-series")) || []; } catch { return []; } })());
  const lessonGrid = () => `<ol class="workflow lessons">${SERIES.map((s, i) => `<li${done.has(s.id) ? ' class="done"' : ""}><a href="#lesson/${s.id}"><i>${done.has(s.id) ? "✓ Done" : i + 1}</i><b>${esc(s.title)}</b><span>${esc(s.idea)}</span></a></li>`).join("")}</ol>`;
  function home(q = "", at = "") {
    const next = SERIES.find(s => !done.has(s.id)), n = SERIES.indexOf(next) + 1;
    main.innerHTML = `<div class="home"><section class="hero hero-hub"><p class="eyebrow">meh.Tutorials</p><h1>What do you need to look up<i>?</i></h1>
        <div class="hub-search"><input id="hub-q" type="search" placeholder="Try: sort descending   python read file   java map" autocomplete="off" spellcheck="false" aria-label="Search every guide" value="${esc(q)}"></div></section>
      <div class="hits" id="hits" aria-live="polite"></div>
      <h2 id="guides">Guides</h2><div class="guide-grid">${GUIDES.filter(g => g.status !== "planned").map(card).join("")}</div>
      <h2>The same task in every language</h2>
      <ol class="task-links">${CMP.map(t => `<li><a href="#compare/${t.id}">${esc(t.title)}</a></li>`).join("")}</ol>
      <h2 id="lessons">Lessons: start from zero</h2><p class="lead">${SERIES.length} short lessons, each shown in every language. ${next ? `<a href="#lesson/${next.id}">${done.size ? `Continue with lesson ${n}` : "Start lesson 1"}</a>` : "All done."}</p>${lessonGrid()}
      <h2>Planned</h2><div class="guide-grid">${GUIDES.filter(g => g.status === "planned").map(card).join("")}</div></div>`;
    const input = $("#hub-q");
    let all = false;
    const draw = () => {
      const v = input.value.trim(), rows = v ? lookup(v) : [], pages = v ? MT.search(INDEX, v).slice(0, 6) : [], shown = all ? rows : rows.slice(0, 10);
      const tasks = v ? CMP.filter(t => v.toLowerCase().split(/\s+/).every(w => has((t.title + " " + t.note).toLowerCase(), w))).slice(0, 3) : [];
      $("#hits").innerHTML = !v ? "" : !rows.length && !pages.length && !tasks.length ? `<p class="nav-empty">No matches for “${esc(v)}”. Try fewer or simpler words.</p>` :
        (rows.length ? `<table class="quick">${shown.map((r, i) => `<tr><td class="ql">${esc(LANG[r.e.l]?.name || nameOf[r.e.g])}</td><td class="qc"><code>${esc(r.code)}</code></td><td>${esc(r.what)} <a href="${r.e.g}/index.html#${r.e.id}">${esc(r.e.title)}</a></td><td class="qb"><button type="button" data-row="${i}" aria-label="Copy this code">Copy</button></td></tr>`).join("")}</table>` : "") +
        (rows.length > shown.length ? `<button class="btn ghost more" type="button">Show all ${rows.length}</button>` : "") +
        (pages.length || tasks.length ? `<p class="hit-pages">Full examples: ${[...tasks.map(t => `<a href="#compare/${t.id}">${esc(t.title)} (all languages)</a>`), ...pages.map(e => `<a href="${e.g}/index.html#${e.id}">${esc(e.title)} (${esc(nameOf[e.g])})</a>`)].join("")}</p>` : "");
      $("#hits").querySelectorAll("[data-row]").forEach(b => b.onclick = () => copy(shown[b.dataset.row].code, b));
      const more = $("#hits .more"); if (more) more.onclick = () => { all = true; draw(); };
    };
    input.oninput = () => { all = false; draw(); history.replaceState(null, "", input.value.trim() ? "#q=" + encodeURIComponent(input.value.trim()) : location.pathname + location.search); };
    input.onkeydown = e => { if (e.key === "Enter") $("#hits a")?.click(); if (e.key === "Escape") { input.value = ""; input.oninput(); } };
    draw();
    if (!at && matchMedia("(pointer: fine)").matches) input.focus({ preventScroll: true });   // ready to type, without popping up a phone keyboard
    if (at) $("#" + at).scrollIntoView(); else main.scrollTop = 0;
    document.title = "meh.Tutorials";
  }
  const LANGS = ["python", "c", "cpp", "java", "bash"];
  let on = (() => { try { const v = JSON.parse(store.get("mehtut-compare")); return Array.isArray(v) && v.length ? v.filter(l => LANGS.includes(l)) : LANGS.slice(); } catch { return LANGS.slice(); } })();
  if (!on.length) on = LANGS.slice();
  const langBar = () => `<div class="langs" role="group" aria-label="Languages">${LANGS.map(l => `<button type="button" data-l="${l}" aria-pressed="${on.includes(l)}">${LANG[l].name}</button>`).join("")}</div>`;
  // Show or hide languages; the choice is remembered and shared by both side-by-side pages.
  function wireLangs(redraw) {
    main.querySelectorAll(".langs [data-l]").forEach(b => b.onclick = () => {
      const l = b.dataset.l, top = main.scrollTop;
      on = on.includes(l) ? (on.length > 1 ? on.filter(x => x !== l) : on) : [...on, l];
      store.set("mehtut-compare", JSON.stringify(on)); redraw(); main.scrollTop = top;
      main.querySelector(`[data-l="${l}"]`).focus({ preventScroll: true });
    });
  }
  const block = (l, code, out, bar = "") => `<div class="code-wrap"><div class="code-bar"><span>${LANG[l].name}</span>${bar}</div><pre><code class="language-${LANG[l].hl}">${esc(code)}</code></pre>${out ? `<div class="mini-out"><b>Output</b><pre>${esc(out)}</pre></div>` : ""}</div>`;

  function lesson(id) {
    const i = SERIES.findIndex(s => s.id === id), s = SERIES[i], by = LESSONS[id] || {}, prev = SERIES[i - 1], next = SERIES[i + 1];
    const langs = LANGS.filter(l => on.includes(l) && by[l]), task = by.python?.task;
    main.innerHTML = `<div class="compare"><div class="crumbs"><a href="#lessons">Part 1: Foundations</a><span class="sep">/</span><span>Lesson ${i + 1} of ${SERIES.length}</span></div>
      <h1 style="margin-top:14px">${esc(s.title)}</h1><p class="summary">${esc(s.idea)}</p>
      <section class="sec sec-when"><h2>What to notice</h2><div class="when-box"><ul class="clean">${s.notice.map(n => `<li>${esc(n)}</li>`).join("")}</ul></div></section>
      ${langBar()}
      <div class="cmp-grid lesson-grid">${langs.map(l => block(l, by[l].code, by[l].out, `<button class="copy-btn" type="button" data-copy="${l}">Copy</button>`)).join("")}</div>
      <section class="sec sec-task"><h2>Your turn</h2><div class="task"><p>${esc(task || "")}</p><div class="langs" id="try-langs" role="group" aria-label="Language for your answer">${LANGS.map(l => `<button type="button" data-try="${l}">${LANG[l].name}</button>`).join("")}</div><div class="try-host"></div><p class="try-note" id="try-help"></p>
        <label class="mark"><input type="checkbox" id="mark-done"${done.has(id) ? " checked" : ""}> Mark lesson ${i + 1} as done</label></div></section>
      <nav class="pager" aria-label="Previous and next"><span>${prev ? `<a href="#lesson/${prev.id}"><small>← Lesson ${i}</small>${esc(prev.title)}</a>` : ""}</span><span style="text-align:right">${next ? `<a href="#lesson/${next.id}"><small>Lesson ${i + 2} →</small>${esc(next.title)}</a>` : `<a href="#compare"><small>Part 2 →</small>Everyday tasks</a>`}</span></nav></div>`;
    wireLangs(() => lesson(id));
    main.querySelectorAll("[data-copy]").forEach(b => b.onclick = () => copy(by[b.dataset.copy].code, b));
    // Editor for the exercise, in any of the languages; the last one used is remembered.
    let ed = null;
    const pick = l => {
      if (window.PyRunner?.busy) PyRunner.stop();
      ed?.destroy?.(); ed = mountExercise(main.querySelector(".try-host"), l, id);
      store.set("mehtut-try-lang", l);
      main.querySelectorAll("[data-try]").forEach(b => b.setAttribute("aria-pressed", b.dataset.try === l));
      $("#try-help").innerHTML = by[l]?.task ? `Stuck? The <a href="${by[l].guide}/index.html#${id}">${LANG[l].name} page</a> has step-by-step help and a solution.` : `Stuck? The ${LANG[l].name} program above uses everything you need.`;
    };
    main.querySelectorAll("[data-try]").forEach(b => b.onclick = () => pick(b.dataset.try));
    const last = store.get("mehtut-try-lang");
    pick(LANGS.includes(last) ? last : "python");
    $("#mark-done").onchange = e => { e.target.checked ? done.add(id) : done.delete(id); store.set("mehtut-done-series", JSON.stringify([...done])); };
    highlight(main); document.title = `${s.title} · meh.Tutorials`;
  }

  function compare(at) {
    main.innerHTML = `<div class="compare"><p class="eyebrow">Part 2: Everyday tasks</p><h1>The same task, side by side</h1>
      <p class="summary">Pick the languages you know and the one you're learning. Every snippet was compiled and run; the usual imports and <code>main</code> are left out to keep them short.</p>
      ${langBar()}
      ${CMP.map(t => `<section class="cmp" id="cmp-${t.id}"><h2>${esc(t.title)}</h2><p>${esc(t.note)}</p><div class="cmp-grid">${LANGS.filter(l => on.includes(l) && t[l]).map(l => block(l, [].concat(t[l]).join("\n\n"))).join("")}</div></section>`).join("")}</div>`;
    wireLangs(() => compare());
    highlight(main); document.title = "Everyday tasks · meh.Tutorials";
    if (at) document.getElementById("cmp-" + at)?.scrollIntoView();
  }
  document.addEventListener("keydown", ev => { if (ev.key === "/" && $("#hub-q") && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) { ev.preventDefault(); $("#hub-q").focus(); } });
  function route() {
    const [h, id] = location.hash.slice(1).split("/");
    main.scrollTop = 0;
    if (h === "lesson" && SERIES.some(s => s.id === id)) lesson(id);
    else if (h === "compare") compare(id);
    else home(h.startsWith("q=") ? decodeURIComponent(location.hash.slice(3)) : "", /^(lessons|guides)$/.test(h) ? h : "");
  }
  addEventListener("hashchange", route); route();
})();

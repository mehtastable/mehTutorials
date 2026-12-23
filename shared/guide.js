// Guide engine: sidebar, search, entry pages, printable cheat sheet, playground, routing.
// A guide supplies window.GUIDE (guide.js), window.ENTRIES (content/*.js) and window.OUTPUTS (outputs.js, generated).
(function () {
  const { $, esc, store, root, guide, LANG, copy, highlight } = MT;
  const G = window.GUIDE, OUT = window.OUTPUTS || {}, VERS = window.TOOLCHAIN || {};
  const CATS = G.groups.flatMap(g => g.categories);
  const ENTRIES = CATS.flatMap(c => window.ENTRIES.filter(e => e.cat === c));
  const byId = Object.fromEntries(ENTRIES.map(e => [e.id, e]));
  const langOf = e => e.lang || G.lang;
  const isPy = G.lang === "python";
  const LESSONS = ENTRIES.filter(e => e.lesson).sort((a, b) => a.lesson - b.lesson);
  // Lessons marked as done, remembered in this browser only.
  const DONE = `mehtut-done-${G.id}`;
  const done = new Set((() => { try { return JSON.parse(store.get(DONE)) || []; } catch { return []; } })());
  const setDone = (id, on) => { on ? done.add(id) : done.delete(id); store.set(DONE, JSON.stringify([...done])); };
  ENTRIES.forEach(e => (e.hay = [e.cat, e.sum, ...(e.syn || []).flat(), LANG[langOf(e)].name].join(" ")));

  $("#app").innerHTML = `<div class="layout">
    <aside id="sidebar" class="sidebar"><div class="search-wrap"><input id="search" type="search" placeholder="Search ${esc(G.name)}  ( / )" autocomplete="off" aria-label="Search ${esc(G.name)}"></div><nav id="nav" aria-label="Topics"></nav></aside>
    <main id="main" class="main" tabindex="-1"></main></div>`;
  const nav = $("#nav"), main = $("#main"), search = $("#search"), sidebar = $("#sidebar");
  $("#menu-btn").onclick = () => sidebar.classList.toggle("open");
  const title = t => (document.title = (t ? t + " · " : "") + `${G.name} · meh.Tutorials`);
  const hashId = () => decodeURIComponent(location.hash.replace(/^#\/?/, "").replace(/\/try$/, ""));   // "#first-loops/try" opens at the exercise

  // ── Sidebar ──
  const KEY = `mehtut-nav-${G.id}`;
  const open = new Set((() => { try { return JSON.parse(store.get(KEY)) || ["g:" + G.groups[0].name]; } catch { return ["g:" + G.groups[0].name]; } })());
  const saveNav = () => store.set(KEY, JSON.stringify([...open]));
  const chev = `<svg class="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`;
  function renderNav() {
    const q = search.value.trim(), cur = hashId();
    const link = e => `<a class="nav-link${e.id === cur ? " active" : ""}" href="#${e.id}">${e.lesson ? `${done.has(e.id) ? "✓" : e.lesson + "."} ` : ""}${esc(e.title)}</a>`;
    if (q) {
      const hits = MT.search(ENTRIES, q);
      nav.innerHTML = hits.length ? hits.map(link).join("") : `<div class="nav-empty">No matches for “${esc(q)}”. <a href="${root}/index.html#q=${encodeURIComponent(q)}">Search every guide</a></div>`;
      return;
    }
    const feat = (id, label) => `<a class="nav-link nav-feature${cur === id ? " active" : ""}" href="#${id}">${label} →</a>`;
    let html = `<div class="nav-guides"><a href="${root}/index.html">All lessons</a>${GUIDES.filter(g => g.status === "live" && g.id !== G.id).map(g => `<a href="${root}/${g.id}/index.html">${esc(g.name)}</a>`).join("")}</div>` + feat("sheet", "Cheat sheet") + (isPy ? feat("playground", "Playground") : "");
    for (const g of G.groups) {
      const total = ENTRIES.filter(e => g.categories.includes(e.cat)).length, gOpen = open.has("g:" + g.name);
      const inner = g.categories.map(c => {
        const items = ENTRIES.filter(e => e.cat === c), one = g.categories.length === 1, cOpen = one || open.has("c:" + c);
        if (!items.length) return "";
        return `<div class="nav-cat${cOpen ? " open" : ""}">${one ? "" : `<button class="nav-toggle cat" data-key="c:${esc(c)}" aria-expanded="${cOpen}">${chev}<span>${esc(c)}</span><em>${items.length}</em></button>`}
          ${cOpen ? `<div class="nav-items">${items.map(link).join("")}</div>` : ""}</div>`;
      }).join("");
      html += `<div class="nav-group${gOpen ? " open" : ""}${g.categories.includes(byId[cur]?.cat) ? " has-current" : ""}">
        <button class="nav-toggle group" data-key="g:${esc(g.name)}" aria-expanded="${gOpen}">${chev}<span>${esc(g.name)}</span><em>${total}</em></button>${gOpen ? `<div class="nav-cats">${inner}</div>` : ""}</div>`;
    }
    nav.innerHTML = html;
    nav.querySelectorAll(".nav-toggle").forEach(b => b.onclick = () => { const k = b.dataset.key; open.has(k) ? open.delete(k) : open.add(k); saveNav(); renderNav(); });
  }
  search.addEventListener("input", renderNav);
  search.addEventListener("keydown", ev => {
    if (ev.key === "Enter") { const f = nav.querySelector(".nav-link:not(.nav-feature)"); if (f) { location.hash = f.getAttribute("href"); search.blur(); } }
    if (ev.key === "Escape") { search.value = ""; renderNav(); search.blur(); }
  });
  document.addEventListener("keydown", ev => {
    if (ev.key === "/" && !ev.metaKey && !ev.ctrlKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) { ev.preventDefault(); search.focus(); search.select(); }
  });

  // ── Entry page ──
  const LOCAL = {
    python: ["try.py", "python3 try.py"], c: ["try.c", "gcc -Wall try.c -o try && ./try"], java: ["Main.java", "java Main.java"], bash: ["try.sh", "bash try.sh"],
  };
  function tryHTML(lang) {
    const [file, cmd] = LOCAL[lang] || [];
    const local = file ? `save your answer as <code>${file}</code> and run <code>${esc(cmd)}</code> in a terminal` : "";
    return STARTER[lang] ? `<p class="try-note">Type your answer here and press Run. It's saved in this browser.${local ? ` To do it on your own machine, ${local}.` : ""}</p><div class="try-host"></div>` : "";
  }
  const list = items => `<ul class="clean">${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;
  const rows = syn => syn.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("");
  function renderEntry(e) {
    const i = ENTRIES.indexOf(e), prev = ENTRIES[i - 1], next = ENTRIES[i + 1], L = LANG[langOf(e)];
    const group = G.groups.find(g => g.categories.includes(e.cat)).name, tested = e.id in OUT;
    const canRun = tested && !e.desktop && !!STARTER[langOf(e)];
    main.innerHTML = `<article>
      <div class="crumbs"><span>${esc(group)}</span>${group !== e.cat ? `<span class="sep">/</span><span>${esc(e.cat)}</span>` : ""}
        ${G.id === "cpp" && /^c(pp)?$/.test(langOf(e)) ? `<em class="badge std">${L.name}</em>` : ""}${e.std ? `<em class="badge std">${esc(e.std)}</em>` : ""}</div>
      ${e.lesson ? `<p class="eyebrow lesson-no">Lesson ${e.lesson} of ${LESSONS.length}</p>` : ""}<h1>${esc(e.title)}</h1><p class="summary">${esc(e.sum)}</p>
      <div class="tags">${(e.tags || []).map(t => `<button class="tag">${esc(t)}</button>`).join("")}</div>
      ${e.steps?.length ? `<section class="sec sec-when"><h2>Step by step</h2><div class="when-box"><ol class="steps">${e.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></div></section>` : ""}
      ${e.when?.length ? `<section class="sec sec-when"><h2>When to use</h2><div class="when-box">${list(e.when)}</div></section>` : ""}
      ${e.syn?.length ? `<section class="sec sec-params"><h2>Syntax at a glance</h2><table class="params">${rows(e.syn)}</table></section>` : ""}
      <section class="sec sec-code"><h2>Example</h2>
        ${e.norun ? `<p class="run-note"><b>Not run in testing.</b> ${esc(e.norun)}</p>` : ""}
        <div class="code-wrap"><div class="code-bar"><span>${L.name} · ${langOf(e) === "java" ? "Main.java" : langOf(e) === "bash" ? "terminal" : `${esc(e.id.replace(/-/g, "_"))}_demo.${L.ext}`}${tested ? ` <em class="badge ok">tested</em>` : ""}</span>
          <span class="code-actions">${canRun ? `<button class="run-open-btn" type="button">▶ Edit and run</button>` : ""}<button class="copy-btn" type="button">Copy</button></span></div>
          <pre><code class="language-${L.hl}">${esc(e.code)}</code></pre><div class="runner-host" hidden></div></div></section>
      ${tested ? `<section class="sec sec-output"><h2>Output</h2><pre class="out">${esc(OUT[e.id] || "(no output)")}</pre>
        <p class="how">Captured from a real run: ${esc(VERS[langOf(e)]?.version || "")} · <code>${esc(VERS[langOf(e)]?.command || "")}</code></p></section>` : ""}
      ${e.task ? `<section class="sec sec-task"><h2>Your turn</h2><div class="task"><p>${esc(e.task)}</p>${tryHTML(langOf(e))}<details><summary>Show a solution</summary>
        <pre><code class="language-${L.hl}">${esc(e.solution)}</code></pre>${OUT[e.id + "~solution"] ? `<p class="sol-out">Prints:</p><pre class="out">${esc(OUT[e.id + "~solution"])}</pre>` : ""}</details>
        <label class="mark"><input type="checkbox" id="mark-done"${done.has(e.id) ? " checked" : ""}> Mark lesson ${e.lesson} as done</label></div></section>` : ""}
      ${e.gotchas?.length ? `<section class="sec sec-gotchas"><h2>Gotchas</h2><div class="callout">${list(e.gotchas)}</div></section>` : ""}
      ${e.docs?.length ? `<section class="sec sec-docs"><h2>Docs &amp; sources</h2><ul class="docs">${e.docs.map(([l, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a></li>`).join("")}</ul></section>` : ""}
      ${e.see?.length ? `<p class="see">See also: ${e.see.map(s => `<a href="#${s}">${esc(byId[s].title)}</a>`).join(" · ")}</p>` : ""}
      ${e.lesson ? `<p class="see">Same lesson, other languages: <a href="${root}/index.html#lesson/${e.id}">see it side by side</a></p>` : ""}
      <nav class="pager" aria-label="Previous and next"><span>${prev ? `<a href="#${prev.id}"><small>← Previous</small>${esc(prev.title)}</a>` : ""}</span><span style="text-align:right">${next ? `<a href="#${next.id}"><small>Next →</small>${esc(next.title)}</a>` : ""}</span></nav>
    </article>`;
    highlight(main);
    main.querySelector(".copy-btn").onclick = ev => copy(e.code, ev.currentTarget);
    main.querySelectorAll(".tag").forEach(t => t.onclick = () => { search.value = t.textContent; renderNav(); sidebar.classList.add("open"); });
    const tryHost = main.querySelector(".try-host");
    if (tryHost) mountExercise(tryHost, langOf(e), e.id);
    const mark = $("#mark-done");
    if (mark) mark.onchange = () => { setDone(e.id, mark.checked); renderNav(); };
    const run = main.querySelector("button.run-open-btn");
    if (run) run.onclick = () => {
      const host = main.querySelector(".runner-host"), pre = main.querySelector(".code-wrap > pre");
      if (host.hidden) { pre.hidden = true; host.hidden = false; run.textContent = "Show original"; mountEditor(host, { lang: langOf(e), code: e.code, onReset() {} }).run(); }
      else { if (window.PyRunner?.busy) PyRunner.stop(); host.innerHTML = ""; host.hidden = true; pre.hidden = false; run.textContent = "▶ Edit and run"; }
    };
    title(e.title);
  }

  // ── Cheat sheet: every entry's syntax table on one printable page ──
  function renderSheet() {
    main.innerHTML = `<div class="sheet"><p class="eyebrow">${esc(G.name)}</p><h1>${esc(G.name)} cheat sheet</h1>
      <p class="summary">Every reference table in this guide on one page. Click a heading for a full example.</p>
      <div class="sheet-tools"><input type="search" id="sheet-q" placeholder="Filter rows" aria-label="Filter rows"><button class="btn ghost" id="sheet-print" type="button">Print or save as PDF</button></div>
      <div id="sheet-body"></div></div>`;
    const draw = () => {
      const words = $("#sheet-q").value.toLowerCase().split(/\s+/).filter(Boolean);
      const hit = (e, r) => { const t = (e.title + " " + r.join(" ")).toLowerCase(); return words.every(w => t.includes(w)); };
      $("#sheet-body").innerHTML = G.groups.map(g => {
        const cards = ENTRIES.filter(e => g.categories.includes(e.cat) && e.syn?.length && !e.lesson).map(e => {
          const r = e.syn.filter(x => hit(e, x));
          return r.length ? `<section class="sheet-card"><h3><a href="#${e.id}">${esc(e.title)}</a></h3><table>${rows(r)}</table></section>` : "";
        }).join("");
        return cards ? `<h2 class="sheet-group">${esc(g.name)}</h2><div class="sheet-cols">${cards}</div>` : "";
      }).join("") || `<p class="nav-empty">No rows match.</p>`;
    };
    $("#sheet-q").oninput = draw; $("#sheet-print").onclick = () => print(); draw();
    title("Cheat sheet");
  }

  // ── Playground (Python only) ──
  let pgCode = null;
  function renderPlayground() {
    main.innerHTML = `<div class="playground"><p class="eyebrow">Python playground</p><h1>Try Python in your browser</h1>
      <p class="summary">Runs on your computer in this tab (Pyodide ${esc(PYODIDE_INFO.version)}, Python ${esc(PYODIDE_INFO.python)}); your code isn't sent to a server. The first run downloads Python. Variables stay between runs. ${"Ctrl/⌘"}+Enter runs.</p>
      <div class="pg-runner"></div><p class="pg-hint" style="margin-top:14px">No keyboard <code>input()</code>, threads, subprocesses or direct network sockets here. For those, run Python locally.</p></div>`;
    const starter = `# Edit me, then press Run\nfrom collections import Counter\n\ntext = "the quick brown fox jumps over the lazy dog the end"\nfor word, n in Counter(text.split()).most_common(3):\n    print(f"{word:<8}{n}")`;
    const r = mountRunner(main.querySelector(".pg-runner"), { code: starter, keep: true, onReset() { pgCode = null; } });
    r.setCode(pgCode ?? starter);
    r.textarea.addEventListener("input", () => (pgCode = r.textarea.value));
    title("Playground");
  }

  // ── Guide home ──
  function renderHome() {
    const nextUp = LESSONS.find(e => !done.has(e.id));
    const tested = ENTRIES.filter(e => e.id in OUT).length, nrows = ENTRIES.reduce((n, e) => n + (e.lesson ? 0 : e.syn?.length || 0), 0);
    main.innerHTML = `<div class="home"><section class="hero"><p class="eyebrow">meh.Tutorials · ${esc(G.name)}</p><h1>${esc(G.headline)}<i>.</i></h1><p>${esc(G.intro)} Press <kbd>/</kbd> to search.</p>
        <div class="stats"><div><b>${ENTRIES.length}</b><span>lessons and topics</span></div><div><b>${nrows}</b><span>syntax rows</span></div><div><b>${tested}</b><span>examples run and checked</span></div></div>
        <div class="hero-actions">${nextUp ? `<a class="btn primary" href="#${nextUp.id}">${done.size ? `Continue: lesson ${nextUp.lesson}` : "Start lesson 1"}</a>` : ""}<a class="btn ${nextUp ? "ghost" : "primary"}" href="#sheet">Cheat sheet</a>${isPy ? `<a class="btn ghost" href="#playground">Playground</a>` : ""}<a class="btn ghost" href="${root}/index.html#compare">Compare languages</a></div></section>
      <h2>Foundations</h2><p class="lead">New to ${esc(G.name)}? Do these in order. Each one is short and ends with an exercise.</p>
      <ol class="workflow lessons">${LESSONS.map(e => `<li${done.has(e.id) ? ' class="done"' : ""}><a href="#${e.id}"><i>${done.has(e.id) ? "✓ Done" : e.lesson}</i><b>${esc(e.title)}</b><span>${esc(e.sum)}</span></a></li>`).join("")}</ol>
      <h2>Which one should I use?</h2>
      <div class="scroll"><table class="guide picks"><tr><th>You need</th><th>Reach for</th><th>Why</th></tr>${G.picks.map(([need, use, id, why]) => `<tr><td>${esc(need)}</td><td data-l="Reach for"><a href="#${id}">${esc(use)}</a></td><td data-l="Why">${esc(why)}</td></tr>`).join("")}</table></div>
      <h2>Reference topics</h2>
      <div class="cat-grid">${CATS.filter(c => c !== "Foundations").map(c => { const it = ENTRIES.filter(e => e.cat === c); return it.length ? `<div class="cat-card"><h3>${esc(c)}<span>${it.length}</span></h3>${it.map(e => `<a href="#${e.id}">${esc(e.title)}</a>`).join("")}</div>` : ""; }).join("")}</div>
      <p class="footnote">${esc(G.footnote)}</p></div>`;
    title("");
  }

  function route() {
    const id = hashId();
    if (window.PyRunner && PyRunner.busy) PyRunner.stop();
    if (id === "sheet") renderSheet();
    else if (id === "playground" && isPy) renderPlayground();
    else if (byId[id]) { open.add("c:" + byId[id].cat); open.add("g:" + G.groups.find(g => g.categories.includes(byId[id].cat)).name); saveNav(); renderEntry(byId[id]); }
    else renderHome();
    renderNav();
    main.scrollTop = 0; main.focus({ preventScroll: true });
    if (location.hash.endsWith("/try")) requestAnimationFrame(() => main.querySelector(".sec-task")?.scrollIntoView()); sidebar.classList.remove("open");
    nav.querySelector(".nav-link.active")?.scrollIntoView({ block: "nearest" });
  }
  addEventListener("hashchange", route); route();
})();

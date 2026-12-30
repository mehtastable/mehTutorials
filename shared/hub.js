// Home page: the course list (guides.js), the side-by-side course (series.js, lessons.js) and the everyday tasks (compare.js).
(function () {
  const { $, esc, store, LANG, REF, highlight, copy } = MT;
  const SERIES = window.SERIES || [], LESSONS = window.LESSONS || {};
  const GUIDES = window.GUIDES, CMP = window.COMPARE || [];
  $("#app").innerHTML = `<div class="layout no-side"><main id="main" class="main" tabindex="-1"></main></div>`;
  $("#menu-btn").remove();
  const main = $("#main");
  // A lesson with "part" starts a new part; the ones before the first are "Basics".
  const PARTS = SERIES.reduce((all, s, i) => { if (s.part || !all.length) all.push([s.part || "Basics", []]); all.at(-1)[1].push([s, i + 1]); return all; }, []);
  const lessonGrid = () => PARTS.map(([name, ss]) => `<h3 class="course-group">${esc(name)}</h3><ol class="workflow lessons">${ss.map(([s, n]) => `<li><a href="#lesson/${s.id}"><i>${n}</i><b>${esc(s.title)}</b><span>${esc(s.idea)}</span></a></li>`).join("")}</ol>`).join("");
  // One card per course. Most courses teach the lessons in series.js; SQL has its own (first, lessons in guides.js).
  function card({ glyph, name, desc, list, link, first = SERIES[0]?.id, lessons = SERIES.length }) {
    return `<div class="guide-card course"><span class="glyph" aria-hidden="true">${esc(glyph)}</span><b><a href="${list}">${esc(name)}</a></b><span>${esc(desc)}</span>
      <div class="progress"><small>${lessons} lessons · from zero</small></div>
      <div class="card-links"><a href="${first ? link(first) : list}">Start course</a></div></div>`;
  }
  function home() {
    main.innerHTML = `<div class="home"><section class="hero hero-hub"><p class="eyebrow">meh.Tutorials</p><h1>Learn the idea once, see it in every language<i>.</i></h1>
        <p>Beginner courses in programming, math, statistics and databases. Each lesson teaches one idea with a small program you can run, then gives you an exercise and a solution.</p></section>
      <h2 id="courses">Courses</h2><div class="guide-grid">
        ${card({ glyph: "{ }", name: "All languages, side by side", desc: "The same small program in ten languages. Pick two or three and compare them.", list: "#lessons", link: id => "#lesson/" + id })}
</div>
      ${[...new Set(GUIDES.map(g => g.group))].map(name => `<h3 class="course-group">${esc(name)}</h3><div class="guide-grid">${GUIDES.filter(g => g.group === name).map(g => card({ ...g, list: `${g.id}/index.html`, link: id => `${g.id}/index.html#${id}` })).join("")}</div>`).join("\n      ")}
      <h2>Go further</h2><p class="lead">Courses with a site of their own.</p><div class="guide-grid">
        ${(window.TOPICS || []).map(t => `<div class="guide-card course"><span class="glyph" aria-hidden="true">${esc(t.glyph)}</span><b><a href="${MT.SITE(t.site)}${t.page}">${esc(t.name)}</a></b><span>${esc(t.desc)} ${esc(t.needs)}</span><div class="card-links"><a href="${MT.SITE(t.site)}${t.page}">Open course ↗</a></div></div>`).join("")}</div>
      <h2>Everyday tasks</h2><p class="lead">After the lessons: ${CMP.length} common jobs, solved in Python, C, C++, Java, Bash and Rust.</p>
      <ol class="task-links">${CMP.map(t => `<li><a href="#compare/${t.id}">${esc(t.title)}</a></li>`).join("")}</ol>
      <p class="lookup">Just need the syntax? <a href="${REF}index.html">Look it up in meh.Reference</a>.</p></div>`;
    document.title = "meh.Tutorials";
  }
  function course() {
    const next = SERIES[0];
    main.innerHTML = `<div class="home"><section class="hero hero-hub"><p class="eyebrow">Course</p><h1>All languages, side by side<i>.</i></h1>
        <p>Do the lessons in order. Each one shows the same program in up to ten languages; show only the ones you care about.</p>
        <div class="hero-actions">${next ? `<a class="btn primary" href="#lesson/${next.id}">Start lesson 1</a>` : ""}<a class="btn ghost" href="#">All courses</a></div></section>
      <h2>Lessons</h2>${lessonGrid()}</div>`;
    document.title = "All languages · meh.Tutorials";
  }
  const CORE = ["python", "c", "cpp", "java", "bash"];          // shown at first
  const TASKS = [...CORE, "rust"];                              // the ones in Everyday tasks
  const LANGS = [...CORE, "rust", "fortran", "r", "matlab", "mathematica"];
  let on = (() => { try { const v = JSON.parse(store.get("mehtut-compare")); return Array.isArray(v) && v.length ? v.filter(l => LANGS.includes(l)) : CORE.slice(); } catch { return CORE.slice(); } })();
  if (!on.length) on = CORE.slice();
  const langBar = (langs = LANGS) => `<div class="langs" role="group" aria-label="Languages">${langs.map(l => `<button type="button" data-l="${l}" aria-pressed="${on.includes(l)}">${LANG[l].name}</button>`).join("")}</div>`;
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
    main.innerHTML = `<div class="compare"><div class="crumbs"><a href="#lessons">All languages</a><span class="sep">/</span><span>Lesson ${i + 1} of ${SERIES.length}</span></div>
      <h1 style="margin-top:14px">${esc(s.title)}</h1><p class="summary">${esc(s.idea)}</p>
      <section class="sec sec-when"><h2>What to notice</h2><div class="when-box"><ul class="clean">${s.notice.map(n => `<li>${esc(n)}</li>`).join("")}</ul></div></section>
      ${langBar()}
      <div class="cmp-grid lesson-grid">${langs.map(l => block(l, by[l].code, by[l].out, `<button class="copy-btn" type="button" data-copy="${l}">Copy</button>`)).join("")}</div>
      <section class="sec sec-task"><h2>Your turn</h2><div class="task"><p>${esc(task || "")}</p><div class="langs" id="try-langs" role="group" aria-label="Language for your answer">${LANGS.filter(l => STARTER[l]).map(l => `<button type="button" data-try="${l}">${LANG[l].name}</button>`).join("")}</div><div class="try-host"></div><p class="try-note" id="try-help"></p></div></section>
      <p class="see">Steps, common mistakes and documentation: ${LANGS.filter(l => by[l]?.task).map(l => `<a href="${by[l].guide}/index.html#${id}">${LANG[l].name}</a>`).join(" · ")}</p>
      <nav class="pager" aria-label="Previous and next"><span>${prev ? `<a href="#lesson/${prev.id}"><small>← Lesson ${i}</small>${esc(prev.title)}</a>` : ""}</span><span style="text-align:right">${next ? `<a href="#lesson/${next.id}"><small>Lesson ${i + 2} →</small>${esc(next.title)}</a>` : `<a href="#compare"><small>Next →</small>Everyday tasks</a>`}</span></nav></div>`;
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
    pick(LANGS.includes(last) && STARTER[last] ? last : "python");
    highlight(main); document.title = `${s.title} · meh.Tutorials`;
  }

  function compare(at) {
    main.innerHTML = `<div class="compare"><p class="eyebrow">Everyday tasks</p><h1>The same task, side by side</h1>
      <p class="summary">Pick the languages you know and the one you're learning. Every snippet was compiled and run; the usual imports and <code>main</code> are left out to keep them short.</p>
      ${langBar(TASKS)}
      ${TASKS.some(l => on.includes(l)) ? "" : `<p class="lead">Pick at least one language above.</p>`}
      ${CMP.map(t => `<section class="cmp" id="cmp-${t.id}"><h2>${esc(t.title)}</h2><p>${esc(t.note)}</p><div class="cmp-grid">${TASKS.filter(l => on.includes(l) && t[l]).map(l => block(l, [].concat(t[l]).join("\n\n"))).join("")}</div></section>`).join("")}</div>`;
    wireLangs(() => compare());
    highlight(main); document.title = "Everyday tasks · meh.Tutorials";
    if (at) document.getElementById("cmp-" + at)?.scrollIntoView();
  }
  function route() {
    const [h, id] = location.hash.slice(1).split("/");
    main.scrollTop = 0;
    if (h === "lessons") course();
    else if (h === "lesson" && SERIES.some(s => s.id === id)) lesson(id);
    else if (h === "compare") compare(id);
    else home();
  }
  addEventListener("hashchange", route); route();
})();

// One editor for every language: mountEditor(host, { lang, code, onReset, onInput }).
//   Python  runs in this tab (py/runner.js, Pyodide).
//   Bash    runs in this tab (bash/just-bash.js, a simulator: not every command exists).
//   SQL     runs in this tab (sql/sql-asm.js, SQLite compiled to JavaScript; nothing to download).
//   R       runs in this tab (webR, downloaded on the first run).
//   C, C++, Java, Rust, Fortran are sent to Compiler Explorer (godbolt.org), compiled and run there, and the output comes back.
(function () {
  const { esc, explorerURL, CE } = MT;
  const HERE = new URL(".", document.currentScript.src).href;

  // What an empty exercise starts with.
  window.STARTER = {
    python: "# Write your answer here, then press Run\n",
    bash: "# Write your answer here, then press Run\n",
    c: "#include <stdio.h>\n\nint main(void)\n{\n    /* Write your answer here */\n\n    return 0;\n}\n",
    cpp: "#include <iostream>\n\nint main()\n{\n    // Write your answer here\n\n}\n",
    r: "# Write your answer here, then press Run\n",
    sql: "-- Write your answer here, then press Run\n",
    rust: "fn main() {\n    // Write your answer here\n\n}\n",
    fortran: "program answer\n    implicit none\n    ! Write your answer here\n\nend program answer\n",
    java: "public class Main {\n    public static void main(String[] args) {\n        // Write your answer here\n\n    }\n}\n",
  };
  const NOTE = {
    python: "Runs in this tab. The first run downloads Python, so it takes a little longer.",
    bash: "Runs in this tab in a Bash simulator with its own empty folder, so it can't touch your files. A few commands (jobs, kill, trap, ssh, sudo) don't work here.",
  };
  NOTE.r = "Runs in this tab with webR. The first run downloads R, so it takes a few seconds longer. Every run starts with a clean slate.";
  NOTE.sql = "Runs in this tab with SQLite. Every run starts with an empty database, so keep the lines that create the table.";
  const remoteNote = (lang, code) => `Your code is sent to <a href="${explorerURL(lang, code)}" target="_blank" rel="noopener">Compiler Explorer ↗</a>, a free third-party service, which compiles and runs it. Don't paste anything private.`;

  // ── Compiler Explorer ──
  const text = lines => (lines || []).map(l => l.text.replace(/\u001b\[[0-9;]*[mK]/g, "")).join("\n");
  async function compile(lang, source, stdin, signal, show) {
    const file = lang === "java" ? "Main.java" : { c: "main.c", cpp: "main.cpp", rust: "main.rs", fortran: "main.f90" }[lang];
    // Their file isn't called Main.java, so a public class wouldn't compile there.
    if (lang === "java") source = source.replace(/^(\s*)public(\s+(?:final\s+)?class\s+Main\b)/m, "$1      $2");
    const res = await fetch(`https://godbolt.org/api/compiler/${CE[lang].id}/compile`, {
      method: "POST", signal, headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ source, options: { userArguments: CE[lang].options, executeParameters: { args: [], stdin }, compilerOptions: { executorRequest: true }, filters: { execute: true } } }),
    });
    if (!res.ok) throw new Error(res.status === 429 ? "Compiler Explorer is busy. Wait a moment and try again." : `Compiler Explorer answered with an error (${res.status}). Try again in a moment.`);
    const j = await res.json(), rename = s => s.replaceAll("<source>", file);
    const build = rename(text(j.buildResult?.stderr) || text(j.buildResult?.stdout));
    if (build) show(j.didExecute ? "note" : "e", build);
    if (!j.didExecute) return "Didn't compile";
    if (text(j.stdout)) show("o", text(j.stdout));
    if (text(j.stderr)) show("e", rename(text(j.stderr)));
    if (j.truncated) show("note", "(output was cut off)");
    if (j.timedOut) return "Stopped: it ran too long. Check for a loop that never ends";
    return j.code ? `Ended with exit code ${j.code}` : "Finished";
  }

  // ── Bash ──
  let loading = null;
  const loadBash = () => (loading ??= new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = HERE + "bash/just-bash.js"; s.onload = ok;
    s.onerror = () => { loading = null; fail(new Error("Couldn't load the Bash simulator.")); };
    document.head.appendChild(s);
  }));
  async function shell(source, signal, show) {
    await loadBash();
    const sh = new JustBash.Bash({ cwd: "/home/user", files: { "/tmp/.keep": "" } });   // fresh folder for every run
    const r = await sh.exec(source, { signal });
    if (r.stdout) show("o", r.stdout.replace(/\n$/, ""));
    if (/increase executionLimits/.test(r.stderr)) { show("e", "Stopped after too many steps. Check for a loop that never ends."); return "Stopped"; }
    if (r.stderr) show("e", r.stderr.replace(/\n$/, ""));
    return r.exitCode ? `Ended with exit status ${r.exitCode}` : "Finished";
  }

  // ── SQL ──
  const script = src => new Promise((ok, fail) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); fail(new Error("Couldn't load " + src.split("/").pop() + ".")); }; document.head.appendChild(s); });
  let SQL = null;
  async function sql(source, signal, show) {
    if (!SQL) { await script(HERE + "sql/sql-asm.js"); SQL = await initSqlJs(); }
    const db = new SQL.Database(), started = Date.now();
    db.run("PRAGMA foreign_keys = ON");
    let bad = false;
    try {
      for (const st of db.iterateStatements(source)) {
        const rows = [];
        while (st.step()) {
          rows.push(st.get().map(v => v === null ? "NULL" : String(v)));
          if (rows.length > 500 || Date.now() - started > 5000) throw new Error("Stopped after 500 rows. Add a LIMIT.");
        }
        const head = st.getColumnNames();
        if (!head.length) continue;
        const width = head.map((h, i) => Math.max(h.length, ...rows.map(r => r[i].length)));
        const line = r => r.map((v, i) => v.padEnd(width[i])).join("  ").trimEnd();
        show("o", [line(head), line(width.map(w => "-".repeat(w))), ...rows.map(line)].join("\n") + (rows.length ? "" : "\n(no rows)") + "\n\n");
      }
    } catch (e) { bad = true; show("e", "Error: " + e.message); }
    db.close();
    return bad ? "Stopped at the first error" : "Finished";
  }

  // ── R ──
  let R = null;
  async function rlang(source, signal, show) {
    R ??= (async () => {
      let mod;
      try { mod = await import("https://webr.r-wasm.org/v0.6.1/webr.mjs"); } catch { throw new Error("Couldn't download R. Check your internet connection and try again."); }
      const w = new mod.WebR({ interactive: false });
      await w.init(); return w;
    })();
    let w;
    try { w = await R; } catch (e) { R = null; throw e; }
    if (signal.aborted) throw new Error("Stopped");
    const stop = new Promise((_, no) => signal.addEventListener("abort", () => { w.close(); R = null; no(new Error("Stopped")); }));
    const sh = await new w.Shelter();
    try {
      const env = await new sh.REnvironment({});
      const r = await Promise.race([sh.captureR(source, { env, withAutoprint: true, captureGraphics: false, captureConditions: false, throwJsException: false }), stop]);
      let failed = false;
      for (const { type, data } of r.output) if (typeof data === "string") { show(type === "stderr" ? "e" : "o", data); failed ||= type === "stderr" && /^Error/.test(data); }
      return failed ? "Stopped at an error" : "Finished";
    } finally { if (R) sh.purge(); }
  }
  const LOCAL_RUN = { bash: shell, sql, r: rlang };

  window.mountEditor = function (host, opts) {
    const { lang } = opts;
    const listen = r => { r.textarea.setAttribute("aria-label", "Your code"); if (opts.onInput) r.textarea.addEventListener("input", () => opts.onInput(r.textarea.value)); return r; };
    const note = html => host.insertAdjacentHTML("beforeend", `<p class="run-where">${html}</p>`);
    if (lang === "python") { const r = listen(mountRunner(host, opts)); note(NOTE.python); return r; }

    host.innerHTML = `<div class="runner">
      <textarea class="runner-code" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
      ${CE[lang] ? `<details class="stdin"><summary>Input for the program (what a user would type)</summary><textarea rows="2" spellcheck="false" aria-label="Input for the program" placeholder="One value per line"></textarea></details>` : ""}
      <div class="runner-bar"><button class="run-btn" type="button">▶ Run</button><button class="stop-btn" type="button" disabled>Stop</button><button class="reset-btn" type="button">Reset code</button><span class="runner-status" role="status" aria-live="polite"></span></div>
      <div class="runner-out" hidden></div></div>`;
    const q = s => host.querySelector(s), ta = q(".runner-code"), out = q(".runner-out"), status = q(".runner-status"), runBtn = q(".run-btn"), stopBtn = q(".stop-btn");
    const fit = () => { ta.style.height = "auto"; ta.style.height = Math.min(Math.max(ta.scrollHeight + 4, 160), 640) + "px"; };
    const setCode = c => { ta.value = c; fit(); };
    const show = (cls, t) => { out.hidden = false; out.insertAdjacentHTML("beforeend", `<div class="${cls}">${esc(t)}</div>`); };
    ta.value = opts.code; requestAnimationFrame(fit);
    let ctl = null;
    async function run() {
      if (ctl) return;
      const mine = (ctl = new AbortController());
      out.innerHTML = ""; out.hidden = true; runBtn.disabled = true; stopBtn.disabled = false;
      status.textContent = CE[lang] ? "Compiling and running…" : lang === "r" && !R ? "Downloading R…" : "Running…";
      let end;
      try {
        end = CE[lang] ? await compile(lang, ta.value, q(".stdin textarea").value, mine.signal, show) : await LOCAL_RUN[lang](ta.value, mine.signal, show);
        if (end === "Finished" && !out.children.length) show("note", "(no output)");
      } catch (e) {
        end = mine.signal.aborted ? "Stopped" : "Error";
        if (!mine.signal.aborted) show("e", e instanceof TypeError && CE[lang] ? "Couldn't reach Compiler Explorer. Check your internet connection and try again." : e.message || String(e));
      }
      status.textContent = end; runBtn.disabled = false; stopBtn.disabled = true; ctl = null;
    }
    runBtn.onclick = run;
    stopBtn.onclick = () => ctl?.abort();
    q(".reset-btn").onclick = () => { setCode(opts.code); opts.onReset?.(); };
    ta.addEventListener("input", fit);
    ta.addEventListener("keydown", e => {
      if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); }
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); run(); }
    });
    note(CE[lang] ? remoteNote(lang, opts.code) : NOTE[lang]);
    return listen({ textarea: ta, run, setCode, destroy: () => ctl?.abort() });
  };

  // The editor under an exercise. Answers are kept in this browser, and shared between a guide and the side-by-side page.
  window.mountExercise = function (host, lang, id, start = STARTER[lang]) {
    const key = `mehtut-try-${lang}-${id}`;
    const r = mountEditor(host, { lang, code: start, onReset: () => MT.store.set(key, ""), onInput: v => MT.store.set(key, v) });
    const saved = MT.store.get(key);
    if (saved) r.setCode(saved);
    return r;
  };
})();

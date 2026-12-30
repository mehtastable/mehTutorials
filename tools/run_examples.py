#!/usr/bin/env python3
"""Compile and run every example, save the real output, and rebuild lessons.js.

    python3 tools/run_examples.py                 # everything
    python3 tools/run_examples.py python/first-loops   # some lessons (language/id), or a whole language: python
    python3 tools/run_examples.py compare series  # only the side-by-side pages
    python3 tools/run_examples.py --check         # change nothing; fail if any output differs (used on GitHub)

Writes <language>/outputs.js and lessons.js, and refreshes the cache tags in every index.html.
Entries with a "norun" note are skipped. Needs node, gcc/g++ 13+, JDK 21+ and Python 3.12+; and for the other courses
rustc, gfortran, R, GNU Octave (for MATLAB) and Mathics (for Mathematica).
A language whose compiler is missing or too old is skipped with a warning, and its saved outputs are kept.
"""
import concurrent.futures as cf
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from cachetag import refresh  # noqa: E402

CC, CXX = os.environ.get("CC", "gcc"), os.environ.get("CXX", "g++")
W = ["-Wall", "-Wextra", "-Werror", "-pthread"]
LANGS = {
    "python": dict(file="{id}.py", build=None, run=[sys.executable, "{id}.py"], show="python3 file.py", version=[sys.executable, "--version"], least=(3, 12)),
    "c": dict(file="{id}.c", build=[CC, "-std=c17", *W, "{id}.c", "-o", "app", "-lm"], run=["./app"], show="gcc -std=c17 -Wall -Wextra", version=[CC, "-dumpfullversion"], least=(11,), label="GCC "),
    "cpp": dict(file="{id}.cpp", build=[CXX, "-std=c++23", *W, "{id}.cpp", "-o", "app"], run=["./app"], show="g++ -std=c++23 -Wall -Wextra", version=[CXX, "-dumpfullversion"], least=(13,), label="GCC "),
    "bash": dict(file="{id}.sh", build=["bash", "-n", "{id}.sh"], run=["bash", "{id}.sh"], show="bash file.sh", version=["bash", "--version"], least=(3, 2), label="Bash "),
    "java": dict(file="Main.java", build=["javac", "-Xlint:all,-serial", "-Werror", "-encoding", "UTF-8", "Main.java"], run=["java", "-Dstdout.encoding=UTF-8", "Main"], show="javac Main.java && java Main", version=["javac", "-version"], least=(21,), label="JDK "),
    "rust": dict(file="{id}.rs", build=["rustc", "--edition", "2024", "-D", "warnings", "{id}.rs", "-o", "app"], run=["./app"], show="rustc --edition 2024", version=["rustc", "--version"], least=(1, 85), label="Rust "),
    "fortran": dict(file="{id}.f90", build=["gfortran", "-std=f2018", "-Wall", "-Wextra", "-Werror", "{id}.f90", "-o", "app"], run=["./app"], show="gfortran -std=f2018 -Wall -Wextra", version=["gfortran", "-dumpfullversion"], least=(11,), label="gfortran "),
    "r": dict(file="{id}.R", build=None, run=["Rscript", "--vanilla", "{id}.R"], show="Rscript file.R", version=["Rscript", "--version"], least=(4, 2), label="R "),
    # MATLAB and Mathematica are paid programs. The examples run in free ones that read the same code.
    "matlab": dict(file="{id}.m", build=None, run=["octave-cli", "--quiet", "--no-init-file", "{id}.m"], show="octave file.m", version=["octave-cli", "--version"], least=(8,), label="GNU Octave ", note=", not MATLAB itself"),
    "mathematica": dict(file="{id}.wl", build=None, run=["mathics3", "--quiet", "-f", "{id}.wl"], show="mathics3 -f file.wl", version=["mathics3", "--version"], least=(9,), label="Mathics ", note=", not Mathematica itself"),
    "sql": dict(file="{id}.sql", build=None, run=[sys.executable, str(ROOT / "tools" / "run_sql.py"), "{id}.sql"], show="sqlite3", version=[sys.executable, "-c", "import sqlite3; print(sqlite3.sqlite_version)"], least=(3, 40), label="SQLite "),
}
DUMP = r'''
const fs=require("fs"),vm=require("vm"),out={guides:{},compare:[]};
for (const g of process.argv.slice(1)) {
  const ctx={}; ctx.window=ctx; vm.createContext(ctx);
  const load=f=>vm.runInContext(fs.readFileSync(f,"utf8"),ctx,{filename:f});
  load(g+"/guide.js"); for (const f of fs.readdirSync(g+"/content").sort()) if (f.endsWith(".js")) load(g+"/content/"+f);
  if (fs.existsSync(g+"/outputs.js")) load(g+"/outputs.js");
  out.guides[g]={guide:ctx.window.GUIDE,entries:ctx.window.ENTRIES,outputs:ctx.window.OUTPUTS||{},toolchain:ctx.window.TOOLCHAIN||{}};
}
const c={window:{}}; vm.createContext(c); vm.runInContext(fs.readFileSync("compare.js","utf8"),c); out.compare=c.window.COMPARE;
vm.runInContext(fs.readFileSync("series.js","utf8"),c); out.series=c.window.SERIES;
out.seriesOut=fs.existsSync("lessons.js")?(vm.runInContext(fs.readFileSync("lessons.js","utf8"),c),c.window.LESSONS):{};
process.stdout.write(JSON.stringify(out));
'''
COMPARE_WRAP = {
    "python": "{top}\n\n{body}\n",
    "bash": "{top}\n\n{body}\n",
    "c": "#include <ctype.h>\n#include <pthread.h>\n#include <stdbool.h>\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <time.h>\n{top}\nint main(void) {{\n{body}\nreturn 0;\n}}\n",
    "cpp": "".join(f"#include <{h}>\n" for h in "algorithm cctype charconv chrono format fstream future iostream map optional ranges regex set sstream string string_view vector".split()) + "{top}\nint main() {{\n{body}\n}}\n",
    "java": "import java.nio.file.*;\nimport java.time.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.util.concurrent.*;\nimport java.util.regex.*;\nimport java.util.stream.*;\npublic class Main {{\n{top}\npublic static void main(String[] args) throws Exception {{\n{body}\n}}\n}}\n",
    "rust": "#![allow(unused_imports, dead_code)]\nuse std::collections::{{BTreeMap, HashSet}};\nuse std::{{fs, thread}};\n{top}\nfn main() {{\n{body}\n}}\n",
}


def clean_env():
    env = dict(os.environ, PYTHONIOENCODING="utf-8", TZ="UTC", LC_ALL="C.UTF-8", MATHICS_CHARACTER_ENCODING="ASCII")
    for k in ("JAVA_TOOL_OPTIONS", "_JAVA_OPTIONS", "JDK_JAVA_OPTIONS"):
        env.pop(k, None)           # the JVM prints a notice when these are set
    return env


ENV = clean_env()


def toolchain():
    found = {}
    for lang, spec in LANGS.items():
        exe = spec["version"][0]
        if not shutil.which(exe):
            print(f"warning: {exe} not found, skipping {lang}")
            continue
        r = subprocess.run(spec["version"], capture_output=True, text=True, env=ENV)
        num = re.search(r"\d+(\.\d+)*", (r.stdout + r.stderr).replace("Mathics3", ""))[0]
        if lang in ("c", "cpp") and "clang" in subprocess.run([exe, "--version"], capture_output=True, text=True).stdout.lower():
            print(f"warning: {exe} is Clang (the default on macOS). Install GCC and run with CC=gcc-15 CXX=g++-15; skipping {lang}")
            continue
        if tuple(map(int, num.split(".")))[:len(spec["least"])] < spec["least"]:
            print(f"warning: {exe} {num} is too old for these examples, skipping {lang}")
            continue
        found[lang] = {"version": f"{spec.get('label', 'Python ')}{num}{spec.get('note', '')}", "command": spec["show"]}
    return found


def execute(lang, name, code):
    """Return (output, error). Any compiler warning counts as an error."""
    spec, work = LANGS[lang], tempfile.mkdtemp(prefix="ex_")
    stem = name.replace("-", "_") + "_demo"      # so logging.py never hides Python's own logging
    fill = lambda cmd: [a.format(id=stem) for a in cmd]  # noqa: E731
    try:
        path = pathlib.Path(work, spec["file"].format(id=stem))
        path.write_text(code, encoding="utf-8")
        if spec["build"]:
            b = subprocess.run(fill(spec["build"]), cwd=work, capture_output=True, text=True, env=ENV, timeout=180)
            if b.returncode or b.stderr.strip():
                return None, "build: " + (b.stderr or b.stdout).strip()
        r = subprocess.run(fill(spec["run"]), cwd=work, capture_output=True, text=True, encoding="utf-8", env=ENV, timeout=60, stdin=subprocess.DEVNULL)
        if r.returncode or r.stderr.strip():
            return None, f"exit {r.returncode}: {(r.stderr or r.stdout).strip()}"
        return r.stdout.rstrip().replace(work, "."), None
    except subprocess.TimeoutExpired:
        return None, "timed out"
    finally:
        shutil.rmtree(work, ignore_errors=True)


def validate(guides):
    """Catch content mistakes the browser would hide."""
    bad = []
    for g, d in guides.items():
        ids = [e["id"] for e in d["entries"]]
        bad += [f"{g}: duplicate id {i}" for i in {i for i in ids if ids.count(i) > 1}]
        for e in d["entries"]:
            if not e.get("lesson"):
                bad.append(f"{g}/{e['id']}: no lesson number")
            bad += [f"{g}/{e['id']}: 'see' points to missing {s}" for s in e.get("see", []) if s not in ids]
            if not e.get("docs"):
                bad.append(f"{g}/{e['id']}: no docs link")
    return bad


def write_lessons(data, results):
    """Collect each series lesson from every guide, plus the C++ versions in series.js, into lessons.js."""
    out = {}
    for s in data["series"]:
        found = {}
        for g, d in data["guides"].items():
            if d["guide"].get("solo"):       # a course with its own lessons
                continue
            e = next((e for e in d["entries"] if e["id"] == s["id"]), None)
            if e:
                saved = results.get(f"{g}/{e['id']}", d["outputs"].get(e["id"], ""))
                found[e.get("lang") or d["guide"]["lang"]] = {"guide": g, "code": e["code"], "out": saved, "task": e.get("task", "")}
            else:
                print(f"warning: {g} has no lesson {s['id']}")
        old = data["seriesOut"].get(s["id"], {}).get("cpp", {}).get("out", "")
        found["cpp"] = {"guide": "cpp", "code": s["cpp"], "out": results.get(f"series/{s['id']}", old)}
        out[s["id"]] = found
    (ROOT / "lessons.js").write_text(
        "// Generated by tools/run_examples.py. Do not edit by hand.\n"
        f"window.LESSONS = {json.dumps(out, ensure_ascii=False, indent=1)};\n", encoding="utf-8")


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    checking = "--check" in sys.argv
    names = sorted(p.parent.name for p in ROOT.glob("*/guide.js") if (p.parent / "content").is_dir())
    data = json.loads(subprocess.run(["node", "-e", DUMP, *names], cwd=ROOT, capture_output=True, text=True, check=True, encoding="utf-8").stdout)
    guides = data["guides"]
    failures = validate(guides)
    for f in failures:
        print("CONTENT", f)
    tools = toolchain()

    jobs, skipped = [], []
    for g, d in guides.items():
        for e in d["entries"]:
            key, lang = f"{g}/{e['id']}", e.get("lang") or d["guide"]["lang"]
            if args and key not in args and g not in args:
                continue
            if e.get("norun") or lang not in tools:
                skipped.append(key)
            else:
                jobs.append((key, lang, e["id"], e["code"]))
                if e.get("solution"):
                    jobs.append((key + "~solution", lang, "solution", e["solution"]))
    if not args or "compare" in args:
        for t in data["compare"]:
            for lang, wrap in COMPARE_WRAP.items():
                if lang in tools and t.get(lang):
                    part = t[lang] if isinstance(t[lang], list) else ["", t[lang]]
                    jobs.append((f"compare/{t['id']}/{lang}", lang, "snippet", wrap.format(top=part[0], body=part[1])))

    if (not args or "series" in args) and "cpp" in tools:
        jobs += [(f"series/{s['id']}", "cpp", s["id"], s["cpp"]) for s in data["series"]]

    results = {}
    with cf.ThreadPoolExecutor(max(2, os.cpu_count() or 2)) as pool:
        for job, (out, err) in zip(jobs, pool.map(lambda j: execute(*j[1:]), jobs)):
            if err:
                failures.append(job[0])
                print(f"FAIL {job[0]}\n     " + err[:1500].replace("\n", "\n     "))
            else:
                results[job[0]] = out

    for t in data["compare"]:
        outs = {lang: results.get(f"compare/{t['id']}/{lang}") for lang in COMPARE_WRAP}
        if len({o for o in outs.values() if o is not None}) > 1:
            failures.append(f"compare/{t['id']}")
            print(f"FAIL compare/{t['id']}: languages print different results: {outs}")

    for g, d in guides.items():
        ids = {i for e in d["entries"] if not e.get("norun") for i in (e["id"], e["id"] + "~solution")}
        new = {i: o for i, o in d["outputs"].items() if i in ids}
        for key, out in results.items():
            if key.startswith(g + "/"):
                i = key.split("/", 1)[1]
                if checking and d["outputs"].get(i) != out:
                    failures.append(key)
                    print(f"CHANGED {key}\n--- saved\n{d['outputs'].get(i)}\n--- now\n{out}")
                new[i] = out
        if not checking:
            order = [i for e in d["entries"] for i in (e["id"], e["id"] + "~solution") if i in new]
            used = {e.get("lang") or d["guide"]["lang"] for e in d["entries"]}
            chain = {**d["toolchain"], **{k: v for k, v in tools.items() if k in used and any(j[0].startswith(g + "/") and j[1] == k for j in jobs)}}
            (ROOT / g / "outputs.js").write_text(
                "// Generated by tools/run_examples.py from real runs. Do not edit by hand.\n"
                f"window.TOOLCHAIN = {json.dumps(chain, indent=1)};\n"
                f"window.OUTPUTS = {json.dumps({i: new[i] for i in order}, indent=1, ensure_ascii=False)};\n", encoding="utf-8")
    if checking:
        for s in data["series"]:
            key = f"series/{s['id']}"
            if key in results and data["seriesOut"].get(s["id"], {}).get("cpp", {}).get("out") != results[key]:
                failures.append(key)
                print(f"CHANGED {key}")
    if not checking:
        write_lessons(data, results)
        refresh(ROOT)

    print(f"\n{len(results)} ran cleanly, {len(set(failures))} problems, {len(skipped)} skipped: {', '.join(skipped) or '-'}")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()

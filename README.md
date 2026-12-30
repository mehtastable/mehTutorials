# meh.Tutorials

Courses from zero in programming, math, statistics and databases. Each lesson teaches one idea with a small program, then gives you an exercise to try on the page and a solution. Every course except SQL has the same lessons in the same order, so once you know an idea in one language you can see it in the others.

To look up syntax you already know, use [meh.Reference](https://github.com/mehtastable/mehReference) instead.

Every example is a complete program that was run, and the output shown is the real output. MATLAB and Mathematica are paid programs, so their examples ran in free ones that read the same code: GNU Octave and Mathics.

## What's here

| Course | Where |
|---|---|
| All languages, side by side (all below, plus C++; not SQL) | `index.html#lessons` |
| Python | `python/` |
| C / C++ (lessons in C) | `cpp/` |
| Java | `java/` |
| Bash | `bash/` |
| Rust | `rust/` |
| SQL (its own 14 lessons) | `sql/` |
| R | `r/` |
| MATLAB | `matlab/` |
| Mathematica | `mathematica/` |
| Fortran | `fortran/` |

Every course has two parts so far:

1. **Basics** (`content/0-foundations.js`): first program, variables, decisions, loops, functions, lists, and a small project.
2. **Next steps** (`content/1-next-steps.js`): looking things up by name, text, files, errors, your own types, sorting, and a bigger project. In SQL: text and dates, subqueries, WITH, window functions, design, and a bigger project.

`index.html#compare` has 18 everyday tasks solved in Python, C, C++, Java, Bash and Rust, for after the lessons.

Finished lessons are remembered in your browser. Nothing is sent anywhere.

## Open it

Double-click `index.html`. No install, server or build step. Fonts, code colors, and running anything except Bash and SQL need an internet connection.

Links to meh.Reference and meh.DataScience expect them next door: `../mehReference/`, `../mehDataScience/`. That works on GitHub Pages and when the folders sit side by side on your computer.

## Running code on the page

Python, R, SQL and Bash run in your browser. C, C++, Java, Rust and Fortran are sent to [Compiler Explorer](https://godbolt.org)'s public API, a free community service, which compiles and runs them. If it's down, those editors stop working but the rest of the site doesn't. Compiler versions are set in `CE` in `shared/core.js`.

MATLAB and Mathematica can't run on the page. Their lessons link to places that run the code for free (`open` in their `guide.js`).

## Publish on GitHub Pages

Push the repository, then go to Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save. The site appears at https://mehtastable.github.io/mehTutorials/.

Optional: move `tools/check-workflow.yml` to `.github/workflows/check.yml` to rerun every example and check every link weekly.

## Add things

**A lesson:** add an entry with the same `id` and `lesson` number to every language's content file for that part (except `sql/`). Then add the idea, what to notice, and the C++ version to `series.js`.

| Field | What it is |
|---|---|
| `id`, `lesson`, `title`, `tags`, `sum` | URL slug, position in the course, name, topic words, one or two sentences |
| `part` | Only on the first lesson of a new part: its heading. Same in `series.js` |
| `steps` | The step-by-step help |
| `syn` | Rows of `[code, meaning]` |
| `code` | A complete program, in ``String.raw`...` `` so backslashes stay as typed. In Bash use ``sh`...` `` and write `§{x}` for `${x}` |
| `task`, `solution` | The exercise and a complete program that solves it |
| `start` | What the exercise editor begins with, if not the usual starter (SQL uses it to create a table) |
| `gotchas`, `docs` | Common mistakes; `[label, url]` links (at least one) |
| `ref` | Related pages in meh.Reference: `[topic id, title]` |
| `norun`, `desktop` | Why it can't be tested; `true` to leave out the editor |

**Learn more:** the list on each course's first page is `more` in its `guide.js`: `[name, url, what it is]`. In `gotchas`, write `["the claim", "name of the source", "url"]` to link a source next to a claim.

**A part:** make `content/2-<name>.js` in each language, give its first lesson a `part`, and run `python3 tools/new_guide.py --pages`.

**An everyday task:** add an item to `compare.js`. The runner fails if the languages don't print the same thing.

**A topic site** (like meh.DataScience or meh.Embedded): each has its own repository and its own course, and appears under "Go further" through `TOPICS` in `guides.js`. Its course pages reuse the files in `shared/`; its `tools/course.py --engine` copies the current ones over. To start a new one, copy `course/` and `tools/course.py` from meh.DataScience, then change `site` in `course/guide.js` and write the lessons.

**A language:** `python3 tools/new_guide.py javascript "JavaScript"`, then add it to `guides.js`. It also needs a line in `LANGS` in `tools/run_examples.py` saying how to run it, one in `LANG` in `shared/core.js`, and a starter program in `shared/run.js`.

After any change, run `python3 tools/run_examples.py`.

## Tools

```bash
python3 tools/run_examples.py            # compile and run everything, save outputs, rebuild lessons.js
python3 tools/run_examples.py java       # one language
python3 tools/run_examples.py --check    # change nothing; fail if any output differs
python3 tools/check_links.py             # test every docs link
python3 tools/new_guide.py --pages       # rebuild every index.html (after adding a content file)
```

`run_examples.py` needs Node, Python 3.12+, GCC 13+, JDK 21+ and Bash, plus rustc, gfortran, R, GNU Octave (for MATLAB) and Mathics (`pip install mathics3`, for Mathematica). On macOS, `gcc` is really Clang, so install GCC with Homebrew and run `CC=gcc-15 CXX=g++-15 python3 tools/run_examples.py` (use the version you have). Languages without a suitable compiler are skipped. Saved outputs come from Linux, so expect a few differences on macOS.

## Files

- `index.html`, `shared/hub.js`: course list, side-by-side course, everyday tasks
- `guides.js`, `series.js`, `compare.js`: the courses, the side-by-side lessons, the everyday tasks
- `<language>/guide.js`, `<language>/content/`: a course's settings and its lessons
- `shared/`: page header, course pages, styles, and the editors: `run.js` (all languages), `py/` (Python in the browser), `bash/` (just-bash, a Bash simulator), `sql/` (sql.js, SQLite in the browser). `langs.js` colors Mathematica code
- `lessons.js`, `<language>/outputs.js`: generated by `run_examples.py`; don't edit
- `aether/`, `brand/`: shared styles, backgrounds and logos; don't edit

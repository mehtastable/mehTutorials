# meh.Tutorials

Beginner programming courses. Each lesson teaches one idea with a small program, then gives you an exercise to try on the page and a solution. Every course has the same lessons in the same order, so once you know an idea in one language you can see it in the others.

To look up syntax you already know, use [meh.Reference](https://github.com/mehtastable/mehReference) instead.

Every example is a complete program that was compiled and run. The output shown is the real output.

## What's here

| Course | Where |
|---|---|
| All languages, side by side (Python, C, C++, Java, Bash) | `index.html#lessons` |
| Python | `python/` |
| C / C++ (lessons in C) | `cpp/` |
| Java | `java/` |
| Bash | `bash/` |

The lessons: first program, variables, decisions, loops, functions, lists, and a small project. `index.html#compare` has 12 everyday tasks solved in every language, for after the lessons.

Finished lessons are remembered in your browser. Nothing is sent anywhere.

## Open it

Double-click `index.html`. No install, server or build step. Fonts, code colors, and running Python, C, C++ or Java need an internet connection.

Links to meh.Reference and meh.DataScience expect them next door: `../mehReference/`, `../mehDataScience/`. That works on GitHub Pages and when the folders sit side by side on your computer.

## Running code on the page

Python and Bash run in your browser. C, C++ and Java are sent to [Compiler Explorer](https://godbolt.org)'s public API, a free community service, which compiles and runs them. If it's down, those editors stop working but the rest of the site doesn't. Compiler versions are set in `CE` in `shared/core.js`.

## Publish on GitHub Pages

Push the repository, then go to Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save. The site appears at https://mehtastable.github.io/mehTutorials/.

Optional: move `tools/check-workflow.yml` to `.github/workflows/check.yml` to rerun every example and check every link weekly.

## Add things

**A lesson:** add an entry with the same `id` and `lesson` number to every language's `content/0-foundations.js`. Then add the idea, what to notice, and the C++ version to `series.js`.

| Field | What it is |
|---|---|
| `id`, `lesson`, `title`, `tags`, `sum` | URL slug, position in the course, name, topic words, one or two sentences |
| `steps` | The step-by-step help |
| `syn` | Rows of `[code, meaning]` |
| `code` | A complete program, in ``String.raw`...` `` so backslashes stay as typed. In Bash use ``sh`...` `` and write `§{x}` for `${x}` |
| `task`, `solution` | The exercise and a complete program that solves it |
| `gotchas`, `docs` | Common mistakes; `[label, url]` links (at least one) |
| `ref` | Related pages in meh.Reference: `[topic id, title]` |
| `norun`, `desktop` | Why it can't be tested; `true` to leave out the editor |

**An everyday task:** add an item to `compare.js`. The runner fails if the languages don't print the same thing.

**A topic site** (like meh.DataScience): each has its own repository and its own course, and appears under "Go further" through `TOPICS` in `guides.js`. Its course pages reuse the files in `shared/`; its `tools/course.py --engine` copies the current ones over. To start a new one, copy `course/` and `tools/course.py` from meh.DataScience, then change `site` in `course/guide.js` and write the lessons.

**A language:** `python3 tools/new_guide.py javascript "JavaScript"`, then add it to `guides.js`. It also needs a line in `LANGS` in `tools/run_examples.py` saying how to run it, one in `LANG` in `shared/core.js`, and a starter program in `shared/run.js`.

After any change, run `python3 tools/run_examples.py`.

## Tools

```bash
python3 tools/run_examples.py            # compile and run everything, save outputs, rebuild lessons.js
python3 tools/run_examples.py java       # one language
python3 tools/run_examples.py --check    # change nothing; fail if any output differs
python3 tools/check_links.py             # test every docs link
python3 tools/new_guide.py --pages       # rebuild every index.html (after adding a content file)
python3 tools/sync_aether.py             # update the Aether files from ../Aether_Kit
```

`run_examples.py` needs Node, Python 3.12+, GCC 13+, JDK 21+ and Bash. On macOS, `gcc` is really Clang, so install GCC with Homebrew and run `CC=gcc-15 CXX=g++-15 python3 tools/run_examples.py` (use the version you have). Languages without a suitable compiler are skipped. Saved outputs come from Linux, so expect a few differences on macOS.

## Files

- `index.html`, `shared/hub.js`: course list, side-by-side course, everyday tasks
- `guides.js`, `series.js`, `compare.js`: the courses, the side-by-side lessons, the everyday tasks
- `<language>/guide.js`, `<language>/content/`: a course's settings and its lessons
- `shared/`: page header, course pages, styles, and the editors: `run.js` (all languages), `py/` (Python in the browser), `bash/` (just-bash, a Bash simulator)
- `lessons.js`, `<language>/outputs.js`: generated by `run_examples.py`; don't edit
- `aether/`, `brand/`: from the Aether kit; don't edit

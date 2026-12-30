#!/usr/bin/env python3
"""Create the folder for a new language.

    python3 tools/new_guide.py javascript "JavaScript"

Then: write the lessons in <id>/content/0-foundations.js, add the language to guides.js, and run
tools/run_examples.py. Existing folders are never overwritten. Pass --pages to rebuild index.html for every language.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = '''<!DOCTYPE html>
<html lang="en" class="aether-atmosphere" data-aether-theme="midnight" data-aether-font="ibm-plex-mono" data-atmosphere-theme="midnight" data-atmosphere-background="latent-space" data-atmosphere-artwork="auto" data-atmosphere-intensity="subtle">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:image" content="https://mehtastable.github.io/mehTutorials/assets/meh-tutorials-og.png">
<meta name="theme-color" content="#00205B">
<link rel="icon" href="{root}/brand/favicon.ico" sizes="any">
<link rel="icon" type="image/svg+xml" href="{root}/brand/meh-tutorials-tile.svg">
<link rel="apple-touch-icon" href="{root}/brand/png/meh-tutorials-tile-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap">
<link rel="stylesheet" href="{root}/aether/aether.css?v=0">
<link rel="stylesheet" href="{root}/aether/aether-code.css?v=0">
<link rel="stylesheet" href="{root}/aether/atmospheres/aether-atmospheres.css?v=0">
<link rel="stylesheet" href="{root}/shared/styles.css?v=0">
<script src="{root}/aether/atmospheres/catalog.js?v=0"></script>
<script src="{root}/shared/site-config.js?v=0"></script>
<script src="{root}/shared/appearance-head.js?v=0"></script>
</head>
<body data-root="{root}" data-guide="{id}">
<div id="app"><noscript><p style="padding:24px">This site needs JavaScript to show its pages.</p></noscript></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
{hljs}<script src="{root}/shared/langs.js?v=0"></script>
<script src="{root}/aether/aether-code.js?v=0"></script>
{scripts}
</body>
</html>
'''


# highlight.js languages that aren't in its standard file
EXTRA = {"fortran": ["fortran"], "matlab": ["matlab"], "": ["fortran", "matlab"]}


def page(gid, name, desc, scripts, root):
    title = f"{name} · meh.Tutorials" if gid else "meh.Tutorials"
    tags = "\n".join(f'<script src="{s}?v=0"></script>' for s in scripts)
    hljs = "".join(f'<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/languages/{x}.min.js"></script>\n' for x in EXTRA.get(gid, []))
    return PAGE.format(hljs=hljs, id=gid, title=title, desc=desc, root=root, scripts=tags)


def write_guide_page(gid, name):
    content = [f"content/{f.name}" for f in sorted((ROOT / gid / "content").glob("*.js"))]
    scripts = ["../guides.js", "guide.js", *content, "outputs.js", "../shared/core.js",
               *(["../shared/py/worker.js", "../shared/py/runner.js"] if gid == "python" else []), "../shared/run.js", "../shared/guide.js"]
    (ROOT / gid / "index.html").write_text(
        page(gid, name, f"Learn {name} from zero: short lessons with tested examples, exercises and solutions.",
             scripts, ".."), encoding="utf-8")


def write_hub():
    (ROOT / "index.html").write_text(
        page("", "", "Beginner courses in Python, C, Java, Bash, Rust, Fortran, R, MATLAB, Mathematica and SQL: short lessons with exercises and solutions.",
             ["guides.js", "series.js", "lessons.js", "compare.js", "shared/core.js", "shared/py/worker.js", "shared/py/runner.js", "shared/run.js", "shared/hub.js"], "."), encoding="utf-8")


def main():
    if "--pages" in sys.argv:
        names = dict(re.findall(r'id: "(\w+)", name: "([^"]+)"', (ROOT / "guides.js").read_text(encoding="utf-8")))
        for g in sorted((p for p in ROOT.glob("*/guide.js") if (p.parent / "content").is_dir())):
            write_guide_page(g.parent.name, names.get(g.parent.name, g.parent.name))
        write_hub()
        return print("Rebuilt every index.html. Now run tools/run_examples.py to refresh the cache tags.")
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    gid, name, lang = sys.argv[1], sys.argv[2], (sys.argv[3:] or [sys.argv[1]])[0]
    if not re.fullmatch(r"[a-z][a-z0-9]*", gid):
        sys.exit("The id must be lowercase letters and digits, e.g. javascript")
    d = ROOT / gid
    if d.exists():
        sys.exit(f"{d.name}/ already exists; nothing changed.")
    (d / "content").mkdir(parents=True)
    (d / "guide.js").write_text(f'''window.GUIDE = {{
  id: "{gid}", name: "{name}", lang: "{lang}",
  headline: "Learn {name} from zero",
  intro: "One or two sentences about these lessons.",
  footnote: "Which version the examples use.",
}};
window.ENTRIES = [];
''', encoding="utf-8")
    (d / "content" / "0-foundations.js").write_text('''// Short numbered lessons for beginners. Copy the seven lessons from another language.
ENTRIES.push(
{
  id: "first-steps", lesson: 1, title: "First Steps",
  sum: "One sentence.",
  steps: ["What to install.", "What to type."],
  code: String.raw`print("hello")`,
  task: "A small exercise.",
  solution: String.raw`print("done")`,
  docs: [["Official docs", "https://example.com/"]],
  norun: "Placeholder lesson.",
});
''', encoding="utf-8")
    (d / "outputs.js").write_text("window.OUTPUTS = {};\nwindow.TOOLCHAIN = {};\n", encoding="utf-8")
    write_guide_page(gid, name)
    print(f"Created {gid}/. Edit {gid}/guide.js and {gid}/content/0-foundations.js, then add it to guides.js.")


if __name__ == "__main__":
    main()

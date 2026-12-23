"""Give each css/js link in every index.html a ?v= tag based on the site's contents, so browsers fetch changed files."""
import hashlib
import pathlib
import re


def refresh(root: pathlib.Path) -> str:
    files = [p for p in root.rglob("*") if p.suffix in (".js", ".css") and p.is_file()
             and not any(part.startswith(".") or part == "node_modules" for part in p.relative_to(root).parts)]
    h = hashlib.sha1()
    for p in sorted(files):
        h.update(p.relative_to(root).as_posix().encode() + p.read_bytes())
    tag = h.hexdigest()[:8]
    for page in [root / "index.html", *root.glob("*/index.html")]:
        html = page.read_text(encoding="utf-8")
        new = re.sub(r"(\.(?:css|js))\?v=[\w.\-]+", rf"\1?v={tag}", html)
        if new != html:
            page.write_text(new, encoding="utf-8")
    return tag


if __name__ == "__main__":
    print("cache tag", refresh(pathlib.Path(__file__).resolve().parent.parent))

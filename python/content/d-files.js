ENTRIES.push(
{
  id: "exceptions", title: "Exceptions", cat: "Errors & resources",
  tags: ["try", "except", "finally", "raise", "traceback", "error handling"],
  sum: "Errors travel up the call stack until something handles them. Catch the narrowest type, as close as you can do something useful.",
  syn: [
    ["try: ... except ValueError as e: ...", "Handle one type."],
    ["except (KeyError, IndexError):", "Handle several."],
    ["else:", "Runs if nothing was raised."],
    ["finally:", "Always runs."],
    ["raise ValueError('why')", "Signal an error."],
    ["raise AppError('x') from err", "Keep the original cause."],
    ["raise", "Inside except: pass the same error on."],
    ["class AppError(Exception): pass", "Your own type."],
    ["e.add_note('while reading row 7')", "Attach context (3.11+)."],
  ],
  code: String.raw`class ConfigError(Exception):
    """Raised when settings are missing or invalid."""

def parse_port(settings):
    try:
        port = int(settings["port"])
    except KeyError:
        raise ConfigError("port is missing") from None
    except ValueError as err:
        raise ConfigError(f"port is not a number: {settings['port']!r}") from err
    else:
        if not 0 < port < 65536:
            raise ConfigError(f"port out of range: {port}")
        return port
    finally:
        print("checked", settings)

for s in ({"port": "8080"}, {}, {"port": "abc"}, {"port": "99999"}):
    try:
        print("  ok:", parse_port(s))
    except ConfigError as err:
        cause = type(err.__cause__).__name__ if err.__cause__ else "-"
        print(f"  error: {err} (cause: {cause})")`,
  gotchas: ["A bare 'except:' also catches KeyboardInterrupt and SystemExit. Use 'except Exception:' at most, and only at the top level.", "return inside finally silently discards an exception in flight.", "Never write 'except ...: pass' without a comment saying why it's safe."],
  docs: [["Errors and exceptions", "https://docs.python.org/3/tutorial/errors.html"], ["Built-in exceptions and their hierarchy", "https://docs.python.org/3/library/exceptions.html"]],
  see: ["context-managers", "logging"],
},
{
  id: "context-managers", title: "Context Managers (with)", cat: "Errors & resources",
  tags: ["with", "enter", "exit", "contextlib", "cleanup", "RAII"],
  sum: "with guarantees cleanup, such as closing a file or releasing a lock, even when an exception is raised.",
  syn: [
    ["with open(p) as f:", "The file closes when the block ends."],
    ["with open(a) as x, open(b) as y:", "Several at once."],
    ["@contextmanager def f(): ... yield x ...", "Setup before yield, cleanup after."],
    ["__enter__ / __exit__", "The methods a class needs."],
    ["contextlib.suppress(FileNotFoundError)", "Ignore one specific error."],
    ["tempfile.TemporaryDirectory()", "Folder removed at the end."],
  ],
  code: String.raw`from contextlib import contextmanager, suppress
from pathlib import Path
import tempfile

@contextmanager
def section(name):
    print(f"<{name}>")
    try:
        yield name.upper()          # value bound by "as"
    finally:
        print(f"</{name}>")         # runs even if the body raises

with section("setup") as title:
    print("inside", title)

try:
    with section("risky"):
        raise RuntimeError("boom")
except RuntimeError as err:
    print("caught", err)

with tempfile.TemporaryDirectory() as folder:
    note = Path(folder, "note.txt")
    note.write_text("hello")
    print(note.read_text())
print("folder still there?", note.exists())

with suppress(FileNotFoundError):
    Path("missing.txt").unlink()`,
  gotchas: ["In a @contextmanager function, put yield inside try/finally. Without it, cleanup is skipped when the body raises.", "Returning True from __exit__ swallows the exception."],
  docs: [["contextlib", "https://docs.python.org/3/library/contextlib.html"], ["The with statement", "https://docs.python.org/3/reference/compound_stmts.html#the-with-statement"]],
  see: ["files-pathlib", "exceptions"],
},
{
  id: "files-pathlib", title: "Files & Paths", cat: "Files & data",
  tags: ["open", "read", "write", "pathlib", "glob", "os.path", "encoding"],
  sum: "pathlib handles paths on every operating system. open() handles contents.",
  syn: [
    ["p = Path('data') / 'log.txt'", "Join with /."],
    ["p.read_text(encoding='utf-8')", "Whole file as a string."],
    ["p.write_text(s, encoding='utf-8')", "Replace the contents."],
    ["with open(p, encoding='utf-8') as f:\n    for line in f:", "One line at a time, for big files."],
    ["open(p, 'a'), open(p, 'rb')", "Append; read bytes."],
    ["p.exists(), p.is_file(), p.stat().st_size", "Check, size in bytes."],
    ["p.name, p.stem, p.suffix, p.parent", "'log.txt', 'log', '.txt', 'data'."],
    ["p.mkdir(parents=True, exist_ok=True)", "Create folders."],
    ["folder.glob('*.csv'), folder.rglob('*.py')", "Find files; rglob goes into subfolders."],
    ["shutil.copy(a, b), p.rename(q), p.unlink()", "Copy, move, delete."],
  ],
  code: String.raw`from pathlib import Path
import tempfile

root = Path(tempfile.mkdtemp())
log = root / "logs" / "run1.txt"
log.parent.mkdir(parents=True, exist_ok=True)

log.write_text("start\nWARN low battery\nWARN hot\ndone\n", encoding="utf-8")
with open(log, "a", encoding="utf-8") as f:
    f.write("restart\n")

with open(log, encoding="utf-8") as f:
    for number, line in enumerate(f, start=1):
        if line.startswith("WARN"):
            print(number, line.rstrip("\n"))

print(log.name, log.stem, log.suffix, log.parent.name, log.stat().st_size)

(root / "logs" / "run2.txt").write_text("empty")
print(sorted(p.relative_to(root).as_posix() for p in root.rglob("*.txt")))
print(log.with_suffix(".bak").name)`,
  gotchas: [
    "Mode 'w' empties the file the moment you open it. Use 'a' to append or 'x' to fail if it exists.",
    "Pass encoding='utf-8'. Before Python 3.15 the default depends on the operating system's locale.",
    "Relative paths start from where you ran the program, not from the script. Use Path(__file__).parent for files next to your code.",
  ],
  docs: [["pathlib", "https://docs.python.org/3/library/pathlib.html"], ["open()", "https://docs.python.org/3/library/functions.html#open"], ["PEP 686: UTF-8 mode by default", "https://peps.python.org/pep-0686/"]],
  see: ["json-csv", "context-managers"],
},
{
  id: "json-csv", title: "JSON & CSV", cat: "Files & data",
  tags: ["json", "csv", "DictReader", "serialize", "dump", "load"],
  sum: "json converts to and from dicts and lists. csv handles quoting and commas inside fields, which split(',') doesn't.",
  when: ["For large tables or analysis, use pandas (see meh.DataScience)."],
  syn: [
    ["json.loads(s), json.dumps(obj, indent=2)", "String to object, object to string."],
    ["json.load(f), json.dump(obj, f)", "The same, with files."],
    ["json.dumps(obj, default=str)", "Fallback for types JSON lacks, such as dates."],
    ["csv.DictReader(f)", "Rows as dicts, keyed by the header."],
    ["csv.writer(f).writerow([...])", "Write one row."],
    ["csv.DictWriter(f, fieldnames=[...])", "Write dicts; call writeheader() first."],
    ["open(p, newline='', encoding='utf-8')", "How to open CSV files."],
  ],
  code: String.raw`import csv, io, json
from datetime import date

config = json.loads('{"name": "node-1", "pins": [4, 5], "debug": true, "owner": null}')
print(config["pins"], config["debug"], config["owner"])

config["updated"] = date(2026, 12, 22)
print(json.dumps(config, indent=2, default=str))

# io.StringIO stands in for: open("parts.csv", newline="", encoding="utf-8")
source = io.StringIO('part,qty,note\nR1,10,"1k, 5%"\nC1,4,\n')
rows = list(csv.DictReader(source))
print(rows[0])
print("total:", sum(int(r["qty"]) for r in rows))

out = io.StringIO()
writer = csv.DictWriter(out, fieldnames=["part", "qty"], extrasaction="ignore", lineterminator="\n")
writer.writeheader()
writer.writerows(rows)
print(out.getvalue(), end="")`,
  gotchas: ["Every CSV value arrives as text. Convert numbers yourself.", "JSON object keys are always strings: {1: 'a'} comes back as {'1': 'a'}.", "Open CSV files with newline='', otherwise Windows output gets blank lines between rows."],
  docs: [["json", "https://docs.python.org/3/library/json.html"], ["csv", "https://docs.python.org/3/library/csv.html"]],
  see: ["files-pathlib", "dicts"],
},
{
  id: "datetime", title: "Dates & Times", cat: "Files & data",
  tags: ["datetime", "timedelta", "timezone", "zoneinfo", "strftime", "timestamp"],
  sum: "Work in UTC, convert to local time only for display, and always attach a time zone.",
  syn: [
    ["datetime.now(timezone.utc)", "Current time, with a zone."],
    ["date.today()", "Today's date."],
    ["dt + timedelta(days=7, hours=3)", "Arithmetic."],
    ["(b - a).total_seconds()", "Length of time in seconds."],
    ["datetime.fromisoformat('2026-12-22T09:30')", "Parse ISO 8601."],
    ["datetime.strptime(s, '%m/%d/%Y')", "Parse any format."],
    ["dt.strftime('%b %d, %Y %I:%M %p')", "Format."],
    ["dt.astimezone(ZoneInfo('America/Chicago'))", "Convert zones."],
    ["time.perf_counter()", "Timer for measuring code."],
  ],
  code: String.raw`from datetime import date, datetime, timedelta, timezone
from zoneinfo import ZoneInfo

launch = datetime(2026, 3, 8, 6, 30, tzinfo=timezone.utc)
print(launch.isoformat())

for zone in ("America/Chicago", "Asia/Tokyo"):
    print(launch.astimezone(ZoneInfo(zone)).strftime("%a %b %d %I:%M %p %Z"))

due = date(2026, 12, 22) + timedelta(weeks=2)
print(due, due.strftime("%A"), (due - date(2026, 12, 22)).days, "days")

parsed = datetime.strptime("12/22/2026 14:05", "%m/%d/%Y %H:%M")
print(parsed, parsed.tzinfo)            # no zone: a "naive" datetime
print(datetime.fromtimestamp(0, timezone.utc))
print(sorted([date(2026, 5, 1), date(2025, 9, 30)])[0])`,
  gotchas: [
    "Comparing or subtracting a datetime with a zone and one without raises TypeError.",
    "datetime.utcnow() is deprecated since 3.12 because it returns a value without a zone. Use datetime.now(timezone.utc).",
    "On Windows, zoneinfo needs the tzdata package: pip install tzdata.",
    "Time code with time.perf_counter(). time.time() can jump when the clock is adjusted.",
  ],
  docs: [["datetime", "https://docs.python.org/3/library/datetime.html"], ["zoneinfo", "https://docs.python.org/3/library/zoneinfo.html"]],
  desktop: true,
});

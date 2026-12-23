ENTRIES.push(
{
  id: "threads-processes", title: "Threads & Processes", cat: "Concurrency",
  tags: ["concurrent.futures", "ThreadPoolExecutor", "ProcessPoolExecutor", "GIL", "Lock", "parallel"],
  sum: "concurrent.futures runs functions in a pool: threads for waiting on I/O, processes for heavy computation.",
  when: ["Threads: downloads, disk, databases, APIs.", "Processes: pure-Python number crunching across CPU cores."],
  syn: [
    ["with ThreadPoolExecutor(max_workers=8) as ex:", "Pool that finishes its work, then shuts down."],
    ["ex.map(func, items)", "Results in input order."],
    ["fut = ex.submit(func, arg)", "Start one call; returns a Future."],
    ["fut.result(timeout=5)", "Wait for the value, or raise its error."],
    ["as_completed(futures)", "Handle results as they finish."],
    ["with lock:", "One thread at a time in this block."],
    ["queue.Queue()", "Safe hand-off between threads."],
  ],
  code: String.raw`from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
import threading, time

def fetch(name):                 # stand-in for a network call
    time.sleep(0.2)
    return f"{name}: ok"

def count_primes(limit):         # CPU work
    return sum(all(n % d for d in range(2, int(n ** 0.5) + 1)) for n in range(2, limit))

counter, lock = 0, threading.Lock()

def add_many(times):
    global counter
    for _ in range(times):
        with lock:               # += is read, add, write: protect it
            counter += 1

if __name__ == "__main__":       # required for processes on macOS and Windows
    start = time.perf_counter()
    with ThreadPoolExecutor(max_workers=5) as ex:
        print(list(ex.map(fetch, ["a", "b", "c", "d", "e"])))
    print("five 0.2 s waits took under 0.6 s:", time.perf_counter() - start < 0.6)

    with ProcessPoolExecutor() as ex:
        print(list(ex.map(count_primes, [1_000, 5_000, 10_000])))

    with ThreadPoolExecutor() as ex:
        list(ex.map(add_many, [10_000] * 4))
    print(counter)`,
  gotchas: [
    "In standard CPython builds, the global interpreter lock (GIL) lets only one thread run Python bytecode at a time, so threads don't speed up CPU work. Free-threaded builds, first offered in 3.13, remove it.",
    "Process pools need the 'if __name__ == \"__main__\":' guard and arguments that can be pickled (no lambdas).",
    "An exception inside a submitted function stays hidden until you call result().",
  ],
  docs: [["concurrent.futures", "https://docs.python.org/3/library/concurrent.futures.html"], ["Glossary: global interpreter lock", "https://docs.python.org/3/glossary.html#term-global-interpreter-lock"], ["Python support for free threading", "https://docs.python.org/3/howto/free-threading-python.html"]],
  see: ["asyncio"], desktop: true,
},
{
  id: "asyncio", title: "async / await", cat: "Concurrency",
  tags: ["asyncio", "await", "TaskGroup", "gather", "coroutine", "timeout"],
  sum: "One thread switches between many waiting tasks. Good for thousands of connections, no help for CPU-heavy work.",
  syn: [
    ["async def f(): ...", "Calling f() makes a coroutine; it hasn't run yet."],
    ["await f()", "Run it and wait. Only inside async def."],
    ["asyncio.run(main())", "Start the event loop. Once, at the top."],
    ["async with asyncio.TaskGroup() as tg:", "Run tasks together; cancels the rest on error (3.11+)."],
    ["t = tg.create_task(f())", "Start a task; read t.result() after the block."],
    ["await asyncio.gather(a(), b())", "Run together, results in order."],
    ["async with asyncio.timeout(2):", "Give up after 2 s (3.11+)."],
    ["await asyncio.to_thread(func, arg)", "Run blocking code without freezing the loop."],
    ["asyncio.Semaphore(10)", "Limit how many run at once."],
  ],
  code: String.raw`import asyncio

async def poll(sensor, delay):
    await asyncio.sleep(delay)          # stand-in for a network request
    return f"{sensor} read"

async def main():
    # Both run at the same time: about 0.1 s in total, not 0.15 s
    async with asyncio.TaskGroup() as tg:
        a = tg.create_task(poll("temp", 0.1))
        b = tg.create_task(poll("humidity", 0.05))
    print(a.result(), "|", b.result())

    # At most two at once
    gate = asyncio.Semaphore(2)
    async def limited(n):
        async with gate:
            return await poll(f"s{n}", 0.02)
    print(await asyncio.gather(*(limited(n) for n in range(4))))

    try:
        async with asyncio.timeout(0.05):
            await poll("slow", 1)
    except TimeoutError:
        print("gave up on slow sensor")

asyncio.run(main())`,
  gotchas: [
    "time.sleep() or a blocking library call inside async code freezes every task. Use the async version or asyncio.to_thread().",
    "Forgetting await gives you a coroutine object and a 'was never awaited' warning.",
    "Keep a reference to tasks made with asyncio.create_task(), or they can be garbage-collected before finishing. TaskGroup does this for you.",
  ],
  docs: [["Coroutines and tasks", "https://docs.python.org/3/library/asyncio-task.html"], ["Developing with asyncio", "https://docs.python.org/3/library/asyncio-dev.html"]],
  see: ["threads-processes"], desktop: true,
},
{
  id: "regex", title: "Regular Expressions", cat: "Standard tools",
  tags: ["re", "search", "match", "findall", "sub", "groups", "pattern"],
  sum: "Find, extract and replace text by pattern. For fixed text, plain string methods are simpler.",
  syn: [
    ["re.search(p, s)", "First match anywhere, or None."],
    ["re.fullmatch(p, s)", "The whole string must match (validation)."],
    ["re.findall(p, s), re.finditer(p, s)", "All matches: as text, as match objects."],
    ["re.sub(p, r'\\1', s)", "Replace; \\1 is group 1."],
    ["(?P<name>...)  m['name']", "Named group."],
    ["\\d \\w \\s  .  [a-z]  [^,]", "Digit, word character, space, any, set, not a comma."],
    ["*  +  ?  {2,4}  *?", "0+, 1+, optional, 2 to 4, as few as possible."],
    ["^  $  \\b  (?:...)  a|b", "Start, end, word edge, plain group, either."],
    ["re.I, re.M, re.X", "Ignore case, ^$ per line, allow comments."],
  ],
  code: String.raw`import re

log = "2026-12-22 14:05 ERROR pump=3 temp=88.5C | 2026-12-22 14:06 INFO pump=1 temp=61.0C"

pattern = re.compile(r"""
    (?P<date>\d{4}-\d{2}-\d{2}) \s \S+ \s
    (?P<level>[A-Z]+) \s pump=(?P<pump>\d+)
    \s temp=(?P<temp>[\d.]+)
""", re.X)

for m in pattern.finditer(log):
    print(m["level"], int(m["pump"]), float(m["temp"]))

print(re.findall(r"(\w+)=(\w+)", log)[:2])
print(re.sub(r"(\d{4})-(\d{2})-(\d{2})", r"\2/\3/\1", "due 2026-12-22"))
print(re.split(r"[,;\s]+", "a, b;c  d"))
print(bool(re.fullmatch(r"[A-Z]{2}\d{4}", "AB1234")), bool(re.fullmatch(r"[A-Z]{2}\d{4}", "AB12345")))
print(re.search(r"<.+>", "<b>x</b>")[0], re.search(r"<.+?>", "<b>x</b>")[0])`,
  gotchas: ["Always write patterns as raw strings: r'\\bword\\b'. Without r, '\\b' is a backspace character.", "re.match only checks the start of the string. Use search or fullmatch.", "Don't parse HTML or JSON with regular expressions; use a parser."],
  docs: [["re", "https://docs.python.org/3/library/re.html"], ["Regular expression HOWTO", "https://docs.python.org/3/howto/regex.html"]],
  see: ["strings"],
},
{
  id: "cli-argparse", title: "Command-Line Scripts", cat: "Standard tools",
  tags: ["argparse", "sys.argv", "main", "script", "exit code"],
  sum: "argparse turns command-line text into typed values and writes --help for you.",
  syn: [
    ["if __name__ == '__main__': main()", "Run only when started directly, not on import."],
    ["p = argparse.ArgumentParser(description='...')", "Start a parser."],
    ["p.add_argument('path', type=Path)", "Required positional."],
    ["p.add_argument('-n', '--count', type=int, default=1)", "Option with a value."],
    ["p.add_argument('-v', action='store_true')", "On/off flag."],
    ["choices=['csv', 'json'], nargs='+', required=True", "Restrict, one or more, must be given."],
    ["sys.exit(1)", "Exit with an error code."],
    ["print(msg, file=sys.stderr)", "Errors go to stderr."],
  ],
  code: String.raw`import argparse

def build_parser():
    p = argparse.ArgumentParser(prog="convert", description="Convert sensor logs.")
    p.add_argument("files", nargs="+", help="input files")
    p.add_argument("-f", "--format", choices=["csv", "json"], default="csv")
    p.add_argument("-r", "--rate", type=float, default=1.0, help="samples per second")
    p.add_argument("-v", "--verbose", action="store_true")
    return p

def main(argv=None):                       # argv=None means "use the real command line"
    args = build_parser().parse_args(argv)
    if args.verbose:
        print("options:", vars(args))
    for name in args.files:
        print(f"{name} -> {name.rsplit('.', 1)[0]}.{args.format}")
    return 0

if __name__ == "__main__":
    # Real scripts end with: raise SystemExit(main())
    main(["run1.log", "run2.log", "--format", "json", "-v"])
    build_parser().print_usage()`,
  gotchas: ["type=bool doesn't do what you'd expect: bool('False') is True. Use action='store_true' or argparse.BooleanOptionalAction."],
  docs: [["argparse tutorial", "https://docs.python.org/3/howto/argparse.html"], ["argparse", "https://docs.python.org/3/library/argparse.html"]],
  see: ["subprocess", "logging"],
},
{
  id: "logging", title: "Logging", cat: "Standard tools",
  tags: ["logging", "debug", "handler", "logger", "print"],
  sum: "Messages with levels and timestamps that you can filter or send to a file without editing every print().",
  syn: [
    ["logging.basicConfig(level=logging.INFO)", "Set up once, in the main program."],
    ["log = logging.getLogger(__name__)", "One logger per module."],
    ["log.info('read %d rows', n)", "Text is built only if the message is shown."],
    ["log.exception('failed')", "Inside except: adds the traceback."],
    ["DEBUG < INFO < WARNING < ERROR < CRITICAL", "Level order."],
    ["filename='app.log'", "In basicConfig: write to a file."],
    ["RotatingFileHandler(p, maxBytes=..., backupCount=3)", "Limit log size."],
  ],
  code: String.raw`import logging, sys

logging.basicConfig(
    level=logging.INFO,
    format="%(levelname)-7s %(name)s: %(message)s",   # add %(asctime)s in real use
    stream=sys.stdout,
)
log = logging.getLogger("pump")

log.debug("hidden, because the level is INFO")
log.info("started with %d sensors", 3)
log.warning("temperature high: %.1f", 88.52)

try:
    1 / 0
except ZeroDivisionError:
    log.error("bad reading", exc_info=False)          # log.exception() adds the traceback

logging.getLogger("pump").setLevel(logging.DEBUG)
log.debug("now visible")`,
  gotchas: ["basicConfig does nothing if logging is already set up. Call it once, early, or pass force=True.", "Libraries should only call getLogger(), never basicConfig()."],
  docs: [["Logging HOWTO", "https://docs.python.org/3/howto/logging.html"], ["logging", "https://docs.python.org/3/library/logging.html"]],
  see: ["exceptions"],
},
{
  id: "subprocess", title: "Running Other Programs", cat: "Standard tools",
  tags: ["subprocess", "shell", "os.environ", "command", "capture_output"],
  sum: "subprocess.run starts a program, waits, and gives you its exit code and output.",
  syn: [
    ["subprocess.run(['git', 'status'], check=True)", "Run; raise if it fails."],
    ["capture_output=True, text=True", "Collect stdout and stderr as strings."],
    ["r.returncode, r.stdout, r.stderr", "Read the results."],
    ["timeout=30, cwd=folder, input='text'", "Limit, folder, stdin."],
    ["shutil.which('ffmpeg')", "Is it installed? Path or None."],
    ["os.environ.get('HOME')", "Read an environment variable."],
    ["shlex.split('cp \"a b\" c')", "Split a command string safely."],
  ],
  code: String.raw`import subprocess, sys

r = subprocess.run([sys.executable, "-c", "print('hi from a child process')"],
                   capture_output=True, text=True, check=True)
print(r.returncode, r.stdout.strip())

try:
    subprocess.run([sys.executable, "-c", "raise SystemExit(3)"], check=True)
except subprocess.CalledProcessError as err:
    print("failed with exit code", err.returncode)

r = subprocess.run([sys.executable, "-c", "print(input()[::-1])"],
                   input="desserts", capture_output=True, text=True)
print(r.stdout.strip())

try:
    subprocess.run([sys.executable, "-c", "import time; time.sleep(5)"], timeout=0.3)
except subprocess.TimeoutExpired:
    print("timed out")`,
  gotchas: ["Never put user input into shell=True: it lets someone run any command. Pass a list of arguments.", "Without check=True, a failing command is silent unless you look at returncode."],
  docs: [["subprocess", "https://docs.python.org/3/library/subprocess.html"], ["Security considerations", "https://docs.python.org/3/library/subprocess.html#security-considerations"]],
  see: ["cli-argparse"], desktop: true,
},
{
  id: "testing", title: "Testing with pytest", cat: "Project setup",
  tags: ["pytest", "unittest", "assert", "fixture", "parametrize", "mock"],
  sum: "Write plain functions named test_*, use assert, and run pytest. Failures show the values involved.",
  syn: [
    ["pytest -q  |  pytest -k name  |  pytest -x", "Run all; matching names; stop at the first failure."],
    ["def test_x(): assert f(2) == 4", "A test."],
    ["with pytest.raises(ValueError, match='neg'):", "Expect an error."],
    ["@pytest.mark.parametrize('a,b', [(1, 2), (3, 4)])", "One test, many inputs."],
    ["@pytest.fixture", "Shared setup, passed in by argument name."],
    ["pytest.approx(0.3)", "Compare floats."],
    ["tmp_path, capsys, monkeypatch", "Built-in fixtures: temp folder, printed output, patching."],
  ],
  code: String.raw`# test_filters.py: run with "pytest -q"
import pytest

def moving_average(values, size):
    if size < 1:
        raise ValueError("size must be positive")
    return [sum(values[i:i + size]) / size for i in range(len(values) - size + 1)]

@pytest.fixture
def signal():
    return [1, 2, 3, 4]

def test_basic(signal):
    assert moving_average(signal, 2) == [1.5, 2.5, 3.5]

@pytest.mark.parametrize("size, expected_len", [(1, 4), (4, 1), (5, 0)])
def test_length(signal, size, expected_len):
    assert len(moving_average(signal, size)) == expected_len

def test_rejects_zero(signal):
    with pytest.raises(ValueError, match="positive"):
        moving_average(signal, 0)

def test_floats():
    assert sum([0.1] * 3) == pytest.approx(0.3)

if __name__ == "__main__":       # lets this page run the tests directly
    code = pytest.main(["-q", "--no-header", "-p", "no:cacheprovider", __file__], plugins=[])
    print("exit code", int(code))`,
  gotchas: ["pytest finds files named test_*.py or *_test.py. Other names are skipped without a message.", "Test behavior, not internals, so you can refactor without rewriting tests."],
  docs: [["pytest: get started", "https://docs.pytest.org/en/stable/getting-started.html"], ["pytest: fixtures", "https://docs.pytest.org/en/stable/how-to/fixtures.html"], ["unittest (standard library)", "https://docs.python.org/3/library/unittest.html"]],
  see: ["exceptions"], desktop: true,
},
{
  id: "environments", title: "Virtual Environments & Packages", cat: "Project setup", lang: "bash",
  tags: ["venv", "pip", "uv", "requirements.txt", "pyproject.toml", "install"],
  sum: "Give each project its own environment so package versions don't collide. venv and pip ship with Python; uv is a faster third-party tool.",
  syn: [
    ["python3 -m venv .venv", "Create an environment."],
    ["source .venv/bin/activate", "Turn it on (macOS, Linux)."],
    [".venv\\Scripts\\activate", "Turn it on (Windows)."],
    ["python -m pip install requests==2.*", "Install into the active environment."],
    ["python -m pip install -r requirements.txt", "Install a list."],
    ["python -m pip install -e .", "Install your own project in editable mode."],
    ["python -m pip list --outdated", "What could be upgraded."],
    ["deactivate", "Turn it off."],
  ],
  code: String.raw`# Standard tools
python3 -m venv .venv
source .venv/bin/activate              # Windows: .venv\Scripts\activate
python -m pip install --upgrade pip
python -m pip install requests pytest
python -m pip freeze > requirements.txt

# Later, on another machine
python3 -m venv .venv && source .venv/bin/activate
python -m pip install -r requirements.txt

# The same job with uv (https://docs.astral.sh/uv/)
uv init myproject && cd myproject
uv add requests
uv add --dev pytest
uv run pytest`,
  norun: "These commands create folders and download packages.",
  gotchas: ["Use 'python -m pip' so packages go to the Python you're actually running.", "'externally-managed-environment' means the operating system owns that Python. Create a venv instead of using --break-system-packages.", "Don't commit .venv to Git. Commit requirements.txt or pyproject.toml plus the lock file."],
  docs: [["venv", "https://docs.python.org/3/library/venv.html"], ["Installing packages (PyPA)", "https://packaging.python.org/en/latest/tutorials/installing-packages/"], ["Externally managed environments", "https://packaging.python.org/en/latest/specifications/externally-managed-environments/"], ["uv", "https://docs.astral.sh/uv/"]],
  see: ["testing"],
});

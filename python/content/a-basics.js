// Basics: syntax and functions. Code uses String.raw, so write \n exactly as Python needs it.
ENTRIES.push(
{
  id: "variables-types", title: "Variables, Types & Numbers", cat: "Syntax",
  tags: ["int", "float", "bool", "None", "casting", "Decimal"],
  sum: "Names point at objects, and the object carries the type. int has no size limit; float is a 64-bit binary number.",
  syn: [
    ["x = 5; name: str = 'Ada'", "Assign. The annotation is optional and not enforced at run time."],
    ["a, b = b, a", "Swap, or unpack several values."],
    ["7 / 2, 7 // 2, 7 % 2, 2 ** 10", "3.5, 3 (floor), 1, 1024."],
    ["int('42'), float('3.5'), str(9), bool('')", "Convert between types."],
    ["x is None", "Test for None with 'is', not ==."],
    ["isinstance(x, (int, float))", "Type check, subclasses included."],
    ["0xff, 0b1010, 1_000_000", "Hex, binary and readable digit groups."],
    ["round(x, 2), abs(x), divmod(7, 2)", "Common numeric helpers."],
  ],
  code: String.raw`from decimal import Decimal
import math

count = 3
price = 19.99
print(type(count).__name__, type(price).__name__)

print(2 ** 100)                     # ints never overflow
print(7 // 2, -7 // 2, -7 % 2)      # floor division rounds down, not toward zero

print(0.1 + 0.2 == 0.3)             # binary floats can't store 0.1 exactly
print(math.isclose(0.1 + 0.2, 0.3))
print(Decimal("0.1") + Decimal("0.2"))   # exact decimals, e.g. for money

# Falsy values: False, None, 0, 0.0, "", [], {}, set()
for value in (0, "", [], "0", [0]):
    print(repr(value), bool(value))`,
  gotchas: [
    "Compare floats with math.isclose(), not ==.",
    "round() rounds halves to the nearest even number: round(2.5) is 2.",
    "b = a doesn't copy a list or dict. Both names point at the same object; use a.copy() or copy.deepcopy(a).",
  ],
  docs: [["Built-in types", "https://docs.python.org/3/library/stdtypes.html"], ["Floating-point arithmetic: issues and limitations", "https://docs.python.org/3/tutorial/floatingpoint.html"], ["round()", "https://docs.python.org/3/library/functions.html#round"]],
  see: ["strings", "type-hints"],
},
{
  id: "strings", title: "Strings & f-strings", cat: "Syntax",
  tags: ["format", "split", "join", "slice", "encode", "bytes"],
  sum: "Immutable Unicode text. f-strings format values inline; split and join convert to and from lists.",
  syn: [
    ["f'{name}: {x:.2f}'", "Insert a value, 2 decimals."],
    ["f'{x=}'", "Debug form: prints the expression and its value."],
    ["f'{n:>8,}'  f'{p:.1%}'  f'{n:#x}'", "Right-align with commas, percent, hex."],
    ["s[0], s[-1], s[2:5], s[::-1]", "First, last, slice, reversed."],
    ["s.split(','), ', '.join(parts)", "Text to list, list to text."],
    ["s.strip(), s.replace('a', 'b')", "Trim, substitute. Both return new strings."],
    ["s.startswith('x'), 'sub' in s, s.find('x')", "Search. find gives -1 when missing."],
    ["s.removeprefix('www.')", "Drop a known prefix (removesuffix too)."],
    ["s.encode('utf-8'), b.decode('utf-8')", "Text to bytes and back."],
    ["r'C:\\temp'", "Raw string: backslashes stay as typed."],
  ],
  code: String.raw`line = "  temp_01, 23.456, C \n"
sensor, value, unit = [part.strip() for part in line.split(",")]
value = float(value)

print(f"{sensor:<10}|{value:>8.1f}|{unit:^5}|")
print(f"{value=}")
print(f"{1234567:,} {0.0715:.1%} {255:#06x} {5:08b}")

word = "metastable"
print(word[0], word[-1], word[:4], word[::-1])
print("-".join(["2026", "12", "22"]))
print("naïve".encode("utf-8"), len("naïve"), len("naïve".encode()))

text = """Triple quotes
keep line breaks."""
print(text.splitlines())`,
  gotchas: [
    "Strings can't be changed in place. s.upper() returns a new string, so write s = s.upper().",
    "str.strip('abc') removes any of those characters from the ends, not the word 'abc'. Use removeprefix or removesuffix for that.",
    "Building a long string with += in a loop can be slow. Collect parts in a list and ''.join() them.",
  ],
  docs: [["String methods", "https://docs.python.org/3/library/stdtypes.html#string-methods"], ["Format specification mini-language", "https://docs.python.org/3/library/string.html#format-specification-mini-language"]],
  see: ["regex", "files-pathlib"],
},
{
  id: "control-flow", title: "if, for, while & match", cat: "Syntax",
  tags: ["loop", "enumerate", "range", "zip", "break", "switch", "pattern matching", "walrus"],
  sum: "Branching and looping. for walks over any iterable; match compares structure, not only values.",
  syn: [
    ["if a: ... elif b: ... else: ...", "Branch."],
    ["x = a if cond else b", "Conditional expression."],
    ["for i in range(2, 10, 2)", "2, 4, 6, 8. The stop value is left out."],
    ["for i, item in enumerate(xs, start=1)", "Index and item together."],
    ["for a, b in zip(xs, ys, strict=True)", "Walk two lists; strict raises if lengths differ."],
    ["break / continue", "Leave the loop / skip to the next pass."],
    ["for ... else:", "else runs only if the loop didn't break."],
    ["while (line := f.readline()):", "Assign and test in one step."],
    ["match cmd: case ['go', d]: ... case _: ...", "Structural pattern matching (3.10+)."],
  ],
  code: String.raw`def describe(command):
    match command.split():
        case ["quit"]:
            return "bye"
        case ["go", ("north" | "south") as direction]:
            return f"walking {direction}"
        case ["add", *numbers] if numbers:
            return sum(int(n) for n in numbers)
        case _:
            return "unknown command"

for c in ("go north", "add 1 2 3", "add", "quit"):
    print(f"{c!r:12} -> {describe(c)}")

for n in (9, 13):
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            print(n, "is divisible by", d)
            break
    else:                       # no break happened
        print(n, "is prime")

names, scores = ["Ana", "Ben"], [91, 84]
for rank, (name, score) in enumerate(zip(names, scores, strict=True), start=1):
    print(rank, name, score)`,
  gotchas: [
    "Don't add or remove list items while looping over that list. Loop over a copy (xs[:]) or build a new list.",
    "In match, a bare name captures: 'case RED:' matches anything and assigns it. Use a dotted name such as Color.RED or a literal.",
  ],
  docs: [["Control flow tutorial", "https://docs.python.org/3/tutorial/controlflow.html"], ["The match statement", "https://docs.python.org/3/reference/compound_stmts.html#the-match-statement"]],
  see: ["comprehensions", "enums"],
},
{
  id: "functions", title: "Functions & Arguments", cat: "Functions",
  tags: ["def", "args", "kwargs", "lambda", "default", "scope"],
  sum: "Positional, keyword and default arguments, and ways to collect or force them.",
  syn: [
    ["def f(a, b=2): return a + b", "Default value for b."],
    ["def f(*args, **kwargs)", "Collect extra positional (tuple) and keyword (dict) arguments."],
    ["def f(x, *, verbose=False)", "After *, arguments must be named."],
    ["def f(x, /)", "Before /, arguments are positional only."],
    ["f(*items, **options)", "Unpack a list and a dict into arguments."],
    ["return lo, hi", "Return a tuple; unpack with lo, hi = f()."],
    ["lambda x: x * 2", "Small one-expression function."],
    ["nonlocal n / global n", "Assign to an outer or module variable."],
  ],
  code: String.raw`def summarize(values, *, digits=1, label="data"):
    """Return (min, mean, max), rounded."""
    mean = sum(values) / len(values)
    print(f"{label}: {len(values)} values")
    return tuple(round(v, digits) for v in (min(values), mean, max(values)))

low, avg, high = summarize([3, 4.25, 8.5], label="voltage")
print(low, avg, high)

def log(level, *parts, **fields):
    extra = " ".join(f"{k}={v}" for k, v in fields.items())
    print(f"[{level}]", *parts, extra)

log("info", "sensor", "ready", pin=4, rate=50)

# The mutable-default trap, and the fix
def bad(item, box=[]):
    box.append(item)
    return box

def good(item, box=None):
    box = [] if box is None else box
    box.append(item)
    return box

bad(1); good(1)
print(bad(2), good(2))`,
  gotchas: [
    "Default values are created once, when the function is defined. Use None instead of [] or {} and create the object inside.",
    "Assigning to a name anywhere in a function makes it local everywhere in that function, which is the usual cause of UnboundLocalError.",
  ],
  docs: [["More on defining functions", "https://docs.python.org/3/tutorial/controlflow.html#more-on-defining-functions"], ["Why are default values shared between objects?", "https://docs.python.org/3/faq/programming.html#why-are-default-values-shared-between-objects"]],
  see: ["closures-decorators", "type-hints"],
},
{
  id: "closures-decorators", title: "Closures, Decorators & functools", cat: "Functions",
  tags: ["decorator", "wraps", "cache", "lru_cache", "partial", "closure"],
  sum: "Functions are values. A decorator takes a function and returns a wrapped one, which suits timing, caching, retries and registration.",
  when: ["The same before/after code would wrap many functions.", "Caching a pure function: @functools.cache is enough."],
  syn: [
    ["@deco\ndef f(): ...", "Same as f = deco(f)."],
    ["@functools.wraps(func)", "Keep the original name and docstring."],
    ["@functools.cache", "Remember results for each set of arguments."],
    ["@functools.lru_cache(maxsize=256)", "The same, with a size limit."],
    ["functools.partial(f, 10)", "New function with some arguments filled in."],
    ["functools.reduce(op, xs, start)", "Fold a sequence into one value."],
  ],
  code: String.raw`import functools

def retry(times):
    """Decorator with an argument: retry on ValueError."""
    def decorate(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except ValueError as err:
                    print(f"attempt {attempt} failed: {err}")
            raise RuntimeError(f"{func.__name__} failed {times} times")
        return wrapper
    return decorate

readings = iter([None, None, 21.5])

@retry(times=3)
def read_sensor():
    value = next(readings)
    if value is None:
        raise ValueError("no data")
    return value

print(read_sensor(), read_sensor.__name__)

@functools.cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80), fib.cache_info().currsize)

to_binary = functools.partial(int, base=2)
print(to_binary("1011"))`,
  gotchas: [
    "Closures look variables up when called, not when created: [lambda: i for i in range(3)] all return 2. Bind now with lambda i=i: i.",
    "cache needs hashable arguments, so lists and dicts don't work.",
    "@cache on a method also keeps self alive for as long as the cache does.",
  ],
  docs: [["functools", "https://docs.python.org/3/library/functools.html"], ["Glossary: decorator", "https://docs.python.org/3/glossary.html#term-decorator"], ["Why do lambdas defined in a loop return the same result?", "https://docs.python.org/3/faq/programming.html#why-do-lambdas-defined-in-a-loop-with-different-values-all-return-the-same-result"]],
  see: ["functions", "context-managers"],
});

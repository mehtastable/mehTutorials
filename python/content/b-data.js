ENTRIES.push(
{
  id: "lists-tuples", title: "Lists & Tuples", cat: "Collections",
  tags: ["append", "slice", "sort", "unpack", "array"],
  sum: "A list is an ordered, changeable sequence. A tuple is the fixed version, good for small records and dict keys.",
  syn: [
    ["xs = [1, 2, 3]; t = (1, 2); one = (1,)", "Create. One-item tuples need the comma."],
    ["xs.append(4), xs.extend([5, 6])", "Add one item, add many."],
    ["xs.insert(0, x), xs.pop(), xs.remove(x)", "Insert, remove last, remove first match."],
    ["xs[1:3], xs[-1], xs[::2]", "Slice, last item, every second item."],
    ["del xs[0], xs.clear()", "Delete by index, empty the list."],
    ["first, *rest = xs", "Unpack the head and the remainder."],
    ["x in xs, xs.index(x), xs.count(x)", "Search (these scan the list)."],
    ["xs.copy(), xs[:]", "Shallow copy."],
    ["[*a, *b]", "Join lists."],
    ["[[0] * 3 for _ in range(2)]", "2 × 3 grid with independent rows."],
  ],
  code: String.raw`temps = [21.5, 19.0, 23.2]
temps.append(20.1)
temps.extend([18.4, 22.0])
print(temps, len(temps))

print(temps[0], temps[-1], temps[1:3])
first, *middle, last = temps
print(first, middle, last)

temps.sort()                       # in place, returns None
print(temps, "lowest:", temps[0])

# Shared rows: a classic bug
wrong = [[0] * 3] * 2
right = [[0] * 3 for _ in range(2)]
wrong[0][0] = right[0][0] = 1
print("wrong", wrong)
print("right", right)

point = (3, 4)                     # tuples can be dict keys
grid = {point: "start"}
print(grid[3, 4])`,
  gotchas: [
    "xs = xs.sort() sets xs to None. Use xs.sort() on its own line, or xs = sorted(xs).",
    "[[0] * 3] * 2 repeats the same row object. Use a comprehension.",
    "insert(0, x) and pop(0) move every other element. Use collections.deque for queues.",
  ],
  docs: [["More on lists", "https://docs.python.org/3/tutorial/datastructures.html#more-on-lists"], ["Sequence types", "https://docs.python.org/3/library/stdtypes.html#sequence-types-list-tuple-range"], ["Time complexity (Python wiki)", "https://wiki.python.org/moin/TimeComplexity"]],
  see: ["comprehensions", "sorting", "collections-module"],
},
{
  id: "dicts", title: "Dictionaries", cat: "Collections",
  tags: ["dict", "get", "items", "setdefault", "merge", "map", "hash table"],
  sum: "Key → value lookup. Dicts remember insertion order, and lookups don't get slower in proportion to size.",
  syn: [
    ["d = {'a': 1}; dict(a=1)", "Create."],
    ["d['a'], d.get('z', 0)", "Read. [] raises KeyError; get returns a default."],
    ["d['b'] = 2; d.update(c=3)", "Set one, set several."],
    ["del d['a']; d.pop('a', None)", "Remove. pop with a default never raises."],
    ["for k, v in d.items()", "Loop over pairs."],
    ["'a' in d", "Is the key present?"],
    ["d.setdefault(k, []).append(x)", "Get, or insert a default first."],
    ["d1 | d2", "Merge; the right side wins (3.9+)."],
    ["{k: v for k, v in pairs}", "Dict comprehension."],
    ["max(d, key=d.get)", "Key with the largest value."],
  ],
  code: String.raw`stock = {"resistor": 120, "led": 45}
stock["capacitor"] = 60
stock["led"] -= 5
print(stock)
print(stock.get("diode", 0), "diode" in stock)

for part, qty in stock.items():
    print(f"{part:<10}{qty:>5}")

# Group rows by key
rows = [("red", 3), ("blue", 5), ("red", 7)]
groups = {}
for color, n in rows:
    groups.setdefault(color, []).append(n)
print(groups)

defaults = {"baud": 9600, "parity": "none"}
config = defaults | {"baud": 115200}
print(config)
print(max(stock, key=stock.get))
print({qty: part for part, qty in stock.items()})   # invert`,
  gotchas: [
    "Changing a dict's size while looping over it raises RuntimeError. Loop over list(d) instead.",
    "Keys must be hashable: strings, numbers and tuples of those work; lists don't.",
    "1, 1.0 and True are the same key, because they compare equal.",
  ],
  docs: [["Mapping types: dict", "https://docs.python.org/3/library/stdtypes.html#dict"], ["Dictionaries tutorial", "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"]],
  see: ["collections-module", "json-csv"],
},
{
  id: "sets", title: "Sets", cat: "Collections",
  tags: ["set", "frozenset", "unique", "union", "intersection"],
  sum: "Unordered collection of unique, hashable items, with set algebra and fast membership tests.",
  syn: [
    ["s = {1, 2}; empty = set()", "Create. {} is an empty dict."],
    ["s.add(3), s.discard(9)", "Add; remove without an error if missing."],
    ["a | b, a & b, a - b, a ^ b", "Union, intersection, difference, in one but not both."],
    ["a <= b, a.isdisjoint(b)", "Subset; no items in common."],
    ["set(xs)", "Unique items, order lost."],
    ["list(dict.fromkeys(xs))", "Unique items, order kept."],
    ["frozenset(xs)", "Hashable set, usable as a dict key."],
  ],
  code: String.raw`installed = {"numpy", "pandas", "scipy"}
needed = {"numpy", "torch"}

print("missing:", needed - installed)
print("both:", needed & installed)
print("all:", sorted(needed | installed))
print("only one side:", sorted(needed ^ installed))

ids = [7, 3, 7, 1, 3]
print(len(set(ids)), "unique")
print(list(dict.fromkeys(ids)))     # unique, first-seen order

seen = set()
for n in ids:
    if n in seen:
        print("duplicate", n)
    seen.add(n)`,
  gotchas: ["Set order isn't defined and can change between runs. Sort before printing or comparing output.", "s.remove(x) raises KeyError when x is missing; s.discard(x) doesn't."],
  docs: [["Set types", "https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset"]],
  see: ["dicts"],
},
{
  id: "collections-module", title: "Counter, defaultdict, deque & heapq", cat: "Collections",
  tags: ["collections", "queue", "stack", "priority queue", "namedtuple", "heap"],
  sum: "Specialized containers from the standard library that replace a lot of hand-written code.",
  syn: [
    ["Counter(xs).most_common(3)", "Count items; top 3."],
    ["defaultdict(list)[k].append(x)", "Missing keys start as an empty list."],
    ["dq = deque(maxlen=5)", "Queue that keeps only the last 5."],
    ["dq.append(x), dq.appendleft(x)", "Add at the right or left."],
    ["dq.pop(), dq.popleft()", "Remove from the right or left."],
    ["heapq.heappush(h, x), heapq.heappop(h)", "Priority queue: pops the smallest."],
    ["heapq.nlargest(3, xs)", "Top 3 without a full sort."],
    ["ChainMap(cli, env, defaults)", "Look through several dicts in order."],
  ],
  code: String.raw`from collections import Counter, defaultdict, deque
import heapq

log = "INFO WARN INFO ERROR INFO WARN".split()
print(Counter(log).most_common(2))

by_letter = defaultdict(list)
for word in ["ant", "bee", "ape", "bat"]:
    by_letter[word[0]].append(word)
print(dict(by_letter))

# Moving average over the last three readings
window = deque(maxlen=3)
for reading in [10, 20, 30, 40, 50]:
    window.append(reading)
    print(sum(window) / len(window), end=" ")
print()

# Priority queue: lowest number first
tasks = []
heapq.heappush(tasks, (2, "write docs"))
heapq.heappush(tasks, (1, "fix bug"))
heapq.heappush(tasks, (3, "refactor"))
while tasks:
    priority, name = heapq.heappop(tasks)
    print(priority, name)`,
  gotchas: [
    "Reading a missing key from a defaultdict creates it. Use d.get(k) or 'k in d' to look without adding.",
    "heapq is a min-heap. For largest-first, push negative priorities.",
    "Indexing into the middle of a deque is slow on long deques; use a list for random access.",
  ],
  docs: [["collections", "https://docs.python.org/3/library/collections.html"], ["heapq", "https://docs.python.org/3/library/heapq.html"]],
  see: ["dicts", "lists-tuples"],
},
{
  id: "comprehensions", title: "Comprehensions", cat: "Iteration",
  tags: ["list comprehension", "filter", "map", "generator expression", "any", "all"],
  sum: "Build a list, dict or set from an iterable in one expression. Swap [] for () to produce items lazily.",
  syn: [
    ["[f(x) for x in xs if cond]", "Transform and filter."],
    ["{k: v for k, v in pairs}", "Dict."],
    ["{x.lower() for x in xs}", "Set."],
    ["(x * x for x in xs)", "Generator: items one at a time, no list."],
    ["[a if cond else b for x in xs]", "Choose a value (if/else goes first)."],
    ["[x for row in grid for x in row]", "Flatten. Read the fors left to right."],
    ["any(x > 0 for x in xs), all(...)", "Stop as soon as the answer is known."],
  ],
  code: String.raw`words = ["Volt", "ohm", "Ampere", "watt"]
print([w.lower() for w in words if len(w) == 4])
print({w: len(w) for w in words})
print(["even" if n % 2 == 0 else "odd" for n in range(4)])

grid = [[1, 2, 3], [4, 5, 6]]
print([x for row in grid for x in row])                 # flatten
print([[row[i] for row in grid] for i in range(3)])     # transpose
print(list(zip(*grid)))                                 # transpose, as tuples

total = sum(n * n for n in range(1_000))                # no list is built
print(total, any(n > 5 for row in grid for n in row))`,
  gotchas: ["If it needs more than two fors or a complicated condition, write a normal loop.", "Don't use a comprehension only for side effects such as printing.", "A generator can be read once. Looping over it a second time yields nothing."],
  docs: [["List comprehensions", "https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions"], ["Generator expressions", "https://docs.python.org/3/reference/expressions.html#generator-expressions"]],
  see: ["generators", "control-flow"],
},
{
  id: "sorting", title: "Sorting", cat: "Iteration",
  tags: ["sorted", "key", "itemgetter", "reverse", "stable", "bisect"],
  sum: "sorted() returns a new list and list.sort() works in place. A key function decides what to compare.",
  syn: [
    ["sorted(xs, reverse=True)", "New list, largest first."],
    ["sorted(xs, key=len)", "Sort by a computed value."],
    ["sorted(rows, key=lambda r: (r[1], r[0]))", "By column 1, then column 0."],
    ["sorted(rows, key=itemgetter('age'))", "By a dict key or index."],
    ["key=lambda r: (-r.score, r.name)", "Number descending, name ascending."],
    ["min(xs, key=f), max(xs, key=f)", "One extreme without sorting."],
    ["bisect.bisect_left(xs, x)", "Position in an already sorted list."],
  ],
  code: String.raw`from bisect import bisect_right
from operator import itemgetter

people = [
    {"name": "Cy", "age": 31}, {"name": "Al", "age": 25},
    {"name": "Bo", "age": 31}, {"name": "di", "age": 19},
]
print([p["name"] for p in sorted(people, key=itemgetter("age"))])
print([p["name"] for p in sorted(people, key=lambda p: (-p["age"], p["name"]))])
print(sorted(["b", "A", "c"]), sorted(["b", "A", "c"], key=str.lower))

# Numbers hidden in text sort as text unless you convert
print(sorted(["10", "9", "2"]), sorted(["10", "9", "2"], key=int))

# Grade lookup with a sorted table
cutoffs, grades = [60, 70, 80, 90], "FDCBA"
print([grades[bisect_right(cutoffs, s)] for s in (55, 70, 89, 95)])`,
  gotchas: ["Mixed types that can't be compared, such as None and int, raise TypeError. Handle None in the key.", "Sorting is stable: equal items keep their order, so you can sort by the secondary key first and the primary key second."],
  docs: [["Sorting techniques", "https://docs.python.org/3/howto/sorting.html"], ["bisect", "https://docs.python.org/3/library/bisect.html"]],
  see: ["lists-tuples"],
},
{
  id: "generators", title: "Iterators, Generators & itertools", cat: "Iteration",
  tags: ["yield", "lazy", "itertools", "chain", "islice", "batched", "groupby", "product"],
  sum: "A generator function yields values one at a time, so you can process files or streams that don't fit in memory.",
  when: ["Reading large files or endless streams.", "Building a pipeline of steps without intermediate lists."],
  syn: [
    ["def gen(): yield x", "Calling it returns a generator."],
    ["yield from other()", "Pass through another iterable."],
    ["next(it, default)", "Next item, or the default at the end."],
    ["itertools.islice(it, 5)", "First 5 items of any iterator."],
    ["itertools.chain(a, b)", "One after the other."],
    ["itertools.batched(xs, 3)", "Tuples of up to 3 (3.12+)."],
    ["itertools.pairwise(xs)", "(a,b), (b,c), ... (3.10+)."],
    ["itertools.product(a, b), combinations(xs, 2)", "Nested loops; pairs."],
    ["itertools.accumulate(xs)", "Running totals."],
  ],
  code: String.raw`from itertools import accumulate, batched, combinations, groupby, islice, pairwise

def countdown(n):
    while n > 0:
        yield n
        n -= 1

print(list(countdown(4)))

def fibonacci():
    a, b = 0, 1
    while True:                 # endless, but only computed on demand
        yield a
        a, b = b, a + b

print(list(islice(fibonacci(), 10)))

lines = iter(["# header", "3", "", "4", "x"])
clean = (s for s in lines if s and not s.startswith("#"))
numbers = (int(s) for s in clean if s.isdigit())
print(sum(numbers))             # nothing ran until here

print(list(batched("ABCDE", 2)))
print([b - a for a, b in pairwise([1, 4, 9, 16])])
print(list(accumulate([5, 3, 2])))
print(list(combinations("ABC", 2)))
print({k: len(list(g)) for k, g in groupby("aaabbc")})`,
  gotchas: ["groupby only groups neighbors. Sort by the same key first if equal items aren't adjacent.", "Iterators are used up as you read them. Make a list if you need two passes."],
  docs: [["itertools", "https://docs.python.org/3/library/itertools.html"], ["Generators tutorial", "https://docs.python.org/3/tutorial/classes.html#generators"]],
  see: ["comprehensions", "files-pathlib"],
});

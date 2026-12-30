// Next steps: lessons 8 to 14. Same ids and order in every language (except SQL), so they can be compared.
ENTRIES.push(
{
  id: "next-lookup", lesson: 8, part: "Next steps", title: "Dictionaries", tags: ["dict", "key", "value", "lookup", "count"],
  sum: "Store values under a name instead of a position, and look them up instantly.",
  steps: [
    "A dictionary holds pairs: {'led': 40}. The part before the colon is the key, the part after is the value.",
    "stock['mcu'] reads a value. stock['fan'] = 5 adds one, or replaces it if the key is already there.",
    "Asking for a missing key is an error. Check with in first, or use get, which lets you give a default.",
    "Looping over .items() gives you the key and the value together.",
  ],
  syn: [["d = {'a': 1, 'b': 2}", "Create. {} is empty."], ["d['a']", "Read. KeyError if it's missing."], ["d.get('x', 0)", "Read, or 0 if it's missing."], ["d['c'] = 3", "Add or replace."], ["'a' in d", "Is the key there?"], ["for k, v in d.items():", "Visit every pair."], ["del d['a']", "Remove."]],
  code: String.raw`stock = {"led": 40, "cap": 12, "mcu": 3}

print("mcu:", stock["mcu"])
stock["fan"] = 5                # add a new one
stock["led"] -= 5               # change one

if "relay" in stock:
    print("relay:", stock["relay"])
else:
    print("no relay")

for part, count in stock.items():
    print(part, count)
print("kinds of parts:", len(stock))`,
  task: "Count how many times each letter appears in the word banana, and print each letter with its count.",
  solution: String.raw`counts = {}
for letter in "banana":
    counts[letter] = counts.get(letter, 0) + 1

for letter, n in counts.items():
    print(letter, n)`,
  gotchas: ["KeyError: 'relay' means that key isn't there. Check the spelling, including capitals.", "Each key exists only once. Storing to it again replaces the old value.", "Don't add or remove keys while looping over the same dictionary. Loop over list(d) instead."],
  docs: [["Tutorial: dictionaries", "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"], ["dict: every method", "https://docs.python.org/3/library/stdtypes.html#dict"]], ref: [["dicts", "Dictionaries"], ["collections-module", "Counter, defaultdict, deque & heapq"]],
},
{
  id: "next-text", lesson: 9, title: "Working with Text", tags: ["string", "split", "strip", "replace", "join"],
  sum: "Clean text up, take it apart, and turn pieces of it into numbers.",
  steps: [
    "Text has methods: tools you call with a dot, such as text.upper().",
    "Text never changes in place. Each method gives you new text, so store the result.",
    "strip() removes spaces from both ends. Do it first with anything a person or a file gave you.",
    "split('=') cuts the text at every = and gives a list. '-'.join(items) does the reverse.",
    "Pieces are still text. Use float() or int() before doing math with them.",
  ],
  syn: [["s.strip()", "Remove spaces at both ends."], ["s.upper(), s.lower()", "Change case."], ["s.split(',')", "Cut into a list. split() alone cuts at spaces."], ["'-'.join(items)", "Glue a list together."], ["s.replace('a', 'b')", "Replace every a."], ["'x' in s", "Does it contain x?"], ["s[0], s[-1], s[1:4]", "First letter, last, letters 2 to 4."]],
  code: String.raw`raw = "  Temp=21.5  "
clean = raw.strip()
print(f"[{clean}] has {len(clean)} characters")
print(clean.upper())

if "=" in clean:
    name, value = clean.split("=")
    print("name:", name)
    print("one more:", float(value) + 1)

print(clean.replace("Temp", "Temperature"))
print("-".join(["red", "green", "blue"]))`,
  task: "From the text 'ada lovelace', print the initials in capitals: AL.",
  solution: String.raw`name = "ada lovelace"

initials = ""
for word in name.split():
    initials += word[0].upper()
print(initials)`,
  gotchas: ["raw.strip() on its own line does nothing you can see. Write raw = raw.strip().", "name, value = text.split('=') fails if there are two = signs. split('=', 1) cuts only once."],
  docs: [["String methods", "https://docs.python.org/3/library/stdtypes.html#string-methods"], ["Tutorial: strings", "https://docs.python.org/3/tutorial/introduction.html#text"]], ref: [["strings", "Strings & f-strings"], ["regex", "Regular Expressions"]],
},
{
  id: "next-files", lesson: 10, title: "Read & Write Files", tags: ["open", "read", "write", "append", "with"],
  sum: "Keep data after your program ends, and read data that something else saved.",
  steps: [
    "open(name, 'w') opens a file for writing. If it already exists, its old contents are erased.",
    "'a' adds to the end, and 'r' (or nothing) reads.",
    "Use with: it closes the file for you, even if something goes wrong.",
    "Reading a file with a for loop gives one line at a time, as text, with the line break still on the end.",
    "A plain file name means the folder you run the program from. The editor on this page has its own temporary folder.",
  ],
  syn: [["with open('a.txt', 'w') as f:", "Write, replacing the file."], ["with open('a.txt', 'a') as f:", "Add to the end."], ["f.write('hi\\n')", "Write text. \\n starts a new line."], ["with open('a.txt') as f:", "Read."], ["for line in f:", "One line at a time."], ["f.read()", "The whole file as one text."]],
  code: String.raw`with open("temps.txt", "w") as f:       # w: start a new file
    f.write("21.5\n")
    f.write("23.0\n")

with open("temps.txt", "a") as f:       # a: add to the end
    f.write("19.5\n")

total = 0
count = 0
with open("temps.txt") as f:
    for line in f:
        value = float(line)
        print("read", value)
        total += value
        count += 1
print("lines:", count, "sum:", total)`,
  task: "Write the numbers 4, 9, 2, 7 and 5 to a file, one per line. Then read the file and print how many lines it has and the largest number.",
  solution: String.raw`with open("numbers.txt", "w") as f:
    for n in [4, 9, 2, 7, 5]:
        f.write(f"{n}\n")

numbers = []
with open("numbers.txt") as f:
    for line in f:
        numbers.append(int(line))
print("lines:", len(numbers))
print("largest:", max(numbers))`,
  gotchas: ["'w' erases an existing file the moment it opens, before you write anything.", "FileNotFoundError usually means the program is running in another folder. print(os.getcwd()) shows which one (import os first).", "If accents look wrong, add encoding='utf-8' to both open calls."],
  docs: [["Tutorial: reading and writing files", "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files"], ["open()", "https://docs.python.org/3/library/functions.html#open"]], ref: [["files-pathlib", "Files & Paths"], ["json-csv", "JSON & CSV"]],
},
{
  id: "next-errors", lesson: 11, title: "When Things Go Wrong", tags: ["try", "except", "raise", "exception", "error"],
  sum: "Handle bad input and missing files without crashing.",
  steps: [
    "When something fails, Python raises an exception. Nobody handles it: the program stops and prints a traceback.",
    "Read a traceback from the bottom. The last line says what went wrong, and the lines above say where.",
    "Put the risky lines in try. If one fails, Python jumps to the matching except and carries on after it.",
    "Name the error you expect, such as ValueError. A bare except hides your own mistakes too.",
    "raise makes an error of your own, for when a function can't do its job.",
  ],
  syn: [["try:", "Try the lines in this block."], ["except ValueError:", "Run this if that error happened."], ["except OSError as e:", "Keep the error in e, to print it."], ["finally:", "Always run this, error or not."], ["raise ValueError('why')", "Report a problem to the caller."]],
  code: String.raw`for text in ["21.5", "n/a", "19"]:
    try:
        value = float(text)
        print("ok:", value)
    except ValueError:
        print("skipped:", text)

try:
    with open("missing.txt") as f:
        print(f.read())
except FileNotFoundError:
    print("there is no missing.txt")

print("still running")`,
  task: "Write safe_divide(a, b) that prints the result, or 'can't divide by zero' when b is 0. Try it with 10 and 4, then with 1 and 0.",
  solution: String.raw`def safe_divide(a, b):
    try:
        print(a / b)
    except ZeroDivisionError:
        print("can't divide by zero")

safe_divide(10, 4)
safe_divide(1, 0)`,
  gotchas: ["Keep try blocks short, so you know which line failed.", "except: pass makes errors disappear, and then you can't find them. At least print something."],
  docs: [["Tutorial: errors and exceptions", "https://docs.python.org/3/tutorial/errors.html"], ["Built-in exceptions", "https://docs.python.org/3/library/exceptions.html"]], ref: [["exceptions", "Exceptions"]],
},
{
  id: "next-types", lesson: 12, title: "Classes", tags: ["class", "object", "method", "self", "__init__"],
  sum: "Keep data that belongs together in one thing, along with the functions that use it.",
  steps: [
    "A class is a plan. Sensor('kitchen', 21.5, 25) makes an object from it, with its own values.",
    "__init__ runs when you make an object. It stores the values on self, which means this object.",
    "Functions inside a class are called methods. Their first parameter is always self.",
    "Use a dot to reach what's inside: oven.temp reads a value, oven.status() calls a method.",
  ],
  syn: [["class Sensor:", "Define a type. Names start with a capital."], ["def __init__(self, name):", "Runs when you make one."], ["self.name = name", "Store a value in this object."], ["def status(self):", "A method."], ["s = Sensor('oven')", "Make an object."], ["s.name, s.status()", "Read a value, call a method."]],
  code: String.raw`class Sensor:
    def __init__(self, name, temp, limit):
        self.name = name
        self.temp = temp
        self.limit = limit

    def status(self):
        if self.temp > self.limit:
            return "HIGH"
        return "ok"

kitchen = Sensor("kitchen", 21.5, 25)
oven = Sensor("oven", 180.0, 90)

for s in [kitchen, oven]:
    print(s.name, s.temp, s.status())

kitchen.temp = 26.0             # change one object; the other stays the same
print("kitchen is now", kitchen.status())`,
  task: "Make a type for a rectangle with a width and a height, and a function or method that gives its area. Print the area of a 3 by 4 rectangle.",
  solution: String.raw`class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

r = Rectangle(3, 4)
print(r.area())`,
  gotchas: ["Forgetting self gives 'takes 0 positional arguments but 1 was given', or a NameError.", "b = a doesn't copy an object. Both names point at the same one.", "If a class only holds data, @dataclass writes __init__ for you."],
  docs: [["Tutorial: classes", "https://docs.python.org/3/tutorial/classes.html"], ["Dataclasses", "https://docs.python.org/3/library/dataclasses.html"]], ref: [["classes", "Classes & Inheritance"], ["dataclasses", "Dataclasses"]],
},
{
  id: "next-sort", lesson: 13, title: "Sort & Filter", tags: ["sort", "sorted", "key", "lambda", "filter"],
  sum: "Put things in order, pick the ones you want, and find the biggest.",
  steps: [
    "sorted(items) gives a new, sorted list. items.sort() sorts the list itself.",
    "To sort records, say what to compare: key=lambda room: room[1] means use the second item.",
    "lambda is a small function without a name. lambda room: room[1] takes a room and gives back its temperature.",
    "[x for x in items if test] builds a new list from the items that pass.",
  ],
  syn: [["sorted(xs)", "New sorted list."], ["sorted(xs, reverse=True)", "Largest first."], ["sorted(xs, key=len)", "By length."], ["sorted(rooms, key=lambda r: r[1])", "By the second item of each."], ["[x for x in xs if x > 20]", "Keep only some."], ["max(rooms, key=lambda r: r[1])", "The one with the largest second item."]],
  code: String.raw`temps = [21.5, 19.0, 26.5, 23.0]
print("sorted:", sorted(temps))
print("largest first:", sorted(temps, reverse=True))

rooms = [("kitchen", 21), ("attic", 27), ("cellar", 14)]
for name, temp in sorted(rooms, key=lambda room: room[1]):
    print(name, temp)

warm = [name for name, temp in rooms if temp > 20]
print("above 20:", warm)

hottest = max(rooms, key=lambda room: room[1])
print("hottest:", hottest[0])`,
  task: "Sort the words pear, fig, banana and melon by length, shortest first, and print them.",
  solution: String.raw`words = ["pear", "fig", "banana", "melon"]
for word in sorted(words, key=len):
    print(word)`,
  gotchas: ["xs = xs.sort() sets xs to None. Use xs.sort() alone, or xs = sorted(xs).", "Text sorts letter by letter, so '10' comes before '9'. Turn it into numbers first."],
  docs: [["Sorting techniques", "https://docs.python.org/3/howto/sorting.html"], ["Tutorial: list comprehensions", "https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions"]], ref: [["sorting", "Sorting"], ["comprehensions", "Comprehensions"]],
},
{
  id: "next-project", lesson: 14, title: "Project: Sensor Log", tags: ["project", "practice", "csv", "report"],
  sum: "Read a messy log file, skip the bad lines, and report an average for each room.",
  steps: [
    "The first block only makes a file to work on. In real life the file already exists.",
    "Read it line by line and split each line at the comma.",
    "Turn the second part into a number. If that fails, say so and go on to the next line.",
    "Keep a list of readings for each room in a dictionary.",
    "At the end, go through the rooms in order and print each average.",
  ],
  code: String.raw`with open("log.txt", "w") as f:
    f.write("kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n")

rooms = {}
with open("log.txt") as f:
    for number, line in enumerate(f, start=1):
        room, text = line.strip().split(",")
        try:
            temp = float(text)
        except ValueError:
            print(f"line {number} skipped: {text}")
            continue                    # go on to the next line
        if room not in rooms:
            rooms[room] = []
        rooms[room].append(temp)

for room in sorted(rooms):
    temps = rooms[room]
    average = sum(temps) / len(temps)
    label = "HIGH" if average >= 25 else "ok"
    print(f"{room}: {average:.1f} {label} ({len(temps)} readings)")`,
  task: "From the same log, print only the highest reading and the room it came from. Skip the bad line.",
  solution: String.raw`with open("log.txt", "w") as f:
    f.write("kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n")

best_room = ""
best_temp = None
with open("log.txt") as f:
    for line in f:
        room, text = line.strip().split(",")
        try:
            temp = float(text)
        except ValueError:
            continue
        if best_temp is None or temp > best_temp:
            best_room = room
            best_temp = temp
print(f"highest: {best_temp} in the {best_room}")`,
  gotchas: ["An empty line makes room, text = ... fail. Skip blank lines with if not line.strip(): continue.", "For real CSV files, use Python's csv module. It handles commas inside quotes."],
  docs: [["The csv module", "https://docs.python.org/3/library/csv.html"], ["Python tutorial", "https://docs.python.org/3/tutorial/index.html"]], ref: [["json-csv", "JSON & CSV"], ["dicts", "Dictionaries"], ["exceptions", "Exceptions"]],
});

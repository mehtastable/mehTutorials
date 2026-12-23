// Foundations: seven short lessons, in order. Same steps in every guide, so they can be compared.
// Lesson fields: lesson (number), steps (explanations), task (exercise), solution (tested like the example).
ENTRIES.push(
{
  id: "first-program", lesson: 1, title: "Your First Program", tags: ["start", "install", "print", "comment"],
  sum: "Print something, run it, and see what an error looks like.",
  steps: [
    "Install Python from python.org, then check it in a terminal: python3 --version (on Windows: py --version).",
    "Save the code below as hello.py and run it with python3 hello.py. Or press Run in browser and skip the install.",
    "print() shows text on the screen. Text goes inside quotes.",
    "Anything after # is a comment: a note for people, ignored by Python.",
  ],
  syn: [["print('hi')", "Show text."], ["print(a, b)", "Show several things, with a space between."], ["# note", "Comment."]],
  code: String.raw`# My first program
print("Hello!")
print("2 + 3 is", 2 + 3)
print("Three", "separate", "words")`,
  task: "Print your name on one line and the result of 12 * 12 on the next.",
  solution: String.raw`print("Ada")
print(12 * 12)`,
  gotchas: ["SyntaxError usually means a missing quote or parenthesis, on that line or the one before.", "Indentation has meaning in Python. Don't put spaces at the start of a line unless a lesson tells you to."],
  docs: [["Python tutorial: an informal introduction", "https://docs.python.org/3/tutorial/introduction.html"], ["Download Python", "https://www.python.org/downloads/"]],
},
{
  id: "first-variables", lesson: 2, title: "Variables & Math", tags: ["int", "float", "string", "input", "beginner"],
  sum: "Give values a name so you can use and change them.",
  steps: [
    "name = value stores a value. You don't declare a type; Python works it out.",
    "Whole numbers are int, decimals are float, text is str.",
    "An f before the quotes lets you put variables in { } inside the text.",
    "input() asks the user and always returns text. Wrap it in int() or float() to get a number.",
  ],
  syn: [["x = 5", "Store a value."], ["x = x + 1  or  x += 1", "Change it."], ["+ - * /", "Basic math. / always gives a decimal."], ["f'{x}'", "Put a value inside text."], ["age = int(input('Age? '))", "Ask for a whole number."]],
  code: String.raw`item = "sensor"
count = 4
price = 2.50

total = count * price
print(f"{count} {item}s cost {total} dollars")

count += 1              # one more
print("now there are", count)
print("average of 7 and 8:", (7 + 8) / 2)`,
  task: "Store a temperature in Celsius (say 25), convert it with F = C * 9 / 5 + 32, and print both.",
  solution: String.raw`celsius = 25
fahrenheit = celsius * 9 / 5 + 32
print(f"{celsius} C is {fahrenheit} F")`,
  gotchas: ["'5' + 3 is an error: text and numbers don't mix. Use int('5') + 3.", "= stores a value; == asks whether two values are equal."],
  docs: [["Using Python as a calculator", "https://docs.python.org/3/tutorial/introduction.html#using-python-as-a-calculator"], ["input()", "https://docs.python.org/3/library/functions.html#input"]], ref: [["variables-types", "Variables, Types & Numbers"], ["strings", "Strings & f-strings"]],
},
{
  id: "first-decisions", lesson: 3, title: "Decisions with if", tags: ["if", "else", "elif", "comparison", "beginner"],
  sum: "Run different code depending on a condition.",
  steps: [
    "A condition is something that's True or False, such as temp > 30.",
    "End the if line with a colon and indent the lines that belong to it by 4 spaces.",
    "elif adds another condition. else catches everything left over. Only the first match runs.",
    "Join conditions with and, or, not.",
  ],
  syn: [["if x > 10:", "Run the indented block when true."], ["elif x > 5:", "Otherwise, if this is true."], ["else:", "Otherwise."], ["== != < <= > >=", "Compare."], ["if a > 0 and b > 0:", "Both must be true."]],
  code: String.raw`temp = 28

if temp > 30:
    print("hot")
elif temp > 20:
    print("comfortable")
else:
    print("cold")

door_open = True
if temp > 25 and door_open:
    print("close the door")`,
  task: "Given a score, print A for 90 and up, B for 80 and up, and otherwise 'keep going'. Try 85.",
  solution: String.raw`score = 85

if score >= 90:
    print("A")
elif score >= 80:
    print("B")
else:
    print("keep going")`,
  gotchas: ["Order matters: test the highest limit first, or the wrong branch matches.", "IndentationError means the lines in a block don't line up."],
  docs: [["Tutorial: if statements", "https://docs.python.org/3/tutorial/controlflow.html#if-statements"]], ref: [["control-flow", "if, for, while & match"]],
},
{
  id: "first-loops", lesson: 4, title: "Loops", tags: ["for", "while", "range", "repeat", "beginner"],
  sum: "Repeat work without copying code.",
  steps: [
    "for i in range(3): runs the block with i set to 0, 1, 2. Counting starts at 0 and stops before 3.",
    "range(1, 6) gives 1 to 5.",
    "while repeats as long as its condition is true. Something inside must eventually make it false.",
    "To add things up, start a total at 0 before the loop and add to it inside.",
  ],
  syn: [["for i in range(5):", "0, 1, 2, 3, 4."], ["for i in range(1, 6):", "1, 2, 3, 4, 5."], ["while x > 0:", "Repeat while true."], ["break", "Leave the loop now."]],
  code: String.raw`for i in range(3):
    print("step", i)

total = 0
for n in range(1, 6):
    total += n
print("1 + 2 + 3 + 4 + 5 =", total)

countdown = 3
while countdown > 0:
    print(countdown)
    countdown -= 1
print("go")`,
  task: "Print the 7 times table from 7 x 1 to 7 x 5.",
  solution: String.raw`for n in range(1, 6):
    print(f"7 x {n} = {7 * n}")`,
  gotchas: ["If a while loop never ends, press Ctrl+C to stop it.", "Off by one is the classic mistake: range(5) doesn't include 5."],
  docs: [["Tutorial: for statements and range()", "https://docs.python.org/3/tutorial/controlflow.html#for-statements"]], ref: [["control-flow", "if, for, while & match"]],
},
{
  id: "first-functions", lesson: 5, title: "Functions", tags: ["def", "return", "parameter", "beginner"],
  sum: "Name a piece of work so you can reuse it.",
  steps: [
    "def name(inputs): defines a function. Nothing runs until you call it.",
    "return hands a value back to the caller and ends the function.",
    "Variables made inside a function exist only there.",
    "Aim for one job per function, with a name that says what it does.",
  ],
  syn: [["def area(w, h):", "Define, with two inputs."], ["return w * h", "Give back a result."], ["a = area(3, 4)", "Call it and keep the result."]],
  code: String.raw`def area(width, height):
    return width * height

def describe(width, height):
    size = area(width, height)      # functions can use other functions
    if size > 50:
        return "large"
    return "small"

print(area(3, 4))
print(describe(3, 4), describe(10, 8))`,
  task: "Write is_even(n) that returns True or False. Hint: n % 2 is the remainder after dividing by 2.",
  solution: String.raw`def is_even(n):
    return n % 2 == 0

print(is_even(10), is_even(7))`,
  gotchas: ["print shows a value; return gives it to your program. A function without return gives back None.", "Define a function above the line that calls it."],
  docs: [["Tutorial: defining functions", "https://docs.python.org/3/tutorial/controlflow.html#defining-functions"]], ref: [["functions", "Functions & Arguments"]],
},
{
  id: "first-lists", lesson: 6, title: "Lists", tags: ["list", "append", "index", "beginner"],
  sum: "Keep many values under one name and loop over them.",
  steps: [
    "Square brackets make a list: [3, 5, 8].",
    "Positions start at 0, so items[0] is the first one. items[-1] is the last.",
    "append adds to the end. len gives the number of items.",
    "for x in items: visits every item, with no counting needed.",
  ],
  syn: [["items = [3, 5, 8]", "Create."], ["items[0], items[-1]", "First, last."], ["items.append(9)", "Add to the end."], ["len(items), sum(items), max(items)", "Count, total, largest."], ["for x in items:", "Visit each one."]],
  code: String.raw`temps = [21.5, 23.0, 19.5]
temps.append(24.0)

print("first:", temps[0], "last:", temps[-1])
print("how many:", len(temps))

for t in temps:
    if t > 22:
        print(t, "is warm")

print("average:", sum(temps) / len(temps))`,
  task: "From [4, 9, 2, 7], find the largest number with a loop, without using max().",
  solution: String.raw`numbers = [4, 9, 2, 7]

largest = numbers[0]
for n in numbers:
    if n > largest:
        largest = n
print(largest)`,
  gotchas: ["IndexError: list index out of range means you asked for a position that isn't there. A list of 3 has positions 0, 1 and 2."],
  docs: [["Tutorial: lists", "https://docs.python.org/3/tutorial/introduction.html#lists"]], ref: [["lists-tuples", "Lists & Tuples"], ["dicts", "Dictionaries"]],
},
{
  id: "first-project", lesson: 7, title: "Project: Temperature Report", tags: ["project", "practice", "beginner"],
  sum: "Put lessons 1 to 6 together in one small program.",
  steps: [
    "Break the problem down: average the readings, label each one, print a report.",
    "Write one function for each job, then a short main part that uses them.",
    "Build it a piece at a time and run it after every step.",
  ],
  code: String.raw`def average(values):
    total = 0
    for v in values:
        total += v
    return total / len(values)

def label(temp):
    if temp >= 25:
        return "hot"
    if temp >= 20:
        return "ok"
    return "cold"

readings = [18.5, 22.0, 26.5, 21.0]

print("Temperature report")
for number, temp in enumerate(readings, start=1):
    print(f"{number}: {temp} {label(temp)}")
print(f"average: {average(readings):.1f}")`,
  task: "Add a function count_hot(values) that returns how many readings are labeled hot, and print the result.",
  solution: String.raw`def count_hot(values):
    count = 0
    for v in values:
        if v >= 25:
            count += 1
    return count

readings = [18.5, 22.0, 26.5, 21.0]
print("hot readings:", count_hot(readings))`,
  gotchas: ["average([]) divides by zero. Real programs check for an empty list first."],
  docs: [["Python tutorial", "https://docs.python.org/3/tutorial/index.html"]], ref: [["dicts", "Dictionaries"], ["files-pathlib", "Files & Paths"], ["classes", "Classes & Inheritance"]],
});

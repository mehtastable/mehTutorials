// Foundations: seven short lessons, in order. Same steps in every guide, so they can be compared.
// Use only functions that Mathics has too, because that's what tests them.
ENTRIES.push(
{
  id: "first-program", lesson: 1, title: "Your First Program", tags: ["start", "print", "comment", "notebook", "shift enter"],
  sum: "Run a calculation in a notebook, and print something.",
  steps: [
    "Open Mathematica or Wolfram Cloud and make a new notebook.",
    "Type a line and press Shift+Enter to run it. Enter alone only starts a new line.",
    "Functions use square brackets, and built-in names start with a capital: Print[...].",
    "Every line shows its result, so you often don't need Print. Try 2 + 3.",
    "Anything between (* and *) is a comment.",
  ],
  syn: [["2 + 3", "Calculate. The answer appears below."], ["Print[\"hi\"]", "Show text."], ["Print[\"n is \", 5]", "Show several things. They're joined with no space."], ["(* note *)", "Comment."], ["x = 5;", "The ; hides the result."]],
  code: String.raw`(* My first program *)
Print["Hello!"]
Print["2 + 3 is ", 2 + 3]
Print[2^100]`,
  task: "Print your name on one line and the result of 12 * 12 on the next.",
  solution: String.raw`Print["Ada"]
Print[12 * 12]`,
  gotchas: ["Square brackets, not round ones: Sin[x], not Sin(x). Round brackets are only for grouping math.", "Capitals matter: print[...] does nothing. It has to be Print[...].", "Whole numbers can be any size. 2^100 is exact."],
  docs: [["Wolfram: fast introduction for programmers", "https://www.wolfram.com/language/fast-introduction-for-programmers/en/"]], ref: [["wl-basics", "Notebook, Names & Numbers"]],
},
{
  id: "first-variables", lesson: 2, title: "Variables & Exact Math", tags: ["assign", "exact", "N", "solve", "beginner"],
  sum: "Store values, and see why 7 / 2 isn't 3.5 here.",
  steps: [
    "name = value stores a value.",
    "Start your own names with a small letter, so they never clash with built-in ones.",
    "Whole numbers stay exact: 7 / 2 is the fraction 7/2. N[7 / 2] gives the decimal.",
    "A name without a value is allowed. It's treated as an unknown, as in algebra.",
    "Solve needs == for the equation. A single = would store a value.",
  ],
  syn: [["x = 5", "Store a value."], ["x = x + 1  or  x += 1", "Change it."], ["N[1/3]", "As a decimal."], ["N[Pi, 20]", "With 20 digits."], ["Clear[x]", "Forget the value, so x is an unknown again."], ["Solve[2 y + 1 == 7, y]", "Find y."]],
  code: String.raw`item = "sensor";
count = 4;
price = 2.50;

total = count * price;
Print[count, " ", item, "s cost ", total, " dollars"]

count = count + 1;      (* one more *)
Print["now there are ", count]

Print["7 / 2 as a decimal: ", N[7 / 2]]
Print["pi: ", N[Pi, 20]]
Print[Solve[2 y + 1 == 7, y]]`,
  task: "Store a temperature in Celsius (say 25), convert it with F = C * 9 / 5 + 32, and print both. Don't call your variable C: that name is taken.",
  solution: String.raw`celsius = 25;
fahrenheit = celsius * 9 / 5 + 32;
Print[celsius, " C is ", fahrenheit, " F"]`,
  gotchas: ["Values stay until you clear them or quit. If Solve gives a strange answer, the unknown probably has an old value: Clear[y].", "2 y and 2y mean 2 times y, but xy is one name with two letters. Write x y.", "The answer {{y -> 3}} is a rule, not a number. The reference page on solving shows how to use it."],
  docs: [["Wolfram: numbers", "https://reference.wolfram.com/language/tutorial/Numbers.html"], ["Solve", "https://reference.wolfram.com/language/ref/Solve.html"]], ref: [["wl-basics", "Notebook, Names & Numbers"], ["wl-algebra", "Algebra & Solving"]],
},
{
  id: "first-decisions", lesson: 3, title: "Decisions with If", tags: ["if", "which", "comparison", "beginner"],
  sum: "Run different code depending on a condition.",
  steps: [
    "If[condition, yes, no] is a function with commas between its parts.",
    "For more than two choices, use Which: pairs of condition and result, tried in order.",
    "End Which with True and a result to catch everything left over.",
    "Join conditions with && (and), || (or), ! (not).",
  ],
  syn: [["If[x > 10, a, b]", "a when true, otherwise b."], ["Which[t1, a, t2, b, True, c]", "The first test that's true wins."], ["== != < <= > >=", "Compare."], ["0 < x < 10", "Between, as in math."], ["EvenQ[n], PrimeQ[n]", "Yes-or-no questions end in Q."]],
  code: String.raw`temp = 28;

Which[
  temp > 30, Print["hot"],
  temp > 20, Print["comfortable"],
  True, Print["cold"]
]

doorOpen = True;
If[temp > 25 && doorOpen, Print["close the door"]]`,
  task: "Given a score, print A for 90 and up, B for 80 and up, and otherwise 'keep going'. Try 85.",
  solution: String.raw`score = 85;

Which[
  score >= 90, Print["A"],
  score >= 80, Print["B"],
  True, Print["keep going"]
]`,
  gotchas: ["If the variable has no value, the If stays unsolved and nothing happens.", "Separate the parts with commas. Use ; to do two things in one part: If[ok, a; b]."],
  docs: [["Wolfram: conditionals", "https://reference.wolfram.com/language/tutorial/EvaluationOfExpressions.html#7685"]], ref: [["wl-control", "If, Which & Loops"]],
},
{
  id: "first-loops", lesson: 4, title: "Repeating Work", tags: ["do", "table", "while", "sum", "beginner"],
  sum: "Repeat work without copying code. Often the answer isn't a loop.",
  steps: [
    "Do[code, {i, 0, 2}] runs the code with i set to 0, 1, 2. The last number is included.",
    "Table works the same way but collects the results in a list. You'll use it far more than Do.",
    "Sum adds things up directly: Sum[n, {n, 1, 5}].",
    "While[condition, code] repeats as long as the condition is true.",
  ],
  syn: [["Do[Print[i], {i, 5}]", "1, 2, 3, 4, 5."], ["Table[i^2, {i, 5}]", "A list: 1, 4, 9, 16, 25."], ["Sum[n, {n, 1, 5}]", "Add up: 15."], ["While[x > 0, x--]", "Repeat while true."], ["Range[5]", "The list 1, 2, 3, 4, 5."]],
  code: String.raw`Do[Print["step ", i], {i, 0, 2}]

Print["1 + 2 + 3 + 4 + 5 = ", Sum[n, {n, 1, 5}]]
Print[Table[n^2, {n, 1, 5}]]

countdown = 3;
While[countdown > 0,
  Print[countdown];
  countdown--
]
Print["go"]`,
  task: "Print the 7 times table from 7 x 1 to 7 x 5.",
  solution: String.raw`Do[Print["7 x ", n, " = ", 7 n], {n, 1, 5}]`,
  gotchas: ["If something never ends, choose Evaluation > Abort Evaluation. Alt+. (Cmd+. on a Mac) does the same.", "Sum can use letters: Sum[n, {n, 1, k}] gives a formula."],
  docs: [["Wolfram: Table", "https://reference.wolfram.com/language/ref/Table.html"], ["Do", "https://reference.wolfram.com/language/ref/Do.html"]], ref: [["wl-control", "If, Which & Loops"], ["wl-lists", "Lists"]],
},
{
  id: "first-functions", lesson: 5, title: "Functions", tags: ["define", "pattern", "underscore", "module", "beginner"],
  sum: "Name a piece of work so you can reuse it.",
  steps: [
    "f[x_] := x^2 defines a function. The underscore means x can be anything.",
    "Use := to define, not =. It waits to calculate until you call the function.",
    "On the right side, write x without the underscore.",
    "Need a temporary variable? Module[{size}, ...] keeps it private.",
  ],
  syn: [["f[x_] := x^2", "Define."], ["f[3]", "Call: 9."], ["f[w_, h_] := w h", "Two inputs."], ["Module[{a}, a = 2; a + 1]", "Private variables. The last value is the result."], ["#^2 &", "A function without a name."], ["f /@ {1, 2, 3}", "Use f on every item."]],
  code: String.raw`area[width_, height_] := width * height

describe[width_, height_] := Module[{size},
  size = area[width, height];      (* functions can use other functions *)
  If[size > 50, "large", "small"]
]

Print[area[3, 4]]
Print[describe[3, 4], " ", describe[10, 8]]
Print[area[a, b]]      (* works with letters too *)`,
  task: "Write isEven[n] that gives True or False. Hint: Mod[n, 2] is the remainder after dividing by 2.",
  solution: String.raw`isEven[n_] := Mod[n, 2] == 0

Print[isEven[10], " ", isEven[7]]`,
  gotchas: ["Forgetting the underscore is the classic mistake: f[x] := x^2 only works for the letter x itself.", "If you change a definition, old ones can stay behind. ClearAll[f] removes them all."],
  docs: [["Wolfram: defining functions", "https://reference.wolfram.com/language/tutorial/DefiningFunctions.html"]], ref: [["wl-functions", "Functions"], ["wl-patterns", "Rules & Patterns"]],
},
{
  id: "first-lists", lesson: 6, title: "Lists", tags: ["list", "part", "append", "select", "beginner"],
  sum: "Keep many values under one name and work on all of them at once.",
  steps: [
    "Curly braces make a list: {3, 5, 8}.",
    "Double brackets pick an item, starting at 1: temps[[1]]. temps[[-1]] is the last.",
    "Math works on every item: temps * 2 doubles them all.",
    "Select keeps the items that pass a test. In # > 22 &, the # stands for each item.",
  ],
  syn: [["x = {3, 5, 8}", "Create."], ["x[[1]], x[[-1]]", "First, last."], ["AppendTo[x, 9]", "Add to the end."], ["Length[x], Total[x], Max[x]", "Count, total, largest."], ["Mean[x]", "Average."], ["Select[x, # > 4 &]", "Only the values above 4."]],
  code: String.raw`temps = {21.5, 23.0, 19.5};
AppendTo[temps, 24.0];

Print["first: ", temps[[1]], " last: ", temps[[-1]]]
Print["how many: ", Length[temps]]
Print["warm: ", Select[temps, # > 22 &]]
Print["average: ", Mean[temps]]
Print["in Fahrenheit: ", temps * 9 / 5 + 32]`,
  task: "From {4, 9, 2, 7}, find the largest number with Do and If, without using Max.",
  solution: String.raw`numbers = {4, 9, 2, 7};

largest = numbers[[1]];
Do[If[n > largest, largest = n], {n, numbers}]
Print[largest]`,
  gotchas: ["Positions start at 1, not 0. x[[0]] gives the word List.", "Two brackets for a list item, one for a function: x[[1]], f[1].", "The average of whole numbers can be a fraction. Wrap it in N."],
  docs: [["Wolfram: lists", "https://reference.wolfram.com/language/tutorial/Lists.html"]], ref: [["wl-lists", "Lists"], ["wl-functions", "Functions"]],
},
{
  id: "first-project", lesson: 7, title: "Project: Temperature Report", tags: ["project", "practice", "beginner"],
  sum: "Put lessons 1 to 6 together in one small program.",
  steps: [
    "Break the problem down: average the readings, label each one, print a report.",
    "Write one function for each job, then a short main part that uses them.",
    "Do[..., {i, Length[readings]}] goes through the positions 1, 2, 3, 4.",
    "Build it a piece at a time and run it after every step.",
  ],
  code: String.raw`average[values_] := Total[values] / Length[values]

label[temp_] := Which[
  temp >= 25, "hot",
  temp >= 20, "ok",
  True, "cold"
]

readings = {18.5, 22.0, 26.5, 21.0};

Print["Temperature report"]
Do[
  Print[i, ": ", readings[[i]], " ", label[readings[[i]]]],
  {i, Length[readings]}
]
Print["average: ", average[readings]]`,
  task: "Add a function countHot[values] that gives how many readings are labeled hot, and print the result.",
  solution: String.raw`countHot[values_] := Length[Select[values, # >= 25 &]]

readings = {18.5, 22.0, 26.5, 21.0};
Print["hot readings: ", countHot[readings]]`,
  gotchas: ["In a notebook, put it all in one cell, or run the cells from top to bottom.", "To see the readings as a chart, try ListLinePlot[readings]."],
  docs: [["An Elementary Introduction to the Wolfram Language, free online", "https://www.wolfram.com/language/elementary-introduction/"]], ref: [["wl-calculus", "Calculus"], ["wl-plots", "Plots"], ["wl-algebra", "Algebra & Solving"]],
});

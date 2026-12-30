// Next steps: lessons 8 to 14. The examples run in Mathics, so they avoid newer functions it doesn't have
// (GroupBy, Counts, KeyExistsQ, SelectFirst). The syntax tables mention those, because Mathematica has them.
ENTRIES.push(
{
  id: "next-lookup", lesson: 8, part: "Next steps", title: "Associations", tags: ["association", "key", "keys", "lookup", "tally"],
  sum: "Store values under a name instead of a position, and look them up instantly.",
  steps: [
    "<|\"led\" -> 40, \"cap\" -> 12|> makes an association. The part before the arrow is the key, the part after is the value.",
    "stock[\"mcu\"] reads a value, with single brackets.",
    "Append adds a pair. If the key is already there, the new value replaces the old one.",
    "Asking for a missing key gives Missing[...]. Check with MemberQ[Keys[stock], \"relay\"].",
    "Keys and Values give everything on one side as a list.",
  ],
  syn: [["a = <|\"x\" -> 1, \"y\" -> 2|>", "Create."], ["a[\"x\"]", "Read."], ["a = Append[a, \"z\" -> 3]", "Add or replace."], ["a[\"z\"] = 3", "The short way, in Mathematica."], ["KeyExistsQ[a, \"x\"]", "Is the key there? In Mathematica."], ["Lookup[a, \"q\", 0]", "Read, or 0 if it's missing."], ["Keys[a], Values[a]", "One side as a list."], ["Counts[list]", "Count equal items. In Mathematica."]],
  code: String.raw`stock = <|"led" -> 40, "cap" -> 12, "mcu" -> 3|>;
Print["mcu: ", stock["mcu"]]

stock = Append[stock, "fan" -> 5];                   (* add a new one *)
stock = Append[stock, "led" -> stock["led"] - 5];    (* change one *)

If[MemberQ[Keys[stock], "relay"],
  Print["relay: ", stock["relay"]],
  Print["no relay"]
]

Do[Print[part, " ", stock[part]], {part, Keys[stock]}]
Print["kinds of parts: ", Length[stock]]`,
  task: "Count how many times each letter appears in the word banana, and print each letter with its count.",
  solution: String.raw`counts = Tally[Characters["banana"]];     (* pairs: {letter, count} *)
Do[Print[pair[[1]], " ", pair[[2]]], {pair, counts}]`,
  gotchas: ["Keys are exact: \"Led\" and \"led\" are different.", "stock[[1]] with two brackets gives the first value by position. stock[\"led\"] with one uses the key."],
  docs: [["Wolfram: Association", "https://reference.wolfram.com/language/ref/Association.html"], ["Guide: associations", "https://reference.wolfram.com/language/guide/Associations.html"]], ref: [["wl-data", "Data, Text & Fitting"]],
},
{
  id: "next-text", lesson: 9, title: "Working with Text", tags: ["string", "stringsplit", "stringtrim", "stringreplace", "toexpression"],
  sum: "Clean text up, take it apart, and turn pieces of it into numbers.",
  steps: [
    "Functions for text start with String: StringTrim, StringLength, StringSplit.",
    "StringTrim removes spaces from both ends. Do it first with anything a person or a file gave you.",
    "StringSplit[text, \"=\"] cuts the text at every = and gives a list.",
    "Pieces are still text. ToExpression turns \"21.5\" into a number.",
    "<> joins texts, and StringRiffle joins a list with something in between.",
  ],
  syn: [["StringTrim[s]", "Remove spaces at both ends."], ["StringLength[s]", "How many characters."], ["ToUpperCase[s], ToLowerCase[s]", "Change case."], ["StringSplit[s, \",\"]", "Cut into a list."], ["StringRiffle[list, \"-\"]", "Glue a list together."], ["StringReplace[s, \"a\" -> \"b\"]", "Replace every a."], ["StringContainsQ[s, \"x\"]", "Does it contain x?"], ["StringTake[s, 3]", "First 3 characters."], ["a <> b", "Join two texts."]],
  code: String.raw`raw = "  Temp=21.5  ";
clean = StringTrim[raw];
Print["[", clean, "] has ", StringLength[clean], " characters"]
Print[ToUpperCase[clean]]

If[StringContainsQ[clean, "="],
  parts = StringSplit[clean, "="];
  Print["name: ", parts[[1]]];
  Print["one more: ", ToExpression[parts[[2]]] + 1]
]

Print[StringReplace[clean, "Temp" -> "Temperature"]]
Print[StringRiffle[{"red", "green", "blue"}, "-"]]`,
  task: "From the text 'ada lovelace', print the initials in capitals: AL.",
  solution: String.raw`words = StringSplit["ada lovelace"];
initials = Map[StringTake[#, 1] &, words];
Print[ToUpperCase[StringJoin[initials]]]`,
  gotchas: ["ToExpression runs whatever is in the text, so never use it on text from a stranger.", "\"5\" + 1 isn't an error, but it never becomes 6, because text and numbers don't mix.", "Inside If, separate steps with semicolons. A comma starts the else part."],
  docs: [["Wolfram: working with strings", "https://reference.wolfram.com/language/tutorial/WorkingWithStringPatterns.html"], ["Guide: string manipulation", "https://reference.wolfram.com/language/guide/StringManipulation.html"]], ref: [["wl-data", "Data, Text & Fitting"]],
},
{
  id: "next-files", lesson: 10, title: "Read & Write Files", tags: ["openwrite", "writestring", "readlist", "import", "export"],
  sum: "Keep data after you close the notebook, and read data that something else saved.",
  steps: [
    "OpenWrite starts a new file and erases an old one with the same name. OpenAppend adds to the end.",
    "WriteString puts text in the file. \\n starts a new line. Close when you're done.",
    "ReadList[\"temps.txt\", Number] reads all the numbers into a list.",
    "For most files, Import[\"data.csv\"] and Export[\"data.csv\", list] are all you need. They work out the format from the ending.",
    "A plain file name means the folder that Directory[] shows. SetDirectory[NotebookDirectory[]] switches to the notebook's folder.",
  ],
  syn: [["f = OpenWrite[\"a.txt\"];", "Write, replacing the file."], ["f = OpenAppend[\"a.txt\"];", "Add to the end."], ["WriteString[f, \"hi\\n\"]; Close[f];", "Write, then finish."], ["ReadList[\"a.txt\", Number]", "All the numbers."], ["ReadList[\"a.txt\", String]", "One text per line."], ["Import[\"a.csv\"]", "Read a table."], ["Export[\"a.csv\", {{1, 2}, {3, 4}}]", "Save a table."]],
  code: String.raw`f = OpenWrite["temps.txt"];              (* start a new file *)
WriteString[f, "21.5\n", "23.0\n"];
Close[f];

f = OpenAppend["temps.txt"];             (* add to the end *)
WriteString[f, "19.5\n"];
Close[f];

values = ReadList["temps.txt", Number];
Do[Print["read ", v], {v, values}]
Print["lines: ", Length[values], " sum: ", Total[values]]`,
  task: "Write the numbers 4, 9, 2, 7 and 5 to a file, one per line. Then read the file and print how many lines it has and the largest number.",
  solution: String.raw`f = OpenWrite["numbers.txt"];
Do[WriteString[f, ToString[n], "\n"], {n, {4, 9, 2, 7, 5}}];
Close[f];

numbers = ReadList["numbers.txt", Number];
Print["lines: ", Length[numbers]]
Print["largest: ", Max[numbers]]`,
  gotchas: ["If a file seems empty, you probably forgot Close.", "'Cannot open' usually means the file is in another folder. Check Directory[]."],
  docs: [["Wolfram: ReadList", "https://reference.wolfram.com/language/ref/ReadList.html"], ["Importing and exporting", "https://reference.wolfram.com/language/guide/ImportingAndExporting.html"]], ref: [["wl-data", "Data, Text & Fitting"]],
},
{
  id: "next-errors", lesson: 11, title: "When Things Go Wrong", tags: ["message", "check", "quiet", "stringmatchq", "failed"],
  sum: "Mathematica rarely stops. It prints a message and hands you a strange result, so you have to check.",
  steps: [
    "A problem prints a message, such as Power::infy, and the program carries on.",
    "Check input before using it: StringMatchQ[text, NumberString] tells you whether the text is a number.",
    "Check[code, other] gives other if the code printed any message.",
    "Quiet hides messages. Put it around Check when you've dealt with the problem.",
    "By custom, a function that can't do its job gives back $Failed.",
  ],
  syn: [["Check[code, other]", "Use other if there was a message."], ["Quiet[code]", "Hide the messages."], ["StringMatchQ[s, NumberString]", "Does the text look like a number?"], ["FileExistsQ[\"a.txt\"]", "Is there such a file?"], ["f[x_?NumberQ] := ...", "Only accept numbers."], ["Return[$Failed]", "Give up, inside Module."], ["TimeConstrained[code, 5]", "Stop after 5 seconds."]],
  code: String.raw`texts = {"21.5", "n/a", "19"};
Do[
  If[StringMatchQ[text, NumberString],
    Print["ok: ", ToExpression[text]],
    Print["skipped: ", text]
  ],
  {text, texts}
]

If[FileExistsQ["missing.txt"],
  Print[ReadList["missing.txt", String]],
  Print["there is no missing.txt"]
]

result = Check[1 / 0, $Failed];          (* prints a message, so you get $Failed *)
Print["result: ", result]
Print["still running"]`,
  task: "Write safeDivide[a, b] that prints the result, or 'can't divide by zero' when b is 0. Try it with 10 and 4, then with 1 and 0.",
  solution: String.raw`safeDivide[a_, b_] := If[b == 0,
  Print["can't divide by zero"],
  Print[N[a / b]]
]
safeDivide[10, 4]
safeDivide[1, 0]`,
  gotchas: ["If you get back exactly what you typed, such as area[3], the function doesn't know that input. Often it's a spelling mistake.", "1/0 gives ComplexInfinity, not an error.", "Names of built-in functions show in black and unknown ones in blue. Blue where you expect black is a typo."],
  docs: [["Wolfram: Check", "https://reference.wolfram.com/language/ref/Check.html"], ["Messages", "https://reference.wolfram.com/language/tutorial/Messages.html"]], ref: [["wl-control", "If, Which & Loops"], ["wl-functions", "Functions"]],
},
{
  id: "next-types", lesson: 12, title: "Associations as Records", tags: ["record", "association", "function", "list", "dataset"],
  sum: "Keep data that belongs together in one thing, and write functions that use it.",
  steps: [
    "An association works as a record: <|\"name\" -> \"oven\", \"temp\" -> 180|>.",
    "Read a part by name: oven[\"temp\"].",
    "Write a small function that makes one, so every sensor has the same parts.",
    "Other functions take the whole thing: status[oven].",
    "Append with an existing key gives a new record with that part changed.",
  ],
  syn: [["s = <|\"name\" -> \"oven\", \"temp\" -> 180|>", "Make one."], ["s[\"temp\"]", "Read a part."], ["s = Append[s, \"temp\" -> 175]", "Change it."], ["{a, b}", "A list of them."], ["#[\"temp\"] & /@ list", "That part from all of them."], ["Dataset[list]", "Show them as a table. In Mathematica."]],
  code: String.raw`newSensor[name_, temp_, limit_] := <|"name" -> name, "temp" -> temp, "limit" -> limit|>
status[s_] := If[s["temp"] > s["limit"], "HIGH", "ok"]

kitchen = newSensor["kitchen", 21.5, 25];
oven = newSensor["oven", 180.0, 90];

Do[
  Print[s["name"], " ", s["temp"], " ", status[s]],
  {s, {kitchen, oven}}
]

kitchen = Append[kitchen, "temp" -> 26.0];      (* change one; the other stays the same *)
Print["kitchen is now ", status[kitchen]]`,
  task: "Make a type for a rectangle with a width and a height, and a function or method that gives its area. Print the area of a 3 by 4 rectangle.",
  solution: String.raw`newRectangle[w_, h_] := <|"width" -> w, "height" -> h|>
area[r_] := r["width"] * r["height"]
Print[area[newRectangle[3, 4]]]`,
  gotchas: ["s[\"tepm\"] (a typo) gives Missing[...] instead of stopping.", "Append gives you a new record. Without kitchen = in front, nothing changes."],
  docs: [["Wolfram: Association", "https://reference.wolfram.com/language/ref/Association.html"], ["Dataset", "https://reference.wolfram.com/language/ref/Dataset.html"]], ref: [["wl-data", "Data, Text & Fitting"], ["wl-functions", "Functions"]],
},
{
  id: "next-sort", lesson: 13, title: "Sort & Filter", tags: ["sort", "sortby", "select", "reverse", "filter"],
  sum: "Put things in order, pick the ones you want, and find the biggest.",
  steps: [
    "Sort gives a sorted copy of a list. Reverse turns it around.",
    "SortBy[rooms, Last] sorts by the last part of each item.",
    "Any function works there: SortBy[words, StringLength] sorts by length.",
    "Select[rooms, Last[#] > 20 &] keeps the items that pass the test. # stands for each item.",
    "First and Last pick the ends of a list, so the last one after sorting is the biggest.",
  ],
  syn: [["Sort[x]", "Smallest first."], ["Reverse[Sort[x]]", "Largest first."], ["SortBy[rooms, Last]", "By the last part of each."], ["Select[x, # > 20 &]", "Keep only some."], ["Map[First, rooms]", "The first part of each."], ["MaximalBy[rooms, Last]", "The largest by that part. In Mathematica."], ["Ordering[x]", "Positions, in order."]],
  code: String.raw`temps = {21.5, 19.0, 26.5, 23.0};
Print["sorted: ", Sort[temps]]
Print["largest first: ", Reverse[Sort[temps]]]

rooms = {{"kitchen", 21}, {"attic", 27}, {"cellar", 14}};
sorted = SortBy[rooms, Last];
Do[Print[First[room], " ", Last[room]], {room, sorted}]

warm = Select[rooms, Last[#] > 20 &];
Print["above 20: ", Map[First, warm]]
Print["hottest: ", First[Last[sorted]]]`,
  task: "Sort the words pear, fig, banana and melon by length, shortest first, and print them.",
  solution: String.raw`words = {"pear", "fig", "banana", "melon"};
Do[Print[word], {word, SortBy[words, StringLength]}]`,
  gotchas: ["Sort doesn't change your list. Write temps = Sort[temps].", "Sort puts formulas such as Sqrt[2] and Pi in a standard order, not by size. Use SortBy[x, N] for exact numbers."],
  docs: [["Wolfram: SortBy", "https://reference.wolfram.com/language/ref/SortBy.html"], ["Select", "https://reference.wolfram.com/language/ref/Select.html"]], ref: [["wl-lists", "Lists"], ["wl-functions", "Functions"]],
},
{
  id: "next-project", lesson: 14, title: "Project: Sensor Log", tags: ["project", "practice", "csv", "mean", "report"],
  sum: "Read a messy log file, skip the bad lines, and report an average for each room.",
  steps: [
    "The first block only makes a file to work on. In real life the file already exists.",
    "Read the file as a list of lines, and split each one at the comma.",
    "If the second part isn't a number, say so. Otherwise add the room and its temperature to good.",
    "Union gives each room once, in order.",
    "For each room, pick its readings with Select and take the Mean.",
  ],
  code: String.raw`f = OpenWrite["log.txt"];
WriteString[f, "kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n"];
Close[f];

lines = ReadList["log.txt", String];
good = {};
Do[
  {room, text} = StringSplit[lines[[i]], ","];
  If[StringMatchQ[text, NumberString],
    AppendTo[good, {room, ToExpression[text]}],
    Print["line ", i, " skipped: ", text]
  ],
  {i, Length[lines]}
]

report[room_] := Module[{temps, average},
  temps = Map[Last, Select[good, First[#] == room &]];
  average = Mean[temps];
  Print[room, ": ", average, " ", If[average >= 25, "HIGH", "ok"], " (", Length[temps], " readings)"]
]
Do[report[room], {room, Union[Map[First, good]]}]`,
  task: "From the same log, print only the highest reading and the room it came from. Skip the bad line.",
  solution: String.raw`f = OpenWrite["log.txt"];
WriteString[f, "kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n"];
Close[f];

rows = Map[StringSplit[#, ","] &, ReadList["log.txt", String]];
good = Select[rows, StringMatchQ[#[[2]], NumberString] &];
best = Last[SortBy[good, ToExpression[#[[2]]] &]];
Print["highest: ", best[[2]], " in the ", best[[1]]]`,
  gotchas: ["{room, text} = ... only works when the line has exactly one comma.", "In Mathematica itself, GroupBy[good, First -> Last, Mean] gives all the averages in one step."],
  docs: [["Wolfram: GroupBy", "https://reference.wolfram.com/language/ref/GroupBy.html"], ["An Elementary Introduction to the Wolfram Language", "https://www.wolfram.com/language/elementary-introduction/"]], ref: [["wl-data", "Data, Text & Fitting"], ["wl-plots", "Plots"]],
});

// Next steps: lessons 8 to 14. Only features that both MATLAB and GNU Octave have, because the examples run in Octave.
ENTRIES.push(
{
  id: "next-lookup", lesson: 8, part: "Next steps", title: "Maps", tags: ["containers.map", "dictionary", "key", "iskey", "lookup"],
  sum: "Store values under a name instead of a position, and look them up instantly.",
  steps: [
    "containers.Map() makes an empty map. Names (keys) go in single quotes.",
    "stock('mcu') = 3 adds a pair, or replaces the value if the key is already there. stock('mcu') reads it.",
    "Asking for a missing key is an error. Check with isKey first.",
    "keys(stock) gives all the keys in alphabetical order, in a cell array. Take one out with curly braces: names{1}.",
    "Since R2022b, MATLAB also has dictionary, which is faster. The map here works in older versions and in Octave too.",
  ],
  syn: [["m = containers.Map();", "Create. Keys are text."], ["m('a') = 1;", "Add or replace."], ["m('a')", "Read. An error if it's missing."], ["isKey(m, 'a')", "Is the key there?"], ["keys(m), values(m)", "Everything in it, as cell arrays."], ["m.Count", "How many."], ["remove(m, 'a');", "Remove."]],
  code: String.raw`stock = containers.Map();
stock('led') = 40;
stock('cap') = 12;
stock('mcu') = 3;

fprintf('mcu: %d\n', stock('mcu'))
stock('fan') = 5;                       % add a new one
stock('led') = stock('led') - 5;        % change one

if isKey(stock, 'relay')
    fprintf('relay: %d\n', stock('relay'))
else
    disp('no relay')
end

names = keys(stock);
for i = 1:numel(names)
    fprintf('%s %d\n', names{i}, stock(names{i}))
end
fprintf('kinds of parts: %d\n', stock.Count)`,
  task: "Count how many times each letter appears in the word banana, and print each letter with its count.",
  solution: String.raw`word = 'banana';
counts = containers.Map();
for letter = word
    if isKey(counts, letter)
        counts(letter) = counts(letter) + 1;
    else
        counts(letter) = 1;
    end
end

letters = keys(counts);
for i = 1:numel(letters)
    fprintf('%s %d\n', letters{i}, counts(letters{i}))
end`,
  gotchas: ["other = stock doesn't copy a map. Both names are the same map, so changing one changes both.", "names(1) gives a small cell array; names{1} gives the text inside it."],
  docs: [["containers.Map", "https://www.mathworks.com/help/matlab/ref/containers.map.html"], ["dictionary", "https://www.mathworks.com/help/matlab/ref/dictionary.html"]], ref: [["m-text", "Text, Cells & Structs"]],
},
{
  id: "next-text", lesson: 9, title: "Working with Text", tags: ["strtrim", "strsplit", "strrep", "upper", "str2double"],
  sum: "Clean text up, take it apart, and turn pieces of it into numbers.",
  steps: [
    "strtrim removes spaces from both ends. Do it first with anything a person or a file gave you.",
    "strsplit(text, '=') cuts the text at every = and gives a cell array. parts{1} is the first piece.",
    "Pieces are still text. Use str2double before doing math with them.",
    "strrep replaces text, and strjoin glues a cell array together.",
    "Text in single quotes is a list of characters, so text(1) is the first letter.",
  ],
  syn: [["strtrim(s)", "Remove spaces at both ends."], ["length(s)", "How many characters."], ["upper(s), lower(s)", "Change case."], ["strsplit(s, ',')", "Cut into a cell array."], ["strjoin(c, '-')", "Glue a cell array together."], ["strrep(s, 'a', 'b')", "Replace every a."], ["any(s == '=')", "Does it contain this character?"], ["strcmp(a, b)", "Same text?"], ["str2double(s)", "Text to a number."]],
  code: String.raw`raw = '  Temp=21.5  ';
clean = strtrim(raw);
fprintf('[%s] has %d characters\n', clean, length(clean))
disp(upper(clean))

if any(clean == '=')
    parts = strsplit(clean, '=');
    fprintf('name: %s\n', parts{1})
    fprintf('one more: %.1f\n', str2double(parts{2}) + 1)
end

disp(strrep(clean, 'Temp', 'Temperature'))
disp(strjoin({'red', 'green', 'blue'}, '-'))`,
  task: "From the text 'ada lovelace', print the initials in capitals: AL.",
  solution: String.raw`words = strsplit('ada lovelace', ' ');
initials = '';
for i = 1:numel(words)
    initials = [initials upper(words{i}(1))];
end
disp(initials)`,
  gotchas: ["Compare text in single quotes with strcmp(a, b). a == b compares letter by letter, and fails if the lengths differ.", "In MATLAB, 'a' and \"a\" are different types: a list of characters, and a string. length(\"hello\") is 1; use strlength for strings.", "['a' 'b'] joins text with no space between."],
  docs: [["Characters and strings", "https://www.mathworks.com/help/matlab/characters-and-strings.html"], ["strsplit", "https://www.mathworks.com/help/matlab/ref/strsplit.html"]], ref: [["m-text", "Text, Cells & Structs"]],
},
{
  id: "next-files", lesson: 10, title: "Read & Write Files", tags: ["fopen", "fprintf", "fgetl", "fclose", "append"],
  sum: "Keep data after your script ends, and read data that something else saved.",
  steps: [
    "fopen(name, 'w') opens a file for writing and gives you a number for it. An existing file is erased.",
    "'a' adds to the end, and 'r' reads. If the file can't be opened, fopen gives -1.",
    "fprintf(file, ...) writes to the file instead of the screen.",
    "fgetl reads one line as text. At the end of the file it gives -1, which isn't text, so ischar stops the loop.",
    "For a table of numbers or a spreadsheet, one line is enough: readmatrix or readtable in MATLAB.",
  ],
  syn: [["f = fopen('a.txt', 'w');", "Write, replacing the file."], ["fprintf(f, '%d\\n', x);", "Write to it."], ["fclose(f);", "Finish. Without it, data can get lost."], ["line = fgetl(f);", "Read one line."], ["fileread('a.txt')", "The whole file as text."], ["T = readtable('a.csv');", "A table. MATLAB only."], ["save results.mat x y", "Save variables; load results.mat brings them back."]],
  code: String.raw`f = fopen('temps.txt', 'w');            % w: start a new file
fprintf(f, '21.5\n');
fprintf(f, '23.0\n');
fclose(f);

f = fopen('temps.txt', 'a');            % a: add to the end
fprintf(f, '19.5\n');
fclose(f);

total = 0;
count = 0;
f = fopen('temps.txt', 'r');
line = fgetl(f);
while ischar(line)
    value = str2double(line);
    fprintf('read %.1f\n', value)
    total = total + value;
    count = count + 1;
    line = fgetl(f);
end
fclose(f);
fprintf('lines: %d sum: %.1f\n', count, total)`,
  task: "Write the numbers 4, 9, 2, 7 and 5 to a file, one per line. Then read the file and print how many lines it has and the largest number.",
  solution: String.raw`f = fopen('numbers.txt', 'w');
fprintf(f, '%d\n', [4 9 2 7 5]);        % repeats for every number
fclose(f);

f = fopen('numbers.txt', 'r');
numbers = fscanf(f, '%d');              % reads them all at once
fclose(f);
fprintf('lines: %d\n', numel(numbers))
fprintf('largest: %d\n', max(numbers))`,
  gotchas: ["'Invalid file identifier' means fopen failed and gave -1. Usually the file is in another folder; pwd shows the current one.", "Forgetting fclose can leave the file incomplete or locked. fclose('all') closes everything.", "line is also the name of a plotting function. That's fine here, but clear line before you use it for plots."],
  docs: [["fopen", "https://www.mathworks.com/help/matlab/ref/fopen.html"], ["Data import and export", "https://www.mathworks.com/help/matlab/data-import-and-export.html"]], ref: [["m-files", "Files & Tables"]],
},
{
  id: "next-errors", lesson: 11, title: "When Things Go Wrong", tags: ["try", "catch", "error", "isnan", "warning"],
  sum: "Handle bad input and missing files without stopping.",
  steps: [
    "str2double never fails. It gives NaN (not a number) for text it can't read, so check with isnan.",
    "Other mistakes are errors, which stop the script and print a red message.",
    "Put the risky lines in try. If one fails, MATLAB jumps to catch and carries on after end.",
    "catch err keeps the error in err. err.message says what went wrong.",
    "error('message') makes an error of your own, for when a function can't do its job.",
  ],
  syn: [["try ... catch err ... end", "Handle an error."], ["err.message", "What it says."], ["error('%s is bad', x)", "Report a problem."], ["isnan(x)", "Is it not a number?"], ["isfile('a.txt')", "Is there such a file?"], ["warning('careful')", "Warn, but carry on."]],
  code: String.raw`texts = {'21.5', 'n/a', '19'};
for i = 1:numel(texts)
    value = str2double(texts{i});
    if isnan(value)
        fprintf('skipped: %s\n', texts{i})
    else
        fprintf('ok: %.1f\n', value)
    end
end

f = fopen('missing.txt', 'r');
if f == -1
    disp('there is no missing.txt')
else
    fclose(f);
end

try
    x = [1 2 3];
    disp(x(5))                          % there is no fifth item
catch err
    disp('caught an error')             % err.message says what it was
end
disp('still running')`,
  task: "Write safe_divide(a, b) that prints the result, or 'can't divide by zero' when b is 0. Try it with 10 and 4, then with 1 and 0.",
  solution: String.raw`clear

function safe_divide(a, b)
    if b == 0
        disp('can''t divide by zero')
    else
        disp(a / b)
    end
end

safe_divide(10, 4)
safe_divide(1, 0)`,
  gotchas: ["1 / 0 isn't an error in MATLAB. It gives Inf.", "NaN == NaN is false. Use isnan(x).", "To write a single quote inside single quotes, type it twice: 'can''t'."],
  docs: [["try, catch", "https://www.mathworks.com/help/matlab/ref/try.html"], ["error", "https://www.mathworks.com/help/matlab/ref/error.html"]], ref: [["m-functions", "Functions"], ["m-tools", "Editor, Debugging & Octave"]],
},
{
  id: "next-types", lesson: 12, title: "Structs", tags: ["struct", "field", "record", "array", "dot"],
  sum: "Keep data that belongs together in one variable.",
  steps: [
    "struct('name', 'oven', 'temp', 180) makes a struct: a variable with named parts, called fields.",
    "Reach a field with a dot: oven.temp.",
    "Structs with the same fields fit in a list: sensors = [kitchen oven]. sensors(1).name is the first one's name.",
    "Functions take the whole struct: status(oven).",
    "Changing a struct inside a function changes only that function's copy. Give the new one back.",
  ],
  syn: [["s = struct('name', 'oven', 'temp', 180);", "Make one."], ["s.temp", "Read a field."], ["s.temp = 175;", "Change it, or add a new field."], ["list = [a b];", "A list of structs."], ["list(1).name", "A field of the first one."], ["[list.temp]", "That field from all of them, as a vector."], ["fieldnames(s)", "What's in it?"]],
  code: String.raw`clear

function word = status(s)
    if s.temp > s.limit
        word = 'HIGH';
    else
        word = 'ok';
    end
end

kitchen = struct('name', 'kitchen', 'temp', 21.5, 'limit', 25);
oven = struct('name', 'oven', 'temp', 180.0, 'limit', 90);

sensors = [kitchen oven];
for s = sensors
    fprintf('%s %.1f %s\n', s.name, s.temp, status(s))
end

kitchen.temp = 26.0;                    % change one; the other stays the same
fprintf('kitchen is now %s\n', status(kitchen))`,
  task: "Make a type for a rectangle with a width and a height, and a function or method that gives its area. Print the area of a 3 by 4 rectangle.",
  solution: String.raw`clear

function a = area(r)
    a = r.width * r.height;
end

r = struct('width', 3, 'height', 4);
disp(area(r))`,
  gotchas: ["sensors has its own copies. Changing kitchen afterwards doesn't change sensors(1).", "struct('list', {1, 2}) makes two structs, because curly braces mean one for each. Write {{1, 2}} to store the cell array itself.", "MATLAB also has classes with methods (classdef). Each one needs its own file."],
  docs: [["Structures", "https://www.mathworks.com/help/matlab/structures.html"], ["Classes", "https://www.mathworks.com/help/matlab/object-oriented-programming.html"]], ref: [["m-text", "Text, Cells & Structs"]],
},
{
  id: "next-sort", lesson: 13, title: "Sort & Filter", tags: ["sort", "descend", "logical", "max", "filter"],
  sum: "Put things in order, pick the ones you want, and find the biggest.",
  steps: [
    "sort(x) gives a sorted copy. Add 'descend' for largest first.",
    "[~, order] = sort(x) also gives the positions: which item goes first, which second. The ~ means I don't need the first result.",
    "Use those positions to put another list in the same order: names(order).",
    "names(temps > 20) keeps only the names whose temperature passes the test.",
    "[top, where] = max(x) gives the largest value and its position.",
  ],
  syn: [["sort(x)", "Smallest first."], ["sort(x, 'descend')", "Largest first."], ["[~, order] = sort(x);", "The positions, in order."], ["names(order)", "Put another list in that order."], ["x(x > 20)", "Keep only some."], ["[top, where] = max(x);", "The largest, and where it is."], ["find(x > 20)", "Positions that pass the test."]],
  code: String.raw`temps = [21.5 19.0 26.5 23.0];
fprintf('sorted:%s\n', sprintf(' %.1f', sort(temps)))
fprintf('largest first:%s\n', sprintf(' %.1f', sort(temps, 'descend')))

names = {'kitchen', 'attic', 'cellar'};
temps = [21 27 14];
[~, order] = sort(temps);
for i = order
    fprintf('%s %d\n', names{i}, temps(i))
end

warm = names(temps > 20);
fprintf('above 20: %s\n', strjoin(warm, ' '))

[~, where] = max(temps);
fprintf('hottest: %s\n', names{where})`,
  task: "Sort the words pear, fig, banana and melon by length, shortest first, and print them.",
  solution: String.raw`words = {'pear', 'fig', 'banana', 'melon'};
lengths = cellfun(@length, words);      % the length of each word
[~, order] = sort(lengths);
for i = order
    disp(words{i})
end`,
  gotchas: ["sort(temps) on its own doesn't change temps. Write temps = sort(temps).", "A matrix is sorted column by column. Use sort(A, 2) for rows and sortrows(A) to keep each row together."],
  docs: [["sort", "https://www.mathworks.com/help/matlab/ref/double.sort.html"], ["Find array elements that meet a condition", "https://www.mathworks.com/help/matlab/matlab_prog/find-array-elements-that-meet-a-condition.html"]], ref: [["m-matrices", "Matrices & Indexing"]],
},
{
  id: "next-project", lesson: 14, title: "Project: Sensor Log", tags: ["project", "practice", "csv", "unique", "report"],
  sum: "Read a messy log file, skip the bad lines, and report an average for each room.",
  steps: [
    "The first block only makes a file to work on. In real life the file already exists.",
    "Read it line by line and split each line at the comma.",
    "Turn the second part into a number. If that gives NaN, say so and don't keep it.",
    "Collect the rooms in a cell array and the temperatures in a vector, in the same order.",
    "unique(rooms) gives each room once, in order. strcmp(rooms, name) finds its readings.",
  ],
  code: String.raw`f = fopen('log.txt', 'w');
fprintf(f, 'kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n');
fclose(f);

rooms = {};
temps = [];
number = 0;
f = fopen('log.txt', 'r');
line = fgetl(f);
while ischar(line)
    number = number + 1;
    parts = strsplit(line, ',');
    temp = str2double(parts{2});
    if isnan(temp)
        fprintf('line %d skipped: %s\n', number, parts{2})
    else
        rooms{end+1} = parts{1};
        temps(end+1) = temp;
    end
    line = fgetl(f);
end
fclose(f);

names = unique(rooms);
for i = 1:numel(names)
    mine = temps(strcmp(rooms, names{i}));      % this room's readings
    average = mean(mine);
    if average >= 25
        label = 'HIGH';
    else
        label = 'ok';
    end
    fprintf('%s: %.1f %s (%d readings)\n', names{i}, average, label, numel(mine))
end`,
  task: "From the same log, print only the highest reading and the room it came from. Skip the bad line.",
  solution: String.raw`f = fopen('log.txt', 'w');
fprintf(f, 'kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n');
fclose(f);

best_room = '';
best_temp = -Inf;                       % smaller than any reading
f = fopen('log.txt', 'r');
line = fgetl(f);
while ischar(line)
    parts = strsplit(line, ',');
    temp = str2double(parts{2});
    if temp > best_temp                 % false for NaN, so bad lines are skipped
        best_room = parts{1};
        best_temp = temp;
    end
    line = fgetl(f);
end
fclose(f);
fprintf('highest: %.1f in the %s\n', best_temp, best_room)`,
  gotchas: ["MATLAB may underline temps(end+1) because growing a list is slow. For a small file it doesn't matter.", "In MATLAB itself, readtable and groupsummary do most of this in a few lines. The long way works everywhere and shows what happens."],
  docs: [["groupsummary", "https://www.mathworks.com/help/matlab/ref/groupsummary.html"], ["readtable", "https://www.mathworks.com/help/matlab/ref/readtable.html"]], ref: [["m-files", "Files & Tables"], ["m-plots", "Plots"]],
});

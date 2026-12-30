// Foundations: seven short lessons, in order. Same steps in every guide, so they can be compared.
// Use only features that GNU Octave has too, because that's what tests them.
ENTRIES.push(
{
  id: "first-program", lesson: 1, title: "Your First Program", tags: ["start", "disp", "fprintf", "comment", "script"],
  sum: "Print something, run it, and see what an error looks like.",
  steps: [
    "Open MATLAB or MATLAB Online. Type a line in the Command Window and press Enter to run it.",
    "To keep your work, make a script: New Script, type the code, save it as hello.m, then press Run.",
    "disp shows one value on its own line.",
    "End a line with ; or MATLAB also shows its result. Try it with and without.",
    "Anything after % is a comment: a note for people.",
  ],
  syn: [["disp('hi')", "Show text or a number."], ["fprintf('n is %d\\n', 5)", "Show text with a number in it."], ["x = 5;", "The ; keeps it quiet."], ["% note", "Comment."]],
  code: String.raw`% My first program
disp('Hello!')
fprintf('2 + 3 is %d\n', 2 + 3)`,
  task: "Print your name on one line and the result of 12 * 12 on the next.",
  solution: String.raw`disp('Ada')
disp(12 * 12)`,
  gotchas: ["A script's name can't have spaces or start with a number: use hello.m, not 1 hello.m.", "Don't name a script after a command, such as disp.m. MATLAB would run yours instead."],
  docs: [["MATLAB: get started", "https://www.mathworks.com/help/matlab/getting-started-with-matlab.html"]], ref: [["m-basics", "Variables, Math & Output"]],
},
{
  id: "first-variables", lesson: 2, title: "Variables & Math", tags: ["double", "fprintf", "format", "beginner"],
  sum: "Give values a name so you can use and change them.",
  steps: [
    "name = value stores a value. You don't declare a type; numbers are decimals.",
    "In fprintf, %d is a place for a whole number, %.1f for a number with one decimal, %s for text.",
    "\\n at the end starts a new line.",
    "The Workspace panel lists every variable you have.",
  ],
  syn: [["x = 5;", "Store a value."], ["x = x + 1;", "Change it."], ["+ - * / ^", "Basic math. ^ is power."], ["mod(7, 2)", "Remainder: 1."], ["%d %.2f %s", "In fprintf: whole number, 2 decimals, text."], ["clear, clc", "Delete all variables; clear the screen."]],
  code: String.raw`item = 'sensor';
count = 4;
price = 2.50;

total = count * price;
fprintf('%d %ss cost %.1f dollars\n', count, item, total)

count = count + 1;      % one more
fprintf('now there are %d\n', count)
fprintf('7 / 2 = %.1f\n', 7 / 2)`,
  task: "Store a temperature in Celsius (say 25), convert it with F = C * 9 / 5 + 32, and print both.",
  solution: String.raw`celsius = 25;
fahrenheit = celsius * 9 / 5 + 32;
fprintf('%d C is %d F\n', celsius, fahrenheit)`,
  gotchas: ["MATLAB has no += or ++. Write count = count + 1.", "Old variables stay after a script ends and can hide mistakes. Start with clear while you're learning."],
  docs: [["MATLAB: fprintf", "https://www.mathworks.com/help/matlab/ref/fprintf.html"]], ref: [["m-basics", "Variables, Math & Output"]],
},
{
  id: "first-decisions", lesson: 3, title: "Decisions with if", tags: ["if", "elseif", "comparison", "beginner"],
  sum: "Run different code depending on a condition.",
  steps: [
    "A condition is something that's true or false, such as temp > 30.",
    "Close the whole block with end.",
    "elseif, one word, adds another condition. else catches everything left over.",
    "Join conditions with && (and), || (or), ~ (not).",
  ],
  syn: [["if x > 10 ... end", "Run the block when true."], ["elseif x > 5", "Otherwise, if this is true."], ["else", "Otherwise."], ["== ~= < <= > >=", "Compare. ~= means not equal."], ["strcmp(a, 'yes')", "Compare text."]],
  code: String.raw`temp = 28;

if temp > 30
    disp('hot')
elseif temp > 20
    disp('comfortable')
else
    disp('cold')
end

door_open = true;
if temp > 25 && door_open
    disp('close the door')
end`,
  task: "Given a score, print A for 90 and up, B for 80 and up, and otherwise 'keep going'. Try 85.",
  solution: String.raw`score = 85;

if score >= 90
    disp('A')
elseif score >= 80
    disp('B')
else
    disp('keep going')
end`,
  gotchas: ["Not equal is ~=, not !=.", "Text in single quotes is a list of letters, so == compares letter by letter. Use strcmp."],
  docs: [["MATLAB: if, elseif, else", "https://www.mathworks.com/help/matlab/ref/if.html"]], ref: [["m-control", "if, switch & Loops"]],
},
{
  id: "first-loops", lesson: 4, title: "Loops", tags: ["for", "while", "repeat", "beginner"],
  sum: "Repeat work without copying code.",
  steps: [
    "1:5 is the numbers 1, 2, 3, 4, 5.",
    "for i = 1:3 runs the block with i set to 1, 2, 3. Close it with end.",
    "while repeats as long as its condition is true.",
    "To add things up, start a total at 0 before the loop.",
  ],
  syn: [["for i = 1:5 ... end", "1, 2, 3, 4, 5."], ["for i = 0:2:10", "Steps of 2."], ["while x > 0 ... end", "Repeat while true."], ["break", "Leave the loop now."], ["sum(1:5)", "Often you don't need a loop at all."]],
  code: String.raw`for i = 0:2
    fprintf('step %d\n', i)
end

total = 0;
for n = 1:5
    total = total + n;
end
fprintf('1 + 2 + 3 + 4 + 5 = %d\n', total)

countdown = 3;
while countdown > 0
    disp(countdown)
    countdown = countdown - 1;
end
disp('go')`,
  task: "Print the 7 times table from 7 x 1 to 7 x 5.",
  solution: String.raw`for n = 1:5
    fprintf('7 x %d = %d\n', n, 7 * n)
end`,
  gotchas: ["If a loop never ends, press Ctrl+C in the Command Window.", "The step goes in the middle: 0:2:10 is start:step:end."],
  docs: [["MATLAB: loops", "https://www.mathworks.com/help/matlab/ref/for.html"]], ref: [["m-control", "if, switch & Loops"]],
},
{
  id: "first-functions", lesson: 5, title: "Functions", tags: ["function", "output", "parameter", "beginner"],
  sum: "Name a piece of work so you can reuse it.",
  steps: [
    "function result = name(inputs) starts a function, and end closes it.",
    "Give the result variable a value inside. That's what comes back.",
    "Variables made inside a function exist only there.",
    "To use a function from other scripts, save it alone in a file with the same name: area.m.",
  ],
  syn: [["function a = area(w, h) ... end", "Define, with two inputs."], ["a = area(3, 4)", "Call it and keep the result."], ["function [lo, hi] = limits(x)", "Give back two results."], ["f = @(x) x^2 + 1;", "A one-line function."], ["help round", "Read about a function."]],
  code: String.raw`clear

function a = area(width, height)
    a = width * height;
end

function word = describe(width, height)
    if area(width, height) > 50      % functions can use other functions
        word = 'large';
    else
        word = 'small';
    end
end

disp(area(3, 4))
fprintf('%s %s\n', describe(3, 4), describe(10, 8))`,
  task: "Write is_even(n) that returns true or false. Hint: mod(n, 2) is the remainder after dividing by 2.",
  solution: String.raw`clear

function result = is_even(n)
    result = mod(n, 2) == 0;
end

disp(is_even(10))
disp(is_even(7))`,
  gotchas: ["Before R2024a, functions in a script had to go at the very end. If you get an error about that, move them there.", "true and false print as 1 and 0.", "There's no return value after the word return. Set the result variable instead."],
  docs: [["MATLAB: functions", "https://www.mathworks.com/help/matlab/ref/function.html"], ["Functions in scripts", "https://www.mathworks.com/help/matlab/matlab_prog/local-functions-in-scripts.html"]], ref: [["m-functions", "Functions"]],
},
{
  id: "first-lists", lesson: 6, title: "Vectors & Matrices", tags: ["array", "matrix", "index", "end", "beginner"],
  sum: "Keep many values under one name. MATLAB is short for matrix laboratory, so this is its strength.",
  steps: [
    "Square brackets make a list: [3 5 8]. A semicolon starts a new row: [1 2; 3 4].",
    "Positions start at 1, so temps(1) is the first one. Use round brackets. temps(end) is the last.",
    "Math works on every item at once: temps * 2 doubles them all.",
    "To multiply or divide two lists item by item, add a dot: a .* b, a ./ b, a .^ 2.",
  ],
  syn: [["x = [3 5 8];", "Create."], ["x(1), x(end)", "First, last."], ["x(end+1) = 9;", "Add to the end."], ["mean(x), sum(x), max(x)", "Average, total, largest."], ["x(x > 4)", "Only the values above 4."], ["A(2, 1)", "Row 2, column 1 of a matrix."], ["x .* y", "Item by item. Don't forget the dot."]],
  code: String.raw`temps = [21.5 23.0 19.5];
temps(end+1) = 24.0;

fprintf('first: %.1f last: %.1f\n', temps(1), temps(end))
fprintf('how many: %d\n', numel(temps))

for t = temps
    if t > 22
        fprintf('%.1f is warm\n', t)
    end
end

fprintf('average: %.1f\n', mean(temps))
disp(temps(temps > 22))      % the same test, without a loop`,
  task: "From [4 9 2 7], find the largest number with a loop, without using max().",
  solution: String.raw`numbers = [4 9 2 7];

largest = numbers(1);
for n = numbers
    if n > largest
        largest = n;
    end
end
disp(largest)`,
  gotchas: ["Positions start at 1, not 0.", "'Incorrect dimensions for matrix multiplication' usually means you wanted .* instead of *.", "for t = x goes through columns. If x is a column, turn it with x'."],
  docs: [["MATLAB: matrices and arrays", "https://www.mathworks.com/help/matlab/learn_matlab/matrices-and-arrays.html"]], ref: [["m-matrices", "Matrices & Indexing"], ["m-math", "Linear Algebra & Fitting"]],
},
{
  id: "first-project", lesson: 7, title: "Project: Temperature Report", tags: ["project", "practice", "beginner"],
  sum: "Put lessons 1 to 6 together in one small program.",
  steps: [
    "Break the problem down: average the readings, label each one, print a report.",
    "Write one function for each job, then a short main part that uses them.",
    "numel(readings) is how many there are, so 1:numel(readings) gives their positions.",
    "Build it a piece at a time and run it after every step.",
  ],
  code: String.raw`readings = [18.5 22.0 26.5 21.0];

function a = average(values)
    a = sum(values) / numel(values);
end

function word = label(temp)
    if temp >= 25
        word = 'hot';
    elseif temp >= 20
        word = 'ok';
    else
        word = 'cold';
    end
end

disp('Temperature report')
for i = 1:numel(readings)
    fprintf('%d: %.1f %s\n', i, readings(i), label(readings(i)))
end
fprintf('average: %.1f\n', average(readings))`,
  task: "Add a function count_hot(values) that returns how many readings are labeled hot, and print the result.",
  solution: String.raw`readings = [18.5 22.0 26.5 21.0];

function count = count_hot(values)
    count = 0;
    for v = values
        if v >= 25
            count = count + 1;
        end
    end
end

fprintf('hot readings: %d\n', count_hot(readings))`,
  gotchas: ["Once you know vectors, count_hot is one line: sum(values >= 25).", "To see the readings as a chart, add plot(readings) at the end."],
  docs: [["MATLAB Onramp: free 2-hour course", "https://matlabacademy.mathworks.com/details/matlab-onramp/gettingstarted"]], ref: [["m-plots", "Plots"], ["m-files", "Files & Tables"]],
});

// Foundations: the same seven lessons as the other guides. In sh`...`, §{ stands for dollar-brace (see guide.js).
ENTRIES.push(
{
  id: "first-program", lesson: 1, title: "Your First Script", tags: ["start", "terminal", "echo", "shebang", "chmod"],
  sum: "Everything you type in a terminal can also go in a file and run as a script.",
  steps: [
    "Open a terminal. macOS and Linux have Bash already. On Windows, install WSL and use its terminal.",
    "Save the code below as hello.sh and run it with bash hello.sh.",
    "echo shows text. $(( )) does whole-number math.",
    "The first line, #!/usr/bin/env bash, says which program runs the file. With chmod +x hello.sh you can start it as ./hello.sh.",
  ],
  syn: [["echo \"hi\"", "Show text."], ["$((2 + 3))", "Whole-number math."], ["# note", "Comment."], ["bash hello.sh", "Run a script."], ["chmod +x hello.sh && ./hello.sh", "Make it runnable, then run it."]],
  code: sh`#!/usr/bin/env bash
# My first script
echo "Hello!"
echo "2 + 3 is $((2 + 3))"`,
  task: "Print your name on one line and the result of 12 * 12 on the next.",
  solution: sh`echo "Ada"
echo $((12 * 12))`,
  gotchas: ["The macOS terminal uses zsh by default. Typing commands feels the same, but run scripts with bash so they behave as shown.", "'command not found' usually means a typo, or a program that isn't installed."],
  docs: [["Bash manual: shell scripts", "https://www.gnu.org/software/bash/manual/html_node/Shell-Scripts.html"], ["Install WSL (Microsoft)", "https://learn.microsoft.com/en-us/windows/wsl/install"]], ref: [["bash-scripts", "Scripts That Fail Safely"]],
},
{
  id: "first-variables", lesson: 2, title: "Variables & Math", tags: ["variable", "quotes", "read", "awk", "beginner"],
  sum: "Store text, use it with $, and do whole-number math.",
  steps: [
    "count=4 stores a value. No spaces around the = sign.",
    "Put a $ in front to use it: $count. Inside double quotes it's replaced by its value.",
    "Every variable is text. $(( )) treats it as a whole number.",
    "Bash can't do decimals. Hand those to awk.",
  ],
  syn: [["count=4", "Store. No spaces."], ["echo \"$count\"", "Use, in double quotes."], ["count=$((count + 1))", "Change it."], ["now=$(date)", "Store a command's output."], ["read -r -p \"Name? \" name", "Ask the user."]],
  code: sh`item="sensor"
count=4
price=2.50

total=$(awk -v c="$count" -v p="$price" 'BEGIN { print c * p }')
echo "$count §{item}s cost $total dollars"

count=$((count + 1))            # one more
echo "now there are $count"

echo "7 / 2 = $((7 / 2))"
echo "7 / 2.0 = $(awk 'BEGIN { print 7 / 2.0 }')"`,
  task: "Store a temperature in Celsius (say 25), convert it with F = C * 9 / 5 + 32, and print both.",
  solution: sh`celsius=25
fahrenheit=$((celsius * 9 / 5 + 32))
echo "$celsius C is $fahrenheit F"`,
  gotchas: ["count = 4 with spaces tries to run a program named count.", "Single quotes keep everything as typed: '$count' prints $count.", "Use braces when text follows the name directly: \"${item}s\"."],
  docs: [["Bash manual: shell parameters", "https://www.gnu.org/software/bash/manual/html_node/Shell-Parameters.html"], ["Bash manual: quoting", "https://www.gnu.org/software/bash/manual/html_node/Quoting.html"]], ref: [["quoting-expansion", "Quoting & Expansion"]],
},
{
  id: "first-decisions", lesson: 3, title: "Decisions with if", tags: ["if", "else", "test", "comparison", "beginner"],
  sum: "Run different commands depending on a condition.",
  steps: [
    "Put the test in [[ ]], with a space on the inside of each pair of brackets.",
    "Compare numbers with -gt (greater), -lt (less), -ge, -le, -eq and -ne.",
    "Compare text with = and !=.",
    "End the whole thing with fi, which is if backwards.",
  ],
  syn: [["if [[ $x -gt 10 ]]; then", "Greater than, for numbers."], ["elif [[ $x -gt 5 ]]; then", "Otherwise, if this is true."], ["else ... fi", "Otherwise; end."], ["[[ $name = \"Ada\" ]]", "Same text."], ["[[ -f notes.txt ]]", "Does the file exist?"], ["[[ $a -gt 0 && $b -gt 0 ]]", "Both must be true."]],
  code: sh`temp=28

if [[ $temp -gt 30 ]]; then
    echo "hot"
elif [[ $temp -gt 20 ]]; then
    echo "comfortable"
else
    echo "cold"
fi

door="open"
if [[ $temp -gt 25 && $door = "open" ]]; then
    echo "close the door"
fi`,
  task: "Given a score, print A for 90 and up, B for 80 and up, and otherwise 'keep going'. Try 85.",
  solution: sh`score=85

if [[ $score -ge 90 ]]; then
    echo "A"
elif [[ $score -ge 80 ]]; then
    echo "B"
else
    echo "keep going"
fi`,
  gotchas: ["[[$temp -gt 30]] without the spaces is an error.", "Inside [[ ]], > compares text, so 9 > 10 is true. Use -gt for numbers."],
  docs: [["Bash manual: conditional expressions", "https://www.gnu.org/software/bash/manual/html_node/Bash-Conditional-Expressions.html"]], ref: [["bash-scripts", "Scripts That Fail Safely"]],
},
{
  id: "first-loops", lesson: 4, title: "Loops", tags: ["for", "while", "repeat", "beginner"],
  sum: "Repeat commands over numbers, words or files.",
  steps: [
    "for i in 0 1 2 runs the block once for each word in the list.",
    "The block sits between do and done.",
    "{1..5} expands to 1 2 3 4 5.",
    "The most useful form loops over files: for f in *.txt.",
  ],
  syn: [["for i in 0 1 2; do ... done", "Each word."], ["for n in {1..5}; do", "1 to 5."], ["for ((i = 0; i < 5; i++)); do", "Counting, C style."], ["for f in *.txt; do", "Each matching file."], ["while [[ $x -gt 0 ]]; do", "Repeat while true."], ["break", "Leave the loop now."]],
  code: sh`for i in 0 1 2; do
    echo "step $i"
done

total=0
for n in {1..5}; do
    total=$((total + n))
done
echo "1 + 2 + 3 + 4 + 5 = $total"

countdown=3
while [[ $countdown -gt 0 ]]; do
    echo "$countdown"
    countdown=$((countdown - 1))
done
echo "go"`,
  task: "Print the 7 times table from 7 x 1 to 7 x 5.",
  solution: sh`for n in {1..5}; do
    echo "7 x $n = $((7 * n))"
done`,
  gotchas: ["{1..$n} doesn't work with a variable. Use for ((i = 1; i <= n; i++)).", "Press Ctrl+C to stop a loop that never ends."],
  docs: [["Bash manual: looping constructs", "https://www.gnu.org/software/bash/manual/html_node/Looping-Constructs.html"]], ref: [["pipes-redirects", "Pipes & Redirection"]],
},
{
  id: "first-functions", lesson: 5, title: "Functions", tags: ["function", "arguments", "local", "return", "beginner"],
  sum: "Name a group of commands so you can reuse it.",
  steps: [
    "Inputs arrive as $1, $2 and so on. The parentheses after the name stay empty.",
    "Call it like any command: area 3 4, with no parentheses or commas.",
    "To give back a value, echo it. The caller captures it with $( ).",
    "local keeps a variable inside the function.",
  ],
  syn: [["area() { ... }", "Define."], ["$1  $2  $#", "First input, second, how many."], ["local size=5", "Exists only in the function."], ["a=$(area 3 4)", "Call it and keep what it prints."], ["return 1", "Report failure (0 means success)."]],
  code: sh`area() {
    echo $(($1 * $2))
}

describe() {
    local size
    size=$(area "$1" "$2")      # functions can use other functions
    if [[ $size -gt 50 ]]; then
        echo "large"
    else
        echo "small"
    fi
}

area 3 4
echo "$(describe 3 4) $(describe 10 8)"`,
  task: "Write is_even that takes a number and prints true or false. Hint: n % 2 is the remainder after dividing by 2.",
  solution: sh`is_even() {
    if [[ $(($1 % 2)) -eq 0 ]]; then
        echo "true"
    else
        echo "false"
    fi
}

echo "$(is_even 10) $(is_even 7)"`,
  gotchas: ["return only accepts a status from 0 to 255. It isn't for results; use echo.", "Without local, a function changes variables of the same name outside it."],
  docs: [["Bash manual: shell functions", "https://www.gnu.org/software/bash/manual/html_node/Shell-Functions.html"]], ref: [["bash-scripts", "Scripts That Fail Safely"]],
},
{
  id: "first-lists", lesson: 6, title: "Arrays", tags: ["array", "list", "index", "beginner"],
  sum: "Keep many values under one name.",
  steps: [
    "Parentheses make an array, with spaces between the items and no commas.",
    "Positions start at 0. Reading one needs braces: ${temps[0]}.",
    "\"${temps[@]}\" means every item. Keep the double quotes so items with spaces stay whole.",
    "${#temps[@]} is the number of items.",
  ],
  syn: [["xs=(3 5 8)", "Create."], ["${xs[0]}", "First item."], ["xs+=(9)", "Add to the end."], ["${#xs[@]}", "How many."], ["for x in \"${xs[@]}\"; do", "Visit each one."]],
  code: sh`temps=(21 23 19)
temps+=(24)

count=§{#temps[@]}
echo "first: §{temps[0]} last: §{temps[count - 1]}"

sum=0
for t in "§{temps[@]}"; do
    sum=$((sum + t))
    if [[ $t -gt 22 ]]; then
        echo "$t is warm"
    fi
done
echo "average: $(awk -v s="$sum" -v n="$count" 'BEGIN { print s / n }')"`,
  task: "Find the largest number in 4, 9, 2, 7 with a loop.",
  solution: sh`numbers=(4 9 2 7)

largest=§{numbers[0]}
for n in "§{numbers[@]}"; do
    if [[ $n -gt $largest ]]; then
        largest=$n
    fi
done
echo "$largest"`,
  gotchas: ["$temps alone gives only the first item.", "A position that isn't there gives empty text, not an error."],
  docs: [["Bash manual: arrays", "https://www.gnu.org/software/bash/manual/html_node/Arrays.html"]], ref: [["quoting-expansion", "Quoting & Expansion"]],
},
{
  id: "first-project", lesson: 7, title: "Project: Temperature Report", tags: ["project", "practice", "beginner"],
  sum: "Put lessons 1 to 6 together in one small script.",
  steps: [
    "Break the problem down: average the readings, label each one, print a report.",
    "Write one function for each job, then a short main part that uses them.",
    "\"$@\" means all the inputs, so average can take any number of readings.",
    "Next: Files & Folders and Pipes, which is where the command line really pays off.",
  ],
  code: sh`#!/usr/bin/env bash

average() {
    local sum=0 value
    for value in "$@"; do
        sum=$((sum + value))
    done
    awk -v s="$sum" -v n="$#" 'BEGIN { printf "%.1f\n", s / n }'
}

label() {
    if [[ $1 -ge 25 ]]; then
        echo "hot"
    elif [[ $1 -ge 20 ]]; then
        echo "ok"
    else
        echo "cold"
    fi
}

readings=(18 22 27 21)

echo "Temperature report"
number=1
for temp in "§{readings[@]}"; do
    echo "$number: $temp $(label "$temp")"
    number=$((number + 1))
done
echo "average: $(average "§{readings[@]}")"`,
  task: "Add a function count_hot that prints how many readings are 25 or more.",
  solution: sh`count_hot() {
    local hot=0 value
    for value in "$@"; do
        if [[ $value -ge 25 ]]; then
            hot=$((hot + 1))
        fi
    done
    echo "$hot"
}

readings=(18 22 27 21)
echo "hot readings: $(count_hot "§{readings[@]}")"`,
  gotchas: ["With no readings, average divides by zero. Real scripts check $# first."],
  docs: [["Bash reference manual", "https://www.gnu.org/software/bash/manual/"], ["ShellCheck: finds mistakes in scripts", "https://www.shellcheck.net/"]], ref: [["files-folders", "Files & Folders"], ["pipes-redirects", "Pipes & Redirection"], ["bash-scripts", "Scripts That Fail Safely"]],
});

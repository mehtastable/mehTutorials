// Next steps: lessons 8 to 14. In sh`...`, §{ stands for a dollar-brace, which JavaScript would otherwise interpret.
{
const sh = s => s.raw[0].replaceAll("§{", "$" + "{");
ENTRIES.push(
{
  id: "next-lookup", lesson: 8, part: "Next steps", title: "Look Things Up by Name", tags: ["associative array", "declare", "key", "lookup", "count"],
  sum: "Store values under a name instead of a position, and look them up instantly.",
  steps: [
    "declare -A stock makes an associative array: names on one side, values on the other.",
    "Fill it with stock=([led]=40 [cap]=12). Change one item with stock[led]=35.",
    "Read with ${stock[led]}. The braces are required.",
    "A missing name gives empty text, not an error. ${stock[relay]:-} is safe either way, and [[ -n ... ]] checks that it isn't empty.",
    "\"${!stock[@]}\" lists the names, in no particular order. Pipe the loop into sort when order matters.",
  ],
  syn: [["declare -A m", "Create. Always needed."], ["m[a]=1", "Add or replace."], ["\"${m[a]}\"", "Read."], ["\"${m[x]:-0}\"", "Read, or 0 if it's missing."], ["\"${!m[@]}\"", "All the names."], ["${#m[@]}", "How many."], ["unset 'm[a]'", "Remove."]],
  code: sh`#!/usr/bin/env bash
declare -A stock=([led]=40 [cap]=12 [mcu]=3)

echo "mcu: §{stock[mcu]}"
stock[fan]=5                            # add a new one
stock[led]=$((stock[led] - 5))          # change one

if [[ -n "§{stock[relay]:-}" ]]; then
    echo "relay: §{stock[relay]}"
else
    echo "no relay"
fi

for part in "§{!stock[@]}"; do
    echo "$part §{stock[$part]}"
done | sort
echo "kinds of parts: §{#stock[@]}"`,
  task: "Count how many times each letter appears in the word banana, and print each letter with its count.",
  solution: sh`#!/usr/bin/env bash
declare -A counts
word="banana"

for ((i = 0; i < §{#word}; i++)); do
    letter="§{word:i:1}"
    counts[$letter]=$((counts[$letter] + 1))       # empty counts as 0
done

for letter in "§{!counts[@]}"; do
    echo "$letter §{counts[$letter]}"
done | sort`,
  gotchas: ["This needs Bash 4 or newer. macOS comes with 3.2, where declare -A fails. Install a newer one with brew install bash.", "Without declare -A, Bash quietly treats every name as position 0, so each value overwrites the last one."],
  docs: [["Bash manual: arrays", "https://www.gnu.org/software/bash/manual/html_node/Arrays.html"], ["Bash guide: arrays", "https://mywiki.wooledge.org/BashGuide/Arrays"]], ref: [["quoting-expansion", "Quoting & Expansion"]],
},
{
  id: "next-text", lesson: 9, title: "Working with Text", tags: ["expansion", "replace", "tr", "read", "split"],
  sum: "Clean text up, take it apart, and glue it back together.",
  steps: [
    "Inside ${ }, symbols after the name change the text: ${text%%=*} cuts off everything from the first =, and ${text#*=} keeps what's after it.",
    "read -r clean <<< \"$raw\" is a short way to remove spaces from both ends.",
    "IFS=, read -r a b c <<< \"$text\" splits at commas into three variables.",
    "tr changes characters one by one, such as small letters to capitals.",
    "Bash has no decimals, so hand that math to awk.",
  ],
  syn: [["${#s}", "Length."], ["${s:0:3}", "First 3 characters."], ["${s%%=*}, ${s#*=}", "Before the first =, after it."], ["${s/old/new}, ${s//old/new}", "Replace the first, replace all."], ["[[ $s == *x* ]]", "Does it contain x?"], ["tr 'a-z' 'A-Z' <<< \"$s\"", "To capitals."], ["IFS=, read -r a b <<< \"$s\"", "Split at commas."]],
  code: sh`#!/usr/bin/env bash
raw="  Temp=21.5  "
read -r clean <<< "$raw"                # removes spaces at both ends
echo "[$clean] has §{#clean} characters"
echo "$clean" | tr 'a-z' 'A-Z'

if [[ $clean == *=* ]]; then
    name="§{clean%%=*}"                  # everything before the first =
    value="§{clean#*=}"                  # everything after it
    echo "name: $name"
    echo "one more: $(awk -v v="$value" 'BEGIN { print v + 1 }')"
fi

echo "§{clean/Temp/Temperature}"
colors="red green blue"
echo "§{colors// /-}"                    # // replaces every space`,
  task: "From the text 'ada lovelace', print the initials in capitals: AL.",
  solution: sh`#!/usr/bin/env bash
name="ada lovelace"

initials=""
for word in $name; do                   # no quotes, so it splits at the spaces
    initials+="§{word:0:1}"
done
echo "$initials" | tr 'a-z' 'A-Z'`,
  gotchas: ["Put quotes around \"$text\" almost everywhere. Without them, Bash splits it at spaces and expands any *.", "<<< needs Bash. It doesn't work in plain sh scripts.", "# cuts from the front and % from the back. On a US keyboard, # is left of $ and % is right of it."],
  docs: [["Bash manual: parameter expansion", "https://www.gnu.org/software/bash/manual/html_node/Shell-Parameter-Expansion.html"], ["Bash FAQ: string manipulation", "https://mywiki.wooledge.org/BashFAQ/100"]], ref: [["quoting-expansion", "Quoting & Expansion"], ["text-tools", "grep, sed, awk & Friends"]],
},
{
  id: "next-files", lesson: 10, title: "Read & Write Files", tags: ["redirect", "append", "read", "while", "wc"],
  sum: "Keep data after your script ends, and read data that something else saved.",
  steps: [
    "> file sends a command's output into a file. If it already exists, its old contents are erased.",
    ">> file adds to the end.",
    "To handle a file line by line, use while IFS= read -r line; do ... done < file.",
    "Ready-made commands do many jobs without a loop: wc -l counts lines, sort sorts, head shows the start.",
  ],
  syn: [["echo hi > a.txt", "Write, replacing the file."], ["echo hi >> a.txt", "Add to the end."], ["while IFS= read -r line; do ... done < a.txt", "One line at a time."], ["cat a.txt", "Show it all."], ["wc -l < a.txt", "Count the lines."], ["[[ -f a.txt ]]", "Is there such a file?"]],
  code: sh`#!/usr/bin/env bash
echo "21.5" > temps.txt                 # >  starts a new file
echo "23.0" >> temps.txt                # >> adds to the end
echo "19.5" >> temps.txt

count=0
while IFS= read -r line; do
    echo "read $line"
    count=$((count + 1))
done < temps.txt

total=$(awk '{ sum += $1 } END { print sum }' temps.txt)
echo "lines: $count sum: $total"`,
  task: "Write the numbers 4, 9, 2, 7 and 5 to a file, one per line. Then read the file and print how many lines it has and the largest number.",
  solution: sh`#!/usr/bin/env bash
printf '%s\n' 4 9 2 7 5 > numbers.txt

lines=0
largest=""
while IFS= read -r n; do
    lines=$((lines + 1))
    if [[ -z $largest || $n -gt $largest ]]; then
        largest=$n
    fi
done < numbers.txt
echo "lines: $lines"
echo "largest: $largest"`,
  gotchas: ["sort a.txt > a.txt empties the file, because > erases it before sort reads it. Write to a new file, then rename it.", "cat file | while read ... runs the loop in a separate copy of the shell, so variables you set inside are lost. Use done < file.", "To be warned before overwriting, run set -o noclobber first."],
  docs: [["Bash manual: redirections", "https://www.gnu.org/software/bash/manual/html_node/Redirections.html"], ["Bash FAQ: reading a file line by line", "https://mywiki.wooledge.org/BashFAQ/001"]], ref: [["pipes-redirects", "Pipes & Redirection"], ["files-folders", "Files & Folders"]],
},
{
  id: "next-errors", lesson: 11, title: "When Things Go Wrong", tags: ["exit status", "stderr", "set -e", "regex", "error"],
  sum: "Bash keeps going after most errors. Check whether each step worked.",
  steps: [
    "Every command ends with a number: 0 means it worked, anything else means it failed. $? holds the last one.",
    "if command; then runs the block when the command worked. if ! command; then is the opposite.",
    "Check input before using it. [[ $text =~ pattern ]] tests text against a pattern.",
    "2> /dev/null hides a command's own error message. Do that only when you print a better one.",
    "In a function, return 1 reports failure. exit 1 ends the whole script.",
  ],
  syn: [["if cp a b; then ... fi", "Only if it worked."], ["cp a b || echo 'failed'", "Do this if it failed."], ["$?", "Result of the last command. 0 is success."], ["echo 'problem' >&2", "Print to the error output."], ["[[ $n =~ ^[0-9]+$ ]]", "Is it a whole number?"], ["set -euo pipefail", "Stop the script at most errors."]],
  code: sh`#!/usr/bin/env bash
is_number() {
    [[ $1 =~ ^-?[0-9]+(\.[0-9]+)?$ ]]   # digits, then maybe a dot and more digits
}

for text in 21.5 n/a 19; do
    if is_number "$text"; then
        echo "ok: $text"
    else
        echo "skipped: $text"
    fi
done

if ! cat missing.txt 2> /dev/null; then
    echo "there is no missing.txt"
fi

echo "still running"`,
  task: "Write safe_divide(a, b) that prints the result, or 'can't divide by zero' when b is 0. Try it with 10 and 4, then with 1 and 0.",
  solution: sh`#!/usr/bin/env bash
safe_divide() {
    if [[ $2 -eq 0 ]]; then
        echo "can't divide by zero"
        return 1
    fi
    awk -v a="$1" -v b="$2" 'BEGIN { print a / b }'
}

safe_divide 10 4
safe_divide 1 0
exit 0`,
  gotchas: ["If cd folder fails, the next lines run in the wrong place. Write cd folder || exit 1.", "$? changes after every command, even echo. Save it right away if you need it later.", "Run shellcheck script.sh. It finds most mistakes before you do."],
  docs: [["Bash manual: exit status", "https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html"], ["ShellCheck", "https://www.shellcheck.net/"]], ref: [["bash-scripts", "Scripts That Fail Safely"]],
},
{
  id: "next-types", lesson: 12, title: "Records", tags: ["record", "function", "read", "fields", "array"],
  sum: "Bash has no types of its own. The usual way is one line of text per record, split when you need it.",
  steps: [
    "Write each record as one line with a separator that never appears in the data: \"kitchen:21.5:25\".",
    "Keep the lines in an array, or in a file.",
    "IFS=: read -r name temp limit <<< \"$sensor\" splits a line into variables.",
    "Functions take the fields as inputs, $1, $2 and so on.",
    "When you need more than this, it's time for Python or another language.",
  ],
  syn: [["sensors=(\"oven:180:90\")", "An array of records."], ["IFS=: read -r a b c <<< \"$line\"", "Split one into fields."], ["local x=$1", "Inside a function: give an input a name."], ["awk -F: '{ print $2 }'", "Field 2 of every line."]],
  code: sh`#!/usr/bin/env bash
status() {                              # inputs: temp, limit
    awk -v t="$1" -v max="$2" 'BEGIN { print (t > max) ? "HIGH" : "ok" }'
}

sensors=("kitchen:21.5:25" "oven:180.0:90")

for sensor in "§{sensors[@]}"; do
    IFS=: read -r name temp limit <<< "$sensor"
    echo "$name $temp $(status "$temp" "$limit")"
done

sensors[0]="kitchen:26.0:25"            # change one; the other stays the same
IFS=: read -r name temp limit <<< "§{sensors[0]}"
echo "$name is now $(status "$temp" "$limit")"`,
  task: "Make a type for a rectangle with a width and a height, and a function or method that gives its area. Print the area of a 3 by 4 rectangle.",
  solution: sh`#!/usr/bin/env bash
area() {
    local width height
    IFS=: read -r width height <<< "$1"
    echo $((width * height))
}

rectangle="3:4"
area "$rectangle"`,
  gotchas: ["Variables in a function are visible everywhere unless you write local.", "IFS=: in front of read only affects that one command. On its own line it changes the whole script."],
  docs: [["Bash manual: read", "https://www.gnu.org/software/bash/manual/html_node/Bash-Builtins.html#index-read"], ["Bash FAQ: reading fields", "https://mywiki.wooledge.org/BashFAQ/001"]], ref: [["bash-scripts", "Scripts That Fail Safely"], ["text-tools", "grep, sed, awk & Friends"]],
},
{
  id: "next-sort", lesson: 13, title: "Sort & Filter", tags: ["sort", "awk", "pipe", "filter", "head"],
  sum: "Put lines in order, pick the ones you want, and find the biggest. This is what the terminal is best at.",
  steps: [
    "sort puts lines in alphabetical order. Add -n for numbers and -r to reverse.",
    "To sort by a column, say what separates them and which one: sort -t: -k2 -n sorts by the second field, split at colons.",
    "awk -F: '$2 > 20' keeps only the lines whose second field is above 20.",
    "Join steps with |. Each command works on what the one before it printed.",
  ],
  syn: [["sort -n", "By number."], ["sort -rn", "Largest first."], ["sort -t: -k2 -n", "By the second field."], ["sort | uniq -c", "Count equal lines."], ["awk -F: '$2 > 20 { print $1 }'", "Filter, and print one field."], ["head -n 1, tail -n 1", "First line, last line."], ["paste -sd ' ' -", "Join lines into one."]],
  code: sh`#!/usr/bin/env bash
temps=(21.5 19.0 26.5 23.0)
echo "sorted:"
printf '%s\n' "§{temps[@]}" | sort -n
echo "largest first:"
printf '%s\n' "§{temps[@]}" | sort -rn

rooms=("kitchen:21" "attic:27" "cellar:14")
printf '%s\n' "§{rooms[@]}" | sort -t: -k2 -n | tr ':' ' '

echo "above 20:"
printf '%s\n' "§{rooms[@]}" | awk -F: '$2 > 20 { print $1 }'

hottest=$(printf '%s\n' "§{rooms[@]}" | sort -t: -k2 -rn | head -n 1)
echo "hottest: §{hottest%%:*}"`,
  task: "Sort the words pear, fig, banana and melon by length, shortest first, and print them.",
  solution: sh`#!/usr/bin/env bash
for word in pear fig banana melon; do
    echo "§{#word} $word"                # put the length in front
done | sort -n | cut -d ' ' -f 2       # sort by it, then remove it`,
  gotchas: ["Without -n, 10 comes before 9, because sort compares letter by letter.", "uniq only notices equal lines that are next to each other. Always sort first."],
  docs: [["sort", "https://www.gnu.org/software/coreutils/manual/html_node/sort-invocation.html"], ["gawk manual", "https://www.gnu.org/software/gawk/manual/gawk.html"]], ref: [["text-tools", "grep, sed, awk & Friends"], ["pipes-redirects", "Pipes & Redirection"]],
},
{
  id: "next-project", lesson: 14, title: "Project: Sensor Log", tags: ["project", "practice", "csv", "awk", "report"],
  sum: "Read a messy log file, skip the bad lines, and report an average for each room.",
  steps: [
    "The first line only makes a file to work on. In real life the file already exists.",
    "Read it line by line and split each line at the comma.",
    "If the second part isn't a number, say so. Otherwise add the line to clean.txt.",
    "awk then adds up the readings for each room and works out the averages.",
    "Sort the result, so the rooms are in order.",
  ],
  code: sh`#!/usr/bin/env bash
printf '%s\n' kitchen,21.5 attic,27.0 kitchen,22.5 cellar,oops attic,29.0 > log.txt

: > clean.txt                           # an empty file for the good lines
number=0
while IFS=, read -r room text; do
    number=$((number + 1))
    if [[ $text =~ ^-?[0-9]+(\.[0-9]+)?$ ]]; then
        echo "$room,$text" >> clean.txt
    else
        echo "line $number skipped: $text"
    fi
done < log.txt

awk -F, '
    { sum[$1] += $2; n[$1]++ }
    END {
        for (room in sum) {
            average = sum[room] / n[room]
            label = (average >= 25) ? "HIGH" : "ok"
            printf "%s: %.1f %s (%d readings)\n", room, average, label, n[room]
        }
    }' clean.txt | sort`,
  task: "From the same log, print only the highest reading and the room it came from. Skip the bad line.",
  solution: sh`#!/usr/bin/env bash
printf '%s\n' kitchen,21.5 attic,27.0 kitchen,22.5 cellar,oops attic,29.0 > log.txt

best=$(grep -E ',[0-9.]+$' log.txt | sort -t, -k2 -rn | head -n 1)
IFS=, read -r room temp <<< "$best"
echo "highest: $temp in the $room"`,
  gotchas: ["If the last line of a file has no line break, read skips it. Use while IFS=, read -r a b || [[ -n $a ]]; do.", "This works for simple files only. Text with commas inside quotes needs a real CSV reader, such as Python's."],
  docs: [["gawk manual: arrays", "https://www.gnu.org/software/gawk/manual/html_node/Arrays.html"], ["Bash guide", "https://mywiki.wooledge.org/BashGuide"]], ref: [["text-tools", "grep, sed, awk & Friends"], ["bash-scripts", "Scripts That Fail Safely"]],
});
}

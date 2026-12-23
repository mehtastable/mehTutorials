ENTRIES.push(
{
  id: "files-folders", title: "Files & Folders", cat: "Files & folders",
  tags: ["ls", "cd", "cp", "mv", "rm", "mkdir", "pwd", "rsync", "wildcard"],
  sum: "Move around, look at files, and copy, rename and delete them.",
  syn: [
    ["pwd, ls -lah", "Where am I; list with sizes and hidden files."],
    ["cd folder, cd .., cd -, cd", "Go in, up, back, home."],
    ["mkdir -p a/b/c", "Create folders, parents included."],
    ["cp a.txt b.txt, cp -r dir copy", "Copy a file, a folder."],
    ["mv old new", "Rename or move."],
    ["rm file, rm -r dir, rm -i *", "Delete (no trash); ask first with -i."],
    ["cat f, less f, head -n 5 f, tail -f log", "Show, page through, first lines, follow live."],
    ["*.txt  file?.log  {a,b}.md", "Wildcards and lists."],
    ["du -sh dir, df -h", "Folder size, free disk space."],
    ["rsync -av src/ dest/", "Copy only what changed. Add -n to preview."],
  ],
  code: sh`mkdir -p project/src project/docs
cd project
echo "first line" > notes.txt
echo "second line" >> notes.txt
touch src/main.c src/util.c src/util.h

cp notes.txt docs/readme.txt
mv notes.txt docs/notes.txt

ls docs
echo src/*.c
head -n 1 docs/notes.txt
wc -l < docs/notes.txt | tr -d ' '

rm -r docs
ls`,
  gotchas: ["rm is permanent. Run ls with the same pattern first to see what would be deleted.", "Quote names with spaces: cd \"My Files\".", "In rsync, src/ copies the contents and src copies the folder itself."],
  docs: [["GNU Coreutils manual", "https://www.gnu.org/software/coreutils/manual/coreutils.html"], ["rsync manual page", "https://download.samba.org/pub/rsync/rsync.1"]], see: ["find-files", "permissions"],
},
{
  id: "find-files", title: "Finding Files", cat: "Files & folders",
  tags: ["find", "xargs", "exec", "search", "which"],
  sum: "find walks through a folder tree and filters by name, type, size or age.",
  syn: [
    ["find . -name '*.log'", "By name. Quote the pattern."],
    ["find . -iname '*readme*'", "Ignore upper and lower case."],
    ["find . -type d, -type f", "Folders only, files only."],
    ["find . -size +100M", "Larger than 100 MB."],
    ["find . -mtime -7", "Changed in the last 7 days."],
    ["find . -name '*.tmp' -delete", "Delete matches. Run without -delete first."],
    ["find . -name '*.py' -exec wc -l {} +", "Run a command on the matches."],
    ["find . -print0 | xargs -0 cmd", "Safe with spaces in names."],
    ["command -v python3", "Where is this program?"],
  ],
  code: sh`mkdir -p demo/a demo/b
echo "hello" > "demo/a/one file.txt"
echo "hi there" > demo/b/two.txt
echo "x" > demo/b/skip.log

find demo -name '*.txt' | sort
echo "folders: $(find demo -type d | wc -l | tr -d ' ')"

find demo -name '*.txt' -print0 | xargs -0 cat | sort

find demo -name '*.log' -delete
find demo -type f | wc -l | tr -d ' '`,
  gotchas: ["Without quotes, *.txt is expanded by the shell before find sees it.", "Put -delete last. Placed earlier, it deletes before the later filters apply."],
  docs: [["GNU Findutils manual", "https://www.gnu.org/software/findutils/manual/find.html"]], see: ["files-folders", "pipes-redirects"],
},
{
  id: "pipes-redirects", title: "Pipes & Redirection", cat: "Working with text",
  tags: ["pipe", "stdout", "stderr", "redirect", "tee", "here document", "sort", "uniq"],
  sum: "Send one command's output into the next, or into a file. Small tools joined this way do a lot.",
  syn: [
    ["cmd1 | cmd2", "Output of one is the input of the next."],
    ["cmd > file, cmd >> file", "Replace the file, add to it."],
    ["cmd < file", "Read input from a file."],
    ["cmd 2> errors.txt", "Errors only."],
    ["cmd > all.txt 2>&1", "Output and errors together."],
    ["cmd > /dev/null 2>&1", "Throw everything away."],
    ["cmd | tee file", "Show it and save it."],
    ["sort | uniq -c | sort -rn", "Count and rank lines."],
    ["cat <<'EOF' ... EOF", "Several lines of literal text."],
    ["while IFS= read -r line; do ... done < file", "Handle a file line by line."],
  ],
  code: sh`cat > access.log <<'EOF'
/home 200
/about 200
/home 200
/missing 404
/home 500
EOF

echo "most visited:"
cut -d ' ' -f 1 access.log | sort | uniq -c | sort -rn | head -n 1 | awk '{ print $2, $1 }'

grep -c ' 200$' access.log

while IFS=' ' read -r path code; do
    if [[ $code -ge 400 ]]; then
        echo "problem: $path ($code)"
    fi
done < access.log

ls no-such-file 2> errors.txt || echo "saved $(wc -l < errors.txt | tr -d ' ') error line"`,
  gotchas: ["cmd file > file empties the file before cmd reads it. Write to a new file, then mv it.", "uniq only merges neighboring lines, so sort first.", "Order matters: 2>&1 goes after > file.", "A while loop on the right side of a pipe runs in a subshell, so variables set there are lost. Redirect from a file instead."],
  docs: [["Bash manual: redirections", "https://www.gnu.org/software/bash/manual/html_node/Redirections.html"], ["Bash manual: pipelines", "https://www.gnu.org/software/bash/manual/html_node/Pipelines.html"]], see: ["text-tools"],
},
{
  id: "text-tools", title: "grep, sed, awk & Friends", cat: "Working with text",
  tags: ["grep", "sed", "awk", "cut", "tr", "sort", "wc", "search", "replace"],
  sum: "grep finds lines, sed edits them, awk works with columns.",
  syn: [
    ["grep -rn 'TODO' src/", "Search a folder; show line numbers."],
    ["grep -i, -v, -c, -E 'a|b'", "Ignore case, invert, count, extended patterns."],
    ["sed 's/old/new/g' file", "Replace on every line; prints the result."],
    ["sed -n '5,10p' file", "Print lines 5 to 10."],
    ["awk '{ print $1, $3 }' file", "Columns 1 and 3."],
    ["awk -F, '$2 > 50 { print $1 }' f.csv", "Comma-separated, with a condition."],
    ["awk '{ s += $2 } END { print s }'", "Add up a column."],
    ["cut -d, -f2, tr 'a-z' 'A-Z'", "One field; convert characters."],
    ["sort -k2 -n, sort -t, -k3 -rn", "By column 2 as numbers; by CSV column 3, reversed."],
    ["wc -l file, diff a b", "Count lines, compare files."],
  ],
  code: sh`cat > temps.csv <<'EOF'
room,temp
lab,21
server,34
office,23
attic,38
EOF

grep -v '^room' temps.csv | sort -t, -k2 -rn | head -n 2
awk -F, 'NR > 1 && $2 > 30 { print $1 " is hot" }' temps.csv
awk -F, 'NR > 1 { s += $2; n++ } END { print "mean", s / n }' temps.csv
sed 's/server/rack/' temps.csv | sed -n '3p'
echo "done" | tr 'a-z' 'A-Z'
grep -n 'office' temps.csv`,
  gotchas: ["sed -i edits the file itself. On macOS it needs an extra argument: sed -i '' 's/a/b/' file.", "Put patterns and awk programs in single quotes so the shell leaves $1 alone.", "These tools don't understand quoted commas in CSV. Use Python's csv module for that."],
  docs: [["GNU grep manual", "https://www.gnu.org/software/grep/manual/grep.html"], ["GNU sed manual", "https://www.gnu.org/software/sed/manual/sed.html"], ["GNU awk user's guide", "https://www.gnu.org/software/gawk/manual/gawk.html"]], see: ["pipes-redirects"],
},
{
  id: "quoting-expansion", title: "Quoting & Expansion", cat: "Scripting",
  tags: ["quotes", "default value", "substring", "parameter expansion", "word splitting"],
  sum: "Most Bash bugs are missing quotes. Put double quotes around every variable unless you have a reason not to.",
  syn: [
    ["\"$var\"", "Value, kept in one piece."],
    ["'$var'", "Literal text."],
    ["$(cmd)", "A command's output."],
    ["${var:-default}", "Default when empty or unset."],
    ["${var:?message}", "Stop with a message when empty or unset."],
    ["${#var}", "Length."],
    ["${path##*/}, ${path%/*}", "File name; folder."],
    ["${file%.txt}, ${file##*.}", "Without the ending; only the ending."],
    ["${text/old/new}, ${text//old/new}", "Replace the first; replace all."],
    ["${text:0:4}", "First 4 characters."],
  ],
  code: sh`count_args() { echo "$# argument(s)"; }

name="my file.txt"
count_args $name                # unquoted: split at the space
count_args "$name"

path="/home/ada/data/run1.csv"
echo "§{path##*/} | §{path%/*} | §{path##*.}"
base=§{path##*/}
echo "§{base%.csv}.json"

echo "port: §{PORT_FOR_DEMO:-8080}"
text="a-b-c"
echo "§{text/-/+} §{text//-/+} §{#text} §{text:0:3}"
echo 'literal $text' "expanded $text"`,
  gotchas: ["An unquoted variable is split at spaces, and its wildcards are expanded. rm $file can delete the wrong things.", "${var^^} for uppercase needs Bash 4, so it fails with the Bash that macOS ships. Use tr."],
  docs: [["Bash manual: parameter expansion", "https://www.gnu.org/software/bash/manual/html_node/Shell-Parameter-Expansion.html"], ["Bash manual: word splitting", "https://www.gnu.org/software/bash/manual/html_node/Word-Splitting.html"]], see: ["bash-scripts"],
},
{
  id: "bash-scripts", title: "Scripts That Fail Safely", cat: "Scripting",
  tags: ["set -euo pipefail", "arguments", "exit code", "trap", "case", "getopts", "shellcheck"],
  sum: "Check inputs, stop on errors, and clean up after yourself.",
  syn: [
    ["set -euo pipefail", "Stop on errors, on unset variables and on failures inside pipes."],
    ["$0  $1  $#  \"$@\"", "Script name, first argument, count, all arguments."],
    ["$?", "Exit status of the last command. 0 is success."],
    ["cmd1 && cmd2, cmd1 || cmd2", "Run the second if the first worked; if it failed."],
    ["echo \"error\" >&2; exit 1", "Report to stderr and stop."],
    ["trap 'rm -rf \"$tmp\"' EXIT", "Clean up however the script ends."],
    ["tmp=$(mktemp -d)", "Private temporary folder."],
    ["case $1 in start) ...;; *) ...;; esac", "Choose by value."],
    ["bash -n script.sh, bash -x script.sh", "Check the syntax; show each command as it runs."],
  ],
  code: sh`cat > backup.sh <<'EOF'
#!/usr/bin/env bash
set -euo pipefail

usage() { echo "usage: backup.sh FOLDER"; }

if [[ $# -ne 1 ]]; then
    usage
    exit 2
fi
source_dir=$1
if [[ ! -d $source_dir ]]; then
    echo "not a folder: $source_dir"
    exit 1
fi

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"; echo "cleaned up"' EXIT

cp -r "$source_dir" "$tmp/copy"
echo "copied $(find "$tmp/copy" -type f | wc -l | tr -d ' ') files"
EOF

mkdir -p data && touch data/a data/b

bash backup.sh || echo "exit status $?"
bash backup.sh nowhere || echo "exit status $?"
bash backup.sh data && echo "worked"`,
  gotchas: ["set -e has exceptions: it's ignored inside if conditions and before && or ||. Still check the important steps yourself.", "Run ShellCheck on your scripts. It catches most quoting mistakes.", "Files saved with Windows line endings fail with '\\r: command not found'. Convert them with dos2unix."],
  docs: [["Bash manual: the set builtin", "https://www.gnu.org/software/bash/manual/html_node/The-Set-Builtin.html"], ["ShellCheck", "https://www.shellcheck.net/"]], see: ["quoting-expansion"], desktop: true,   // the simulator has no trap
},
{
  id: "permissions", title: "Permissions & sudo", cat: "System",
  tags: ["chmod", "chown", "sudo", "executable", "755", "644"],
  sum: "Each file has read, write and execute permission for its owner, its group and everyone else.",
  syn: [
    ["ls -l file", "Show permissions, such as -rwxr-xr--."],
    ["r=4  w=2  x=1", "Add them up for each of owner, group, others."],
    ["chmod 644 file", "Owner writes, everyone reads."],
    ["chmod 755 script", "The same, and runnable."],
    ["chmod 600 key", "Only the owner. SSH private keys need this."],
    ["chmod +x script.sh, chmod -R g+w dir", "Add one permission; whole folder."],
    ["sudo chown user:group file", "Change the owner."],
    ["sudo cmd", "Run as administrator."],
  ],
  code: sh`echo 'echo "it runs"' > tool.sh
chmod 644 tool.sh
ls -l tool.sh | cut -c 1-10
[[ -x tool.sh ]] || echo "not executable yet"

chmod 755 tool.sh
ls -l tool.sh | cut -c 1-10
bash tool.sh

chmod go-rx tool.sh             # take read and execute away from group and others
ls -l tool.sh | cut -c 1-10`,
  gotchas: ["chmod 777 lets any user change the file. It's almost never the right fix.", "On a folder, x means permission to enter it.", "sudo cmd > /etc/file still fails, because your own shell opens the file. Use cmd | sudo tee /etc/file."],
  docs: [["Coreutils: file permissions", "https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html"], ["Coreutils: chmod", "https://www.gnu.org/software/coreutils/manual/html_node/chmod-invocation.html"]], see: ["files-folders"], desktop: true,   // the simulator doesn't track permissions
},
{
  id: "processes", title: "Processes & Remote Machines", cat: "System",
  tags: ["ps", "kill", "jobs", "background", "ssh", "scp", "cron", "tmux", "systemctl"],
  sum: "See what's running, stop it, run things in the background and work on other machines.",
  syn: [
    ["ps aux | grep name, pgrep -l name", "Find a program and its process ID."],
    ["top  or  htop", "Live CPU and memory use."],
    ["kill PID, kill -9 PID", "Ask it to stop; force it."],
    ["Ctrl+C, Ctrl+Z, bg, fg", "Stop, pause, continue in the background, bring back."],
    ["cmd &  ... wait", "Run in the background; wait for it."],
    ["ssh user@host, ssh user@host 'df -h'", "Log in; run one command."],
    ["scp file user@host:path/", "Copy to another machine."],
    ["tmux, Ctrl+B D, tmux attach", "Session that survives logging out."],
    ["crontab -e:  0 3 * * * /path/job.sh", "Every day at 3:00."],
    ["systemctl status name, journalctl -u name -f", "Linux services and their logs."],
  ],
  code: sh`slow() { sleep "$1"; echo "finished $2" >> result.txt; }

slow 0.4 second &
slow 0.1 first &
echo "started $(jobs -p | wc -l | tr -d ' ') background jobs"
wait
cat result.txt

sleep 30 &
pid=$!
kill "$pid"
wait "$pid" 2> /dev/null || echo "stopped it"
kill -0 "$pid" 2> /dev/null || echo "no longer running"`,
  gotchas: ["Try plain kill first. kill -9 gives the program no chance to save or clean up.", "cron runs with a minimal environment. Use full paths and send output to a log file.", "Set up SSH keys (ssh-keygen, ssh-copy-id) instead of typing passwords."],
  docs: [["Bash manual: job control", "https://www.gnu.org/software/bash/manual/html_node/Job-Control.html"], ["OpenSSH manual pages", "https://www.openssh.com/manual.html"]], see: ["bash-scripts"], desktop: true,
});

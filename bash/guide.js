window.GUIDE = {
  id: "bash", name: "Bash", lang: "bash",
  headline: "Bash and the command line",
  intro: "Move around, handle files, connect commands and write scripts. Works on Linux, macOS and Windows with WSL.",
  groups: [
    { name: "Foundations", categories: ["Foundations"] },
    { name: "Command line", categories: ["Files & folders", "Working with text"] },
    { name: "Scripting", categories: ["Scripting"] },
    { name: "System", categories: ["System"] },
  ],
  picks: [
    ["Find files by name, size or age", "find", "find-files", "Searches subfolders and can act on what it finds."],
    ["Find text inside files", "grep -rn", "text-tools", "Shows the file and line number."],
    ["Pull out one column", "cut or awk", "text-tools", "cut for simple separators, awk for spaces or math."],
    ["Replace text", "sed", "text-tools", "Prints the result; keep the original until you've checked it."],
    ["Copy a folder, only what changed", "rsync", "files-folders", "Also works over SSH."],
    ["Keep going after you log out", "tmux or nohup", "processes", "Closing the terminal normally ends its programs."],
    ["More than about 100 lines, or real data structures", "Python", "bash-scripts", "Bash gets fragile quickly past simple glue."],
  ],
  footnote: "Tested with Bash 5 on Linux. The examples avoid features missing from Bash 3.2, the version macOS ships, and entries note where the macOS commands differ.",
};
window.ENTRIES = [];
// Bash uses a dollar sign plus { a lot, which JavaScript templates would treat as their own syntax.
// In sh`...` blocks, write §{name} and it becomes the real thing.
window.sh = s => s.raw[0].replaceAll("§{", "$" + "{");

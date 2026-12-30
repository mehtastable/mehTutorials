window.GUIDE = {
  id: "bash", name: "Bash", lang: "bash",
  headline: "Learn Bash from zero",
  intro: "Fourteen short lessons in the language of the terminal. Works on Linux, macOS and Windows with WSL.",
  footnote: "Tested with Bash 5 on Linux. The examples avoid features missing from Bash 3.2, the version macOS ships.",
  tools: [
    ["Your terminal and nano", "https://www.nano-editor.org/", "Nothing to install on Linux. On a Mac, brew install nano."],
    ["VS Code", "https://code.visualstudio.com/", "Add the ShellCheck extension. It finds most beginner mistakes."],
    ["WSL", "https://learn.microsoft.com/en-us/windows/wsl/install", "On Windows, install this first to get a real Bash."],
  ],
  more: [
    ["The Linux Command Line", "https://linuxcommand.org/tlcl.php", "Free book for beginners."],
    ["BashGuide", "https://mywiki.wooledge.org/BashGuide", "How to write scripts that don't break."],
    ["Bash manual", "https://www.gnu.org/software/bash/manual/bash.html", "The official reference."],
    ["explainshell", "https://explainshell.com/", "Paste a command and see what every part does."],
  ],
};
window.ENTRIES = [];
// Bash uses a dollar sign plus { a lot, which JavaScript templates would treat as their own syntax.
// In sh`...` blocks, write §{name} and it becomes the real thing.
window.sh = s => s.raw[0].replaceAll("§{", "$" + "{");

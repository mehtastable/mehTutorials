window.GUIDE = {
  id: "bash", name: "Bash", lang: "bash",
  headline: "Learn Bash from zero",
  intro: "Seven short lessons in the language of the terminal. Works on Linux, macOS and Windows with WSL.",
  footnote: "Tested with Bash 5 on Linux. The examples avoid features missing from Bash 3.2, the version macOS ships.",
};
window.ENTRIES = [];
// Bash uses a dollar sign plus { a lot, which JavaScript templates would treat as their own syntax.
// In sh`...` blocks, write §{name} and it becomes the real thing.
window.sh = s => s.raw[0].replaceAll("§{", "$" + "{");

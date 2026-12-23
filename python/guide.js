window.GUIDE = {
  id: "python", name: "Python", lang: "python",
  headline: "Python, the parts you look up",
  intro: "Core language, standard library and everyday tooling. Core examples run right in your browser.",
  groups: [
    { name: "Foundations", categories: ["Foundations"] },
    { name: "Basics", categories: ["Syntax", "Functions"] },
    { name: "Data structures", categories: ["Collections", "Iteration"] },
    { name: "Classes & types", categories: ["Classes", "Typing"] },
    { name: "Files & errors", categories: ["Errors & resources", "Files & data"] },
    { name: "Concurrency", categories: ["Concurrency"] },
    { name: "Tools", categories: ["Standard tools", "Project setup"] },
  ],
  picks: [
    ["An ordered collection you'll change", "list", "lists-tuples", "Fast append and index access."],
    ["Look something up by key", "dict", "dicts", "Average constant-time lookup; keeps insertion order."],
    ["Unique items or fast “is it in here?”", "set", "sets", "Membership tests don't scan every item."],
    ["Add and remove at both ends", "deque", "collections-module", "list.pop(0) shifts every element; deque.popleft() doesn't."],
    ["Count things", "Counter", "collections-module", "Counting and most_common() are built in."],
    ["A record with named fields", "@dataclass", "dataclasses", "Generates __init__, __repr__ and __eq__."],
    ["Many network calls at once", "asyncio or threads", "asyncio", "Waiting on I/O doesn't need more CPU cores."],
    ["CPU-heavy work on many cores", "ProcessPoolExecutor", "threads-processes", "Standard CPython builds run one thread's bytecode at a time."],
  ],
  footnote: "Written for Python 3.13. Entries say so when something needs a recent version.",
};
window.ENTRIES = [];

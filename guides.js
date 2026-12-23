// Every guide on the hub. status "live" needs a folder with the same id; "planned" shows as coming next;
// "external" links to a separate site. tools/new_guide.py creates the folder for a new guide.
window.GUIDES = [
  { id: "python", name: "Python", glyph: "py", status: "live", desc: "Syntax, collections, classes, type hints, files, async and tooling. Run every core example in your browser." },
  { id: "cpp", name: "C / C++", glyph: "c++", status: "live", desc: "C17 fundamentals (pointers, memory, strings), then modern C++20: RAII, the STL, templates, ranges and concurrency." },
  { id: "java", name: "Java", glyph: "jv", status: "live", desc: "Java 21: records, sealed types, pattern matching, collections, streams, virtual threads and build tools." },
  { id: "bash", name: "Bash", glyph: "$_", status: "live", desc: "The command line from zero: files, pipes, grep/sed/awk, scripts that fail safely, permissions and SSH." },
  { id: "datascience", name: "Data Science", glyph: "ds", status: "external", url: "https://mehtastable.github.io/mehDataScience/", desc: "meh.DataScience: pandas, statistics, machine learning, deep learning and LLMs, with a method chooser." },

  { id: "embedded", name: "Arduino / ESP32", glyph: "mcu", status: "planned", desc: "GPIO, PWM, ADC, interrupts, I²C/SPI/UART, FreeRTOS tasks, Wi-Fi, deep sleep." },
  { id: "javascript", name: "JavaScript / TypeScript", glyph: "js", status: "planned", desc: "Modern syntax, arrays and objects, promises, modules, the DOM, types." },
  { id: "web", name: "HTML / CSS", glyph: "</>", status: "planned", desc: "Semantic HTML, forms, flexbox, grid, responsive layout, accessibility." },
  { id: "sql", name: "SQL & databases", glyph: "sql", status: "planned", desc: "Joins, window functions, indexes, transactions; PostgreSQL, SQLite, NoSQL basics." },
  { id: "git", name: "Git & GitHub", glyph: "git", status: "planned", desc: "Everyday commands, branching, undoing mistakes, pull requests, Actions." },
  { id: "docker", name: "Docker", glyph: "dkr", status: "planned", desc: "Images, Compose, volumes and networks for a homelab or deployment." },
  { id: "dsa", name: "Algorithms & data structures", glyph: "O(n)", status: "planned", desc: "Big-O, core structures and patterns, shown in Python, C++ and Java." },
  { id: "hdl", name: "Verilog / FPGA", glyph: "hdl", status: "planned", desc: "Combinational and clocked logic, state machines, testbenches, timing." },
  { id: "matlab", name: "MATLAB", glyph: "ml", status: "planned", desc: "Matrices, plotting, signal processing and Python equivalents." },
];

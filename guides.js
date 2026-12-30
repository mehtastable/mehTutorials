// One course per language, under a heading (group). Each id is a folder with the lessons in series.js. SQL has its own
// lessons, so it says how many (lessons) and which is first (first). tools/new_guide.py creates a new course.
window.GUIDES = [
  { id: "python", group: "General programming", name: "Python", glyph: "py", desc: "Reads almost like English and runs right in your browser. A good first language." },
  { id: "cpp", group: "General programming", name: "C / C++", glyph: "c++", desc: "Close to the hardware. The lessons are in C, with C++ versions side by side." },
  { id: "java", group: "General programming", name: "Java", glyph: "jv", desc: "Everything lives in classes, and the compiler catches many mistakes for you." },
  { id: "bash", group: "General programming", name: "Bash", glyph: "$_", desc: "The language of the terminal: every line is a command you could type yourself." },
  { id: "rust", group: "General programming", name: "Rust", glyph: "rs", desc: "Fast like C, but the compiler stops you from making memory mistakes. Strict, so better as a second language." },
  { id: "sql", group: "Data and statistics", name: "SQL", glyph: "sql", first: "sql-first", lessons: 14, desc: "Ask questions of a database. Short to learn, and useful next to any other language." },
  { id: "r", group: "Data and statistics", name: "R", glyph: "R", desc: "Made for statistics and charts. Popular in research." },
  { id: "matlab", group: "Math and engineering", name: "MATLAB", glyph: "M", desc: "Matrices, signals and simulations. Common in engineering classes." },
  { id: "mathematica", group: "Math and engineering", name: "Mathematica", glyph: "∫", desc: "Solves equations with letters in them, not just numbers." },
  { id: "fortran", group: "Math and engineering", name: "Fortran", glyph: "f90", desc: "Fast math on big arrays. Still runs weather and physics models." },
];

// Courses that live in their own topic site, next to this one (../mehDataScience/). Add new topic sites here.
window.TOPICS = [
  { site: "mehEmbedded", page: "course/index.html", name: "Arduino & ESP32", glyph: "mcu", needs: "No experience needed.", desc: "Blink lights, read sensors, run motors and make a web page, on a real board or in a simulator. On meh.Embedded." },
  { site: "mehEmbedded", page: "fpga-course/index.html", name: "FPGA & Verilog", glyph: "hdl", needs: "Best after your first programming course.", desc: "Design digital hardware and test it in a simulator. No board needed. On meh.Embedded." },
  { site: "mehDataScience", page: "course/index.html", name: "Data Science", glyph: "ds", needs: "Take the Python course first.", desc: "Load, clean, compare and chart data in Python, then make a first prediction. On meh.DataScience." },
];

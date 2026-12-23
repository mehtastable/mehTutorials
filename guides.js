// One course per language. Each id is a folder with the same lessons as series.js. tools/new_guide.py creates a new one.
window.GUIDES = [
  { id: "python", name: "Python", glyph: "py", desc: "Reads almost like English and runs right in your browser. A good first language." },
  { id: "cpp", name: "C / C++", glyph: "c++", desc: "Close to the hardware. The lessons are in C, with C++ versions side by side." },
  { id: "java", name: "Java", glyph: "jv", desc: "Everything lives in classes, and the compiler catches many mistakes for you." },
  { id: "bash", name: "Bash", glyph: "$_", desc: "The language of the terminal: every line is a command you could type yourself." },
];

// Courses that live in their own topic site, next to this one (../mehDataScience/). Add new topic sites here.
window.TOPICS = [
  { site: "mehEmbedded", page: "course/index.html", name: "Arduino & ESP32", glyph: "mcu", needs: "No experience needed.", desc: "Blink lights, read sensors, run motors and make a web page, on a real board or in a simulator. On meh.Embedded." },
  { site: "mehEmbedded", page: "fpga-course/index.html", name: "FPGA & Verilog", glyph: "hdl", needs: "Best after your first programming course.", desc: "Design digital hardware and test it in a simulator. No board needed. On meh.Embedded." },
  { site: "mehDataScience", page: "course/index.html", name: "Data Science", glyph: "ds", needs: "Take the Python course first.", desc: "Load, clean, compare and chart data in Python, then make a first prediction. On meh.DataScience." },
];

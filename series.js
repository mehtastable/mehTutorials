// The cross-language series: one idea per lesson, shown in every language.
// Code for every language except C++ comes from the guides' own lessons with the same id (lessons.js, generated).
// Here: the idea itself, what to notice, and the C++ version. To add a lesson, add it to each guide's
// content file with the same id, then add an item here and run tools/run_examples.py.
window.SERIES = [
{
  id: "first-program", title: "Your First Program",
  idea: "A program is a list of instructions. You write it as text, and a tool turns that text into something the computer can run.",
  notice: [
    "Python runs the file directly, top to bottom. C and C++ are compiled first into a program you then start. Java compiles to bytecode that the Java runtime executes.",
    "C, C++ and Java begin at main and end statements with semicolons. Python needs neither.",
    "Java puts everything inside a class, even a one-line program.",
    "Bash is the language of the terminal itself: each line of a script is a command you could also type by hand.",
    "Rust and Fortran are compiled, like C. R, MATLAB and Mathematica run line by line, like Python, and show a line's result even without a print.",
  ],
  cpp: String.raw`#include <iostream>

int main()
{
    // My first program
    std::cout << "Hello!\n";
    std::cout << "2 + 3 is " << 2 + 3 << '\n';
}`,
},
{
  id: "first-variables", title: "Variables & Math",
  idea: "A variable is a name for a value, so you can use it again and change it.",
  notice: [
    "C, C++ and Java want the type up front (int, double). Python works it out and lets the same name hold a different type later.",
    "7 / 2 is 3.5 in Python, R and MATLAB, but 3 in C, C++, Java, Bash, Rust and Fortran, because dividing two whole numbers drops the decimals there. Mathematica keeps the exact fraction.",
    "An uninitialized local variable holds garbage in C and C++. Java refuses to compile code that reads one, and Python raises an error.",
    "Bash variables are all text, take no spaces around =, and need a $ when you use them. It only does whole-number math, so decimals go to awk.",
    "In Rust a variable can't change unless you write mut. Everywhere else it can.",
  ],
  cpp: String.raw`#include <iostream>
#include <string>

int main()
{
    std::string item = "sensor";
    int count = 4;
    double price = 2.50;

    double total = count * price;
    std::cout << count << ' ' << item << "s cost " << total << " dollars\n";

    count++;                        // one more
    std::cout << "now there are " << count << '\n';

    std::cout << "7 / 2 = " << 7 / 2 << '\n';
    std::cout << "7 / 2.0 = " << 7 / 2.0 << '\n';
}`,
},
{
  id: "first-decisions", title: "Decisions with if",
  idea: "A condition is either true or false. if uses it to choose which code runs.",
  notice: [
    "Python marks a block by indentation and a colon. C, C++ and Java use { }, and indentation there is only for readers.",
    "Python spells out and, or, not. C, C++ and Java use &&, || and !.",
    "A number can be a condition in Python, C and C++ (0 is false). Java only accepts a real true or false.",
    "Bash tests go inside [[ ]] with words such as -gt for greater than, and the block ends with fi.",
    "Fortran and MATLAB close a block with end. Not equal is /= in Fortran and ~= in MATLAB.",
    "In Mathematica, If and Which are functions with commas between their parts.",
  ],
  cpp: String.raw`#include <iostream>

int main()
{
    int temp = 28;

    if (temp > 30) {
        std::cout << "hot\n";
    } else if (temp > 20) {
        std::cout << "comfortable\n";
    } else {
        std::cout << "cold\n";
    }

    bool door_open = true;
    if (temp > 25 && door_open) {
        std::cout << "close the door\n";
    }
}`,
},
{
  id: "first-loops", title: "Loops",
  idea: "A loop repeats a block, either a known number of times (for) or until something changes (while).",
  notice: [
    "The counting loop is identical in C, C++ and Java. Python counts over range() instead.",
    "Python, C, C++, Java and Rust usually count from 0 and stop before the limit. Fortran, R, MATLAB and Mathematica usually count from 1 and include it.",
    "while works the same way everywhere. Only the spelling differs.",
    "In R, MATLAB and Mathematica you can often skip the loop: sum(1:5) does the same as the second example.",
    "Bash loops over a list of words, which also makes it handy for lists of files.",
  ],
  cpp: String.raw`#include <iostream>

int main()
{
    for (int i = 0; i < 3; i++) {
        std::cout << "step " << i << '\n';
    }

    int total = 0;
    for (int n = 1; n <= 5; n++) {
        total += n;
    }
    std::cout << "1 + 2 + 3 + 4 + 5 = " << total << '\n';

    int countdown = 3;
    while (countdown > 0) {
        std::cout << countdown << '\n';
        countdown--;
    }
    std::cout << "go\n";
}`,
},
{
  id: "first-functions", title: "Functions",
  idea: "A function gives a name to a piece of work. Values go in as parameters and one result comes back with return.",
  notice: [
    "C, C++ and Java state the type of every input and of the result. Python doesn't have to.",
    "Order matters in C and C++ (declare before use). In Java, methods in a class can come in any order.",
    "Java calls them methods, because every one belongs to a class.",
    "Bash functions read inputs as $1 and $2, and hand back a result by printing it.",
    "In Rust, R and Mathematica the last value in a function is the result, with no return needed.",
    "In Fortran and MATLAB you name a result variable and give it a value.",
  ],
  cpp: String.raw`#include <iostream>
#include <string>

int area(int width, int height)
{
    return width * height;
}

std::string describe(int width, int height)
{
    int size = area(width, height);     // functions can use other functions
    if (size > 50) {
        return "large";
    }
    return "small";
}

int main()
{
    std::cout << area(3, 4) << '\n';
    std::cout << describe(3, 4) << ' ' << describe(10, 8) << '\n';
}`,
},
{
  id: "first-lists", title: "Lists & Arrays",
  idea: "Keep many values under one name, reach each by its position, and visit them all with a loop.",
  notice: [
    "The first position is 0 in Python, C, C++, Java, Bash and Rust, but 1 in Fortran, R, MATLAB and Mathematica.",
    "Python lists, C++ vectors and Java ArrayLists can grow. A C array has a fixed size and doesn't know how long it is.",
    "Fortran, R, MATLAB and Mathematica do math on a whole list at once: temps * 2 doubles every item.",
    "Going past the end raises an error in Python, Java, Rust and MATLAB. In C, and with [ ] in C++, nothing stops you: it's a silent bug.",
    "Bash arrays can grow too, but reading them needs braces and quotes: \"${xs[@]}\" means every item. The Bash version uses whole numbers.",
  ],
  cpp: String.raw`#include <iostream>
#include <vector>

int main()
{
    std::vector<double> temps{21.5, 23.0, 19.5};
    temps.push_back(24.0);

    std::cout << "first: " << temps.front() << " last: " << temps.back() << '\n';

    double sum = 0;
    for (double t : temps) {
        sum += t;
        if (t > 22) {
            std::cout << t << " is warm\n";
        }
    }
    std::cout << "average: " << sum / temps.size() << '\n';
}`,
},
{
  id: "first-project", title: "Project: Temperature Report",
  idea: "Combine everything so far: a list of readings, one function for each job, and a loop that prints the report.",
  notice: [
    "The structure is the same in every language. Once you can plan a program, a new language is mostly new spelling.",
    "The C version passes the array and its length separately. Python, C++ and Java pass one object that knows its size.",
    "Build it yourself in one language first, then try the others without looking.",
    "The Bash version uses whole-number readings, because Bash has no decimals.",
  ],
  cpp: String.raw`#include <iostream>
#include <string>
#include <vector>

double average(const std::vector<double>& values)   // const&: read it without copying
{
    double sum = 0;
    for (double v : values) {
        sum += v;
    }
    return sum / values.size();
}

std::string label(double temp)
{
    if (temp >= 25) {
        return "hot";
    }
    if (temp >= 20) {
        return "ok";
    }
    return "cold";
}

int main()
{
    std::vector<double> readings{18.5, 22.0, 26.5, 21.0};

    std::cout << "Temperature report\n";
    int number = 1;
    for (double temp : readings) {
        std::cout << number << ": " << temp << ' ' << label(temp) << '\n';
        number++;
    }
    std::cout << "average: " << average(readings) << '\n';
}`,
},
{
  id: "next-lookup", part: "Next steps", title: "Look Things Up by Name",
  idea: "A list finds things by position. A dictionary (also called a map) finds them by name.",
  notice: [
    "Python calls it a dict, Java and C++ a map, Rust a HashMap or BTreeMap, Mathematica an association. MATLAB has containers.Map, and R simply gives names to a vector.",
    "C and Fortran have none built in, so they search an array from the start. That's fine for a few hundred items.",
    "Python and R keep the order you added things in. TreeMap in Java, std::map in C++ and BTreeMap in Rust sort by name. Bash has no order at all, so its version pipes into sort.",
    "A missing name is an error in Python and MATLAB, null in Java, None in Rust, and empty text in Bash. With [ ], C++ quietly adds it with the value 0.",
  ],
  cpp: String.raw`#include <iostream>
#include <map>
#include <string>

int main()
{
    std::map<std::string, int> stock{{"led", 40}, {"cap", 12}, {"mcu", 3}};

    std::cout << "mcu: " << stock["mcu"] << '\n';
    stock["fan"] = 5;               // add a new one
    stock["led"] -= 5;              // change one

    if (stock.contains("relay")) {
        std::cout << "relay: " << stock["relay"] << '\n';
    } else {
        std::cout << "no relay\n";
    }

    for (const auto& [part, count] : stock) {
        std::cout << part << ' ' << count << '\n';
    }
    std::cout << "kinds of parts: " << stock.size() << '\n';
}`,
},
{
  id: "next-text", title: "Working with Text",
  idea: "Most data arrives as text. You trim it, split it, and turn the pieces into numbers.",
  notice: [
    "Trim, split, convert: the same three steps in every language.",
    "Python, Java, Rust and R never change text in place; you get new text back. In C and C++ you can edit the characters themselves.",
    "C, C++ and Fortran have no ready-made function for capitals or for trimming both ends in one step, so they need a short loop or helper.",
    "Bash does its cutting with symbols: %% cuts from the back, # from the front.",
    "Numbers inside text aren't numbers yet. Every language has its own converter: float, parseDouble, parse, strtod, str2double, as.numeric.",
  ],
  cpp: String.raw`#include <cctype>
#include <iostream>
#include <string>

int main()
{
    std::string raw = "  Temp=21.5  ";
    auto first = raw.find_first_not_of(' ');
    auto last = raw.find_last_not_of(' ');
    std::string clean = raw.substr(first, last - first + 1);
    std::cout << '[' << clean << "] has " << clean.size() << " characters\n";

    std::string big = clean;
    for (char& c : big) {           // char&: change the letter itself
        c = static_cast<char>(std::toupper(static_cast<unsigned char>(c)));
    }
    std::cout << big << '\n';

    auto cut = clean.find('=');
    if (cut != std::string::npos) { // npos means not found
        std::cout << "name: " << clean.substr(0, cut) << '\n';
        std::cout << "one more: " << std::stod(clean.substr(cut + 1)) + 1 << '\n';
        clean.replace(0, cut, "Temperature");
    }
    std::cout << clean << '\n';
}`,
},
{
  id: "next-files", title: "Read & Write Files",
  idea: "A file keeps data after the program ends. You open it, read or write, and close it.",
  notice: [
    "Opening a file for writing erases what was in it, in every language here. Adding to the end is a separate mode called append.",
    "Python's with, C++ and Rust close the file for you. In C, Fortran and MATLAB you must do it yourself.",
    "Java and Rust won't compile until you say what happens if the file work fails. C just gives you NULL and hopes you check.",
    "R and Mathematica read all the numbers in one line, with no loop.",
    "On this site each run gets its own temporary folder, so the files are gone afterwards.",
  ],
  cpp: String.raw`#include <fstream>
#include <iostream>

int main()
{
    {
        std::ofstream out{"temps.txt"};             // start a new file
        out << "21.5\n" << "23.0\n";
    }                                               // closed here
    {
        std::ofstream out{"temps.txt", std::ios::app};      // add to the end
        out << "19.5\n";
    }

    std::ifstream in{"temps.txt"};
    double value, total = 0;
    int count = 0;
    while (in >> value) {                           // stops at the end
        std::cout << "read " << value << '\n';
        total += value;
        count++;
    }
    std::cout << "lines: " << count << " sum: " << total << '\n';
}`,
},
{
  id: "next-errors", title: "When Things Go Wrong",
  idea: "Input is messy and files go missing. A good program notices, says so, and carries on where it can.",
  notice: [
    "Python, Java, C++, R and MATLAB jump to a handler when something fails: try and except or catch.",
    "C, Fortran and Bash report failure through a number or a special value. Nothing happens if you forget to look.",
    "Rust puts the possible failure in the type, so the compiler won't let you ignore it.",
    "Mathematica prints a message and carries on. R does the same for warnings.",
    "Whatever the language: handle the error you expect, and don't hide the rest.",
  ],
  cpp: String.raw`#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>

int main()
{
    for (std::string text : {"21.5", "n/a", "19"}) {
        try {
            double value = std::stod(text);
            std::cout << "ok: " << value << '\n';
        } catch (const std::invalid_argument&) {
            std::cout << "skipped: " << text << '\n';
        }
    }

    std::ifstream in{"missing.txt"};
    if (!in) {                      // opening a file doesn't throw
        std::cout << "there is no missing.txt\n";
    }

    std::cout << "still running\n";
}`,
},
{
  id: "next-types", title: "Your Own Types",
  idea: "Values that belong together go in one thing with named parts. Often the functions that use them go there too.",
  notice: [
    "Python, Java and C++ call it a class, C, C++, Rust and MATLAB a struct, Fortran a type.",
    "R and Mathematica use an ordinary list or association with named parts, plus functions that expect those parts.",
    "Python, Java, C++ and Rust attach functions to the type: oven.status(). In C you pass the struct in: status(&oven).",
    "Reaching a part is a dot nearly everywhere. Fortran uses %, R uses $, and C uses -> through a pointer.",
    "Bash has nothing like it. When a script needs records, that's a sign to switch to another language.",
  ],
  cpp: String.raw`#include <iostream>
#include <string>
#include <vector>

struct Sensor {
    std::string name;
    double temp;
    double limit;

    std::string status() const      // const: only looks
    {
        if (temp > limit) {
            return "HIGH";
        }
        return "ok";
    }
};

int main()
{
    std::vector<Sensor> sensors{{"kitchen", 21.5, 25}, {"oven", 180.0, 90}};

    for (const Sensor& s : sensors) {
        std::cout << s.name << ' ' << s.temp << ' ' << s.status() << '\n';
    }

    sensors[0].temp = 26.0;         // change one; the other stays the same
    std::cout << "kitchen is now " << sensors[0].status() << '\n';
}`,
},
{
  id: "next-sort", title: "Sort & Filter",
  idea: "To sort anything but plain numbers, you tell the language what to compare. To filter, you give it a test.",
  notice: [
    "What to compare is a small function: lambda in Python, -> in Java, |x| in Rust, [ ] in C++, # & in Mathematica.",
    "C wants a function that compares two items through pointers. Fortran has no built-in sort at all.",
    "R and MATLAB think in positions: order(x) in R, and the second result of sort in MATLAB, say which item goes first. You use that to rearrange a whole table.",
    "In Bash, sorting and filtering are separate programs joined with |.",
    "Some languages sort a copy (Python's sorted, R, MATLAB, Mathematica), others change the list itself (Java, C, C++, Rust).",
  ],
  cpp: String.raw`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Room {
    std::string name;
    int temp;
};

int main()
{
    std::vector<double> temps{21.5, 19.0, 26.5, 23.0};
    std::ranges::sort(temps);
    std::cout << "sorted:";
    for (double t : temps) {
        std::cout << ' ' << t;
    }
    std::ranges::reverse(temps);
    std::cout << "\nlargest first:";
    for (double t : temps) {
        std::cout << ' ' << t;
    }
    std::cout << '\n';

    std::vector<Room> rooms{{"kitchen", 21}, {"attic", 27}, {"cellar", 14}};
    std::ranges::sort(rooms, [](const Room& a, const Room& b) { return a.temp < b.temp; });
    for (const Room& r : rooms) {
        std::cout << r.name << ' ' << r.temp << '\n';
    }

    std::cout << "above 20:";
    for (const Room& r : rooms) {
        if (r.temp > 20) {
            std::cout << ' ' << r.name;
        }
    }
    std::cout << "\nhottest: " << rooms.back().name << '\n';    // last after sorting
}`,
},
{
  id: "next-project", title: "Project: Sensor Log",
  idea: "Everything from lessons 8 to 13 in one program: read a messy file, skip what's broken, group the rest and report it.",
  notice: [
    "Every version prints the same report. Compare how much work each language leaves to you.",
    "R and Bash (with awk) are short because grouping and averaging tables is what they were made for. C and Fortran are long because you build the lookup yourself.",
    "All of them say which line they skipped. Silently dropping data is how wrong reports get made.",
    "If you can write this in one language without looking, you're past the beginner stage.",
  ],
  cpp: String.raw`#include <format>
#include <fstream>
#include <iostream>
#include <map>
#include <stdexcept>
#include <string>
#include <vector>

double average(const std::vector<double>& values)
{
    double total = 0;
    for (double v : values) {
        total += v;
    }
    return total / values.size();
}

int main()
{
    {
        std::ofstream out{"log.txt"};
        out << "kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n";
    }

    std::map<std::string, std::vector<double>> rooms;
    std::ifstream in{"log.txt"};
    std::string line;
    int number = 0;
    while (std::getline(in, line)) {
        number++;
        auto cut = line.find(',');
        std::string text = line.substr(cut + 1);
        try {
            double temp = std::stod(text);
            rooms[line.substr(0, cut)].push_back(temp);
        } catch (const std::invalid_argument&) {
            std::cout << "line " << number << " skipped: " << text << '\n';
        }
    }

    for (const auto& [room, temps] : rooms) {
        double avg = average(temps);
        std::cout << std::format("{}: {:.1f} {} ({} readings)\n",
                                 room, avg, avg >= 25 ? "HIGH" : "ok", temps.size());
    }
}`,
},
];

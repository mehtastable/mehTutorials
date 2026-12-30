// The cross-language series: one idea per lesson, shown in every language.
// Code for every language except C++ comes from the guides' own lessons with the same id (lessons.js, generated).
// Here: the idea itself, what to notice, and the C++ version. To add a lesson, add it to each guide's
// 0-foundations.js with the same id, then add an item here and run tools/run_examples.py.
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
];

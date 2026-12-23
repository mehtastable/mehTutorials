// Foundations: seven short lessons, in order. They use C, because C++ builds on all of it;
// "C++ Basics" is the next step after lesson 7.
ENTRIES.push(
{
  id: "first-program", lesson: 1, lang: "c", title: "Your First Program", tags: ["start", "install", "printf", "gcc", "compile"],
  sum: "Write it, compile it, run it. These lessons use C; all of it carries over to C++.",
  steps: [
    "Get a compiler. macOS: xcode-select --install. Ubuntu/Debian: sudo apt install build-essential. Windows: use WSL, then the Ubuntu command.",
    "Save the code below as hello.c, compile with gcc -Wall hello.c -o hello, and run it with ./hello.",
    "Every program starts at main. The { } mark where it begins and ends.",
    "printf shows text. \\n moves to a new line. Every statement ends with a semicolon.",
  ],
  syn: [["#include <stdio.h>", "Makes printf available."], ["int main(void) { ... }", "Where the program starts."], ["printf(\"hi\\n\");", "Show text, then a new line."], ["return 0;", "Tell the system it went fine."], ["/* note */  // note", "Comments."]],
  code: String.raw`#include <stdio.h>

int main(void)
{
    /* My first program */
    printf("Hello!\n");
    printf("2 + 3 is %d\n", 2 + 3);
    return 0;
}`,
  task: "Print your name on one line and the result of 12 * 12 on the next.",
  solution: String.raw`#include <stdio.h>

int main(void)
{
    printf("Ada\n");
    printf("%d\n", 12 * 12);
    return 0;
}`,
  gotchas: ["Changes do nothing until you compile again.", "A missing semicolon is often reported on the line after it.", "Read the first error first. The rest are often caused by it."],
  docs: [["GCC: overall options", "https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html"], ["cppreference: main function (C)", "https://en.cppreference.com/w/c/language/main_function"]], ref: [["c-program", "Compile & Run a C Program"]],
},
{
  id: "first-variables", lesson: 2, lang: "c", title: "Variables & Math", tags: ["int", "double", "scanf", "beginner"],
  sum: "Give values a type and a name.",
  steps: [
    "You must say what a variable holds: int for whole numbers, double for decimals, char for one character.",
    "In printf, %d stands for an int and %f for a double. %.2f shows two decimals.",
    "Dividing two ints drops the decimals: 7 / 2 is 3. Write 7 / 2.0 to get 3.5.",
    "scanf reads input. It needs & in front of the variable so it can store the value there.",
  ],
  syn: [["int count = 4;", "Whole number."], ["double price = 2.5;", "Decimal number."], ["count = count + 1;  or  count++;", "Change it."], ["%d  %f  %.2f  %c  %s", "int, double, 2 decimals, character, text."], ["scanf(\"%d\", &age);", "Read a whole number."]],
  code: String.raw`#include <stdio.h>

int main(void)
{
    int count = 4;
    double price = 2.50;
    double total = count * price;

    printf("%d sensors cost %.2f dollars\n", count, total);

    count++;                            /* one more */
    printf("now there are %d\n", count);

    printf("7 / 2 = %d\n", 7 / 2);
    printf("7 / 2.0 = %.1f\n", 7 / 2.0);
    return 0;
}`,
  task: "Store a temperature in Celsius (say 25), convert it with F = C * 9 / 5 + 32, and print both.",
  solution: String.raw`#include <stdio.h>

int main(void)
{
    double celsius = 25;
    double fahrenheit = celsius * 9 / 5 + 32;
    printf("%.1f C is %.1f F\n", celsius, fahrenheit);
    return 0;
}`,
  gotchas: ["A variable you haven't given a value holds garbage. Set it when you create it.", "A wrong printf code, such as %d for a double, prints nonsense. -Wall warns you."],
  docs: [["cppreference: arithmetic types (C)", "https://en.cppreference.com/w/c/language/arithmetic_types"], ["cppreference: printf", "https://en.cppreference.com/w/c/io/fprintf"]], ref: [["c-types-printf", "Types, printf & scanf"]],
},
{
  id: "first-decisions", lesson: 3, lang: "c", title: "Decisions with if", tags: ["if", "else", "comparison", "beginner"],
  sum: "Run different code depending on a condition.",
  steps: [
    "The condition goes in parentheses, and the code it controls goes in { }.",
    "else if adds another condition. else catches everything left over. Only the first match runs.",
    "&& means and, || means or, ! means not.",
    "0 counts as false and any other number as true.",
  ],
  syn: [["if (x > 10) { ... }", "Run the block when true."], ["else if (x > 5) { ... }", "Otherwise, if this is true."], ["else { ... }", "Otherwise."], ["== != < <= > >=", "Compare."], ["if (a > 0 && b > 0)", "Both must be true."]],
  code: String.raw`#include <stdbool.h>
#include <stdio.h>

int main(void)
{
    int temp = 28;

    if (temp > 30) {
        printf("hot\n");
    } else if (temp > 20) {
        printf("comfortable\n");
    } else {
        printf("cold\n");
    }

    bool door_open = true;
    if (temp > 25 && door_open) {
        printf("close the door\n");
    }
    return 0;
}`,
  task: "Given a score, print A for 90 and up, B for 80 and up, and otherwise 'keep going'. Try 85.",
  solution: String.raw`#include <stdio.h>

int main(void)
{
    int score = 85;

    if (score >= 90) {
        printf("A\n");
    } else if (score >= 80) {
        printf("B\n");
    } else {
        printf("keep going\n");
    }
    return 0;
}`,
  gotchas: ["if (x = 5) stores 5 in x and is always true. Use == to compare. -Wall warns about it.", "Always write the { }, even for one line. It prevents mistakes when you add a second."],
  docs: [["cppreference: if statement (C)", "https://en.cppreference.com/w/c/language/if"]],
},
{
  id: "first-loops", lesson: 4, lang: "c", title: "Loops", tags: ["for", "while", "repeat", "beginner"],
  sum: "Repeat work without copying code.",
  steps: [
    "for (int i = 0; i < 3; i++) has three parts: start, keep-going condition, and step.",
    "Counting usually starts at 0 and stops before the limit, so i < 3 gives 0, 1, 2.",
    "while repeats as long as its condition is true. Something inside must eventually make it false.",
    "To add things up, set a total to 0 before the loop and add to it inside.",
  ],
  syn: [["for (int i = 0; i < 5; i++)", "0, 1, 2, 3, 4."], ["for (int i = 1; i <= 5; i++)", "1, 2, 3, 4, 5."], ["while (x > 0)", "Repeat while true."], ["total += n;", "Add to a running total."], ["break;", "Leave the loop now."]],
  code: String.raw`#include <stdio.h>

int main(void)
{
    for (int i = 0; i < 3; i++) {
        printf("step %d\n", i);
    }

    int total = 0;
    for (int n = 1; n <= 5; n++) {
        total += n;
    }
    printf("1 + 2 + 3 + 4 + 5 = %d\n", total);

    int countdown = 3;
    while (countdown > 0) {
        printf("%d\n", countdown);
        countdown--;
    }
    printf("go\n");
    return 0;
}`,
  task: "Print the 7 times table from 7 x 1 to 7 x 5.",
  solution: String.raw`#include <stdio.h>

int main(void)
{
    for (int n = 1; n <= 5; n++) {
        printf("7 x %d = %d\n", n, 7 * n);
    }
    return 0;
}`,
  gotchas: ["for (...); with a semicolon right after it repeats nothing.", "If a loop never ends, press Ctrl+C to stop the program."],
  docs: [["cppreference: for loop (C)", "https://en.cppreference.com/w/c/language/for"], ["cppreference: while loop (C)", "https://en.cppreference.com/w/c/language/while"]],
},
{
  id: "first-functions", lesson: 5, lang: "c", title: "Functions", tags: ["return", "parameter", "void", "beginner"],
  sum: "Name a piece of work so you can reuse it.",
  steps: [
    "The first word is the type of the result: int area(int w, int h) gives back an int. void means no result.",
    "return hands the value back and ends the function.",
    "Functions get copies of their inputs. Changing an input inside doesn't change the caller's variable.",
    "Write a function above the place that calls it.",
  ],
  syn: [["int area(int w, int h) { ... }", "Two int inputs, int result."], ["return w * h;", "Give back a result."], ["int a = area(3, 4);", "Call it and keep the result."], ["void greet(void) { ... }", "No inputs, no result."]],
  code: String.raw`#include <stdio.h>

int area(int width, int height)
{
    return width * height;
}

void describe(int width, int height)
{
    int size = area(width, height);     /* functions can use other functions */
    if (size > 50) {
        printf("%d is large\n", size);
    } else {
        printf("%d is small\n", size);
    }
}

int main(void)
{
    printf("%d\n", area(3, 4));
    describe(3, 4);
    describe(10, 8);
    return 0;
}`,
  task: "Write is_even(n) that returns true or false. Hint: n % 2 is the remainder after dividing by 2.",
  solution: String.raw`#include <stdbool.h>
#include <stdio.h>

bool is_even(int n)
{
    return n % 2 == 0;
}

int main(void)
{
    printf("%d %d\n", is_even(10), is_even(7));   /* 1 is true, 0 is false */
    return 0;
}`,
  gotchas: ["printf shows a value; return gives it to your program.", "If a function promises a result, every path must return one. -Wall warns when it doesn't."],
  docs: [["cppreference: functions (C)", "https://en.cppreference.com/w/c/language/functions"]], ref: [["c-pointers", "Pointers & Arrays"]],
},
{
  id: "first-lists", lesson: 6, lang: "c", title: "Arrays", tags: ["array", "index", "sizeof", "beginner"],
  sum: "Keep many values of the same type under one name.",
  steps: [
    "double temps[4] holds exactly four values. The size can't change.",
    "Positions start at 0, so four items are at 0, 1, 2 and 3.",
    "An array doesn't know its own length, so keep it in a variable and pass it to functions.",
    "C doesn't stop you from going past the end. That's a bug you have to avoid yourself.",
  ],
  syn: [["int a[3] = {3, 5, 8};", "Create."], ["a[0], a[2]", "First and last of three."], ["a[1] = 6;", "Change one."], ["for (int i = 0; i < n; i++)", "Visit each position."], ["double average(double v[], int n)", "Pass an array and its length."]],
  code: String.raw`#include <stdio.h>

double average(const double values[], int count)
{
    double sum = 0;
    for (int i = 0; i < count; i++) {
        sum += values[i];
    }
    return sum / count;
}

int main(void)
{
    double temps[4] = {21.5, 23.0, 19.5, 24.0};
    int count = 4;

    printf("first: %.1f last: %.1f\n", temps[0], temps[count - 1]);

    for (int i = 0; i < count; i++) {
        if (temps[i] > 22) {
            printf("%.1f is warm\n", temps[i]);
        }
    }
    printf("average: %.1f\n", average(temps, count));
    return 0;
}`,
  task: "Find the largest number in {4, 9, 2, 7} with a loop.",
  solution: String.raw`#include <stdio.h>

int main(void)
{
    int numbers[4] = {4, 9, 2, 7};
    int largest = numbers[0];

    for (int i = 1; i < 4; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }
    printf("%d\n", largest);
    return 0;
}`,
  gotchas: ["i <= count goes one step too far. Use i < count.", "In C++, std::vector is a list that can grow and knows its own size."],
  docs: [["cppreference: array declaration (C)", "https://en.cppreference.com/w/c/language/array"]], ref: [["c-pointers", "Pointers & Arrays"], ["vector-array", "vector, array & span"]],
},
{
  id: "first-project", lesson: 7, lang: "c", title: "Project: Temperature Report", tags: ["project", "practice", "beginner"],
  sum: "Put lessons 1 to 6 together in one small program. Then choose: more C, or on to C++.",
  steps: [
    "Break the problem down: average the readings, label each one, print a report.",
    "Write one function for each job, then a short main that uses them.",
    "Build it a piece at a time, and compile and run after every step.",
    "Next: Pointers & Arrays if you're heading for microcontrollers, or C++ Basics for larger programs.",
  ],
  code: String.raw`#include <stdio.h>

double average(const double values[], int count)
{
    double sum = 0;
    for (int i = 0; i < count; i++) {
        sum += values[i];
    }
    return sum / count;
}

const char *label(double temp)          /* returns text */
{
    if (temp >= 25) {
        return "hot";
    }
    if (temp >= 20) {
        return "ok";
    }
    return "cold";
}

int main(void)
{
    double readings[4] = {18.5, 22.0, 26.5, 21.0};
    int count = 4;

    printf("Temperature report\n");
    for (int i = 0; i < count; i++) {
        printf("%d: %.1f %s\n", i + 1, readings[i], label(readings[i]));
    }
    printf("average: %.1f\n", average(readings, count));
    return 0;
}`,
  task: "Add a function count_hot that returns how many readings are 25 or more, and print the result.",
  solution: String.raw`#include <stdio.h>

int count_hot(const double values[], int count)
{
    int hot = 0;
    for (int i = 0; i < count; i++) {
        if (values[i] >= 25) {
            hot++;
        }
    }
    return hot;
}

int main(void)
{
    double readings[4] = {18.5, 22.0, 26.5, 21.0};
    printf("hot readings: %d\n", count_hot(readings, 4));
    return 0;
}`,
  gotchas: ["If count is 0, average divides by zero. Real programs check first."],
  docs: [["cppreference: C language", "https://en.cppreference.com/w/c/language"]], ref: [["c-pointers", "Pointers & Arrays"], ["c-strings", "C Strings"], ["cpp-basics", "C++ Basics: I/O, auto & Loops"]],
});

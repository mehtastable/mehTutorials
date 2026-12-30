// Next steps: lessons 8 to 14, in C. The C++ versions are in series.js.
ENTRIES.push(
{
  id: "next-lookup", lesson: 8, part: "Next steps", lang: "c", title: "Look Things Up by Name", tags: ["lookup", "search", "strcmp", "array", "map"],
  sum: "C has no dictionary built in, so keep names and values in arrays and search them.",
  steps: [
    "Use two arrays that belong together: names[0] goes with counts[0], names[1] with counts[1], and so on.",
    "const char *names[] is an array of texts.",
    "Compare text with strcmp(a, b) == 0. a == b only checks whether they're in the same place in memory.",
    "Let the search function return the position, or -1 when it isn't there.",
    "For a few hundred items this is fast enough. C++ has std::map, which does it for you.",
  ],
  syn: [["#include <string.h>", "Needed for strcmp."], ["strcmp(a, b) == 0", "Same text?"], ["const char *names[] = {\"led\", \"cap\"};", "An array of texts."], ["return -1;", "The usual way to say not found."]],
  code: String.raw`#include <stdio.h>
#include <string.h>

/* Position of name in the list, or -1 */
int find(const char *names[], int n, const char *name)
{
    for (int i = 0; i < n; i++) {
        if (strcmp(names[i], name) == 0) {
            return i;
        }
    }
    return -1;
}

int main(void)
{
    const char *names[10] = {"led", "cap", "mcu"};   /* room for 10 */
    int counts[10] = {40, 12, 3};
    int n = 3;                                       /* used so far */

    printf("mcu: %d\n", counts[find(names, n, "mcu")]);

    names[n] = "fan";                                /* add a new one */
    counts[n] = 5;
    n++;
    counts[find(names, n, "led")] -= 5;              /* change one */

    if (find(names, n, "relay") == -1) {
        printf("no relay\n");
    }

    for (int i = 0; i < n; i++) {
        printf("%s %d\n", names[i], counts[i]);
    }
    printf("kinds of parts: %d\n", n);
    return 0;
}`,
  task: "Count how many times each letter appears in the word banana, and print each letter with its count.",
  solution: String.raw`#include <stdio.h>

int main(void)
{
    const char *word = "banana";
    int counts[26] = {0};               /* one counter per letter, a to z */

    for (int i = 0; word[i] != '\0'; i++) {
        counts[word[i] - 'a']++;        /* 'b' - 'a' is 1 */
    }
    for (int i = 0; i < 26; i++) {
        if (counts[i] > 0) {
            printf("%c %d\n", 'a' + i, counts[i]);
        }
    }
    return 0;
}`,
  gotchas: ["Using -1 as a position reads memory outside the array. Check the result unless you're sure it's there.", "Nothing stops you from adding an 11th item to an array of 10. Check n first.", "Changing the order of one array but not the other mixes up the pairs. Lesson 12 fixes that with a struct."],
  docs: [["strcmp", "https://en.cppreference.com/w/c/string/byte/strcmp"], ["Learn-C.org: free lessons", "https://www.learn-c.org/"]], ref: [["c-strings", "C Strings"], ["maps-sets", "map, unordered_map & set"]],
},
{
  id: "next-text", lesson: 9, lang: "c", title: "Working with Text", tags: ["string", "strlen", "strchr", "toupper", "strtod"],
  sum: "Text in C is an array of characters ending in a zero. You take it apart yourself.",
  steps: [
    "char text[] = \"hi\"; is an array of 3: h, i, and the character '\\0' that marks the end.",
    "strlen counts the characters before that end mark.",
    "strchr(text, '=') finds a character and gives a pointer to it, or NULL if it isn't there.",
    "Writing '\\0' over a character cuts the text there. That's how you split it in two.",
    "strtod turns text into a decimal number.",
  ],
  syn: [["strlen(s)", "Number of characters."], ["strchr(s, '=')", "Pointer to the first =, or NULL."], ["strstr(s, \"ab\")", "Find a longer piece."], ["toupper(c), tolower(c)", "One character, from <ctype.h>."], ["isspace(c), isdigit(c)", "What kind of character is it?"], ["strtod(s, NULL)", "Text to a decimal, from <stdlib.h>."], ["snprintf(buf, sizeof buf, \"%s-%s\", a, b)", "Build text safely."]],
  code: String.raw`#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void)
{
    char raw[] = "  Temp=21.5  ";

    char *clean = raw;
    while (isspace((unsigned char)*clean)) {     /* skip spaces at the start */
        clean++;
    }
    size_t len = strlen(clean);
    while (len > 0 && isspace((unsigned char)clean[len - 1])) {
        len--;
    }
    clean[len] = '\0';                           /* cut off the ones at the end */
    printf("[%s] has %zu characters\n", clean, strlen(clean));

    for (size_t i = 0; i < len; i++) {
        putchar(toupper((unsigned char)clean[i]));
    }
    putchar('\n');

    char *equals = strchr(clean, '=');
    if (equals != NULL) {
        *equals = '\0';                          /* split into two texts */
        printf("name: %s\n", clean);
        printf("one more: %.1f\n", strtod(equals + 1, NULL) + 1);
    }

    char joined[40];
    snprintf(joined, sizeof joined, "%s-%s-%s", "red", "green", "blue");
    printf("%s\n", joined);
    return 0;
}`,
  task: "From the text 'ada lovelace', print the initials in capitals: AL.",
  solution: String.raw`#include <ctype.h>
#include <stdio.h>

int main(void)
{
    const char *name = "ada lovelace";

    for (int i = 0; name[i] != '\0'; i++) {
        /* a letter at the start, or right after a space */
        if (name[i] != ' ' && (i == 0 || name[i - 1] == ' ')) {
            putchar(toupper((unsigned char)name[i]));
        }
    }
    putchar('\n');
    return 0;
}`,
  gotchas: ["char *s = \"hi\"; can't be changed; trying to usually crashes. Use char s[] = \"hi\"; for text you'll edit.", "Avoid strcpy and strcat: they don't check for room. snprintf does.", "'a' is one character, \"a\" is text. They aren't interchangeable."],
  docs: [["C string functions", "https://en.cppreference.com/w/c/string/byte"], ["snprintf", "https://en.cppreference.com/w/c/io/fprintf"]], ref: [["c-strings", "C Strings"], ["c-pointers", "Pointers & Arrays"], ["cpp-strings", "std::string & string_view"]],
},
{
  id: "next-files", lesson: 10, lang: "c", title: "Read & Write Files", tags: ["fopen", "fclose", "fgets", "fprintf", "append"],
  sum: "Keep data after your program ends, and read data that something else saved.",
  steps: [
    "fopen(name, \"w\") opens a file for writing. If it already exists, its old contents are erased.",
    "\"a\" adds to the end, and \"r\" reads.",
    "fopen gives NULL when it fails. Check that every time; perror prints the reason.",
    "fprintf writes like printf, but into the file.",
    "fgets reads one line into an array and gives NULL at the end of the file. fclose when you're done.",
  ],
  syn: [["FILE *f = fopen(\"a.txt\", \"w\");", "Write, replacing the file."], ["if (f == NULL) { perror(\"a.txt\"); }", "Did it work?"], ["fprintf(f, \"%d\\n\", n);", "Write."], ["while (fgets(line, sizeof line, f))", "Read line by line."], ["fclose(f);", "Finish. Without it, data can get lost."]],
  code: String.raw`#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    FILE *f = fopen("temps.txt", "w");      /* w: start a new file */
    if (f == NULL) {
        perror("temps.txt");
        return 1;
    }
    fprintf(f, "21.5\n");
    fprintf(f, "23.0\n");
    fclose(f);

    f = fopen("temps.txt", "a");            /* a: add to the end */
    if (f == NULL) {
        perror("temps.txt");
        return 1;
    }
    fprintf(f, "19.5\n");
    fclose(f);

    f = fopen("temps.txt", "r");
    if (f == NULL) {
        perror("temps.txt");
        return 1;
    }
    char line[80];
    double total = 0;
    int count = 0;
    while (fgets(line, sizeof line, f)) {
        double value = strtod(line, NULL);
        printf("read %.1f\n", value);
        total += value;
        count++;
    }
    fclose(f);
    printf("lines: %d sum: %.1f\n", count, total);
    return 0;
}`,
  task: "Write the numbers 4, 9, 2, 7 and 5 to a file, one per line. Then read the file and print how many lines it has and the largest number.",
  solution: String.raw`#include <stdio.h>

int main(void)
{
    int numbers[] = {4, 9, 2, 7, 5};

    FILE *f = fopen("numbers.txt", "w");
    if (f == NULL) {
        perror("numbers.txt");
        return 1;
    }
    for (int i = 0; i < 5; i++) {
        fprintf(f, "%d\n", numbers[i]);
    }
    fclose(f);

    f = fopen("numbers.txt", "r");
    if (f == NULL) {
        perror("numbers.txt");
        return 1;
    }
    int n, lines = 0, largest = 0;
    while (fscanf(f, "%d", &n) == 1) {      /* 1 means it read one number */
        if (lines == 0 || n > largest) {
            largest = n;
        }
        lines++;
    }
    fclose(f);
    printf("lines: %d\nlargest: %d\n", lines, largest);
    return 0;
}`,
  gotchas: ["\"w\" erases an existing file the moment it opens.", "Don't write while (!feof(f)). It notices the end one line too late.", "A line longer than your array arrives in pieces. Make the array generous."],
  docs: [["fopen", "https://en.cppreference.com/w/c/io/fopen"], ["fgets", "https://en.cppreference.com/w/c/io/fgets"]], ref: [["c-files", "File I/O & Error Codes"], ["cpp-files", "Files, Paths & Time"]],
},
{
  id: "next-errors", lesson: 11, lang: "c", title: "When Things Go Wrong", tags: ["error", "return code", "strtod", "errno", "stderr"],
  sum: "C doesn't stop you when something fails. Functions report it in their result, and you have to check.",
  steps: [
    "Many functions return a special value on failure: NULL, -1, or 0. Read their documentation for which.",
    "strtod also tells you where it stopped reading. If that isn't the end of the text, the text wasn't a clean number.",
    "In your own functions, return true or false for success and hand the answer back through a pointer.",
    "double *out means the function gets the address of your variable, so it can fill it in. Pass it as &value.",
    "main returning 0 means success. Anything else tells the terminal that it failed.",
  ],
  syn: [["char *end; strtod(text, &end)", "end points to where it stopped."], ["*end == '\\0'", "It read the whole text."], ["bool f(int in, int *out)", "Success as the result, answer in out."], ["strerror(errno)", "The reason as text, from <string.h> and <errno.h>."], ["fprintf(stderr, \"...\")", "Print to the error output."], ["return 1;", "In main: the program failed."]],
  code: String.raw`#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

/* Put the number in *out and return true, or return false */
bool parse(const char *text, double *out)
{
    char *end;
    *out = strtod(text, &end);
    return end != text && *end == '\0';     /* read something, and all of it */
}

int main(void)
{
    const char *texts[] = {"21.5", "n/a", "19"};

    for (int i = 0; i < 3; i++) {
        double value;
        if (parse(texts[i], &value)) {
            printf("ok: %.1f\n", value);
        } else {
            printf("skipped: %s\n", texts[i]);
        }
    }

    FILE *f = fopen("missing.txt", "r");
    if (f == NULL) {
        printf("there is no missing.txt\n");
    } else {
        fclose(f);
    }

    printf("still running\n");
    return 0;
}`,
  task: "Write safe_divide(a, b) that prints the result, or 'can't divide by zero' when b is 0. Try it with 10 and 4, then with 1 and 0.",
  solution: String.raw`#include <stdio.h>

void safe_divide(double a, double b)
{
    if (b == 0) {
        printf("can't divide by zero\n");
        return;
    }
    printf("%.1f\n", a / b);
}

int main(void)
{
    safe_divide(10, 4);
    safe_divide(1, 0);
    return 0;
}`,
  gotchas: ["atof(\"n/a\") quietly gives 0, so you can't tell a bad number from a real zero. Use strtod.", "Dividing whole numbers by zero usually crashes the program. Dividing decimals gives inf.", "Segmentation fault means you used memory that isn't yours, often a NULL you didn't check. Compile with -fsanitize=address to see where."],
  docs: [["strtod", "https://en.cppreference.com/w/c/string/byte/strtof"], ["errno", "https://en.cppreference.com/w/c/error/errno"]], ref: [["c-files", "File I/O & Error Codes"], ["sanitizers-gdb", "Sanitizers, gdb & Debugging"], ["exceptions-expected", "Exceptions & std::expected"]],
},
{
  id: "next-types", lesson: 12, lang: "c", title: "Structs", tags: ["struct", "typedef", "pointer", "arrow", "field"],
  sum: "Keep data that belongs together in one variable.",
  steps: [
    "typedef struct { ... } Sensor; makes a new type called Sensor. The parts inside are its fields.",
    "Sensor oven = {\"oven\", 180.0, 90}; makes one and fills the fields in order.",
    "Use a dot to reach a field: oven.temp.",
    "A function gets a copy of a struct. To let it change the original, or to avoid copying, pass a pointer: &oven.",
    "Through a pointer, write -> instead of a dot: s->temp.",
  ],
  syn: [["typedef struct { int x, y; } Point;", "Define a type."], ["Point p = {1, 2};", "Make one, in order."], ["Point p = {.x = 1, .y = 2};", "Make one, by name."], ["p.x", "Read or change a field."], ["Point *q = &p; q->x", "The same, through a pointer."], ["Point list[10];", "An array of them."]],
  code: String.raw`#include <stdio.h>

typedef struct {
    const char *name;
    double temp;
    double limit;
} Sensor;

const char *status(const Sensor *s)     /* const: this function only looks */
{
    if (s->temp > s->limit) {
        return "HIGH";
    }
    return "ok";
}

int main(void)
{
    Sensor sensors[] = {
        {"kitchen", 21.5, 25},
        {"oven", 180.0, 90},
    };

    for (int i = 0; i < 2; i++) {
        printf("%s %.1f %s\n", sensors[i].name, sensors[i].temp, status(&sensors[i]));
    }

    sensors[0].temp = 26.0;             /* change one; the other stays the same */
    printf("kitchen is now %s\n", status(&sensors[0]));
    return 0;
}`,
  task: "Make a type for a rectangle with a width and a height, and a function or method that gives its area. Print the area of a 3 by 4 rectangle.",
  solution: String.raw`#include <stdio.h>

typedef struct {
    int width;
    int height;
} Rectangle;

int area(Rectangle r)
{
    return r.width * r.height;
}

int main(void)
{
    Rectangle r = {3, 4};
    printf("%d\n", area(r));
    return 0;
}`,
  gotchas: ["You can't compare two structs with ==. Compare their fields.", "Don't forget the semicolon after the closing } of a struct.", "In C++, a struct can have its own functions, and class is nearly the same thing."],
  docs: [["Struct declaration", "https://en.cppreference.com/w/c/language/struct"], ["Learn-C.org: structures", "https://www.learn-c.org/en/Structures"]], ref: [["c-structs", "Structs, Enums & Unions"], ["classes-raii", "Classes & RAII"]],
},
{
  id: "next-sort", lesson: 13, lang: "c", title: "Sort & Filter", tags: ["qsort", "compare", "filter", "function pointer"],
  sum: "Put things in order, pick the ones you want, and find the biggest.",
  steps: [
    "qsort sorts any array. You tell it the array, how many items, the size of one item, and how to compare two.",
    "Your compare function gets pointers to two items. It returns a negative number if the first goes first, positive if the second does, and 0 if they're equal.",
    "The pointers arrive as const void *, which means a pointer to anything. Turn them into the real type first.",
    "To sort the other way, swap the two.",
    "Filtering is a loop with an if. There's no shortcut for it.",
  ],
  syn: [["qsort(a, n, sizeof a[0], compare);", "Sort an array of n items."], ["int compare(const void *a, const void *b)", "What a compare function looks like."], ["const Room *x = a;", "Turn the pointer into the real type."], ["(x > y) - (x < y)", "Gives 1, 0 or -1."]],
  code: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct {
    const char *name;
    int temp;
} Room;

int by_value(const void *a, const void *b)
{
    double x = *(const double *)a, y = *(const double *)b;
    return (x > y) - (x < y);
}

int by_temp(const void *a, const void *b)
{
    const Room *x = a, *y = b;
    return (x->temp > y->temp) - (x->temp < y->temp);
}

int main(void)
{
    double temps[] = {21.5, 19.0, 26.5, 23.0};
    qsort(temps, 4, sizeof temps[0], by_value);
    printf("sorted:");
    for (int i = 0; i < 4; i++) {
        printf(" %.1f", temps[i]);
    }
    printf("\nlargest first:");
    for (int i = 3; i >= 0; i--) {              /* walk it backwards */
        printf(" %.1f", temps[i]);
    }
    printf("\n");

    Room rooms[] = {{"kitchen", 21}, {"attic", 27}, {"cellar", 14}};
    qsort(rooms, 3, sizeof rooms[0], by_temp);
    for (int i = 0; i < 3; i++) {
        printf("%s %d\n", rooms[i].name, rooms[i].temp);
    }

    printf("above 20:");
    for (int i = 0; i < 3; i++) {
        if (rooms[i].temp > 20) {
            printf(" %s", rooms[i].name);
        }
    }
    printf("\nhottest: %s\n", rooms[2].name);    /* last after sorting */
    return 0;
}`,
  task: "Sort the words pear, fig, banana and melon by length, shortest first, and print them.",
  solution: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int by_length(const void *a, const void *b)
{
    const char *x = *(const char *const *)a;    /* a points to a text pointer */
    const char *y = *(const char *const *)b;
    size_t m = strlen(x), n = strlen(y);
    return (m > n) - (m < n);
}

int main(void)
{
    const char *words[] = {"pear", "fig", "banana", "melon"};
    qsort(words, 4, sizeof words[0], by_length);
    for (int i = 0; i < 4; i++) {
        printf("%s\n", words[i]);
    }
    return 0;
}`,
  gotchas: ["return x - y looks shorter but goes wrong with very large numbers, and cuts decimals off.", "Items that compare equal can end up in either order.", "In C++, std::ranges::sort(v) does this without the pointers."],
  docs: [["qsort", "https://en.cppreference.com/w/c/algorithm/qsort"]], ref: [["function-pointers", "Function Pointers & qsort"], ["algorithms", "Algorithms & Ranges"]],
},
{
  id: "next-project", lesson: 14, lang: "c", title: "Project: Sensor Log", tags: ["project", "practice", "csv", "report"],
  sum: "Read a messy log file, skip the bad lines, and report an average for each room.",
  steps: [
    "make_log only makes a file to work on. In real life the file already exists.",
    "Read it line by line and split each line at the comma.",
    "Turn the second part into a number. If that fails, say so and go on to the next line.",
    "Keep a total and a count for each room in an array of structs. find_room adds a room the first time it appears.",
    "At the end, sort the rooms by name and print each average.",
  ],
  code: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_ROOMS 20

typedef struct {
    char name[32];
    double total;
    int count;
} Room;

int make_log(const char *path)
{
    FILE *f = fopen(path, "w");
    if (f == NULL) {
        return 0;
    }
    fputs("kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n", f);
    fclose(f);
    return 1;
}

/* The room with this name. Adds it if it's new; NULL if the list is full. */
Room *find_room(Room rooms[], int *n, const char *name)
{
    for (int i = 0; i < *n; i++) {
        if (strcmp(rooms[i].name, name) == 0) {
            return &rooms[i];
        }
    }
    if (*n == MAX_ROOMS) {
        return NULL;
    }
    Room *r = &rooms[(*n)++];
    snprintf(r->name, sizeof r->name, "%s", name);
    return r;
}

int by_name(const void *a, const void *b)
{
    return strcmp(((const Room *)a)->name, ((const Room *)b)->name);
}

int main(void)
{
    if (!make_log("log.txt")) {
        perror("log.txt");
        return 1;
    }
    FILE *f = fopen("log.txt", "r");
    if (f == NULL) {
        perror("log.txt");
        return 1;
    }

    Room rooms[MAX_ROOMS] = {0};
    int n = 0, number = 0;
    char line[100];
    while (fgets(line, sizeof line, f)) {
        number++;
        line[strcspn(line, "\n")] = '\0';           /* remove the line break */
        char *comma = strchr(line, ',');
        if (comma == NULL) {
            continue;
        }
        *comma = '\0';
        const char *text = comma + 1;
        char *end;
        double temp = strtod(text, &end);
        if (end == text || *end != '\0') {
            printf("line %d skipped: %s\n", number, text);
            continue;                               /* go on to the next line */
        }
        Room *r = find_room(rooms, &n, line);
        if (r != NULL) {
            r->total += temp;
            r->count++;
        }
    }
    fclose(f);

    qsort(rooms, (size_t)n, sizeof rooms[0], by_name);
    for (int i = 0; i < n; i++) {
        double average = rooms[i].total / rooms[i].count;
        printf("%s: %.1f %s (%d readings)\n", rooms[i].name, average,
               average >= 25 ? "HIGH" : "ok", rooms[i].count);
    }
    return 0;
}`,
  task: "From the same log, print only the highest reading and the room it came from. Skip the bad line.",
  solution: String.raw`#include <stdio.h>
#include <string.h>

int main(void)
{
    FILE *f = fopen("log.txt", "w");
    if (f == NULL) {
        perror("log.txt");
        return 1;
    }
    fputs("kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n", f);
    fclose(f);

    f = fopen("log.txt", "r");
    if (f == NULL) {
        perror("log.txt");
        return 1;
    }
    char line[100], room[32], best_room[32] = "";
    double temp, best_temp = 0;
    while (fgets(line, sizeof line, f)) {
        /* up to 31 characters that aren't a comma, then a comma, then a number */
        if (sscanf(line, "%31[^,],%lf", room, &temp) != 2) {
            continue;
        }
        if (best_room[0] == '\0' || temp > best_temp) {
            strcpy(best_room, room);        /* same size, so it fits */
            best_temp = temp;
        }
    }
    fclose(f);
    printf("highest: %.1f in the %s\n", best_temp, best_room);
    return 0;
}`,
  gotchas: ["Every array here has a fixed size. Growing them needs malloc and realloc, the next big topic in C.", "text points into line, which the next fgets overwrites. That's why find_room copies the name."],
  docs: [["sscanf", "https://en.cppreference.com/w/c/io/fscanf"], ["Dynamic memory", "https://en.cppreference.com/w/c/memory"]], ref: [["c-memory", "Dynamic Memory"], ["c-structs", "Structs, Enums & Unions"], ["c-files", "File I/O & Error Codes"]],
});

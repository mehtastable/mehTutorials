// C (C17). Code uses String.raw, so write \n exactly as C needs it.
ENTRIES.push(
{
  id: "c-program", title: "Compile & Run a C Program", cat: "C basics", lang: "c",
  tags: ["gcc", "clang", "main", "header", "include", "warnings"],
  sum: "Every program starts at main. Headers declare what exists, .c files define it, and the linker joins them.",
  syn: [
    ["gcc -std=c17 -Wall -Wextra -g main.c -o app", "Compile with warnings and debug info."],
    ["./app; echo $?", "Run; show the exit code."],
    ["gcc main.c util.c -o app -lm", "Several files; -lm links the math library."],
    ["#include <stdio.h>", "System header."],
    ["#include \"util.h\"", "Your own header."],
    ["int main(int argc, char *argv[])", "argv[0] is the program name."],
    ["static int helper(void)", "Visible only in this .c file."],
    ["#ifndef UTIL_H ... #endif", "Include guard for a header."],
  ],
  code: String.raw`#include <stdio.h>
#include <stdlib.h>

/* Declaration (prototype): usually lives in a header */
static double average(const int *values, int count);

int main(int argc, char *argv[])
{
    (void)argv;                       /* unused here; silences the warning */
    int readings[] = {12, 15, 11, 18};
    int count = sizeof readings / sizeof readings[0];

    printf("arguments: %d\n", argc - 1);
    printf("average of %d readings: %.2f\n", count, average(readings, count));
    return EXIT_SUCCESS;              /* 0 means success to the shell */
}

static double average(const int *values, int count)
{
    double sum = 0;
    for (int i = 0; i < count; i++)
        sum += values[i];
    return count > 0 ? sum / count : 0;
}`,
  gotchas: [
    "Turn on -Wall -Wextra from day one. Most beginner bugs show up as warnings.",
    "'undefined reference' comes from the linker: a .c file or library (-l...) is missing from the command. 'undeclared' comes from the compiler: a header is missing.",
    "Before C23, int f() means 'arguments unspecified'. Write int f(void) for none.",
  ],
  docs: [["GCC warning options", "https://gcc.gnu.org/onlinedocs/gcc/Warning-Options.html"], ["cppreference: main function (C)", "https://en.cppreference.com/w/c/language/main_function"]],
  see: ["preprocessor", "cmake", "sanitizers-gdb"],
},
{
  id: "c-types-printf", title: "Types, printf & scanf", cat: "C basics", lang: "c",
  tags: ["int", "stdint", "uint8_t", "format specifier", "size_t", "overflow"],
  sum: "Integer sizes vary between platforms, so use stdint.h types when the width matters. printf specifiers must match the argument types.",
  syn: [
    ["int8_t uint8_t int32_t uint64_t", "Exact widths, from <stdint.h>."],
    ["size_t", "Unsigned type for sizes and indexes."],
    ["%d %u %ld %zu", "int, unsigned, long, size_t."],
    ["%x %08X %p", "Hex, padded hex, pointer (cast to void *)."],
    ["%f %.2f %e %g", "double: plain, 2 decimals, scientific, shortest."],
    ["%c %s %.5s %%", "Character, string, first 5 characters, percent sign."],
    ["%-10s|%6d", "Left-aligned width 10; right-aligned width 6."],
    ["\"%\" PRIu64", "Portable format for uint64_t (<inttypes.h>)."],
    ["(double)a / b", "Cast first to avoid integer division."],
  ],
  code: String.raw`#include <inttypes.h>
#include <limits.h>
#include <stdio.h>

int main(void)
{
    uint8_t byte = 250;
    byte += 10;                                  /* unsigned wraps around: 260 - 256 */
    printf("uint8_t: %u\n", byte);

    printf("sizes: int %zu, long %zu, double %zu, pointer %zu\n",
           sizeof(int), sizeof(long), sizeof(double), sizeof(void *));
    printf("INT_MAX = %d\n", INT_MAX);

    int a = 7, b = 2;
    printf("%d %d %.2f\n", a / b, a % b, (double)a / b);

    uint64_t big = UINT64_C(12345678901);
    printf("%" PRIu64 " 0x%08X\n", big, 0xBEEFu);
    printf("[%-8s][%8.3f][%05d]\n", "left", 3.14159, 42);

    int x, y;
    if (sscanf("640x480", "%dx%d", &x, &y) == 2) /* returns how many items matched */
        printf("%d by %d\n", x, y);
    return 0;
}`,
  gotchas: [
    "Signed overflow is undefined behavior; the compiler may assume it never happens. Unsigned arithmetic wraps.",
    "Comparing signed with unsigned converts the signed side, so -1 < sizeof(x) is false.",
    "Always check scanf's return value, and give %s a width (%31s for char s[32]) or it can overflow the buffer.",
  ],
  docs: [["cppreference: fprintf formats", "https://en.cppreference.com/w/c/io/fprintf"], ["cppreference: fixed-width integers", "https://en.cppreference.com/w/c/types/integer"], ["cppreference: undefined behavior", "https://en.cppreference.com/w/c/language/behavior"]],
  see: ["bit-manipulation", "c-strings"],
},
{
  id: "c-pointers", title: "Pointers & Arrays", cat: "C memory & data", lang: "c",
  tags: ["pointer", "address", "dereference", "array decay", "const", "NULL"],
  sum: "A pointer holds an address. An array passed to a function becomes a pointer to its first element, so pass the length too.",
  syn: [
    ["int *p = &x;", "p holds the address of x."],
    ["*p = 5;", "Write through the pointer."],
    ["p[i]  is  *(p + i)", "Indexing is pointer arithmetic, in elements."],
    ["void f(int *a, size_t n)", "Take an array and its length."],
    ["void set(int *out)", "Let a function change the caller's variable."],
    ["const int *p", "Can't change the value through p."],
    ["int *const p", "p can't point elsewhere."],
    ["int **pp", "Pointer to a pointer."],
    ["sizeof a / sizeof a[0]", "Element count. Only works on a real array."],
  ],
  code: String.raw`#include <stdio.h>

static void swap(int *a, int *b)
{
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

static int find_max(const int *values, size_t n, size_t *index)
{
    size_t best = 0;
    for (size_t i = 1; i < n; i++)
        if (values[i] > values[best])
            best = i;
    if (index)                 /* optional output: caller may pass NULL */
        *index = best;
    return values[best];
}

int main(void)
{
    int x = 1, y = 2;
    swap(&x, &y);
    printf("x=%d y=%d\n", x, y);

    int data[5] = {4, 9, 2};           /* the rest are 0 */
    size_t n = sizeof data / sizeof data[0], where;
    int max = find_max(data, n, &where);
    printf("max %d at index %zu of %zu\n", max, where, n);

    int *p = data;                     /* same as &data[0] */
    printf("%d %d %d\n", *p, *(p + 1), p[2]);
    printf("elements between: %td\n", &data[4] - &data[1]);

    int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("grid[1][2] = %d\n", grid[1][2]);
    return 0;
}`,
  gotchas: [
    "Inside a function, sizeof on an array parameter gives the pointer's size, not the array's.",
    "Never return the address of a local variable; it stops existing when the function returns.",
    "Reading or writing past the end isn't checked. It may seem to work, then fail later. Build with -fsanitize=address while testing.",
    "int* a, b; declares one pointer and one int.",
  ],
  docs: [["cppreference: pointers (C)", "https://en.cppreference.com/w/c/language/pointer"], ["cppreference: arrays (C)", "https://en.cppreference.com/w/c/language/array"]],
  see: ["c-memory", "sanitizers-gdb"],
},
{
  id: "c-strings", title: "C Strings", cat: "C memory & data", lang: "c",
  tags: ["char", "strlen", "strcmp", "snprintf", "strtol", "fgets", "null terminator"],
  sum: "A string is a char array ending in '\\0'. Every buffer needs one extra byte, and == compares addresses rather than text.",
  syn: [
    ["char s[] = \"abc\";", "Editable copy: 4 bytes."],
    ["const char *s = \"abc\";", "Points at a read-only literal."],
    ["strlen(s)", "Length without the '\\0'. Counts every time."],
    ["strcmp(a, b) == 0", "Equal text."],
    ["snprintf(buf, sizeof buf, \"%s-%d\", s, n)", "Safe formatting; never overflows buf."],
    ["strchr(s, ','), strstr(s, \"sub\")", "Find a character, a substring."],
    ["fgets(buf, sizeof buf, stdin)", "Read a line, newline included."],
    ["buf[strcspn(buf, \"\\r\\n\")] = '\\0';", "Remove the newline."],
    ["strtol(s, &end, 10), strtod(s, &end)", "Text to number, with error checks."],
  ],
  code: String.raw`#include <errno.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static bool parse_long(const char *text, long *out)
{
    char *end;
    errno = 0;
    long value = strtol(text, &end, 10);
    if (end == text || *end != '\0' || errno == ERANGE)
        return false;                 /* no digits, trailing junk, or out of range */
    *out = value;
    return true;
}

int main(void)
{
    char name[16];
    int needed = snprintf(name, sizeof name, "%s-%03d", "sensor", 7);
    printf("%s (length %zu, truncated: %s)\n", name, strlen(name),
           needed >= (int)sizeof name ? "yes" : "no");

    printf("equal: %d\n", strcmp(name, "sensor-007") == 0);

    char line[] = "temp,23.5,C\n";    /* what fgets would give you */
    line[strcspn(line, "\r\n")] = '\0';
    for (char *field = strtok(line, ","); field; field = strtok(NULL, ","))
        printf("[%s] ", field);
    putchar('\n');

    const char *inputs[] = {"42", "12abc", "", "99999999999999999999"};
    for (size_t i = 0; i < 4; i++) {
        long v;
        if (parse_long(inputs[i], &v))
            printf("'%s' -> %ld\n", inputs[i], v);
        else
            printf("'%s' rejected\n", inputs[i]);
    }
    return 0;
}`,
  gotchas: [
    "strcpy, strcat and sprintf don't check the buffer size. Use snprintf. gets was removed from C11.",
    "strncpy leaves the result without a '\\0' when the source is too long.",
    "atoi can't report errors: atoi(\"abc\") returns 0.",
    "strtok changes the string and skips empty fields, so \"a,,b\" gives two fields, not three.",
  ],
  docs: [["cppreference: null-terminated byte strings", "https://en.cppreference.com/w/c/string/byte"], ["cppreference: strtol", "https://en.cppreference.com/w/c/string/byte/strtol"], ["cppreference: strncpy", "https://en.cppreference.com/w/c/string/byte/strncpy"]],
  see: ["cpp-strings", "c-files"],
},
{
  id: "c-memory", title: "Dynamic Memory", cat: "C memory & data", lang: "c",
  tags: ["malloc", "calloc", "realloc", "free", "heap", "stack", "leak"],
  sum: "Heap memory lives until you free it. Every malloc needs one owner and exactly one free.",
  when: ["The size is known only at run time.", "The data must outlive the function that creates it."],
  syn: [
    ["int *a = malloc(n * sizeof *a);", "Uninitialized memory. NULL if it fails."],
    ["int *a = calloc(n, sizeof *a);", "Zeroed; also checks n * size for overflow."],
    ["tmp = realloc(a, new_size);", "Resize. Keep the result in tmp first."],
    ["free(a); a = NULL;", "Release. free(NULL) is fine."],
    ["memcpy(dst, src, bytes)", "Copy blocks that don't overlap."],
    ["memmove(dst, src, bytes)", "Copy blocks that may overlap."],
    ["memset(a, 0, bytes)", "Fill with a byte value."],
  ],
  code: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int *items;
    size_t count, capacity;
} IntList;

static int list_push(IntList *list, int value)
{
    if (list->count == list->capacity) {
        size_t cap = list->capacity ? list->capacity * 2 : 4;
        int *grown = realloc(list->items, cap * sizeof *grown);
        if (!grown)
            return -1;               /* the old block is still valid */
        list->items = grown;
        list->capacity = cap;
    }
    list->items[list->count++] = value;
    return 0;
}

static void list_free(IntList *list)
{
    free(list->items);
    *list = (IntList){0};
}

int main(void)
{
    IntList squares = {0};
    for (int i = 1; i <= 10; i++) {
        if (list_push(&squares, i * i) != 0) {
            fputs("out of memory\n", stderr);
            list_free(&squares);
            return EXIT_FAILURE;
        }
    }
    printf("count %zu, capacity %zu, last %d\n",
           squares.count, squares.capacity, squares.items[squares.count - 1]);
    list_free(&squares);
    printf("after free: count %zu, items is NULL: %d\n", squares.count, squares.items == NULL);
    return 0;
}`,
  gotchas: [
    "p = realloc(p, n) leaks the old block when it fails. Assign to a temporary first.",
    "Use after free and double free are undefined behavior. Setting the pointer to NULL turns some of them into an obvious crash.",
    "Find leaks with -fsanitize=address or valgrind ./app.",
    "On small microcontrollers, repeated malloc and free can fragment the heap. Prefer static or fixed-size buffers there.",
  ],
  docs: [["cppreference: memory management (C)", "https://en.cppreference.com/w/c/memory"], ["cppreference: realloc", "https://en.cppreference.com/w/c/memory/realloc"]],
  see: ["c-pointers", "smart-pointers", "sanitizers-gdb"],
},
{
  id: "c-structs", title: "Structs, Enums & Unions", cat: "C memory & data", lang: "c",
  tags: ["struct", "typedef", "enum", "union", "padding", "designated initializer", "linked list"],
  sum: "Group fields into one type. Enums name integer constants, and a union stores one of several types in the same bytes.",
  syn: [
    ["typedef struct { int x, y; } Point;", "Define a type."],
    ["Point p = {.x = 1, .y = 2};", "Initialize by name; the rest become 0."],
    ["p.x   ptr->x", "Field of a value; field through a pointer."],
    ["p = (Point){3, 4};", "Compound literal."],
    ["enum State { IDLE, RUN = 5, STOP };", "0, 5, 6."],
    ["union { float f; uint32_t u; }", "The same bytes, two views."],
    ["offsetof(T, field), sizeof(T)", "Layout, padding included."],
    ["struct Node { int v; struct Node *next; };", "A type that points to itself."],
  ],
  code: String.raw`#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

typedef enum { SHAPE_CIRCLE, SHAPE_RECT } ShapeKind;

typedef struct {
    ShapeKind kind;                       /* the tag says which member is valid */
    union {
        struct { double radius; } circle;
        struct { double w, h; } rect;
    } as;
} Shape;

static double area(const Shape *s)
{
    switch (s->kind) {
    case SHAPE_CIRCLE: return 3.14159265 * s->as.circle.radius * s->as.circle.radius;
    case SHAPE_RECT:   return s->as.rect.w * s->as.rect.h;
    }
    return 0;
}

struct Loose { uint8_t a; uint32_t b; uint8_t c; };
struct Tight { uint32_t b; uint8_t a; uint8_t c; };

int main(void)
{
    Shape shapes[] = {
        {.kind = SHAPE_CIRCLE, .as.circle = {.radius = 2}},
        {.kind = SHAPE_RECT, .as.rect = {3, 4}},
    };
    for (size_t i = 0; i < 2; i++)
        printf("area %.2f\n", area(&shapes[i]));

    printf("Loose %zu bytes, Tight %zu bytes, b at offset %zu\n",
           sizeof(struct Loose), sizeof(struct Tight), offsetof(struct Loose, b));

    Shape copy = shapes[1];               /* structs copy by value */
    copy.as.rect.w = 10;
    printf("%.0f %.0f\n", shapes[1].as.rect.w, copy.as.rect.w);
    return 0;
}`,
  gotchas: [
    "Compilers add padding between fields. Don't memcmp structs, or write them raw to a file or network, and expect the same bytes everywhere.",
    "Copying a struct copies its pointers, not what they point to.",
    "Missing break in a switch falls through to the next case. -Wextra warns about it.",
  ],
  docs: [["cppreference: struct (C)", "https://en.cppreference.com/w/c/language/struct"], ["cppreference: union (C)", "https://en.cppreference.com/w/c/language/union"]],
  see: ["bit-manipulation", "optional-variant"],
},
{
  id: "function-pointers", title: "Function Pointers & qsort", cat: "C in practice", lang: "c",
  tags: ["callback", "qsort", "bsearch", "dispatch table", "typedef"],
  sum: "Store or pass a function. This is how C does callbacks, custom sorting and dispatch tables.",
  syn: [
    ["int (*op)(int, int) = add;", "Pointer to a function taking two ints."],
    ["op(2, 3)", "Call it."],
    ["typedef void (*Handler)(int event);", "Name the type so it stays readable."],
    ["void on_event(Handler h, void *ctx)", "Usual callback shape: function plus user data."],
    ["qsort(a, n, sizeof a[0], cmp)", "Sort any array."],
    ["(x > y) - (x < y)", "Comparison result that can't overflow."],
  ],
  code: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { const char *name; int score; } Player;

static int by_score_desc(const void *a, const void *b)
{
    const Player *x = a, *y = b;
    if (x->score != y->score)
        return (y->score > x->score) - (y->score < x->score);
    return strcmp(x->name, y->name);
}

static void cmd_start(const char *arg) { printf("starting %s\n", arg); }
static void cmd_stop(const char *arg)  { printf("stopping %s\n", arg); }

static const struct {
    const char *name;
    void (*run)(const char *arg);
} commands[] = {
    {"start", cmd_start},
    {"stop", cmd_stop},
};

static void dispatch(const char *name, const char *arg)
{
    for (size_t i = 0; i < sizeof commands / sizeof commands[0]; i++)
        if (strcmp(commands[i].name, name) == 0) {
            commands[i].run(arg);
            return;
        }
    printf("unknown command: %s\n", name);
}

int main(void)
{
    Player p[] = {{"Bo", 70}, {"Al", 95}, {"Cy", 70}};
    qsort(p, 3, sizeof p[0], by_score_desc);
    for (int i = 0; i < 3; i++)
        printf("%s %d\n", p[i].name, p[i].score);

    dispatch("start", "motor");
    dispatch("reset", "motor");
    return 0;
}`,
  gotchas: ["return a - b in a comparison overflows for large values. Use (a > b) - (a < b).", "qsort isn't guaranteed to be stable; break ties yourself."],
  docs: [["cppreference: qsort", "https://en.cppreference.com/w/c/algorithm/qsort"]],
  see: ["lambdas", "algorithms"],
},
{
  id: "bit-manipulation", title: "Bit Manipulation", cat: "C in practice", lang: "c",
  tags: ["mask", "shift", "register", "flags", "embedded", "volatile"],
  sum: "Set, clear and test single bits. Used for hardware registers, protocols and compact flags.",
  syn: [
    ["x |= (1u << n);", "Set bit n."],
    ["x &= ~(1u << n);", "Clear bit n."],
    ["x ^= (1u << n);", "Toggle bit n."],
    ["if (x & (1u << n))", "Test bit n."],
    ["(x >> 4) & 0xF", "Read a 4-bit field at bit 4."],
    ["x = (x & ~MASK) | ((v << POS) & MASK);", "Write a field, keep the rest."],
    ["(hi << 8) | lo", "Join two bytes."],
    ["x && !(x & (x - 1))", "Is x a power of two?"],
    ["volatile uint32_t *reg", "Hardware register: don't optimize accesses away."],
  ],
  code: String.raw`#include <stdint.h>
#include <stdio.h>

#define BIT(n)      (1u << (n))
#define MODE_POS    4
#define MODE_MASK   (0x7u << MODE_POS)      /* 3-bit field at bits 4 to 6 */

static void print_bits(const char *label, uint8_t v)
{
    printf("%-12s", label);
    for (int i = 7; i >= 0; i--)
        putchar(v & BIT(i) ? '1' : '0');
    printf("  0x%02X\n", v);
}

int main(void)
{
    uint8_t reg = 0;
    reg |= BIT(0) | BIT(3);
    print_bits("set 0 and 3", reg);

    reg &= (uint8_t)~BIT(0);
    print_bits("clear 0", reg);

    reg = (uint8_t)((reg & ~MODE_MASK) | ((5u << MODE_POS) & MODE_MASK));
    print_bits("mode = 5", reg);
    printf("mode reads back as %u\n", (reg & MODE_MASK) >> MODE_POS);

    /* A 16-bit sensor value sent high byte first, two's complement */
    uint8_t raw[2] = {0xFF, 0x38};
    int16_t value = (int16_t)((raw[0] << 8) | raw[1]);
    printf("sensor: %d\n", value);

    unsigned count = 0;
    for (unsigned v = 0xB7; v; v &= v - 1)  /* clears the lowest set bit */
        count++;
    printf("bits set in 0xB7: %u\n", count);
    return 0;
}`,
  gotchas: [
    "& and | bind more loosely than ==. Write (x & MASK) == VALUE with parentheses.",
    "Use unsigned types: 1 << 31 overflows a 32-bit int, which is undefined. Shifting by the type's width or more is undefined too.",
    "volatile doesn't make access atomic. Data shared with an interrupt also needs a critical section, or an atomic type, when it takes more than one instruction.",
  ],
  docs: [["cppreference: arithmetic and bitwise operators (C)", "https://en.cppreference.com/w/c/language/operator_arithmetic"], ["cppreference: volatile (C)", "https://en.cppreference.com/w/c/language/volatile"]],
  see: ["c-types-printf", "preprocessor"],
},
{
  id: "preprocessor", title: "Preprocessor & Macros", cat: "C in practice", lang: "c",
  tags: ["define", "ifdef", "macro", "include guard", "assert", "conditional compilation"],
  sum: "Text substitution that runs before compilation. Good for constants, platform switches and logging; easy to misuse.",
  syn: [
    ["#define MAX_LEN 64", "Constant. enum or const is safer when it fits."],
    ["#define SQUARE(x) ((x) * (x))", "Parenthesize every argument and the whole result."],
    ["#ifdef DEBUG ... #else ... #endif", "Compile parts conditionally (gcc -DDEBUG)."],
    ["#if defined(_WIN32) || defined(__APPLE__)", "Platform check."],
    ["do { ... } while (0)", "Makes a multi-statement macro act like one statement."],
    ["#x   a##b", "Turn into a string; join tokens."],
    ["__FILE__ __LINE__ __func__", "Where am I?"],
    ["assert(n > 0);", "Debug check; removed with -DNDEBUG."],
    ["_Static_assert(sizeof(int) == 4, \"msg\");", "Check at compile time."],
  ],
  code: String.raw`#include <assert.h>
#include <stdio.h>

#define BAD_SQUARE(x)  x * x
#define SQUARE(x)      ((x) * (x))
#define ARRAY_LEN(a)   (sizeof(a) / sizeof((a)[0]))
#define STRINGIFY(x)   #x

#ifdef DEBUG
#define LOG(...) do { printf("[%s:%d] ", __func__, __LINE__); printf(__VA_ARGS__); } while (0)
#else
#define LOG(...) do { } while (0)
#endif

/* X-macro: one list, used twice, so names and values can't drift apart */
#define ERROR_LIST(X) X(ERR_NONE) X(ERR_TIMEOUT) X(ERR_CRC)
#define AS_ENUM(name) name,
#define AS_TEXT(name) #name,
enum Error { ERROR_LIST(AS_ENUM) };
static const char *const error_text[] = { ERROR_LIST(AS_TEXT) };

_Static_assert(sizeof(char) == 1, "always true in C");

int main(void)
{
    printf("bad %d, good %d\n", BAD_SQUARE(1 + 2), SQUARE(1 + 2));

    int data[] = {1, 2, 3};
    printf("%zu items, %s\n", ARRAY_LEN(data), STRINGIFY(data[0]));
    printf("%d = %s\n", ERR_CRC, error_text[ERR_CRC]);

    LOG("only printed when built with -DDEBUG\n");
    assert(ARRAY_LEN(data) == 3);
    return 0;
}`,
  gotchas: ["SQUARE(i++) increments twice, because the argument is pasted twice. Use a static inline function when you can.", "Don't put work inside assert(): it vanishes in release builds.", "In C++, prefer constexpr, inline functions and templates."],
  docs: [["cppreference: preprocessor (C)", "https://en.cppreference.com/w/c/preprocessor"], ["cppreference: assert", "https://en.cppreference.com/w/c/error/assert"]],
  see: ["constexpr", "c-program"],
},
{
  id: "c-files", title: "File I/O & Error Codes", cat: "C in practice", lang: "c",
  tags: ["fopen", "fgets", "fread", "fwrite", "errno", "perror", "binary"],
  sum: "Open, check for NULL, use, close. C reports errors through return values and errno.",
  syn: [
    ["FILE *f = fopen(path, \"r\");", "Modes: r, w (empties the file), a, r+; add b for binary."],
    ["if (!f) { perror(path); return 1; }", "Print the reason it failed."],
    ["while (fgets(line, sizeof line, f))", "Read line by line."],
    ["fprintf(f, \"%d,%s\\n\", n, s);", "Write text."],
    ["fread(buf, size, count, f)", "Read binary; returns items read."],
    ["fwrite(buf, size, count, f)", "Write binary."],
    ["fseek(f, 0, SEEK_SET), ftell(f)", "Move; current position."],
    ["feof(f), ferror(f)", "After a failed read: end of file, or an error?"],
    ["fclose(f)", "Close. Returns nonzero if the final write failed."],
  ],
  code: String.raw`#include <errno.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    const char *path = "readings.csv";

    FILE *f = fopen(path, "w");
    if (!f) {
        perror(path);
        return 1;
    }
    fputs("time,temp\n0,21.5\n1,22.0\n2,bad\n3,23.5\n", f);
    if (fclose(f) != 0) {
        perror("close");
        return 1;
    }

    f = fopen(path, "r");
    if (!f) {
        perror(path);
        return 1;
    }
    char line[64];
    int line_no = 0, used = 0;
    double sum = 0;
    while (fgets(line, sizeof line, f)) {
        int t;
        double temp;
        line_no++;
        if (line_no == 1)
            continue;                                   /* header */
        if (sscanf(line, "%d,%lf", &t, &temp) == 2) {
            sum += temp;
            used++;
        } else {
            printf("line %d skipped\n", line_no);
        }
    }
    fclose(f);
    if (used)
        printf("mean of %d readings: %.2f\n", used, sum / used);
    remove(path);

    if (!fopen("no/such/file", "r"))
        printf("open failed: %s\n", strerror(errno));
    return 0;
}`,
  gotchas: ["while (!feof(f)) processes the last line twice, because feof is only true after a read fails. Loop on fgets instead.", "Read errno right after the failure; later calls can change it.", "On Windows, text mode translates line endings. Open binary files with \"rb\" and \"wb\"."],
  docs: [["cppreference: file input/output (C)", "https://en.cppreference.com/w/c/io"], ["cppreference: feof", "https://en.cppreference.com/w/c/io/feof"]],
  see: ["cpp-files", "c-strings"],
});

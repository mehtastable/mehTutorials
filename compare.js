// The same task in Python, C, C++, Java and Bash. A snippet is either the body of main, or [file-level code, body of main].
// tools/run_examples.py adds the usual imports and main (see COMPARE_WRAP there), runs them all,
// and fails if they don't print the same thing.
// Bash is optional per task. In sh`...`, write §{name} for a dollar-brace, which JavaScript would otherwise interpret.
const sh = s => s.raw[0].replaceAll("§{", "$" + "{");
window.COMPARE = [
{
  id: "print", title: "Print and format", note: "Width, decimals and hex.",
  python: String.raw`name, volts = "A0", 3.14159
print(f"{name:<6}|{volts:8.2f}|{255:#x}")`,
  c: String.raw`const char *name = "A0";
double volts = 3.14159;
printf("%-6s|%8.2f|%#x\n", name, volts, 255);`,
  cpp: String.raw`std::string name = "A0";
double volts = 3.14159;
std::cout << std::format("{:<6}|{:8.2f}|{:#x}\n",
                         name, volts, 255);`,
  java: String.raw`String name = "A0";
double volts = 3.14159;
System.out.printf("%-6s|%8.2f|%#x%n",
                  name, volts, 255);`,
  bash: sh`name="A0" volts=3.14159
printf '%-6s|%8.2f|%#x\n' "$name" "$volts" 255`,
},
{
  id: "loop", title: "Loop with an index", note: "Python and Java also have loops without an index; so does C++ (range for).",
  python: String.raw`parts = ["led", "cap", "mcu"]
for i, part in enumerate(parts):
    print(i, part)`,
  c: String.raw`const char *parts[] = {"led", "cap", "mcu"};
size_t n = sizeof parts / sizeof parts[0];
for (size_t i = 0; i < n; i++)
    printf("%zu %s\n", i, parts[i]);`,
  cpp: String.raw`std::vector<std::string> parts{"led", "cap", "mcu"};
for (std::size_t i = 0; i < parts.size(); ++i)
    std::cout << i << ' ' << parts[i] << '\n';`,
  java: String.raw`var parts = List.of("led", "cap", "mcu");
for (int i = 0; i < parts.size(); i++)
    System.out.println(i + " " + parts.get(i));`,
  bash: sh`parts=(led cap mcu)
for i in "§{!parts[@]}"; do
    echo "$i §{parts[i]}"
done`,
},
{
  id: "list", title: "Growable list", note: "C has no built-in one: you manage the memory. Here the capacity is fixed to keep it short.",
  python: String.raw`xs = [3, 1]
xs.append(2)
xs.sort()
print(len(xs), xs[0], xs[-1])`,
  c: [String.raw`int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}`, String.raw`int xs[8] = {3, 1};
size_t n = 2;
xs[n++] = 2;                  // you check the capacity
qsort(xs, n, sizeof xs[0], cmp);
printf("%zu %d %d\n", n, xs[0], xs[n - 1]);`],
  cpp: String.raw`std::vector<int> xs{3, 1};
xs.push_back(2);
std::ranges::sort(xs);
std::cout << xs.size() << ' ' << xs.front()
          << ' ' << xs.back() << '\n';`,
  java: String.raw`List<Integer> xs = new ArrayList<>(List.of(3, 1));
xs.add(2);
Collections.sort(xs);
System.out.println(xs.size() + " " + xs.getFirst()
                   + " " + xs.getLast());`,
  bash: sh`xs=(3 1)
xs+=(2)
xs=($(printf '%s\n' "§{xs[@]}" | sort -n))
echo "§{#xs[@]} §{xs[0]} §{xs[2]}"`,
},
{
  id: "map", title: "Count words with a map", note: "C has no standard map. For small data, a linear search over an array of structs does the job.",
  python: String.raw`counts = {}
for w in "b a b".split():
    counts[w] = counts.get(w, 0) + 1
for word in sorted(counts):
    print(word, counts[word])`,
  c: String.raw`struct { char key; int n; } counts[26] = {0};
for (const char *p = "b a b"; *p; p++)
    if (*p != ' ') {
        counts[*p - 'a'].key = *p;
        counts[*p - 'a'].n++;
    }
for (int i = 0; i < 26; i++)
    if (counts[i].n)
        printf("%c %d\n", counts[i].key, counts[i].n);`,
  cpp: String.raw`std::map<std::string, int> counts;   // sorted by key
std::istringstream text{"b a b"};
for (std::string w; text >> w;)
    ++counts[w];
for (const auto& [word, n] : counts)
    std::cout << word << ' ' << n << '\n';`,
  java: String.raw`Map<String, Integer> counts = new TreeMap<>();
for (String w : "b a b".split(" "))
    counts.merge(w, 1, Integer::sum);
counts.forEach((word, n) ->
    System.out.println(word + " " + n));`,
  bash: sh`# sort | uniq -c is the usual way to count
printf '%s\n' b a b | sort | uniq -c | awk '{ print $2, $1 }'`,
},
{
  id: "split-join", title: "Split and join text", note: "strtok in C edits the string in place and skips empty fields.",
  python: String.raw`fields = "a,b,c".split(",")
print("-".join(fields))`,
  c: String.raw`char text[] = "a,b,c";           // must be editable
const char *sep = "";
for (char *f = strtok(text, ","); f; f = strtok(NULL, ",")) {
    printf("%s%s", sep, f);
    sep = "-";
}
putchar('\n');`,
  cpp: String.raw`std::istringstream text{"a,b,c"};
std::string out;
for (std::string f; std::getline(text, f, ',');)
    out += (out.empty() ? "" : "-") + f;
std::cout << out << '\n';`,
  java: String.raw`String[] fields = "a,b,c".split(",");
System.out.println(String.join("-", fields));`,
  bash: sh`text="a,b,c"
echo "§{text//,/-}"`,
},
{
  id: "function", title: "Function that returns two values", note: "Tuple, struct or record. C often uses output pointers instead, and Bash functions print their results.",
  python: [String.raw`def min_max(values):
    return min(values), max(values)`, String.raw`lo, hi = min_max([4, 9, 2])
print(lo, hi)`],
  c: [String.raw`typedef struct { int lo, hi; } Range;

Range min_max(const int *v, size_t n) {
    Range r = {v[0], v[0]};
    for (size_t i = 1; i < n; i++) {
        if (v[i] < r.lo) r.lo = v[i];
        if (v[i] > r.hi) r.hi = v[i];
    }
    return r;
}`, String.raw`int v[] = {4, 9, 2};
Range r = min_max(v, 3);
printf("%d %d\n", r.lo, r.hi);`],
  cpp: [String.raw`std::pair<int, int> min_max(const std::vector<int>& v) {
    auto [lo, hi] = std::ranges::minmax(v);
    return {lo, hi};
}`, String.raw`auto [lo, hi] = min_max({4, 9, 2});
std::cout << lo << ' ' << hi << '\n';`],
  java: [String.raw`record Range(int lo, int hi) { }

static Range minMax(List<Integer> v) {
    return new Range(Collections.min(v), Collections.max(v));
}`, String.raw`var r = minMax(List.of(4, 9, 2));
System.out.println(r.lo() + " " + r.hi());`],
  bash: [sh`min_max() {
    printf '%s\n' "$@" | sort -n | sed -n '1p;$p'
}`, sh`echo $(min_max 4 9 2)          # unquoted: joins the two lines`],
},
{
  id: "record", title: "Record type with equality", note: "C compares structs field by field, by hand. Bash has no records.",
  python: [String.raw`from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int = 0`, String.raw`a, b = Point(1, 2), Point(1, 2)
print("equal" if a == b else "different", a.x)`],
  c: [String.raw`typedef struct { int x, y; } Point;

bool point_eq(Point a, Point b) {
    return a.x == b.x && a.y == b.y;
}`, String.raw`Point a = {1, 2}, b = {.x = 1, .y = 2};
printf("%s %d\n", point_eq(a, b) ? "equal" : "different", a.x);`],
  cpp: [String.raw`struct Point {
    int x, y = 0;
    bool operator==(const Point&) const = default;
};`, String.raw`Point a{1, 2}, b{1, 2};
std::cout << (a == b ? "equal" : "different")
          << ' ' << a.x << '\n';`],
  java: [String.raw`record Point(int x, int y) { }`, String.raw`var a = new Point(1, 2);
var b = new Point(1, 2);
System.out.println((a.equals(b) ? "equal" : "different")
                   + " " + a.x());`],
},
{
  id: "errors", title: "Parse a number and handle failure", note: "Exceptions in Python and Java, an error code in C and C++ (std::stoi throws, if you prefer that).",
  python: String.raw`for text in ("42", "4x"):
    try:
        print(int(text) + 1)
    except ValueError:
        print("bad number:", text)`,
  c: String.raw`const char *inputs[] = {"42", "4x"};
for (int i = 0; i < 2; i++) {
    char *end;
    long n = strtol(inputs[i], &end, 10);
    if (end == inputs[i] || *end)
        printf("bad number: %s\n", inputs[i]);
    else
        printf("%ld\n", n + 1);
}`,
  cpp: String.raw`for (std::string_view s : {"42", "4x"}) {
    int n{};
    auto [end, ec] = std::from_chars(s.data(), s.data() + s.size(), n);
    if (ec != std::errc{} || end != s.data() + s.size())
        std::cout << "bad number: " << s << '\n';
    else
        std::cout << n + 1 << '\n';
}`,
  java: String.raw`for (String text : List.of("42", "4x")) {
    try {
        System.out.println(Integer.parseInt(text) + 1);
    } catch (NumberFormatException e) {
        System.out.println("bad number: " + text);
    }
}`,
  bash: sh`for text in 42 4x; do
    if [[ $text =~ ^-?[0-9]+$ ]]; then
        echo $((text + 1))
    else
        echo "bad number: $text"
    fi
done`,
},
{
  id: "filter-map", title: "Filter, transform, sum", note: "Squares of the even numbers, added up.",
  python: String.raw`xs = [1, 2, 3, 4]
print(sum(x * x for x in xs if x % 2 == 0))`,
  c: String.raw`int xs[] = {1, 2, 3, 4}, total = 0;
for (int i = 0; i < 4; i++)
    if (xs[i] % 2 == 0)
        total += xs[i] * xs[i];
printf("%d\n", total);`,
  cpp: String.raw`std::vector<int> xs{1, 2, 3, 4};
int total = 0;
for (int sq : xs | std::views::filter([](int x) { return x % 2 == 0; })
                 | std::views::transform([](int x) { return x * x; }))
    total += sq;
std::cout << total << '\n';`,
  java: String.raw`System.out.println(IntStream.of(1, 2, 3, 4)
    .filter(x -> x % 2 == 0)
    .map(x -> x * x)
    .sum());`,
  bash: sh`total=0
for x in 1 2 3 4; do
    if ((x % 2 == 0)); then
        ((total += x * x))
    fi
done
echo "$total"`,
},
{
  id: "files", title: "Write a file, then read it by line", note: "Cleanup: with, fclose, end of scope, try-with-resources.",
  python: String.raw`with open("demo.txt", "w", encoding="utf-8") as f:
    f.write("one\ntwo\n")
with open("demo.txt", encoding="utf-8") as f:
    for line in f:
        print(line.rstrip("\n").upper())`,
  c: String.raw`FILE *f = fopen("demo.txt", "w");
if (!f) { perror("demo.txt"); return 1; }
fputs("one\ntwo\n", f);
fclose(f);

char line[80];
f = fopen("demo.txt", "r");
if (!f) { perror("demo.txt"); return 1; }
while (fgets(line, sizeof line, f)) {
    for (char *p = line; *p; p++)
        *p = (char)toupper((unsigned char)*p);
    fputs(line, stdout);
}
fclose(f);`,
  cpp: String.raw`{
    std::ofstream out{"demo.txt"};
    out << "one\ntwo\n";
}                                   // closed here
std::ifstream in{"demo.txt"};
for (std::string line; std::getline(in, line);) {
    for (char& c : line)
        c = static_cast<char>(std::toupper(static_cast<unsigned char>(c)));
    std::cout << line << '\n';
}`,
  java: String.raw`Path p = Path.of("demo.txt");
Files.writeString(p, "one\ntwo\n");
try (var in = Files.newBufferedReader(p)) {
    String line;
    while ((line = in.readLine()) != null)
        System.out.println(line.toUpperCase());
}`,
  bash: sh`printf 'one\ntwo\n' > demo.txt
while IFS= read -r line; do
    echo "$line" | tr 'a-z' 'A-Z'
done < demo.txt`,
},
{
  id: "missing", title: "A value that may be missing", note: "None, NULL, std::optional, Optional. Bash only has empty text, so it is left out.",
  python: [String.raw`def first_big(xs):
    return next((x for x in xs if x > 5), None)`, String.raw`for xs in ([1, 9], [1]):
    hit = first_big(xs)
    print(hit if hit is not None else "none")`],
  c: [String.raw`const int *first_big(const int *xs, size_t n) {
    for (size_t i = 0; i < n; i++)
        if (xs[i] > 5) return &xs[i];
    return NULL;
}`, String.raw`int a[] = {1, 9}, b[] = {1};
const int *hits[] = {first_big(a, 2), first_big(b, 1)};
for (int i = 0; i < 2; i++)
    if (hits[i]) printf("%d\n", *hits[i]);
    else puts("none");`],
  cpp: [String.raw`std::optional<int> first_big(const std::vector<int>& xs) {
    for (int x : xs)
        if (x > 5) return x;
    return std::nullopt;
}`, String.raw`for (const auto& xs : {std::vector{1, 9}, std::vector{1}}) {
    if (auto hit = first_big(xs)) std::cout << *hit << '\n';
    else std::cout << "none\n";
}`],
  java: [String.raw`static Optional<Integer> firstBig(List<Integer> xs) {
    return xs.stream().filter(x -> x > 5).findFirst();
}`, String.raw`for (var xs : List.of(List.of(1, 9), List.of(1)))
    System.out.println(firstBig(xs).map(String::valueOf).orElse("none"));`],
},
{
  id: "threads", title: "Run two tasks at once", note: "C uses POSIX threads here (macOS, Linux). C++, Python and Java have them in the standard library.",
  python: [String.raw`from concurrent.futures import ThreadPoolExecutor

def work(n):
    return n * n`, String.raw`with ThreadPoolExecutor() as ex:
    a, b = ex.submit(work, 3), ex.submit(work, 4)
print(a.result() + b.result())`],
  c: [String.raw`void *work(void *arg) {
    int *n = arg;
    *n *= *n;
    return NULL;
}`, String.raw`int a = 3, b = 4;
pthread_t t1, t2;
if (pthread_create(&t1, NULL, work, &a)) return 1;
if (pthread_create(&t2, NULL, work, &b)) return 1;
pthread_join(t1, NULL);
pthread_join(t2, NULL);
printf("%d\n", a + b);`],
  cpp: [String.raw`int work(int n) { return n * n; }`, String.raw`auto a = std::async(std::launch::async, work, 3);
auto b = std::async(std::launch::async, work, 4);
std::cout << a.get() + b.get() << '\n';`],
  java: [String.raw`static int work(int n) { return n * n; }`, String.raw`try (var ex = Executors.newVirtualThreadPerTaskExecutor()) {
    var a = ex.submit(() -> work(3));
    var b = ex.submit(() -> work(4));
    System.out.println(a.get() + b.get());
}`],
  bash: [sh`work() { echo $(($1 * $1)) > "part$1"; }`, sh`work 3 &
work 4 &
wait
echo $(($(< part3) + $(< part4)))`],
},
];

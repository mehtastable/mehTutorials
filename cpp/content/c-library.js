ENTRIES.push(
{
  id: "vector-array", title: "vector, array & span", cat: "Containers & algorithms",
  tags: ["std::vector", "std::array", "std::span", "push_back", "reserve", "erase", "deque"], std: "C++20",
  sum: "std::vector is the default container. std::array has a fixed size, and std::span is a view over either one.",
  syn: [
    ["std::vector<int> v{1, 2, 3};", "Create from values."],
    ["std::vector<int> v(10, 0);", "Ten zeros. Note ( ) rather than { }."],
    ["v.push_back(x), v.emplace_back(args)", "Append; construct in place."],
    ["v[i], v.at(i), v.front(), v.back()", "at() throws if out of range."],
    ["v.size(), v.empty(), v.clear()", "Count, test, empty."],
    ["v.reserve(1000)", "Allocate once up front."],
    ["v.insert(v.begin() + 1, x), v.erase(it)", "Insert or remove in the middle (shifts the rest)."],
    ["std::erase_if(v, pred)", "Remove all matches (C++20)."],
    ["std::array<int, 3> a{1, 2, 3};", "Fixed size, no heap."],
    ["void f(std::span<const int> s)", "Accept a vector, array or C array (C++20)."],
  ],
  code: String.raw`#include <array>
#include <iostream>
#include <span>
#include <stdexcept>
#include <vector>

int sum(std::span<const int> values)        // works for any contiguous ints
{
    int total = 0;
    for (int v : values) total += v;
    return total;
}

void print(std::span<const int> values)
{
    for (int v : values) std::cout << v << ' ';
    std::cout << '\n';
}

int main()
{
    std::vector<int> v{4, 8, 15};
    v.push_back(16);
    v.insert(v.begin(), 0);
    print(v);

    std::erase_if(v, [](int x) { return x % 8 == 0; });
    print(v);

    std::array<int, 3> fixed{1, 2, 3};
    int raw[] = {10, 20};
    std::cout << sum(v) << ' ' << sum(fixed) << ' ' << sum(raw) << ' '
              << sum(std::span{fixed}.first(2)) << '\n';

    std::vector<std::vector<int>> grid(2, std::vector<int>(3, 7));   // 2 rows, 3 columns
    grid[1][2] = 0;
    print(grid[1]);

    try {
        v.at(99) = 1;
    } catch (const std::out_of_range&) {
        std::cout << "at() caught a bad index\n";
    }
}`,
  gotchas: [
    "v[i] doesn't check bounds. Out of range is undefined behavior.",
    "push_back can move the whole array to new memory, which invalidates pointers, references and iterators into it.",
    "std::vector<int> v(5, 1) has five 1s; v{5, 1} has two elements, 5 and 1.",
    "size() is unsigned, so v.size() - 1 wraps to a huge number when v is empty.",
  ],
  docs: [["cppreference: std::vector", "https://en.cppreference.com/w/cpp/container/vector"], ["cppreference: std::span", "https://en.cppreference.com/w/cpp/container/span"], ["cppreference: containers library", "https://en.cppreference.com/w/cpp/container"]],
  see: ["algorithms", "maps-sets"],
},
{
  id: "maps-sets", title: "map, unordered_map & set", cat: "Containers & algorithms",
  tags: ["std::map", "std::unordered_map", "std::set", "hash", "lookup", "priority_queue"], std: "C++20",
  sum: "Key lookup and unique items. unordered_* uses a hash table; map and set keep keys sorted.",
  syn: [
    ["std::unordered_map<std::string, int> m;", "Hash table."],
    ["m[key] = v;  ++m[key];", "Insert or change. Missing keys start at 0."],
    ["m.at(key)", "Read; throws if missing."],
    ["m.contains(key)", "Is it there? (C++20)"],
    ["auto it = m.find(key); it != m.end()", "Find without inserting."],
    ["m.try_emplace(key, args)", "Insert only if missing."],
    ["m.insert_or_assign(key, v)", "Insert or overwrite."],
    ["m.erase(key)", "Remove."],
    ["std::set<int> s; s.insert(3);", "Unique and sorted."],
    ["m.lower_bound(k)", "First key not less than k (sorted map only)."],
    ["std::priority_queue<int> q;", "Largest first: push, top, pop."],
  ],
  code: String.raw`#include <functional>
#include <iostream>
#include <map>
#include <queue>
#include <set>
#include <sstream>
#include <string>
#include <unordered_map>
#include <vector>

int main()
{
    std::istringstream text{"to be or not to be"};
    std::unordered_map<std::string, int> counts;
    for (std::string word; text >> word;)
        ++counts[word];
    std::cout << "to: " << counts.at("to") << ", unique: " << counts.size() << '\n';
    std::cout << "has 'maybe': " << counts.contains("maybe") << '\n';

    std::map<int, std::string> events{{30, "stop"}, {10, "start"}, {20, "sample"}};
    for (const auto& [t, name] : events)          // sorted by key
        std::cout << t << '=' << name << ' ';
    std::cout << '\n';
    if (auto it = events.lower_bound(15); it != events.end())
        std::cout << "next event after 15: " << it->second << '\n';

    std::set<char> letters{'b', 'a', 'b'};
    std::cout << letters.size() << " letters, first " << *letters.begin() << '\n';

    std::priority_queue<int, std::vector<int>, std::greater<>> smallest;   // min-heap
    for (int n : {5, 1, 3}) smallest.push(n);
    while (!smallest.empty()) {
        std::cout << smallest.top() << ' ';
        smallest.pop();
    }
    std::cout << '\n';
}`,
  gotchas: ["m[key] inserts a default value when the key is missing. Use find, contains or at to only read.", "unordered_map order is unspecified and can change after an insert.", "To use your own type as a key, map needs operator<; unordered_map needs == and a std::hash specialization."],
  docs: [["cppreference: std::unordered_map", "https://en.cppreference.com/w/cpp/container/unordered_map"], ["cppreference: std::map", "https://en.cppreference.com/w/cpp/container/map"], ["cppreference: std::priority_queue", "https://en.cppreference.com/w/cpp/container/priority_queue"]],
  see: ["vector-array", "algorithms"],
},
{
  id: "algorithms", title: "Algorithms & Ranges", cat: "Containers & algorithms",
  tags: ["sort", "find", "transform", "accumulate", "ranges", "views", "iterator", "projection"], std: "C++20",
  sum: "Named operations over any container. The std::ranges versions take the container directly, and views chain steps lazily.",
  syn: [
    ["std::ranges::sort(v);", "Whole container."],
    ["std::ranges::sort(v, std::greater{});", "Descending."],
    ["std::ranges::sort(people, {}, &Person::age);", "Sort by a member (projection)."],
    ["std::ranges::find(v, x), find_if(v, pred)", "Iterator to the first match, or v.end()."],
    ["count_if, any_of, all_of", "Tests over all elements."],
    ["std::accumulate(v.begin(), v.end(), 0.0)", "Sum (<numeric>). The start value sets the type."],
    ["auto [lo, hi] = std::ranges::minmax(v);", "Smallest and largest."],
    ["std::ranges::binary_search(v, x)", "In a sorted range."],
    ["v | std::views::filter(p) | std::views::transform(f)", "Lazy pipeline."],
    ["std::views::iota(1, 6), take(3), reverse", "1 to 5; first 3; backward."],
  ],
  code: String.raw`#include <algorithm>
#include <iostream>
#include <numeric>
#include <ranges>
#include <string>
#include <vector>

struct Part { std::string name; int qty; double price; };

int main()
{
    std::vector<Part> parts{{"led", 40, 0.1}, {"mcu", 3, 6.5}, {"cap", 12, 0.05}};

    std::ranges::sort(parts, std::greater{}, &Part::price);
    for (const auto& p : parts) std::cout << p.name << ' ';
    std::cout << '\n';

    auto it = std::ranges::find(parts, "cap", &Part::name);
    if (it != parts.end()) std::cout << "cap qty " << it->qty << '\n';

    double value = std::accumulate(parts.begin(), parts.end(), 0.0,
        [](double sum, const Part& p) { return sum + p.qty * p.price; });
    std::cout << "stock value " << value << '\n';

    auto low = parts | std::views::filter([](const Part& p) { return p.qty < 20; })
                     | std::views::transform(&Part::name);
    for (const auto& name : low) std::cout << "reorder " << name << '\n';

    for (int n : std::views::iota(1, 10) | std::views::transform([](int x) { return x * x; })
                                         | std::views::take(4))
        std::cout << n << ' ';
    std::cout << '\n';

    std::vector<int> v{3, 1, 3, 2, 1};
    std::ranges::sort(v);
    auto [first, last] = std::ranges::unique(v);
    v.erase(first, last);                   // unique only moves duplicates to the end
    std::cout << v.size() << " unique, has 2: " << std::ranges::binary_search(v, 2) << '\n';
}`,
  gotchas: ["accumulate(v.begin(), v.end(), 0) on doubles adds as int and drops the fractions. Start with 0.0.", "Views don't own data. Don't return a view over a local container.", "A comparison must be strict: use <, not <=. Breaking that rule is undefined behavior in sort."],
  docs: [["cppreference: algorithms library", "https://en.cppreference.com/w/cpp/algorithm"], ["cppreference: ranges library", "https://en.cppreference.com/w/cpp/ranges"], ["cppreference: std::ranges::sort", "https://en.cppreference.com/w/cpp/algorithm/ranges/sort"]],
  see: ["lambdas", "vector-array"],
},
{
  id: "exceptions-expected", title: "Exceptions & std::expected", cat: "Error handling & values",
  tags: ["throw", "try", "catch", "noexcept", "std::expected", "error code"], std: "C++23",
  sum: "Throw when a function can't do its job. Return std::expected (C++23) when failure is a normal, frequent result.",
  syn: [
    ["throw std::runtime_error(\"why\");", "Signal failure."],
    ["catch (const std::exception& e)", "Catch by const reference."],
    ["catch (...)", "Anything. Use at the outermost level."],
    ["throw;", "Inside catch: pass the same exception on."],
    ["void f() noexcept", "Promise not to throw; breaking it ends the program."],
    ["std::expected<int, Error> f()", "A value or an error (C++23)."],
    ["return std::unexpected(Error::timeout);", "Return the error."],
    ["if (r) use(*r); else handle(r.error());", "Check the result."],
    ["r.value_or(0), r.and_then(f), r.transform(f)", "Default, chain, map."],
  ],
  code: String.raw`#include <charconv>
#include <expected>
#include <iostream>
#include <stdexcept>
#include <string>
#include <string_view>

class ConfigError : public std::runtime_error {
public:
    using std::runtime_error::runtime_error;
};

int load_port(int raw)
{
    if (raw <= 0 || raw > 65535)
        throw ConfigError("port out of range: " + std::to_string(raw));
    return raw;
}

enum class ParseError { empty, not_a_number };

std::expected<int, ParseError> parse(std::string_view s)
{
    if (s.empty()) return std::unexpected(ParseError::empty);
    int n{};
    auto [end, ec] = std::from_chars(s.data(), s.data() + s.size(), n);
    if (ec != std::errc{} || end != s.data() + s.size())
        return std::unexpected(ParseError::not_a_number);
    return n;
}

int main()
{
    for (int raw : {8080, 70000}) {
        try {
            int port = load_port(raw);
            std::cout << "port " << port << '\n';
        } catch (const ConfigError& e) {
            std::cout << "config error: " << e.what() << '\n';
        }
    }
    for (auto text : {"21", "x9", ""}) {
        auto doubled = parse(text).transform([](int n) { return n * 2; });
        if (doubled)
            std::cout << *doubled << '\n';
        else
            std::cout << (doubled.error() == ParseError::empty ? "empty" : "not a number") << '\n';
    }
}`,
  gotchas: ["Catch by reference. Catching by value slices derived exceptions.", "Never let an exception leave a destructor: during unwinding it terminates the program.", "Many embedded toolchains turn exceptions off (-fno-exceptions). Use return values or expected there."],
  docs: [["cppreference: exceptions", "https://en.cppreference.com/w/cpp/language/exceptions"], ["cppreference: std::expected", "https://en.cppreference.com/w/cpp/utility/expected"], ["Core Guidelines: error handling", "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#s-errors"]],
  see: ["optional-variant", "classes-raii"],
},
{
  id: "optional-variant", title: "optional, variant & tuple", cat: "Error handling & values",
  tags: ["std::optional", "std::variant", "std::visit", "std::tuple", "std::pair", "sum type"], std: "C++17",
  sum: "optional is a value or nothing. variant is exactly one of several types, and the compiler checks that you handle them all.",
  syn: [
    ["std::optional<int> f();", "May return nothing."],
    ["return std::nullopt;", "Nothing."],
    ["if (r) use(*r);  r.value_or(-1)", "Check and use, or use a default."],
    ["std::variant<int, std::string> v = 5;", "Holds one of the listed types."],
    ["std::holds_alternative<int>(v)", "Which one is it?"],
    ["std::get<int>(v), std::get_if<int>(&v)", "Throws if wrong; null pointer if wrong."],
    ["std::visit(visitor, v)", "Call the overload for the current type."],
    ["std::pair{a, b}, std::tuple{a, b, c}", "Unnamed groups. A struct usually reads better."],
  ],
  code: String.raw`#include <iostream>
#include <optional>
#include <string>
#include <variant>
#include <vector>

std::optional<std::size_t> index_of(const std::vector<int>& v, int target)
{
    for (std::size_t i = 0; i < v.size(); ++i)
        if (v[i] == target) return i;
    return std::nullopt;
}

struct Click { int x, y; };
struct KeyPress { char key; };
struct Quit {};
using Event = std::variant<Click, KeyPress, Quit>;

template <class... Fs> struct Overloaded : Fs... { using Fs::operator()...; };
template <class... Fs> Overloaded(Fs...) -> Overloaded<Fs...>;

std::string describe(const Event& e)
{
    return std::visit(Overloaded{               // leave one out and it won't compile
        [](const Click& c) { return "click at " + std::to_string(c.x) + "," + std::to_string(c.y); },
        [](const KeyPress& k) { return std::string("key ") + k.key; },
        [](const Quit&) { return std::string("quit"); },
    }, e);
}

int main()
{
    std::vector<int> v{4, 8, 15};
    if (auto i = index_of(v, 8)) std::cout << "found at " << *i << '\n';
    std::cout << "missing: " << index_of(v, 99).has_value() << '\n';

    for (const Event& e : std::vector<Event>{Click{3, 4}, KeyPress{'q'}, Quit{}})
        std::cout << describe(e) << '\n';
}`,
  gotchas: ["*opt on an empty optional is undefined behavior. Check first, or use .value(), which throws.", "std::optional can't hold a reference before C++26. Return a pointer when 'maybe an existing object' is what you mean."],
  docs: [["cppreference: std::optional", "https://en.cppreference.com/w/cpp/utility/optional"], ["cppreference: std::variant", "https://en.cppreference.com/w/cpp/utility/variant"], ["cppreference: std::visit", "https://en.cppreference.com/w/cpp/utility/variant/visit2"]],
  see: ["exceptions-expected", "inheritance"],
},
{
  id: "templates-concepts", title: "Templates & Concepts", cat: "Generic code",
  tags: ["template", "concept", "requires", "typename", "generic", "variadic"], std: "C++20",
  sum: "Write code once for many types. Concepts state what a type must support, so errors appear at the call instead of deep inside the template.",
  syn: [
    ["template <typename T> T max2(T a, T b)", "Function template."],
    ["template <typename T, std::size_t N> class Ring", "Type and value parameters."],
    ["auto add(auto a, auto b)", "Short form (C++20)."],
    ["template <std::integral T>", "Restrict with a standard concept."],
    ["requires std::totally_ordered<T>", "Extra condition."],
    ["concept HasSize = requires(T t) { t.size(); };", "Define your own."],
    ["template <typename... Ts> void log(Ts... xs)", "Any number of arguments."],
    ["(std::cout << ... << xs);", "Fold expression over all of them (C++17)."],
    ["if constexpr (std::is_integral_v<T>)", "Pick a branch at compile time (C++17)."],
  ],
  code: String.raw`#include <array>
#include <concepts>
#include <iostream>
#include <string>
#include <type_traits>
#include <vector>

template <typename T>
concept Number = std::integral<T> || std::floating_point<T>;

template <Number T>
T clamp_to(T value, T lo, T hi)
{
    return value < lo ? lo : value > hi ? hi : value;
}

template <typename T, std::size_t N>
class RingBuffer {                          // fixed memory: handy on microcontrollers
public:
    void push(const T& v) { data_[head_ % N] = v; ++head_; }
    std::size_t size() const { return head_ < N ? head_ : N; }
    const T& newest(std::size_t age = 0) const { return data_[(head_ - 1 - age) % N]; }
private:
    std::array<T, N> data_{};
    std::size_t head_ = 0;
};

template <typename... Ts>
void log(const Ts&... parts)
{
    ((std::cout << parts << ' '), ...);
    std::cout << '\n';
}

template <typename T>
std::string kind(const T&)
{
    if constexpr (std::is_integral_v<T>) return "integer";
    else if constexpr (requires(T t) { t.size(); }) return "sized";
    else return "other";
}

int main()
{
    log(clamp_to(15, 0, 10), clamp_to(-0.5, 0.0, 1.0));
    // clamp_to(std::string{"a"}, ...) is rejected: constraint 'Number' not satisfied

    RingBuffer<int, 3> ring;
    for (int i = 1; i <= 5; ++i) ring.push(i);
    log("size", ring.size(), "newest", ring.newest(), "oldest", ring.newest(2));
    log(kind(3), kind(std::vector<int>{}), kind(2.5));
}`,
  gotchas: ["Templates normally have to be defined in the header, because each .cpp file needs the full code to generate its version.", "max2(1, 2.5) fails: T can't be both int and double. Write max2<double>(1, 2.5)."],
  docs: [["cppreference: templates", "https://en.cppreference.com/w/cpp/language/templates"], ["cppreference: constraints and concepts", "https://en.cppreference.com/w/cpp/language/constraints"], ["cppreference: concepts library", "https://en.cppreference.com/w/cpp/concepts"]],
  see: ["constexpr", "lambdas"],
},
{
  id: "constexpr", title: "constexpr & Compile-Time Code", cat: "Generic code",
  tags: ["constexpr", "consteval", "static_assert", "constinit", "lookup table"], std: "C++20",
  sum: "Run ordinary functions during compilation: tables, checks and constants with no run-time cost.",
  syn: [
    ["constexpr int kMax = 64;", "Real constant, usable as an array size."],
    ["constexpr int sq(int x) { return x * x; }", "Can run at compile time or run time."],
    ["consteval int id(int x)", "Must run at compile time (C++20)."],
    ["static_assert(sizeof(Packet) == 8);", "Stop the build if false."],
    ["inline constexpr double kG = 9.80665;", "Constant in a header (C++17)."],
    ["constinit int counter = 0;", "Initialized at compile time, changeable later (C++20)."],
  ],
  code: String.raw`#include <array>
#include <cstdint>
#include <iostream>
#include <string_view>

// CRC-8 lookup table, built by the compiler
constexpr std::array<std::uint8_t, 256> make_crc_table()
{
    std::array<std::uint8_t, 256> table{};
    for (int i = 0; i < 256; ++i) {
        auto crc = static_cast<std::uint8_t>(i);
        for (int bit = 0; bit < 8; ++bit)
            crc = static_cast<std::uint8_t>((crc & 0x80) ? (crc << 1) ^ 0x07 : crc << 1);
        table[static_cast<std::size_t>(i)] = crc;
    }
    return table;
}

inline constexpr auto kCrcTable = make_crc_table();

constexpr std::uint8_t crc8(std::string_view data)
{
    std::uint8_t crc = 0;
    for (char c : data)
        crc = kCrcTable[crc ^ static_cast<std::uint8_t>(c)];
    return crc;
}

static_assert(crc8("123456789") == 0xF4);     // published check value, verified at build time

struct Packet { std::uint32_t id; std::uint16_t length; std::uint16_t flags; };
static_assert(sizeof(Packet) == 8, "unexpected padding");

int main()
{
    std::cout << std::hex << "table[1] = 0x" << int{kCrcTable[1]} << '\n';
    std::cout << "crc8(hello) = 0x" << int{crc8("hello")} << '\n';
}`,
  gotchas: ["A constexpr function isn't forced to run at compile time. Assign the result to a constexpr variable, or use consteval.", "const alone means 'won't change here'. Only constexpr guarantees a compile-time value."],
  docs: [["cppreference: constexpr", "https://en.cppreference.com/w/cpp/language/constexpr"], ["cppreference: consteval", "https://en.cppreference.com/w/cpp/language/consteval"], ["Catalogue of CRC algorithms (CRC-8/SMBUS)", "https://reveng.sourceforge.io/crc-catalogue/all.htm"]],
  see: ["preprocessor", "templates-concepts"],
});

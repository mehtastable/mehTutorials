ENTRIES.push(
{
  id: "cpp-basics", title: "C++ Basics: I/O, auto & Loops", cat: "C++ basics",
  tags: ["iostream", "format", "auto", "range for", "structured bindings", "namespace", "nullptr"], std: "C++20",
  sum: "The pieces every modern C++ program uses: std::format for text, auto for obvious types, and range-based loops.",
  syn: [
    ["std::cout << x << '\\n';", "Print."],
    ["std::format(\"{:>8.2f}|{:#x}\", x, n)", "Formatted string (C++20)."],
    ["std::println(\"{}\", x);", "Print and newline (C++23, GCC 14+)."],
    ["std::getline(std::cin, line)", "Read a whole line."],
    ["auto n = v.size();", "Let the compiler name the type."],
    ["int x{5};", "Brace initialization; rejects narrowing such as int x{2.5}."],
    ["for (const auto& item : items)", "Loop without copying."],
    ["auto [key, value] = pair;", "Unpack a pair, tuple or struct (C++17)."],
    ["if (auto it = m.find(k); it != m.end())", "Declare and test (C++17)."],
    ["enum class Mode { off, on };", "Scoped enum: Mode::on, no silent conversion to int."],
  ],
  code: String.raw`#include <format>
#include <iostream>
#include <map>
#include <string>
#include <vector>

namespace lab {
enum class Unit { volts, amps };

std::string label(Unit u)
{
    switch (u) {
    case Unit::volts: return "V";
    case Unit::amps:  return "A";
    }
    return "?";
}
}  // namespace lab

int main()
{
    std::vector<double> readings{3.3, 5.0, 12.25};
    for (double r : readings)
        std::cout << std::format("{:>7.2f} {}\n", r, lab::label(lab::Unit::volts));

    for (auto& r : readings)          // & changes the elements themselves
        r *= 2;
    std::cout << readings.front() << ' ' << readings.back() << '\n';

    std::map<std::string, int> stock{{"led", 40}, {"cap", 12}};
    for (const auto& [name, qty] : stock)
        std::cout << std::format("{:<5}{:04}\n", name, qty);

    if (auto it = stock.find("led"); it != stock.end())
        std::cout << "found " << it->second << '\n';

    int* p = nullptr;                 // not NULL or 0
    std::cout << std::boolalpha << (p == nullptr) << '\n';
}`,
  gotchas: [
    "for (auto x : items) copies every element. Use const auto& to read, auto& to change.",
    "auto drops references and top-level const: auto x = ref; makes a copy.",
    "Avoid 'using namespace std;' in headers. It leaks into every file that includes them.",
    "std::endl also flushes the stream, which is slow in loops. Use '\\n'.",
  ],
  docs: [["cppreference: std::format", "https://en.cppreference.com/w/cpp/utility/format/format"], ["cppreference: range-based for", "https://en.cppreference.com/w/cpp/language/range-for"], ["C++ Core Guidelines", "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"]],
  see: ["references", "cpp-strings"],
},
{
  id: "references", title: "References, const & Passing Arguments", cat: "C++ basics",
  tags: ["reference", "const correctness", "pass by value", "overload", "default argument"],
  sum: "A reference is another name for an existing object. How you declare a parameter says whether the function reads, changes or keeps it.",
  syn: [
    ["void f(int x)", "Small types: pass by value."],
    ["void f(const Big& x)", "Read only, no copy."],
    ["void f(Big& x)", "Changes the caller's object."],
    ["void f(Big x)", "Keeps its own copy; pair with std::move."],
    ["void f(Big* x)", "May be null."],
    ["int f(int a, int b = 1);", "Default argument, in the declaration."],
    ["int area(int); int area(int, int);", "Overloads: same name, different parameters."],
    ["double size() const;", "Method that doesn't change the object."],
    ["[[nodiscard]] int f();", "Warn if the result is ignored."],
  ],
  code: String.raw`#include <iostream>
#include <string>
#include <utility>
#include <vector>

double mean(const std::vector<double>& v)          // read, no copy
{
    double sum = 0;
    for (double x : v) sum += x;
    return v.empty() ? 0 : sum / static_cast<double>(v.size());
}

void clamp_all(std::vector<double>& v, double max = 100.0)   // changes the caller's data
{
    for (double& x : v)
        if (x > max) x = max;
}

class Logger {
public:
    explicit Logger(std::string name) : name_(std::move(name)) {}   // takes a copy to keep
    const std::string& name() const { return name_; }
private:
    std::string name_;
};

// Return several values with a struct: no output parameters needed
struct Range { double lo, hi; };
Range range_of(const std::vector<double>& v)
{
    Range r{v.at(0), v.at(0)};
    for (double x : v) {
        if (x < r.lo) r.lo = x;
        if (x > r.hi) r.hi = x;
    }
    return r;
}

int main()
{
    std::vector<double> data{10, 250, 40};
    std::cout << mean(data) << '\n';
    clamp_all(data);
    auto [lo, hi] = range_of(data);
    std::cout << mean(data) << ' ' << lo << ' ' << hi << '\n';

    int a = 1;
    int& ref = a;                                   // same object as a
    ref = 7;
    std::cout << a << ' ' << Logger{"boot"}.name() << '\n';
}`,
  gotchas: ["Never return a reference to a local variable.", "A reference into a vector becomes invalid when the vector grows.", "Mark one-argument constructors explicit, or they silently convert arguments."],
  docs: [["Core Guidelines: parameter passing", "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#s-functions"], ["cppreference: reference declaration", "https://en.cppreference.com/w/cpp/language/reference"]],
  see: ["move-semantics", "classes-raii"],
},
{
  id: "cpp-strings", title: "std::string & string_view", cat: "C++ basics",
  tags: ["string", "substr", "find", "stoi", "from_chars", "split", "string_view"], std: "C++20",
  sum: "std::string owns and grows its text. std::string_view looks at text owned by something else, without copying.",
  syn: [
    ["s += \"abc\"; s.append(3, '-')", "Append."],
    ["s.size(), s.empty(), s[i], s.at(i)", "at() checks bounds."],
    ["s.substr(pos, count)", "Copy a piece."],
    ["s.find(\"x\") != std::string::npos", "Search."],
    ["s.starts_with(\"ab\"), s.ends_with(\".c\")", "C++20."],
    ["s.contains(\"x\")", "C++23."],
    ["s.replace(pos, n, \"new\"), s.erase(pos, n)", "Edit in place."],
    ["std::to_string(42), std::stoi(s), std::stod(s)", "Convert. stoi throws on bad input."],
    ["std::from_chars(first, last, n)", "Fast parsing with an error code (C++17)."],
    ["void f(std::string_view s)", "Best read-only parameter."],
  ],
  code: String.raw`#include <algorithm>
#include <cctype>
#include <charconv>
#include <iostream>
#include <optional>
#include <string>
#include <string_view>
#include <vector>

std::vector<std::string_view> split(std::string_view text, char sep)
{
    std::vector<std::string_view> parts;
    while (true) {
        auto pos = text.find(sep);
        parts.push_back(text.substr(0, pos));
        if (pos == std::string_view::npos) return parts;
        text.remove_prefix(pos + 1);
    }
}

std::optional<int> to_int(std::string_view s)
{
    int value{};
    auto [end, err] = std::from_chars(s.data(), s.data() + s.size(), value);
    if (err != std::errc{} || end != s.data() + s.size()) return std::nullopt;
    return value;
}

int main()
{
    std::string line = "id=42,,name=Ada";
    for (auto part : split(line, ','))
        std::cout << '[' << part << "] ";
    std::cout << '\n';

    std::string s = "Meta";
    s += "stable";
    std::transform(s.begin(), s.end(), s.begin(),
                   [](unsigned char c) { return static_cast<char>(std::toupper(c)); });
    std::cout << s << ' ' << s.size() << ' ' << s.starts_with("META") << '\n';

    for (auto text : {"17", "17x", ""})
        std::cout << '"' << text << "\" -> " << (to_int(text) ? std::to_string(*to_int(text)) : "not a number") << '\n';
}`,
  gotchas: [
    "A string_view must not outlive its text. std::string_view v = std::string(\"tmp\"); dangles immediately.",
    "A string_view isn't guaranteed to end in '\\0', so don't pass v.data() to C functions that expect a C string.",
    "\"a\" + \"b\" doesn't compile: both are char arrays. Make one a std::string, or use \"a\"s.",
  ],
  docs: [["cppreference: std::basic_string", "https://en.cppreference.com/w/cpp/string/basic_string"], ["cppreference: std::string_view", "https://en.cppreference.com/w/cpp/string/basic_string_view"], ["cppreference: std::from_chars", "https://en.cppreference.com/w/cpp/utility/from_chars"]],
  see: ["c-strings", "optional-variant"],
},
{
  id: "lambdas", title: "Lambdas & std::function", cat: "C++ basics",
  tags: ["lambda", "capture", "closure", "callback", "functor"],
  sum: "Small unnamed functions that can capture nearby variables. You'll use them with algorithms and callbacks.",
  syn: [
    ["[](int x) { return x * 2; }", "No capture."],
    ["[n](int x) { return x + n; }", "Copy n in."],
    ["[&total](int x) { total += x; }", "Use the outer variable itself."],
    ["[=] / [&]", "Capture everything used, by copy / by reference."],
    ["[p = std::move(ptr)] { ... }", "Move something in (C++14)."],
    ["[](const auto& a, const auto& b) { ... }", "Generic lambda."],
    ["[n]() mutable { return n++; }", "Change the captured copy."],
    ["std::function<int(int)> f = ...;", "Store any matching callable."],
  ],
  code: String.raw`#include <algorithm>
#include <functional>
#include <iostream>
#include <map>
#include <string>
#include <vector>

auto make_counter(int start)
{
    return [n = start]() mutable { return n++; };   // each lambda has its own n
}

int main()
{
    std::vector<int> v{5, 2, 9, 1};
    int limit = 4;
    auto big = std::count_if(v.begin(), v.end(), [limit](int x) { return x > limit; });
    std::cout << big << " above " << limit << '\n';

    int total = 0;
    std::for_each(v.begin(), v.end(), [&total](int x) { total += x; });
    std::cout << "total " << total << '\n';

    auto next = make_counter(10);
    next();
    std::cout << "counter " << next() << '\n';

    std::map<std::string, std::function<double(double, double)>> ops{
        {"add", [](double a, double b) { return a + b; }},
        {"mul", [](double a, double b) { return a * b; }},
    };
    for (const auto& [name, op] : ops)
        std::cout << name << ' ' << op(3, 4) << '\n';
}`,
  gotchas: ["A lambda that captures by reference must not outlive those variables. Capture by value if you store it or run it on another thread.", "In a member function, [=] captures the this pointer, not a copy of the object. Use [*this] for a copy (C++17).", "std::function can allocate memory and adds an indirect call. For parameters in hot code, use a template instead."],
  docs: [["cppreference: lambda expressions", "https://en.cppreference.com/w/cpp/language/lambda"], ["cppreference: std::function", "https://en.cppreference.com/w/cpp/utility/functional/function"]],
  see: ["algorithms", "function-pointers"],
},
{
  id: "classes-raii", title: "Classes & RAII", cat: "Classes & ownership",
  tags: ["constructor", "destructor", "class", "struct", "rule of zero", "operator overloading", "RAII"], std: "C++20",
  sum: "A constructor acquires a resource and the destructor releases it, so cleanup happens on every path out. This idea (RAII) is the core of C++.",
  syn: [
    ["class T { public: ... private: ... };", "struct is the same, but public by default."],
    ["T(int n) : size_{n} {}", "Initializer list: set members before the body."],
    ["~T() { close(fd_); }", "Runs automatically at end of scope."],
    ["int size() const { return size_; }", "Read-only method."],
    ["int count_ = 0;", "Default member value."],
    ["T(const T&) = delete;", "Not copyable."],
    ["T(T&&) noexcept = default;", "Movable."],
    ["auto operator<=>(const T&) const = default;", "All comparisons (C++20)."],
    ["friend std::ostream& operator<<(std::ostream&, const T&)", "Printable with <<."],
  ],
  code: String.raw`#include <compare>
#include <iostream>
#include <stdexcept>
#include <string>
#include <utility>

class Trace {                       // prints when it starts and ends
public:
    explicit Trace(std::string name) : name_{std::move(name)} { std::cout << "+ " << name_ << '\n'; }
    ~Trace() { std::cout << "- " << name_ << '\n'; }
    Trace(const Trace&) = delete;
    Trace& operator=(const Trace&) = delete;
private:
    std::string name_;
};

struct Vec2 {                       // rule of zero: no special functions to write
    double x = 0, y = 0;
    Vec2 operator+(const Vec2& o) const { return {x + o.x, y + o.y}; }
    auto operator<=>(const Vec2&) const = default;
    friend std::ostream& operator<<(std::ostream& os, const Vec2& v)
    {
        return os << '(' << v.x << ", " << v.y << ')';
    }
};

void work(bool fail)
{
    Trace outer{"file"};
    Trace inner{"lock"};
    if (fail) throw std::runtime_error("sensor offline");
    std::cout << "  working\n";
}                                   // destroyed in reverse order

int main()
{
    work(false);
    try {
        work(true);                 // cleanup still runs
    } catch (const std::exception& e) {
        std::cout << "caught: " << e.what() << '\n';
    }
    Vec2 a{1, 2}, b{3, 4};
    std::cout << a + b << ' ' << (a < b) << ' ' << (a == Vec2{1, 2}) << '\n';
}`,
  gotchas: [
    "Rule of zero: build classes from vector, string and unique_ptr and write no destructor. If you do write one, think through copy and move as well (rule of five).",
    "Members are initialized in the order they're declared, not the order in the initializer list.",
    "Trace t(); declares a function. Write Trace t{...}; for an object.",
  ],
  docs: [["cppreference: RAII", "https://en.cppreference.com/w/cpp/language/raii"], ["cppreference: rule of three/five/zero", "https://en.cppreference.com/w/cpp/language/rule_of_three"], ["cppreference: default comparisons", "https://en.cppreference.com/w/cpp/language/default_comparisons"]],
  see: ["smart-pointers", "move-semantics"],
},
{
  id: "smart-pointers", title: "Smart Pointers", cat: "Classes & ownership",
  tags: ["unique_ptr", "shared_ptr", "weak_ptr", "make_unique", "ownership", "new", "delete"],
  sum: "Heap objects that delete themselves. Default to unique_ptr; use shared_ptr only when ownership really is shared.",
  when: ["Polymorphic objects, large objects, or optional parts of a class.", "For lists of values, use std::vector: no pointer needed."],
  syn: [
    ["auto p = std::make_unique<T>(args);", "One owner."],
    ["auto q = std::move(p);", "Hand over ownership; p is now null."],
    ["p->run(), *p, p.get(), if (p)", "Use, dereference, raw pointer, test."],
    ["p.reset();", "Delete now."],
    ["auto s = std::make_shared<T>(args);", "Counted owners; the last one deletes."],
    ["std::weak_ptr<T> w = s;", "Observe without owning."],
    ["if (auto locked = w.lock())", "Use it if it still exists."],
    ["std::unique_ptr<FILE, int(*)(FILE*)> f{fopen(...), &fclose};", "Wrap a C resource."],
  ],
  code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct Node {
    std::string name;
    std::vector<std::shared_ptr<Node>> children;
    std::weak_ptr<Node> parent;            // weak: avoids a cycle that never frees
    explicit Node(std::string n) : name{std::move(n)} {}
    ~Node() { std::cout << "freed " << name << '\n'; }
};

struct Motor {
    int rpm = 0;
};

std::unique_ptr<Motor> make_motor(int rpm)  // caller becomes the owner
{
    auto m = std::make_unique<Motor>();
    m->rpm = rpm;
    return m;
}

void report(const Motor& m) { std::cout << "rpm " << m.rpm << '\n'; }  // only uses it

int main()
{
    auto motor = make_motor(1200);
    report(*motor);
    auto new_owner = std::move(motor);
    std::cout << "moved away: " << (motor == nullptr) << '\n';

    std::weak_ptr<Node> watch;
    {
        auto root = std::make_shared<Node>("root");
        auto leaf = std::make_shared<Node>("leaf");
        root->children.push_back(leaf);
        leaf->parent = root;
        watch = leaf;
        std::cout << "leaf owners " << leaf.use_count() << ", parent " << leaf->parent.lock()->name << '\n';
    }
    std::cout << "expired: " << watch.expired() << '\n';
}`,
  gotchas: [
    "Two shared_ptrs that point at each other never free. Make one a weak_ptr.",
    "Never build two smart pointers from the same raw pointer: it gets deleted twice.",
    "Functions that only use an object should take T& or T*, not a smart pointer.",
  ],
  docs: [["cppreference: std::unique_ptr", "https://en.cppreference.com/w/cpp/memory/unique_ptr"], ["cppreference: std::shared_ptr", "https://en.cppreference.com/w/cpp/memory/shared_ptr"], ["Core Guidelines: resource management", "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#s-resource"]],
  see: ["classes-raii", "c-memory", "inheritance"],
},
{
  id: "move-semantics", title: "Move Semantics", cat: "Classes & ownership",
  tags: ["std::move", "rvalue", "rule of five", "copy", "noexcept", "swap"],
  sum: "Moving transfers a resource instead of copying it. std::move only marks an object as OK to move from; the constructor does the work.",
  syn: [
    ["b = std::move(a);", "a is left valid but unspecified."],
    ["T(T&& other) noexcept", "Move constructor."],
    ["T& operator=(T other) { swap(*this, other); }", "One assignment for copy and move."],
    ["std::exchange(other.p, nullptr)", "Take a value and leave a replacement."],
    ["v.push_back(std::move(s))", "Move into a container."],
    ["return local;", "No std::move: the compiler already elides or moves."],
  ],
  code: String.raw`#include <algorithm>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

class Buffer {                              // manual resource, to show the rule of five
public:
    explicit Buffer(std::size_t n) : size_{n}, data_{new int[n]{}} {}
    ~Buffer() { delete[] data_; }
    Buffer(const Buffer& o) : size_{o.size_}, data_{new int[o.size_]}
    {
        std::copy(o.data_, o.data_ + size_, data_);
        std::cout << "copy ";
    }
    Buffer(Buffer&& o) noexcept
        : size_{std::exchange(o.size_, 0)}, data_{std::exchange(o.data_, nullptr)}
    {
        std::cout << "move ";
    }
    Buffer& operator=(Buffer o) noexcept    // by value: covers copy and move
    {
        std::swap(size_, o.size_);
        std::swap(data_, o.data_);
        return *this;
    }
    std::size_t size() const { return size_; }
private:
    std::size_t size_;
    int* data_;
};

int main()
{
    Buffer a{1000};
    Buffer b = a;                           // copy
    Buffer c = std::move(a);                // move
    std::cout << "| " << a.size() << ' ' << b.size() << ' ' << c.size() << '\n';
    b = std::move(c);
    std::cout << "| " << b.size() << '\n';

    std::string name(40, 'x');
    std::vector<std::string> names;
    names.push_back(std::move(name));       // no 40-character copy
    std::cout << names[0].size() << '\n';
}`,
  gotchas: ["Don't read a moved-from object, except to assign to it or destroy it.", "Mark move constructors noexcept. Otherwise std::vector copies elements when it grows.", "std::move on a const object silently copies.", "In real code, a std::vector member replaces this whole class."],
  docs: [["cppreference: move constructors", "https://en.cppreference.com/w/cpp/language/move_constructor"], ["cppreference: std::move", "https://en.cppreference.com/w/cpp/utility/move"], ["cppreference: copy elision", "https://en.cppreference.com/w/cpp/language/copy_elision"]],
  see: ["references", "classes-raii"],
},
{
  id: "inheritance", title: "Inheritance & Virtual Functions", cat: "Classes & ownership",
  tags: ["virtual", "override", "polymorphism", "abstract", "interface", "dynamic_cast"],
  sum: "Call the right version of a function through a base-class pointer or reference, decided at run time.",
  when: ["Callers handle many types through one interface, and new types arrive later.", "For a fixed set of types, consider std::variant."],
  syn: [
    ["virtual double area() const = 0;", "Pure virtual: the class is abstract."],
    ["class Circle : public Shape", "Inherit the interface."],
    ["double area() const override", "override makes the compiler check the signature."],
    ["virtual ~Shape() = default;", "Required if you delete through a base pointer."],
    ["std::vector<std::unique_ptr<Shape>>", "A mixed collection."],
    ["Base::f();", "Call the parent's version."],
    ["if (auto* c = dynamic_cast<Circle*>(p))", "Checked downcast."],
    ["class Leaf final", "No further inheritance."],
  ],
  code: String.raw`#include <iostream>
#include <memory>
#include <numbers>
#include <string>
#include <vector>

class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0;
    virtual std::string name() const { return "shape"; }
};

class Circle final : public Shape {
public:
    explicit Circle(double r) : r_{r} {}
    double area() const override { return std::numbers::pi * r_ * r_; }
    std::string name() const override { return "circle"; }
private:
    double r_;
};

class Rect : public Shape {
public:
    Rect(double w, double h) : w_{w}, h_{h} {}
    double area() const override { return w_ * h_; }
private:
    double w_, h_;
};

int main()
{
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(1.0));
    shapes.push_back(std::make_unique<Rect>(2.0, 3.0));

    double total = 0;
    for (const auto& s : shapes) {
        std::cout << s->name() << ' ' << s->area() << '\n';
        total += s->area();
        if (dynamic_cast<const Circle*>(s.get()))
            std::cout << "  (it's a circle)\n";
    }
    std::cout << "total " << total << '\n';
}`,
  gotchas: ["Without a virtual destructor, deleting a derived object through a base pointer is undefined behavior.", "Storing a derived object in a base-class value slices off the derived part. Use references or pointers.", "Always write override. Without it, a small signature mismatch creates a new, unrelated function."],
  docs: [["cppreference: virtual functions", "https://en.cppreference.com/w/cpp/language/virtual"], ["Core Guidelines: class hierarchies", "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#s-class"]],
  see: ["optional-variant", "smart-pointers"], std: "C++20",
});

ENTRIES.push(
{
  id: "threads-mutex", title: "Threads, Mutexes & Atomics", cat: "Concurrency & I/O",
  tags: ["std::jthread", "mutex", "scoped_lock", "atomic", "condition_variable", "async", "race"], std: "C++20",
  sum: "Run work in parallel and protect shared data. jthread joins itself, and scoped_lock unlocks itself.",
  syn: [
    ["std::jthread t{func, arg};", "Start; joins automatically (C++20)."],
    ["std::scoped_lock lock{m};", "Hold the mutex until the end of the block."],
    ["std::scoped_lock lock{m1, m2};", "Lock both without deadlock."],
    ["std::atomic<int> n{0}; ++n;", "Shared counter without a mutex."],
    ["cv.wait(lock, [&] { return ready; });", "Sleep until a condition holds."],
    ["cv.notify_one();", "Wake one waiter."],
    ["auto f = std::async(std::launch::async, func);", "Run and get a future."],
    ["f.get()", "Wait for the result, or rethrow its exception."],
    ["std::this_thread::sleep_for(10ms);", "Pause."],
  ],
  code: String.raw`#include <atomic>
#include <condition_variable>
#include <future>
#include <iostream>
#include <mutex>
#include <numeric>
#include <queue>
#include <thread>
#include <vector>

template <typename T>
class Channel {                              // hand items from one thread to another
public:
    void send(T value)
    {
        {
            std::scoped_lock lock{m_};
            items_.push(std::move(value));
        }
        ready_.notify_one();
    }
    T receive()
    {
        std::unique_lock lock{m_};
        ready_.wait(lock, [this] { return !items_.empty(); });
        T value = std::move(items_.front());
        items_.pop();
        return value;
    }
private:
    std::mutex m_;
    std::condition_variable ready_;
    std::queue<T> items_;
};

int main()
{
    std::atomic<int> hits{0};
    {
        std::vector<std::jthread> workers;
        for (int i = 0; i < 4; ++i)
            workers.emplace_back([&hits] { for (int n = 0; n < 10'000; ++n) ++hits; });
    }                                        // all joined here
    std::cout << "hits " << hits << '\n';

    Channel<int> ch;
    std::jthread producer{[&ch] { for (int i = 1; i <= 3; ++i) ch.send(i * 10); ch.send(-1); }};
    for (int v = ch.receive(); v != -1; v = ch.receive())
        std::cout << "got " << v << '\n';

    std::vector<int> data(1000);
    std::iota(data.begin(), data.end(), 1);
    auto half = data.begin() + 500;
    auto left = std::async(std::launch::async, [&] { return std::accumulate(data.begin(), half, 0); });
    int right = std::accumulate(half, data.end(), 0);
    std::cout << "sum " << left.get() + right << '\n';
}`,
  gotchas: [
    "Two threads touching the same variable, with at least one writing and no lock or atomic, is undefined behavior. Test with -fsanitize=thread.",
    "Destroying a std::thread that wasn't joined or detached ends the program. jthread avoids that.",
    "Always pass a predicate to cv.wait; threads can wake up without being notified.",
    "Name your lock: std::scoped_lock{m}; without a name unlocks immediately.",
  ],
  docs: [["cppreference: concurrency support library", "https://en.cppreference.com/w/cpp/thread"], ["cppreference: std::condition_variable", "https://en.cppreference.com/w/cpp/thread/condition_variable"], ["Core Guidelines: concurrency", "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#s-concurrency"]],
  see: ["lambdas", "sanitizers-gdb"],
},
{
  id: "cpp-files", title: "Files, Paths & Time", cat: "Concurrency & I/O",
  tags: ["fstream", "filesystem", "chrono", "ifstream", "stringstream", "duration"], std: "C++20",
  sum: "Stream-based file access, std::filesystem for paths and folders, and std::chrono for type-safe durations.",
  syn: [
    ["std::ifstream in{path}; if (!in) ...", "Open for reading and check."],
    ["while (std::getline(in, line))", "Read lines."],
    ["std::ofstream out{path, std::ios::app};", "Append (the default replaces)."],
    ["std::ios::binary", "Raw bytes, no newline translation."],
    ["fs::path p = dir / \"log.txt\";", "Join paths."],
    ["fs::exists(p), fs::file_size(p)", "Check, size."],
    ["fs::create_directories(p), fs::remove_all(p)", "Make folders; delete a tree."],
    ["for (auto& e : fs::directory_iterator(dir))", "List a folder."],
    ["auto t0 = std::chrono::steady_clock::now();", "Start timing."],
    ["using namespace std::chrono_literals; 250ms", "Duration literals."],
  ],
  code: String.raw`#include <chrono>
#include <filesystem>
#include <fstream>
#include <iostream>
#include <sstream>
#include <string>

namespace fs = std::filesystem;
using namespace std::chrono_literals;

int main()
{
    const fs::path dir = "demo_logs";
    fs::create_directories(dir);
    const fs::path file = dir / "run1.csv";

    {
        std::ofstream out{file};
        out << "t,temp\n0,21.5\n1,22.5\n";
    }                                         // closed here

    std::ifstream in{file};
    if (!in) {
        std::cerr << "can't open " << file << '\n';
        return 1;
    }
    std::string line;
    std::getline(in, line);                   // header
    while (std::getline(in, line)) {
        std::istringstream row{line};
        int t;
        char comma;
        double temp;
        if (row >> t >> comma >> temp)
            std::cout << "t=" << t << " temp=" << temp << '\n';
    }
    in.close();

    for (const auto& entry : fs::directory_iterator(dir))
        std::cout << entry.path().filename().string() << ' ' << entry.file_size() << " bytes\n";
    std::cout << file.stem().string() << ' ' << file.extension().string() << '\n';
    fs::remove_all(dir);

    auto total = 2min + 30s;
    std::cout << total.count() << " s = "
              << std::chrono::duration_cast<std::chrono::milliseconds>(total).count() << " ms\n";
}`,
  gotchas: ["Printing an fs::path adds quotes; use .string() for plain text.", "Measure elapsed time with steady_clock. system_clock can jump when the clock is adjusted.", "in >> word leaves the newline behind, so a getline right after it reads an empty line. Call in.ignore() between them."],
  docs: [["cppreference: std::filesystem", "https://en.cppreference.com/w/cpp/filesystem"], ["cppreference: std::basic_fstream", "https://en.cppreference.com/w/cpp/io/basic_fstream"], ["cppreference: std::chrono", "https://en.cppreference.com/w/cpp/chrono"]],
  see: ["c-files", "cpp-strings"],
},
{
  id: "cmake", title: "Building with CMake", cat: "Build & debug", lang: "bash",
  tags: ["cmake", "make", "ninja", "build system", "target", "library", "FetchContent"],
  sum: "Describe your targets once and CMake generates build files for any platform or IDE.",
  syn: [
    ["cmake -S . -B build -DCMAKE_BUILD_TYPE=Release", "Configure into build/."],
    ["cmake --build build -j", "Compile in parallel."],
    ["ctest --test-dir build --output-on-failure", "Run tests."],
    ["add_executable(app main.cpp)", "A program."],
    ["add_library(core src/core.cpp)", "A library."],
    ["target_link_libraries(app PRIVATE core)", "Link it."],
    ["target_include_directories(core PUBLIC include)", "Header folder."],
    ["target_compile_features(core PUBLIC cxx_std_20)", "Language version."],
    ["find_package(Threads REQUIRED)", "Use an installed library."],
  ],
  code: String.raw`mkdir -p demo/src demo/include && cd demo

cat > CMakeLists.txt <<'EOF'
cmake_minimum_required(VERSION 3.20)
project(demo LANGUAGES CXX)

add_library(core src/core.cpp)
target_include_directories(core PUBLIC include)
target_compile_features(core PUBLIC cxx_std_20)
target_compile_options(core PRIVATE -Wall -Wextra)

add_executable(app src/main.cpp)
target_link_libraries(app PRIVATE core)

enable_testing()
add_test(NAME smoke COMMAND app)
EOF

cat > include/core.hpp <<'EOF'
#pragma once
int twice(int x);
EOF

cat > src/core.cpp <<'EOF'
#include "core.hpp"
int twice(int x) { return 2 * x; }
EOF

cat > src/main.cpp <<'EOF'
#include "core.hpp"
#include <iostream>
int main() { std::cout << twice(21) << '\n'; }
EOF

cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build
./build/app`,
  norun: "It creates a demo/ folder and needs CMake installed.",
  gotchas: ["Always set CMAKE_BUILD_TYPE with Make or Ninja. Left empty, you get neither optimization nor debug info.", "Use the target_* commands. Global ones such as include_directories affect everything.", "Keep build/ out of Git. If CMake acts strangely, delete the folder and configure again."],
  docs: [["CMake tutorial", "https://cmake.org/cmake/help/latest/guide/tutorial/index.html"], ["CMAKE_BUILD_TYPE", "https://cmake.org/cmake/help/latest/variable/CMAKE_BUILD_TYPE.html"]],
  see: ["c-program", "sanitizers-gdb"],
},
{
  id: "sanitizers-gdb", title: "Sanitizers, gdb & Debugging", cat: "Build & debug", lang: "bash",
  tags: ["asan", "ubsan", "tsan", "valgrind", "gdb", "lldb", "segfault", "clang-tidy"],
  sum: "Most memory bugs point at themselves once you build with sanitizers. Use a debugger for the rest.",
  syn: [
    ["-fsanitize=address,undefined -g", "Catch overflows, use after free and undefined behavior."],
    ["-fsanitize=thread -g", "Catch data races. Use separately from address."],
    ["valgrind --leak-check=full ./app", "Leaks, without recompiling (slower)."],
    ["gdb --args ./app arg1", "Debug with arguments (lldb -- ./app arg1 on macOS)."],
    ["break main.c:42, run, bt", "Stop at a line, start, show the call stack."],
    ["next, step, finish, continue", "Over, into, out, go on."],
    ["print x, info locals, watch x", "Inspect; stop when x changes."],
    ["-O0 -g  vs  -O2 -DNDEBUG", "Debug build vs release build."],
  ],
  code: String.raw`cat > bug.c <<'EOF'
#include <stdio.h>
#include <stdlib.h>
int main(void)
{
    int *a = malloc(3 * sizeof *a);
    for (int i = 0; i <= 3; i++)      /* one step too far */
        a[i] = i;
    printf("%d\n", a[2]);
    free(a);
    return 0;
}
EOF

gcc -g -fsanitize=address,undefined bug.c -o bug
./bug
# ==ERROR: AddressSanitizer: heap-buffer-overflow ...
# WRITE of size 4 ...  #0 in main bug.c:7      <- the exact line

gcc -g -O0 bug.c -o bug
gdb -batch -ex "break bug.c:7 if i == 3" -ex run -ex "info locals" ./bug`,
  norun: "It builds a deliberately broken program, and the output includes addresses that change on every run.",
  gotchas: ["Sanitizers only see code that runs, so exercise the failing path.", "Sanitized builds are slower and use more memory. Don't ship them.", "'Works in debug, breaks in release' usually means undefined behavior. Run the sanitizers first."],
  docs: [["AddressSanitizer (Clang)", "https://clang.llvm.org/docs/AddressSanitizer.html"], ["GCC instrumentation options", "https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html"], ["GDB documentation", "https://sourceware.org/gdb/current/onlinedocs/gdb.html/"]],
  see: ["c-memory", "threads-mutex"],
});

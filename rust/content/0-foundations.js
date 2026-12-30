// Foundations: seven short lessons, in order. Same steps in every guide, so they can be compared.
ENTRIES.push(
{
  id: "first-program", lesson: 1, title: "Your First Program", tags: ["start", "install", "println", "comment", "cargo"],
  sum: "Print something, compile it, and see what an error looks like.",
  steps: [
    "Install Rust from rustup.rs, then check it in a terminal: rustc --version.",
    "Save the code below as hello.rs. Compile it with rustc hello.rs, then run ./hello (on Windows: hello.exe).",
    "Every program starts in fn main().",
    "println! prints a line. Each { } in the text is replaced by the next value.",
    "Anything after // is a comment: a note for people.",
  ],
  syn: [["fn main() { }", "Where the program starts."], ["println!(\"hi\");", "Print a line. The ! is part of the name."], ["println!(\"{}\", x);", "Print a value."], ["// note", "Comment."]],
  code: String.raw`fn main() {
    // My first program
    println!("Hello!");
    println!("2 + 3 is {}", 2 + 3);
}`,
  task: "Print your name on one line and the result of 12 * 12 on the next.",
  solution: String.raw`fn main() {
    println!("Ada");
    println!("{}", 12 * 12);
}`,
  gotchas: ["Statements end with a semicolon.", "The compiler's messages are long but good. Read the first one: it often shows the exact fix.", "Real projects use Cargo: cargo new hello, then cargo run."],
  docs: [["The Rust Book: Hello, World!", "https://doc.rust-lang.org/book/ch01-02-hello-world.html"], ["Install Rust", "https://rustup.rs/"]], ref: [["rust-cargo", "Cargo & Tools"]],
},
{
  id: "first-variables", lesson: 2, title: "Variables & Math", tags: ["let", "mut", "i32", "f64", "beginner"],
  sum: "Give values a name. In Rust they can't change unless you say so.",
  steps: [
    "let name = value; stores a value. Rust works out the type.",
    "Add mut to be able to change it later: let mut count = 4;",
    "Whole numbers are i32, decimals are f64. They don't mix: turn one into the other with as f64.",
    "You can put a variable's name inside the braces: {item}. {total:.1} shows one decimal.",
  ],
  syn: [["let x = 5;", "Store a value that won't change."], ["let mut x = 5;", "Store one that can."], ["x += 1;", "Change it. Needs mut."], ["count as f64", "Whole number to decimal."], ["{x:.2}", "Show two decimals."]],
  code: String.raw`fn main() {
    let item = "sensor";
    let mut count = 4;
    let price = 2.50;

    let total = count as f64 * price;
    println!("{count} {item}s cost {total:.1} dollars");

    count += 1; // one more
    println!("now there are {count}");

    println!("7 / 2 = {}", 7 / 2);
    println!("7.0 / 2.0 = {}", 7.0 / 2.0);
}`,
  task: "Store a temperature in Celsius (say 25.0), convert it with F = C * 9 / 5 + 32, and print both.",
  solution: String.raw`fn main() {
    let celsius = 25.0;
    let fahrenheit = celsius * 9.0 / 5.0 + 32.0;
    println!("{celsius} C is {fahrenheit} F");
}`,
  gotchas: ["'cannot assign twice to immutable variable' means you forgot mut.", "7 / 2 is 3: dividing whole numbers drops the decimals.", "2.5 * 4 is an error. Write 2.5 * 4.0."],
  docs: [["The Rust Book: variables", "https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html"], ["Data types", "https://doc.rust-lang.org/book/ch03-02-data-types.html"]], ref: [["rust-basics", "Variables, Types & Printing"]],
},
{
  id: "first-decisions", lesson: 3, title: "Decisions with if", tags: ["if", "else", "comparison", "bool", "beginner"],
  sum: "Run different code depending on a condition.",
  steps: [
    "A condition is something that's true or false, such as temp > 30. It needs no parentheses.",
    "The braces { } are always required, even around one line.",
    "else if adds another condition. else catches everything left over.",
    "Join conditions with && (and), || (or), ! (not).",
  ],
  syn: [["if x > 10 { }", "Run the block when true."], ["else if x > 5 { }", "Otherwise, if this is true."], ["else { }", "Otherwise."], ["== != < <= > >=", "Compare."], ["let y = if a { 1 } else { 2 };", "if can give back a value."]],
  code: String.raw`fn main() {
    let temp = 28;

    if temp > 30 {
        println!("hot");
    } else if temp > 20 {
        println!("comfortable");
    } else {
        println!("cold");
    }

    let door_open = true;
    if temp > 25 && door_open {
        println!("close the door");
    }
}`,
  task: "Given a score, print A for 90 and up, B for 80 and up, and otherwise 'keep going'. Try 85.",
  solution: String.raw`fn main() {
    let score = 85;

    if score >= 90 {
        println!("A");
    } else if score >= 80 {
        println!("B");
    } else {
        println!("keep going");
    }
}`,
  gotchas: ["The condition must be a real true or false. if count is an error; write if count > 0."],
  docs: [["The Rust Book: control flow", "https://doc.rust-lang.org/book/ch03-05-control-flow.html"]], ref: [["rust-control", "if, match & Loops"]],
},
{
  id: "first-loops", lesson: 4, title: "Loops", tags: ["for", "while", "range", "repeat", "beginner"],
  sum: "Repeat work without copying code.",
  steps: [
    "for i in 0..3 runs the block with i set to 0, 1, 2. It stops before 3.",
    "Add = to include the last number: 1..=5 gives 1 to 5.",
    "while repeats as long as its condition is true.",
    "To add things up, start a mut total at 0 before the loop.",
  ],
  syn: [["for i in 0..5 { }", "0, 1, 2, 3, 4."], ["for i in 1..=5 { }", "1, 2, 3, 4, 5."], ["while x > 0 { }", "Repeat while true."], ["loop { }", "Repeat until break."], ["break;", "Leave the loop now."]],
  code: String.raw`fn main() {
    for i in 0..3 {
        println!("step {i}");
    }

    let mut total = 0;
    for n in 1..=5 {
        total += n;
    }
    println!("1 + 2 + 3 + 4 + 5 = {total}");

    let mut countdown = 3;
    while countdown > 0 {
        println!("{countdown}");
        countdown -= 1;
    }
    println!("go");
}`,
  task: "Print the 7 times table from 7 x 1 to 7 x 5.",
  solution: String.raw`fn main() {
    for n in 1..=5 {
        println!("7 x {n} = {}", 7 * n);
    }
}`,
  gotchas: ["0..5 doesn't include 5. 0..=5 does.", "Rust has no i++. Write i += 1.", "If a loop never ends, press Ctrl+C to stop it."],
  docs: [["The Rust Book: loops", "https://doc.rust-lang.org/book/ch03-05-control-flow.html#repetition-with-loops"]], ref: [["rust-control", "if, match & Loops"]],
},
{
  id: "first-functions", lesson: 5, title: "Functions", tags: ["fn", "return", "parameter", "beginner"],
  sum: "Name a piece of work so you can reuse it.",
  steps: [
    "fn name(inputs) -> type defines a function. You must write the type of every input and of the result.",
    "The last line, without a semicolon, is the result.",
    "return gives a result early.",
    "Functions can go in any order. main can use ones written below it.",
  ],
  syn: [["fn area(w: i32, h: i32) -> i32", "Two whole numbers in, one out."], ["w * h", "Last line, no semicolon: the result."], ["return x;", "Leave now with a result."], ["let a = area(3, 4);", "Call it and keep the result."], ["&str", "The type of a piece of text."]],
  code: String.raw`fn area(width: i32, height: i32) -> i32 {
    width * height
}

fn describe(width: i32, height: i32) -> &'static str {
    let size = area(width, height); // functions can use other functions
    if size > 50 {
        return "large";
    }
    "small"
}

fn main() {
    println!("{}", area(3, 4));
    println!("{} {}", describe(3, 4), describe(10, 8));
}`,
  task: "Write is_even(n) that returns true or false. Hint: n % 2 is the remainder after dividing by 2.",
  solution: String.raw`fn is_even(n: i32) -> bool {
    n % 2 == 0
}

fn main() {
    println!("{} {}", is_even(10), is_even(7));
}`,
  gotchas: ["A semicolon after the last line turns the result into nothing, and you get 'expected i32, found ()'.", "&'static str just means text written directly in the program. You can ignore the 'static part for now."],
  docs: [["The Rust Book: functions", "https://doc.rust-lang.org/book/ch03-03-how-functions-work.html"]], ref: [["rust-basics", "Variables, Types & Printing"], ["rust-ownership", "Ownership & Borrowing"]],
},
{
  id: "first-lists", lesson: 6, title: "Lists (Vec)", tags: ["vec", "push", "index", "borrow", "beginner"],
  sum: "Keep many values under one name and loop over them.",
  steps: [
    "vec![3, 5, 8] makes a list that can grow. Its type is called Vec.",
    "Positions start at 0, so items[0] is the first one.",
    "push adds to the end. len() gives the number of items.",
    "for x in &items visits every item. The & means look, don't take: without it the list is used up by the loop.",
  ],
  syn: [["let mut items = vec![3, 5, 8];", "Create."], ["items[0], items[items.len() - 1]", "First, last."], ["items.push(9);", "Add to the end."], ["items.len()", "How many."], ["for x in &items { }", "Visit each one."]],
  code: String.raw`fn main() {
    let mut temps = vec![21.5, 23.0, 19.5];
    temps.push(24.0);

    println!("first: {} last: {}", temps[0], temps[temps.len() - 1]);
    println!("how many: {}", temps.len());

    let mut sum = 0.0;
    for t in &temps {
        sum += t;
        if *t > 22.0 {
            println!("{t} is warm");
        }
    }
    println!("average: {}", sum / temps.len() as f64);
}`,
  task: "From [4, 9, 2, 7], find the largest number with a loop, without using max().",
  solution: String.raw`fn main() {
    let numbers = vec![4, 9, 2, 7];

    let mut largest = numbers[0];
    for n in &numbers {
        if *n > largest {
            largest = *n;
        }
    }
    println!("{largest}");
}`,
  gotchas: ["Inside for t in &temps, t points at the value. *t is the value itself.", "'borrow of moved value' means a loop or function took the list. Add & to lend it instead.", "Asking for a position that isn't there stops the program with 'index out of bounds'."],
  docs: [["The Rust Book: vectors", "https://doc.rust-lang.org/book/ch08-01-vectors.html"], ["The Rust Book: ownership", "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html"]], ref: [["rust-collections", "Vec, HashMap & HashSet"], ["rust-ownership", "Ownership & Borrowing"]],
},
{
  id: "first-project", lesson: 7, title: "Project: Temperature Report", tags: ["project", "practice", "beginner"],
  sum: "Put lessons 1 to 6 together in one small program.",
  steps: [
    "Break the problem down: average the readings, label each one, print a report.",
    "&[f64] means a list of decimals that the function only looks at.",
    "enumerate() gives each item its number, starting at 0.",
    "Build it a piece at a time and run it after every step.",
  ],
  code: String.raw`fn average(values: &[f64]) -> f64 {
    let mut total = 0.0;
    for v in values {
        total += v;
    }
    total / values.len() as f64
}

fn label(temp: f64) -> &'static str {
    if temp >= 25.0 {
        "hot"
    } else if temp >= 20.0 {
        "ok"
    } else {
        "cold"
    }
}

fn main() {
    let readings = vec![18.5, 22.0, 26.5, 21.0];

    println!("Temperature report");
    for (i, temp) in readings.iter().enumerate() {
        println!("{}: {temp:.1} {}", i + 1, label(*temp));
    }
    println!("average: {:.1}", average(&readings));
}`,
  task: "Add a function count_hot(values) that returns how many readings are labeled hot, and print the result.",
  solution: String.raw`fn count_hot(values: &[f64]) -> i32 {
    let mut count = 0;
    for v in values {
        if *v >= 25.0 {
            count += 1;
        }
    }
    count
}

fn main() {
    let readings = vec![18.5, 22.0, 26.5, 21.0];
    println!("hot readings: {}", count_hot(&readings));
}`,
  gotchas: ["The average of an empty list is NaN (not a number), because it divides 0 by 0. Real programs check for an empty list first."],
  docs: [["The Rust Book", "https://doc.rust-lang.org/book/"], ["Rustlings: small exercises", "https://rustlings.rust-lang.org/"]], ref: [["rust-structs-enums", "Structs & Enums"], ["rust-errors", "Option, Result & Errors"], ["rust-iterators", "Iterators & Closures"]],
});

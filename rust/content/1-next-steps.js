// Next steps: lessons 8 to 14.
ENTRIES.push(
{
  id: "next-lookup", lesson: 8, part: "Next steps", title: "Maps", tags: ["btreemap", "hashmap", "key", "entry", "lookup"],
  sum: "Store values under a name instead of a position, and look them up instantly.",
  steps: [
    "use std::collections::BTreeMap; at the top brings in a map that keeps its keys in order. HashMap is a bit faster but has no order.",
    "insert adds a pair, or replaces the value if the key is already there.",
    "stock[\"mcu\"] reads a value, but stops the program if the key is missing.",
    "get gives an Option: Some(value) if it's there, None if it isn't. if let handles both.",
    "To change a value in place, *stock.get_mut(\"led\").unwrap() -= 5. The * means the value itself, and unwrap means I'm sure it's there.",
  ],
  syn: [["let mut m = BTreeMap::new();", "Create."], ["m.insert(\"a\", 1);", "Add or replace."], ["m[\"a\"]", "Read; stops if it's missing."], ["if let Some(v) = m.get(\"a\") { }", "Read if it's there."], ["m.contains_key(\"a\")", "Is the key there?"], ["*m.entry(\"a\").or_insert(0) += 1;", "Start at 0 if new, then add 1."], ["for (k, v) in &m { }", "Visit every pair."]],
  code: String.raw`use std::collections::BTreeMap;

fn main() {
    let mut stock = BTreeMap::from([("led", 40), ("cap", 12), ("mcu", 3)]);

    println!("mcu: {}", stock["mcu"]);
    stock.insert("fan", 5); // add a new one
    *stock.get_mut("led").unwrap() -= 5; // change one

    if let Some(count) = stock.get("relay") {
        println!("relay: {count}");
    } else {
        println!("no relay");
    }

    for (part, count) in &stock {
        println!("{part} {count}");
    }
    println!("kinds of parts: {}", stock.len());
}`,
  task: "Count how many times each letter appears in the word banana, and print each letter with its count.",
  solution: String.raw`use std::collections::BTreeMap;

fn main() {
    let mut counts = BTreeMap::new();
    for letter in "banana".chars() {
        *counts.entry(letter).or_insert(0) += 1;
    }
    for (letter, n) in &counts {
        println!("{letter} {n}");
    }
}`,
  gotchas: ["unwrap stops the program if there's nothing inside. Fine while learning, but use if let when the key might be missing.", "Write &stock in the loop. Without the &, the loop uses the map up."],
  docs: [["The Rust Book: hash maps", "https://doc.rust-lang.org/book/ch08-03-hash-maps.html"], ["BTreeMap", "https://doc.rust-lang.org/std/collections/struct.BTreeMap.html"]], ref: [["rust-collections", "Vec, HashMap & HashSet"]],
},
{
  id: "next-text", lesson: 9, title: "Working with Text", tags: ["string", "str", "split", "trim", "parse"],
  sum: "Clean text up, take it apart, and turn pieces of it into numbers.",
  steps: [
    "Rust has two kinds of text. &str looks at text that lives somewhere else. String owns its text and can grow.",
    "Text in quotes is a &str. Methods that build new text, such as to_uppercase, give a String.",
    "trim() removes spaces from both ends. Do it first with anything a person or a file gave you.",
    "split_once('=') cuts at the first = and gives both parts, or None if there's no =.",
    "parse turns text into a number. It can fail, so for now unwrap says stop if it does. Lesson 11 does better.",
  ],
  syn: [["s.trim()", "Remove spaces at both ends."], ["s.to_uppercase(), s.to_lowercase()", "Change case."], ["s.split(',')", "Go through the pieces."], ["s.split_once('=')", "Cut in two at the first =."], ["items.join(\"-\")", "Glue a list together."], ["s.replace(\"a\", \"b\")", "Replace every a."], ["s.contains(\"x\")", "Does it contain x?"], ["let n: f64 = s.parse().unwrap();", "Text to a decimal."]],
  code: String.raw`fn main() {
    let raw = "  Temp=21.5  ";
    let clean = raw.trim();
    println!("[{clean}] has {} characters", clean.len());
    println!("{}", clean.to_uppercase());

    if let Some((name, value)) = clean.split_once('=') {
        println!("name: {name}");
        let number: f64 = value.parse().unwrap();
        println!("one more: {}", number + 1.0);
    }

    println!("{}", clean.replace("Temp", "Temperature"));
    println!("{}", ["red", "green", "blue"].join("-"));
}`,
  task: "From the text 'ada lovelace', print the initials in capitals: AL.",
  solution: String.raw`fn main() {
    let mut initials = String::new();
    for word in "ada lovelace".split(' ') {
        initials += &word[0..1].to_uppercase();
    }
    println!("{initials}");
}`,
  gotchas: ["len() counts bytes, not letters: \"é\".len() is 2. Use chars().count() for letters.", "text[0] doesn't work, for the same reason. &text[0..1] works when the first letter is a plain one.", "'expected String, found &str' is fixed with .to_string()."],
  docs: [["The Rust Book: strings", "https://doc.rust-lang.org/book/ch08-02-strings.html"], ["str: every method", "https://doc.rust-lang.org/std/primitive.str.html"]], ref: [["rust-strings", "String & &str"]],
},
{
  id: "next-files", lesson: 10, title: "Read & Write Files", tags: ["fs", "write", "read", "append", "lines"],
  sum: "Keep data after your program ends, and read data that something else saved.",
  steps: [
    "std::fs::write replaces a whole file in one step. read_to_string reads one.",
    "To add to the end, open the file with OpenOptions and write with writeln!.",
    "lines() goes through the text one line at a time.",
    "File work can fail. Let main return std::io::Result<()>, and put a ? after each step that can fail.",
    "? means: if this failed, stop here and report the error. Ok(()) at the end means all went well.",
  ],
  syn: [["fs::write(\"a.txt\", \"hi\\n\")?;", "Write, replacing the file."], ["fs::read_to_string(\"a.txt\")?", "The whole file as text."], ["for line in text.lines() { }", "One line at a time."], ["OpenOptions::new().append(true).open(\"a.txt\")?", "Open to add to the end."], ["writeln!(file, \"{n}\")?;", "Write one line."], ["fn main() -> std::io::Result<()>", "Lets you use ? in main."]],
  code: String.raw`use std::fs::{self, OpenOptions};
use std::io::Write;

fn main() -> std::io::Result<()> {
    fs::write("temps.txt", "21.5\n23.0\n")?; // start a new file

    let mut file = OpenOptions::new().append(true).open("temps.txt")?;
    writeln!(file, "19.5")?; // add to the end

    let mut total = 0.0;
    let mut count = 0;
    for line in fs::read_to_string("temps.txt")?.lines() {
        let value: f64 = line.parse().unwrap();
        println!("read {value:.1}");
        total += value;
        count += 1;
    }
    println!("lines: {count} sum: {total:.1}");
    Ok(())
}`,
  task: "Write the numbers 4, 9, 2, 7 and 5 to a file, one per line. Then read the file and print how many lines it has and the largest number.",
  solution: String.raw`use std::fs;

fn main() -> std::io::Result<()> {
    let mut text = String::new();
    for n in [4, 9, 2, 7, 5] {
        text += &format!("{n}\n");
    }
    fs::write("numbers.txt", text)?;

    let mut numbers: Vec<i32> = Vec::new();
    for line in fs::read_to_string("numbers.txt")?.lines() {
        numbers.push(line.parse().unwrap());
    }
    println!("lines: {}", numbers.len());
    println!("largest: {}", numbers.iter().max().unwrap());
    Ok(())
}`,
  gotchas: ["fs::write erases an existing file without asking.", "'No such file or directory' usually means the program is running in another folder.", "'the ? operator can only be used in a function that returns Result' means you forgot the -> std::io::Result<()>."],
  docs: [["std::fs", "https://doc.rust-lang.org/std/fs/"], ["The Rust Book: reading a file", "https://doc.rust-lang.org/book/ch12-02-reading-a-file.html"]], ref: [["rust-files", "Files, Arguments & Input"]],
},
{
  id: "next-errors", lesson: 11, title: "When Things Go Wrong", tags: ["result", "ok", "err", "match", "panic"],
  sum: "In Rust, a function that can fail says so in its type, and you decide what happens.",
  steps: [
    "A Result is either Ok(value) or Err(problem). You can't use the value without opening it.",
    "match opens it: one arm for Ok, one for Err. The compiler makes sure you handle both.",
    "unwrap skips the check and stops the program on Err. That's called a panic.",
    "Your own functions can return Result<f64, String>: a number if it worked, a message if it didn't.",
  ],
  syn: [["match x { Ok(v) => ..., Err(e) => ... }", "Handle both cases."], ["if let Ok(v) = x { }", "Only care about success."], ["x.unwrap_or(0.0)", "The value, or 0.0 if it failed."], ["fn f() -> Result<f64, String>", "A function that can fail."], ["Err(\"why\".to_string())", "Report a problem."], ["x?", "Pass the error on to whoever called you."]],
  code: String.raw`fn main() {
    for text in ["21.5", "n/a", "19"] {
        match text.parse::<f64>() {
            Ok(value) => println!("ok: {value:.1}"),
            Err(_) => println!("skipped: {text}"),
        }
    }

    match std::fs::read_to_string("missing.txt") {
        Ok(text) => println!("{text}"),
        Err(_) => println!("there is no missing.txt"),
    }

    println!("still running");
}`,
  task: "Write safe_divide(a, b) that prints the result, or 'can't divide by zero' when b is 0. Try it with 10 and 4, then with 1 and 0.",
  solution: String.raw`fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        return Err("can't divide by zero".to_string());
    }
    Ok(a / b)
}

fn safe_divide(a: f64, b: f64) {
    match divide(a, b) {
        Ok(result) => println!("{result}"),
        Err(message) => println!("{message}"),
    }
}

fn main() {
    safe_divide(10.0, 4.0);
    safe_divide(1.0, 0.0);
}`,
  gotchas: ["Dividing whole numbers by zero is a panic. Dividing decimals gives inf.", "Err(_) throws the reason away. Write Err(e) and print {e} to see it.", "Option is for something that may be missing, Result for something that may fail."],
  docs: [["The Rust Book: error handling", "https://doc.rust-lang.org/book/ch09-00-error-handling.html"], ["Result", "https://doc.rust-lang.org/std/result/"]], ref: [["rust-errors", "Option, Result & Errors"]],
},
{
  id: "next-types", lesson: 12, title: "Structs & Methods", tags: ["struct", "impl", "method", "self", "field"],
  sum: "Keep data that belongs together in one thing, along with the functions that use it.",
  steps: [
    "struct Sensor { ... } defines a type. Each field has a name and a type.",
    "Sensor { name: ..., temp: ... } makes one. You must fill in every field.",
    "Put its functions in an impl Sensor block. &self as the first input means the method looks at this object.",
    "By custom, a function called new makes one for you: Sensor::new(...).",
    "To change a field later, the variable has to be mut.",
  ],
  syn: [["struct Point { x: i32, y: i32 }", "Define a type."], ["let p = Point { x: 1, y: 2 };", "Make one."], ["p.x", "Read a field."], ["impl Point { ... }", "Its functions go here."], ["fn len(&self) -> i32", "A method that only looks."], ["fn grow(&mut self)", "A method that changes it."], ["#[derive(Debug)]", "On the line above struct: lets you print it with {:?}."]],
  code: String.raw`struct Sensor {
    name: String,
    temp: f64,
    limit: f64,
}

impl Sensor {
    fn new(name: &str, temp: f64, limit: f64) -> Sensor {
        Sensor { name: name.to_string(), temp, limit }
    }

    fn status(&self) -> &str {
        if self.temp > self.limit { "HIGH" } else { "ok" }
    }
}

fn main() {
    let mut kitchen = Sensor::new("kitchen", 21.5, 25.0);
    let oven = Sensor::new("oven", 180.0, 90.0);

    for s in [&kitchen, &oven] {
        println!("{} {:.1} {}", s.name, s.temp, s.status());
    }

    kitchen.temp = 26.0; // change one; the other stays the same
    println!("kitchen is now {}", kitchen.status());
}`,
  task: "Make a type for a rectangle with a width and a height, and a function or method that gives its area. Print the area of a 3 by 4 rectangle.",
  solution: String.raw`struct Rectangle {
    width: i32,
    height: i32,
}

impl Rectangle {
    fn area(&self) -> i32 {
        self.width * self.height
    }
}

fn main() {
    let r = Rectangle { width: 3, height: 4 };
    println!("{}", r.area());
}`,
  gotchas: ["let b = a; moves a struct: a can't be used afterwards. Add #[derive(Clone)] and write a.clone() for a copy.", "println!(\"{}\", sensor) doesn't work on your own type. Derive Debug and use {:?}.", "Use String, not &str, for text in a struct until you've read about lifetimes."],
  docs: [["The Rust Book: structs", "https://doc.rust-lang.org/book/ch05-00-structs.html"], ["Methods", "https://doc.rust-lang.org/book/ch05-03-method-syntax.html"]], ref: [["rust-structs-enums", "Structs & Enums"], ["rust-traits", "Traits & Generics"]],
},
{
  id: "next-sort", lesson: 13, title: "Sort & Filter", tags: ["sort", "sort_by_key", "closure", "iterator", "filter"],
  sum: "Put things in order, pick the ones you want, and find the biggest.",
  steps: [
    "words.sort() sorts whole numbers or text, right in the list.",
    "Decimals need sort_by(|a, b| a.total_cmp(b)), because a decimal can be NaN (not a number), which has no place in an order.",
    "|room| room.1 is a closure, a small function without a name. It takes a room and gives back its second part.",
    "iter() goes through a list, filter keeps the items that pass a test, map changes each one, and collect puts the results in a new list.",
  ],
  syn: [["v.sort();", "Whole numbers or text."], ["v.sort_by(|a, b| b.total_cmp(a));", "Decimals, largest first."], ["v.sort_by_key(|r| r.1);", "By the second part of each."], ["v.reverse();", "Turn it around."], ["v.iter().filter(|x| **x > 20)", "Keep only some."], ["v.iter().max_by_key(|r| r.1)", "The one with the largest second part."], ["let w: Vec<_> = ....collect();", "Put the results in a list."]],
  code: String.raw`fn main() {
    let mut temps: Vec<f64> = vec![21.5, 19.0, 26.5, 23.0];
    temps.sort_by(|a, b| a.total_cmp(b));
    println!("sorted: {temps:?}");
    temps.reverse();
    println!("largest first: {temps:?}");

    let mut rooms = vec![("kitchen", 21), ("attic", 27), ("cellar", 14)];
    rooms.sort_by_key(|room| room.1);
    for (name, temp) in &rooms {
        println!("{name} {temp}");
    }

    let warm: Vec<&str> = rooms
        .iter()
        .filter(|room| room.1 > 20)
        .map(|room| room.0)
        .collect();
    println!("above 20: {warm:?}");

    let hottest = rooms.iter().max_by_key(|room| room.1).unwrap();
    println!("hottest: {}", hottest.0);
}`,
  task: "Sort the words pear, fig, banana and melon by length, shortest first, and print them.",
  solution: String.raw`fn main() {
    let mut words = vec!["pear", "fig", "banana", "melon"];
    words.sort_by_key(|w| w.len());
    for word in &words {
        println!("{word}");
    }
}`,
  gotchas: ["'the trait bound f64: Ord is not satisfied' means you called sort on decimals. Use total_cmp.", "Nothing happens until you collect, loop or sum. iter().map(...) alone does no work, and the compiler warns you."],
  docs: [["The Rust Book: closures", "https://doc.rust-lang.org/book/ch13-01-closures.html"], ["The Rust Book: iterators", "https://doc.rust-lang.org/book/ch13-02-iterators.html"]], ref: [["rust-iterators", "Iterators & Closures"], ["rust-collections", "Vec, HashMap & HashSet"]],
},
{
  id: "next-project", lesson: 14, title: "Project: Sensor Log", tags: ["project", "practice", "csv", "report"],
  sum: "Read a messy log file, skip the bad lines, and report an average for each room.",
  steps: [
    "The first line only makes a file to work on. In real life the file already exists.",
    "Read it line by line and split each line at the comma. let ... else goes on to the next line if there isn't one.",
    "Turn the second part into a number. If that fails, say so and go on.",
    "Keep a list of readings for each room in a map. entry(...).or_default() starts an empty list the first time.",
    "At the end, go through the rooms and print each average. BTreeMap already has them in order.",
  ],
  code: String.raw`use std::collections::BTreeMap;
use std::fs;

fn average(values: &[f64]) -> f64 {
    values.iter().sum::<f64>() / values.len() as f64
}

fn main() -> std::io::Result<()> {
    fs::write("log.txt", "kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n")?;

    let text = fs::read_to_string("log.txt")?;
    let mut rooms: BTreeMap<&str, Vec<f64>> = BTreeMap::new();
    for (i, line) in text.lines().enumerate() {
        let Some((room, value)) = line.split_once(',') else {
            continue; // no comma: go on to the next line
        };
        match value.parse() {
            Ok(temp) => rooms.entry(room).or_default().push(temp),
            Err(_) => println!("line {} skipped: {value}", i + 1),
        }
    }

    for (room, temps) in &rooms {
        let avg = average(temps);
        let label = if avg >= 25.0 { "HIGH" } else { "ok" };
        println!("{room}: {avg:.1} {label} ({} readings)", temps.len());
    }
    Ok(())
}`,
  task: "From the same log, print only the highest reading and the room it came from. Skip the bad line.",
  solution: String.raw`use std::fs;

fn main() -> std::io::Result<()> {
    fs::write("log.txt", "kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n")?;

    let text = fs::read_to_string("log.txt")?;
    let mut best_room = "";
    let mut best_temp = f64::MIN; // smaller than any reading
    for line in text.lines() {
        if let Some((room, value)) = line.split_once(',') {
            if let Ok(temp) = value.parse::<f64>() {
                if temp > best_temp {
                    best_room = room;
                    best_temp = temp;
                }
            }
        }
    }
    println!("highest: {best_temp:.1} in the {best_room}");
    Ok(())
}`,
  gotchas: ["text has to stay around as long as rooms does, because the room names point into it. The compiler checks this.", "For real CSV files, use the csv crate. It handles commas inside quotes."],
  docs: [["The Rust Book: a command-line project", "https://doc.rust-lang.org/book/ch12-00-an-io-project.html"], ["The csv crate", "https://docs.rs/csv/"]], ref: [["rust-files", "Files, Arguments & Input"], ["rust-errors", "Option, Result & Errors"], ["rust-cargo", "Cargo & Tools"]],
});

// Next steps: lessons 8 to 14.
ENTRIES.push(
{
  id: "next-lookup", lesson: 8, part: "Next steps", title: "Maps", tags: ["map", "treemap", "hashmap", "key", "lookup"],
  sum: "Store values under a name instead of a position, and look them up instantly.",
  steps: [
    "A Map holds pairs of a key and a value. Map<String, Integer> means text keys with whole-number values.",
    "put adds a pair, or replaces the value if the key is already there. get reads it.",
    "get gives null for a missing key. Check with containsKey, or use getOrDefault.",
    "TreeMap keeps the keys in order. HashMap is a little faster but has no order.",
  ],
  syn: [["import java.util.*;", "At the top of the file."], ["Map<String, Integer> m = new TreeMap<>();", "Create, sorted by key."], ["m.put(\"a\", 1);", "Add or replace."], ["m.get(\"a\")", "Read; null if it's missing."], ["m.getOrDefault(\"x\", 0)", "Read, or 0 if it's missing."], ["m.containsKey(\"a\")", "Is the key there?"], ["for (String k : m.keySet())", "Visit every key."]],
  code: String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> stock = new TreeMap<>();
        stock.put("led", 40);
        stock.put("cap", 12);
        stock.put("mcu", 3);

        System.out.println("mcu: " + stock.get("mcu"));
        stock.put("fan", 5);                            // add a new one
        stock.put("led", stock.get("led") - 5);         // change one

        if (stock.containsKey("relay")) {
            System.out.println("relay: " + stock.get("relay"));
        } else {
            System.out.println("no relay");
        }

        for (String part : stock.keySet()) {
            System.out.println(part + " " + stock.get(part));
        }
        System.out.println("kinds of parts: " + stock.size());
    }
}`,
  task: "Count how many times each letter appears in the word banana, and print each letter with its count.",
  solution: String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<Character, Integer> counts = new TreeMap<>();
        for (char letter : "banana".toCharArray()) {
            counts.put(letter, counts.getOrDefault(letter, 0) + 1);
        }
        for (char letter : counts.keySet()) {
            System.out.println(letter + " " + counts.get(letter));
        }
    }
}`,
  gotchas: ["int n = m.get(\"relay\"); crashes with a NullPointerException when the key is missing. Use getOrDefault.", "Inside < > you need Integer and Double, not int and double.", "Don't add or remove keys while looping over the same map."],
  docs: [["Dev.java: maps", "https://dev.java/learn/api/collections-framework/maps/"], ["Map: every method", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html"]], ref: [["java-maps", "Maps"]],
},
{
  id: "next-text", lesson: 9, title: "Working with Text", tags: ["string", "split", "strip", "replace", "join"],
  sum: "Clean text up, take it apart, and turn pieces of it into numbers.",
  steps: [
    "A String has methods: tools you call with a dot, such as text.toUpperCase().",
    "Text never changes in place. Each method gives you new text, so store the result.",
    "strip() removes spaces from both ends. Do it first with anything a person or a file gave you.",
    "split(\"=\") cuts the text at every = and gives an array.",
    "Pieces are still text. Use Double.parseDouble or Integer.parseInt before doing math with them.",
  ],
  syn: [["s.strip()", "Remove spaces at both ends."], ["s.toUpperCase(), s.toLowerCase()", "Change case."], ["s.split(\",\")", "Cut into an array."], ["String.join(\"-\", items)", "Glue pieces together."], ["s.replace(\"a\", \"b\")", "Replace every a."], ["s.contains(\"x\")", "Does it contain x?"], ["s.charAt(0), s.substring(1, 4)", "First character; characters 2 to 4."], ["a.equals(b)", "Same text?"]],
  code: String.raw`public class Main {
    public static void main(String[] args) {
        String raw = "  Temp=21.5  ";
        String clean = raw.strip();
        System.out.println("[" + clean + "] has " + clean.length() + " characters");
        System.out.println(clean.toUpperCase());

        if (clean.contains("=")) {
            String[] parts = clean.split("=");
            System.out.println("name: " + parts[0]);
            System.out.println("one more: " + (Double.parseDouble(parts[1]) + 1));
        }

        System.out.println(clean.replace("Temp", "Temperature"));
        System.out.println(String.join("-", "red", "green", "blue"));
    }
}`,
  task: "From the text 'ada lovelace', print the initials in capitals: AL.",
  solution: String.raw`public class Main {
    public static void main(String[] args) {
        String initials = "";
        for (String word : "ada lovelace".split(" ")) {
            initials += word.substring(0, 1).toUpperCase();
        }
        System.out.println(initials);
    }
}`,
  gotchas: ["Compare text with a.equals(b). a == b asks whether they're the same object, and is often false for equal text.", "split takes a pattern in which some characters are special. To cut at a dot, write split(\"\\\\.\").", "raw.strip(); on its own line does nothing. Store the result."],
  docs: [["Dev.java: strings", "https://dev.java/learn/numbers-strings/strings/"], ["String: every method", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html"]], ref: [["java-strings", "Strings & Text Blocks"]],
},
{
  id: "next-files", lesson: 10, title: "Read & Write Files", tags: ["files", "path", "readAllLines", "writeString", "append"],
  sum: "Keep data after your program ends, and read data that something else saved.",
  steps: [
    "Path.of(\"temps.txt\") names a file. The Files class does the work.",
    "Files.writeString replaces the whole file. Add StandardOpenOption.APPEND to add to the end instead.",
    "Files.readAllLines gives you a list with one text per line.",
    "File work can fail, and Java makes you say so: add throws IOException to main for now. The next lesson handles it properly.",
  ],
  syn: [["import java.io.IOException;", "For errors. Imports go at the top."], ["import java.nio.file.*;", "For Path and Files."], ["Path p = Path.of(\"a.txt\");", "Name a file."], ["Files.writeString(p, \"hi\\n\");", "Write, replacing the file."], ["Files.writeString(p, \"more\\n\", StandardOpenOption.APPEND);", "Add to the end."], ["Files.readAllLines(p)", "A list of lines."], ["Files.exists(p)", "Is it there?"]],
  code: String.raw`import java.io.IOException;
import java.nio.file.*;

public class Main {
    public static void main(String[] args) throws IOException {
        Path file = Path.of("temps.txt");
        Files.writeString(file, "21.5\n23.0\n");                          // start a new file
        Files.writeString(file, "19.5\n", StandardOpenOption.APPEND);     // add to the end

        double total = 0;
        int count = 0;
        for (String line : Files.readAllLines(file)) {
            double value = Double.parseDouble(line);
            System.out.println("read " + value);
            total += value;
            count++;
        }
        System.out.println("lines: " + count + " sum: " + total);
    }
}`,
  task: "Write the numbers 4, 9, 2, 7 and 5 to a file, one per line. Then read the file and print how many lines it has and the largest number.",
  solution: String.raw`import java.io.IOException;
import java.nio.file.*;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Path file = Path.of("numbers.txt");
        int[] numbers = {4, 9, 2, 7, 5};
        String text = "";
        for (int n : numbers) {
            text += n + "\n";
        }
        Files.writeString(file, text);

        List<String> lines = Files.readAllLines(file);
        int largest = Integer.parseInt(lines.get(0));
        for (String line : lines) {
            largest = Math.max(largest, Integer.parseInt(line));
        }
        System.out.println("lines: " + lines.size());
        System.out.println("largest: " + largest);
    }
}`,
  gotchas: ["Without throws IOException you get 'unreported exception ... must be caught or declared to be thrown'.", "NoSuchFileException usually means the program is running in another folder. Path.of(\"\").toAbsolutePath() shows which one.", "readAllLines loads the whole file. For huge files, use Files.newBufferedReader and read a line at a time."],
  docs: [["Dev.java: reading and writing small files", "https://dev.java/learn/java-io/"], ["Files: every method", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html"]], ref: [["java-files", "Files & Paths"]],
},
{
  id: "next-errors", lesson: 11, title: "When Things Go Wrong", tags: ["try", "catch", "throw", "exception", "error"],
  sum: "Handle bad input and missing files without crashing.",
  steps: [
    "When something fails, Java throws an exception. If nobody catches it, the program stops and prints a stack trace.",
    "Read a stack trace from the top: first what went wrong, then the line where it happened.",
    "Put the risky lines in try. If one fails, Java jumps to the matching catch and carries on after it.",
    "Catch the error you expect, such as NumberFormatException, not every Exception.",
    "throw makes an error of your own, for when a method can't do its job.",
  ],
  syn: [["try { ... }", "Try these lines."], ["catch (NumberFormatException e) { ... }", "Run this if that error happened."], ["e.getMessage()", "What it says."], ["finally { ... }", "Always run this, error or not."], ["throw new IllegalArgumentException(\"why\");", "Report a problem to the caller."]],
  code: String.raw`import java.io.IOException;
import java.nio.file.*;

public class Main {
    public static void main(String[] args) {
        String[] texts = {"21.5", "n/a", "19"};
        for (String text : texts) {
            try {
                double value = Double.parseDouble(text);
                System.out.println("ok: " + value);
            } catch (NumberFormatException e) {
                System.out.println("skipped: " + text);
            }
        }

        try {
            System.out.println(Files.readString(Path.of("missing.txt")));
        } catch (IOException e) {
            System.out.println("there is no missing.txt");
        }

        System.out.println("still running");
    }
}`,
  task: "Write safeDivide(a, b) that prints the result, or 'can't divide by zero' when b is 0. Try it with 10 and 4, then with 1 and 0.",
  solution: String.raw`public class Main {
    static void safeDivide(double a, double b) {
        if (b == 0) {
            System.out.println("can't divide by zero");
            return;
        }
        System.out.println(a / b);
    }

    public static void main(String[] args) {
        safeDivide(10, 4);
        safeDivide(1, 0);
    }
}`,
  gotchas: ["Dividing whole numbers by zero throws ArithmeticException. Dividing decimals doesn't: it gives Infinity.", "An empty catch block makes errors disappear, and then you can't find them. At least print something.", "A variable made inside try doesn't exist after it. Declare it before."],
  docs: [["Dev.java: exceptions", "https://dev.java/learn/exceptions/"]], ref: [["java-exceptions", "Exceptions & try-with-resources"], ["optional", "Optional & null"]],
},
{
  id: "next-types", lesson: 12, title: "Classes & Objects", tags: ["class", "object", "constructor", "this", "method"],
  sum: "Keep data that belongs together in one thing, along with the methods that use it.",
  steps: [
    "A class is a plan. new Sensor(\"kitchen\", 21.5, 25) makes an object from it, with its own values.",
    "The variables at the top of the class are its fields. Every object has its own set.",
    "The constructor has the same name as the class and fills the fields in. this.name means the field, name the parameter.",
    "Methods without static belong to an object: oven.status() uses the oven's own values.",
  ],
  syn: [["class Sensor { ... }", "Define a type."], ["String name;", "A field."], ["Sensor(String name) { this.name = name; }", "The constructor."], ["String status() { ... }", "A method."], ["Sensor s = new Sensor(\"oven\");", "Make an object."], ["s.name, s.status()", "Read a field, call a method."], ["record Point(int x, int y) { }", "Shortcut for a class that only holds data."]],
  code: String.raw`public class Main {
    static class Sensor {
        String name;
        double temp;
        double limit;

        Sensor(String name, double temp, double limit) {
            this.name = name;
            this.temp = temp;
            this.limit = limit;
        }

        String status() {
            if (temp > limit) {
                return "HIGH";
            }
            return "ok";
        }
    }

    public static void main(String[] args) {
        Sensor kitchen = new Sensor("kitchen", 21.5, 25);
        Sensor oven = new Sensor("oven", 180.0, 90);

        Sensor[] sensors = {kitchen, oven};
        for (Sensor s : sensors) {
            System.out.println(s.name + " " + s.temp + " " + s.status());
        }

        kitchen.temp = 26.0;            // change one object; the other stays the same
        System.out.println("kitchen is now " + kitchen.status());
    }
}`,
  task: "Make a type for a rectangle with a width and a height, and a function or method that gives its area. Print the area of a 3 by 4 rectangle.",
  solution: String.raw`public class Main {
    record Rectangle(int width, int height) {
        int area() {
            return width * height;
        }
    }

    public static void main(String[] args) {
        Rectangle r = new Rectangle(3, 4);
        System.out.println(r.area());
    }
}`,
  gotchas: ["name = name; in a constructor does nothing. Write this.name = name;.", "'non-static method cannot be referenced from a static context' means you called an object's method without an object.", "Normally each class goes in its own file. Here it sits inside Main, with static, so the example is one file."],
  docs: [["Dev.java: classes and objects", "https://dev.java/learn/classes-objects/"], ["Dev.java: records", "https://dev.java/learn/records/"]], ref: [["java-classes", "Classes & Objects"], ["records", "Records"]],
},
{
  id: "next-sort", lesson: 13, title: "Sort & Filter", tags: ["sort", "comparator", "lambda", "arraylist", "filter"],
  sum: "Put things in order, pick the ones you want, and find the biggest.",
  steps: [
    "Collections.sort(list) sorts numbers or text, smallest first.",
    "To sort objects, say what to compare: list.sort(Comparator.comparing(r -> r.temp())).",
    "r -> r.temp() is a lambda, a small method without a name. It takes a room and gives back its temperature.",
    "To filter, loop over the list and add the ones you want to a new list.",
  ],
  syn: [["Collections.sort(list);", "Smallest first."], ["list.sort(Collections.reverseOrder());", "Largest first."], ["list.sort(Comparator.comparing(r -> r.temp()));", "By something inside each item."], ["Comparator.comparing(...).reversed()", "The other way round."], ["Collections.max(list)", "The largest."], ["new ArrayList<>(List.of(3, 1, 2))", "A list you can change."]],
  code: String.raw`import java.util.*;

public class Main {
    record Room(String name, int temp) { }

    public static void main(String[] args) {
        List<Double> temps = new ArrayList<>(List.of(21.5, 19.0, 26.5, 23.0));
        Collections.sort(temps);
        System.out.println("sorted: " + temps);
        temps.sort(Collections.reverseOrder());
        System.out.println("largest first: " + temps);

        List<Room> rooms = new ArrayList<>(List.of(
            new Room("kitchen", 21), new Room("attic", 27), new Room("cellar", 14)));
        rooms.sort(Comparator.comparing(r -> r.temp()));
        for (Room r : rooms) {
            System.out.println(r.name() + " " + r.temp());
        }

        List<String> warm = new ArrayList<>();
        for (Room r : rooms) {
            if (r.temp() > 20) {
                warm.add(r.name());
            }
        }
        System.out.println("above 20: " + warm);

        Room hottest = rooms.get(rooms.size() - 1);     // last after sorting
        System.out.println("hottest: " + hottest.name());
    }
}`,
  task: "Sort the words pear, fig, banana and melon by length, shortest first, and print them.",
  solution: String.raw`import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> words = new ArrayList<>(List.of("pear", "fig", "banana", "melon"));
        words.sort(Comparator.comparing(w -> w.length()));
        for (String word : words) {
            System.out.println(word);
        }
    }
}`,
  gotchas: ["List.of(...) can't be changed, so sorting it throws UnsupportedOperationException. Wrap it in new ArrayList<>( ).", "Capital letters sort before small ones. Use String.CASE_INSENSITIVE_ORDER to ignore case.", "Streams do all of this in one line. They're worth learning next."],
  docs: [["Dev.java: writing and combining comparators", "https://dev.java/learn/lambdas/writing-comparators/"], ["Comparator", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Comparator.html"]], ref: [["java-lists", "Lists & Sorting"], ["streams", "Streams"]],
},
{
  id: "next-project", lesson: 14, title: "Project: Sensor Log", tags: ["project", "practice", "csv", "report"],
  sum: "Read a messy log file, skip the bad lines, and report an average for each room.",
  steps: [
    "The first line only makes a file to work on. In real life the file already exists.",
    "Read it line by line and split each line at the comma.",
    "Turn the second part into a number. If that fails, say so and go on to the next line.",
    "Keep a list of readings for each room in a map.",
    "At the end, go through the rooms and print each average. TreeMap already has them in order.",
  ],
  code: String.raw`import java.io.IOException;
import java.nio.file.*;
import java.util.*;

public class Main {
    static double average(List<Double> values) {
        double total = 0;
        for (double v : values) {
            total += v;
        }
        return total / values.size();
    }

    public static void main(String[] args) throws IOException {
        Path file = Path.of("log.txt");
        Files.writeString(file, "kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n");

        Map<String, List<Double>> rooms = new TreeMap<>();
        int number = 0;
        for (String line : Files.readAllLines(file)) {
            number++;
            String[] parts = line.split(",");
            double temp;
            try {
                temp = Double.parseDouble(parts[1]);
            } catch (NumberFormatException e) {
                System.out.println("line " + number + " skipped: " + parts[1]);
                continue;                               // go on to the next line
            }
            if (!rooms.containsKey(parts[0])) {
                rooms.put(parts[0], new ArrayList<>());
            }
            rooms.get(parts[0]).add(temp);
        }

        for (String room : rooms.keySet()) {
            List<Double> temps = rooms.get(room);
            double avg = average(temps);
            String label = avg >= 25 ? "HIGH" : "ok";
            System.out.printf("%s: %.1f %s (%d readings)%n", room, avg, label, temps.size());
        }
    }
}`,
  task: "From the same log, print only the highest reading and the room it came from. Skip the bad line.",
  solution: String.raw`import java.io.IOException;
import java.nio.file.*;

public class Main {
    public static void main(String[] args) throws IOException {
        Path file = Path.of("log.txt");
        Files.writeString(file, "kitchen,21.5\nattic,27.0\nkitchen,22.5\ncellar,oops\nattic,29.0\n");

        String bestRoom = "";
        double bestTemp = 0;
        for (String line : Files.readAllLines(file)) {
            String[] parts = line.split(",");
            try {
                double temp = Double.parseDouble(parts[1]);
                if (bestRoom.isEmpty() || temp > bestTemp) {
                    bestRoom = parts[0];
                    bestTemp = temp;
                }
            } catch (NumberFormatException e) {
                // not a number: skip this line
            }
        }
        System.out.println("highest: " + bestTemp + " in the " + bestRoom);
    }
}`,
  gotchas: ["A line without a comma makes parts[1] fail with ArrayIndexOutOfBoundsException. Check parts.length first.", "a ? b : c means: b if a is true, otherwise c."],
  docs: [["Dev.java: learn Java", "https://dev.java/learn/"], ["Formatter: the % codes", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Formatter.html"]], ref: [["collectors", "Collectors & Grouping"], ["java-files", "Files & Paths"], ["java-exceptions", "Exceptions & try-with-resources"]],
});

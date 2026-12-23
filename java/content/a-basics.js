// Java 21. Code uses String.raw, so write \n exactly as Java needs it. Every example is a complete Main.java.
ENTRIES.push(
{
  id: "java-program", title: "Compile & Run a Java Program", cat: "Syntax",
  tags: ["javac", "java", "main", "package", "jshell", "static"],
  sum: "Code lives in classes, and execution starts at main. javac produces bytecode that any Java runtime can execute.",
  syn: [
    ["java Main.java", "Compile and run a single file."],
    ["javac -d out src/app/*.java", "Compile into a folder."],
    ["java -cp out app.Main arg1", "Run a compiled class."],
    ["jshell", "Try code interactively."],
    ["public static void main(String[] args)", "The entry point."],
    ["package app.util;", "First line; must match the folder app/util."],
    ["import java.util.List;", "Use a class by its short name."],
    ["final int max = 10;", "Can't be reassigned."],
    ["static final int MAX = 10;", "Constant."],
  ],
  code: String.raw`public class Main {
    static final double KWH_PRICE = 0.14;

    static double cost(double watts, double hours) {
        return watts / 1000 * hours * KWH_PRICE;
    }

    public static void main(String[] args) {
        System.out.println("arguments: " + args.length);

        double day = cost(65, 24);
        System.out.printf("Per day: $%.2f, per year: $%.2f%n", day, day * 365);

        var name = "home server";          // var: the compiler infers String
        System.out.println(name + " runs on Java " + Runtime.version().feature());
    }
}`,
  gotchas: [
    "A public class must be in a file with the same name: Main in Main.java.",
    "main is static, so it can't use instance fields or methods without creating an object.",
    "Java 25 also allows a short form for small programs: a file with just void main() { IO.println(\"hi\"); }. It won't compile on Java 21 without preview features.",
  ],
  docs: [["dev.java: getting started", "https://dev.java/learn/getting-started/"], ["JEP 512: compact source files and instance main methods", "https://openjdk.org/jeps/512"]],
  see: ["build-tools", "java-types"],
},
{
  id: "java-control-flow", title: "if, Loops & switch", cat: "Syntax",
  tags: ["for", "while", "switch expression", "yield", "break", "label", "ternary"],
  sum: "The usual loops, plus switch as an expression that returns a value and doesn't fall through.",
  syn: [
    ["for (int i = 0; i < n; i++)", "Counted loop."],
    ["for (String s : items)", "Each element of an array or collection."],
    ["while (cond) { }   do { } while (cond);", "Test first; run once first."],
    ["var x = cond ? a : b;", "Conditional expression."],
    ["switch (day) { case SAT, SUN -> 0; default -> 8; }", "Switch expression (Java 14+)."],
    ["case X -> { ...; yield value; }", "Block that produces a value."],
    ["break; continue; break outer;", "Leave, skip, leave a labeled outer loop."],
  ],
  code: String.raw`public class Main {
    static int daysIn(int month, boolean leap) {
        return switch (month) {
            case 4, 6, 9, 11 -> 30;
            case 2 -> {
                if (leap) yield 29;
                yield 28;
            }
            case 1, 3, 5, 7, 8, 10, 12 -> 31;
            default -> throw new IllegalArgumentException("month " + month);
        };
    }

    public static void main(String[] args) {
        System.out.println(daysIn(2, true) + " " + daysIn(9, false));

        int[] readings = {12, 18, 7};
        int max = Integer.MIN_VALUE;
        for (int r : readings) {
            max = r > max ? r : max;
        }
        System.out.println("max " + max);

        search:
        for (int a = 1; a < 20; a++) {
            for (int b = a; b < 20; b++) {
                int c2 = a * a + b * b;
                int c = (int) Math.sqrt(c2);
                if (c * c == c2 && a + b + c == 30) {
                    System.out.println(a + " " + b + " " + c);
                    break search;             // leaves both loops
                }
            }
        }
    }
}`,
  gotchas: ["Old-style 'case X:' falls through without break. Prefer the arrow form.", "A switch expression must cover every possible value, so it usually needs default. An enum or sealed type with every case listed doesn't."],
  docs: [["dev.java: switch expressions", "https://dev.java/learn/language-basics/switch-expression/"], ["dev.java: control flow", "https://dev.java/learn/language-basics/controlling-flow/"]],
  see: ["sealed-patterns", "java-enums"],
},
{
  id: "java-types", title: "Primitives, Wrappers & Math", cat: "Data types",
  tags: ["int", "long", "double", "Integer", "boxing", "cast", "overflow", "BigDecimal"],
  sum: "Eight primitive types hold raw values. Wrapper classes such as Integer let them live in collections and be null.",
  syn: [
    ["byte short int long", "8, 16, 32, 64-bit signed integers."],
    ["float double boolean char", "32 and 64-bit decimals, true/false, UTF-16 unit."],
    ["long big = 3_000_000_000L;", "L for long, f for float."],
    ["(int) 3.9", "3: casts cut off decimals."],
    ["Math.round(x), Math.floorMod(-1, 5)", "Round; modulo that isn't negative (4)."],
    ["Math.addExact(a, b)", "Throws instead of overflowing."],
    ["Integer.parseInt(\"42\"), Double.parseDouble(s)", "Text to number."],
    ["Integer.toBinaryString(5), 0xFF, 0b101", "Binary and hex."],
    ["new BigDecimal(\"0.10\")", "Exact decimals, e.g. for money. Use the String constructor."],
  ],
  code: String.raw`import java.math.BigDecimal;

public class Main {
    public static void main(String[] args) {
        System.out.println(7 / 2 + " " + 7 / 2.0 + " " + -7 % 3 + " " + Math.floorMod(-7, 3));
        System.out.println(Integer.MAX_VALUE + 1);             // wraps around silently

        try {
            Math.addExact(Integer.MAX_VALUE, 1);
        } catch (ArithmeticException e) {
            System.out.println("addExact: " + e.getMessage());
        }

        System.out.println(0.1 + 0.2);
        System.out.println(new BigDecimal("0.1").add(new BigDecimal("0.2")));

        Integer a = 1000, b = 1000;                            // boxed objects
        System.out.println((a == b) + " " + a.equals(b));

        char c = 'A';
        c += 2;
        System.out.println(c + " " + (int) c + " " + Character.isDigit('7'));

        byte raw = (byte) 200;                                 // bytes are signed
        System.out.println(raw + " " + Byte.toUnsignedInt(raw));
    }
}`,
  gotchas: ["== on Integer objects compares references. It seems to work for -128 to 127 because those are cached. Use equals.", "int * int is computed as int, even when stored in a long: long ms = 24L * 60 * 60 * 1000 * 365 needs the L.", "Unboxing a null Integer throws NullPointerException."],
  docs: [["dev.java: primitive types", "https://dev.java/learn/language-basics/primitive-types/"], ["Integer (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html"], ["BigDecimal (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigDecimal.html"]],
  see: ["java-strings", "java-arrays"],
},
{
  id: "java-strings", title: "Strings & Text Blocks", cat: "Data types",
  tags: ["String", "StringBuilder", "format", "split", "join", "text block", "equals"],
  sum: "Immutable text. Compare with equals, build long strings with StringBuilder, and use text blocks for several lines.",
  syn: [
    ["a.equals(b), a.equalsIgnoreCase(b)", "Compare contents. Never use ==."],
    ["\"%-8s|%6.2f\".formatted(name, x)", "Format (Java 15+)."],
    ["s.length(), s.charAt(0), s.substring(2, 5)", "Size, character, slice."],
    ["s.indexOf(\"x\"), s.contains(\"x\")", "Search; -1 when missing."],
    ["s.strip(), s.isBlank(), s.toLowerCase()", "Trim, test, change case."],
    ["s.split(\",\"), String.join(\"-\", list)", "To an array, from a list."],
    ["s.replace(\"a\", \"b\"), s.replaceAll(regex, \"x\")", "Plain text; regular expression."],
    ["s.repeat(3), s.lines(), s.chars()", "Repeat; streams of lines, of characters."],
    ["var sb = new StringBuilder(); sb.append(x)", "Build in a loop."],
    ["\"\"\"\\n  text\\n  \"\"\"", "Text block (Java 15+)."],
  ],
  code: String.raw`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        String line = "  temp_01, 23.456, C ";
        String[] parts = Arrays.stream(line.split(",")).map(String::strip).toArray(String[]::new);
        double value = Double.parseDouble(parts[1]);
        System.out.println("%-10s|%8.1f|%3s|".formatted(parts[0], value, parts[2]));

        String a = "meta", b = new String("meta");
        System.out.println((a == b) + " " + a.equals(b));

        var sb = new StringBuilder();
        for (int i = 1; i <= 5; i++) sb.append(i).append(i < 5 ? "," : "");
        System.out.println(sb + " reversed " + sb.reverse());

        String json = """
            {
              "id": %d,
              "ok": true
            }""".formatted(7);
        System.out.println(json);

        System.out.println(Arrays.toString("a,b,,".split(",")) + " " + "a,b,,".split(",", -1).length);
        System.out.println("=".repeat(10) + " " + "x-y".toUpperCase().indexOf("Y"));
    }
}`,
  gotchas: ["== asks whether it's the same object, not the same text.", "split takes a regular expression, so split(\".\") doesn't split on dots. Use split(\"\\\\.\") or Pattern.quote.", "split drops trailing empty fields unless you pass -1 as the limit."],
  docs: [["String (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html"], ["Formatter syntax", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Formatter.html"], ["JEP 378: text blocks", "https://openjdk.org/jeps/378"]],
  see: ["java-types", "streams"],
},
{
  id: "java-arrays", title: "Arrays", cat: "Data types",
  tags: ["array", "Arrays", "sort", "2D", "varargs", "copyOf"],
  sum: "Fixed-size and fast, for primitives especially. Use ArrayList when the size changes.",
  syn: [
    ["int[] a = {3, 1, 2};", "Create from values."],
    ["int[] a = new int[5];", "Five zeros (null for objects)."],
    ["a.length", "A field, with no parentheses."],
    ["Arrays.sort(a), Arrays.fill(a, 0)", "Sort in place, fill."],
    ["Arrays.toString(a), Arrays.deepToString(grid)", "Readable printing."],
    ["Arrays.equals(a, b)", "Same contents?"],
    ["Arrays.copyOf(a, n), Arrays.copyOfRange(a, i, j)", "Copy and resize; slice."],
    ["int[][] grid = new int[2][3];", "2 rows, 3 columns."],
    ["Arrays.stream(a).sum()", "Use as a stream."],
    ["void f(int... xs)", "Any number of ints, received as an array."],
  ],
  code: String.raw`import java.util.Arrays;

public class Main {
    static int sum(int... values) {
        int total = 0;
        for (int v : values) total += v;
        return total;
    }

    public static void main(String[] args) {
        int[] a = {5, 2, 9, 1};
        int[] sorted = a.clone();
        Arrays.sort(sorted);
        System.out.println(Arrays.toString(a) + " -> " + Arrays.toString(sorted));
        System.out.println("index of 5: " + Arrays.binarySearch(sorted, 5));

        System.out.println(Arrays.toString(Arrays.copyOf(a, 6)));
        System.out.println(Arrays.toString(Arrays.copyOfRange(a, 1, 3)));

        int[][] grid = new int[2][3];
        grid[1][2] = 7;
        System.out.println(Arrays.deepToString(grid));

        System.out.println(sum(1, 2, 3) + " " + sum() + " " + sum(a));
        System.out.println(Arrays.stream(a).average().orElse(0));

        try {
            a[4] = 0;
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
  gotchas: ["Printing an array directly gives something like [I@1b6d3586. Use Arrays.toString.", "b = a makes both names share one array. Use a.clone().", "binarySearch only works on a sorted array."],
  docs: [["Arrays (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html"], ["dev.java: arrays", "https://dev.java/learn/language-basics/arrays/"]],
  see: ["java-lists", "streams"],
});

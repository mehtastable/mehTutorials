// Foundations: seven short lessons, in order. Same steps in every guide, so they can be compared.
ENTRIES.push(
{
  id: "first-program", lesson: 1, title: "Your First Program", tags: ["start", "install", "println", "jdk"],
  sum: "Write it, run it, and learn which parts you can ignore for now.",
  steps: [
    "Install a JDK, version 21 or later (for example from adoptium.net), then check it: java --version.",
    "Save the code below as Main.java and run it with java Main.java.",
    "All Java code lives inside a class. The program starts at main. For now, copy those two lines as they are.",
    "System.out.println shows text and moves to a new line. Every statement ends with a semicolon.",
  ],
  syn: [["System.out.println(\"hi\");", "Show text."], ["\"a\" + 5", "Join text and other values."], ["// note", "Comment."], ["java Main.java", "Compile and run one file."]],
  code: String.raw`public class Main {
    public static void main(String[] args) {
        // My first program
        System.out.println("Hello!");
        System.out.println("2 + 3 is " + (2 + 3));
    }
}`,
  task: "Print your name on one line and the result of 12 * 12 on the next.",
  solution: String.raw`public class Main {
    public static void main(String[] args) {
        System.out.println("Ada");
        System.out.println(12 * 12);
    }
}`,
  gotchas: ["Java is case-sensitive: system.out or Println won't compile.", "\"2 + 3 is \" + 2 + 3 prints 23, because it joins from left to right. Put math in parentheses."],
  docs: [["dev.java: getting started", "https://dev.java/learn/getting-started/"], ["Adoptium: Temurin JDK", "https://adoptium.net/"]], ref: [["java-program", "Compile & Run a Java Program"]],
},
{
  id: "first-variables", lesson: 2, title: "Variables & Math", tags: ["int", "double", "String", "Scanner", "beginner"],
  sum: "Give values a type and a name.",
  steps: [
    "Say what a variable holds: int for whole numbers, double for decimals, boolean for true or false, String for text.",
    "+ joins text with other values.",
    "Dividing two ints drops the decimals: 7 / 2 is 3. Write 7 / 2.0 to get 3.5.",
    "To read input, create a Scanner on System.in and call nextInt() or nextLine().",
  ],
  syn: [["int count = 4;", "Whole number."], ["double price = 2.5;", "Decimal number."], ["String item = \"led\";", "Text, in double quotes."], ["count = count + 1;  or  count++;", "Change it."], ["int age = new Scanner(System.in).nextInt();", "Read a number (import java.util.Scanner)."]],
  code: String.raw`public class Main {
    public static void main(String[] args) {
        String item = "sensor";
        int count = 4;
        double price = 2.50;

        double total = count * price;
        System.out.println(count + " " + item + "s cost " + total + " dollars");

        count++;                        // one more
        System.out.println("now there are " + count);

        System.out.println("7 / 2 = " + 7 / 2);
        System.out.println("7 / 2.0 = " + 7 / 2.0);
    }
}`,
  task: "Store a temperature in Celsius (say 25), convert it with F = C * 9 / 5 + 32, and print both.",
  solution: String.raw`public class Main {
    public static void main(String[] args) {
        double celsius = 25;
        double fahrenheit = celsius * 9 / 5 + 32;
        System.out.println(celsius + " C is " + fahrenheit + " F");
    }
}`,
  gotchas: ["int x = 2.5; doesn't compile. Java won't drop decimals unless you ask: (int) 2.5.", "Text uses double quotes. Single quotes are for one character: 'A'."],
  docs: [["dev.java: variables", "https://dev.java/learn/language-basics/variables/"]], ref: [["java-types", "Primitives, Wrappers & Math"], ["java-strings", "Strings & Text Blocks"]],
},
{
  id: "first-decisions", lesson: 3, title: "Decisions with if", tags: ["if", "else", "comparison", "beginner"],
  sum: "Run different code depending on a condition.",
  steps: [
    "The condition goes in parentheses and must be true or false. The code it controls goes in { }.",
    "else if adds another condition. else catches everything left over. Only the first match runs.",
    "&& means and, || means or, ! means not.",
    "Compare text with equals: name.equals(\"Ada\").",
  ],
  syn: [["if (x > 10) { ... }", "Run the block when true."], ["else if (x > 5) { ... }", "Otherwise, if this is true."], ["else { ... }", "Otherwise."], ["== != < <= > >=", "Compare numbers."], ["a.equals(b)", "Compare text."]],
  code: String.raw`public class Main {
    public static void main(String[] args) {
        int temp = 28;

        if (temp > 30) {
            System.out.println("hot");
        } else if (temp > 20) {
            System.out.println("comfortable");
        } else {
            System.out.println("cold");
        }

        boolean doorOpen = true;
        if (temp > 25 && doorOpen) {
            System.out.println("close the door");
        }
    }
}`,
  task: "Given a score, print A for 90 and up, B for 80 and up, and otherwise 'keep going'. Try 85.",
  solution: String.raw`public class Main {
    public static void main(String[] args) {
        int score = 85;

        if (score >= 90) {
            System.out.println("A");
        } else if (score >= 80) {
            System.out.println("B");
        } else {
            System.out.println("keep going");
        }
    }
}`,
  gotchas: ["== on text checks whether it's the same object, not the same letters. Use equals.", "Always write the { }, even for one line."],
  docs: [["dev.java: control flow statements", "https://dev.java/learn/language-basics/controlling-flow/"]], ref: [["java-control-flow", "if, Loops & switch"]],
},
{
  id: "first-loops", lesson: 4, title: "Loops", tags: ["for", "while", "repeat", "beginner"],
  sum: "Repeat work without copying code.",
  steps: [
    "for (int i = 0; i < 3; i++) has three parts: start, keep-going condition, and step.",
    "Counting usually starts at 0 and stops before the limit, so i < 3 gives 0, 1, 2.",
    "while repeats as long as its condition is true. Something inside must eventually make it false.",
    "To add things up, set a total to 0 before the loop and add to it inside.",
  ],
  syn: [["for (int i = 0; i < 5; i++)", "0, 1, 2, 3, 4."], ["for (int i = 1; i <= 5; i++)", "1, 2, 3, 4, 5."], ["while (x > 0)", "Repeat while true."], ["total += n;", "Add to a running total."], ["break;", "Leave the loop now."]],
  code: String.raw`public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 3; i++) {
            System.out.println("step " + i);
        }

        int total = 0;
        for (int n = 1; n <= 5; n++) {
            total += n;
        }
        System.out.println("1 + 2 + 3 + 4 + 5 = " + total);

        int countdown = 3;
        while (countdown > 0) {
            System.out.println(countdown);
            countdown--;
        }
        System.out.println("go");
    }
}`,
  task: "Print the 7 times table from 7 x 1 to 7 x 5.",
  solution: String.raw`public class Main {
    public static void main(String[] args) {
        for (int n = 1; n <= 5; n++) {
            System.out.println("7 x " + n + " = " + 7 * n);
        }
    }
}`,
  gotchas: ["for (...); with a semicolon right after it repeats nothing.", "If a loop never ends, press Ctrl+C to stop the program."],
  docs: [["dev.java: control flow statements", "https://dev.java/learn/language-basics/controlling-flow/"]], ref: [["java-control-flow", "if, Loops & switch"]],
},
{
  id: "first-functions", lesson: 5, title: "Methods", tags: ["method", "return", "static", "parameter", "beginner"],
  sum: "Name a piece of work so you can reuse it. In Java, functions are called methods.",
  steps: [
    "static int area(int w, int h) gives back an int. void means no result.",
    "Keep static for now: it lets main call the method directly.",
    "return hands the value back and ends the method.",
    "Methods go inside the class, next to main and not inside it. Their order doesn't matter.",
  ],
  syn: [["static int area(int w, int h) { ... }", "Two int inputs, int result."], ["return w * h;", "Give back a result."], ["int a = area(3, 4);", "Call it and keep the result."], ["static void greet() { ... }", "No inputs, no result."]],
  code: String.raw`public class Main {
    static int area(int width, int height) {
        return width * height;
    }

    static String describe(int width, int height) {
        int size = area(width, height);     // methods can use other methods
        if (size > 50) {
            return "large";
        }
        return "small";
    }

    public static void main(String[] args) {
        System.out.println(area(3, 4));
        System.out.println(describe(3, 4) + " " + describe(10, 8));
    }
}`,
  task: "Write isEven(n) that returns true or false. Hint: n % 2 is the remainder after dividing by 2.",
  solution: String.raw`public class Main {
    static boolean isEven(int n) {
        return n % 2 == 0;
    }

    public static void main(String[] args) {
        System.out.println(isEven(10) + " " + isEven(7));
    }
}`,
  gotchas: ["println shows a value; return gives it to your program.", "'missing return statement' means some path through the method doesn't return anything."],
  docs: [["dev.java: defining methods", "https://dev.java/learn/classes-objects/defining-methods/"]], ref: [["java-classes", "Classes & Objects"]],
},
{
  id: "first-lists", lesson: 6, title: "Lists", tags: ["ArrayList", "add", "get", "beginner"],
  sum: "Keep many values under one name and loop over them.",
  steps: [
    "ArrayList is a list that can grow. The line import java.util.ArrayList; goes at the top of the file.",
    "The type inside < > says what it holds. Use Integer and Double here, not int and double.",
    "Positions start at 0: get(0) is the first item.",
    "for (double t : temps) visits every item, with no counting needed.",
  ],
  syn: [["ArrayList<Integer> xs = new ArrayList<>();", "Create an empty list."], ["xs.add(5);", "Add to the end."], ["xs.get(0), xs.size()", "First item, number of items."], ["xs.set(0, 9);", "Replace an item."], ["for (int x : xs)", "Visit each one."]],
  code: String.raw`import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Double> temps = new ArrayList<>();
        temps.add(21.5);
        temps.add(23.0);
        temps.add(19.5);
        temps.add(24.0);

        System.out.println("first: " + temps.get(0) + " last: " + temps.get(temps.size() - 1));

        double sum = 0;
        for (double t : temps) {
            sum += t;
            if (t > 22) {
                System.out.println(t + " is warm");
            }
        }
        System.out.println("average: " + sum / temps.size());
    }
}`,
  task: "Find the largest number in a list of 4, 9, 2 and 7 with a loop.",
  solution: String.raw`import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = List.of(4, 9, 2, 7);   // shortcut for a list you won't change
        int largest = numbers.get(0);
        for (int n : numbers) {
            if (n > largest) {
                largest = n;
            }
        }
        System.out.println(largest);
    }
}`,
  gotchas: ["IndexOutOfBoundsException means you asked for a position that isn't there. A list of 3 has positions 0, 1 and 2.", "Java also has arrays, int[], with a fixed size. Lists are easier to start with."],
  docs: [["ArrayList (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html"]], ref: [["java-lists", "Lists & Sorting"], ["java-arrays", "Arrays"]],
},
{
  id: "first-project", lesson: 7, title: "Project: Temperature Report", tags: ["project", "practice", "beginner"],
  sum: "Put lessons 1 to 6 together in one small program.",
  steps: [
    "Break the problem down: average the readings, label each one, print a report.",
    "Write one method for each job, then a short main that uses them.",
    "Build it a piece at a time and run it after every step.",
    "Next: Classes & Objects, which is how larger Java programs are organized.",
  ],
  code: String.raw`import java.util.List;

public class Main {
    static double average(List<Double> values) {
        double sum = 0;
        for (double v : values) {
            sum += v;
        }
        return sum / values.size();
    }

    static String label(double temp) {
        if (temp >= 25) {
            return "hot";
        }
        if (temp >= 20) {
            return "ok";
        }
        return "cold";
    }

    public static void main(String[] args) {
        List<Double> readings = List.of(18.5, 22.0, 26.5, 21.0);

        System.out.println("Temperature report");
        for (int i = 0; i < readings.size(); i++) {
            double temp = readings.get(i);
            System.out.println((i + 1) + ": " + temp + " " + label(temp));
        }
        System.out.printf("average: %.1f%n", average(readings));
    }
}`,
  task: "Add a method countHot that returns how many readings are 25 or more, and print the result.",
  solution: String.raw`import java.util.List;

public class Main {
    static int countHot(List<Double> values) {
        int hot = 0;
        for (double v : values) {
            if (v >= 25) {
                hot++;
            }
        }
        return hot;
    }

    public static void main(String[] args) {
        List<Double> readings = List.of(18.5, 22.0, 26.5, 21.0);
        System.out.println("hot readings: " + countHot(readings));
    }
}`,
  gotchas: ["%n in printf ends the line; %.1f shows one decimal."],
  docs: [["dev.java: learn Java", "https://dev.java/learn/"]], ref: [["java-classes", "Classes & Objects"], ["java-strings", "Strings & Text Blocks"], ["java-maps", "Maps"]],
});

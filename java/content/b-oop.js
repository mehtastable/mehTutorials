ENTRIES.push(
{
  id: "java-classes", title: "Classes & Objects", cat: "Classes",
  tags: ["constructor", "this", "private", "static", "getter", "encapsulation", "equals", "hashCode", "toString"],
  sum: "Private fields, a constructor that rejects bad values, and methods that keep the object valid.",
  syn: [
    ["private final String name;", "Field set once, in the constructor."],
    ["public Account(String name) { this.name = name; }", "Constructor."],
    ["this(name, 0);", "Call another constructor; must be first."],
    ["public  protected  (none)  private", "Everyone; subclasses and package; package; this class."],
    ["static int count;", "One per class, not per object."],
    ["@Override public String toString()", "Text for printing."],
    ["equals + hashCode", "Override both or neither."],
    ["static class Node { }", "Nested class that doesn't need an outer object."],
  ],
  code: String.raw`import java.util.HashSet;
import java.util.Objects;

public class Main {
    static class Account {
        private static int opened = 0;
        private final String owner;
        private long cents;

        Account(String owner) { this(owner, 0); }

        Account(String owner, long cents) {
            this.owner = Objects.requireNonNull(owner, "owner");
            if (cents < 0) throw new IllegalArgumentException("negative balance");
            this.cents = cents;
            opened++;
        }

        void withdraw(long amount) {
            if (amount > cents) throw new IllegalStateException("insufficient funds");
            cents -= amount;
        }

        long cents() { return cents; }

        @Override public boolean equals(Object o) {
            return o instanceof Account other && owner.equals(other.owner);
        }
        @Override public int hashCode() { return owner.hashCode(); }
        @Override public String toString() { return "%s: $%.2f".formatted(owner, cents / 100.0); }
    }

    public static void main(String[] args) {
        var a = new Account("Ada", 12_50);
        a.withdraw(2_25);
        System.out.println(a);

        try {
            a.withdraw(1_000_00);
        } catch (IllegalStateException e) {
            System.out.println("refused: " + e.getMessage());
        }

        var set = new HashSet<Account>();
        set.add(a);
        System.out.println(set.contains(new Account("Ada")) + ", opened " + Account.opened);
    }
}`,
  gotchas: ["Overriding equals without hashCode breaks HashMap and HashSet.", "Java always passes by value. For objects, that value is a reference: a method can change the object but can't replace the caller's variable.", "If a class only carries data, a record replaces most of this."],
  docs: [["dev.java: classes and objects", "https://dev.java/learn/classes-objects/"], ["Object.equals and hashCode (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html"]],
  see: ["records", "interfaces-inheritance"],
},
{
  id: "interfaces-inheritance", title: "Interfaces & Inheritance", cat: "Classes",
  tags: ["extends", "implements", "abstract", "super", "default method", "polymorphism", "override"],
  sum: "An interface says what a type can do. A class can implement many interfaces but extend only one class.",
  syn: [
    ["interface Shape { double area(); }", "A contract."],
    ["class Circle implements Shape, Comparable<Circle>", "Implement one or more."],
    ["class Dog extends Animal", "Inherit from one class."],
    ["abstract class Base { abstract void run(); }", "Shared code, plus gaps to fill in."],
    ["super(name);  super.run();", "Parent constructor; parent method."],
    ["default String label() { ... }", "Interface method with a body."],
    ["@Override", "Have the compiler check that you're overriding."],
    ["final class / final method", "Can't be extended / overridden."],
    ["if (s instanceof Circle c)", "Test and cast in one step (Java 16+)."],
  ],
  code: String.raw`import java.util.List;

public class Main {
    interface Shape {
        double area();
        default String describe() {
            return "%s with area %.2f".formatted(getClass().getSimpleName(), area());
        }
    }

    record Circle(double radius) implements Shape {
        public double area() { return Math.PI * radius * radius; }
    }

    record Square(double side) implements Shape {
        public double area() { return side * side; }
        @Override public String describe() { return "Square " + side + "x" + side; }
    }

    static abstract class Sensor {
        private final String id;
        Sensor(String id) { this.id = id; }
        protected abstract double read();              // subclasses fill this in
        final String report() { return id + "=" + read(); }
    }

    static class FakeThermometer extends Sensor {
        FakeThermometer() { super("temp"); }
        @Override protected double read() { return 21.5; }
    }

    public static void main(String[] args) {
        List<Shape> shapes = List.of(new Circle(1), new Square(2));
        for (Shape s : shapes) {
            System.out.println(s.describe());
            if (s instanceof Circle c) System.out.println("  radius " + c.radius());
        }
        Sensor t = new FakeThermometer();
        System.out.println(t.report());
    }
}`,
  gotchas: ["Don't call an overridable method from a constructor: the subclass's fields aren't set yet.", "Prefer interfaces and composition. Use extends only for a true 'is a' relationship."],
  docs: [["dev.java: interfaces", "https://dev.java/learn/interfaces/"], ["dev.java: inheritance", "https://dev.java/learn/inheritance/"]],
  see: ["sealed-patterns", "java-classes"],
},
{
  id: "generics", title: "Generics", cat: "Classes",
  tags: ["type parameter", "wildcard", "extends", "super", "bounded", "type erasure"],
  sum: "Write a class or method once and let the caller choose the type, checked at compile time.",
  syn: [
    ["class Box<T> { private T value; }", "Generic class."],
    ["static <T> T first(List<T> xs)", "Generic method."],
    ["<T extends Comparable<T>>", "T must be comparable."],
    ["List<? extends Number>", "Read numbers out (a producer)."],
    ["List<? super Integer>", "Put integers in (a consumer)."],
    ["List<?>", "A list of anything; read-only in practice."],
    ["Map<String, List<Integer>> m = new HashMap<>();", "<> infers the types."],
  ],
  code: String.raw`import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;

public class Main {
    static class Stack<T> {
        private final List<T> items = new ArrayList<>();
        void push(T item) { items.add(item); }
        T pop() {
            if (items.isEmpty()) throw new NoSuchElementException("empty stack");
            return items.remove(items.size() - 1);
        }
    }

    record Pair<A, B>(A first, B second) { }

    static <T extends Comparable<T>> T maxOf(List<T> items) {
        T best = items.get(0);
        for (T item : items) if (item.compareTo(best) > 0) best = item;
        return best;
    }

    static double total(List<? extends Number> source) {       // List<Integer>, List<Double>, ...
        double sum = 0;
        for (Number n : source) sum += n.doubleValue();
        return sum;
    }

    static void addThree(List<? super Integer> target) {       // List<Integer>, List<Number>, ...
        for (int i = 1; i <= 3; i++) target.add(i);
    }

    public static void main(String[] args) {
        var stack = new Stack<String>();
        stack.push("a");
        stack.push("b");
        System.out.println(stack.pop() + stack.pop());

        System.out.println(maxOf(List.of("pear", "zebra", "apple")) + " " + maxOf(List.of(3, 9, 4)));

        List<Number> numbers = new ArrayList<>(List.of(0.5));
        addThree(numbers);
        System.out.println(numbers + " " + total(numbers) + " " + new Pair<>("id", 7));
    }
}`,
  gotchas: ["List<Integer> is not a List<Number>. Use List<? extends Number> as the parameter type.", "Type parameters are erased when compiled, so new T() and x instanceof List<String> (from Object) aren't possible.", "Primitives don't work: List<int> is an error; use List<Integer>."],
  docs: [["dev.java: generics", "https://dev.java/learn/generics/"], ["dev.java: wildcards", "https://dev.java/learn/generics/wildcards/"]],
  see: ["java-lists", "functional-interfaces"],
},
{
  id: "records", title: "Records", cat: "Type modeling",
  tags: ["record", "immutable", "data class", "compact constructor", "DTO"],
  sum: "One line for an immutable data carrier, with constructor, accessors, equals, hashCode and toString. (Java 16+)",
  syn: [
    ["record Point(double x, double y) { }", "The whole declaration."],
    ["p.x()", "Accessor. There's no getX()."],
    ["Point { if (x < 0) throw ...; }", "Compact constructor: validate or clean up."],
    ["Point(double x) { this(x, 0); }", "Extra constructor."],
    ["static Point origin() { ... }", "Static and normal methods are fine."],
    ["record Pair<A, B>(A a, B b) { }", "Generic."],
    ["if (o instanceof Point(double x, double y))", "Take it apart (Java 21)."],
  ],
  code: String.raw`import java.util.ArrayList;
import java.util.List;

public class Main {
    record Reading(String sensor, double value, List<String> tags) {
        Reading {                                    // runs before the fields are set
            if (sensor.isBlank()) throw new IllegalArgumentException("sensor is blank");
            tags = List.copyOf(tags);                // protect against later changes
        }
        Reading(String sensor, double value) { this(sensor, value, List.of()); }

        Reading withValue(double v) { return new Reading(sensor, v, tags); }
        boolean isHigh() { return value > 80; }
    }

    public static void main(String[] args) {
        var tags = new ArrayList<>(List.of("lab"));
        var r = new Reading("temp", 71.5, tags);
        tags.add("changed later");

        System.out.println(r);
        System.out.println(r.withValue(90).isHigh() + " " + r.isHigh());
        System.out.println(r.equals(new Reading("temp", 71.5, List.of("lab"))));

        try {
            new Reading(" ", 0);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
  gotchas: ["Fields are final, but a mutable list inside can still change. Copy it with List.copyOf in the compact constructor.", "Array components are compared by reference in equals. Use a List.", "Records can implement interfaces but can't extend a class."],
  docs: [["dev.java: records", "https://dev.java/learn/records/"], ["JEP 395: records", "https://openjdk.org/jeps/395"]],
  see: ["sealed-patterns", "java-classes"],
},
{
  id: "java-enums", title: "Enums", cat: "Type modeling",
  tags: ["enum", "EnumMap", "constants", "values", "valueOf", "state machine"],
  sum: "A fixed set of named objects, which can carry data and behavior.",
  syn: [
    ["enum Level { LOW, HIGH }", "Declare."],
    ["Level.valueOf(\"LOW\"), Level.values()", "Parse by name; all constants."],
    ["l.name(), l.ordinal()", "\"LOW\"; position, starting at 0."],
    ["EARTH(5.97e24);  private final double mass;", "Constants with data."],
    ["a == b", "Safe and preferred for enums."],
    ["new EnumMap<Level, String>(Level.class)", "Fast map with enum keys."],
    ["EnumSet.of(Level.LOW)", "Compact set of flags."],
  ],
  code: String.raw`import java.util.EnumMap;
import java.util.Map;

public class Main {
    enum Light {
        RED(30), GREEN(25), YELLOW(5);

        private final int seconds;
        Light(int seconds) { this.seconds = seconds; }

        int seconds() { return seconds; }
        Light next() {
            return switch (this) {          // no default needed: every case is listed
                case RED -> GREEN;
                case GREEN -> YELLOW;
                case YELLOW -> RED;
            };
        }
    }

    public static void main(String[] args) {
        Light light = Light.valueOf("RED");
        for (int i = 0; i < 4; i++) {
            System.out.print(light + "(" + light.seconds() + ") ");
            light = light.next();
        }
        System.out.println();

        Map<Light, Integer> seen = new EnumMap<>(Light.class);
        seen.merge(Light.YELLOW, 1, Integer::sum);
        seen.merge(Light.RED, 1, Integer::sum);
        System.out.println(seen);           // always in declaration order

        try {
            Light.valueOf("BLUE");
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
  gotchas: ["Don't save ordinal() to a file or database: reordering the constants changes the meaning. Save name().", "valueOf is case-sensitive and throws when there's no match."],
  docs: [["dev.java: enums", "https://dev.java/learn/classes-objects/enums/"], ["EnumMap (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/EnumMap.html"]],
  see: ["java-control-flow", "sealed-patterns"],
},
{
  id: "sealed-patterns", title: "Sealed Types & Pattern Matching", cat: "Type modeling",
  tags: ["sealed", "permits", "switch pattern", "record pattern", "when", "instanceof", "algebraic data type"],
  sum: "List every allowed subtype, then switch over them. Forgetting a case is a compile error. (Java 21)",
  when: ["A closed set of alternatives: events, commands, results, parse trees.", "When outsiders should add types, use a normal interface instead."],
  syn: [
    ["sealed interface Shape permits Circle, Square { }", "Only these may implement it."],
    ["sealed interface Shape { record Circle(...) implements Shape {} }", "Same file: permits can be left out."],
    ["case Circle c -> ...", "Type pattern."],
    ["case Rect(double w, double h) -> ...", "Record pattern: unpack the fields."],
    ["case Circle c when c.r() > 10 -> ...", "Extra condition."],
    ["case null -> ...", "Handle null inside the switch."],
    ["final / sealed / non-sealed", "What each permitted class must declare."],
  ],
  code: String.raw`import java.util.List;

public class Main {
    sealed interface Expr {
        record Num(double value) implements Expr { }
        record Add(Expr left, Expr right) implements Expr { }
        record Mul(Expr left, Expr right) implements Expr { }
        record Neg(Expr inner) implements Expr { }
    }

    static double eval(Expr e) {
        return switch (e) {                        // no default: the compiler knows all cases
            case Expr.Num(double v) -> v;
            case Expr.Add(Expr l, Expr r) -> eval(l) + eval(r);
            case Expr.Mul(Expr l, Expr r) -> eval(l) * eval(r);
            case Expr.Neg(Expr x) -> -eval(x);
        };
    }

    static String describe(Object o) {
        return switch (o) {
            case null -> "nothing";
            case Integer i when i < 0 -> "negative " + i;
            case Integer i -> "integer " + i;
            case String s -> "text of length " + s.length();
            case List<?> list -> "list of " + list.size();
            default -> o.getClass().getSimpleName();
        };
    }

    public static void main(String[] args) {
        // 2 * (3 + 4) + -1
        Expr e = new Expr.Add(
            new Expr.Mul(new Expr.Num(2), new Expr.Add(new Expr.Num(3), new Expr.Num(4))),
            new Expr.Neg(new Expr.Num(1)));
        System.out.println(eval(e));

        for (Object o : new Object[]{5, -5, "hello", List.of(1, 2), null, 2.5}) {
            System.out.println(describe(o));
        }
    }
}`,
  gotchas: ["Order matters: a general case above a specific one is a compile error (the lower one is 'dominated').", "Without 'case null', a null still throws NullPointerException.", "Skip default when switching over a sealed type, so adding a subtype shows you every switch to update."],
  docs: [["JEP 441: pattern matching for switch", "https://openjdk.org/jeps/441"], ["JEP 440: record patterns", "https://openjdk.org/jeps/440"]],
  see: ["records", "java-enums"],
});

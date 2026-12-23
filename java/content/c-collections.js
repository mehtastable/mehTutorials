ENTRIES.push(
{
  id: "java-lists", title: "Lists & Sorting", cat: "Collections",
  tags: ["ArrayList", "List.of", "Comparator", "sort", "removeIf", "immutable", "iterator"],
  sum: "ArrayList is the default. List.of makes an unmodifiable list. Comparator builds sort orders from small pieces.",
  syn: [
    ["List<String> xs = new ArrayList<>();", "Changeable list."],
    ["List.of(1, 2), List.copyOf(xs)", "Unmodifiable; no nulls allowed."],
    ["xs.add(x), xs.add(0, x), xs.addAll(ys)", "Append, insert, append many."],
    ["xs.get(i), xs.set(i, x), xs.size()", "Read, replace, count."],
    ["xs.remove(0), xs.remove(\"a\")", "By index, by value."],
    ["xs.removeIf(s -> s.isBlank())", "Remove all matches."],
    ["xs.sort(null), xs.sort(Comparator.reverseOrder())", "Natural order, reversed."],
    ["comparing(P::age).reversed().thenComparing(P::name)", "Several keys."],
    ["xs.subList(1, 3)", "A view, not a copy."],
    ["xs.getFirst(), xs.getLast(), xs.reversed()", "Java 21."],
  ],
  code: String.raw`import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    record Person(String name, int age) { }

    public static void main(String[] args) {
        List<Integer> temps = new ArrayList<>(List.of(21, 19, 23, 19));
        temps.add(18);
        temps.remove(Integer.valueOf(19));        // by value: first match only
        temps.remove(0);                          // by index
        System.out.println(temps);
        temps.removeIf(t -> t < 19);
        System.out.println(temps + " last " + temps.getLast());

        var people = new ArrayList<>(List.of(
            new Person("Cy", 31), new Person("Al", 25), new Person("Bo", 31)));
        people.sort(Comparator.comparingInt(Person::age).reversed().thenComparing(Person::name));
        for (Person p : people) System.out.print(p.name() + " " + p.age() + "; ");
        System.out.println();

        try {
            List.of(1, 2).add(3);
        } catch (UnsupportedOperationException e) {
            System.out.println("List.of can't be changed");
        }

        var more = new ArrayList<>(List.of(1, 2, 3));
        try {
            for (Integer t : more) more.remove(t);
        } catch (java.util.ConcurrentModificationException e) {
            System.out.println("don't remove inside for-each");
        }
    }
}`,
  gotchas: ["On a List<Integer>, remove(1) removes index 1. Use remove(Integer.valueOf(1)) for the value.", "Removing items inside a for-each loop usually throws ConcurrentModificationException, and sometimes silently skips items. Use removeIf or an Iterator.", "Arrays.asList(array) is backed by the array: you can set items but not add or remove."],
  docs: [["List (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html"], ["Comparator (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Comparator.html"], ["dev.java: the Collections framework", "https://dev.java/learn/api/collections-framework/"]],
  see: ["java-maps", "streams"],
},
{
  id: "java-maps", title: "Maps", cat: "Collections",
  tags: ["HashMap", "TreeMap", "LinkedHashMap", "computeIfAbsent", "merge", "getOrDefault"],
  sum: "Key → value lookup. HashMap has no order, LinkedHashMap keeps insertion order and TreeMap sorts by key.",
  syn: [
    ["Map<String, Integer> m = new HashMap<>();", "Create."],
    ["Map.of(\"a\", 1, \"b\", 2)", "Unmodifiable; up to 10 pairs."],
    ["m.put(k, v), m.get(k)", "Set; read (null if missing)."],
    ["m.getOrDefault(k, 0)", "Read with a default."],
    ["m.putIfAbsent(k, v)", "Only if missing."],
    ["m.merge(k, 1, Integer::sum)", "Count."],
    ["m.computeIfAbsent(k, x -> new ArrayList<>()).add(v)", "Group into lists."],
    ["for (var e : m.entrySet()) e.getKey(), e.getValue()", "Loop over pairs."],
    ["m.containsKey(k), m.remove(k), m.keySet(), m.values()", "Test, remove, views."],
    ["tree.floorKey(k), tree.headMap(k)", "Nearest key, range (TreeMap)."],
  ],
  code: String.raw`import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> counts = new TreeMap<>();
        for (String w : "to be or not to be".split(" ")) {
            counts.merge(w, 1, Integer::sum);
        }
        System.out.println(counts);
        System.out.println(counts.get("maybe") + " " + counts.getOrDefault("maybe", 0));

        Map<Character, List<String>> byLetter = new LinkedHashMap<>();
        for (String w : List.of("bee", "ant", "bat")) {
            byLetter.computeIfAbsent(w.charAt(0), k -> new ArrayList<>()).add(w);
        }
        for (var e : byLetter.entrySet()) {
            System.out.println(e.getKey() + " -> " + e.getValue());
        }

        var grades = new TreeMap<>(Map.of(0, "F", 60, "D", 70, "C", 80, "B", 90, "A"));
        for (int score : new int[]{55, 89, 90}) {
            System.out.print(grades.floorEntry(score).getValue() + " ");
        }
        System.out.println();

        String top = counts.entrySet().stream()
            .max(Map.Entry.comparingByValue()).map(Map.Entry::getKey).orElse("none");
        System.out.println("most common: " + top);
    }
}`,
  gotchas: ["get returns null for a missing key, so int n = m.get(k) can throw NullPointerException while unboxing.", "Don't change an object while it's a key: its hash changes and the map can't find it.", "HashMap order isn't guaranteed, and Map.of order varies between runs."],
  docs: [["Map (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html"], ["TreeMap (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html"]],
  see: ["collectors", "java-lists"],
},
{
  id: "sets-queues", title: "Sets, Queues & Deques", cat: "Collections",
  tags: ["HashSet", "TreeSet", "ArrayDeque", "PriorityQueue", "stack", "heap", "BFS"],
  sum: "Unique items, first-in-first-out, last-in-first-out, or smallest first.",
  syn: [
    ["Set<T> s = new HashSet<>(xs);", "Unique, no order. LinkedHashSet keeps order; TreeSet sorts."],
    ["s.add(x)", "Returns false if already there."],
    ["a.retainAll(b), a.addAll(b), a.removeAll(b)", "Intersection, union, difference. Changes a."],
    ["Deque<T> d = new ArrayDeque<>();", "Queue and stack."],
    ["d.offer(x), d.poll(), d.peek()", "Queue: add, take, look. null when empty."],
    ["d.push(x), d.pop()", "Stack."],
    ["new PriorityQueue<>(Comparator.comparing(...))", "poll() gives the smallest."],
  ],
  code: String.raw`import java.util.*;

public class Main {
    record Task(int priority, String name) { }

    public static void main(String[] args) {
        Set<String> installed = new TreeSet<>(List.of("git", "gcc", "jdk"));
        Set<String> needed = new TreeSet<>(List.of("git", "cmake"));
        needed.removeAll(installed);
        System.out.println("missing " + needed + ", new? " + installed.add("git"));

        // Breadth-first search: fewest hops from A
        Map<String, List<String>> links = Map.of(
            "A", List.of("B", "C"), "B", List.of("D"), "C", List.of("D"), "D", List.of("E"), "E", List.of());
        Map<String, Integer> hops = new LinkedHashMap<>(Map.of("A", 0));
        Deque<String> queue = new ArrayDeque<>(List.of("A"));
        while (!queue.isEmpty()) {
            String at = queue.poll();
            for (String next : links.get(at)) {
                if (hops.putIfAbsent(next, hops.get(at) + 1) == null) queue.offer(next);
            }
        }
        System.out.println(hops);

        Deque<Character> stack = new ArrayDeque<>();
        for (char c : "abc".toCharArray()) stack.push(c);
        System.out.println("" + stack.pop() + stack.pop() + stack.pop());

        var todo = new PriorityQueue<Task>(Comparator.comparingInt(Task::priority));
        todo.add(new Task(2, "docs"));
        todo.add(new Task(1, "bug"));
        todo.add(new Task(3, "refactor"));
        while (!todo.isEmpty()) System.out.print(todo.poll().name() + " ");
        System.out.println();
    }
}`,
  gotchas: ["Printing or looping over a PriorityQueue doesn't give sorted order. Only repeated poll() does.", "ArrayDeque doesn't allow null.", "HashSet depends on equals and hashCode. Records and enums already have them."],
  docs: [["ArrayDeque (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html"], ["Deque (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Deque.html"], ["PriorityQueue (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html"]],
  see: ["java-lists", "java-maps"],
},
{
  id: "functional-interfaces", title: "Lambdas & Functional Interfaces", cat: "Functional style",
  tags: ["lambda", "Function", "Predicate", "Supplier", "Consumer", "method reference", "Runnable"],
  sum: "A lambda fills in any interface that has exactly one abstract method. java.util.function has the common shapes.",
  syn: [
    ["x -> x * 2,  (a, b) -> a + b,  () -> 42", "Lambdas."],
    ["String::length, System.out::println, ArrayList::new", "Method references."],
    ["Function<A, B>  f.apply(a)", "A to B."],
    ["Predicate<T>  p.test(t)", "T to boolean; and, or, negate."],
    ["Supplier<T>  s.get()", "Nothing to T."],
    ["Consumer<T>  c.accept(t)", "T to nothing."],
    ["BinaryOperator<T>, UnaryOperator<T>", "Same type in and out."],
    ["f.andThen(g), f.compose(g)", "g after f; g before f."],
    ["@FunctionalInterface", "Declare your own."],
  ],
  code: String.raw`import java.util.LinkedHashMap;
import java.util.Map;
import java.util.function.*;

public class Main {
    @FunctionalInterface
    interface Handler { String handle(String path); }

    static <T> T timesOut(Supplier<T> work, T fallback) {
        try {
            return work.get();
        } catch (RuntimeException e) {
            return fallback;
        }
    }

    public static void main(String[] args) {
        Function<Double, Double> toFahrenheit = c -> c * 9 / 5 + 32;
        Function<Double, String> show = "%.1f F"::formatted;
        System.out.println(toFahrenheit.andThen(show).apply(100.0));

        Predicate<String> blank = String::isBlank;
        Predicate<String> ok = blank.negate().and(s -> s.length() < 10);
        System.out.println(ok.test("ready") + " " + ok.test("  "));

        Map<String, Handler> routes = new LinkedHashMap<>();
        routes.put("/hi", p -> "hello");
        routes.put("/echo", p -> "you asked for " + p);
        Handler notFound = p -> "404 " + p;
        for (String path : new String[]{"/hi", "/echo", "/nope"}) {
            System.out.println(routes.getOrDefault(path, notFound).handle(path));
        }

        System.out.println(timesOut(() -> Integer.parseInt("x1"), -1));
        IntBinaryOperator gcd = (a, b) -> {
            while (b != 0) { int t = a % b; a = b; b = t; }
            return a;
        };
        System.out.println(gcd.applyAsInt(48, 18));
    }
}`,
  gotchas: ["A lambda can only use local variables that never change after being set ('effectively final').", "The built-in interfaces don't allow checked exceptions. Catch inside the lambda or declare your own interface.", "Use IntPredicate, ToIntFunction and similar to avoid boxing in hot code."],
  docs: [["java.util.function (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/package-summary.html"], ["dev.java: lambda expressions", "https://dev.java/learn/lambdas/"]],
  see: ["streams", "generics"],
},
{
  id: "streams", title: "Streams", cat: "Functional style",
  tags: ["stream", "map", "filter", "reduce", "flatMap", "IntStream", "sorted", "pipeline"],
  sum: "Describe a chain of steps over data: a source, lazy middle steps, and one final operation that produces the result.",
  when: ["Filtering, transforming, grouping and summarizing collections.", "Use a plain loop when you need early exits, checked exceptions or several results."],
  syn: [
    ["list.stream(), Arrays.stream(a), Stream.of(x, y)", "Sources."],
    ["IntStream.rangeClosed(1, 5)", "1 to 5."],
    [".filter(p) .map(f) .flatMap(f)", "Keep, transform, flatten."],
    [".distinct() .sorted(cmp) .limit(5) .skip(2)", "Unique, order, first 5, drop 2."],
    [".mapToInt(f).sum() .average() .max()", "Numeric stream."],
    [".toList()", "Unmodifiable result (Java 16+)."],
    [".forEach(f) .count() .reduce(0, Integer::sum)", "Finish."],
    [".anyMatch(p) .allMatch(p) .findFirst()", "May stop early."],
    [".takeWhile(p) .dropWhile(p) .peek(f)", "Prefix, rest, debug."],
  ],
  code: String.raw`import java.util.Comparator;
import java.util.List;
import java.util.stream.IntStream;
import java.util.stream.Stream;

public class Main {
    record Part(String name, int qty, double price) { }

    public static void main(String[] args) {
        var parts = List.of(new Part("led", 40, 0.10), new Part("mcu", 3, 6.50),
                            new Part("cap", 12, 0.05), new Part("lcd", 5, 9.00));

        List<String> reorder = parts.stream()
            .filter(p -> p.qty() < 10)
            .sorted(Comparator.comparingDouble(Part::price).reversed())
            .map(Part::name)
            .toList();
        System.out.println(reorder);

        double value = parts.stream().mapToDouble(p -> p.qty() * p.price()).sum();
        System.out.printf("stock value %.2f%n", value);

        var stats = parts.stream().mapToInt(Part::qty).summaryStatistics();
        System.out.println(stats.getMin() + " to " + stats.getMax() + ", mean " + stats.getAverage());

        System.out.println(Stream.of("a b", "c").flatMap(s -> Stream.of(s.split(" "))).toList());
        System.out.println(IntStream.rangeClosed(1, 5).reduce(1, (a, b) -> a * b));
        System.out.println(Stream.iterate(1, n -> n * 2).limit(8).toList());

        // Lazy: only as many elements as needed are examined
        var hit = Stream.of(3, 8, 11, 20)
            .peek(n -> System.out.print("[" + n + "]"))
            .filter(n -> n > 5)
            .findFirst();
        System.out.println(" -> " + hit.orElseThrow());
    }
}`,
  gotchas: ["A stream can be used once. Reusing it throws IllegalStateException.", "Nothing runs until the final operation: a chain that ends in map does nothing.", "Don't change outside variables from map or filter. Collect a result instead.", "parallelStream helps only with large, CPU-heavy work. Measure first."],
  docs: [["Stream (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html"], ["java.util.stream package guide", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html"], ["dev.java: the Stream API", "https://dev.java/learn/api/streams/"]],
  see: ["collectors", "optional"],
},
{
  id: "collectors", title: "Collectors & Grouping", cat: "Functional style",
  tags: ["groupingBy", "partitioningBy", "toMap", "joining", "counting", "aggregate"],
  sum: "Turn a stream into maps, groups, joined text or summaries. groupingBy is Java's version of SQL GROUP BY.",
  syn: [
    ["collect(groupingBy(P::team))", "Map of key to list."],
    ["groupingBy(P::team, counting())", "Count per group."],
    ["groupingBy(P::team, TreeMap::new, averagingInt(P::age))", "Sorted keys, average."],
    ["groupingBy(P::team, mapping(P::name, toList()))", "Names per group."],
    ["partitioningBy(p -> p.age() > 30)", "Split into true and false."],
    ["toMap(P::id, p -> p)", "Lookup table."],
    ["toMap(k, v, Integer::sum)", "Say how to combine duplicates."],
    ["joining(\", \", \"[\", \"]\")", "Join text, with ends."],
  ],
  code: String.raw`import static java.util.stream.Collectors.*;

import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    record Lap(String driver, String tire, double seconds) { }

    public static void main(String[] args) {
        var laps = List.of(
            new Lap("Ana", "soft", 61.2), new Lap("Ben", "hard", 63.9),
            new Lap("Ana", "hard", 63.0), new Lap("Ben", "soft", 61.8), new Lap("Ana", "soft", 60.9));

        Map<String, Long> count = laps.stream().collect(groupingBy(Lap::driver, TreeMap::new, counting()));
        System.out.println(count);

        Map<String, Double> best = laps.stream()
            .collect(toMap(Lap::driver, Lap::seconds, Math::min, TreeMap::new));
        System.out.println(best);

        Map<String, Double> meanByTire = laps.stream()
            .collect(groupingBy(Lap::tire, TreeMap::new, averagingDouble(Lap::seconds)));
        meanByTire.forEach((tire, s) -> System.out.printf("%s %.2f%n", tire, s));

        Map<Boolean, List<Double>> split = laps.stream()
            .collect(partitioningBy(l -> l.seconds() < 62, mapping(Lap::seconds, toList())));
        System.out.println(split);

        System.out.println(laps.stream().map(Lap::driver).distinct().collect(joining(", ", "[", "]")));
    }
}`,
  gotchas: ["toMap throws IllegalStateException on duplicate keys unless you pass a merge function.", "groupingBy returns a HashMap by default. Pass TreeMap::new when order matters."],
  docs: [["Collectors (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html"]],
  see: ["streams", "java-maps"],
},
{
  id: "optional", title: "Optional & null", cat: "Functional style",
  tags: ["Optional", "null", "NullPointerException", "orElse", "requireNonNull"],
  sum: "Return Optional when a result may be missing, so callers have to deal with it.",
  syn: [
    ["Optional.of(x), Optional.ofNullable(x), Optional.empty()", "Create. of(null) throws."],
    ["o.orElse(d), o.orElseGet(() -> make())", "Default; computed only when needed."],
    ["o.orElseThrow()", "Value or NoSuchElementException."],
    ["o.map(f), o.flatMap(f), o.filter(p)", "Work on the value if there is one."],
    ["o.ifPresent(f), o.ifPresentOrElse(f, g)", "Do something."],
    ["Objects.requireNonNull(x, \"x\")", "Fail early with a clear message."],
    ["Objects.requireNonNullElse(x, d)", "Default for null."],
  ],
  code: String.raw`import java.util.Map;
import java.util.Optional;

public class Main {
    record User(String name, String email) { }

    static final Map<Integer, User> USERS = Map.of(
        1, new User("Ada", "ADA@example.com"), 2, new User("Bo", null));

    static Optional<User> find(int id) {
        return Optional.ofNullable(USERS.get(id));
    }

    static String emailOf(int id) {
        return find(id)
            .map(User::email)               // a null result becomes empty
            .map(String::toLowerCase)
            .orElse("no email");
    }

    static String expensive() {
        System.out.print("(computed) ");
        return "default";
    }

    public static void main(String[] args) {
        System.out.println(emailOf(1) + ", " + emailOf(2) + ", " + emailOf(3));

        find(1).ifPresentOrElse(u -> System.out.println("hi " + u.name()), () -> System.out.println("nobody"));

        var present = Optional.of("value");
        System.out.println(present.orElse(expensive()));        // the default is computed anyway
        System.out.println(present.orElseGet(Main::expensive)); // skipped

        try {
            find(9).orElseThrow(() -> new IllegalArgumentException("no user 9"));
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
  gotchas: ["Optional is meant for return values, not for fields or parameters.", "o.get() without checking only swaps one exception for another. Use orElse, orElseThrow or map.", "Return an empty list, not Optional<List<T>>."],
  docs: [["Optional (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Optional.html"], ["dev.java: optionals", "https://dev.java/learn/api/streams/optionals/"]],
  see: ["streams", "java-exceptions"],
});

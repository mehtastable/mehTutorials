ENTRIES.push(
{
  id: "java-exceptions", title: "Exceptions & try-with-resources", cat: "Errors & I/O",
  tags: ["try", "catch", "finally", "throws", "checked", "AutoCloseable", "RuntimeException"],
  sum: "Checked exceptions must be caught or declared; runtime exceptions don't have to be. try-with-resources closes things for you.",
  syn: [
    ["try { } catch (IOException e) { }", "Handle one type."],
    ["catch (A | B e)", "Handle several."],
    ["finally { }", "Always runs."],
    ["try (var in = Files.newBufferedReader(p)) { }", "Closed automatically, in reverse order."],
    ["void f() throws IOException", "Declare a checked exception."],
    ["throw new IllegalArgumentException(\"why\");", "Bad argument."],
    ["throw new AppException(\"msg\", e);", "Keep the cause."],
    ["class AppException extends RuntimeException", "Your own unchecked type."],
    ["e.getMessage(), e.getCause(), e.printStackTrace()", "Inspect."],
  ],
  code: String.raw`public class Main {
    static class ConfigException extends RuntimeException {
        ConfigException(String message, Throwable cause) { super(message, cause); }
    }

    static class Port implements AutoCloseable {
        private final String name;
        Port(String name) { this.name = name; System.out.println("open " + name); }
        String read(boolean fail) {
            if (fail) throw new IllegalStateException("no response");
            return name + " data";
        }
        @Override public void close() { System.out.println("close " + name); }
    }

    static int parsePort(String text) {
        try {
            return Integer.parseInt(text);
        } catch (NumberFormatException e) {
            throw new ConfigException("bad port: " + text, e);
        }
    }

    public static void main(String[] args) {
        try (var a = new Port("A"); var b = new Port("B")) {
            System.out.println(a.read(false));
            System.out.println(b.read(true));
        } catch (IllegalStateException e) {
            System.out.println("caught after closing: " + e.getMessage());
        } finally {
            System.out.println("finally");
        }

        try {
            parsePort("80a");
        } catch (ConfigException e) {
            System.out.println(e.getMessage() + " / " + e.getCause().getClass().getSimpleName());
        }
    }
}`,
  gotchas: ["return inside finally hides the original exception.", "An empty catch block makes bugs invisible. Log it or rethrow it.", "Catch specific types. 'catch (Exception e)' also hides programming mistakes such as NullPointerException."],
  docs: [["dev.java: exceptions", "https://dev.java/learn/exceptions/"], ["AutoCloseable (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/AutoCloseable.html"]],
  see: ["java-files", "optional"],
},
{
  id: "java-files", title: "Files & Paths", cat: "Errors & I/O",
  tags: ["Files", "Path", "BufferedReader", "readString", "walk", "NIO"],
  sum: "java.nio.file covers reading, writing, copying and walking folders in short static methods. Text is UTF-8 by default.",
  syn: [
    ["Path p = Path.of(\"data\", \"log.txt\");", "Build a path."],
    ["Files.readString(p), Files.readAllLines(p)", "Small files."],
    ["try (var lines = Files.lines(p))", "Stream of lines, for big files."],
    ["Files.writeString(p, text)", "Replace the contents."],
    ["Files.writeString(p, s, CREATE, APPEND)", "Append (StandardOpenOption)."],
    ["Files.newBufferedReader(p), newBufferedWriter(p)", "Line-by-line control."],
    ["Files.exists(p), Files.size(p)", "Check, size in bytes."],
    ["Files.createDirectories(p), Files.deleteIfExists(p)", "Create, delete."],
    ["Files.copy(a, b, REPLACE_EXISTING), Files.move(a, b)", "Copy, move."],
    ["try (var s = Files.walk(dir))", "Everything below a folder."],
  ],
  code: String.raw`import java.io.IOException;
import java.nio.file.*;
import java.util.Comparator;

public class Main {
    public static void main(String[] args) throws IOException {
        Path dir = Files.createTempDirectory("demo");
        Path log = dir.resolve("logs").resolve("run1.txt");
        Files.createDirectories(log.getParent());

        Files.writeString(log, "start\nWARN hot\nWARN low battery\n");
        Files.writeString(log, "done\n", StandardOpenOption.APPEND);

        try (var lines = Files.lines(log)) {
            System.out.println("warnings: " + lines.filter(l -> l.startsWith("WARN")).count());
        }

        try (var in = Files.newBufferedReader(log)) {
            String line;
            int n = 0;
            while ((line = in.readLine()) != null) {
                n++;
                if (line.contains("battery")) System.out.println("line " + n + ": " + line);
            }
        }
        System.out.println(log.getFileName() + ", " + Files.size(log) + " bytes");

        try {
            Files.readString(dir.resolve("nope.txt"));
        } catch (NoSuchFileException e) {
            System.out.println("no such file");
        }

        try (var tree = Files.walk(dir)) {          // deepest first, so folders are empty
            for (Path p : tree.sorted(Comparator.reverseOrder()).toList()) Files.delete(p);
        }
        System.out.println("still there: " + Files.exists(dir));
    }
}`,
  gotchas: ["Files.lines and Files.walk hold files open. Always use them in try-with-resources.", "Files.exists followed by an action can race with other programs. Just act, and handle the exception.", "Files.readString decodes UTF-8 and throws on invalid bytes. Pass a charset for older files."],
  docs: [["Files (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html"], ["dev.java: Java I/O", "https://dev.java/learn/java-io/"]],
  see: ["java-exceptions", "streams"],
},
{
  id: "java-time", title: "Dates & Times", cat: "Errors & I/O",
  tags: ["LocalDate", "Instant", "ZonedDateTime", "Duration", "DateTimeFormatter"],
  sum: "java.time has a type for each job: a calendar date, a point on the timeline, a zoned time, a length of time.",
  syn: [
    ["LocalDate.now(), LocalDate.of(2026, 12, 22)", "Date with no time or zone."],
    ["Instant.now()", "Point in time (UTC). Store this."],
    ["ZonedDateTime.now(ZoneId.of(\"America/Chicago\"))", "Time in a region."],
    ["d.plusDays(7), d.minusMonths(1), d.getDayOfWeek()", "Arithmetic (returns a new object)."],
    ["ChronoUnit.DAYS.between(a, b)", "Days between."],
    ["Duration.ofMinutes(90), Duration.between(t1, t2)", "Length of time."],
    ["LocalDate.parse(\"2026-12-22\")", "Parse ISO 8601."],
    ["DateTimeFormatter.ofPattern(\"MM/dd/yyyy HH:mm\")", "Custom format."],
    ["System.nanoTime()", "Timer for measuring code."],
  ],
  code: String.raw`import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        LocalDate start = LocalDate.of(2026, 12, 22);
        LocalDate due = start.plusWeeks(2);
        System.out.println(due + " " + due.getDayOfWeek() + " " + ChronoUnit.DAYS.between(start, due));
        System.out.println(LocalDate.of(2027, 1, 31).plusMonths(1));      // clamps to the month's end

        Instant launch = Instant.parse("2026-03-08T06:30:00Z");
        var fmt = DateTimeFormatter.ofPattern("EEE MMM dd hh:mm a z", Locale.US);
        for (String zone : new String[]{"America/Chicago", "Asia/Tokyo"}) {
            System.out.println(launch.atZone(ZoneId.of(zone)).format(fmt));
        }

        var parsed = LocalDateTime.parse("12/22/2026 14:05", DateTimeFormatter.ofPattern("MM/dd/yyyy HH:mm"));
        System.out.println(parsed);

        Duration d = Duration.ofMinutes(135);
        System.out.println(d + " = " + d.toHours() + " h " + d.toMinutesPart() + " min");
    }
}`,
  gotchas: ["In patterns, MM is month and mm is minutes; HH is 24-hour and hh is 12-hour.", "These objects are immutable: date.plusDays(1) on its own line does nothing.", "Avoid the old java.util.Date, Calendar and SimpleDateFormat in new code."],
  docs: [["dev.java: Date Time API", "https://dev.java/learn/date-time/"], ["DateTimeFormatter (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/format/DateTimeFormatter.html"]],
},
{
  id: "http-json", title: "HTTP Requests", cat: "Errors & I/O",
  tags: ["HttpClient", "REST", "API", "GET", "POST", "JSON", "Jackson"],
  sum: "The JDK includes an HTTP client (Java 11+). It has no JSON parser, so projects usually add Jackson or Gson.",
  syn: [
    ["HttpClient.newHttpClient()", "Create once and reuse."],
    ["HttpRequest.newBuilder(URI.create(url)).build()", "GET request."],
    [".header(\"Accept\", \"application/json\")", "Add a header."],
    [".POST(BodyPublishers.ofString(json))", "Send a body."],
    [".timeout(Duration.ofSeconds(10))", "Give up after 10 s."],
    ["client.send(req, BodyHandlers.ofString())", "Wait for the response."],
    ["client.sendAsync(req, handler)", "CompletableFuture instead."],
    ["res.statusCode(), res.body(), res.headers()", "Read the response."],
  ],
  code: String.raw`import com.sun.net.httpserver.HttpServer;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.http.*;
import java.time.Duration;

public class Main {
    public static void main(String[] args) throws Exception {
        // A tiny local server, so this example works offline
        var server = HttpServer.create(new InetSocketAddress(InetAddress.getLoopbackAddress(), 0), 0);
        server.createContext("/status", ex -> {
            byte[] body = "{\"ok\": true, \"method\": \"%s\"}".formatted(ex.getRequestMethod()).getBytes();
            ex.getResponseHeaders().set("Content-Type", "application/json");
            ex.sendResponseHeaders(200, body.length);
            try (var out = ex.getResponseBody()) { out.write(body); }
        });
        server.start();
        String base = "http://localhost:" + server.getAddress().getPort();

        var client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();

        var get = HttpRequest.newBuilder(URI.create(base + "/status"))
            .header("Accept", "application/json").timeout(Duration.ofSeconds(10)).build();
        HttpResponse<String> res = client.send(get, HttpResponse.BodyHandlers.ofString());
        System.out.println(res.statusCode() + " " + res.body());

        var post = HttpRequest.newBuilder(URI.create(base + "/status"))
            .POST(HttpRequest.BodyPublishers.ofString("{\"n\": 1}")).build();
        System.out.println(client.send(post, HttpResponse.BodyHandlers.ofString()).body());

        var missing = HttpRequest.newBuilder(URI.create(base + "/nope")).build();
        System.out.println(client.send(missing, HttpResponse.BodyHandlers.discarding()).statusCode());
        server.stop(0);
    }
}`,
  gotchas: ["404 and 500 responses don't throw. Check statusCode() yourself.", "There's no overall timeout unless you set one.", "Encode query values: URLEncoder.encode(value, StandardCharsets.UTF_8)."],
  docs: [["HttpClient (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.net.http/java/net/http/HttpClient.html"], ["Jackson", "https://github.com/FasterXML/jackson"]],
  see: ["executors-virtual", "java-exceptions"], desktop: true,   // opens a local server
},
{
  id: "executors-virtual", title: "Executors & Virtual Threads", cat: "Concurrency",
  tags: ["ExecutorService", "virtual thread", "Future", "CompletableFuture", "thread pool", "Loom"],
  sum: "Submit tasks to an executor instead of managing threads. Virtual threads (Java 21) are cheap enough to use one per blocking task.",
  when: ["Virtual threads: network, database and file waits, even thousands at once.", "Fixed pool sized to your cores: CPU-heavy work."],
  syn: [
    ["try (var ex = Executors.newVirtualThreadPerTaskExecutor())", "One virtual thread per task; waits at the end."],
    ["Executors.newFixedThreadPool(n)", "n platform threads."],
    ["Future<T> f = ex.submit(() -> work());", "Start a task."],
    ["f.get()", "Wait; failures arrive as ExecutionException."],
    ["ex.invokeAll(tasks)", "Run all, results in order."],
    ["Thread.startVirtualThread(() -> ...)", "Just one."],
    ["CompletableFuture.supplyAsync(f, ex).thenApply(g)", "Chain steps."],
    ["a.thenCombine(b, (x, y) -> ...)", "Join two results."],
  ],
  code: String.raw`import java.util.List;
import java.util.concurrent.*;
import java.util.stream.IntStream;

public class Main {
    static String fetch(int id) throws InterruptedException {
        Thread.sleep(100);                              // stand-in for a network call
        return "item " + id;
    }

    static long countPrimes(int limit) {
        return IntStream.range(2, limit)
            .filter(n -> IntStream.rangeClosed(2, (int) Math.sqrt(n)).allMatch(d -> n % d != 0)).count();
    }

    public static void main(String[] args) throws Exception {
        long start = System.nanoTime();
        try (var ex = Executors.newVirtualThreadPerTaskExecutor()) {
            List<Future<String>> jobs = IntStream.range(0, 1_000).mapToObj(i -> ex.submit(() -> fetch(i))).toList();
            System.out.println(jobs.get(999).get() + ", " + jobs.size() + " tasks");
        }
        System.out.println("under 5 s in total: " + ((System.nanoTime() - start) / 1e9 < 5));

        try (var pool = Executors.newFixedThreadPool(Runtime.getRuntime().availableProcessors())) {
            List<Callable<Long>> work = List.of(() -> countPrimes(1_000), () -> countPrimes(10_000));
            for (var f : pool.invokeAll(work)) System.out.println(f.get() + " primes");

            var price = CompletableFuture.supplyAsync(() -> 20.0, pool);
            var rate = CompletableFuture.supplyAsync(() -> 1.1, pool);
            System.out.printf("%.2f%n", price.thenCombine(rate, (p, r) -> p * r).get());

            Future<Integer> bad = pool.submit(() -> Integer.parseInt("oops"));
            try {
                bad.get();
            } catch (ExecutionException e) {
                System.out.println("task failed: " + e.getCause().getMessage());
            }
        }
    }
}`,
  gotchas: ["If you never call get(), a failed task's exception goes unnoticed.", "Don't pool virtual threads; create one per task. To limit how many calls run at once, use a Semaphore.", "Virtual threads don't make CPU-bound work faster.", "An executor that's never closed can keep the program from exiting."],
  docs: [["JEP 444: virtual threads", "https://openjdk.org/jeps/444"], ["ExecutorService (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html"], ["CompletableFuture (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CompletableFuture.html"]],
  see: ["synchronization"], desktop: true,   // Compiler Explorer blocks virtual threads
},
{
  id: "synchronization", title: "Shared State: Locks, Atomics & Concurrent Collections", cat: "Concurrency",
  tags: ["synchronized", "volatile", "AtomicInteger", "ConcurrentHashMap", "ReentrantLock", "BlockingQueue", "race condition"],
  sum: "Two threads changing the same data need coordination. Use the highest-level tool that fits.",
  syn: [
    ["synchronized (lock) { }", "One thread at a time."],
    ["private final Object lock = new Object();", "Private lock object."],
    ["AtomicInteger n; n.incrementAndGet()", "Counter without a lock."],
    ["LongAdder a; a.increment(); a.sum()", "Counter under heavy contention."],
    ["ConcurrentHashMap  m.merge(k, 1, Integer::sum)", "Atomic per-key updates."],
    ["BlockingQueue  q.put(x); q.take()", "Hand items between threads."],
    ["lock.lock(); try { } finally { lock.unlock(); }", "ReentrantLock: always unlock in finally."],
    ["volatile boolean running", "Other threads see changes. Not atomic for ++."],
    ["new Semaphore(10)", "At most 10 at once."],
  ],
  code: String.raw`import java.util.TreeMap;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    static class Counter {
        private final Object lock = new Object();
        private int value;
        void add() { synchronized (lock) { value++; } }
        int value() { synchronized (lock) { return value; } }
    }

    public static void main(String[] args) throws Exception {
        var counter = new Counter();
        var atomic = new AtomicInteger();
        var words = new ConcurrentHashMap<String, Integer>();

        try (var ex = Executors.newFixedThreadPool(4)) {
            for (int t = 0; t < 4; t++) {
                ex.submit(() -> {
                    for (int i = 0; i < 10_000; i++) {
                        counter.add();
                        atomic.incrementAndGet();
                        words.merge(i % 2 == 0 ? "even" : "odd", 1, Integer::sum);
                    }
                });
            }
        }                                          // close() waits for the tasks
        System.out.println(counter.value() + " " + atomic.get() + " " + new TreeMap<>(words));

        BlockingQueue<Integer> queue = new ArrayBlockingQueue<>(2);   // producer waits when it's full
        final int stop = -1;
        Thread producer = Thread.startVirtualThread(() -> {
            try {
                for (int i = 1; i <= 4; i++) queue.put(i * i);
                queue.put(stop);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        for (int v = queue.take(); v != stop; v = queue.take()) System.out.print(v + " ");
        System.out.println();
        producer.join();
    }
}`,
  gotchas: ["value++ is read, add, write. Without a lock or atomic, updates get lost.", "Check-then-act on a concurrent map (containsKey, then put) still races. Use computeIfAbsent or merge.", "Take several locks in the same order everywhere, or threads can deadlock."],
  docs: [["java.util.concurrent (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/package-summary.html"], ["ConcurrentHashMap (Java 21 API)", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html"]],
  see: ["executors-virtual"], desktop: true,   // Compiler Explorer blocks virtual threads
},
{
  id: "build-tools", title: "Maven & Gradle", cat: "Tools", lang: "bash",
  tags: ["maven", "gradle", "pom.xml", "dependencies", "jar", "mvnw", "gradlew"],
  sum: "Build tools download libraries, compile, test and package. Both expect the same folder layout.",
  syn: [
    ["src/main/java, src/test/java", "Code and tests."],
    ["src/main/resources", "Files bundled into the jar."],
    ["mvn test  |  ./gradlew test", "Run tests."],
    ["mvn package  |  ./gradlew build", "Build the jar."],
    ["mvn clean  |  ./gradlew clean", "Delete build output."],
    ["mvn dependency:tree  |  ./gradlew dependencies", "See where a library comes from."],
    ["mvn -q compile  |  ./gradlew run", "Compile quietly; run (application plugin)."],
    ["java -jar app.jar", "Run a jar that names its main class."],
  ],
  code: String.raw`mkdir -p demo/src/main/java/app && cd demo

cat > src/main/java/app/Main.java <<'EOF'
package app;

public class Main {
    public static void main(String[] args) {
        System.out.println("built with Maven");
    }
}
EOF

cat > pom.xml <<'EOF'
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example</groupId>
  <artifactId>demo</artifactId>
  <version>1.0</version>
  <properties>
    <maven.compiler.release>21</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  </properties>
</project>
EOF

mvn -q package
java -cp target/demo-1.0.jar app.Main

# Gradle: create a project with a wrapper, then run it
# gradle init --type java-application
# ./gradlew run`,
  norun: "It needs Maven installed and downloads plugins on first use.",
  gotchas: ["Commit the wrapper (mvnw or gradlew) so everyone builds with the same version.", "Set the Java release explicitly. Otherwise the result depends on each machine's setup.", "Don't commit target/ or build/."],
  docs: [["Maven in 5 minutes", "https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html"], ["Gradle: building Java applications", "https://docs.gradle.org/current/samples/sample_building_java_applications.html"]],
  see: ["junit", "java-program"],
},
{
  id: "junit", title: "Testing with JUnit", cat: "Tools",
  tags: ["junit", "test", "assertEquals", "ParameterizedTest", "BeforeEach", "mock"],
  sum: "JUnit runs methods marked @Test. Put them under src/test/java and run mvn test or ./gradlew test.",
  syn: [
    ["@Test void addsNumbers() { }", "A test."],
    ["assertEquals(expected, actual)", "Expected value goes first."],
    ["assertEquals(0.3, x, 1e-9)", "Decimals need a tolerance."],
    ["assertThrows(IOException.class, () -> f())", "Expect an exception; returns it."],
    ["assertAll(() -> ..., () -> ...)", "Report every failure, not just the first."],
    ["@BeforeEach, @AfterEach", "Run around every test."],
    ["@ParameterizedTest @CsvSource({\"1,2\", \"3,4\"})", "One test, many inputs."],
    ["@TempDir Path dir", "Temporary folder."],
  ],
  code: String.raw`// src/test/java/app/MovingAverageTest.java
package app;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class MovingAverageTest {
    private MovingAverage avg;

    @BeforeEach
    void setUp() { avg = new MovingAverage(3); }

    @Test
    void averagesTheLastValues() {
        for (int v : new int[]{1, 2, 3, 10}) avg.add(v);
        assertEquals(5.0, avg.value(), 1e-9);          // (2 + 3 + 10) / 3
    }

    @Test
    void rejectsBadSize() {
        var e = assertThrows(IllegalArgumentException.class, () -> new MovingAverage(0));
        assertTrue(e.getMessage().contains("size"));
    }

    @ParameterizedTest
    @CsvSource({"4, 4.0", "-2, -2.0"})
    void singleValue(int input, double expected) {
        avg.add(input);
        assertEquals(expected, avg.value(), 1e-9);
    }
}`,
  norun: "It needs the JUnit library and a MovingAverage class in your project.",
  gotchas: ["JUnit creates a new test object for each test, so instance fields don't carry over.", "JUnit 4 imports (org.junit.Test) don't mix with JUnit 5 and later (org.junit.jupiter.api.Test). Check your imports when tests don't run."],
  docs: [["JUnit user guide", "https://docs.junit.org/"]],
  see: ["build-tools"],
});

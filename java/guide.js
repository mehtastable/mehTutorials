window.GUIDE = {
  id: "java", name: "Java", lang: "java",
  headline: "Java, the modern parts included",
  intro: "Java 21 with records, pattern matching, streams and virtual threads, next to the fundamentals you look up every week.",
  groups: [
    { name: "Foundations", categories: ["Foundations"] },
    { name: "Basics", categories: ["Syntax", "Data types"] },
    { name: "Object-oriented Java", categories: ["Classes", "Type modeling"] },
    { name: "Collections & streams", categories: ["Collections", "Functional style"] },
    { name: "Errors & I/O", categories: ["Errors & I/O"] },
    { name: "Concurrency", categories: ["Concurrency"] },
    { name: "Tools", categories: ["Tools"] },
  ],
  picks: [
    ["An ordered list", "ArrayList", "java-lists", "The default List: fast index access and append."],
    ["Lookup by key", "HashMap", "java-maps", "Average constant time. TreeMap sorts keys; LinkedHashMap keeps insertion order."],
    ["A stack or queue", "ArrayDeque", "sets-queues", "The Java docs recommend it over the old Stack class."],
    ["A type that only carries data", "record", "records", "Constructor, accessors, equals, hashCode and toString included."],
    ["A fixed set of alternatives", "sealed interface + switch", "sealed-patterns", "The compiler checks that you handled every case."],
    ["A result that may be missing", "Optional", "optional", "Makes 'no result' visible in the return type."],
    ["Many blocking calls at once", "Virtual threads", "executors-virtual", "Cheap threads: write plain blocking code (Java 21)."],
    ["Close files and connections", "try-with-resources", "java-exceptions", "Closes on success and on failure."],
  ],
  footnote: "Examples compile and run on Java 21, a long-term support release. Java 25 is the newer long-term support release; entries mention it where it changes what you'd write.",
};
window.ENTRIES = [];

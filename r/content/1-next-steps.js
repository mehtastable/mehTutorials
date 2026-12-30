// Next steps: lessons 8 to 14.
ENTRIES.push(
{
  id: "next-lookup", lesson: 8, part: "Next steps", title: "Named Vectors & Lists", tags: ["names", "lookup", "table", "list", "count"],
  sum: "Store values under a name instead of a position, and look them up.",
  steps: [
    "c(led = 40, cap = 12) makes a vector whose items have names.",
    "stock[[\"mcu\"]] reads one value by name.",
    "stock[\"fan\"] <- 5 adds one, or replaces it if the name is already there.",
    "names(stock) lists the names, and \"relay\" %in% names(stock) checks for one.",
    "All items in a vector have the same type. For a mix, use list(name = \"Ada\", age = 36) in the same way.",
  ],
  syn: [["x <- c(a = 1, b = 2)", "Create."], ["x[[\"a\"]]", "Read one value."], ["x[\"c\"] <- 3", "Add or replace."], ["names(x)", "All the names."], ["\"a\" %in% names(x)", "Is it there?"], ["x[names(x) != \"a\"]", "Everything except a."], ["table(v)", "Count how often each value appears."]],
  code: String.raw`stock <- c(led = 40, cap = 12, mcu = 3)

cat("mcu:", stock[["mcu"]], "\n")
stock["fan"] <- 5                       # add a new one
stock["led"] <- stock[["led"]] - 5      # change one

if ("relay" %in% names(stock)) {
  cat("relay:", stock[["relay"]], "\n")
} else {
  cat("no relay\n")
}

for (part in names(stock)) {
  cat(part, stock[[part]], "\n")
}
cat("kinds of parts:", length(stock), "\n")`,
  task: "Count how many times each letter appears in the word banana, and print each letter with its count.",
  solution: String.raw`letters_used <- strsplit("banana", "")[[1]]
counts <- table(letters_used)
for (letter in names(counts)) {
  cat(letter, counts[[letter]], "\n")
}`,
  gotchas: ["stock[\"mcu\"] keeps the name with the value. stock[[\"mcu\"]] gives just the value.", "Asking for a missing name with [ ] gives NA, not an error. With [[ ]] it's an error: subscript out of bounds."],
  docs: [["Advanced R: subsetting", "https://adv-r.hadley.nz/subsetting.html"], ["Introduction to R: lists", "https://cran.r-project.org/doc/manuals/r-release/R-intro.html#Lists-and-data-frames"]], ref: [["r-vectors", "Vectors & Factors"], ["r-apply", "Lists & the apply Family"]],
},
{
  id: "next-text", lesson: 9, title: "Working with Text", tags: ["trimws", "strsplit", "toupper", "sub", "paste"],
  sum: "Clean text up, take it apart, and turn pieces of it into numbers.",
  steps: [
    "trimws() removes spaces from both ends. Do it first with anything a person or a file gave you.",
    "strsplit(text, \"=\")[[1]] cuts the text at every =. It gives a list, because it can split many texts at once, so take the first item.",
    "Pieces are still text. Use as.numeric before doing math with them.",
    "paste glues text together. sep goes between different inputs, collapse between the items of one vector.",
    "These functions work on a whole vector at once: toupper(c(\"a\", \"b\")).",
  ],
  syn: [["trimws(s)", "Remove spaces at both ends."], ["nchar(s)", "How many characters. length(s) counts items instead."], ["toupper(s), tolower(s)", "Change case."], ["strsplit(s, \",\")[[1]]", "Cut into pieces."], ["paste(v, collapse = \"-\")", "Glue a vector together."], ["paste0(\"a\", 1)", "Glue with nothing between."], ["sub(\"a\", \"b\", s), gsub(\"a\", \"b\", s)", "Replace the first, replace all."], ["grepl(\"x\", s)", "Does it contain x?"], ["substr(s, 1, 3)", "Characters 1 to 3."]],
  code: String.raw`raw <- "  Temp=21.5  "
clean <- trimws(raw)
cat("[", clean, "] has ", nchar(clean), " characters\n", sep = "")
cat(toupper(clean), "\n")

if (grepl("=", clean)) {
  parts <- strsplit(clean, "=")[[1]]
  cat("name:", parts[1], "\n")
  cat("one more:", as.numeric(parts[2]) + 1, "\n")
}

cat(sub("Temp", "Temperature", clean), "\n")
cat(paste(c("red", "green", "blue"), collapse = "-"), "\n")`,
  task: "From the text 'ada lovelace', print the initials in capitals: AL.",
  solution: String.raw`words <- strsplit("ada lovelace", " ")[[1]]
initials <- toupper(substr(words, 1, 1))
cat(paste(initials, collapse = ""), "\n")`,
  gotchas: ["A dot in sub, gsub, grepl and strsplit means any character. Add fixed = TRUE to take the text literally.", "length(\"hello\") is 1, because it's one text. nchar(\"hello\") is 5."],
  docs: [["R for Data Science: strings", "https://r4ds.hadley.nz/strings.html"]], ref: [["r-text-dates", "Text & Dates"]],
},
{
  id: "next-files", lesson: 10, title: "Read & Write Files", tags: ["writeLines", "readLines", "read.csv", "write.csv", "append"],
  sum: "Keep data after your script ends, and read data that something else saved.",
  steps: [
    "writeLines writes a vector to a file, one item per line. An existing file is replaced.",
    "cat(..., file = name, append = TRUE) adds to the end.",
    "readLines reads a file into a vector, one text per line. Turn it into numbers with as.numeric.",
    "Most data comes as a table. read.csv(\"data.csv\") reads one straight into a data frame.",
    "A plain file name means R's working folder. getwd() shows it.",
  ],
  syn: [["writeLines(c(\"a\", \"b\"), \"a.txt\")", "Write, replacing the file."], ["cat(\"c\\n\", file = \"a.txt\", append = TRUE)", "Add to the end."], ["readLines(\"a.txt\")", "One text per line."], ["read.csv(\"a.csv\")", "Read a table."], ["write.csv(d, \"a.csv\", row.names = FALSE)", "Save a table."], ["file.exists(\"a.txt\")", "Is it there?"]],
  code: String.raw`writeLines(c("21.5", "23.0"), "temps.txt")          # start a new file
cat("19.5\n", file = "temps.txt", append = TRUE)    # add to the end

values <- as.numeric(readLines("temps.txt"))
for (v in values) {
  cat("read", v, "\n")
}
cat("lines:", length(values), "sum:", sum(values), "\n")

# a whole table at once
d <- data.frame(room = c("kitchen", "attic"), temp = c(21.5, 27))
write.csv(d, "rooms.csv", row.names = FALSE)
print(read.csv("rooms.csv"))`,
  task: "Write the numbers 4, 9, 2, 7 and 5 to a file, one per line. Then read the file and print how many lines it has and the largest number.",
  solution: String.raw`writeLines(as.character(c(4, 9, 2, 7, 5)), "numbers.txt")

numbers <- as.numeric(readLines("numbers.txt"))
cat("lines:", length(numbers), "\n")
cat("largest:", max(numbers), "\n")`,
  gotchas: ["'cannot open file' usually means R is looking in another folder. Check getwd().", "On Windows, write paths with / or \\\\, not a single \\.", "Leave out row.names = FALSE and write.csv adds a column of row numbers."],
  docs: [["R for Data Science: data import", "https://r4ds.hadley.nz/data-import.html"], ["R data import and export", "https://cran.r-project.org/doc/manuals/r-release/R-data.html"]], ref: [["r-files", "Read & Write Files"], ["r-data-frames", "Data Frames"]],
},
{
  id: "next-errors", lesson: 11, title: "When Things Go Wrong", tags: ["tryCatch", "warning", "stop", "NA", "error"],
  sum: "Handle bad input and missing files without stopping.",
  steps: [
    "R has two kinds of trouble. An error stops the script. A warning only tells you something looks wrong.",
    "as.numeric(\"n/a\") gives NA (missing) and a warning. is.na checks for it.",
    "suppressWarnings hides a warning you expected and have dealt with.",
    "tryCatch runs some code and, if there's an error, runs your function instead of stopping.",
    "stop(\"message\") makes an error of your own.",
  ],
  syn: [["is.na(x)", "Is it missing?"], ["tryCatch(code, error = function(e) ...)", "Run code; do this if it fails."], ["conditionMessage(e)", "What the error says."], ["stop(\"why\")", "Report a problem."], ["warning(\"careful\")", "Warn, but carry on."], ["file.exists(\"a.txt\")", "Check first, instead of failing."]],
  code: String.raw`for (text in c("21.5", "n/a", "19")) {
  value <- suppressWarnings(as.numeric(text))
  if (is.na(value)) {
    cat("skipped:", text, "\n")
  } else {
    cat("ok:", value, "\n")
  }
}

if (file.exists("missing.txt")) {
  print(readLines("missing.txt"))
} else {
  cat("there is no missing.txt\n")
}

result <- tryCatch(
  log("ten"),                           # log needs a number
  error = function(e) {
    cat("caught:", conditionMessage(e), "\n")
    NA                                  # use this as the result instead
  }
)
cat("still running, result is", result, "\n")`,
  task: "Write safe_divide(a, b) that prints the result, or 'can't divide by zero' when b is 0. Try it with 10 and 4, then with 1 and 0.",
  solution: String.raw`safe_divide <- function(a, b) {
  if (b == 0) {
    cat("can't divide by zero\n")
  } else {
    cat(a / b, "\n")
  }
}

safe_divide(10, 4)
safe_divide(1, 0)`,
  gotchas: ["1 / 0 isn't an error in R. It gives Inf.", "x == NA is never TRUE. Use is.na(x).", "One NA makes sum and mean give NA. Add na.rm = TRUE to leave missing values out."],
  docs: [["Advanced R: conditions", "https://adv-r.hadley.nz/conditions.html"]], ref: [["r-control", "if, Loops & Functions"]],
},
{
  id: "next-types", lesson: 12, title: "Lists as Records", tags: ["list", "record", "dollar", "function", "class"],
  sum: "Keep data that belongs together in one thing, and write functions that use it.",
  steps: [
    "list(name = \"oven\", temp = 180, limit = 90) keeps values of different types together.",
    "Reach a part with $: oven$temp.",
    "Write a small function that makes the list, so every sensor has the same parts.",
    "Other functions take the whole thing: status(oven).",
    "Changing a list inside a function changes only that function's copy. Give the new one back.",
  ],
  syn: [["s <- list(name = \"oven\", temp = 180)", "Make one."], ["s$name", "Read a part."], ["s$temp <- 175", "Change it."], ["str(s)", "Show everything inside."], ["sensors <- list(a, b)", "A list of them."], ["sensors[[1]]$name", "A part of the first one."]],
  code: String.raw`new_sensor <- function(name, temp, limit) {
  list(name = name, temp = temp, limit = limit)
}

status <- function(s) {
  if (s$temp > s$limit) "HIGH" else "ok"
}

kitchen <- new_sensor("kitchen", 21.5, 25)
oven <- new_sensor("oven", 180, 90)

for (s in list(kitchen, oven)) {
  cat(s$name, s$temp, status(s), "\n")
}

kitchen$temp <- 26                      # change one; the other stays the same
cat("kitchen is now", status(kitchen), "\n")`,
  task: "Make a type for a rectangle with a width and a height, and a function or method that gives its area. Print the area of a 3 by 4 rectangle.",
  solution: String.raw`new_rectangle <- function(width, height) {
  list(width = width, height = height)
}

area <- function(r) {
  r$width * r$height
}

cat(area(new_rectangle(3, 4)), "\n")`,
  gotchas: ["s$tmep (a typo) gives NULL, not an error. That can hide a mistake for a long time.", "Many things of the same kind usually fit better in a data frame, with one row for each.", "R also has classes, in several styles (S3, S4, R6). You can go a long way before you need them."],
  docs: [["Advanced R: lists", "https://adv-r.hadley.nz/vectors-chap.html#lists"], ["Advanced R: S3 classes", "https://adv-r.hadley.nz/s3.html"]], ref: [["r-apply", "Lists & the apply Family"], ["r-data-frames", "Data Frames"]],
},
{
  id: "next-sort", lesson: 13, title: "Sort & Filter", tags: ["sort", "order", "filter", "which.max", "data frame"],
  sum: "Put things in order, pick the ones you want, and find the biggest.",
  steps: [
    "sort(x) gives a sorted copy of a vector.",
    "order(x) gives positions instead: which item goes first, which second. That's what you use to sort a table.",
    "rooms[order(rooms$temp), ] means: the rows in this order, and all columns. Don't forget the comma.",
    "rooms[rooms$temp > 20, ] keeps only the rows that pass the test.",
  ],
  syn: [["sort(x)", "Smallest first."], ["sort(x, decreasing = TRUE)", "Largest first."], ["d[order(d$temp), ]", "Sort a table by a column."], ["d[order(-d$temp), ]", "Largest first."], ["x[x > 20]", "Keep only some."], ["d[d$temp > 20, ]", "Keep only some rows."], ["which.max(x)", "Position of the largest."]],
  code: String.raw`temps <- c(21.5, 19.0, 26.5, 23.0)
cat("sorted:", sort(temps), "\n")
cat("largest first:", sort(temps, decreasing = TRUE), "\n")

rooms <- data.frame(name = c("kitchen", "attic", "cellar"),
                    temp = c(21, 27, 14))
print(rooms[order(rooms$temp), ])

warm <- rooms[rooms$temp > 20, ]
cat("above 20:", warm$name, "\n")

hottest <- rooms$name[which.max(rooms$temp)]
cat("hottest:", hottest, "\n")`,
  task: "Sort the words pear, fig, banana and melon by length, shortest first, and print them.",
  solution: String.raw`words <- c("pear", "fig", "banana", "melon")
for (word in words[order(nchar(words))]) {
  cat(word, "\n")
}`,
  gotchas: ["rooms[order(rooms$temp)] without the comma picks columns, and you get 'undefined columns selected'.", "The numbers on the left are the original row names, so they come out in a mixed order after sorting."],
  docs: [["R for Data Science: arrange and filter", "https://r4ds.hadley.nz/data-transform.html"]], ref: [["r-data-frames", "Data Frames"], ["r-dplyr", "dplyr & tidyr: Work with Tables"]],
},
{
  id: "next-project", lesson: 14, title: "Project: Sensor Log", tags: ["project", "practice", "csv", "tapply", "report"],
  sum: "Read a messy log file, skip the bad lines, and report an average for each room.",
  steps: [
    "The first line only makes a file to work on. In real life the file already exists.",
    "read.csv reads the whole table. The file has no line with column names, so give them yourself.",
    "Turn the second column into numbers. The bad ones become NA.",
    "Report those rows, then keep only the good ones.",
    "tapply(values, groups, mean) works out the average for each room.",
  ],
  code: String.raw`writeLines(c("kitchen,21.5", "attic,27.0", "kitchen,22.5", "cellar,oops", "attic,29.0"), "log.txt")

d <- read.csv("log.txt", header = FALSE, col.names = c("room", "text"))
d$temp <- suppressWarnings(as.numeric(d$text))

for (i in which(is.na(d$temp))) {
  cat("line ", i, " skipped: ", d$text[i], "\n", sep = "")
}
good <- d[!is.na(d$temp), ]

averages <- tapply(good$temp, good$room, mean)
counts <- table(good$room)
for (room in names(averages)) {
  label <- if (averages[[room]] >= 25) "HIGH" else "ok"
  cat(sprintf("%s: %.1f %s (%d readings)\n", room, averages[[room]], label, counts[[room]]))
}`,
  task: "From the same log, print only the highest reading and the room it came from. Skip the bad line.",
  solution: String.raw`writeLines(c("kitchen,21.5", "attic,27.0", "kitchen,22.5", "cellar,oops", "attic,29.0"), "log.txt")

d <- read.csv("log.txt", header = FALSE, col.names = c("room", "text"))
d$temp <- suppressWarnings(as.numeric(d$text))
best <- which.max(d$temp)               # which.max ignores NA
cat("highest:", d$temp[best], "in the", d$room[best], "\n")`,
  gotchas: ["One bad value makes the whole column text. If a column you expected to be numbers isn't, look for it.", "Never just drop bad rows without saying so. Whoever reads your report needs to know."],
  docs: [["R for Data Science", "https://r4ds.hadley.nz/"]], ref: [["r-files", "Read & Write Files"], ["r-dplyr", "dplyr & tidyr: Work with Tables"], ["r-ggplot", "Charts: ggplot2 & Built-in"]],
});

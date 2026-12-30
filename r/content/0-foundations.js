// Foundations: seven short lessons, in order. Same steps in every guide, so they can be compared.
ENTRIES.push(
{
  id: "first-program", lesson: 1, title: "Your First Program", tags: ["start", "install", "cat", "print", "comment"],
  sum: "Print something, run it, and see what an error looks like.",
  steps: [
    "Install R from r-project.org, then RStudio, which is where most people write it. Or press Run on this page and skip both.",
    "cat() shows text and numbers. \"\\n\" at the end starts a new line.",
    "A line with just a value shows that value. The [1] in front means this is item 1.",
    "Anything after # is a comment: a note for people.",
  ],
  syn: [["cat(\"hi\\n\")", "Show text."], ["cat(\"n is\", 5, \"\\n\")", "Show several things, with a space between."], ["2 + 3", "Show a result."], ["# note", "Comment."]],
  code: String.raw`# My first program
cat("Hello!\n")
cat("2 + 3 is", 2 + 3, "\n")
2 + 3`,
  task: "Print your name on one line and the result of 12 * 12 on the next.",
  solution: String.raw`cat("Ada\n")
cat(12 * 12, "\n")`,
  gotchas: ["If the prompt changes from > to +, R is waiting for you to finish a line, usually a missing ) or quote. Press Esc to cancel.", "cat() doesn't start a new line by itself. Add \"\\n\"."],
  docs: [["R for Data Science: workflow basics", "https://r4ds.hadley.nz/workflow-basics.html"], ["Download R", "https://www.r-project.org/"]], ref: [["r-basics", "Variables, Types & Math"]],
},
{
  id: "first-variables", lesson: 2, title: "Variables & Math", tags: ["assign", "numeric", "character", "paste", "beginner"],
  sum: "Give values a name so you can use and change them.",
  steps: [
    "name <- value stores a value. The arrow is the usual way in R; = works too.",
    "You don't declare a type. Numbers are decimals unless you ask otherwise.",
    "paste0() joins text and numbers with nothing in between. paste() puts a space between them.",
    "In RStudio, Alt+- (Option+- on a Mac) types the arrow.",
  ],
  syn: [["x <- 5", "Store a value."], ["x <- x + 1", "Change it."], ["7 / 2, 7 %/% 2, 7 %% 2", "3.5; whole part 3; remainder 1."], ["2^3", "Power."], ["paste0(x, \"s\")", "Join into one text."], ["round(x, 1)", "Round to one decimal."]],
  code: String.raw`item <- "sensor"
count <- 4
price <- 2.50

total <- count * price
cat(count, paste0(item, "s"), "cost", total, "dollars\n")

count <- count + 1      # one more
cat("now there are", count, "\n")
cat("7 / 2 =", 7 / 2, "\n")`,
  task: "Store a temperature in Celsius (say 25), convert it with F = C * 9 / 5 + 32, and print both.",
  solution: String.raw`celsius <- 25
fahrenheit <- celsius * 9 / 5 + 32
cat(celsius, "C is", fahrenheit, "F\n")`,
  gotchas: ["x<-5 stores 5 in x. To ask whether x is less than -5, add spaces: x < -5.", "Capitals matter: Total and total are different.", "A dot is just part of a name in R: total.cost is one variable."],
  docs: [["An Introduction to R", "https://cran.r-project.org/doc/manuals/r-release/R-intro.html"]], ref: [["r-basics", "Variables, Types & Math"], ["r-text-dates", "Text & Dates"]],
},
{
  id: "first-decisions", lesson: 3, title: "Decisions with if", tags: ["if", "else", "comparison", "TRUE", "beginner"],
  sum: "Run different code depending on a condition.",
  steps: [
    "A condition is something that's TRUE or FALSE, such as temp > 30.",
    "Put the condition in ( ) and the lines that belong to it in { }.",
    "else if adds another condition. else catches everything left over.",
    "Join conditions with && (and), || (or), ! (not).",
  ],
  syn: [["if (x > 10) { }", "Run the block when true."], ["} else if (x > 5) {", "Otherwise, if this is true."], ["} else {", "Otherwise."], ["== != < <= > >=", "Compare."], ["ifelse(x > 0, \"yes\", \"no\")", "Pick a value for every item of a list at once."]],
  code: String.raw`temp <- 28

if (temp > 30) {
  cat("hot\n")
} else if (temp > 20) {
  cat("comfortable\n")
} else {
  cat("cold\n")
}

door_open <- TRUE
if (temp > 25 && door_open) {
  cat("close the door\n")
}`,
  task: "Given a score, print A for 90 and up, B for 80 and up, and otherwise 'keep going'. Try 85.",
  solution: String.raw`score <- 85

if (score >= 90) {
  cat("A\n")
} else if (score >= 80) {
  cat("B\n")
} else {
  cat("keep going\n")
}`,
  gotchas: ["Keep else on the same line as the closing brace. On its own line, R thinks the if is already finished.", "'missing value where TRUE/FALSE needed' means the value was NA, R's word for missing."],
  docs: [["Advanced R: control flow", "https://adv-r.hadley.nz/control-flow.html"]], ref: [["r-control", "if, Loops & Functions"]],
},
{
  id: "first-loops", lesson: 4, title: "Loops", tags: ["for", "while", "repeat", "beginner"],
  sum: "Repeat work without copying code.",
  steps: [
    "1:5 is the numbers 1, 2, 3, 4, 5.",
    "for (i in 1:3) { } runs the block with i set to 1, 2, 3.",
    "while repeats as long as its condition is TRUE.",
    "To add things up, start a total at 0 before the loop.",
  ],
  syn: [["for (i in 1:5) { }", "1, 2, 3, 4, 5."], ["while (x > 0) { }", "Repeat while true."], ["break", "Leave the loop now."], ["next", "Skip to the next round."], ["sum(1:5)", "Often you don't need a loop at all."]],
  code: String.raw`for (i in 0:2) {
  cat("step", i, "\n")
}

total <- 0
for (n in 1:5) {
  total <- total + n
}
cat("1 + 2 + 3 + 4 + 5 =", total, "\n")

countdown <- 3
while (countdown > 0) {
  cat(countdown, "\n")
  countdown <- countdown - 1
}
cat("go\n")`,
  task: "Print the 7 times table from 7 x 1 to 7 x 5.",
  solution: String.raw`for (n in 1:5) {
  cat("7 x", n, "=", 7 * n, "\n")
}`,
  gotchas: ["1:0 counts down: it's 1, 0, not nothing. When a list might be empty, loop over seq_along(x).", "If a loop never ends, press Esc in RStudio or Stop on this page."],
  docs: [["Advanced R: loops", "https://adv-r.hadley.nz/control-flow.html#loops"]], ref: [["r-control", "if, Loops & Functions"]],
},
{
  id: "first-functions", lesson: 5, title: "Functions", tags: ["function", "return", "parameter", "beginner"],
  sum: "Name a piece of work so you can reuse it.",
  steps: [
    "name <- function(inputs) { } defines a function. Nothing runs until you call it.",
    "The last value in the function is the result.",
    "return() gives a result early.",
    "Variables made inside a function exist only there.",
  ],
  syn: [["area <- function(w, h) w * h", "Define, on one line."], ["area(3, 4)", "Call it."], ["area(h = 4, w = 3)", "Name the inputs, in any order."], ["function(x, digits = 1)", "Give an input a default."], ["?round", "Read the help for a function."]],
  code: String.raw`area <- function(width, height) {
  width * height
}

describe <- function(width, height) {
  size <- area(width, height)      # functions can use other functions
  if (size > 50) {
    return("large")
  }
  "small"
}

cat(area(3, 4), "\n")
cat(describe(3, 4), describe(10, 8), "\n")`,
  task: "Write is_even(n) that returns TRUE or FALSE. Hint: n %% 2 is the remainder after dividing by 2.",
  solution: String.raw`is_even <- function(n) {
  n %% 2 == 0
}

cat(is_even(10), is_even(7), "\n")`,
  gotchas: ["cat() shows a value; the last line of a function gives it back to your program.", "Define a function above the line that calls it."],
  docs: [["R for Data Science: functions", "https://r4ds.hadley.nz/functions.html"]], ref: [["r-control", "if, Loops & Functions"], ["r-apply", "Lists & the apply Family"]],
},
{
  id: "first-lists", lesson: 6, title: "Vectors & Data Frames", tags: ["vector", "c", "data.frame", "index", "beginner"],
  sum: "Keep many values together. This is what R is made for.",
  steps: [
    "c() combines values into a vector: c(3, 5, 8).",
    "Positions start at 1, so temps[1] is the first one.",
    "Math works on the whole vector at once: temps * 2 doubles every value.",
    "Put a condition in the brackets to keep only some values: temps[temps > 22].",
    "A data frame is a table. Each column is a vector, and $ picks one.",
  ],
  syn: [["x <- c(3, 5, 8)", "Create."], ["x[1], x[length(x)]", "First, last."], ["x <- c(x, 9)", "Add to the end."], ["mean(x), sum(x), max(x)", "Average, total, largest."], ["x[x > 4]", "Only the values above 4."], ["df$temp", "One column of a table."]],
  code: String.raw`temps <- c(21.5, 23.0, 19.5)
temps <- c(temps, 24.0)

cat("first:", temps[1], "last:", temps[length(temps)], "\n")
cat("warm ones:", temps[temps > 22], "\n")
cat("average:", mean(temps), "\n")

week <- data.frame(day = c("Mon", "Tue", "Wed", "Thu"), temp = temps)
week$fahrenheit <- week$temp * 9 / 5 + 32
week
week[week$temp > 22, "day"]`,
  task: "From c(4, 9, 2, 7), find the largest number with a loop, without using max().",
  solution: String.raw`numbers <- c(4, 9, 2, 7)

largest <- numbers[1]
for (n in numbers) {
  if (n > largest) {
    largest <- n
  }
}
cat(largest, "\n")`,
  gotchas: ["Positions start at 1, not 0. x[0] gives an empty result instead of an error.", "x[-1] means everything except the first item. In Python it would be the last one.", "Asking past the end gives NA, not an error."],
  docs: [["R for Data Science: data transformation", "https://r4ds.hadley.nz/data-transform.html"]], ref: [["r-vectors", "Vectors"], ["r-data-frames", "Data Frames"]],
},
{
  id: "first-project", lesson: 7, title: "Project: Temperature Report", tags: ["project", "practice", "beginner"],
  sum: "Put lessons 1 to 6 together in one small program.",
  steps: [
    "Break the problem down: average the readings, label each one, print a report.",
    "Write one function for each job, then a short main part that uses them.",
    "seq_along(readings) gives the positions: 1, 2, 3, 4.",
    "format(x, nsmall = 1) shows at least one decimal.",
  ],
  code: String.raw`average <- function(values) {
  sum(values) / length(values)
}

label <- function(temp) {
  if (temp >= 25) {
    "hot"
  } else if (temp >= 20) {
    "ok"
  } else {
    "cold"
  }
}

readings <- c(18.5, 22.0, 26.5, 21.0)

cat("Temperature report\n")
for (i in seq_along(readings)) {
  cat(paste0(i, ":"), format(readings[i], nsmall = 1), label(readings[i]), "\n")
}
cat("average:", format(average(readings), nsmall = 1), "\n")`,
  task: "Add a function count_hot(values) that returns how many readings are labeled hot, and print the result.",
  solution: String.raw`count_hot <- function(values) {
  count <- 0
  for (v in values) {
    if (v >= 25) {
      count <- count + 1
    }
  }
  count
}

readings <- c(18.5, 22.0, 26.5, 21.0)
cat("hot readings:", count_hot(readings), "\n")`,
  gotchas: ["Once you know vectors, count_hot is one line: sum(values >= 25). TRUE counts as 1.", "mean() already exists. average() here is only for practice."],
  docs: [["R for Data Science, free online", "https://r4ds.hadley.nz/"]], ref: [["r-dplyr", "dplyr: Work with Tables"], ["r-ggplot", "Charts with ggplot2"], ["r-stats", "Statistical Tests & Models"]],
});

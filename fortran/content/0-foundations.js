// Foundations: seven short lessons, in order. Same steps in every guide, so they can be compared.
ENTRIES.push(
{
  id: "first-program", lesson: 1, title: "Your First Program", tags: ["start", "install", "print", "comment", "gfortran"],
  sum: "Print something, compile it, and see what an error looks like.",
  steps: [
    "Install gfortran, then check it in a terminal: gfortran --version.",
    "Save the code below as hello.f90. Compile it with gfortran hello.f90 -o hello, then run ./hello.",
    "A program starts with program name and ends with end program name.",
    "implicit none makes Fortran complain about misspelled variables. Always write it.",
    "print *, shows values. The * means use the default layout.",
  ],
  syn: [["program hello ... end program hello", "The whole program goes in between."], ["implicit none", "Every variable must be declared."], ["print *, 'hi'", "Show text."], ["print *, a, b", "Show several things."], ["! note", "Comment."]],
  code: String.raw`program hello
    implicit none
    ! My first program
    print *, "Hello!"
    print *, "2 + 3 is", 2 + 3
end program hello`,
  task: "Print your name on one line and the result of 12 * 12 on the next.",
  solution: String.raw`program answer
    implicit none
    print *, "Ada"
    print *, 12 * 12
end program answer`,
  gotchas: ["print * starts each line with a space and pads numbers. Lesson 2 shows how to choose the layout.", "Fortran ignores capitals: PRINT, Print and print are the same.", "Name the file .f90, even for newer Fortran. A .f file is read with the old punch-card rules."],
  docs: [["Fortran-lang: Hello world", "https://fortran-lang.org/learn/quickstart/hello_world/"]], ref: [["f-basics", "Program, Variables & Math"], ["f-build", "Compile, Debug & fpm"]],
},
{
  id: "first-variables", lesson: 2, title: "Variables & Math", tags: ["integer", "real", "character", "format", "beginner"],
  sum: "Give values a name so you can use and change them.",
  steps: [
    "Declare every variable at the top, before the first instruction: integer :: count",
    "integer is for whole numbers, real for decimals, character(len=10) for text.",
    "Then give it a value with =.",
    "A format in quotes sets the layout: i0 is a whole number, f0.1 has one decimal, a is text.",
  ],
  syn: [["integer :: n", "Whole number."], ["real :: x", "Decimal."], ["character(len=20) :: name", "Text, up to 20 characters."], ["x = x + 1", "Change it."], ["print '(a, i0)', 'n = ', n", "Text, then a whole number."], ["** ", "Power: 2**3 is 8."]],
  code: String.raw`program variables
    implicit none
    character(len=6) :: item
    integer :: count
    real :: price, total

    item = "sensor"
    count = 4
    price = 2.50

    total = count * price
    print '(i0, a, a, a, f0.1, a)', count, " ", item, "s cost ", total, " dollars"

    count = count + 1        ! one more
    print '(a, i0)', "now there are ", count

    print '(a, i0)', "half of that: ", count / 2          ! whole numbers: 2, not 2.5
    print '(a, f0.1)', "exactly: ", count / 2.0
end program variables`,
  task: "Store a temperature in Celsius (say 25), convert it with F = C * 9 / 5 + 32, and print both.",
  solution: String.raw`program answer
    implicit none
    real :: celsius, fahrenheit

    celsius = 25.0
    fahrenheit = celsius * 9.0 / 5.0 + 32.0
    print '(f0.1, a, f0.1, a)', celsius, " C is ", fahrenheit, " F"
end program answer`,
  gotchas: ["7 / 2 is 3: dividing whole numbers drops the decimals.", "Fortran has no += or ++. Write count = count + 1.", "Text is padded with spaces to its full length. trim(name) removes them."],
  docs: [["Fortran-lang: variables", "https://fortran-lang.org/learn/quickstart/variables/"]], ref: [["f-basics", "Program, Variables & Math"], ["f-io", "Read, Write & Formats"]],
},
{
  id: "first-decisions", lesson: 3, title: "Decisions with if", tags: ["if", "then", "else", "logical", "beginner"],
  sum: "Run different code depending on a condition.",
  steps: [
    "Write if (condition) then, and close the block with end if.",
    "else if (...) then adds another condition. else catches everything left over.",
    "Join conditions with .and., .or., .not. The dots are part of the word.",
    "A true-or-false variable has the type logical, and its values are .true. and .false.",
  ],
  syn: [["if (x > 10) then ... end if", "Run the block when true."], ["else if (x > 5) then", "Otherwise, if this is true."], ["else", "Otherwise."], ["== /= < <= > >=", "Compare. /= means not equal."], ["if (x > 0) print *, 'yes'", "One line, no then."]],
  code: String.raw`program decisions
    implicit none
    integer :: temp
    logical :: door_open

    temp = 28

    if (temp > 30) then
        print '(a)', "hot"
    else if (temp > 20) then
        print '(a)', "comfortable"
    else
        print '(a)', "cold"
    end if

    door_open = .true.
    if (temp > 25 .and. door_open) then
        print '(a)', "close the door"
    end if
end program decisions`,
  task: "Given a score, print A for 90 and up, B for 80 and up, and otherwise 'keep going'. Try 85.",
  solution: String.raw`program answer
    implicit none
    integer :: score

    score = 85

    if (score >= 90) then
        print '(a)', "A"
    else if (score >= 80) then
        print '(a)', "B"
    else
        print '(a)', "keep going"
    end if
end program answer`,
  gotchas: ["Not equal is /=, not !=. The ! starts a comment, so != breaks the line.", "Old code writes .gt., .lt. and .eq. instead of >, < and ==. They mean the same."],
  docs: [["Fortran-lang: control flow", "https://fortran-lang.org/learn/quickstart/operators_control_flow/"]], ref: [["f-control", "if, select & do"]],
},
{
  id: "first-loops", lesson: 4, title: "Loops", tags: ["do", "while", "repeat", "beginner"],
  sum: "Repeat work without copying code.",
  steps: [
    "do i = 1, 3 runs the block with i set to 1, 2, 3. The last number is included.",
    "Close the block with end do.",
    "do while (condition) repeats as long as the condition is true.",
    "To add things up, set a total to 0 before the loop.",
  ],
  syn: [["do i = 1, 5 ... end do", "1, 2, 3, 4, 5."], ["do i = 10, 1, -1", "Count down. The third number is the step."], ["do while (x > 0) ... end do", "Repeat while true."], ["exit", "Leave the loop now."], ["cycle", "Skip to the next round."]],
  code: String.raw`program loops
    implicit none
    integer :: i, n, total, countdown

    do i = 0, 2
        print '(a, i0)', "step ", i
    end do

    total = 0
    do n = 1, 5
        total = total + n
    end do
    print '(a, i0)', "1 + 2 + 3 + 4 + 5 = ", total

    countdown = 3
    do while (countdown > 0)
        print '(i0)', countdown
        countdown = countdown - 1
    end do
    print '(a)', "go"
end program loops`,
  task: "Print the 7 times table from 7 x 1 to 7 x 5.",
  solution: String.raw`program answer
    implicit none
    integer :: n

    do n = 1, 5
        print '(a, i0, a, i0)', "7 x ", n, " = ", 7 * n
    end do
end program answer`,
  gotchas: ["do i = 0, 3 runs four times, because 3 is included. That's different from Python, C and Java.", "The words are exit and cycle, not break and continue.", "If a loop never ends, press Ctrl+C to stop it."],
  docs: [["Fortran-lang: loops", "https://fortran-lang.org/learn/quickstart/operators_control_flow/"]], ref: [["f-control", "if, select & do"]],
},
{
  id: "first-functions", lesson: 5, title: "Functions", tags: ["function", "contains", "result", "subroutine", "beginner"],
  sum: "Name a piece of work so you can reuse it.",
  steps: [
    "Put your functions after the word contains, near the end of the program.",
    "Inside, declare every input with intent(in), which means the function only reads it.",
    "result(name) says which variable holds the answer. Give it a value, and that's what comes back.",
    "Work that gives nothing back is a subroutine, and you run it with call.",
  ],
  syn: [["contains", "Functions go below this line."], ["function area(w, h) result(a)", "Define, with two inputs."], ["integer, intent(in) :: w, h", "Inputs it won't change."], ["a = w * h", "Set the result."], ["print *, area(3, 4)", "Call it."]],
  code: String.raw`program functions
    implicit none

    print '(i0)', area(3, 4)
    print '(a, a, a)', trim(describe(3, 4)), " ", trim(describe(10, 8))

contains

    function area(width, height) result(size)
        integer, intent(in) :: width, height
        integer :: size
        size = width * height
    end function area

    function describe(width, height) result(word)
        integer, intent(in) :: width, height
        character(len=5) :: word
        if (area(width, height) > 50) then     ! functions can use other functions
            word = "large"
        else
            word = "small"
        end if
    end function describe

end program functions`,
  task: "Write is_even(n) that returns true or false. Hint: mod(n, 2) is the remainder after dividing by 2.",
  solution: String.raw`program answer
    implicit none

    print *, is_even(10), is_even(7)

contains

    function is_even(n) result(even)
        integer, intent(in) :: n
        logical :: even
        even = mod(n, 2) == 0
    end function is_even

end program answer`,
  gotchas: ["Logical values print as T and F.", "Fortran passes the variable itself, not a copy. Without intent(in), a function can change your variable by accident."],
  docs: [["Fortran-lang: organizing code", "https://fortran-lang.org/learn/quickstart/organising_code/"]], ref: [["f-procedures", "Functions & Subroutines"], ["f-modules", "Modules"]],
},
{
  id: "first-lists", lesson: 6, title: "Arrays", tags: ["array", "allocatable", "index", "sum", "beginner"],
  sum: "Keep many values under one name. This is what Fortran does best.",
  steps: [
    "real :: temps(4) makes a list of four decimals.",
    "Positions start at 1, so temps(1) is the first one. Use round brackets.",
    "size gives the number of items; sum, maxval and minval work on the whole array.",
    "Math works on whole arrays at once: temps * 2 doubles every item, with no loop.",
  ],
  syn: [["real :: a(4)", "Four decimals."], ["a = [1.0, 2.0, 3.0, 4.0]", "Fill it."], ["a(1), a(size(a))", "First, last."], ["sum(a), maxval(a), minval(a)", "Total, largest, smallest."], ["a = a * 2 + 1", "Do it to every item."], ["real, allocatable :: a(:)", "An array whose size is decided later."]],
  code: String.raw`program arrays
    implicit none
    real, allocatable :: temps(:)
    integer :: i

    temps = [21.5, 23.0, 19.5]
    temps = [temps, 24.0]            ! add one to the end

    print '(a, f0.1, a, f0.1)', "first: ", temps(1), " last: ", temps(size(temps))
    print '(a, i0)', "how many: ", size(temps)

    do i = 1, size(temps)
        if (temps(i) > 22.0) then
            print '(f0.1, a)', temps(i), " is warm"
        end if
    end do

    print '(a, f0.1)', "average: ", sum(temps) / size(temps)
end program arrays`,
  task: "From [4, 9, 2, 7], find the largest number with a loop, without using maxval().",
  solution: String.raw`program answer
    implicit none
    integer :: numbers(4), largest, i

    numbers = [4, 9, 2, 7]

    largest = numbers(1)
    do i = 2, size(numbers)
        if (numbers(i) > largest) then
            largest = numbers(i)
        end if
    end do
    print '(i0)', largest
end program answer`,
  gotchas: ["Positions start at 1, not 0.", "Going past the end isn't checked unless you ask. Compile with -fcheck=all while you're learning.", "All items in [ ] must be the same type: write 24.0, not 24, among decimals."],
  docs: [["Fortran-lang: arrays", "https://fortran-lang.org/learn/quickstart/arrays_strings/"]], ref: [["f-arrays", "Arrays"]],
},
{
  id: "first-project", lesson: 7, title: "Project: Temperature Report", tags: ["project", "practice", "beginner"],
  sum: "Put lessons 1 to 6 together in one small program.",
  steps: [
    "Break the problem down: average the readings, label each one, print a report.",
    "values(:) means an array of any size.",
    "Write one function for each job, below contains.",
    "Build it a piece at a time and run it after every step.",
  ],
  code: String.raw`program report
    implicit none
    real :: readings(4)
    integer :: i

    readings = [18.5, 22.0, 26.5, 21.0]

    print '(a)', "Temperature report"
    do i = 1, size(readings)
        print '(i0, a, f0.1, a, a)', i, ": ", readings(i), " ", trim(label(readings(i)))
    end do
    print '(a, f0.1)', "average: ", average(readings)

contains

    function average(values) result(mean)
        real, intent(in) :: values(:)
        real :: mean
        mean = sum(values) / size(values)
    end function average

    function label(temp) result(word)
        real, intent(in) :: temp
        character(len=4) :: word
        if (temp >= 25.0) then
            word = "hot"
        else if (temp >= 20.0) then
            word = "ok"
        else
            word = "cold"
        end if
    end function label

end program report`,
  task: "Add a function count_hot(values) that returns how many readings are labeled hot, and print the result.",
  solution: String.raw`program answer
    implicit none
    real :: readings(4)

    readings = [18.5, 22.0, 26.5, 21.0]
    print '(a, i0)', "hot readings: ", count_hot(readings)

contains

    function count_hot(values) result(n)
        real, intent(in) :: values(:)
        integer :: n, i
        n = 0
        do i = 1, size(values)
            if (values(i) >= 25.0) n = n + 1
        end do
    end function count_hot

end program answer`,
  gotchas: ["Fortran can do this without the loop: n = count(values >= 25.0).", "An empty array has size 0, so the average divides by zero. Real programs check first."],
  docs: [["Fortran-lang: learn", "https://fortran-lang.org/learn/"], ["Best practices", "https://fortran-lang.org/learn/best_practices/"]], ref: [["f-types", "Derived Types"], ["f-io", "Read, Write & Formats"], ["f-modules", "Modules"]],
});

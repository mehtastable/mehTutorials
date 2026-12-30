// Next steps: lessons 8 to 14.
ENTRIES.push(
{
  id: "next-lookup", lesson: 8, part: "Next steps", title: "Look Things Up by Name", tags: ["findloc", "lookup", "search", "array", "character"],
  sum: "Fortran has no dictionary built in, so keep names and values in two arrays and search them.",
  steps: [
    "Use two arrays that belong together: names(1) goes with counts(1), names(2) with counts(2), and so on.",
    "All texts in an array have the same length. [character(len=8) :: \"led\", \"cap\"] fills short ones up with spaces.",
    "findloc(names, \"mcu\", dim=1) gives the position of the first match, or 0 when it isn't there.",
    "Add an item by putting the array and the new value in brackets: counts = [counts, 5].",
    "trim removes the extra spaces when you print.",
  ],
  syn: [["character(len=8), allocatable :: names(:)", "A list of texts that can grow."], ["[character(len=8) :: \"a\", \"b\"]", "Texts of the same length."], ["i = findloc(names, \"a\", dim=1)", "Position, or 0."], ["any(names == \"a\")", "Is it there?"], ["trim(names(i))", "Without the extra spaces."]],
  code: String.raw`program lookup
    implicit none
    character(len=8), allocatable :: names(:)
    integer, allocatable :: counts(:)
    integer :: i

    names = [character(len=8) :: "led", "cap", "mcu"]
    counts = [40, 12, 3]

    i = findloc(names, "mcu", dim=1)
    print '(a, i0)', "mcu: ", counts(i)

    names = [character(len=8) :: names, "fan"]      ! add a new one
    counts = [counts, 5]
    i = findloc(names, "led", dim=1)
    counts(i) = counts(i) - 5                       ! change one

    if (findloc(names, "relay", dim=1) == 0) then
        print '(a)', "no relay"
    end if

    do i = 1, size(names)
        print '(a, a, i0)', trim(names(i)), " ", counts(i)
    end do
    print '(a, i0)', "kinds of parts: ", size(names)
end program lookup`,
  task: "Count how many times each letter appears in the word banana, and print each letter with its count.",
  solution: String.raw`program answer
    implicit none
    character(len=*), parameter :: word = "banana"
    integer :: counts(26), i, k

    counts = 0                                  ! one counter per letter, a to z
    do i = 1, len(word)
        k = iachar(word(i:i)) - iachar("a") + 1     ! a is 1, b is 2
        counts(k) = counts(k) + 1
    end do

    do k = 1, 26
        if (counts(k) > 0) then
            print '(a, a, i0)', achar(iachar("a") + k - 1), " ", counts(k)
        end if
    end do
end program answer`,
  gotchas: ["Using 0 as a position reads memory outside the array. Check what findloc gives you.", "A name longer than len=8 is cut off without a word. Pick a length with room to spare.", "Growing an array copies all of it. For thousands of items, allocate the full size first."],
  docs: [["Fortran-lang: array functions", "https://fortran-lang.org/learn/intrinsics/array/"], ["Fortran-lang: arrays and strings", "https://fortran-lang.org/learn/quickstart/arrays_strings/"]], ref: [["f-arrays", "Arrays"], ["f-text", "Text"]],
},
{
  id: "next-text", lesson: 9, title: "Working with Text", tags: ["trim", "adjustl", "index", "character", "read"],
  sum: "Clean text up, take it apart, and turn pieces of it into numbers.",
  steps: [
    "character(len=:), allocatable :: s is a text whose length can change.",
    "adjustl moves the text to the left, past any spaces, and trim cuts the ones at the end. Together they clean both ends.",
    "index(s, \"=\") gives the position of the first =, or 0 if there isn't one.",
    "s(1:4) is characters 1 to 4. s(6:) is everything from 6 on.",
    "Turn text into a number by reading from it: read(s, *) x. Writing into a text does the reverse.",
  ],
  syn: [["trim(adjustl(s))", "Remove spaces at both ends."], ["len(s), len_trim(s)", "Length; length without spaces at the end."], ["index(s, \"=\")", "Where is it? 0 if missing."], ["s(1:4), s(6:)", "Part of a text."], ["a // b", "Join two texts."], ["read(s, *) x", "Text to number."], ["write(s, '(i0)') n", "Number to text."]],
  code: String.raw`program text
    implicit none
    character(len=*), parameter :: raw = "  Temp=21.5  "
    character(len=:), allocatable :: clean
    real :: value
    integer :: cut

    clean = trim(adjustl(raw))
    print '(a, a, a, i0, a)', "[", clean, "] has ", len(clean), " characters"
    print '(a)', upper(clean)

    cut = index(clean, "=")
    if (cut > 0) then
        print '(a, a)', "name: ", clean(1:cut-1)
        read(clean(cut+1:), *) value                ! text to number
        print '(a, f0.1)', "one more: ", value + 1
    end if

    print '(a)', "red" // "-" // "green" // "-" // "blue"

contains

    function upper(s) result(big)                   ! Fortran has none built in
        character(len=*), intent(in) :: s
        character(len=len(s)) :: big
        integer :: i
        do i = 1, len(s)
            if (s(i:i) >= "a" .and. s(i:i) <= "z") then
                big(i:i) = achar(iachar(s(i:i)) - 32)
            else
                big(i:i) = s(i:i)
            end if
        end do
    end function upper

end program text`,
  task: "From the text 'ada lovelace', print the initials in capitals: AL.",
  solution: String.raw`program answer
    implicit none
    character(len=*), parameter :: name = "ada lovelace"
    character(len=:), allocatable :: initials
    integer :: space

    initials = big(name(1:1))
    space = index(name, " ")
    initials = initials // big(name(space+1:space+1))   ! the letter after the space
    print '(a)', initials

contains

    function big(letter) result(capital)
        character(len=1), intent(in) :: letter
        character(len=1) :: capital
        capital = achar(iachar(letter) - 32)    ! capitals are 32 places earlier
    end function big

end program answer`,
  gotchas: ["One letter is s(3:3). s(3) means item 3 of an array.", "A text with a fixed length always has that length: shorter values get spaces, longer ones are cut.", "The -32 trick works for a to z only, not for letters with accents."],
  docs: [["Fortran-lang: text functions", "https://fortran-lang.org/learn/intrinsics/character/"]], ref: [["f-text", "Text"]],
},
{
  id: "next-files", lesson: 10, title: "Read & Write Files", tags: ["open", "close", "newunit", "iostat", "append"],
  sum: "Keep data after your program ends, and read data that something else saved.",
  steps: [
    "open(newunit=u, file=\"temps.txt\", ...) opens a file and puts a number for it in u. Use u in every read and write.",
    "status=\"replace\" starts a new file and erases an old one with the same name.",
    "position=\"append\" adds to the end.",
    "write(u, format) works like print, but into the file.",
    "read(u, *, iostat=ios) reads the next line. ios is 0 when it worked, and something else at the end of the file.",
  ],
  syn: [["open(newunit=u, file=\"a.txt\", status=\"replace\", action=\"write\")", "Write, replacing the file."], ["open(newunit=u, file=\"a.txt\", status=\"old\", position=\"append\", action=\"write\")", "Add to the end."], ["open(newunit=u, file=\"a.txt\", status=\"old\", action=\"read\")", "Read."], ["write(u, '(f0.1)') x", "Write a line."], ["read(u, *, iostat=ios) x", "Read a line. ios /= 0: no more, or bad."], ["close(u)", "Finish."]],
  code: String.raw`program files
    implicit none
    integer :: u, ios, count
    real :: value, total

    open(newunit=u, file="temps.txt", status="replace", action="write")
    write(u, '(f0.1)') 21.5
    write(u, '(f0.1)') 23.0
    close(u)

    open(newunit=u, file="temps.txt", status="old", position="append", action="write")
    write(u, '(f0.1)') 19.5
    close(u)

    total = 0
    count = 0
    open(newunit=u, file="temps.txt", status="old", action="read")
    do
        read(u, *, iostat=ios) value
        if (ios /= 0) exit                  ! end of the file
        print '(a, f0.1)', "read ", value
        total = total + value
        count = count + 1
    end do
    close(u)
    print '(a, i0, a, f0.1)', "lines: ", count, " sum: ", total
end program files`,
  task: "Write the numbers 4, 9, 2, 7 and 5 to a file, one per line. Then read the file and print how many lines it has and the largest number.",
  solution: String.raw`program answer
    implicit none
    integer :: u, ios, n, lines, largest

    open(newunit=u, file="numbers.txt", status="replace", action="write")
    write(u, '(i0)') [4, 9, 2, 7, 5]        ! one per line
    close(u)

    lines = 0
    largest = -huge(largest)                ! smaller than any number
    open(newunit=u, file="numbers.txt", status="old", action="read")
    do
        read(u, *, iostat=ios) n
        if (ios /= 0) exit
        lines = lines + 1
        largest = max(largest, n)
    end do
    close(u)
    print '(a, i0)', "lines: ", lines
    print '(a, i0)', "largest: ", largest
end program answer`,
  gotchas: ["Without iostat, reaching the end of the file stops the program with 'End of file'.", "A bad line also makes ios nonzero, and this loop would stop there. Lesson 14 shows how to skip it.", "Old code uses fixed numbers, such as open(10, ...). newunit picks a free one for you."],
  docs: [["Fortran-lang: file input and output", "https://fortran-lang.org/learn/best_practices/file_io/"], ["Fortran Wiki: newunit", "https://fortranwiki.org/fortran/show/newunit"]], ref: [["f-io", "Read, Write & Formats"]],
},
{
  id: "next-errors", lesson: 11, title: "When Things Go Wrong", tags: ["iostat", "iomsg", "inquire", "error stop", "error"],
  sum: "Ask each step whether it worked, or Fortran stops the program at the first problem.",
  steps: [
    "read, write and open accept iostat=ios. With it, a failure sets ios to something other than 0, and the program goes on.",
    "Without it, the program stops with an error message.",
    "Check ios right after the step, before you use the value.",
    "inquire(file=..., exist=there) tells you whether a file exists.",
    "error stop \"message\" ends the program yourself, when going on makes no sense.",
  ],
  syn: [["read(text, *, iostat=ios) x", "ios is 0 if it worked."], ["open(..., iostat=ios, iomsg=msg)", "msg says why it failed."], ["inquire(file=\"a.txt\", exist=there)", "Is there such a file?"], ["allocate(a(n), stat=ios)", "Did it get the memory?"], ["error stop \"bad input\"", "Stop, and tell the terminal it failed."]],
  code: String.raw`program errors
    implicit none
    character(len=4) :: texts(3)
    real :: value
    integer :: i, ios
    logical :: there

    texts = [character(len=4) :: "21.5", "n/a", "19"]
    do i = 1, size(texts)
        read(texts(i), *, iostat=ios) value
        if (ios == 0) then
            print '(a, f0.1)', "ok: ", value
        else
            print '(a, a)', "skipped: ", trim(texts(i))
        end if
    end do

    inquire(file="missing.txt", exist=there)
    if (.not. there) then
        print '(a)', "there is no missing.txt"
    end if

    print '(a)', "still running"
end program errors`,
  task: "Write safe_divide(a, b) that prints the result, or 'can't divide by zero' when b is 0. Try it with 10 and 4, then with 1 and 0.",
  solution: String.raw`program answer
    implicit none

    call safe_divide(10, 4)
    call safe_divide(1, 0)

contains

    subroutine safe_divide(a, b)
        integer, intent(in) :: a, b
        if (b == 0) then
            print '(a)', "can't divide by zero"
        else
            print '(f0.1)', real(a) / b         ! real: keep the decimals
        end if
    end subroutine safe_divide

end program answer`,
  gotchas: ["After a failed read, the variable may hold anything. Don't use it.", "Dividing decimals by zero gives Infinity and no error. Compile with -ffpe-trap=zero,invalid to stop there instead.", "Compile with -g -fcheck=all while testing. It catches most array mistakes and shows the line."],
  docs: [["Fortran-lang: file input and output", "https://fortran-lang.org/learn/best_practices/file_io/"], ["gfortran: debugging options", "https://gcc.gnu.org/onlinedocs/gfortran/Debugging-Options.html"]], ref: [["f-io", "Read, Write & Formats"], ["f-build", "Compile, Debug & fpm"]],
},
{
  id: "next-types", lesson: 12, title: "Your Own Types", tags: ["type", "derived type", "component", "percent", "module"],
  sum: "Keep data that belongs together in one variable.",
  steps: [
    "type :: sensor ... end type defines a new type. The parts inside are its components.",
    "sensor(\"oven\", 180.0, 90.0) makes one, with the values in order.",
    "Reach a part with a percent sign: oven%temp. Other languages use a dot.",
    "Declare variables with type(sensor) :: oven, and arrays with type(sensor) :: sensors(2).",
    "Functions take the whole thing: status(oven).",
  ],
  syn: [["type :: point ... end type point", "Define a type."], ["type(point) :: p", "A variable of that type."], ["p = point(1, 2)", "Fill it, in order."], ["p = point(x=1, y=2)", "Fill it, by name."], ["p%x", "Read or change a part."], ["type(point) :: list(10)", "An array of them."], ["list%x", "That part from all of them, as an array."]],
  code: String.raw`program sensors_demo
    implicit none

    type :: sensor
        character(len=10) :: name
        real :: temp
        real :: limit
    end type sensor

    type(sensor) :: sensors(2)
    integer :: i

    sensors(1) = sensor("kitchen", 21.5, 25.0)
    sensors(2) = sensor("oven", 180.0, 90.0)

    do i = 1, size(sensors)
        print '(a, a, f0.1, a, a)', trim(sensors(i)%name), " ", sensors(i)%temp, " ", trim(status(sensors(i)))
    end do

    sensors(1)%temp = 26.0          ! change one; the other stays the same
    print '(a, a)', "kitchen is now ", trim(status(sensors(1)))

contains

    function status(s) result(word)
        type(sensor), intent(in) :: s
        character(len=4) :: word
        if (s%temp > s%limit) then
            word = "HIGH"
        else
            word = "ok"
        end if
    end function status

end program sensors_demo`,
  task: "Make a type for a rectangle with a width and a height, and a function or method that gives its area. Print the area of a 3 by 4 rectangle.",
  solution: String.raw`program answer
    implicit none

    type :: rectangle
        integer :: width, height
    end type rectangle

    print '(i0)', area(rectangle(3, 4))

contains

    function area(r) result(a)
        type(rectangle), intent(in) :: r
        integer :: a
        a = r%width * r%height
    end function area

end program answer`,
  gotchas: ["You can't compare two of them with ==. Compare their parts.", "To use a type in several programs, put it in a module.", "Inside a module, a type can have its own functions, called as oven%status()."],
  docs: [["Fortran-lang: derived types", "https://fortran-lang.org/learn/quickstart/derived_types/"], ["Fortran-lang: object-oriented programming", "https://fortran-lang.org/learn/oop_features_in_fortran/"]], ref: [["f-types", "Derived Types & Objects"], ["f-modules", "Modules"]],
},
{
  id: "next-sort", lesson: 13, title: "Sort & Filter", tags: ["sort", "minloc", "pack", "swap", "maxloc"],
  sum: "Put things in order, pick the ones you want, and find the biggest. Fortran has no built-in sort, so you write a small one.",
  steps: [
    "The idea: find the smallest item and swap it to the front. Then do the same with the rest.",
    "minloc(a(i:), dim=1) gives the position of the smallest, counted from i. That's why the code adds i - 1.",
    "A subroutine can change your array when its input is intent(inout).",
    "pack(a, a > 20) keeps only the items that pass the test.",
    "maxloc gives the position of the largest.",
  ],
  syn: [["minloc(a, dim=1), maxloc(a, dim=1)", "Position of the smallest, the largest."], ["pack(a, a > 20)", "Keep only some."], ["a(n:1:-1)", "The array backwards."], ["count(a > 20)", "How many pass the test?"], ["real, intent(inout) :: a(:)", "An input the subroutine may change."]],
  code: String.raw`program sorting
    implicit none
    type :: room
        character(len=8) :: name
        integer :: temp
    end type room
    type(room) :: rooms(3), saved
    character(len=8), allocatable :: warm(:)
    real :: temps(4)
    integer :: i, k

    temps = [21.5, 19.0, 26.5, 23.0]
    call sort(temps)
    print '(a, *(1x, f0.1))', "sorted:", temps
    print '(a, *(1x, f0.1))', "largest first:", temps(4:1:-1)

    rooms = [room("kitchen", 21), room("attic", 27), room("cellar", 14)]
    do i = 1, size(rooms) - 1                       ! same idea, for a type
        k = i - 1 + minloc(rooms(i:)%temp, dim=1)
        saved = rooms(i)
        rooms(i) = rooms(k)
        rooms(k) = saved
    end do
    do i = 1, size(rooms)
        print '(a, a, i0)', trim(rooms(i)%name), " ", rooms(i)%temp
    end do

    warm = pack(rooms%name, rooms%temp > 20)
    print '(a, *(1x, a))', "above 20:", (trim(warm(i)), i = 1, size(warm))
    print '(a, a)', "hottest: ", trim(rooms(maxloc(rooms%temp, dim=1))%name)

contains

    subroutine sort(a)
        real, intent(inout) :: a(:)
        real :: temp
        integer :: j, small
        do j = 1, size(a) - 1
            small = j - 1 + minloc(a(j:), dim=1)    ! smallest of the rest
            temp = a(j)                             ! swap the two
            a(j) = a(small)
            a(small) = temp
        end do
    end subroutine sort

end program sorting`,
  task: "Sort the words pear, fig, banana and melon by length, shortest first, and print them.",
  solution: String.raw`program answer
    implicit none
    character(len=6) :: words(4), saved
    integer :: i, k

    words = [character(len=6) :: "pear", "fig", "banana", "melon"]
    do i = 1, size(words) - 1
        k = i - 1 + minloc(len_trim(words(i:)), dim=1)
        saved = words(i)
        words(i) = words(k)
        words(k) = saved
    end do
    do i = 1, size(words)
        print '(a)', trim(words(i))
    end do
end program answer`,
  gotchas: ["This simple sort gets slow above a few thousand items. The Fortran standard library (stdlib) has fast ones.", "minloc without dim=1 gives an array with one item, not a number."],
  docs: [["Fortran-lang: array functions", "https://fortran-lang.org/learn/intrinsics/array/"], ["The Fortran standard library (stdlib)", "https://stdlib.fortran-lang.org/specs/index.html"]], ref: [["f-arrays", "Arrays"]],
},
{
  id: "next-project", lesson: 14, title: "Project: Sensor Log", tags: ["project", "practice", "csv", "report"],
  sum: "Read a messy log file, skip the bad lines, and report an average for each room.",
  steps: [
    "make_log only makes a file to work on. In real life the file already exists.",
    "Read each line as text and split it at the comma.",
    "Read a number from the second part. If that fails, say so and go on to the next line.",
    "Keep a total and a count for each room. find_room adds a room the first time it appears.",
    "At the end, print the rooms in alphabetical order, taking the smallest name each time.",
  ],
  code: String.raw`program sensor_log
    implicit none
    type :: room
        character(len=20) :: name = ""
        real :: total = 0
        integer :: n = 0
    end type room
    type(room) :: rooms(20)
    character(len=80) :: line
    character(len=4) :: label
    real :: temp, average
    integer :: u, ios, number, cut, used, i, k

    call make_log("log.txt")

    used = 0
    number = 0
    open(newunit=u, file="log.txt", status="old", action="read")
    do
        read(u, '(a)', iostat=ios) line
        if (ios /= 0) exit                          ! end of the file
        number = number + 1
        cut = index(line, ",")
        read(line(cut+1:), *, iostat=ios) temp
        if (ios /= 0) then
            print '(a, i0, a, a)', "line ", number, " skipped: ", trim(line(cut+1:))
            cycle                                   ! go on to the next line
        end if
        k = find_room(line(1:cut-1))
        rooms(k)%total = rooms(k)%total + temp
        rooms(k)%n = rooms(k)%n + 1
    end do
    close(u)

    do i = 1, used
        k = first_name()
        average = rooms(k)%total / rooms(k)%n
        label = merge("HIGH", "ok  ", average >= 25)
        print '(a, a, f0.1, a, a, a, i0, a)', trim(rooms(k)%name), ": ", average, " ", &
            trim(label), " (", rooms(k)%n, " readings)"
        rooms(k)%n = 0                              ! done with this one
    end do

contains

    subroutine make_log(path)
        character(len=*), intent(in) :: path
        integer :: f
        open(newunit=f, file=path, status="replace", action="write")
        write(f, '(a)') "kitchen,21.5", "attic,27.0", "kitchen,22.5", "cellar,oops", "attic,29.0"
        close(f)
    end subroutine make_log

    function find_room(name) result(place)          ! adds the room if it's new
        character(len=*), intent(in) :: name
        integer :: place
        place = findloc(rooms%name, name, dim=1)
        if (place == 0) then
            used = used + 1
            place = used
            rooms(place)%name = name
        end if
    end function find_room

    function first_name() result(best)              ! first in the alphabet, not printed yet
        integer :: best, j
        best = 0
        do j = 1, used
            if (rooms(j)%n == 0) cycle
            if (best == 0) then
                best = j
            else if (rooms(j)%name < rooms(best)%name) then
                best = j
            end if
        end do
    end function first_name

end program sensor_log`,
  task: "From the same log, print only the highest reading and the room it came from. Skip the bad line.",
  solution: String.raw`program answer
    implicit none
    character(len=80) :: line
    character(len=20) :: best_room
    real :: temp, best_temp
    integer :: u, ios, cut

    open(newunit=u, file="log.txt", status="replace", action="write")
    write(u, '(a)') "kitchen,21.5", "attic,27.0", "kitchen,22.5", "cellar,oops", "attic,29.0"
    close(u)

    best_room = ""
    best_temp = -huge(best_temp)            ! smaller than any reading
    open(newunit=u, file="log.txt", status="old", action="read")
    do
        read(u, '(a)', iostat=ios) line
        if (ios /= 0) exit
        cut = index(line, ",")
        read(line(cut+1:), *, iostat=ios) temp
        if (ios /= 0) cycle
        if (temp > best_temp) then
            best_room = line(1:cut-1)
            best_temp = temp
        end if
    end do
    close(u)
    print '(a, f0.1, a, a)', "highest: ", best_temp, " in the ", trim(best_room)
end program answer`,
  gotchas: ["rooms(20) is a fixed limit. A 21st room would write outside the array, so a real program checks first.", "If a line has no comma, cut is 0. Check for that when the file isn't yours.", "The two texts in merge must have the same length, so \"ok  \" has two extra spaces."],
  docs: [["Fortran-lang: learn", "https://fortran-lang.org/learn/"], ["Fortran-lang: file input and output", "https://fortran-lang.org/learn/best_practices/file_io/"]], ref: [["f-io", "Read, Write & Formats"], ["f-types", "Derived Types & Objects"], ["f-modules", "Modules"]],
});

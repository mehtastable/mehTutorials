ENTRIES.push(
{
  id: "classes", title: "Classes & Inheritance", cat: "Classes",
  tags: ["self", "init", "property", "super", "classmethod", "staticmethod", "dunder", "operator overloading"],
  sum: "Bundle data with behavior. Double-underscore methods hook your class into Python's own syntax.",
  when: ["Several functions keep passing the same data around.", "For plain records with little behavior, use a dataclass."],
  syn: [
    ["class Dog(Animal):", "Dog inherits from Animal."],
    ["def __init__(self, name): self.name = name", "Set up a new object."],
    ["super().__init__(name)", "Call the parent's version."],
    ["@property", "Method read like an attribute."],
    ["@name.setter", "Validate on assignment."],
    ["@classmethod def from_x(cls, ...)", "Alternative constructor."],
    ["@staticmethod", "Function that lives in the class; no self."],
    ["__repr__, __eq__, __len__, __add__", "Hook into repr(), ==, len(), +."],
    ["_name", "Leading underscore: internal by convention."],
  ],
  code: String.raw`class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius           # goes through the setter

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("below absolute zero")
        self._celsius = value

    @property
    def fahrenheit(self):
        return self.celsius * 9 / 5 + 32

    @classmethod
    def from_fahrenheit(cls, f):
        return cls((f - 32) * 5 / 9)

    def __repr__(self):
        return f"{type(self).__name__}({self.celsius:.1f})"

    def __eq__(self, other):
        if not isinstance(other, Temperature):
            return NotImplemented
        return self.celsius == other.celsius

class LabeledTemperature(Temperature):
    def __init__(self, celsius, label):
        super().__init__(celsius)
        self.label = label

t = Temperature.from_fahrenheit(212)
print(t, t.fahrenheit, t == Temperature(100))
print(LabeledTemperature(21, "lab"))
try:
    t.celsius = -300
except ValueError as err:
    print("rejected:", err)`,
  gotchas: [
    "A list or dict written in the class body is shared by every instance. Create it in __init__.",
    "Defining __eq__ without __hash__ makes objects unhashable, so they can't go in sets or be dict keys.",
  ],
  docs: [["Classes tutorial", "https://docs.python.org/3/tutorial/classes.html"], ["Data model: special method names", "https://docs.python.org/3/reference/datamodel.html#special-method-names"]],
  see: ["dataclasses", "type-hints"],
},
{
  id: "dataclasses", title: "Dataclasses", cat: "Classes",
  tags: ["dataclass", "field", "frozen", "slots", "record", "struct"],
  sum: "Declare the fields and get __init__, __repr__ and __eq__ for free.",
  syn: [
    ["@dataclass\nclass P: x: float; y: float = 0", "Fields come from the annotations."],
    ["field(default_factory=list)", "Fresh list per object."],
    ["@dataclass(frozen=True)", "Read-only fields, and hashable."],
    ["@dataclass(order=True)", "Adds <, <=, >, >= in field order."],
    ["@dataclass(slots=True, kw_only=True)", "Fixed attributes; keyword-only init (3.10+)."],
    ["def __post_init__(self)", "Runs after __init__: validate or compute."],
    ["replace(obj, x=5), asdict(obj)", "Changed copy; convert to a dict."],
  ],
  code: String.raw`from dataclasses import asdict, dataclass, field, replace

@dataclass
class Order:
    item: str
    qty: int = 1
    price: float = 0.0
    tags: list[str] = field(default_factory=list)

    def __post_init__(self):
        if self.qty < 1:
            raise ValueError("qty must be at least 1")

    @property
    def total(self):
        return self.qty * self.price

a = Order("ESP32", 2, 6.5)
a.tags.append("mcu")
print(a, a.total)
print(asdict(a))
print(a == Order("ESP32", 2, 6.5, ["mcu"]))

@dataclass(frozen=True, order=True, slots=True)
class Version:
    major: int
    minor: int = 0

v = Version(2, 1)
print(replace(v, minor=5), max(Version(1, 9), v))
print({v: "current"}[Version(2, 1)])     # frozen, so usable as a key`,
  gotchas: ["tags: list = [] raises ValueError when the class is defined. Use field(default_factory=list).", "Annotations aren't checked at run time: Order(item=5) is accepted. Validate in __post_init__ or use a type checker."],
  docs: [["dataclasses", "https://docs.python.org/3/library/dataclasses.html"]],
  see: ["classes", "type-hints"],
},
{
  id: "enums", title: "Enums", cat: "Classes",
  tags: ["enum", "auto", "StrEnum", "Flag", "constants"],
  sum: "Named constants with their own type, instead of loose strings and magic numbers.",
  syn: [
    ["class Color(Enum): RED = 1", "Define members."],
    ["GREEN = auto()", "Pick the next value automatically."],
    ["Color.RED.name, Color.RED.value", "'RED', 1."],
    ["Color(1), Color['RED']", "Look up by value, by name."],
    ["for c in Color", "Loop over members."],
    ["class Mode(StrEnum)", "Members are also strings (3.11+)."],
    ["class Perm(Flag)", "Combine members with |."],
  ],
  code: String.raw`from enum import Enum, Flag, StrEnum, auto

class State(Enum):
    IDLE = auto()
    RUNNING = auto()
    FAULT = auto()

def next_state(s):
    match s:
        case State.IDLE:
            return State.RUNNING
        case State.RUNNING | State.FAULT:
            return State.IDLE

s = State.IDLE
print(s, s.name, s.value, next_state(s))
print([m.name for m in State], State["FAULT"], State(2))

class Level(StrEnum):
    INFO = auto()               # value is the lowercase name
    ERROR = auto()

print(Level.ERROR == "error", f"level={Level.INFO}")

class Perm(Flag):
    READ = auto()
    WRITE = auto()

p = Perm.READ | Perm.WRITE
print(Perm.WRITE in p, p.value)`,
  gotchas: ["State.IDLE == 1 is False for a plain Enum. Compare members, or use IntEnum when you need integers."],
  docs: [["enum", "https://docs.python.org/3/library/enum.html"]],
  see: ["control-flow"],
},
{
  id: "type-hints", title: "Type Hints & Protocols", cat: "Typing",
  tags: ["typing", "Optional", "Union", "generic", "Protocol", "mypy", "pyright", "TypedDict"],
  sum: "Annotations that editors and checkers use to catch mistakes before you run the code. Python itself ignores them.",
  syn: [
    ["def f(x: int, y: str = '') -> bool:", "Arguments and return type."],
    ["list[int], dict[str, float], tuple[int, ...]", "Container contents."],
    ["int | None", "May be None (3.10+)."],
    ["Callable[[int, str], bool]", "A function taking int and str."],
    ["Iterable[str], Sequence[int]", "Accept more than lists."],
    ["Literal['r', 'w']", "Only these values."],
    ["class HasArea(Protocol)", "Anything with these methods fits."],
    ["def first[T](xs: list[T]) -> T:", "Generic function (3.12+ syntax)."],
    ["type Pair = tuple[int, int]", "Alias (3.12+)."],
  ],
  code: String.raw`from collections.abc import Callable, Iterable
from typing import Literal, Protocol

class HasArea(Protocol):
    def area(self) -> float: ...

class Square:
    def __init__(self, side: float) -> None:
        self.side = side

    def area(self) -> float:
        return self.side ** 2

def total_area(shapes: Iterable[HasArea]) -> float:
    return sum(s.area() for s in shapes)      # Square never mentions HasArea

def find(items: list[str], target: str) -> int | None:
    return items.index(target) if target in items else None

def first[T](items: list[T], where: Callable[[T], bool]) -> T | None:
    return next((x for x in items if where(x)), None)

def open_port(mode: Literal["read", "write"]) -> str:
    return f"opened for {mode}"

print(total_area([Square(2), Square(3)]))
print(find(["a", "b"], "b"), find(["a"], "z"))
print(first([3, 8, 12], lambda n: n > 5))
print(open_port("read"))
print(find.__annotations__)`,
  gotchas: ["Hints aren't enforced when the program runs. Use a checker such as mypy or pyright.", "Callable, Iterable and Sequence come from collections.abc; the typing versions are deprecated aliases."],
  docs: [["typing", "https://docs.python.org/3/library/typing.html"], ["mypy cheat sheet", "https://mypy.readthedocs.io/en/stable/cheat_sheet_py3.html"]],
  see: ["dataclasses", "functions"],
});

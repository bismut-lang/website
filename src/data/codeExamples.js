export const codeExamples = [
  {
    tab: 'Basics',
    filename: 'hello.mut',
    code:
`# Variables with explicit types
x: i64 = 10
name: str = "Bismut"
pi: f64 = 3.14159

# := shorthand (type inferred)
count := 42
msg := "hello world"

# Functions
def add(a: i64, b: i64) -> i64
    return a + b
end

print(add(3, 7))  # 10`,
  },
  {
    tab: 'Classes',
    filename: 'point.mut',
    code:
`class Point
    x: f64
    y: f64

    def init(self, x: f64, y: f64)
        self.x = x
        self.y = y
    end

    def distance(self, other: Point) -> f64
        dx := self.x - other.x
        dy := self.y - other.y
        return (dx * dx + dy * dy)
    end
end

p := Point(3.0, 4.0)
print(p.distance(Point(0.0, 0.0)))`,
  },
  {
    tab: 'Generics',
    filename: 'generics.mut',
    code:
`# Generic function — monomorphized at compile time
def identity[T](x: T) -> T
    return x
end

# Explicit type parameter
a: i64 = identity[i64](42)

# Type inference from argument
b: str = identity("hello")

# Works with any type
def max_val[T](a: T, b: T) -> T
    if a > b
        return a
    end
    return b
end

print(max_val(10, 20))   # 20`,
  },
  {
    tab: 'Interfaces',
    filename: 'shapes.mut',
    code:
`interface IShape
    def area(self) -> f64
    def name(self) -> str
end

class Circle : IShape
    r: f64

    def init(self, r: f64)
        self.r = r
    end

    def area(self) -> f64
        return self.r * self.r * 3.14159
    end

    def name(self) -> str
        return "Circle"
    end
end

s: IShape = Circle(5.0)
print(s.area())  # 78.539...`,
  },
  {
    tab: 'Collections',
    filename: 'collections.mut',
    code:
`# List with literal syntax
nums := List[i64]() {10, 20, 30}

for n:i64 in nums
    print(n)
end

# Dict with string keys
ages := Dict[str, i64]() {
    "alice": 30,
    "bob": 25
}

if has(ages, "alice")
    print(ages["alice"])  # 30
end

# Nested containers
matrix := List[List[i64]]() {
    List[i64]() {1, 2, 3},
    List[i64]() {4, 5, 6}
}`,
  },
  {
    tab: 'C FFI',
    filename: 'counter.mutlib + app.mut',
    code:
`# --- counter.mutlib (the manifest) ---
# [types]
# Counter = my_counter_t
#
# [functions]
# new(start: i64) -> Counter = my_counter_new
# destroy(c: Counter) [dtor] = my_counter_destroy
# increment(c: Counter) = my_counter_increment
# get(c: Counter) -> i64 = my_counter_get

# --- app.mut (using the library) ---
extern counter

c := counter.new(0)
counter.increment(c)
counter.increment(c)
print(counter.get(c))  # 2
# c is automatically destroyed when it goes out of scope`,
  },
]

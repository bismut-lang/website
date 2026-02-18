export const steps = [
  {
    num: 1,
    title: 'Write your code',
    desc: 'Create a <code>.mut</code> file with familiar, Python-like syntax.',
    filename: 'hello.mut',
    code:
`def greet(name: str)
    print(format("Hello, {}!", name))
end

greet("World")`,
  },
  {
    num: 2,
    title: 'Build it',
    desc: 'The Bismut compiler generates optimized C99, then compiles to a native binary.',
    terminal: true,
    code: '$ bismut build hello.mut\nCompiling hello.mut → hello',
  },
  {
    num: 3,
    title: 'Run it',
    desc: 'Execute the native binary directly — no VM, no runtime.',
    terminal: true,
    code: '$ ./hello\nHello, World!',
  },
  {
    num: 4,
    title: 'Or build & run in one step',
    desc: 'Use <code>bismut run</code> to compile and execute immediately.',
    terminal: true,
    code: '$ bismut run hello.mut\nHello, World!',
  },
]

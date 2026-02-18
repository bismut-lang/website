export const features = [
  {
    title: 'Python-Like Syntax',
    desc: "Familiar, readable syntax with explicit types. If you know Python, you'll feel at home — but with the safety of static typing.",
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  },
  {
    title: 'Native C Performance',
    desc: 'Compiles to plain C99, then to native machine code. Benchmarks match hand-written C — no VM, no interpreter overhead.',
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  },
  {
    title: 'Static Type Safety',
    desc: 'Every variable and function has explicit types. No implicit casts, no runtime type surprises. Catch bugs at compile time.',
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  },
  {
    title: 'Simple Memory Model',
    desc: 'Automatic reference counting for heap objects. No garbage collector pauses, no manual malloc/free. Predictable and deterministic.',
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>',
  },
  {
    title: 'Generics & Interfaces',
    desc: 'Monomorphized generics for zero-cost abstraction. Interfaces with vtable dispatch for clean polymorphism when you need it.',
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  },
  {
    title: 'Dead-Simple C FFI',
    desc: 'Extend Bismut with native C libraries via a simple .mutlib manifest — declare types and functions in INI-style, write your C code, and users just `extern mylib`. No bindings generators, no boilerplate.',
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>',
  },
  {
    title: 'Self-Hosted Compiler',
    desc: 'The Bismut compiler is written in Bismut — fully bootstrapped. It compiles itself, proving the language is powerful enough for real systems work.',
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5"/><path d="M12 12v9"/><path d="M12 12L4 7.5"/></svg>',
  },
  {
    title: 'Cross-Platform',
    desc: 'Compiles on Linux, macOS, and Windows. Ships with an embedded TCC backend — no external C compiler needed. One command to build anywhere.',
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  },
  {
    title: 'VS Code Extension',
    desc: 'Full IDE experience — syntax highlighting, real-time diagnostics, hover info, go-to-definition, code completion, and built-in debugging support with breakpoints and stepping.',
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.4 16.6L4.8 12l4.6-4.6"/><path d="M14.6 16.6l4.6-4.6-4.6-4.6"/></svg>',
    link: { label: 'Get Extension', url: 'https://github.com/bismut-lang/vscode-extension' },
  },
]

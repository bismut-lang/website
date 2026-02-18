export const typeGroups = [
  {
    title: 'Integers',
    types: ['i8', 'i16', 'i32', 'i64', 'u8', 'u16', 'u32', 'u64'],
  },
  {
    title: 'Floats',
    types: ['f32', 'f64'],
  },
  {
    title: 'Other Primitives',
    types: ['bool', 'str', 'None'],
  },
  {
    title: 'Containers',
    types: ['List[T]', 'Dict[K, V]'],
  },
  {
    title: 'Composite',
    types: ['class', 'struct', 'enum', 'interface', 'Fn(…) -> T'],
  },
  {
    title: 'Advanced',
    types: ['Tuples', 'Generics[T]', 'Extern C'],
  },
]

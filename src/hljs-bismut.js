/**
 * Bismut language definition for highlight.js
 */
export default function bismut(hljs) {
  const KEYWORDS = {
    keyword:
      'def class struct interface enum import extern const static ' +
      'if elif else while for in return break continue end ' +
      'not and or is as self',
    literal: 'True False None',
    type:
      'i8 i16 i32 i64 u8 u16 u32 u64 f32 f64 bool str void ' +
      'List Dict Fn',
  }

  const NUMBER = {
    className: 'number',
    variants: [
      { begin: '\\b0[xX][0-9a-fA-F]+\\b' },
      { begin: '\\b0[bB][01]+\\b' },
      { begin: '\\b[0-9]+\\.[0-9]+([eE][+-]?[0-9]+)?\\b' },
      { begin: '\\b[0-9]+\\b' },
    ],
    relevance: 0,
  }

  const STRING = {
    className: 'string',
    variants: [
      { begin: '"""', end: '"""' },
      { begin: "'''", end: "'''" },
      { begin: '"', end: '"' },
    ],
    contains: [
      { className: 'subst', begin: '\\{\\}' },
      hljs.BACKSLASH_ESCAPE,
    ],
  }

  const CHAR = {
    className: 'string',
    begin: "'(\\\\[nrt0\\\\'\"]|[^\\\\'])'",
    relevance: 0,
  }

  const COMMENT = {
    className: 'comment',
    begin: '#',
    end: '$',
    relevance: 0,
  }

  const FUNCTION_DEF = {
    begin: [/\bdef\b/, /\s+/, /[a-zA-Z_][a-zA-Z0-9_]*/],
    beginScope: {
      1: 'keyword',
      3: 'title.function',
    },
  }

  const CLASS_DEF = {
    begin: [/\b(class|struct|interface|enum)\b/, /\s+/, /[a-zA-Z_][a-zA-Z0-9_]*/],
    beginScope: {
      1: 'keyword',
      3: 'title.class',
    },
  }

  const FUNCTION_CALL = {
    begin: /\b[a-zA-Z_][a-zA-Z0-9_]*\s*(?=\()/,
    className: 'title.function.invoke',
    relevance: 0,
  }

  const PREPROCESSOR = {
    className: 'meta',
    begin: /^\s*@(define|if|elif|else|end)\b/,
    end: /$/,
    relevance: 10,
  }

  return {
    name: 'Bismut',
    aliases: ['mut', 'bismut'],
    keywords: KEYWORDS,
    contains: [
      COMMENT,
      STRING,
      CHAR,
      NUMBER,
      FUNCTION_DEF,
      CLASS_DEF,
      FUNCTION_CALL,
      PREPROCESSOR,
    ],
  }
}

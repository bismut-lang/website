export const benchmarks = [
  { lang: 'C',       fib: 18.5,  fact: 41.8,  sum: 0.0,     sieve: 2.1,  collatz: 355.7,  ack: 6.3,   total: 424.4,   vs: '1.0x' },
  { lang: 'C++',     fib: 21.9,  fact: 46.8,  sum: 0.0,     sieve: 2.1,  collatz: 367.2,  ack: 8.2,   total: 446.2,   vs: '1.1x' },
  { lang: 'Bismut',  fib: 18.4,  fact: 43.5,  sum: 0.0,     sieve: 2.7,  collatz: 377.6,  ack: 6.7,   total: 448.9,   vs: '1.1x' },
  { lang: 'Go',      fib: 42.1,  fact: 65.3,  sum: 260.3,   sieve: 2.7,  collatz: 478.4,  ack: 50.6,  total: 899.3,   vs: '2.1x' },
  { lang: 'Java',    fib: 32.5,  fact: 75.0,  sum: 266.7,   sieve: 9.5,  collatz: 1415.7, ack: 30.0,  total: 1829.4,  vs: '4.3x' },
  { lang: 'Node.js', fib: 128.0, fact: 247.1, sum: 1054.8,  sieve: 15.0, collatz: 4422.5, ack: 94.8,  total: 5962.2,  vs: '14.0x' },
  { lang: 'Lua',     fib: 643.1, fact: 1357.2,sum: 4733.0,  sieve: 66.6, collatz: 17587.3,ack: 218.2, total: 24605.4, vs: '58.0x' },
  { lang: 'Python',  fib: 1449.7,fact: 7154.3,sum: 41583.2, sieve: 140.6,collatz: 49581.4,ack: 1251.1,total: 101160.3,vs: '238.3x' },
]

export const benchInfo = {
  tests: [
    { key: 'fib',     label: 'fib(35)' },
    { key: 'fact',    label: 'fact(20)×10M' },
    { key: 'sum',     label: 'sum_to(1B)' },
    { key: 'sieve',   label: 'sieve(1M)' },
    { key: 'collatz', label: 'collatz(837K)×1M' },
    { key: 'ack',     label: 'ack(3,9)' },
  ],
  note: 'Microbenchmarks on the same machine, averaged over multiple runs. All code compiled with standard optimization flags (-O2). ~0ms on sum_to for C, C++, and Bismut means gcc optimized the loop away entirely — Bismut emits clean enough C that gcc applies the same optimizations. These test narrow compute patterns — real-world performance depends on many more factors.',
  source: 'https://github.com/bismut-lang/bismut/tree/main/bench',
}

export const benchSources = [
  {
    lang: 'Bismut',
    file: 'bench.mut',
    hljs: 'bismut',
    code: `# bench.mut — Bismut benchmark suite

extern os

def fib(n: i64) -> i64
    if n < 2
        return n
    end
    return fib(n - 1) + fib(n - 2)
end

def fact(n: i64) -> i64
    r: i64 = 1
    i: i64 = 2
    while i < n + 1
        r *= i
        i += 1
    end
    return r
end

def sum_to(n: i64) -> i64
    s: i64 = 0
    i: i64 = 1
    while i < n + 1
        s += i
        i += 1
    end
    return s
end

def sieve(limit: i64) -> i64
    is_prime: List[bool] = List[bool]()
    i: i64 = 0
    while i < limit + 1
        append(is_prime, True)
        i += 1
    end
    is_prime[0] = False
    is_prime[1] = False
    i = 2
    while i * i < limit + 1
        if is_prime[i]
            j: i64 = i * i
            while j < limit + 1
                is_prime[j] = False
                j += i
            end
        end
        i += 1
    end
    count: i64 = 0
    i = 0
    while i < limit + 1
        if is_prime[i]
            count += 1
        end
        i += 1
    end
    return count
end

def collatz(n: i64) -> i64
    steps: i64 = 0
    while n != 1
        if n % 2 == 0
            n = n / 2
        else
            n = 3 * n + 1
        end
        steps += 1
    end
    return steps
end

def ack(m: i64, n: i64) -> i64
    if m == 0
        return n + 1
    end
    if n == 0
        return ack(m - 1, 1)
    end
    return ack(m - 1, ack(m, n - 1))
end`,
  },
  {
    lang: 'C',
    file: 'bench.c',
    hljs: 'c',
    code: `/* bench.c — hand-written C99 benchmark */
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

static long long fib(long long n) {
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

static long long fact(long long n) {
    long long r = 1;
    for (long long i = 2; i <= n; i++) r *= i;
    return r;
}

static long long sum_to(long long n) {
    long long s = 0;
    for (long long i = 1; i <= n; i++) s += i;
    return s;
}

static long long sieve(long long limit) {
    bool *is_prime = malloc((size_t)(limit + 1) * sizeof(bool));
    for (long long i = 0; i <= limit; i++) is_prime[i] = true;
    is_prime[0] = false; is_prime[1] = false;
    for (long long i = 2; i * i <= limit; i++) {
        if (is_prime[i])
            for (long long j = i * i; j <= limit; j += i)
                is_prime[j] = false;
    }
    long long count = 0;
    for (long long i = 0; i <= limit; i++)
        if (is_prime[i]) count++;
    free(is_prime);
    return count;
}

static long long collatz(long long n) {
    long long steps = 0;
    while (n != 1) {
        if (n % 2 == 0) n /= 2;
        else n = 3 * n + 1;
        steps++;
    }
    return steps;
}

static long long ack(long long m, long long n) {
    if (m == 0) return n + 1;
    if (n == 0) return ack(m - 1, 1);
    return ack(m - 1, ack(m, n - 1));
}`,
  },
  {
    lang: 'C++',
    file: 'bench.cpp',
    hljs: 'cpp',
    code: `/* bench.cpp — C++ benchmark (smart pointers for sieve) */
#include <cstdio>
#include <cstdint>
#include <memory>
using i64 = int64_t;

static i64 fib(i64 n) {
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

static i64 fact(i64 n) {
    i64 r = 1;
    for (i64 i = 2; i <= n; i++) r *= i;
    return r;
}

static i64 sum_to(i64 n) {
    i64 s = 0;
    for (i64 i = 1; i <= n; i++) s += i;
    return s;
}

static i64 sieve(i64 limit) {
    auto is_prime = std::make_unique<bool[]>(limit + 1);
    for (i64 i = 0; i <= limit; i++) is_prime[i] = true;
    is_prime[0] = false; is_prime[1] = false;
    for (i64 i = 2; i * i <= limit; i++)
        if (is_prime[i])
            for (i64 j = i * i; j <= limit; j += i)
                is_prime[j] = false;
    i64 count = 0;
    for (i64 i = 0; i <= limit; i++)
        if (is_prime[i]) count++;
    return count;
}

static i64 collatz(i64 n) {
    i64 steps = 0;
    while (n != 1) {
        if (n % 2 == 0) n /= 2;
        else n = 3 * n + 1;
        steps++;
    }
    return steps;
}

static i64 ack(i64 m, i64 n) {
    if (m == 0) return n + 1;
    if (n == 0) return ack(m - 1, 1);
    return ack(m - 1, ack(m, n - 1));
}`,
  },
  {
    lang: 'Go',
    file: 'bench.go',
    hljs: 'go',
    code: `// bench.go — Go benchmark
package main

func fib(n int64) int64 {
    if n < 2 { return n }
    return fib(n-1) + fib(n-2)
}

func fact(n int64) int64 {
    r := int64(1)
    for i := int64(2); i <= n; i++ { r *= i }
    return r
}

func sumTo(n int64) int64 {
    s := int64(0)
    for i := int64(1); i <= n; i++ { s += i }
    return s
}

func sieve(limit int64) int64 {
    isPrime := make([]bool, limit+1)
    for i := range isPrime { isPrime[i] = true }
    isPrime[0] = false; isPrime[1] = false
    for i := int64(2); i*i <= limit; i++ {
        if isPrime[i] {
            for j := i * i; j <= limit; j += i {
                isPrime[j] = false
            }
        }
    }
    count := int64(0)
    for i := int64(0); i <= limit; i++ {
        if isPrime[i] { count++ }
    }
    return count
}

func collatz(n int64) int64 {
    steps := int64(0)
    for n != 1 {
        if n%2 == 0 { n /= 2 } else { n = 3*n + 1 }
        steps++
    }
    return steps
}

func ack(m, n int64) int64 {
    if m == 0 { return n + 1 }
    if n == 0 { return ack(m-1, 1) }
    return ack(m-1, ack(m, n-1))
}`,
  },
  {
    lang: 'Java',
    file: 'Bench.java',
    hljs: 'java',
    code: `// Bench.java — Java benchmark (with JIT warmup)
public class Bench {
    static long fib(long n) {
        if (n < 2) return n;
        return fib(n - 1) + fib(n - 2);
    }

    static long fact(long n) {
        long r = 1;
        for (long i = 2; i <= n; i++) r *= i;
        return r;
    }

    static long sumTo(long n) {
        long s = 0;
        for (long i = 1; i <= n; i++) s += i;
        return s;
    }

    static long sieve(long limit) {
        boolean[] isPrime = new boolean[(int)(limit + 1)];
        for (int i = 0; i <= limit; i++) isPrime[i] = true;
        isPrime[0] = false; isPrime[1] = false;
        for (long i = 2; i * i <= limit; i++)
            if (isPrime[(int)i])
                for (long j = i * i; j <= limit; j += i)
                    isPrime[(int)j] = false;
        long count = 0;
        for (int i = 0; i <= limit; i++)
            if (isPrime[i]) count++;
        return count;
    }

    static long collatz(long n) {
        long steps = 0;
        while (n != 1) {
            if (n % 2 == 0) n /= 2;
            else n = 3 * n + 1;
            steps++;
        }
        return steps;
    }

    static long ack(long m, long n) {
        if (m == 0) return n + 1;
        if (n == 0) return ack(m - 1, 1);
        return ack(m - 1, ack(m, n - 1));
    }
}`,
  },
  {
    lang: 'Node.js',
    file: 'bench.js',
    hljs: 'javascript',
    code: `// bench.js — Node.js benchmark
"use strict";

function fib(n) {
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

function fact(n) {
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
}

function sum_to(n) {
    let s = 0;
    for (let i = 1; i <= n; i++) s += i;
    return s;
}

function sieve(limit) {
    const is_prime = new Array(limit + 1).fill(true);
    is_prime[0] = false; is_prime[1] = false;
    for (let i = 2; i * i <= limit; i++)
        if (is_prime[i])
            for (let j = i * i; j <= limit; j += i)
                is_prime[j] = false;
    let count = 0;
    for (let i = 0; i <= limit; i++)
        if (is_prime[i]) count++;
    return count;
}

function collatz(n) {
    let steps = 0;
    while (n !== 1) {
        if (n % 2 === 0) n = Math.floor(n / 2);
        else n = 3 * n + 1;
        steps++;
    }
    return steps;
}

function ack(m, n) {
    if (m === 0) return n + 1;
    if (n === 0) return ack(m - 1, 1);
    return ack(m - 1, ack(m, n - 1));
}`,
  },
  {
    lang: 'Lua',
    file: 'bench.lua',
    hljs: 'lua',
    code: `-- bench.lua — Lua 5.4 benchmark

local function fib(n)
    if n < 2 then return n end
    return fib(n - 1) + fib(n - 2)
end

local function fact(n)
    local r = 1
    for i = 2, n do r = r * i end
    return r
end

local function sum_to(n)
    local s = 0
    for i = 1, n do s = s + i end
    return s
end

local function sieve(limit)
    local is_prime = {}
    for i = 0, limit do is_prime[i] = true end
    is_prime[0] = false; is_prime[1] = false
    local i = 2
    while i * i <= limit do
        if is_prime[i] then
            local j = i * i
            while j <= limit do
                is_prime[j] = false
                j = j + i
            end
        end
        i = i + 1
    end
    local count = 0
    for i = 0, limit do
        if is_prime[i] then count = count + 1 end
    end
    return count
end

local function collatz(n)
    local steps = 0
    while n ~= 1 do
        if n % 2 == 0 then n = n // 2
        else n = 3 * n + 1 end
        steps = steps + 1
    end
    return steps
end

local function ack(m, n)
    if m == 0 then return n + 1 end
    if n == 0 then return ack(m - 1, 1) end
    return ack(m - 1, ack(m, n - 1))
end`,
  },
  {
    lang: 'Python',
    file: 'bench.py',
    hljs: 'python',
    code: `# bench.py — Python 3 benchmark
import sys
sys.setrecursionlimit(100000)

def fib(n):
    if n < 2: return n
    return fib(n - 1) + fib(n - 2)

def fact(n):
    r = 1
    for i in range(2, n + 1): r *= i
    return r

def sum_to(n):
    s = 0
    for i in range(1, n + 1): s += i
    return s

def sieve(limit):
    is_prime = [True] * (limit + 1)
    is_prime[0] = False; is_prime[1] = False
    i = 2
    while i * i <= limit:
        if is_prime[i]:
            j = i * i
            while j <= limit:
                is_prime[j] = False
                j += i
        i += 1
    count = 0
    for i in range(limit + 1):
        if is_prime[i]: count += 1
    return count

def collatz(n):
    steps = 0
    while n != 1:
        if n % 2 == 0: n //= 2
        else: n = 3 * n + 1
        steps += 1
    return steps

def ack(m, n):
    if m == 0: return n + 1
    if n == 0: return ack(m - 1, 1)
    return ack(m - 1, ack(m, n - 1))`,
  },
]

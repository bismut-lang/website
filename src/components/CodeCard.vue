<script setup>
import hljs from 'highlight.js/lib/core'
import bismut from '../hljs-bismut.js'

hljs.registerLanguage('bismut', bismut)

const code = `def greet(name: str) -> str
    return format("Hello, {}!", name)
end

print(greet("World"))`

const highlighted = hljs.highlight(code, { language: 'bismut' }).value
</script>

<template>
  <div class="w-full max-w-[420px] bg-code border border-code-edge rounded-xl overflow-hidden shadow-2xl relative z-[1]">
    <div class="flex items-center gap-2 px-4 py-3 bg-white/[.02] border-b border-code-edge">
      <span class="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
      <span class="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
      <span class="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
      <span class="ml-2 text-xs text-muted font-mono">hello.mut</span>
    </div>
    <pre class="px-5 py-5 font-mono text-sm leading-relaxed text-body overflow-x-auto"><code v-html="highlighted" /></pre>
  </div>
</template>

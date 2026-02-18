<script setup>
import { ref, computed } from 'vue'
import hljs from 'highlight.js/lib/core'
import bismut from '../hljs-bismut.js'

hljs.registerLanguage('bismut', bismut)

const props = defineProps({
  filename: { type: String, default: '' },
  code: { type: String, required: true },
  terminal: { type: Boolean, default: false },
  lang: { type: String, default: 'bismut' },
})

const copied = ref(false)

const highlighted = computed(() => {
  if (props.terminal) return props.code
  try {
    return hljs.highlight(props.code, { language: props.lang }).value
  } catch {
    return props.code
  }
})

function copy() {
  navigator.clipboard.writeText(props.code).then(() => {
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  })
}
</script>

<template>
  <div class="bg-code border rounded-xl overflow-hidden" :class="terminal ? 'border-edge' : 'border-code-edge'">
    <div v-if="filename" class="flex items-center justify-between px-4 py-2.5 bg-white/[.02] border-b border-code-edge">
      <span class="font-mono text-xs text-muted">{{ filename }}</span>
      <button
        class="bg-transparent border-none text-muted hover:text-body hover:bg-white/5 p-1 rounded cursor-pointer transition-all duration-200"
        aria-label="Copy code"
        @click="copy"
      >
        <svg v-if="!copied" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
      </button>
    </div>
    <pre class="px-5 py-5 overflow-x-auto font-mono text-[0.85rem] leading-relaxed"><code v-html="highlighted" /></pre>
  </div>
</template>

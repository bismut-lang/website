<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { benchmarks, benchInfo, benchSources } from '../data/benchmarks.js'
import RevealGroup from './RevealGroup.vue'
import SectionHeader from './SectionHeader.vue'
import hljs from 'highlight.js/lib/core'
import hljsBismut from '../hljs-bismut.js'
import c from 'highlight.js/lib/languages/c'
import cpp from 'highlight.js/lib/languages/cpp'
import go from 'highlight.js/lib/languages/go'
import java from 'highlight.js/lib/languages/java'
import javascript from 'highlight.js/lib/languages/javascript'
import lua from 'highlight.js/lib/languages/lua'
import python from 'highlight.js/lib/languages/python'

hljs.registerLanguage('bismut', hljsBismut)
hljs.registerLanguage('c', c)
hljs.registerLanguage('cpp', cpp)
hljs.registerLanguage('go', go)
hljs.registerLanguage('java', java)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('lua', lua)
hljs.registerLanguage('python', python)

const selectedTest = ref('total')
const showSource = ref(false)
const activeLang = ref(0)
const codeEl = ref(null)

const maxVal = computed(() => {
  const key = selectedTest.value
  return Math.max(...benchmarks.map(b => b[key]))
})

const highlightedCode = computed(() => {
  const src = benchSources[activeLang.value]
  return hljs.highlight(src.code, { language: src.hljs }).value
})

function barWidth(val) {
  if (maxVal.value === 0) return 0
  return (val / maxVal.value) * 100
}

function formatMs(val) {
  if (val >= 1000) return `${(val / 1000).toFixed(1)}s`
  if (val >= 100) return `${val.toFixed(0)}ms`
  if (val < 0.05) return '~0ms'
  return `${val.toFixed(1)}ms`
}

function rowClass(lang) {
  return lang === 'Bismut' ? 'bg-accent/8 border border-accent/20 rounded-lg' : ''
}
</script>

<template>
  <section id="benchmarks" class="py-24">
    <div class="max-w-[900px] mx-auto px-6">
      <SectionHeader
        title="Performance"
        subtitle="Same algorithms, same machine, no tricks. The numbers speak for themselves."
      />

      <RevealGroup>
        <!-- Test selector -->
        <div class="reveal-item flex flex-wrap gap-2 justify-center mb-10">
          <button
            v-for="t in [{ key: 'total', label: 'Total' }, ...benchInfo.tests]"
            :key="t.key"
            @click="selectedTest = t.key"
            :class="[
              'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
              selectedTest === t.key
                ? 'bg-accent text-bg-main'
                : 'bg-card text-subtle hover:text-heading border border-edge'
            ]"
          >
            {{ t.label }}
          </button>
        </div>

        <!-- Bar chart -->
        <div class="reveal-item space-y-2.5">
          <div
            v-for="b in benchmarks"
            :key="b.lang"
            :class="['flex items-center gap-3 px-3 py-2 rounded-lg transition-colors', b.lang === 'Bismut' ? 'bg-accent/8 ring-1 ring-accent/25' : '']"
          >
            <span class="w-16 text-right text-sm font-mono shrink-0" :class="b.lang === 'Bismut' ? 'text-accent-light font-bold' : 'text-subtle'">
              {{ b.lang }}
            </span>
            <div class="flex-1 h-6 bg-bg-main/50 rounded overflow-hidden">
              <div
                class="h-full rounded transition-all duration-500 ease-out"
                :class="b.lang === 'Bismut' ? 'bg-accent' : 'bg-edge-light'"
                :style="{ width: barWidth(b[selectedTest]) + '%' }"
              />
            </div>
            <span class="w-20 text-right text-xs font-mono shrink-0" :class="b.lang === 'Bismut' ? 'text-accent-light ' : 'text-muted'">
              {{ formatMs(b[selectedTest]) }}
            </span>
            <span v-if="selectedTest === 'total'" class="w-14 text-right text-xs font-mono shrink-0" :class="b.lang === 'Bismut' ? 'text-accent-light font-bold' : 'text-muted'">
              {{ b.vs }}
            </span>
          </div>
        </div>

        <!-- Disclaimer -->
        <p class="reveal-item text-muted text-xs text-center mt-8 max-w-xl mx-auto leading-relaxed">
          {{ benchInfo.note }}
        </p>

        <!-- Collapsible source viewer -->
        <div class="reveal-item mt-6">
          <button
            @click="showSource = !showSource"
            class="mx-auto flex items-center gap-2 px-4 py-2 text-sm text-subtle hover:text-heading transition-colors"
          >
            <svg
              class="w-4 h-4 transition-transform duration-200"
              :class="showSource ? 'rotate-90' : ''"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            ><polyline points="9 18 15 12 9 6"/></svg>
            {{ showSource ? 'Hide' : 'View' }} benchmark source code
          </button>

          <Transition name="expand">
            <div v-if="showSource" class="mt-4">
              <!-- Language tabs -->
              <div class="flex flex-wrap gap-1.5 mb-3">
                <button
                  v-for="(src, i) in benchSources"
                  :key="src.lang"
                  @click="activeLang = i"
                  :class="[
                    'px-2.5 py-1 rounded text-xs font-medium transition-colors',
                    activeLang === i
                      ? 'bg-accent text-bg-main'
                      : 'bg-card text-subtle hover:text-heading border border-edge'
                  ]"
                >
                  {{ src.lang }}
                </button>
              </div>

              <!-- Code block -->
              <div class="relative rounded-lg overflow-hidden border border-edge bg-bg-main">
                <div class="absolute top-2 right-2 text-[10px] font-mono text-muted/50 select-none">
                  {{ benchSources[activeLang].file }}
                </div>
                <pre class="p-4 pt-8 overflow-x-auto text-sm leading-relaxed"><code ref="codeEl" v-html="highlightedCode" /></pre>
              </div>
            </div>
          </Transition>
        </div>
      </RevealGroup>
    </div>
  </section>
</template>

<style scoped>
.expand-enter-active,
.expand-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}
.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  max-height: 0;
}
.expand-enter-to,
.expand-leave-from {
  opacity: 1;
  max-height: 2000px;
}
</style>

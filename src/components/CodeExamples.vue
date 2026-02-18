<script setup>
import { ref } from 'vue'
import { codeExamples } from '../data/codeExamples.js'
import CodeBlock from './CodeBlock.vue'
import SectionHeader from './SectionHeader.vue'

const activeTab = ref(0)
</script>

<template>
  <section id="code" class="py-24 bg-base-secondary">
    <div class="max-w-[1200px] mx-auto px-6">
      <SectionHeader title="See It In Action" subtitle="Clean, readable code that compiles to native performance." />

      <div class="max-w-[800px] mx-auto">
        <!-- Tab bar -->
        <div class="flex gap-1 bg-surface p-1 rounded-lg mb-6 overflow-x-auto">
          <button
            v-for="(ex, i) in codeExamples"
            :key="i"
            class="flex-1 min-w-max px-5 py-2.5 text-sm font-medium rounded-md cursor-pointer transition-all duration-200 border-none whitespace-nowrap"
            :class="activeTab === i
              ? 'bg-accent text-white shadow-[0_2px_8px_var(--color-accent-glow)]'
              : 'bg-transparent text-muted hover:text-subtle'"
            @click="activeTab = i"
          >
            {{ ex.tab }}
          </button>
        </div>

        <!-- Active panel -->
        <Transition name="fade" mode="out-in">
          <CodeBlock
            :key="activeTab"
            :filename="codeExamples[activeTab].filename"
            :code="codeExamples[activeTab].code"
          />
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>

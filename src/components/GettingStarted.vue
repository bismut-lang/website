<script setup>
import { steps } from '../data/steps.js'
import CodeBlock from './CodeBlock.vue'
import RevealGroup from './RevealGroup.vue'
import SectionHeader from './SectionHeader.vue'
</script>

<template>
  <section id="getting-started" class="py-24 bg-base-secondary">
    <div class="max-w-[1200px] mx-auto px-6">
      <SectionHeader title="Get Started" subtitle="Up and running in minutes." />

      <RevealGroup class="max-w-[720px] mx-auto flex flex-col gap-10">
        <div
          v-for="s in steps"
          :key="s.num"
          class="reveal-item flex gap-6 max-sm:flex-col max-sm:gap-4"
        >
          <div
            class="shrink-0 w-11 h-11 flex items-center justify-center bg-accent text-white font-extrabold text-lg rounded-full shadow-[0_4px_12px_var(--color-accent-glow)]"
          >
            {{ s.num }}
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="font-bold text-lg mb-3.5">{{ s.title }}</h3>
            <CodeBlock :filename="s.filename" :code="s.code" :terminal="s.terminal" />
          </div>
        </div>
      </RevealGroup>
    </div>
  </section>
</template>

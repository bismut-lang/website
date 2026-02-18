<script setup>
import { pipelineSteps } from '../data/pipeline.js'
import RevealGroup from './RevealGroup.vue'
import SectionHeader from './SectionHeader.vue'
</script>

<template>
  <section id="performance" class="py-24">
    <div class="max-w-[1200px] mx-auto px-6">
      <SectionHeader title="How It Works" subtitle="A fully self-hosted, bootstrapped compiler with an embedded TCC backend — from source to native binary in one step." />

      <RevealGroup class="flex flex-wrap items-center justify-center gap-3">
        <template v-for="(step, i) in pipelineSteps" :key="step.label">
          <!-- Arrow (between steps, not before first) -->
          <div v-if="i > 0" class="text-muted shrink-0 max-md:rotate-90">
            <svg width="32" height="16" viewBox="0 0 32 16" fill="none">
              <path d="M0 8H28M28 8L22 2M28 8L22 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>

          <!-- Step -->
          <div
            class="reveal-item flex flex-col items-center gap-2.5 px-5 py-6 bg-card border rounded-xl min-w-[130px] max-md:min-w-[200px] transition-all duration-200"
            :class="step.highlight ? 'border-accent shadow-[0_0_40px_var(--color-accent-glow)]' : 'border-edge'"
          >
            <div :class="step.highlight ? 'text-accent-light' : 'text-subtle'" v-html="step.icon" />
            <div class="text-sm font-semibold text-body text-center">{{ step.label }}</div>
            <div v-if="step.detail" class="text-[0.7rem] text-muted text-center">{{ step.detail }}</div>
          </div>
        </template>
      </RevealGroup>
    </div>
  </section>
</template>

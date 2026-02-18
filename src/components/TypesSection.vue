<script setup>
import { typeGroups } from '../data/types.js'
import RevealGroup from './RevealGroup.vue'
import SectionHeader from './SectionHeader.vue'
</script>

<template>
  <section class="py-24 bg-base-secondary">
    <div class="max-w-[1200px] mx-auto px-6">
      <SectionHeader title="Rich Type System" subtitle="From primitives to generics — everything is explicit and safe." />

      <RevealGroup class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="g in typeGroups"
          :key="g.title"
          class="reveal-item p-6 bg-card border border-edge rounded-xl"
        >
          <h3 class="text-xs text-muted uppercase tracking-widest font-bold mb-3.5">{{ g.title }}</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="t in g.types"
              :key="t"
              class="px-3.5 py-1.5 bg-surface border border-edge-light rounded-md font-mono text-xs text-accent-light whitespace-nowrap"
            >
              {{ t }}
            </span>
          </div>
        </div>
      </RevealGroup>
    </div>
  </section>
</template>

<script setup>
import { stdlibItems } from '../data/stdlib.js'
import RevealGroup from './RevealGroup.vue'
import SectionHeader from './SectionHeader.vue'
</script>

<template>
  <section id="stdlib" class="py-24">
    <div class="max-w-[1200px] mx-auto px-6">
      <SectionHeader title="Batteries Included" subtitle="A growing standard library of native C extensions — fast and lightweight." />

      <RevealGroup class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="lib in stdlibItems"
          :key="lib.name"
          class="reveal-item p-7 bg-card border border-edge rounded-xl hover:border-edge-light"
        >
          <div class="text-accent mb-3.5" v-html="lib.icon" />
          <h3 class="font-mono text-accent-light font-bold mb-2">{{ lib.name }}</h3>
          <p class="text-subtle text-sm leading-relaxed">{{ lib.desc }}</p>
        </div>
      </RevealGroup>
    </div>
  </section>
</template>

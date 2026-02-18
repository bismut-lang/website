<script setup>
import { features } from '../data/features.js'
import RevealGroup from './RevealGroup.vue'
import SectionHeader from './SectionHeader.vue'
</script>

<template>
  <section id="features" class="py-24">
    <div class="max-w-[1200px] mx-auto px-6">
      <SectionHeader title="Why Bismut?" subtitle="The best of both worlds — approachable syntax with systems-level performance." />

      <RevealGroup class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="f in features"
          :key="f.title"
          class="reveal-item p-8 bg-card border border-edge rounded-xl hover:bg-card-hover hover:border-edge-light hover:shadow-xl"
        >
          <div
            class="w-12 h-12 flex items-center justify-center bg-accent-glow rounded-lg text-accent-light mb-5"
            v-html="f.icon"
          />
          <h3 class="text-lg font-bold mb-2.5">{{ f.title }}</h3>
          <p class="text-subtle text-sm leading-relaxed">{{ f.desc }}</p>
          <a
            v-if="f.link"
            :href="f.link.url"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-1.5 mt-4 text-xs font-medium text-accent-light hover:text-accent transition-colors"
          >
            {{ f.link.label }}
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </div>
      </RevealGroup>
    </div>
  </section>
</template>

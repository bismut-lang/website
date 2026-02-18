<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const mobileOpen = ref(false)

const links = [
  { href: '#features', label: 'Features' },
  { href: '#code', label: 'Code' },
  { href: '#performance', label: 'Performance' },
  { href: '#stdlib', label: 'Stdlib' },
  { href: '#getting-started', label: 'Get Started' },
]

function onScroll() {
  scrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <nav
    class="fixed top-0 inset-x-0 z-50 backdrop-blur-xl transition-all duration-200"
    :class="[
      scrolled
        ? 'bg-base/95 border-b border-edge'
        : 'bg-base/80 border-b border-transparent'
    ]"
  >
    <div class="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[72px]">
      <!-- Logo -->
      <a href="#" class="flex items-center gap-2.5 no-underline font-extrabold text-xl tracking-tight text-body">
        <img src="/mascot-small.png" alt="Bismut" class="w-9 h-9 rounded-lg" />
        <span>Bismut</span>
      </a>

      <!-- Desktop links -->
      <ul class="hidden md:flex list-none gap-8">
        <li v-for="l in links" :key="l.href">
          <a :href="l.href" class="text-subtle text-sm font-medium hover:text-body transition-colors duration-200 no-underline">
            {{ l.label }}
          </a>
        </li>
      </ul>

      <!-- Download + GitHub buttons (desktop) -->
      <div class="hidden md:flex items-center gap-3">
        <a
          href="https://github.com/bismut-lang/vscode-extension"
          target="_blank"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-edge text-subtle text-xs font-medium hover:text-body hover:border-accent-light transition-all duration-200 no-underline"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.4 16.6L4.8 12l4.6-4.6"/><path d="M14.6 16.6l4.6-4.6-4.6-4.6"/></svg>
          VS Code Extension
        </a>
        <a
          href="https://github.com/bismut-lang/bismut/releases/latest"
          target="_blank"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-all duration-200 no-underline shadow-[0_2px_8px_var(--color-accent-glow)]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Download
        </a>
        <a
          href="https://github.com/bismut-lang"
          target="_blank"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-edge text-subtle text-sm font-semibold hover:text-body hover:border-accent-light transition-all duration-200 no-underline"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          GitHub
        </a>
      </div>

      <!-- Mobile toggle -->
      <button
        class="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1"
        @click="mobileOpen = !mobileOpen"
        aria-label="Toggle menu"
      >
        <span class="w-[22px] h-0.5 bg-subtle rounded-sm transition-all" />
        <span class="w-[22px] h-0.5 bg-subtle rounded-sm transition-all" />
        <span class="w-[22px] h-0.5 bg-subtle rounded-sm transition-all" />
      </button>
    </div>

    <!-- Mobile dropdown -->
    <ul
      v-if="mobileOpen"
      class="md:hidden flex flex-col gap-4 px-6 pb-4 border-b border-edge bg-base list-none"
    >
      <li v-for="l in links" :key="l.href">
        <a
          :href="l.href"
          class="text-subtle text-sm font-medium hover:text-body transition-colors no-underline"
          @click="mobileOpen = false"
        >
          {{ l.label }}
        </a>
      </li>
    </ul>
  </nav>
</template>

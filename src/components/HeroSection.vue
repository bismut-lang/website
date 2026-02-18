<script setup>
import { ref, onMounted } from 'vue'
import CodeCard from './CodeCard.vue'

const version = ref('v0.1.0')

onMounted(async () => {
  try {
    const res = await fetch('https://api.github.com/repos/bismut-lang/bismut/releases/latest')
    if (res.ok) {
      const data = await res.json()
      if (data.tag_name) version.value = data.tag_name
    }
  } catch {
    // keep fallback version
  }
})
</script>

<template>
  <section class="relative pt-40 pb-28 overflow-hidden">
    <!-- Gradient background -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,var(--color-accent-glow),transparent)]" />
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_20%,var(--color-teal-glow),transparent)]" />
    </div>

    <div class="relative max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <!-- Text -->
      <div class="text-center lg:text-left">
        <div class="inline-block px-4 py-1.5 bg-surface border border-edge-light rounded-full text-xs font-semibold text-accent-light tracking-wide mb-6">
          {{ version }} — Self-Hosted &amp; Bootstrapped
        </div>

        <h1 class="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-tight tracking-tight">
          Python's Readability.<br />
          <span class="gradient-text">Native C Speed.</span>
        </h1>

        <p class="mt-5 text-lg text-subtle leading-relaxed max-w-xl mx-auto lg:mx-0">
          Bismut is a statically-typed language that compiles to C99.
          No VM, no garbage collector pauses, no runtime overhead — just clean syntax and blazing performance.
        </p>

        <div class="flex flex-wrap gap-4 mt-9 justify-center lg:justify-start">
          <a
            href="https://github.com/bismut-lang/bismut/releases/latest"
            target="_blank"
            class="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-white font-semibold rounded-lg shadow-[0_4px_16px_var(--color-accent-glow)] hover:bg-accent-dark hover:shadow-[0_6px_24px_var(--color-accent-glow)] transition-all duration-200 no-underline"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download
          </a>
          <a
            href="#getting-started"
            class="inline-flex items-center px-8 py-3.5 bg-transparent text-subtle border border-edge-light font-semibold rounded-lg hover:text-body hover:border-subtle hover:bg-white/[.03] transition-all duration-200 no-underline"
          >
            Get Started
          </a>
          <a
            href="#code"
            class="inline-flex items-center px-8 py-3.5 bg-transparent text-subtle border border-edge-light font-semibold rounded-lg hover:text-body hover:border-subtle hover:bg-white/[.03] transition-all duration-200 no-underline"
          >
            See Examples
          </a>
        </div>

        <!-- Stats -->
        <div class="flex items-center gap-6 mt-12 pt-8 border-t border-edge justify-center lg:justify-start">
          <div class="flex flex-col">
            <span class="text-2xl font-extrabold font-mono text-body">C99</span>
            <span class="text-xs text-muted uppercase tracking-widest mt-0.5">Target</span>
          </div>
          <div class="w-px h-10 bg-edge" />
          <div class="flex flex-col">
            <span class="text-2xl font-extrabold font-mono text-body">0</span>
            <span class="text-xs text-muted uppercase tracking-widest mt-0.5">GC Pauses</span>
          </div>
          <div class="w-px h-10 bg-edge" />
          <div class="flex flex-col">
            <span class="text-2xl font-extrabold font-mono text-body">100%</span>
            <span class="text-xs text-muted uppercase tracking-widest mt-0.5">Self-Hosted</span>
          </div>
        </div>
      </div>

      <!-- Visual -->
      <div class="flex flex-col items-center order-first lg:order-last">
        <img
          src="/mascot-small.png"
          alt="Bismut Mascot"
          class="w-[200px] h-[200px] rounded-full object-cover mb-[-40px] relative z-10 drop-shadow-[0_8px_32px_var(--color-accent-glow)] animate-float"
        />
        <CodeCard />
      </div>
    </div>

    <!-- Wave divider -->
    <div class="absolute bottom-[-1px] inset-x-0 leading-[0]">
      <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" class="w-full h-20">
        <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" class="fill-base"/>
      </svg>
    </div>
  </section>
</template>

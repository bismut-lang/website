<template>
  <footer class="pt-16 pb-8 border-t border-edge">
    <div class="max-w-[1200px] mx-auto px-6">
      <div class="flex flex-col md:flex-row items-center justify-between pb-8 border-b border-edge gap-6">
        <!-- Brand -->
        <div class="flex items-center gap-3.5">
          <img src="/mascot.png" alt="Bismut" class="w-10 h-10 rounded-[10px]" />
          <div>
            <span class="block font-bold text-lg">Bismut</span>
            <span class="block text-sm text-muted">Python's readability, native speed.</span>
          </div>
        </div>

        <!-- Links -->
        <div class="flex flex-wrap gap-7 justify-center">
          <a href="#features" class="text-subtle text-sm hover:text-body transition-colors no-underline">Features</a>
          <a href="#code" class="text-subtle text-sm hover:text-body transition-colors no-underline">Examples</a>
          <a href="#getting-started" class="text-subtle text-sm hover:text-body transition-colors no-underline">Get Started</a>
          <a href="https://github.com/bismut-lang" target="_blank" class="text-subtle text-sm hover:text-body transition-colors no-underline">GitHub</a>
        </div>
      </div>

      <p class="text-center text-muted text-xs pt-6">&copy; 2025 Bismut Language.</p>
    </div>
  </footer>
</template>

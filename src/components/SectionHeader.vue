<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})
</script>

<template>
  <div class="text-center mb-16">
    <h2 class="text-3xl sm:text-4xl font-bold tracking-tight">{{ title }}</h2>
    <p v-if="subtitle" class="text-subtle text-lg mt-3">{{ subtitle }}</p>
  </div>
</template>

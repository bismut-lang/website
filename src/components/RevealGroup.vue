<script setup>
import { onMounted, ref } from 'vue'

const root = ref(null)

onMounted(() => {
  const el = root.value
  if (!el) return

  const items = el.querySelectorAll('.reveal-item')
  items.forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.08}s`
  })

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  )

  items.forEach((item) => observer.observe(item))
})
</script>

<template>
  <div ref="root">
    <slot />
  </div>
</template>

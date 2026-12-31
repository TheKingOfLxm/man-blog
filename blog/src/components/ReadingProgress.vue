<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useEventListener, useResizeObserver } from '@vueuse/core'
const progress = ref(0)
function measure() {
  const article = document.querySelector('.post-content')
  if (!article) return
  const bottom = article.getBoundingClientRect().bottom + window.scrollY
  const distance = bottom - window.innerHeight
  progress.value =
    distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 1
}
onMounted(measure)
useEventListener('scroll', measure, { passive: true })
useEventListener('resize', measure)
useResizeObserver(document.body, measure)
</script>
<template>
  <div
    class="reading-progress"
    :style="{ transform: 'scaleX(' + progress + ')' }"
    aria-hidden="true"
  ></div>
</template>
<style scoped>
.reading-progress {
  position: fixed;
  inset: 0 0 auto;
  height: 3px;
  transform-origin: left;
  background: var(--accent);
  z-index: 110;
}
</style>

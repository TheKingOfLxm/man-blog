<script setup lang="ts">
import AppIcon from './AppIcon.vue'
defineProps<{
  id: string
  title: string
  icon: 'book' | 'folder' | 'pen'
  to?: string
  more?: string
}>()
</script>
<template>
  <div class="section-label">
    <svg
      class="emblem"
      aria-hidden="true"
      width="29"
      height="30"
      viewBox="0 0 32 32"
      fill="currentColor"
    >
      <g v-if="icon === 'book'">
        <path opacity=".62" d="M1 7l12 5v16L1 23zM31 7l-12 5v16l12-5z" />
        <path d="M4 4l11 5v16L4 20zM17 9l11-5v16l-11 5z" />
        <path
          fill="var(--bg-page)"
          opacity=".6"
          d="M7 9l5 2.3v1.5l-5-2.3zM7 13l5 2.3v1.5l-5-2.3zM25 9l-5 2.3v1.5l5-2.3z"
        />
      </g>
      <g v-else-if="icon === 'folder'">
        <path d="M1 9l15-7 15 7-15 7z" />
        <path opacity=".72" d="M1 15l4-2 11 5 11-5 4 2-15 7z" />
        <path opacity=".46" d="M1 21l4-2 11 5 11-5 4 2-15 7z" />
      </g>
      <g v-else>
        <path d="M3 27 7 10l10-4 8 8-4 10-16 5 9-9a3.5 3.5 0 1 0-2-2z" />
        <path opacity=".74" d="m19 4 3-3 9 9-3 3z" />
      </g>
    </svg>
    <h2 :id="id">{{ title }}</h2>
    <router-link v-if="to" :to="to" class="more"
      >{{ more }} <AppIcon :size="17"
    /></router-link>
  </div>
</template>
<style scoped>
.emblem {
  color: var(--accent);
  filter: drop-shadow(0 3px 6px #f6b16017);
  transition: transform 0.6s;
}
.section-label:hover .emblem {
  transform: perspective(100px) rotateY(-28deg) rotateX(16deg);
}
</style>

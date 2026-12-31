<script setup lang="ts">
withDefaults(defineProps<{ name?: string; size?: number }>(), {
  name: 'arrow',
  size: 18,
})
const paths: Record<string, string> = {
  orbit:
    'M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0M7 6C4 5 2 5 2 7c0 4 13 12 18 12 4 0 1-5-1-6',
  play: 'm7 4 13 8-13 8z',
  pause: 'M8 5v14M16 5v14',
  back: 'M20 12H4m7-7-7 7 7 7',
  book: 'M12 6C9 3 5 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2zm0 0v15',
  folder:
    'M2 7V5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM2 10h20',
  bookmark: 'M6 3h12a1 1 0 0 1 1 1v18l-7-5-7 5V4a1 1 0 0 1 1-1Z',
  calendar:
    'M3 6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM7 2v6m10-6v6M3 11h18',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  close: 'm6 6 12 12M18 6 6 18',
  chevron: 'm6 9 6 6 6-6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  sound: 'M2 9h4l6-5v16l-6-5H2zM16 8q4 4 0 8m3-11q6 7 0 14',
  muted: 'M2 9h4l6-5v16l-6-5H2zM16 9l6 6m0-6-6 6',
  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
  check: 'm4 12 5 5L20 6',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',
  link: 'M10 13a5 5 0 0 0 7 .5l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7-.5l-4 4a5 5 0 0 0 7 7l2-2',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M6 6h12v12',
  search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18',
  down: 'M12 4v16m-6-6 6 6 6-6',
  github:
    'M9 19c-5 1-5-3-7-3m14 6v-4c0-1-.1-2-.6-2.5 3.5-.4 7.1-1.7 7.1-7.5A5.9 5.9 0 0 0 21 4c.1-1-.1-2-.5-3 0 0-1.3-.4-4.5 1.7a15.4 15.4 0 0 0-8 0C4.8.6 3.5 1 3.5 1 3.1 2 2.9 3 3 4a5.9 5.9 0 0 0-1.5 4c0 5.8 3.6 7.1 7.1 7.5C8.1 16 8 17 8 18v4',
  mail: 'M3 5h18v14H3zM3 5l9 7 9-7',
}
</script>
<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="paths[name] || paths.arrow" />
  </svg>
</template>

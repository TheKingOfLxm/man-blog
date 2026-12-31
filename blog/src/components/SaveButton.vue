<script setup lang="ts">
import { computed } from 'vue'
import { useSaved } from '../stores/saved'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ path: string; title: string; compact?: boolean }>()
const saved = useSaved()
const active = computed(() => saved.paths.includes(props.path))
const label = computed(() => (active.value ? '取消收藏' : '收藏'))
</script>
<template>
  <button
    class="save-btn"
    :class="{ compact }"
    :aria-label="label + '《' + title + '》'"
    :title="label"
    :aria-pressed="active"
    @click="saved.toggle(path)"
  >
    <AppIcon name="bookmark" :size="17" />
    <span v-if="!compact">{{ active ? '已收藏' : '收藏' }}</span>
  </button>
</template>
<style scoped>
.save-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font: 14px var(--font-sans);
  padding: 8px 10px;
  color: var(--text-muted);
  border: 0;
  border-radius: 8px;
  background: transparent;
}
.save-btn:hover,
.save-btn[aria-pressed='true'] {
  color: var(--accent);
  background: var(--accent-soft);
}
.save-btn[aria-pressed='true'] svg {
  fill: currentColor;
}
.compact {
  width: 36px;
  height: 36px;
  padding: 0;
}
</style>

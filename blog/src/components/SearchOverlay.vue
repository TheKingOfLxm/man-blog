<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useEventListener } from '@vueuse/core'
import { useSearch } from '../composables/useSearch'
import { highlight } from '../lib/search'
import AppIcon from './AppIcon.vue'

const open = defineModel<boolean>('open', { required: true })
const router = useRouter()
const route = useRoute()
const { query, scope, results, loadBodies, unavailable, loading } = useSearch()
const input = ref<HTMLInputElement>()
const panel = ref<HTMLDialogElement>()
const list = ref<HTMLUListElement>()
const active = ref(0)

watch(open, async (value) => {
  if (!value) {
    panel.value?.close()
    return
  }
  query.value = ''
  scope.value = '全部'
  active.value = 0
  loadBodies()
  panel.value?.showModal()
  await nextTick()
  if (list.value) list.value.scrollTop = 0
  input.value?.focus()
})
watch(results, () => {
  active.value = 0
  if (list.value) list.value.scrollTop = 0
})
watch(
  () => route.fullPath,
  () => (open.value = false),
)
function selectScope(tab: string) {
  scope.value = tab
  input.value?.focus()
}
function go(index: number) {
  const item = results.value[index]
  if (!item) return
  open.value = false
  router.push(item.path)
}
function onKey(event: KeyboardEvent) {
  if (event.isComposing) return
  const count = results.value.length
  if (event.key === 'Enter' && event.target === input.value) {
    event.preventDefault()
    go(active.value)
  } else if (count && ['ArrowUp', 'ArrowDown'].includes(event.key)) {
    event.preventDefault()
    active.value =
      (active.value + (event.key === 'ArrowDown' ? 1 : -1) + count) % count
    list.value?.children[active.value]?.scrollIntoView({
      block: 'nearest',
      behavior: 'instant',
    })
    input.value?.focus({ preventScroll: true })
  }
}
useEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    if (!open.value && document.querySelector('dialog[open]')) return
    e.preventDefault()
    open.value = !open.value
  }
})
</script>
<template>
  <dialog
    ref="panel"
    class="panel"
    aria-label="搜索文章、诗词与作品"
    @cancel.prevent="open = false"
    @click.self="open = false"
    @keydown="onKey"
  >
    <div v-if="open" class="content">
      <div class="search-head">
        <AppIcon name="search" :size="22" />
        <input
          ref="input"
          v-model="query"
          placeholder="搜索文章正文、诗句或作品…"
          aria-label="搜索"
          role="combobox"
          aria-autocomplete="list"
          autocomplete="off"
          aria-controls="results"
          aria-expanded="true"
          :aria-activedescendant="
            results.length ? 'result-' + active : undefined
          "
        />
        <button class="close" aria-label="关闭搜索" @click="open = false">
          <AppIcon name="close" :size="22" />
        </button>
      </div>
      <div class="filters">
        <button
          v-for="tab in ['全部', '文章', '诗词', '作品']"
          :key="tab"
          :aria-pressed="scope === tab"
          @click="selectScope(tab)"
        >
          {{ tab }}
        </button>
        <small role="status">{{
          loading ? '载入中…' : results.length + ' 条结果'
        }}</small>
      </div>
      <p v-if="unavailable" class="notice">
        正文索引暂时不可用，仍可搜索标题、摘要、诗词和作品。
      </p>
      <p v-if="!results.length && !loading" class="empty">
        没有匹配的内容，试试其他关键词。
      </p>
      <ul ref="list" id="results" role="listbox" aria-label="搜索结果">
        <li
          v-for="(item, index) in results"
          :key="item.path"
          :id="'result-' + index"
          role="option"
          :aria-selected="index === active"
          @pointermove="active = index"
          @click="go(index)"
        >
          <span class="kind">{{ item.kind }}</span>
          <div>
            <strong
              ><template
                v-for="(part, i) in highlight(item.title, query)"
                :key="i"
                ><mark v-if="i === 1">{{ part }}</mark
                ><template v-else>{{ part }}</template></template
              ></strong
            >
            <p>
              <template
                v-for="(part, i) in highlight(item.excerpt, query)"
                :key="i"
                ><mark v-if="i === 1">{{ part }}</mark
                ><template v-else>{{ part }}</template></template
              >
            </p>
          </div>
          <AppIcon v-if="index === active" name="arrow" />
        </li>
      </ul>
      <footer>↑ ↓ 选择 <span>Enter 打开</span> Esc 关闭</footer>
    </div>
  </dialog>
</template>
<style scoped>
.panel {
  position: fixed;
  inset: 10dvh auto auto 50%;
  translate: -50% 0;
  border: 1px solid var(--border);
  background: var(--bg-surface);
  color: var(--text-body);
  width: min(660px, 92vw);
  border-radius: 18px;
  box-shadow: var(--shadow);
  overflow: hidden;
}
.panel[open] {
  animation: appear 0.18s ease-out;
}
.panel::backdrop {
  background: #030813aa;
  backdrop-filter: blur(9px);
}
:global(body:has(.panel[open])) {
  overflow: hidden;
}
@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(-12px);
  }
}
.content {
  display: flex;
  flex-direction: column;
  max-height: 80dvh;
}
.search-head,
.filters,
li,
footer {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 22px;
}
.search-head {
  border-bottom: 1px solid var(--border);
  padding-block: 18px;
}
input {
  border: none;
  background: none;
  color: var(--ink);
  flex: 1;
  outline: none;
  font-size: 16px;
  min-width: 0;
}
button {
  border: 0;
  background: transparent;
  color: inherit;
  display: flex;
  align-items: center;
}
.close {
  padding: 4px;
}
.filters {
  gap: 4px;
  padding-left: 12px;
}
.filters button {
  font-size: 14px;
  padding: 4px 12px;
  border-radius: 7px;
}
button:hover,
[aria-pressed='true'] {
  color: var(--accent);
  background: var(--accent-soft);
}
small {
  margin-left: auto;
  color: var(--text-muted);
  font-size: 12px;
}
ul {
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  scroll-padding: 0;
  list-style: none;
  margin-bottom: 10px;
}
li {
  cursor: pointer;
  color: var(--text-muted);
  padding-block: 11px;
}
li[aria-selected='true'] {
  background: var(--bg-surface-alt);
  color: var(--accent);
}
.kind {
  font-size: 12px;
  flex: none;
}
li div {
  flex: 1;
  min-width: 0;
}
li strong,
li p {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
li strong {
  font-size: 15px;
  color: var(--ink);
  font-weight: 500;
}
li p,
footer,
.notice {
  font-size: 12px;
  color: var(--text-muted);
}
mark {
  color: var(--accent);
  background: var(--accent-soft);
}
footer {
  gap: 22px;
  padding-block: 11px;
  border-top: 1px solid var(--border);
}
.empty,
.notice {
  padding: 26px 16px;
  text-align: center;
}
@media (max-width: 560px) {
  .panel {
    top: 6dvh;
  }
  .search-head,
  li {
    padding-inline: 14px;
  }
  .filters {
    padding-inline: 7px 12px;
  }
  .filters button {
    font-size: 13px;
    padding-inline: 8px;
  }
  footer {
    display: none;
  }
}
</style>

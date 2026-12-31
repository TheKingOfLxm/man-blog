import { computed, ref, shallowRef } from 'vue'
import { posts } from '../lib/posts'
import {
  literaryCollections,
  literaryPath,
  literaryWorks,
} from '../lib/literature'
import { searchEntries, type Entry } from '../lib/search'
import projects from '../data/projects.json'

export function useSearch() {
  const query = ref('')
  const scope = ref('全部')
  const bodies = shallowRef<Record<string, string>>()
  const unavailable = ref(false)
  const loading = ref(false)
  async function loadBodies() {
    if (bodies.value || loading.value) return
    unavailable.value = false
    loading.value = true
    try {
      bodies.value = (await import('virtual:post-search')).default
    } catch {
      unavailable.value = true
    } finally {
      loading.value = false
    }
  }
  const entries = computed<Entry[]>(() => [
    ...posts.map((p) => ({
      title: p.title,
      path: '/blog/' + p.id,
      kind: '文章' as const,
      keywords: [p.category, ...p.tags].join(' '),
      description: p.summary,
      body: bodies.value?.[p.id],
    })),
    ...literaryWorks.map((w) => ({
      title: w.title,
      path: literaryPath(w),
      kind: '诗词' as const,
      keywords: literaryCollections[w.kind].title + '集 ' + (w.tune || ''),
      description: w.stanzas[0] || '',
      body: w.stanzas.join(''),
    })),
    ...projects.map((p) => ({
      title: p.title,
      path: '/projects#' + p.id,
      kind: '作品' as const,
      keywords: [p.category, ...p.tags, ...p.highlights, p.id].join(' '),
      description: p.description,
    })),
  ])
  const results = computed(() =>
    searchEntries(entries.value, query.value, scope.value),
  )
  return { query, scope, results, loadBodies, loading, unavailable }
}

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useEventListener } from '@vueuse/core'

const key = 'xiaoman:saved'

function decode(raw: string | null): string[] {
  try {
    const value: unknown = JSON.parse(raw || '[]')
    if (Array.isArray(value))
      return [
        ...new Set(value.filter((v): v is string => typeof v === 'string')),
      ]
  } catch {
    /* Discard invalid storage. */
  }
  return []
}

export const useSaved = defineStore('saved', () => {
  const paths = ref<string[]>([])
  const temporary = ref(false)
  try {
    paths.value = decode(localStorage.getItem(key))
  } catch {
    temporary.value = true
  }
  useEventListener('storage', (event) => {
    if (event.key === key || event.key === null)
      paths.value = decode(event.newValue)
  })
  function toggle(path: string) {
    paths.value = paths.value.includes(path)
      ? paths.value.filter((p) => p !== path)
      : [path, ...paths.value]
    try {
      localStorage.setItem(key, JSON.stringify(paths.value))
      temporary.value = false
    } catch {
      temporary.value = true
    }
  }
  return { paths, toggle, temporary }
})

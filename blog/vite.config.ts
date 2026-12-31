import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Only index published posts. Keep the full text in a separate, lazy chunk.
function postSearch(): Plugin {
  const id = 'virtual:post-search'
  return {
    name: 'post-search',
    resolveId(source) {
      if (source === id) return '\0' + id
    },
    load(source) {
      if (source !== '\0' + id) return
      const read = (path: string) => {
        const file = resolve(import.meta.dirname, path)
        this.addWatchFile(file)
        return readFileSync(file, 'utf8')
      }
      const posts: { id: string; content: string }[] = JSON.parse(
        read('src/data/posts.json'),
      )
      const content = Object.fromEntries(
        posts.map((p) => [
          p.id,
          read('public/' + p.content)
            .replace(/^`{3}.*$/gm, '')
            .replace(/[\s`#*|]+/g, ' ')
            .trim(),
        ]),
      )
      return 'export default ' + JSON.stringify(content)
    },
  }
}

export default defineConfig({
  plugins: [vue(), postSearch()],
})

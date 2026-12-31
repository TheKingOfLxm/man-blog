export interface Entry {
  title: string
  path: string
  kind: '文章' | '诗词' | '作品'
  keywords: string
  description: string
  body?: string
}

// Treat typed punctuation as plain text, including API names like resetFields().
export function searchEntries(entries: Entry[], query: string, scope: string) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  return entries
    .flatMap((entry) => {
      if (scope !== '全部' && scope !== entry.kind) return []
      const fields = [
        entry.title,
        entry.keywords,
        entry.description,
        entry.body || '',
      ].map((s) => s.toLowerCase())
      let score = 0
      let previewField = 1
      let offset = -1
      for (const term of terms) {
        const rank = fields.findIndex((field) => field.includes(term))
        if (rank < 0) return []
        score += 4 - rank
        if (rank > previewField) {
          previewField = rank
          offset = fields[rank].indexOf(term)
        }
      }
      let excerpt = entry.description
      const longText = previewField === 3 ? entry.body : entry.description
      if (offset >= 0 && longText) {
        const start = Math.max(0, offset - 10)
        excerpt = (start ? '…' : '') + longText.slice(start, start + 110)
      }
      return [{ ...entry, score, excerpt }]
    })
    .sort((a, b) => b.score - a.score)
}

export function highlight(text: string, query: string) {
  const term = query
    .trim()
    .split(/\s+/)
    .find((t) => text.toLowerCase().includes(t.toLowerCase()))
  if (!term) return [text]
  const index = text.toLowerCase().indexOf(term.toLowerCase())
  return [
    text.slice(0, index),
    text.slice(index, index + term.length),
    text.slice(index + term.length),
  ]
}

import data from '../data/posts.json' with { type: 'json' }
import type { Post } from '../types'

export const posts: Post[] = [...data].sort((a, b) =>
  b.date.localeCompare(a.date),
)

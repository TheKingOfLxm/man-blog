import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { posts } from '../src/lib/posts.ts'
import { renderArticle } from '../src/lib/markdown.ts'
import { searchEntries, highlight } from '../src/lib/search.ts'
import { estimateReadingTime } from '../src/composables/useReadingTime.ts'

test('文章按时间倒序排列，链接唯一，正文与阅读信息一致', () => {
  assert.equal(new Set(posts.map((p) => p.id)).size, posts.length)
  for (const [index, post] of posts.entries()) {
    if (index) assert.ok(posts[index - 1].date >= post.date)
    const md = readFileSync(
      new URL('../public/' + post.content, import.meta.url),
      'utf8',
    )
    assert.ok(md.trim())
    assert.deepEqual(estimateReadingTime(md), {
      readingTime: post.readingTime,
      wordCount: post.wordCount,
    })
    assert.ok(
      existsSync(
        new URL(
          '../public/images/' + (post.cover || 'desk') + '.webp',
          import.meta.url,
        ),
      ),
    )
    const html = renderArticle(md)
    assert.ok(html.includes('<h2>'))
    assert.doesNotMatch(html, /[\u2705\u274C\u{1F300}-\u{1FAFF}]/u)
  }
})

test('代码块带复制按钮，未知语言和 HTML 以文本呈现', () => {
  const html = renderArticle(
    '<script>demo()</script>\n\n~~~xyz\n<a href="x">demo & text</a>\n~~~',
  )
  assert.match(html, /class="copy-code"/)
  assert.match(html, /&lt;a href=/)
  assert.match(html, /demo &amp; text/)
  assert.doesNotMatch(html, /<script>|<a href=/)
  assert.match(renderArticle('~~~js\nconst foo = 1\n~~~'), /hljs-keyword/)
})

const entries = [
  {
    kind: '作品',
    path: '/projects#demo',
    title: '手记',
    keywords: 'TypeScript',
    description: '前端',
    body: 'Vue 3',
  },
  {
    kind: '文章',
    path: '/blog/form',
    title: 'Vue 表单',
    keywords: 'Element UI',
    description: '前端',
    body: '表单'.repeat(60) + 'resetFields()',
  },
  {
    kind: '诗词',
    path: '/poems/chunye',
    title: '春夜',
    keywords: '诗集',
    description: '东风入夜来，淡月映楼台。',
  },
]
test('全文搜索可筛选类型，优先标题，同时匹配跨字段关键词', () => {
  assert.equal(searchEntries(entries, '  VUE  ', '全部')[0].path, '/blog/form')
  assert.equal(searchEntries(entries, 'vue', '作品').length, 1)
  assert.equal(searchEntries(entries, '淡月', '诗词')[0].title, '春夜')
  const [form] = searchEntries(entries, 'eLement resetFields()', '全部')
  assert.match(form.excerpt, /….*resetFields\(\)/)
  assert.equal(searchEntries(entries, '春夜 vue', '全部').length, 0)
  assert.deepEqual(
    searchEntries(entries, '', '全部').map((e) => e.title),
    entries.map((e) => e.title),
  )
})

test('高亮保留原文大小写，特殊符号不作为正则表达式或 HTML', () => {
  assert.deepEqual(highlight('a RESET() b', 'reset()'), ['a ', 'RESET()', ' b'])
  assert.deepEqual(highlight('<div>[x]</div>', '[x]'), [
    '<div>',
    '[x]',
    '</div>',
  ])
  assert.deepEqual(highlight('hello', '.*'), ['hello'])
})

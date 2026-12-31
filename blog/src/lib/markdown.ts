import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import css from 'highlight.js/lib/languages/css'
import xml from 'highlight.js/lib/languages/xml'
import json from 'highlight.js/lib/languages/json'
import bash from 'highlight.js/lib/languages/bash'

// Load the languages used by this frontend journal instead of every grammar.
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('css', css)
hljs.registerLanguage('xml', xml)
hljs.registerAliases(['vue', 'html'], { languageName: 'xml' })
hljs.registerLanguage('json', json)
hljs.registerLanguage('bash', bash)

const md: MarkdownIt = new MarkdownIt({
  linkify: true,
  typographer: true,
  highlight(code, language) {
    if (!hljs.getLanguage(language)) return ''
    return hljs.highlight(code, { language, ignoreIllegals: true }).value
  },
})

// Keep markdown-it's escaping for plain code and unrecognised languages.
const fence = md.renderer.rules.fence!
md.renderer.rules.fence = (tokens, index, options, env, self) => {
  const code = fence(tokens, index, options, env, self)
  const info = tokens[index].info.trim().split(/\s+/)[0]
  const lang = /^[\w.+-]+$/.test(info) ? info : 'text'
  return `<div class="code-block hljs"><div class="code-toolbar"><span>${lang}</span>
    <button type="button" class="copy-code" aria-live="polite">复制代码</button></div>${code}</div>`
}

export function renderArticle(raw: string) {
  return md.render(raw)
}

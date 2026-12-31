<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, nextTick, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useEventListener, useStorage } from '@vueuse/core'
import { renderArticle } from '../lib/markdown'
import { posts } from '../lib/posts'
import SaveButton from '../components/SaveButton.vue'
import AppIcon from '../components/AppIcon.vue'
import { useSeo, type SeoOptions } from '../composables/useSeo'
import Toc from '../components/Toc.vue'
import ReadingProgress from '../components/ReadingProgress.vue'
import type { Post } from '../types'

const route = useRoute()
const router = useRouter()
const fontSize = useStorage('xiaoman:reading-size', 16)
const post = ref<Post | undefined>(undefined)
const renderedContent = ref('')
const articleRef = ref<HTMLElement | null>(null)
const loading = ref(true)
const error = ref(false)

interface TocItem {
  id: string
  text: string
  level: number
}
const tocItems = ref<TocItem[]>([])
const activeHeading = ref('')
let headings: HTMLElement[] = []
let articleRequest: AbortController | undefined
const linkState = ref('复制链接')
let linkTimer: ReturnType<typeof setTimeout> | undefined

async function shareArticle() {
  try {
    await navigator.clipboard.writeText(location.href)
    linkState.value = '已复制'
  } catch {
    linkState.value = '请复制地址栏链接'
  }
  clearTimeout(linkTimer)
  linkTimer = setTimeout(() => (linkState.value = '复制链接'), 2500)
}

async function copyCode(event: MouseEvent) {
  if (
    !(event.target instanceof HTMLButtonElement) ||
    !event.target.matches('.copy-code')
  )
    return
  const button = event.target
  const code = button.closest('.code-block')?.querySelector('code')
  if (!code) return
  button.disabled = true
  try {
    await navigator.clipboard.writeText(code.textContent || '')
    button.textContent = '已复制'
  } catch {
    const selection = window.getSelection()
    selection?.selectAllChildren(code)
    button.textContent = '请手动复制'
  }
  setTimeout(() => {
    button.textContent = '复制代码'
    button.disabled = false
  }, 2000)
}

const currentIndex = computed(() =>
  posts.findIndex((p) => p.id === route.params.id),
)
const prevPost = computed(() =>
  currentIndex.value > 0 ? posts[currentIndex.value - 1] : null,
)
const nextPost = computed(() =>
  currentIndex.value < posts.length - 1 ? posts[currentIndex.value + 1] : null,
)

function seoOptions(): SeoOptions {
  if (post.value) {
    return {
      title: `${post.value.title} - 小满手记`,
      description: post.value.summary,
      type: 'article',
      image: '/images/' + (post.value.cover || 'desk') + '.webp',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.value.title,
        description: post.value.summary,
        datePublished: post.value.date,
        keywords: post.value.tags.join(', '),
        author: { '@type': 'Person', name: '刘小满' },
      },
    }
  }
  return { title: '文章 - 小满手记', description: '小满手记' }
}

const { refresh: refreshSeo } = useSeo(seoOptions)

function updateHeading() {
  // Scrolling backwards or jumping multiple screens can skip observer intersections.
  let low = 0
  let high = headings.length
  while (low < high) {
    const mid = Math.floor((low + high) / 2)
    if (headings[mid].getBoundingClientRect().top <= 115) low = mid + 1
    else high = mid
  }
  activeHeading.value = headings[low - 1]?.id || ''
}

useEventListener('scroll', updateHeading, { passive: true })
useEventListener('resize', updateHeading)
watch(fontSize, updateHeading, { flush: 'post' })

function extractToc() {
  if (!articleRef.value) return
  headings = Array.from(
    articleRef.value.querySelectorAll<HTMLElement>('h2, h3'),
  )
  tocItems.value = headings.map((el, index) => {
    el.id = 'heading-' + index
    return {
      id: el.id,
      text: el.textContent || '',
      level: Number(el.tagName[1]),
    }
  })
}

async function loadArticle() {
  articleRequest?.abort()
  const request = new AbortController()
  articleRequest = request
  const id = route.params.id as string
  post.value = posts.find((p) => p.id === id)
  loading.value = true
  error.value = false
  renderedContent.value = ''
  tocItems.value = []
  activeHeading.value = ''
  headings = []
  linkState.value = '复制链接'

  if (!post.value) {
    loading.value = false
    refreshSeo()
    return
  }

  refreshSeo()
  try {
    const response = await fetch(
      `${import.meta.env.BASE_URL}${post.value.content}`,
      { signal: request.signal },
    )
    if (
      !response.ok ||
      response.headers.get('content-type')?.includes('text/html')
    )
      throw new Error('Article unavailable')
    const raw = await response.text()
    if (request.signal.aborted) return
    renderedContent.value = renderArticle(raw)
  } catch {
    if (request.signal.aborted) return
    error.value = true
  } finally {
    if (!request.signal.aborted) loading.value = false
  }

  if (!error.value && post.value) {
    await nextTick()
    if (request.signal.aborted) return
    extractToc()
    await nextTick()
    if (request.signal.aborted) return
    if (route.hash) {
      headings
        .find((el) => '#' + el.id === route.hash)
        ?.scrollIntoView({ behavior: 'instant' })
    }
    updateHeading()
  }
}

onMounted(loadArticle)
watch(
  () => route.params.id,
  () => {
    if (route.name === 'blog-post') loadArticle()
  },
)
onUnmounted(() => {
  clearTimeout(linkTimer)
  articleRequest?.abort()
})
</script>

<template>
  <div class="post-page container">
    <ReadingProgress v-if="post && !loading && !error" />
    <div class="post-tools">
      <router-link class="back-btn" to="/blog"
        ><AppIcon name="back" :size="16" /> 返回文章</router-link
      >
      <template v-if="post && !error && !loading">
        <div class="font-chooser" role="group" aria-label="正文字号">
          <button
            :disabled="fontSize <= 14"
            aria-label="缩小字号"
            @click="fontSize -= 2"
          >
            A−
          </button>
          <button
            :disabled="fontSize >= 22"
            aria-label="放大字号"
            @click="fontSize += 2"
          >
            A+
          </button>
        </div>
        <button
          class="share"
          :title="linkState"
          :aria-label="linkState"
          @click="shareArticle"
        >
          <AppIcon name="link" :size="17" /><span aria-live="polite">{{
            linkState
          }}</span>
        </button>
        <SaveButton :path="'/blog/' + post.id" :title="post.title" />
      </template>
    </div>

    <!-- 加载骨架 -->
    <div v-if="loading && post" class="post-layout">
      <div class="post-content">
        <div class="skeleton" style="width: 60px; height: 22px"></div>
        <div
          class="skeleton"
          style="width: 70%; height: 36px; margin-top: 14px"
        ></div>
        <div class="skeleton-lines">
          <div class="skeleton" style="width: 100%; height: 16px"></div>
          <div class="skeleton" style="width: 92%; height: 16px"></div>
          <div class="skeleton" style="width: 96%; height: 16px"></div>
          <div class="skeleton" style="width: 80%; height: 16px"></div>
        </div>
      </div>
    </div>

    <!-- 错误 -->
    <div v-else-if="error" class="state">
      <h2>文章加载失败</h2>
      <p>抱歉，文章内容暂时无法加载。</p>
      <button class="btn btn-primary" @click="loadArticle">重新加载</button>
    </div>

    <!-- 正文 -->
    <div v-else-if="post" class="post-layout">
      <article ref="articleRef" class="post-content">
        <header class="post-header">
          <span class="kicker">{{ post.category }}</span>
          <h1>{{ post.title }}</h1>
          <div class="post-meta">
            <span>{{ post.date }}</span>
            <span class="dot"></span>
            <span v-if="post.readingTime">{{ post.readingTime }} 分钟阅读</span>
            <span class="dot" v-if="post.wordCount"></span>
            <span v-if="post.wordCount">{{ post.wordCount }} 字</span>
          </div>
          <div class="post-tags">
            <router-link
              v-for="tag in post.tags"
              :key="tag"
              :to="{ path: '/blog', query: { tag } }"
              class="tag"
              >#{{ tag }}</router-link
            >
          </div>
        </header>
        <div
          class="markdown-body"
          :style="{ fontSize: fontSize + 'px' }"
          @click="copyCode"
          v-html="renderedContent"
        ></div>
      </article>

      <Toc
        v-if="tocItems.length"
        :items="tocItems"
        :active-id="activeHeading"
      />
    </div>

    <!-- 不存在 -->
    <div v-else class="state">
      <h2>文章未找到</h2>
      <button class="btn btn-primary" @click="router.push('/blog')">
        返回文章
      </button>
    </div>

    <!-- 上下篇 -->
    <nav v-if="post && !loading && !error" class="post-nav">
      <router-link
        v-if="prevPost"
        :to="`/blog/${prevPost.id}`"
        class="nav-link"
      >
        <span class="nav-label"><AppIcon name="back" :size="16" /> 上一篇</span>
        <span class="nav-title">{{ prevPost.title }}</span>
      </router-link>
      <span v-else></span>
      <router-link
        v-if="nextPost"
        :to="`/blog/${nextPost.id}`"
        class="nav-link right"
      >
        <span class="nav-label">下一篇 <AppIcon :size="16" /></span>
        <span class="nav-title">{{ nextPost.title }}</span>
      </router-link>
    </nav>
  </div>
</template>

<style scoped>
.post-tools {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.post-tools .back-btn {
  margin: 0 auto 0 0;
}
.post-tools button {
  border: 0;
  background: none;
  color: var(--text-muted);
  font-size: 14px;
  border-radius: 8px;
  padding: 8px 10px;
}
.post-tools button:hover:not(:disabled) {
  background: var(--accent-soft);
  color: var(--accent);
}
.post-tools button:disabled {
  opacity: 0.45;
  cursor: default;
}
.font-chooser,
.share {
  display: flex;
  align-items: center;
  gap: 6px;
}
.font-chooser {
  border-right: 1px solid var(--border);
  padding-right: 10px;
}
.post-page {
  max-width: 1220px;
  padding-top: calc(var(--nav-height) + 32px);
  padding-bottom: 80px;
}
.nav-label,
.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.back-btn {
  background: none;
  border: none;
  color: var(--accent);
  font-family: var(--font-sans);
  font-size: 14px;
  cursor: pointer;
  padding: 8px 0;
  margin-bottom: 20px;
}
.back-btn:hover {
  color: var(--accent-hover);
}
.post-layout {
  display: flex;
  gap: 60px;
  align-items: flex-start;
}
.post-content {
  flex: 1;
  width: 100%;
  min-width: 0;
  max-width: var(--reading-width);
}
.post-header {
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--rule);
}
.post-header h1 {
  font-size: clamp(26px, 4vw, 34px);
  margin: 12px 0 16px;
  line-height: 1.2;
}
.post-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--text-muted);
  font-size: 13px;
}
.dot {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--text-faint);
}
.post-tags {
  display: flex;
  gap: 8px;
  margin-top: 14px;
  flex-wrap: wrap;
}
.post-tags .tag {
  text-decoration: none;
}
.post-tags .tag:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.skeleton-lines {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 24px;
}

.state {
  text-align: center;
  padding: 80px 0;
}
.state h2 {
  margin-bottom: 12px;
}
.state p {
  color: var(--text-muted);
  margin-bottom: 24px;
}

.post-nav {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  max-width: var(--reading-width);
  margin: 40px 0 0;
  padding-top: 28px;
  border-top: 1px solid var(--rule);
}
.nav-link {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-decoration: none;
  color: inherit;
  max-width: 48%;
}
.nav-link.right {
  text-align: right;
  margin-left: auto;
}
.nav-label {
  font-size: 12px;
  color: var(--accent);
  font-family: var(--font-sans);
}
.nav-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
}

/* Markdown 正文 */
:deep(.markdown-body) {
  overflow-wrap: anywhere;
  color: var(--text-body);
}
:deep(.markdown-body h2),
:deep(.markdown-body h3) {
  color: var(--ink);
  margin: 1.6em 0 0.7em;
}
:deep(.markdown-body h2) {
  font-size: 1.45em;
  padding-bottom: 0.3em;
  border-bottom: 1px solid var(--border);
}
:deep(.markdown-body h3) {
  font-size: 1.2em;
}
:deep(.markdown-body p) {
  margin: 1.1em 0;
}
:deep(.code-block) {
  background: var(--code-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  margin: 1.4em 0;
}
:deep(.code-toolbar) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px 6px 18px;
  border-bottom: 1px solid var(--border);
  font: 12px var(--font-mono);
  text-transform: uppercase;
  color: var(--text-muted);
}
:deep(.copy-code) {
  padding: 7px;
  border-radius: 6px;
  font: 12px var(--font-sans);
  color: var(--text-body);
  background: transparent;
  border: 0;
}
:deep(.copy-code:hover),
:deep(.copy-code:disabled) {
  color: var(--accent);
  background: var(--accent-soft);
}
:deep(.markdown-body pre) {
  background: var(--code-bg);
  padding: 18px;
  overflow-x: auto;
  font-size: 0.9em;
  line-height: 1.75;
  tab-size: 2;
}
:deep(.markdown-body code) {
  font-family: var(--font-mono);
}
:deep(.markdown-body :not(pre) > code) {
  background: var(--accent-soft);
  color: var(--accent);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  font-size: 0.9em;
}
:deep(.markdown-body ul),
:deep(.markdown-body ol) {
  padding-left: 1.5em;
  margin: 1.1em 0;
}
:deep(.markdown-body blockquote) {
  border-left: 3px solid var(--accent);
  padding: 4px 0 4px 18px;
  margin: 1.2em 0;
  color: var(--text-muted);
  font-style: italic;
  font-family: var(--font-serif-cn);
}
:deep(.markdown-body a) {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 2px;
}
:deep(.markdown-body img) {
  border-radius: var(--radius-md);
  margin: 1.2em 0;
}
:deep(.markdown-body hr) {
  border: none;
  border-top: 1px solid var(--border);
  margin: 2em 0;
}

@media (max-width: 1024px) {
  .post-layout {
    flex-direction: column;
    gap: 8px;
    align-items: center;
  }
}
@media (max-width: 640px) {
  .post-meta {
    gap: 8px;
    font-size: 12px;
    flex-wrap: wrap;
  }
  .post-content {
    max-width: 100%;
  }
  .post-nav {
    flex-direction: column;
  }
  .post-nav .nav-link {
    max-width: 100%;
  }
  .post-tools,
  .font-chooser {
    gap: 0;
  }
  .font-chooser {
    padding-right: 4px;
  }
  .post-tools button {
    padding-inline: 7px;
    font-size: 13px;
  }
  .share span {
    position: absolute;
    top: calc(var(--nav-height) + 79px);
    right: 22px;
    z-index: 1;
    padding: 3px 8px;
    border-radius: 4px;
    color: var(--accent);
    background: var(--bg-surface);
  }
  .share[aria-label='复制链接'] span {
    display: none;
  }
  .post-nav .nav-link.right {
    text-align: left;
    margin-left: 0;
  }
}
</style>

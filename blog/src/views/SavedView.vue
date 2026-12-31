<script setup lang="ts">
import { computed } from 'vue'
import { posts } from '../lib/posts'
import {
  literaryWorks,
  literaryPath,
  literaryCollections,
} from '../lib/literature'
import { useSaved } from '../stores/saved'
import { useSeo } from '../composables/useSeo'
import SaveButton from '../components/SaveButton.vue'
import AppIcon from '../components/AppIcon.vue'

useSeo({
  title: '我的收藏 - 小满手记',
  description: '在这台设备上收藏的技术文章和诗词。',
})
const saved = useSaved()
const library = [
  ...posts.map((p) => ({
    path: '/blog/' + p.id,
    title: p.title,
    category: p.category,
    excerpt: p.summary,
    cover: p.cover || 'desk',
  })),
  ...literaryWorks.map((w) => ({
    path: literaryPath(w),
    title: w.title,
    category: literaryCollections[w.kind].title,
    excerpt: w.stanzas[0],
    cover: 'pavilion',
  })),
]
const items = computed(() =>
  saved.paths.flatMap((path) => library.filter((item) => item.path === path)),
)
</script>
<template>
  <div class="saved container">
    <header class="page-head">
      <span class="kicker">Bookmarks</span>
      <h1>我的收藏</h1>
      <p role="status">
        {{ items.length }} 篇 ·
        {{
          saved.temporary
            ? '浏览器存储不可用，收藏只在本次访问中有效'
            : '保存在当前浏览器中'
        }}
      </p>
    </header>
    <ul v-if="items.length">
      <li v-for="item in items" :key="item.path">
        <router-link :to="item.path">
          <img :src="'/images/' + item.cover + '.webp'" alt="" loading="lazy" />
          <div>
            <small>{{ item.category }}</small>
            <h2>{{ item.title }}</h2>
            <p>{{ item.excerpt }}</p>
          </div>
        </router-link>
        <SaveButton :title="item.title" :path="item.path" compact />
      </li>
    </ul>
    <div v-else class="empty">
      <AppIcon name="bookmark" :size="36" />
      <h2>还没有收藏</h2>
      <p>在文章或诗词旁点一下书签，就能在这里找到它。</p>
      <router-link class="btn btn-primary" to="/blog"
        >去读文章 <AppIcon
      /></router-link>
    </div>
  </div>
</template>
<style scoped>
.saved {
  max-width: 1060px;
  padding-top: calc(var(--nav-height) + 30px);
  padding-bottom: 90px;
}
p {
  font-size: 14px;
  color: var(--text-muted);
}
li,
li a {
  display: flex;
  align-items: center;
  gap: 24px;
  min-width: 0;
}
li {
  padding-block: 21px;
  border-bottom: 1px solid var(--border);
}
li a {
  flex: 1;
}
li img {
  width: 24%;
  border-radius: 10px;
  aspect-ratio: 2/1;
  object-fit: cover;
}
li div {
  min-width: 0;
}
li p {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
h2 {
  font-size: 20px;
  margin: 6px 0;
  letter-spacing: 0;
}
a:hover h2 {
  color: var(--accent);
}
.empty {
  padding: 42px 0;
  text-align: center;
  color: var(--accent);
}
.empty h2 {
  margin: 16px 0 8px;
}
.btn {
  margin-top: 28px;
}
@media (max-width: 640px) {
  li,
  li a {
    gap: 12px;
  }
  li img {
    aspect-ratio: 1;
  }
  li h2 {
    font-size: 16px;
  }
  li p {
    display: none;
  }
}
</style>

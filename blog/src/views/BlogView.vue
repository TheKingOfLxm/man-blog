<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useScrollReveal } from '../composables/useScrollReveal'
import { useSeo } from '../composables/useSeo'
import { posts } from '../lib/posts'
import PostCard from '../components/PostCard.vue'
import TagFilter from '../components/TagFilter.vue'
import AppIcon from '../components/AppIcon.vue'

const route = useRoute()
const router = useRouter()
const categories = ['全部', ...new Set(posts.map((p) => p.category))]
const tags = [...new Set(posts.flatMap((p) => p.tags))].sort()
const category = computed(() =>
  typeof route.query.cat === 'string' ? route.query.cat : '',
)
const tag = computed(() =>
  typeof route.query.tag === 'string' ? route.query.tag : '',
)
const showTags = ref(Boolean(tag.value))
watch(tag, (value) => {
  if (value) showTags.value = true
})
const filtered = computed(() =>
  posts.filter(
    (post) =>
      (!category.value || category.value === post.category) &&
      (!tag.value || post.tags.includes(tag.value)),
  ),
)
function selectCategory(cat: string) {
  router.push({ path: '/blog', query: cat === '全部' ? {} : { cat } })
}
function selectTag(value: string) {
  router.push({ path: '/blog', query: value ? { tag: value } : {} })
}
const root = ref<HTMLElement | null>(null)
const { refresh } = useScrollReveal(root)
watch(filtered, refresh, { flush: 'post' })
useSeo({
  title: '文章 - 小满手记',
  description: '记录 Vue、CSS、工程化等前端实践里的思考与避坑。',
})
</script>
<template>
  <div class="blog container" ref="root">
    <header class="page-head">
      <span class="kicker">Journal</span>
      <h1>文章</h1>
      <p>从一次表单重置到一套后台架构，记下开发里的问题和解法。</p>
    </header>
    <div class="filters">
      <div class="cat-tabs">
        <button
          v-for="cat in categories"
          :key="cat"
          class="cat-btn"
          :class="{ active: (category || '全部') === cat && !tag }"
          :aria-pressed="(category || '全部') === cat && !tag"
          @click="selectCategory(cat)"
        >
          {{ cat }}
        </button>
        <button
          class="toggle-tags"
          :aria-expanded="showTags"
          aria-controls="tags"
          @click="showTags = !showTags"
        >
          {{ tag ? '# ' + tag : '标签筛选' }}
          <AppIcon name="chevron" :size="15" />
        </button>
      </div>
      <TagFilter
        v-show="showTags"
        id="tags"
        :model-value="tag"
        :tags="tags"
        @update:model-value="selectTag"
      />
    </div>
    <div v-if="filtered.length" class="posts-grid">
      <PostCard v-for="post in filtered" :key="post.id" :post="post" />
    </div>
    <div v-else class="empty" role="status">
      <p>没有找到匹配的文章</p>
      <button class="btn btn-outline btn-sm" @click="selectCategory('全部')">
        清除筛选
      </button>
    </div>
  </div>
</template>
<style scoped>
.blog {
  padding-top: calc(var(--nav-height) + 24px);
  padding-bottom: 80px;
}
.page-head p {
  font-size: 15px;
  color: var(--text-muted);
}
.filters {
  display: grid;
  gap: 18px;
  margin-bottom: 28px;
}
.cat-tabs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
button {
  background: transparent;
  color: var(--text-body);
  border: none;
  font-size: 14px;
}
.cat-btn {
  border: 1px solid var(--border);
  padding: 6px 18px;
}
.toggle-tags {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-left: auto;
  padding: 6px 0;
}
.toggle-tags[aria-expanded='true'] svg {
  rotate: 180deg;
}
button:hover,
.toggle-tags[aria-expanded='true'] {
  color: var(--accent);
  border-color: var(--accent);
}
.posts-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 25px 22px;
}
.empty {
  text-align: center;
  padding: 60px 0;
  color: var(--text-muted);
}
.empty p {
  margin-bottom: 18px;
}
@media (max-width: 970px) {
  .posts-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 675px) {
  .posts-grid {
    grid-template-columns: 1fr;
  }
  .cat-tabs {
    gap: 7px;
  }
  .cat-btn {
    font-size: 13px;
    padding: 6px 12px;
  }
}
</style>

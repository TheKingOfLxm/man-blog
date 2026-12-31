import { createRouter, createWebHistory } from 'vue-router'
import { nextTick } from 'vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
      meta: { title: '小满手记 - 前端开发者' },
    },
    {
      path: '/blog',
      name: 'blog',
      component: () => import('../views/BlogView.vue'),
      meta: { title: '文章 - 小满手记' },
    },
    {
      path: '/blog/:id',
      name: 'blog-post',
      component: () => import('../views/BlogPostView.vue'),
      meta: { title: '文章 - 小满手记' },
    },
    {
      path: '/poems',
      name: 'poems',
      component: () => import('../views/LiteratureView.vue'),
      props: { kind: 'shi' },
      meta: { title: '诗 · 刘小满的原创诗词' },
    },
    {
      path: '/ci',
      name: 'ci',
      component: () => import('../views/LiteratureView.vue'),
      props: { kind: 'ci' },
      meta: { title: '词 · 刘小满的原创诗词' },
    },
    {
      path: '/poems/:id',
      name: 'poem-detail',
      component: () => import('../views/LiteraryReadView.vue'),
      props: (route) => ({ kind: 'shi', id: String(route.params.id) }),
      meta: { title: '诗 · 刘小满' },
    },
    {
      path: '/ci/:id',
      name: 'ci-detail',
      component: () => import('../views/LiteraryReadView.vue'),
      props: (route) => ({ kind: 'ci', id: String(route.params.id) }),
      meta: { title: '词 · 刘小满' },
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('../views/ProjectsView.vue'),
      meta: { title: '作品 - 小满手记' },
    },
    {
      path: '/saved',
      name: 'saved',
      component: () => import('../views/SavedView.vue'),
      meta: { title: '我的收藏 - 小满手记' },
    },
    {
      path: '/tags',
      name: 'tags',
      component: () => import('../views/TagsView.vue'),
      meta: { title: '标签索引 - 小满手记' },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: { title: '关于 - 小满手记' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: { title: '页面未找到 - 小满手记' },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return { ...savedPosition, behavior: 'instant' }
    if (
      to.path === from.path &&
      !to.hash &&
      !from.hash &&
      from.name &&
      to.fullPath !== from.fullPath
    )
      return false
    if (to.hash && to.name === 'projects') {
      const el = document.getElementById(to.hash.slice(1))
      if (el) return { el, top: 96, behavior: 'instant' }
    }
    // Article headings are created after their Markdown has loaded.
    if (to.hash && to.name === 'blog-post') {
      const el = document.getElementById(to.hash.slice(1))
      if (el && from.path === to.path) return { el, top: 102 }
    }
    return { top: 0, behavior: 'instant' }
  },
})

router.afterEach((to, from, failure) => {
  if (failure || (to.path === from.path && from.name)) return
  document.title = (to.meta.title as string) || '小满手记'
  if (from.name)
    nextTick(() => {
      document.getElementById('main-content')?.focus({ preventScroll: true })
    })
})

export default router

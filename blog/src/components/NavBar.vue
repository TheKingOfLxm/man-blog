<script setup lang="ts">
import { ref, watch } from 'vue'
import {
  useWindowScroll,
  useEventListener,
  useMediaQuery,
  onClickOutside,
} from '@vueuse/core'
import { useRoute } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'
import AppIcon from './AppIcon.vue'
import site from '../data/site.json'

const emit = defineEmits<{ search: [] }>()
const menuOpen = ref(false)
const poemsOpen = ref(false)
const nav = ref<HTMLElement>()
const menuButton = ref<HTMLButtonElement>()
const poemsButton = ref<HTMLButtonElement>()
const isMobile = useMediaQuery('(max-width: 800px)')
const { y } = useWindowScroll()
const route = useRoute()
const shortcut = /mac|iphone|ipad/i.test(navigator.platform)
  ? 'Cmd K'
  : 'Ctrl K'
const links = [
  { path: '/', label: '首页' },
  { path: '/blog', label: '文章' },
  { path: '/projects', label: '作品' },
]
const literature = [
  { path: '/poems', label: '诗集' },
  { path: '/ci', label: '词集' },
]
function openSearch() {
  close()
  emit('search')
}
function close() {
  menuOpen.value = false
  poemsOpen.value = false
}
watch([isMobile, () => route.fullPath], close)
onClickOutside(nav, close)
useEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') close()
  if (e.key !== 'Escape') return
  if (menuOpen.value) menuButton.value?.focus()
  if (poemsOpen.value) poemsButton.value?.focus()
  close()
})
function onFocusOut(e: FocusEvent) {
  if (!nav.value?.contains(e.relatedTarget as Node | null)) close()
}
</script>
<template>
  <nav
    ref="nav"
    class="navbar"
    :class="{ clear: route.name === 'home' && y < 20 && !menuOpen }"
    aria-label="主导航"
    @focusout="onFocusOut"
  >
    <div class="navbar-inner container">
      <router-link
        to="/"
        class="logo"
        aria-label="小满手记 · 首页"
        @click="close"
      >
        <img src="/favicon.svg?v=2" alt="" width="36" height="36" />小满手记
      </router-link>
      <div class="nav-links">
        <router-link
          v-for="link in links"
          :key="link.path"
          :to="link.path"
          class="nav-link"
          :class="{
            active:
              link.path === '/blog' &&
              (route.name === 'blog-post' || route.name === 'tags'),
          }"
          @click="close"
          >{{ link.label }}</router-link
        >
        <div class="poem-menu">
          <button
            ref="poemsButton"
            class="nav-link"
            :class="{
              active: literature.some((l) => route.path.startsWith(l.path)),
            }"
            :aria-expanded="poemsOpen"
            aria-controls="poetry-menu"
            @click="poemsOpen = !poemsOpen"
          >
            诗词 <AppIcon name="chevron" :size="14" />
          </button>
          <div v-if="poemsOpen" id="poetry-menu">
            <router-link
              v-for="link in literature"
              :key="link.path"
              :to="link.path"
              @click="close"
              >{{ link.label }} <AppIcon :size="15"
            /></router-link>
          </div>
        </div>
        <router-link class="nav-link" to="/about" @click="close"
          >关于</router-link
        >
      </div>
      <div class="nav-actions">
        <button
          class="search-btn"
          @click="openSearch"
          aria-label="站内搜索"
          aria-keyshortcuts="Control+k Meta+k"
        >
          <AppIcon name="search" :size="18" /><span>搜索</span
          ><kbd>{{ shortcut }}</kbd>
        </button>
        <router-link
          class="icon-link"
          to="/saved"
          aria-label="我的收藏"
          title="我的收藏"
          @click="close"
        >
          <AppIcon name="bookmark" :size="20" />
        </router-link>
        <ThemeToggle />
        <a
          class="icon-link github"
          :href="site.social.github"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          ><AppIcon name="github" :size="21"
        /></a>
        <button
          ref="menuButton"
          class="menu-toggle"
          @click="menuOpen = !menuOpen"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav"
          :aria-label="menuOpen ? '关闭菜单' : '打开菜单'"
        >
          <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="22" />
        </button>
      </div>
    </div>
    <div v-if="menuOpen" id="mobile-nav" class="mobile-menu">
      <router-link
        v-for="link in [
          ...links,
          ...literature,
          { path: '/about', label: '关于' },
        ]"
        :key="link.path"
        :to="link.path"
        @click="close"
      >
        {{ link.label }} <AppIcon />
      </router-link>
      <a
        :href="site.social.github"
        target="_blank"
        rel="noopener noreferrer"
        @click="close"
        >GitHub <AppIcon name="diagonal"
      /></a>
    </div>
  </nav>
</template>
<style scoped>
.navbar {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  height: var(--nav-height);
  background: color-mix(in srgb, var(--bg-page) 90%, transparent);
  backdrop-filter: blur(22px);
  border-bottom: 1px solid var(--border-soft);
  transition:
    background 0.25s,
    border-color 0.25s;
  color: var(--ink);
}
.clear {
  background: linear-gradient(#02091e77, transparent);
  backdrop-filter: none;
  border-color: transparent;
}
:global([data-theme='light'] .navbar.clear) {
  background: linear-gradient(#e6f5ffee, #e6f5ff75);
  border-color: transparent;
  backdrop-filter: blur(5px);
}
.navbar-inner,
.logo,
.nav-link,
.nav-links,
.nav-actions,
.search-btn {
  display: flex;
  align-items: center;
}
.navbar-inner {
  height: 100%;
  justify-content: space-between;
  gap: 20px;
}
.logo {
  gap: 10px;
  font-size: 22px;
  font-weight: 700;
  color: inherit;
  letter-spacing: 0.03em;
  white-space: nowrap;
}
.logo img {
  transition: transform 0.55s cubic-bezier(0.2, 0.8, 0.25, 1);
}
.logo:hover img {
  transform: perspective(120px) rotateY(-23deg) rotateX(12deg) translateY(-2px);
}
.nav-links {
  gap: clamp(25px, 3vw, 46px);
  margin-left: clamp(0px, 4vw, 64px);
}
button {
  border: 0;
  background: none;
  color: inherit;
}
.nav-link {
  position: relative;
  color: inherit;
  gap: 5px;
  font-size: 15px;
  font-weight: 500;
  padding: 10px 0;
  white-space: nowrap;
}
.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: calc(50% - 9px);
  width: 18px;
  height: 3px;
  border-radius: 2px;
  background: var(--accent);
  transform: scaleX(0);
  transition: transform 0.25s;
}
.nav-link.active,
.nav-link.router-link-exact-active,
.nav-link:hover,
.icon-link:hover,
.icon-link.router-link-active {
  color: var(--accent);
}
.nav-link.active::after,
.nav-link.router-link-exact-active::after {
  transform: scaleX(1);
}
.poem-menu {
  position: relative;
}
[aria-expanded='true'] svg {
  rotate: 180deg;
}
#poetry-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: -20px;
  width: 128px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg-surface);
  box-shadow: var(--shadow);
  padding: 5px;
}
#poetry-menu a,
.mobile-menu a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--ink);
  padding: 10px 14px;
  font-size: 14px;
  border-radius: 8px;
}
#poetry-menu a:hover,
.mobile-menu a:hover {
  background: var(--bg-surface-alt);
  color: var(--accent);
}
.nav-actions {
  gap: 4px;
}
.search-btn {
  gap: 9px;
  border-radius: 9px;
  padding: 0 10px 0 13px;
  border: 1px solid color-mix(in srgb, var(--ink) 18%, transparent);
  background: color-mix(in srgb, var(--bg-surface-alt) 55%, transparent);
  margin-right: 12px;
  height: 36px;
  font-size: 13px;
  color: var(--text-body);
  transition: border-color 0.2s;
}
.search-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}
kbd {
  font: 11px var(--font-mono);
  padding: 2px 4px;
  border: 1px solid color-mix(in srgb, currentColor 28%, transparent);
  border-radius: 4px;
  margin-left: 8px;
}
.icon-link,
.menu-toggle {
  display: grid;
  place-items: center;
  width: 38px;
  height: 40px;
  color: inherit;
}
.menu-toggle {
  display: none;
}
.mobile-menu {
  background: var(--bg-page);
  padding: 8px 16px 18px;
  max-height: calc(100dvh - var(--nav-height));
  overflow-y: auto;
  overscroll-behavior: contain;
  box-shadow: var(--shadow);
  border-bottom: 1px solid var(--border);
}
.mobile-menu a {
  padding: 13px;
  font-size: 16px;
}
@media (max-width: 1100px) {
  .nav-links {
    margin: 0;
    gap: 22px;
  }
  .search-btn {
    margin-right: 2px;
  }
  .search-btn span {
    display: none;
  }
  kbd {
    margin: 0;
  }
}
@media (max-width: 940px) {
  .search-btn {
    border: 0;
    background: none;
    padding: 0;
    justify-content: center;
    width: 36px;
    color: inherit;
  }
  kbd {
    display: none;
  }
  .nav-links {
    gap: 18px;
  }
  .nav-actions {
    gap: 0;
  }
}
@media (max-width: 800px) {
  .nav-links,
  .github {
    display: none;
  }
  .menu-toggle {
    display: grid;
  }
  .logo {
    font-size: 19px;
    gap: 7px;
  }
  .logo img {
    width: 31px;
    height: 31px;
  }
  .navbar-inner {
    gap: 0;
  }
}
@media (max-width: 370px) {
  .nav-actions > * {
    width: 32px;
  }
  .logo {
    font-size: 17px;
  }
}
</style>

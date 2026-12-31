<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useWindowScroll } from '@vueuse/core'
import { useCampfire } from './stores/campfire'
import AppIcon from './components/AppIcon.vue'
import NavBar from './components/NavBar.vue'
import BackToTop from './components/BackToTop.vue'
import SearchOverlay from './components/SearchOverlay.vue'
import SiteFooter from './components/SiteFooter.vue'
import PointerEffects from './components/PointerEffects.vue'

const fire = useCampfire()
const route = useRoute()
const { y } = useWindowScroll()
const searchOpen = ref(false)
</script>

<template>
  <a class="skip-link" href="#main-content">跳至正文</a>
  <NavBar @search="searchOpen = true" />
  <main id="main-content" tabindex="-1">
    <router-view v-slot="{ Component }">
      <transition name="page">
        <component :is="Component" />
      </transition>
    </router-view>
  </main>
  <SiteFooter />
  <BackToTop />
  <button
    v-if="fire.playing && (route.name !== 'home' || y > 310)"
    class="stop-audio"
    @click="fire.toggle"
    aria-label="暂停篝火声"
    title="暂停篝火声"
  >
    <AppIcon name="sound" />
  </button>
  <SearchOverlay v-model:open="searchOpen" />
  <PointerEffects :disabled="searchOpen" />
</template>
<style scoped>
.stop-audio {
  position: fixed;
  right: 28px;
  bottom: 82px;
  z-index: 90;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  border: 1px solid var(--border);
  color: var(--accent);
  background: var(--bg-surface);
  box-shadow: var(--shadow);
}
@media (max-width: 768px) {
  .stop-audio {
    right: 20px;
    bottom: 72px;
    width: 40px;
    height: 40px;
  }
}
</style>

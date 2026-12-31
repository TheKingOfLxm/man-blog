<script setup lang="ts">
import { useSeo } from '../composables/useSeo'
import { useRouter } from 'vue-router'
const router = useRouter()
useSeo({ title: '页面未找到 · 小满手记', description: '这里没有对应的页面。' })
</script>

<template>
  <div class="not-found container">
    <div class="nf-inner">
      <h1 class="code">404</h1>
      <p class="line">这条小路没有通往任何一篇手记。</p>
      <button class="btn btn-primary" @click="router.push('/')">
        回到首页
      </button>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: var(--nav-height);
}
.nf-inner {
  text-align: center;
  padding: 44px 28px;
}
.not-found {
  background:
    linear-gradient(90deg, #060f22ed, #060f2266),
    url('/images/aurora.webp') center / cover;
  max-width: none;
}
.code {
  font-family: var(--font-display);
  font-size: clamp(72px, 16vw, 140px);
  font-weight: 600;
  color: #f4f7ff;
  line-height: 1;
  margin-bottom: 16px;
}
.line {
  font-family: var(--font-serif-cn);
  color: #e1eaff;
  margin-bottom: 28px;
  font-size: 16px;
}
</style>

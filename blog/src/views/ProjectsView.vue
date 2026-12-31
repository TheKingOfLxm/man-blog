<script setup lang="ts">
import { ref, defineAsyncComponent } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import { useSeo } from '../composables/useSeo'
import projectsData from '../data/projects.json'
import ProjectCard from '../components/ProjectCard.vue'
import AppIcon from '../components/AppIcon.vue'
import type { Project } from '../types'

const HeroScene = defineAsyncComponent(
  () => import('../components/HeroScene.vue'),
)
const orbitOpen = ref(false)
const projects = projectsData as Project[]
const rootRef = ref<HTMLElement | null>(null)
useScrollReveal(rootRef)
useSeo({
  title: '作品 - 小满手记',
  description:
    '刘小满的 GitHub 项目精选：古代科技可视化、校园商会管理系统、即我与个人博客。',
})
</script>

<template>
  <div class="projects container" ref="rootRef">
    <header class="page-head reveal">
      <span class="kicker">Selected works</span>
      <h1>作品</h1>
      <div class="head-bottom">
        <p class="subtitle">
          这里放了 {{ projects.length }} 个开源项目和一个可以上手玩的三维实验。
        </p>
        <a
          class="github-link"
          href="https://github.com/TheKingOfLxm?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
        >
          <AppIcon name="github" :size="16" /> 全部 GitHub 仓库
          <AppIcon name="diagonal" :size="14" />
        </a>
      </div>
    </header>
    <section class="orbit reveal" aria-label="交互实验">
      <button
        class="orbit-toggle"
        :aria-expanded="orbitOpen"
        @click="orbitOpen = !orbitOpen"
      >
        <span><AppIcon name="orbit" :size="27" /></span> 悬浮星核
        <small>Three.js</small>
        <strong>{{ orbitOpen ? '收起' : '体验互动' }}</strong>
        <AppIcon :name="orbitOpen ? 'close' : 'chevron'" />
      </button>
      <HeroScene v-if="orbitOpen" />
    </section>
    <div class="collection-meta reveal">
      <span>{{ String(projects.length).padStart(2, '0') }} / GITHUB 精选</span>
    </div>
    <div class="grid">
      <ProjectCard
        v-for="project in projects"
        :key="project.id"
        :id="project.id"
        :project="project"
      />
    </div>
  </div>
</template>

<style scoped>
.orbit {
  margin-bottom: 36px;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}
.orbit-toggle {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  font-weight: 600;
  padding: 12px 22px;
  border: 0;
  background: none;
  color: var(--ink);
}
.orbit-toggle span {
  color: var(--accent);
  display: flex;
}
.orbit-toggle small {
  font: 12px var(--font-mono);
  color: var(--text-muted);
}
.orbit-toggle strong {
  font-size: 13px;
  font-weight: 500;
  margin-left: auto;
  color: var(--accent);
}
@media (max-width: 420px) {
  .orbit-toggle small {
    display: none;
  }
}
.projects {
  padding-top: calc(var(--nav-height) + 40px);
  padding-bottom: 80px;
}
.page-head {
  text-align: center;
  margin-bottom: 44px;
}
.page-head h1 {
  font-size: clamp(28px, 5vw, 40px);
  margin: 10px 0 6px;
}
.subtitle {
  color: var(--text-muted);
  font-size: 15px;
}
.head-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 24px;
}
.github-link {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: var(--text-body);
  font-size: 12px;
}
.github-link:hover {
  color: var(--accent);
}
.collection-meta {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 22px;
  color: var(--text-muted);
  font: 10px var(--font-mono);
}
.grid :deep(.project-motion:target .project-card) {
  border-color: var(--accent);
}
.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
}
@media (max-width: 720px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>

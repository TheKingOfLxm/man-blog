<script setup lang="ts">
import '@fontsource/press-start-2p/latin-400.css'
import { useSeo } from '../composables/useSeo'
import { posts } from '../lib/posts'
import projectsData from '../data/projects.json'
import site from '../data/site.json'
import PostCard from '../components/PostCard.vue'
import ProjectCard from '../components/ProjectCard.vue'
import AppIcon from '../components/AppIcon.vue'
import CampScene from '../components/CampScene.vue'
import SectionHeading from '../components/SectionHeading.vue'
import LiteraryShelf from '../components/LiteraryShelf.vue'
import type { Project } from '../types'

const projects = (projectsData as Project[]).slice(0, 2)
useSeo({
  title: '小满手记 · 刘小满的技术随笔与诗词',
  description:
    '刘小满的个人博客，写前端开发中的实践与思考，也收集独立作品、原创诗词和生活随笔。',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: '小满手记',
    author: { '@type': 'Person', name: site.author },
  },
})
</script>
<template>
  <div class="home">
    <section class="hero" data-pointer-surface aria-labelledby="hero-title">
      <CampScene />
      <div class="hero-content container">
        <div class="intro">
          <p class="hello">
            <svg viewBox="0 0 20 16" aria-hidden="true">
              <path
                d="m1 2 6 6-6 6M9 14h10"
                stroke="currentColor"
                fill="none"
                stroke-width="2.5"
              />
            </svg>
            LIU XIAOMAN
          </p>
          <h1 id="hero-title">
            你好<i>，</i>我是<span
              >小满<svg viewBox="0 0 205 19" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M0 16C36 6 132-7 194 6l10 4C156 3 69 8 10 18l8-3z"
                /></svg
            ></span>
          </h1>
          <p class="description">
            一名前端开发者，偶尔也填词。<br />在这里聊聊 Vue 和
            CSS，也写写江南的雨。
          </p>
          <div class="hero-actions">
            <router-link to="/blog" class="btn btn-primary"
              ><AppIcon name="book" :size="19" />阅读文章</router-link
            >
            <router-link to="/projects" class="btn btn-outline"
              ><AppIcon name="folder" :size="19" />我的作品</router-link
            >
          </div>
        </div>
      </div>
    </section>
    <div class="container">
      <section id="journal" aria-labelledby="journal-title">
        <SectionHeading
          id="journal-title"
          title="最新文章"
          icon="book"
          to="/blog"
          more="全部文章"
        />
        <div class="recent-grid">
          <PostCard
            v-for="post in posts.slice(0, 3)"
            :key="post.id"
            :post="post"
          />
        </div>
      </section>
      <section aria-labelledby="projects-title">
        <SectionHeading
          id="projects-title"
          title="精选作品"
          icon="folder"
          to="/projects"
          more="全部作品"
        />
        <div class="projects-grid">
          <ProjectCard
            v-for="project in projects"
            :key="project.id"
            :project="project"
          />
        </div>
      </section>
      <LiteraryShelf />
    </div>
  </div>
</template>
<style scoped>
.home {
  padding-bottom: 76px;
}
.hero {
  --sky: #000d2a;
  position: relative;
  display: flex;
  align-items: center;
  min-height: clamp(520px, 40.5vw, 760px);
  padding: calc(var(--nav-height) + 32px) 0 56px;
  background: var(--sky);
  overflow: clip;
}
:global([data-theme='light'] .hero) {
  --sky: #d4efff;
}
.hero-content {
  position: relative;
  pointer-events: none;
}
.intro {
  width: fit-content;
  pointer-events: auto;
}
.hello {
  display: flex;
  align-items: center;
  gap: 8px;
  font: clamp(10px, 0.78vw, 12px)/1.5 var(--font-pixel);
  letter-spacing: 0.04em;
  color: var(--accent);
}
.hello svg {
  width: 1.45em;
}
h1 {
  display: flex;
  align-items: center;
  font-size: clamp(50px, 4.6vw, 80px);
  font-weight: 700;
  line-height: 1.28;
  letter-spacing: 0.005em;
  margin: 14px 0 25px;
  color: var(--ink);
  white-space: nowrap;
}
h1 i {
  font-style: normal;
  margin-right: -0.26em;
}
h1 span {
  position: relative;
  display: inline-block;
  font:
    400 1.45em/1 'Xiaoman Brush',
    var(--font-literary);
  letter-spacing: -0.075em;
  color: var(--accent);
  margin-left: 0.04em;
  rotate: -5deg;
}
h1 span svg {
  position: absolute;
  bottom: -0.12em;
  left: 3%;
  width: 104%;
  opacity: 0.86;
}
.description {
  color: var(--text-body);
  font-size: clamp(16px, 1.23vw, 21px);
  line-height: 1.95;
  letter-spacing: 0.035em;
}
.hero-actions {
  margin-top: 32px;
  display: flex;
  gap: 16px;
}
.btn {
  min-height: 48px;
  transition:
    translate 0.25s,
    background 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}
.btn:hover {
  translate: 0 -3px;
}
.btn svg {
  transition: transform 0.4s;
}
.btn:hover svg {
  transform: perspective(80px) rotateY(-24deg) rotateX(16deg) scale(1.12);
}
.btn:active {
  translate: 0 1px;
}
.btn-primary {
  background: linear-gradient(110deg, #ffd28b, #ffac4a);
  color: #241506;
  border-color: #ffbc60;
  box-shadow:
    inset 0 1px 0 #ffffff55,
    0 3px 0 #9a4e1c,
    0 8px 26px #ffaf411b;
}
.btn-primary:hover {
  background: #ffd18b;
  box-shadow: 0 6px 24px #ffaf4133;
}
.btn-outline {
  border-color: color-mix(in srgb, var(--ink) 32%, transparent);
  background: color-mix(in srgb, var(--bg-surface-alt) 48%, transparent);
  backdrop-filter: blur(10px);
}
.btn-outline:hover {
  border-color: var(--accent);
}
#journal .section-label {
  margin-top: 36px;
}
.recent-grid,
.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}
.projects-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
@media (prefers-reduced-motion: no-preference) {
  h1 span svg {
    animation: ink 0.65s 0.32s both;
  }
  @keyframes ink {
    from {
      clip-path: inset(0 100% 0 0);
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }
  .intro > * {
    animation: appear 0.6s backwards;
  }
  h1 {
    animation-delay: 0.05s;
  }
  .intro .description {
    animation-delay: 0.1s;
  }
  .intro .hero-actions {
    animation-delay: 0.15s;
  }
}
@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}
@media (max-width: 1100px) {
  .hero {
    min-height: 480px;
  }
  .description {
    font-size: 15px;
  }
  .recent-grid,
  .projects-grid {
    gap: 16px;
  }
}
@media (max-width: 920px) {
  .hero {
    min-height: 430px;
    padding-bottom: 40px;
  }
  h1 {
    font-size: 5.3vw;
    margin: 15px 0;
  }
  .description {
    font-size: 14px;
    letter-spacing: 0;
  }
  .hero-actions {
    margin-top: 22px;
  }
  .btn {
    font-size: 14px;
    min-height: 44px;
    padding: 9px 17px;
  }
}
@media (max-width: 760px) {
  .hero {
    min-height: 0;
    padding-top: calc(var(--nav-height) + 32px);
    padding-bottom: max(54vw, 246px);
  }
  .intro {
    margin-inline: auto;
    text-align: center;
  }
  .hello,
  .hero-actions {
    justify-content: center;
  }
  h1 {
    justify-content: center;
    font-size: clamp(32px, 9.8vw, 55px);
    margin: 13px 0 20px;
  }
  .description {
    font-size: clamp(13px, 3.65vw, 16px);
  }
  .hero-actions {
    gap: 12px;
  }
  .recent-grid,
  .projects-grid {
    grid-template-columns: 1fr;
    gap: 22px;
  }
  #journal .section-label {
    margin: 24px 0 17px;
  }
  .home {
    padding-bottom: 54px;
  }
}
@media (max-width: 370px) {
  .description {
    font-size: 12px;
  }
  .hero-actions .btn {
    padding-inline: 12px;
  }
}
</style>

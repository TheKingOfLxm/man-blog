<script setup lang="ts">
import { useSeo } from '../composables/useSeo'
import site from '../data/site.json'
import AppIcon from '../components/AppIcon.vue'
useSeo({
  title: '关于刘小满 · 小满手记',
  description: '从中南民族大学的第一堂 Web 课，到这个写技术和诗词的小站。',
})
</script>
<template>
  <div class="about container">
    <article>
      <span class="kicker">About</span>
      <h1>你好，我是刘小满。</h1>
      <p>
        大二在中南民族大学上第一堂 Web 课，回去翻着
        MDN，给自己写了一个主页。样子实在不怎么样，可是改一行代码，刷新一下就能看见变化。这件事到现在我还觉得好玩。
      </p>
      <p>
        后来我用 Vue
        做了第一个待办应用，接着写管理系统、试着做三维展览。一路上有些问题很小，一个
        <router-link to="/blog/element-ui-resetfields-guide"
          >resetFields()</router-link
        >
        就够写一篇。还有些问题反复遇到，索性整理成了<router-link
          to="/blog/admin-scaffold-methodology"
          >一套搭后台的办法</router-link
        >。
      </p>
      <p>
        代码之外，我也写诗、填词。在武汉读书时见过的江水、楼台，后来都进了<router-link
          to="/ci/basheng-ganzhou-huanghelou"
          >《八声甘州》</router-link
        >。
      </p>
      <router-link class="journey" to="/blog/frontend-journey"
        >读读我的两年前端学习回顾 <AppIcon
      /></router-link>
      <div class="topics">
        <router-link
          v-for="topic in site.topics"
          :key="topic"
          :to="{
            path: '/blog',
            query: topic === 'Vue 3' ? { tag: topic } : { cat: topic },
          }"
          ># {{ topic }}</router-link
        >
      </div>
    </article>
    <aside data-pointer-surface>
      <div class="print pointer-tilt">
        <img
          src="/images/desk.webp"
          alt="窗边的电脑、书本和熟睡的猫"
          width="800"
          height="394"
        />
        <blockquote>
          东风入夜来，淡月映楼台。<router-link to="/poems/chunye"
            >《春夜》<AppIcon name="diagonal" :size="16"
          /></router-link>
        </blockquote>
        <span class="pointer-shine" aria-hidden="true"></span>
      </div>
      <a :href="site.social.github" target="_blank" rel="noopener noreferrer"
        ><AppIcon name="github" />TheKingOfLxm
        <AppIcon name="diagonal" :size="16"
      /></a>
      <a :href="'mailto:' + site.social.email"
        ><AppIcon name="mail" />{{ site.social.email }}
        <AppIcon name="diagonal" :size="16"
      /></a>
    </aside>
  </div>
</template>
<style scoped>
.about {
  padding-top: calc(var(--nav-height) + clamp(42px, 7vw, 106px));
  padding-bottom: 100px;
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  align-items: start;
  gap: 8%;
}
h1 {
  margin: 12px 0 28px;
  font-size: clamp(28px, 3.5vw, 50px);
}
p {
  font-size: 16px;
  line-height: 2.15;
  margin-bottom: 22px;
}
.journey,
.topics,
aside a {
  display: flex;
  align-items: center;
  gap: 12px;
}
.journey {
  margin-top: 32px;
  font-weight: 500;
}
.topics {
  margin-top: 32px;
  gap: 18px;
  flex-wrap: wrap;
}
.topics a {
  font-size: 14px;
  color: var(--text-muted);
}
.topics a:hover {
  color: var(--accent);
}
.print {
  position: relative;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  padding: 14px;
  border-radius: 12px;
  box-shadow: var(--shadow);
  margin-bottom: 32px;
}
img {
  height: auto;
  border-radius: 6px;
}
blockquote {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 22px 8px 8px;
  gap: 10px;
  font: 16px/1.8 var(--font-literary);
  color: var(--ink);
}
blockquote a {
  font-size: 14px;
  gap: 6px;
}
aside > a {
  padding: 16px 0;
  border-bottom: 1px solid var(--border);
  font-size: 15px;
  color: var(--text-body);
}
aside > a:hover {
  color: var(--accent);
}
aside > a svg:last-child {
  margin-left: auto;
}
@media (max-width: 780px) {
  .about {
    grid-template-columns: 1fr;
    gap: 36px;
    max-width: 620px;
    padding-bottom: 50px;
  }
  p {
    font-size: 15px;
  }
}
</style>

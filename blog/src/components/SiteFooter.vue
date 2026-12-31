<script setup lang="ts">
import site from '../data/site.json'
import AppIcon from './AppIcon.vue'
</script>
<template>
  <footer class="container">
    <div class="footer-row">
      <router-link to="/" class="wordmark"
        ><img
          src="/favicon.svg?v=2"
          width="31"
          height="30"
          alt=""
        />小满手记</router-link
      >
      <span>© {{ new Date().getFullYear() }} {{ site.author }}</span>
      <router-link to="/tags" class="tags">标签索引</router-link>
      <a
        :href="site.social.github"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        ><AppIcon name="github" :size="20"
      /></a>
      <a :href="'mailto:' + site.social.email" aria-label="发送邮件"
        ><AppIcon name="mail" :size="20"
      /></a>
    </div>
  </footer>
</template>
<style scoped>
.footer-row {
  border-top: 1px solid var(--border);
  padding: 30px 0 42px;
  display: flex;
  align-items: center;
  gap: 24px;
  color: var(--text-muted);
  font-size: 13px;
}
a {
  display: flex;
  align-items: center;
  color: inherit;
  gap: 9px;
}
a:hover {
  color: var(--accent);
}
.wordmark {
  font-weight: 600;
  font-size: 17px;
  color: var(--ink);
}
.tags {
  margin-left: auto;
}
@media (max-width: 560px) {
  .footer-row {
    gap: 16px;
    flex-wrap: wrap;
    padding-block: 24px;
  }
  span {
    order: 2;
    flex-basis: 100%;
    font-size: 12px;
  }
  .wordmark {
    font-size: 15px;
    gap: 5px;
  }
}
</style>

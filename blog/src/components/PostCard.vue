<script setup lang="ts">
import type { Post } from '../types'
import AppIcon from './AppIcon.vue'
import SaveButton from './SaveButton.vue'
defineProps<{ post: Post }>()
</script>
<template>
  <div class="card-frame reveal" data-pointer-surface>
    <article class="post-card">
      <span class="pointer-shine" aria-hidden="true"></span>
      <router-link
        :to="'/blog/' + post.id"
        class="story"
        data-cursor-label="阅读"
      >
        <div class="art">
          <div class="cover">
            <img
              :src="'/images/' + (post.cover || 'desk') + '.webp'"
              loading="lazy"
              width="800"
              height="394"
              alt=""
            />
          </div>
          <span class="category">{{ post.category }}</span>
        </div>
        <h3>{{ post.title }}</h3>
        <p>{{ post.summary }}</p>
      </router-link>
      <div class="post-bottom">
        <time :datetime="post.date"
          ><AppIcon name="calendar" :size="14" />{{
            post.date.replaceAll('-', '.')
          }}</time
        >
        <span
          ><AppIcon name="clock" :size="14" />{{
            post.readingTime || 1
          }}
          分钟阅读</span
        >
        <SaveButton :path="'/blog/' + post.id" :title="post.title" compact />
      </div>
    </article>
  </div>
</template>
<style scoped>
.post-card {
  --inset: 22px;
  display: flex;
  flex-direction: column;
  min-width: 0;
  position: relative;
  background: var(--bg-surface);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-soft);
  height: 100%;
  transform-style: preserve-3d;
  transition:
    border-color 0.3s,
    transform 0.45s cubic-bezier(0.18, 0.85, 0.27, 1),
    box-shadow 0.45s;
}
.card-frame {
  min-width: 0;
  perspective: 1200px;
}
.story {
  transform-style: preserve-3d;
  position: relative;
  border-radius: inherit;
  flex: 1;
  color: inherit;
  display: block;
  padding-bottom: 8px;
}
.story:focus-visible {
  outline-offset: -3px;
}
.post-card:hover,
.post-card:focus-within {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--border));
}
.art {
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.45s cubic-bezier(0.18, 0.85, 0.27, 1);
}
.cover {
  border-radius: var(--radius-md) var(--radius-md) 0 0;
  position: relative;
  overflow: hidden;
  aspect-ratio: 2/1;
  background: var(--bg-surface-alt);
}
.cover img {
  object-fit: cover;
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
}
.category {
  transition:
    transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1),
    box-shadow 0.3s;
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .card-frame[data-pointer-active] .post-card {
    transform: translateY(-3px);
    box-shadow:
      0 16px 40px #03081828,
      0 4px 0 var(--border),
      inset 0 0 0 1px var(--border);
  }
  .card-frame[data-pointer-active] .art {
    transform: translateZ(10px) rotateX(var(--pointer-rx))
      rotateY(var(--pointer-ry));
  }
  .card-frame[data-pointer-active] .category {
    transform: translateZ(36px) translate(3px, 2px);
    box-shadow: 0 8px 15px #03081863;
  }
  .card-frame[data-pointer-active] img {
    transform: scale(1.06);
  }
  .cover::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(
      112deg,
      transparent 25%,
      #fff1 39%,
      #fff4 45%,
      #fff1 51%,
      transparent 65%
    );
    mix-blend-mode: screen;
    transform: translateX(-110%);
  }
  .story:hover .cover::after {
    transform: translateX(110%);
    transition: transform 1s cubic-bezier(0.2, 0.6, 0.2, 1);
  }
}
.category {
  position: absolute;
  top: 15px;
  left: 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 11px;
  font-size: 12px;
  line-height: 1.65;
  letter-spacing: 0.025em;
  border: 1px solid #ffffff35;
  border-radius: 7px;
  color: #fff;
  background: #071126bf;
  backdrop-filter: blur(12px);
}
h3 {
  font-size: clamp(18px, 1.38vw, 21px);
  font-weight: 600;
  line-height: 1.55;
  letter-spacing: 0;
  text-wrap: pretty;
  margin: 18px var(--inset) 9px;
  transition: color 0.2s;
}
.story:hover h3 {
  color: var(--accent);
}
p {
  margin-inline: var(--inset);
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.85;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.post-bottom,
.post-bottom > :is(time, span) {
  display: flex;
  align-items: center;
  gap: 6px;
}
.post-bottom {
  gap: 16px;
  flex-wrap: wrap;
  margin: 5px calc(var(--inset) - 9px) 12px var(--inset);
  font-size: 12px;
  color: var(--text-muted);
}
.save-btn {
  margin-left: auto;
}
@media (min-width: 761px) and (max-width: 1050px) {
  .post-card {
    --inset: 15px;
  }
  .post-bottom {
    gap: 7px;
    font-size: 11px;
  }
  .post-bottom > span svg {
    display: none;
  }
}
@media (max-width: 420px) {
  .post-card {
    --inset: 17px;
  }
  .post-bottom {
    gap: 10px;
  }
}
</style>

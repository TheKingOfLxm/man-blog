<script setup lang="ts">
import { ref } from 'vue'
import { useElementVisibility } from '@vueuse/core'
import { useThemeStore } from '../stores/theme'
import { useCampfire } from '../stores/campfire'
import AppIcon from './AppIcon.vue'

const theme = useThemeStore()
const fire = useCampfire()
const landscape = ref<HTMLElement>()
const visible = useElementVisibility(landscape)
const gallery = ref<HTMLDialogElement>()
const sparks = [
  [40, 78, -80],
  [51, 87, 12],
  [57, 71, 66],
  [45, 90, 120],
  [54, 81, -38],
  [65, 75, 65],
  [72, 87, 114],
  [80, 91, 30],
  [37, 94, 52],
  [63, 91, -95],
  [70, 76, 30],
  [59, 89, 92],
  [90, 71, 48],
  [93, 83, 90],
  [55, 96, 24],
]
const stars = [
  [18, 21],
  [38, 33],
  [47, 11],
  [53, 23],
  [59, 13],
  [68, 8],
  [74, 20],
  [41, 45],
  [31, 9],
  [12, 9],
  [26, 63],
]
</script>
<template>
  <div
    ref="landscape"
    class="landscape"
    :class="{ paused: !visible }"
    aria-hidden="true"
  >
    <img
      :src="theme.isDark ? '/images/camp.webp' : '/images/dawn.webp'"
      fetchpriority="high"
      alt=""
      width="2048"
      height="768"
    />
    <template v-if="theme.isDark">
      <i
        v-for="([x, y], i) in stars"
        :key="i"
        class="star"
        :style="{ left: x + '%', top: y + '%', animationDelay: i * -1.7 + 's' }"
      ></i>
      <i class="meteor"></i>
      <div class="spark-field">
        <span
          v-for="([x, y, z], i) in sparks"
          :key="i"
          :style="{
            left: x + '%',
            top: y + '%',
            transform: 'translateZ(' + z + 'px)',
          }"
        >
          <i
            :style="{
              animationDelay: i * -1.47 + 's',
              animationDuration: 5 + (i % 5) + 's',
            }"
          ></i>
        </span>
      </div>
      <div class="constellation">
        <svg viewBox="0 0 220 90" fill="none">
          <path
            d="M9 18 45 22 72 41 105 51 132 80 187 66 206 21 105 51"
            stroke="currentColor"
            stroke-width=".85"
          />
          <circle
            v-for="([cx, cy], i) in [
              [9, 18],
              [45, 22],
              [72, 41],
              [105, 51],
              [132, 80],
              [187, 66],
              [206, 21],
            ]"
            :key="i"
            :cx="cx"
            :cy="cy"
            :r="i % 3 ? 1.8 : 2.7"
            fill="#fff"
          />
        </svg>
      </div>
    </template>
    <div class="fire">
      <i
        v-for="n in 9"
        :key="n"
        :style="{
          '--dx': (n % 2 ? -2 : 3) * n + 'px',
          animationDelay: n * -0.71 + 's',
        }"
      ></i>
    </div>
  </div>
  <div class="scene-tools container">
    <button class="sound" :aria-pressed="fire.playing" @click="fire.toggle">
      <AppIcon :name="fire.playing ? 'sound' : 'muted'" :size="16" />
      {{ fire.failed ? '重试播放' : '篝火声' }}
      <span class="wave" v-if="fire.playing" aria-hidden="true"
        ><i></i><i></i><i></i><i></i
      ></span>
    </button>
    <button
      title="欣赏全景"
      aria-label="欣赏全景"
      @click="gallery?.showModal()"
    >
      <AppIcon name="expand" :size="16" />
    </button>
  </div>
  <dialog ref="gallery" aria-label="湖畔全景" @click.self="gallery?.close()">
    <img
      :src="theme.isDark ? '/images/camp.webp' : '/images/dawn.webp'"
      alt="雪山脚下，小木屋旁，旅人坐在湖畔的篝火边。"
    />
    <form method="dialog">
      <button autofocus aria-label="关闭全景">
        <AppIcon name="close" :size="22" />
      </button>
    </form>
  </dialog>
</template>
<style scoped>
.landscape {
  position: absolute;
  left: 50%;
  bottom: 0;
  height: 100%;
  width: max(100%, 1250px);
  transform: translateX(-50%);
  pointer-events: none;
}
.landscape.paused * {
  animation-play-state: paused;
}
.landscape img {
  width: 100%;
  height: 100%;
}
.landscape::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, var(--bg-page), transparent 10%);
}
.spark-field,
.constellation {
  position: absolute;
  pointer-events: none;
  transform-style: preserve-3d;
  transition: transform 1.2s cubic-bezier(0.18, 0.9, 0.35, 1);
}
.spark-field {
  inset: 0;
  perspective: 800px;
  perspective-origin: 60% 80%;
  transform: perspective(1000px) rotateX(calc(var(--pointer-rx, 0deg) * -1))
    rotateY(calc(var(--pointer-ry, 0deg) * -1));
}
.spark-field span {
  position: absolute;
}
.spark-field i {
  display: block;
  width: 3px;
  height: 3px;
  background: #ffeda4;
  box-shadow:
    0 0 6px 1px #ffaf44,
    0 0 15px 4px #ff8f1077;
  animation: drift 6s ease-in-out infinite;
}
@keyframes drift {
  0%,
  100% {
    opacity: 0;
    transform: translate(0, 12px);
  }
  28% {
    opacity: 0.88;
    transform: translate(13px, -3px);
  }
  73% {
    opacity: 0.42;
    transform: translate(-9px, -19px);
  }
  95% {
    opacity: 0;
    transform: translate(4px, -25px);
  }
}
.constellation {
  width: 13%;
  left: 29%;
  top: 17%;
  transform: perspective(700px) rotateY(calc(var(--pointer-ry, 0deg) * 4))
    rotateX(calc(var(--pointer-rx, 0deg) * 3));
}
.constellation svg {
  width: 100%;
  color: #a4c4ff80;
  opacity: 0.57;
  transform: translateZ(38px);
  filter: drop-shadow(0 0 4px #4e99ff);
}
.star,
.meteor,
.fire,
.fire i {
  position: absolute;
}
.star {
  width: 3px;
  height: 3px;
  background: #fff;
  box-shadow: 0 0 5px 1px #77c3ff;
  animation: twinkle 4s infinite;
}
.meteor {
  width: 90px;
  height: 2px;
  left: 55%;
  top: 12%;
  background: linear-gradient(90deg, #fff, transparent);
  rotate: -32deg;
  opacity: 0;
  animation: shoot 10s 1s infinite;
}
.fire {
  left: 60%;
  top: 79%;
  width: 3.5%;
  aspect-ratio: 1;
  translate: -50% -50%;
  background: radial-gradient(#ff9b4899, transparent 70%);
  mix-blend-mode: screen;
  animation: glow 0.6s steps(3) infinite alternate;
}
.fire i {
  top: 50%;
  left: 48%;
  width: 3px;
  height: 3px;
  background: #ffd059;
  box-shadow: 0 0 4px #ff8520;
  animation: rise 3.2s steps(23) infinite;
}
@keyframes twinkle {
  0%,
  55%,
  100% {
    opacity: 0;
  }
  68% {
    opacity: 0.8;
  }
}
@keyframes shoot {
  0% {
    opacity: 0;
    transform: translateX(40px);
  }
  4% {
    opacity: 0.8;
  }
  11%,
  100% {
    opacity: 0;
    transform: translateX(-265px);
  }
}
@keyframes glow {
  to {
    opacity: 0.55;
  }
}
@keyframes rise {
  0% {
    opacity: 0;
  }
  30% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate(var(--dx), -64px);
  }
}
.scene-tools {
  position: absolute;
  left: 50%;
  translate: -50% 0;
  bottom: 24px;
  display: flex;
  justify-content: flex-end;
  gap: 9px;
  pointer-events: none;
}
button {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #071328a8;
  color: #f6f8ff;
  border: 1px solid #ffffff45;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  backdrop-filter: blur(10px);
  transition:
    background 0.2s,
    color 0.2s;
}
button:hover,
button[aria-pressed='true'] {
  color: #ffca7e;
  background: #121a2c;
}
.sound {
  width: auto;
  padding: 0 13px;
  border-radius: 24px;
  font-size: 12px;
}
.wave {
  display: flex;
  align-items: center;
  gap: 2px;
}
.wave i {
  width: 2px;
  height: 12px;
  background: currentColor;
  animation: wave 0.6s infinite alternate;
}
.wave i:nth-child(even) {
  animation-delay: -0.4s;
}
.wave i:last-child {
  animation-delay: -0.2s;
}
@keyframes wave {
  to {
    transform: scaleY(0.3);
  }
}
dialog {
  position: fixed;
  inset: 0;
  background: #020917;
  height: 100dvh;
  width: 100vw;
  max-height: none;
  max-width: none;
  border: none;
}
dialog img {
  height: 100%;
  width: 100%;
  object-fit: contain;
  pointer-events: none;
}
dialog button {
  position: absolute;
  right: 24px;
  top: 24px;
  width: 44px;
  height: 44px;
}
:global(body:has(dialog[open])) {
  overflow: hidden;
}
@media (max-width: 1100px) {
  .landscape {
    width: 118%;
    left: 45%;
  }
  .landscape::after {
    background:
      linear-gradient(to top, var(--bg-page), transparent 10%),
      linear-gradient(to right, var(--bg-page) 10%, transparent 60%);
  }
}
@media (max-width: 760px) {
  .constellation {
    display: none;
  }
  .landscape {
    width: max(164%, 720px);
    height: auto;
    aspect-ratio: 8/3;
    left: auto;
    right: -3%;
    transform: none;
  }
  .landscape::after {
    background: linear-gradient(
      to bottom,
      var(--sky),
      transparent 22%,
      transparent 83%,
      var(--bg-page)
    );
  }
  .scene-tools {
    bottom: 14px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fire,
  .meteor,
  .star,
  .spark-field {
    display: none;
  }
}
</style>

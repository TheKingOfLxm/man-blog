<script setup lang="ts">
import type { Project } from '../types'
import AppIcon from './AppIcon.vue'
defineProps<{ project: Project }>()
</script>
<template>
  <div aria-hidden="true" class="artwork" :class="project.cover">
    <div class="stage">
      <template v-if="project.cover === 'science'">
        <div class="instrument">
          <div class="gimbal outer"></div>
          <div class="gimbal equator"></div>
          <div class="gimbal meridian"></div>
          <div class="spindle"></div>
          <div class="planet"></div>
          <div class="orbit"><i></i></div>
        </div>
      </template>
      <div v-else-if="project.cover === 'commerce'" class="stack">
        <div class="panel base"><div class="grid"></div></div>
        <div class="panel middle"><i v-for="n in 7" :key="n"></i></div>
        <div class="panel face">
          <div class="modules"><i v-for="n in 4" :key="n"></i></div>
          <div class="graph">
            <i
              v-for="height in [27, 48, 36, 62, 54, 78, 68, 96]"
              :key="height"
              :style="{ height: height + '%' }"
            ></i>
          </div>
        </div>
      </div>
      <div v-else-if="project.cover === 'jiwo'" class="planner">
        <div class="page cover"></div>
        <div class="page ruled"></div>
        <div class="page task">
          <strong>即我</strong>
          <div v-for="n in 3" :key="n">
            <AppIcon name="check" v-if="n === 1" /><span v-else></span>
          </div>
        </div>
      </div>
      <div v-else class="windows">
        <div class="window day"></div>
        <div class="window night"></div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.artwork {
  --glow: #b38550;
  --back: #0a1223;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  container-type: inline-size;
  aspect-ratio: 2/1;
  background:
    radial-gradient(
      ellipse at 50% 95%,
      color-mix(in srgb, var(--glow) 24%, transparent),
      transparent 57%
    ),
    radial-gradient(ellipse at 50% 10%, #ffffff0d, transparent 80%), var(--back);
}
.artwork::before,
.artwork::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.artwork::before {
  background:
    linear-gradient(90deg, #bddcff10 1px, transparent 1px),
    linear-gradient(#bddcff10 1px, transparent 1px);
  background-size: 5cqw 5cqw;
  mask-image: radial-gradient(ellipse, #000, transparent 95%);
}
.artwork::after {
  inset: 87% 25% 0;
  background: radial-gradient(ellipse, #01091d91, transparent 66%);
  z-index: -1;
}
.stage,
.instrument,
.stack,
.planner,
.windows {
  transform-style: preserve-3d;
}
.stage {
  position: absolute;
  inset: 0;
  transform: perspective(115cqw) rotateX(calc(var(--pointer-rx, 0deg) * 2))
    rotateY(calc(var(--pointer-ry, 0deg) * 3));
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.science::before {
  background-image:
    radial-gradient(#eca34e9e 0.11cqw, transparent 0.18cqw),
    radial-gradient(#fff4e080 0.09cqw, transparent 0.21cqw),
    radial-gradient(ellipse at 50% 45%, #934b1a63, transparent 56%);
  background-position:
    0 0,
    2cqw 5cqw,
    0 0;
  background-size:
    7.7cqw 8.2cqw,
    13.1cqw 9.3cqw,
    100% 100%;
}
.instrument {
  position: absolute;
  width: 37cqw;
  aspect-ratio: 1;
  left: 31.5cqw;
  top: 6.5cqw;
  transform: rotateZ(-27deg) rotateX(15deg);
}
.gimbal,
.orbit {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 0.22cqw solid #f9cb78;
  box-shadow:
    inset 0 0 0.5cqw #ffa036aa,
    0 0.18cqw #854d19,
    0 0 1cqw #febd4d47;
}
.gimbal::before {
  content: '';
  position: absolute;
  inset: 0.28cqw;
  border-radius: 50%;
  background:
    repeating-conic-gradient(#ffe0a7 0 0.58deg, transparent 0.58deg 3deg),
    repeating-conic-gradient(#fff 0 1.3deg, transparent 1.3deg 15deg);
  mask-image: radial-gradient(
    closest-side,
    transparent calc(100% - 0.82cqw),
    #000 calc(100% - 0.8cqw)
  );
  border: 0.09cqw solid #e5ad5e;
}
.outer {
  transform: rotateY(-17deg);
  animation: precess 30s linear infinite;
}
.meridian {
  transform: rotateY(62deg);
  inset: 2cqw;
}
.equator {
  inset: -3.4cqw;
  transform: rotateX(65deg);
}
.spindle {
  position: absolute;
  inset: -3.7cqw auto -3.7cqw 49.6%;
  width: 0.8%;
  background: #ffcf77;
  box-shadow: 0 0 0.5cqw #f7b047;
}
.spindle::before,
.spindle::after,
.orbit i {
  content: '';
  position: absolute;
  width: 1.75cqw;
  aspect-ratio: 1;
  left: 50%;
  top: 0;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(
    circle at 38% 23%,
    #fff,
    #ffde94 23%,
    #98541d 75%
  );
  box-shadow: 0 0 1.6cqw #ffc65dbb;
}
.spindle::after {
  top: 100%;
}
.planet {
  position: absolute;
  inset: 26%;
  border-radius: 50%;
  background:
    radial-gradient(
      ellipse at 30% 18%,
      #f8e2b4,
      #ce7e2966 15%,
      transparent 41%
    ),
    repeating-linear-gradient(
      0deg,
      transparent 0 1.7cqw,
      #ffca7d66 1.7cqw 1.84cqw
    ),
    radial-gradient(circle at 43% 34%, #b98036, #493321 55%, #17182a 75%);
  box-shadow:
    inset 0.4cqw 0.1cqw 1.1cqw #ffde9f,
    inset -1cqw -1cqw 1.8cqw #0b1428,
    0 0 4cqw #ffa4494a;
  transform: rotateZ(27deg) rotateX(-15deg) translateZ(1cqw);
}
.planet::before {
  content: '';
  position: absolute;
  inset: 0 24%;
  border-radius: 50%;
  border: 0.14cqw solid #ffde9f70;
}
.orbit {
  inset: -8cqw;
  transform: rotateX(72deg);
  border-width: 0.1cqw;
  border-color: #fbdda48a;
  box-shadow: none;
}
.orbit i {
  top: 50%;
  left: 0;
  width: 2.6cqw;
  transform: translate(-50%, -50%) rotateX(-72deg);
}
@keyframes precess {
  0% {
    transform: rotateY(-17deg) rotate(0);
  }
  100% {
    transform: rotateY(343deg) rotate(360deg);
  }
}
.commerce {
  --glow: #34e6ce;
  --back: #071c2a;
}
.stack {
  position: absolute;
  inset: 0;
  transform: translateY(-1.2cqw) rotateX(54deg) rotateZ(-34deg)
    scale3d(0.91, 0.91, 0.91);
}
.panel {
  position: absolute;
  inset: 10cqw 31cqw;
  border-radius: 2.3cqw;
  box-shadow:
    0 0.55cqw 0 #0f716f,
    0 1.1cqw 0 #59ead4,
    inset 0 0 2cqw #98fff337,
    0 0 3cqw #53ede660;
  background: linear-gradient(140deg, #99e7d259, #0a617499);
  border: 0.25cqw solid #a9fff6;
  transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}
.base {
  transform: translateZ(-10cqw);
  background: linear-gradient(110deg, #138284, #083849);
}
.grid {
  position: absolute;
  inset: 2cqw;
  background:
    repeating-linear-gradient(
      0deg,
      #d2fff980 0 0.14cqw,
      transparent 0.14cqw 3cqw
    ),
    repeating-linear-gradient(
      90deg,
      #d2fff980 0 0.14cqw,
      transparent 0.14cqw 3cqw
    );
}
.middle {
  transform: translateZ(0);
  display: grid;
  gap: 1cqw;
  padding: 5cqw;
}
.middle i {
  background: linear-gradient(90deg, #4dfada 50%, #9dfff522 50%);
  border-radius: 0.4cqw;
}
.face {
  transform: translateZ(10cqw);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 4cqw;
  background: linear-gradient(145deg, #77ffe1d9, #2ca7a8d9 45%, #0c616dcc);
}
.modules {
  display: grid;
  grid-template-columns: repeat(2, 4cqw);
  gap: 0.8cqw;
}
.modules i {
  aspect-ratio: 1;
  border-radius: 0.65cqw;
  background: #d2fff8;
  box-shadow: 0 0 1cqw #34e6ce;
}
.graph {
  height: 85%;
  display: flex;
  align-items: end;
  gap: 0.85cqw;
}
.graph i {
  width: 1.1cqw;
  background: linear-gradient(#fff, #72ffe0);
  box-shadow: 0 0 1cqw #8bfce0;
}
.jiwo {
  --back: #302443;
  --glow: #dc9be6;
}
.planner {
  position: absolute;
  inset: 0;
  transform: translateY(-1cqw) rotateX(24deg) rotateY(20deg) rotateZ(-10deg)
    scale3d(0.92, 0.92, 0.92);
}
.page {
  position: absolute;
  inset: 6cqw 36cqw;
  border-radius: 1cqw 2.3cqw 2.3cqw 1cqw;
  background: linear-gradient(130deg, #fffaf6, #d8d5f0);
  box-shadow:
    0 0.55cqw #b3a8cc,
    0 3cqw 4cqw #12072760;
  transition: transform 0.65s ease;
}
.cover {
  transform: translate3d(7cqw, 1cqw, -6cqw) rotateZ(32deg);
  background: #b393ec;
}
.ruled {
  transform: translate3d(4cqw, 0, 0) rotateZ(15deg);
  background: repeating-linear-gradient(
    0deg,
    #e6dcff 0 3cqw,
    #ab96de 3cqw 3.1cqw
  );
}
.task {
  transform: translateZ(5cqw);
  padding: 4cqw;
  color: #453772;
  font-size: 5cqw;
}
.task div {
  display: flex;
  align-items: center;
  gap: 2cqw;
  margin-top: 3cqw;
}
.task div::after {
  content: '';
  width: 13cqw;
  height: 0.75cqw;
  background: #aa99d2;
  border-radius: 1cqw;
}
.task svg,
.task span {
  width: 3cqw;
  height: 3cqw;
  background: #9273df;
  border-radius: 0.6cqw;
  color: #fff;
}
.task span {
  background: transparent;
  border: 1px solid #aa95da;
}
.journal {
  --glow: #368fff;
  --back: #0a1636;
}
.windows {
  position: absolute;
  inset: 0;
  transform: rotateX(10deg) rotateY(-24deg);
}
.window {
  position: absolute;
  inset: 9cqw 21cqw;
  border-radius: 1.7cqw;
  background-size: cover;
  background-position: right bottom;
  border: 0.22cqw solid #cfedff;
  box-shadow: 0 2cqw 5cqw #0311289e;
  transition: transform 0.65s ease;
}
.window::before {
  content: '';
  display: block;
  height: 3cqw;
  border-radius: 1.65cqw 1.65cqw 0 0;
  background:
    radial-gradient(circle, #c5e3ff 0.48cqw, transparent 0.52cqw) 1.4cqw
      center/2.3cqw 100% repeat-x,
    #081d43;
  clip-path: inset(0 84% 0 0 round 0 0 1cqw 0);
}
.day {
  background-image: url('/images/dawn.webp');
  transform: translate3d(-7cqw, -4cqw, -6cqw);
}
.night {
  background-image: url('/images/camp.webp');
  transform: translate3d(6cqw, 3cqw, 6cqw);
}
.outer {
  animation-play-state: paused;
}
.artwork:hover .outer {
  animation-play-state: running;
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .artwork:hover .face {
    transform: translateZ(13cqw);
  }
  .artwork:hover .base {
    transform: translateZ(-13cqw);
  }
  .artwork:hover .cover {
    transform: translate3d(12cqw, 1cqw, -8cqw) rotateZ(42deg);
  }
  .artwork:hover .task {
    transform: translate3d(-3cqw, 0, 7cqw) rotateZ(-6deg);
  }
  .artwork:hover .night {
    transform: translate3d(8cqw, 4cqw, 10cqw);
  }
}
@media (prefers-reduced-motion: reduce) {
  .outer {
    animation: none;
  }
  .stage,
  .panel,
  .page,
  .window {
    transition: none;
  }
}
</style>

# 小满手记的图像与声音

## 本地资源

山形标志由 `public/favicon.svg` 绘制。操作图标、栏目图标和项目封面分别位于 `src/components/AppIcon.vue`、`SectionHeading.vue` 和 `ProjectCover.vue`，使用 SVG 和 CSS。字体 Ma Shan Zheng 取自 @fontsource/ma-shan-zheng 6.0.1，提取「小满诗词」四字后存为 `src/assets/brush.woff2`。像素字由 @fontsource/press-start-2p 提供。字体许可证随站点一起发布。

首页篝火使用 Sound 生成的 28 秒原创环境录音，降低低频噪声、调节音量和峰值、做短淡入淡出后导出为 `public/campfire.mp3`。首次主动播放时加载。

## 插图生成记录

下列插图使用内置 imagegen 工具生成。主图输出为 2048 × 768，第二张参考第一张保持昼夜构图一致。两组四联图按从左到右、从上到下的顺序拆分，最终均以 WebP 格式保存在项目内。

### 夜景 `public/images/camp.webp`

Use case: illustration-story. A full-bleed, exceptionally beautiful widescreen landscape in meticulous handcrafted pixel art for the masthead of a personal journal. Ultra-wide cinematic horizontal 2.7:1 panoramic composition, 2560x960. A moonlit alpine lake in the blue hour, seen from the edge of a pine forest. Rich, tranquil, magical cozy adventure atmosphere. Distant jagged layered mountains with blue moonlit snow ridges fading into luminous cyan and periwinkle mist, reflected in rippled cobalt water. Sky grades from midnight navy at the top to luminous ocean blue at the horizon, scattered tiny pixel stars, a couple of delicate diagonal shooting stars. A luminous pale cream crescent moon at x=64%, y=30%, with a few tumbling clusters of soft blue pixel clouds near it. On the right third a beautiful detailed rustic wooden A-frame cabin with sloping roof, chimney with a thin curl of smoke, bright golden amber glowing windows, little yellow string light bulbs, wooden porch, flanked by tall near-black conifer silhouettes. In front of it at x=73% a tiny cozy crackling orange campfire on the grassy rocky lakeshore, a small lone traveler wearing an orange scarf seated on a log seen from behind looking out over the lake. Fireflies. Pools of warm orange light on the ground and lake, high contrast against deep blue. Pixel clusters and visible deliberate little square step edges like finely crafted 16-bit game environment art at 800x300 base pixels. Strong art direction, vivid colors and clear visual hierarchy, no blur or vector shapes. IMPORTANT keep all areas of interest on the RIGHT two thirds, especially the cabin at x=83%, y=58%. Entire LEFT 40% is quiet deep dark ink blue negative space with low-contrast layered shadow mountains, dark pine silhouettes and dim lake for overlaying white type later; no bright lights or moon on left. Bottom edge very dark navy natural foreground. Keep the upper 15% of the frame dark quiet night sky. Edge to edge illustration only. NO lettering, text, borders, icons, frames, watermark, logos or UI.

### 晨景 `public/images/dawn.webp`

Use case: lighting-weather. Edit the provided landscape illustration to create the LIGHT THEME daytime variant for a website. Keep exactly the SAME 2048 by 768 ultra-wide aspect, pixel art, composition, camera, cabin, lake, campfire, traveler with orange scarf on log, backpack, pine trees, distant snowcapped mountain silhouettes and their positions. Change the time to a fresh sunny clear early morning. Tiny glimmers on the clear azure lake. Warm golden sunlight on the cheerful green meadow, airy sky blue and cream clouds, a few tiny birds instead of stars and a pale yellow sun where the moon was. Strong vibrant colors on the right. Very important: LEFT 40% now extremely PALE and light and quiet, misty almost white pastel sky and hazy very faint pale light-blue silhouettes, so that dark type can overlay it later. Upper sky should be bright pale soft sky blue. No dark areas on the left. Keep the exquisite retro pixel art aesthetic. Full bleed edge to edge landscape illustration only, no text, watermark, logo, or user interface.

### 第一组封面

`public/images/city.webp`、`public/images/bridge.webp`、`public/images/rail.webp`、`public/images/desk.webp`

Use case: illustration-story. Produce an asset sheet of exactly FOUR independent wide rectangular 16-bit pixel art landscapes, arranged edge-to-edge in a perfect 2 by 2 grid of EQUAL tiles, NO spacing, NO margins, NO dividers. Overall landscape aspect ratio 2:1 (2048 x 1024). Horizontal split exactly at half canvas height, vertical split at exactly half width. Each quadrant is its own separate beautiful 2:1 image for an article cover. Cohesive art direction: lovingly detailed retro pixel art environment illustrations with clean square pixels and clusters of light, like handcrafted SNES game worlds, readable shapes even at thumbnail size. Atmospheric depth. Keep the main subject near the center of each panel. 
TOP LEFT: A spectacular futuristic city skyline rising above a blue river at dusk, skyscrapers with twinkling amber windows, bridges, tall antenna with red warning lights, rooftop foreground, dramatic clouds lit pink and apricot on horizon against a deep PERIWINKLE and BLUE VIOLET sky.
TOP RIGHT: A serene enchanted jade GREEN forest with sunbeams shining through big leafy trees and warm tiny fireflies. A moss-covered ancient stone arch bridge over a sparkling turquoise waterfall in a glade, grassy banks with small wildflowers. Rich emerald and teal.
BOTTOM LEFT: Golden ORANGE late afternoon sun over an infinite sea of peach and coral clouds, a beautiful Japanese-style bright red local train crossing a high narrow railway viaduct on the mountainside, power lines, dark indigo trees on one side. Romantic and nostalgic.
BOTTOM RIGHT: Warm cozy attic programmer's desk by a wide window, retro computer glowing softly with blue screen, books, potted plants, a curled up cat, and a pink-purple rainy city skyline outside. 
No text anywhere, no people, no logo, no lettering, no border, no typography, no blur, no gradients between images. Sharp pixel art.

### 第二组封面与诗集插图

`public/images/pavilion.webp`、`public/images/aurora.webp`、`public/images/flight.webp`、`public/images/harvest.webp`

Use case: illustration-story. Produce an asset sheet of exactly FOUR independent wide rectangular 16-bit pixel art landscapes, arranged edge-to-edge in a perfect 2 by 2 grid of EQUAL tiles, NO spacing, NO margins, NO dividers. Overall landscape aspect ratio 2:1 (2048 x 1024). Horizontal split exactly at half canvas height, vertical split at exactly half width. Each quadrant is its own separate beautiful 2:1 image for an article cover. Cohesive art direction: lovingly detailed retro pixel art environment illustrations with clean square pixels and clusters of light, like handcrafted SNES game worlds, readable shapes even at thumbnail size. Atmospheric depth. Keep the main subject near the center of each panel. 
TOP LEFT: Night over a tranquil Chinese garden by the river, an elegant traditional pavilion with lit paper lanterns on the right and a golden full moon and the silhouettes of slim willow branches. Deep midnight indigo and cobalt.
TOP RIGHT: Magnificent futuristic glowing lighthouse on coastal cliffs sending its light towards distant stars under a vibrant aqua aurora reflecting in the water, northern lights, blue and teal.
BOTTOM LEFT: A red vintage biplane flying through billowing clouds and sky around floating islands at sunrise. Bright breezy sky blue with coral red and creamy yellow highlights.
BOTTOM RIGHT: A cozy country village with a rustic windmill and small cottages with red roofs and a river winding through golden yellow wheat fields against green forest and distant blue mountains at sunset. Nostalgic. No text anywhere, no people, no logo, no lettering, no border, no typography, no blur, no gradients between images. Sharp pixel art.

import { defineStore } from 'pinia'
import { ref, onScopeDispose } from 'vue'

export const useCampfire = defineStore('campfire', () => {
  const playing = ref(false)
  const failed = ref(false)
  let audio: HTMLAudioElement | undefined
  async function toggle() {
    if (!audio) {
      audio = new Audio('/campfire.mp3')
      audio.loop = true
      audio.onpause = () => {
        playing.value = false
      }
      audio.onplaying = () => {
        playing.value = true
      }
      audio.onerror = () => {
        failed.value = true
        playing.value = false
        audio = undefined
      }
    }
    failed.value = false
    if (!audio.paused) {
      audio.pause()
      return
    }
    try {
      await audio.play()
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError'))
        failed.value = true
    }
  }
  onScopeDispose(() => audio?.pause())
  return { playing, failed, toggle }
})

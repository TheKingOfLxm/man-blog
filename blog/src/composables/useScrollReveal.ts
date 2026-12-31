import { onMounted, onBeforeUnmount, type Ref } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'

// Start the animation only once visible. Content remains readable without an observer.
export function useScrollReveal(root: Ref<HTMLElement | null>) {
  const motion = usePreferredReducedMotion()
  let observer: IntersectionObserver | undefined
  const seen = new WeakSet<Element>()
  function refresh() {
    observer?.disconnect()
    if (
      !root.value ||
      !window.IntersectionObserver ||
      motion.value === 'reduce'
    )
      return
    observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || seen.has(target)) continue
        observer?.unobserve(target)
        seen.add(target)
        if (motion.value !== 'reduce')
          target.animate(
            [
              { opacity: 0.25, transform: 'translateY(14px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            { duration: 420, easing: 'ease-out' },
          )
      }
    })
    root.value.querySelectorAll('.reveal').forEach((el) => {
      if (!seen.has(el)) observer?.observe(el)
    })
  }
  onMounted(refresh)
  onBeforeUnmount(() => observer?.disconnect())
  return { refresh }
}

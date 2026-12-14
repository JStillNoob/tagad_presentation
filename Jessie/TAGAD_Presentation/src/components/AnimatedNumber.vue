<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  value: { type: Number, required: true },
  decimals: { type: Number, default: 0 },
  prefix: { type: String, default: '' },
  suffix: { type: String, default: '' },
  duration: { type: Number, default: 620 },
  delay: { type: Number, default: 40 },
  useGrouping: { type: Boolean, default: true },
})

const elRef = ref(null)
const display = ref(props.value)
let rafId = null
let timerId = null
let observer = null
let started = false

function formatNumber(n) {
  const fixed = n.toFixed(props.decimals)
  if (!props.useGrouping) return `${props.prefix}${fixed}${props.suffix}`
  const [intPart, decPart] = fixed.split('.')
  const grouped = Number(intPart).toLocaleString('en-US')
  return `${props.prefix}${decPart !== undefined ? `${grouped}.${decPart}` : grouped}${props.suffix}`
}

function runAnimation() {
  if (started) return
  started = true

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduced) {
    display.value = props.value
    return
  }

  display.value = 0
  timerId = setTimeout(() => {
    const start = performance.now()
    const step = (now) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / props.duration)
      const eased = 1 - Math.pow(1 - t, 3)
      display.value = props.value * eased
      if (t < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        display.value = props.value
      }
    }
    rafId = requestAnimationFrame(step)
  }, props.delay)
}

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined' || !elRef.value) {
    runAnimation()
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        runAnimation()
        if (observer) {
          observer.disconnect()
          observer = null
        }
      }
    },
    { threshold: 0.2 },
  )
  observer.observe(elRef.value)
})

onBeforeUnmount(() => {
  if (observer) observer.disconnect()
  if (timerId) clearTimeout(timerId)
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <span ref="elRef" class="t-num">{{ formatNumber(display) }}</span>
</template>

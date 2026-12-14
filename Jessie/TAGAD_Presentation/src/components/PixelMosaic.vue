<script setup>
import { computed } from 'vue'

// Flat TAGAD tile motif echoed from the user's editorial mockup (solid palette squares only).
const props = defineProps({
  position: { type: String, default: 'bottom-right' },
  theme: { type: String, default: 'light' },
  size: { type: Number, default: 220 },
})

const palette = computed(() => {
  if (props.theme === 'navy') {
    return { a: '#5A77DF', b: '#3E53A0', c: '#92A6FF', d: '#1D2C59' }
  }
  return { a: '#5A77DF', b: '#3E53A0', c: '#92A6FF', d: '#E7EBFA' }
})

const tiles = [
  { x: 5, y: 0, k: 'a' },
  { x: 4, y: 1, k: 'c' },
  { x: 5, y: 1, k: 'b' },
  { x: 3, y: 2, k: 'd' },
  { x: 4, y: 2, k: 'a' },
  { x: 5, y: 2, k: 'a' },
  { x: 2, y: 3, k: 'c' },
  { x: 3, y: 3, k: 'b' },
  { x: 5, y: 3, k: 'c' },
  { x: 1, y: 4, k: 'd' },
  { x: 2, y: 4, k: 'a' },
  { x: 3, y: 4, k: 'd' },
  { x: 4, y: 4, k: 'b' },
  { x: 5, y: 4, k: 'a' },
  { x: 0, y: 5, k: 'c' },
  { x: 1, y: 5, k: 'a' },
  { x: 2, y: 5, k: 'b' },
  { x: 3, y: 5, k: 'a' },
  { x: 4, y: 5, k: 'c' },
  { x: 5, y: 5, k: 'b' },
]

const flipStyle = computed(() => {
  if (props.position === 'bottom-left') return { transform: 'scaleX(-1)' }
  if (props.position === 'top-right') return { transform: 'scaleY(-1)' }
  return {}
})
</script>

<template>
  <svg
    :class="['pixel-mosaic', `pixel-mosaic--${position}`]"
    :width="size"
    :height="size"
    viewBox="0 0 240 240"
    fill="none"
    aria-hidden="true"
    :style="flipStyle"
  >
    <rect
      v-for="(t, i) in tiles"
      :key="i"
      :x="t.x * 40"
      :y="t.y * 40"
      width="40"
      height="40"
      :fill="palette[t.k]"
    />
  </svg>
</template>

<style scoped>
.pixel-mosaic {
  position: absolute;
  pointer-events: none;
  z-index: 1;
  display: block;
}

.pixel-mosaic--bottom-right {
  right: 0;
  bottom: 0;
}

.pixel-mosaic--top-right {
  right: 0;
  top: 0;
}

.pixel-mosaic--bottom-left {
  left: 0;
  bottom: 0;
}
</style>

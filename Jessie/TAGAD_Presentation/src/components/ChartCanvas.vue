<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Chart, registerables } from 'chart.js'

Chart.register(...registerables)

const props = defineProps({
  type: { type: String, default: 'bar' },
  data: { type: Object, required: true },
  options: { type: Object, default: () => ({}) },
  showDataLabels: { type: Boolean, default: true },
  valueSuffix: { type: String, default: '%' },
  valueDecimals: { type: Number, default: 1 },
  labelColor: { type: String, default: '#08112F' },
  ariaLabel: { type: String, default: 'Research benchmark chart' },
})

const wrapEl = ref(null)
const canvasEl = ref(null)
const status = ref('loading')
const errorMessage = ref('')

let chartInstance = null
let observer = null
let hasEntered = false

const hasDataset = computed(() => {
  const ds = props.data?.datasets
  return Array.isArray(ds) && ds.some((d) => Array.isArray(d.data) && d.data.length > 0)
})

// Chart.js mutates data arrays internally; detach from Vue proxies before passing.
function clonePlainData(raw) {
  return {
    labels: Array.isArray(raw?.labels)
      ? raw.labels.map((l) => (Array.isArray(l) ? [...l] : l))
      : [],
    datasets: Array.isArray(raw?.datasets)
      ? raw.datasets.map((ds) => ({
          ...ds,
          data: Array.isArray(ds.data) ? [...ds.data] : [],
          backgroundColor: Array.isArray(ds.backgroundColor)
            ? [...ds.backgroundColor]
            : ds.backgroundColor,
        }))
      : [],
  }
}

const dataLabelPlugin = {
  id: 'tagadDataLabels',
  afterDatasetsDraw(chart) {
    if (!props.showDataLabels) return
    const { ctx } = chart
    const isHorizontal = chart.options.indexAxis === 'y'
    ctx.save()
    ctx.font = '600 12px Inter, system-ui, sans-serif'
    ctx.fillStyle = props.labelColor

    chart.data.datasets.forEach((dataset, dsIndex) => {
      const meta = chart.getDatasetMeta(dsIndex)
      if (meta.hidden) return
      meta.data.forEach((element, idx) => {
        const val = dataset.data[idx]
        if (val === null || val === undefined) return
        const text = `${Number(val).toFixed(props.valueDecimals)}${props.valueSuffix}`
        const pos = element.tooltipPosition()
        if (isHorizontal) {
          ctx.textAlign = 'left'
          ctx.textBaseline = 'middle'
          ctx.fillText(text, pos.x + 8, pos.y)
        } else {
          ctx.textAlign = 'center'
          ctx.textBaseline = 'bottom'
          ctx.fillText(text, pos.x, pos.y - 6)
        }
      })
    })
    ctx.restore()
  },
}

function buildChart({ animate = true } = {}) {
  if (!hasDataset.value) {
    status.value = 'empty'
    return
  }
  if (!canvasEl.value) return

  if (chartInstance) {
    chartInstance.destroy()
    chartInstance = null
  }

  try {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const shouldAnimate = animate && !reduced

    const mergedOptions = {
      responsive: true,
      maintainAspectRatio: false,
      animation: shouldAnimate ? { duration: 640, easing: 'easeOutQuart' } : false,
      ...props.options,
      plugins: {
        legend: {
          display: false,
          labels: {
            font: { family: 'Inter, system-ui, sans-serif', size: 12, weight: '500' },
            color: props.labelColor,
            boxWidth: 11,
            boxHeight: 11,
            borderRadius: 3,
            useBorderRadius: true,
          },
          ...(props.options?.plugins?.legend || {}),
        },
        tooltip: {
          backgroundColor: '#08112F',
          titleFont: { family: 'Inter, system-ui, sans-serif', size: 12.5, weight: '600' },
          bodyFont: { family: 'Inter, system-ui, sans-serif', size: 12 },
          padding: 10,
          cornerRadius: 8,
          ...(props.options?.plugins?.tooltip || {}),
        },
      },
    }

    chartInstance = new Chart(canvasEl.value, {
      type: props.type,
      data: clonePlainData(props.data),
      options: mergedOptions,
      plugins: [dataLabelPlugin],
    })
    status.value = 'ready'
    errorMessage.value = ''
  } catch (err) {
    status.value = 'error'
    errorMessage.value = err instanceof Error ? err.message : 'Unable to draw chart.'
  }
}

onMounted(() => {
  if (!hasDataset.value) {
    status.value = 'empty'
    return
  }

  if (typeof IntersectionObserver === 'undefined' || !wrapEl.value) {
    hasEntered = true
    buildChart({ animate: true })
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        hasEntered = true
        buildChart({ animate: true })
        if (observer) {
          observer.disconnect()
          observer = null
        }
      }
    },
    { threshold: 0.08 },
  )
  observer.observe(wrapEl.value)
})

watch(
  () => [props.data, props.options, props.labelColor],
  async () => {
    await nextTick()
    if (hasEntered) {
      buildChart({ animate: false })
    }
  },
  { flush: 'post' },
)

onBeforeUnmount(() => {
  if (observer) observer.disconnect()
  if (chartInstance) chartInstance.destroy()
})
</script>

<template>
  <div ref="wrapEl" class="chart-wrap">
    <canvas
      ref="canvasEl"
      :class="['chart-canvas', { 'is-hidden': status !== 'ready' }]"
      role="img"
      :aria-label="ariaLabel"
    />
    <div v-if="status === 'loading'" class="chart-state" role="status">
      Loading chart data...
    </div>
    <div v-else-if="status === 'empty'" class="chart-state" role="status">
      No verified metrics available for this chart yet.
    </div>
    <div v-else-if="status === 'error'" class="chart-state chart-state--err" role="alert">
      Chart could not render ({{ errorMessage }}). Reload the page to try again.
    </div>
  </div>
</template>

<style scoped>
.chart-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 220px;
}

.chart-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.chart-canvas.is-hidden {
  opacity: 0;
  pointer-events: none;
}

.chart-state {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 16px;
  border-radius: 10px;
  background-color: var(--lp-bg-alt);
  color: var(--lp-ink-secondary);
  font-size: 0.88rem;
  font-weight: 500;
}

.chart-state--err {
  background-color: var(--lp-alert-tint);
  color: var(--lp-alert);
}
</style>

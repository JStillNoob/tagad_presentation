<script setup>
import { computed, ref, watch } from 'vue'
import { DEMO_SCREENS } from '../data/researchData'

const activeStepIdx = ref(0)
const activeSubViewIdx = ref(0)
const viewImageError = ref(false)

const activeScreen = computed(() => DEMO_SCREENS[activeStepIdx.value])
const activeView = computed(
  () => activeScreen.value.views[activeSubViewIdx.value] || activeScreen.value.views[0],
)

watch(activeStepIdx, () => {
  activeSubViewIdx.value = 0
  viewImageError.value = false
})

watch(activeSubViewIdx, () => {
  viewImageError.value = false
})

function onStepKeydown(e, idx) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    activeStepIdx.value = (idx + 1) % DEMO_SCREENS.length
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    activeStepIdx.value = (idx - 1 + DEMO_SCREENS.length) % DEMO_SCREENS.length
  } else if (e.key === 'Home') {
    e.preventDefault()
    activeStepIdx.value = 0
  } else if (e.key === 'End') {
    e.preventDefault()
    activeStepIdx.value = DEMO_SCREENS.length - 1
  }
}
</script>

<template>
  <!-- Single focused live application walkthrough without duplicate collage banners -->
  <section id="demo" class="band band--alt">
    <div class="lp-container">
      <div class="section-head" data-reveal>
        <div class="section-head-copy">
          <p class="section-kicker">07 · System Demonstration</p>
          <h2 class="display-h2">Inside the actual TAGAD web application.</h2>
          <p class="lead-copy">
            Captured directly from the running Vue 3 and Django 5.2 platform across all six end-to-end classroom workflows.
          </p>
        </div>
      </div>

      <div class="demo-tabs" role="tablist" aria-label="TAGAD application modules" data-reveal>
        <button
          v-for="(item, idx) in DEMO_SCREENS"
          :key="item.id"
          type="button"
          role="tab"
          :aria-selected="String(idx === activeStepIdx)"
          :class="['demo-tab', { 'is-active': idx === activeStepIdx }]"
          @click="activeStepIdx = idx"
          @keydown="onStepKeydown($event, idx)"
        >
          <span class="dt-step t-num">{{ item.step }}</span>
          <span class="dt-label">{{ item.tab }}</span>
        </button>
      </div>

      <div class="tour-grid" role="tabpanel" data-reveal style="--reveal-delay: 50ms">
        <div class="tour-visual">
          <div class="capture-bar">
            <span class="capture-url t-num">{{ activeScreen.url }}</span>
            <div v-if="activeScreen.views.length > 1" class="subview-strip" role="group" aria-label="Screen views">
              <button
                v-for="(v, vIdx) in activeScreen.views"
                :key="v.label"
                type="button"
                :aria-pressed="String(vIdx === activeSubViewIdx)"
                :class="['sv-tab', { 'is-active': vIdx === activeSubViewIdx }]"
                @click="activeSubViewIdx = vIdx"
              >
                {{ v.label }}
              </button>
            </div>
          </div>

          <div class="tour-screen-box">
            <div v-if="viewImageError" class="media-fallback" role="alert">
              Screenshot failed to load ({{ activeView.label }}).
            </div>
            <img
              v-else
              :key="activeView.image"
              :src="activeView.image"
              :width="activeView.width"
              :height="activeView.height"
              loading="lazy"
              decoding="async"
              :alt="activeView.alt"
              class="tour-screen-img"
              @error="viewImageError = true"
            />
          </div>
        </div>

        <div class="tour-copy">
          <span class="tour-step-label t-num">Flow {{ activeScreen.step }} of 06</span>
          <h3 class="display-h3 tour-title">{{ activeScreen.title }}</h3>
          <p class="body-copy tour-summary">{{ activeScreen.summary }}</p>

          <ol class="highlight-list">
            <li v-for="h in activeScreen.highlights" :key="h.num" class="highlight-row">
              <span class="hi-num t-num" aria-hidden="true">{{ h.num }}</span>
              <div>
                <h4>{{ h.title }}</h4>
                <p>{{ h.text }}</p>
              </div>
            </li>
          </ol>

          <div class="tour-pager">
            <button
              type="button"
              class="lp-btn lp-btn-secondary pager-btn"
              :disabled="activeStepIdx === 0"
              @click="activeStepIdx = Math.max(0, activeStepIdx - 1)"
            >
              ← Previous
            </button>
            <button
              type="button"
              class="lp-btn lp-btn-primary pager-btn"
              :disabled="activeStepIdx === DEMO_SCREENS.length - 1"
              @click="activeStepIdx = Math.min(DEMO_SCREENS.length - 1, activeStepIdx + 1)"
            >
              Next →
            </button>
          </div>
        </div>
      </div>

      <p class="demo-stack-line" data-reveal style="--reveal-delay: 80ms">
        <strong>Platforms demonstrated:</strong> Vue 3, Tailwind CSS, Chart.js, Django 5.2, DRF, Channels WebSockets, Redis, PostgreSQL, YOLOv11n, MediaPipe, scikit-learn SVM, LibreOffice, PyMuPDF, and ReportLab.
      </p>
    </div>
  </section>
</template>

<style scoped>
.demo-tabs {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  border-bottom: 1px solid var(--lp-border);
  margin-bottom: 36px;
}

.demo-tab {
  text-align: left;
  background-color: transparent;
  border: none;
  border-bottom: 3px solid transparent;
  margin-bottom: -2px;
  padding: 14px 12px 16px;
  min-height: 44px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: background-color 160ms ease, border-color 160ms ease;
}

.demo-tab:hover {
  background-color: var(--lp-bg);
}

.demo-tab.is-active {
  border-bottom-color: var(--lp-primary-dark);
  background-color: var(--lp-tint-1);
}

.dt-step {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.dt-label {
  font-family: var(--font-display);
  font-size: 0.94rem;
  font-weight: 600;
  color: var(--lp-ink);
}

.tour-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.68fr);
  gap: 44px;
  align-items: start;
}

.tour-visual {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.capture-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.capture-url {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--lp-ink-muted);
}

.subview-strip {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
}

.sv-tab {
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--lp-ink-muted);
  font-size: 0.82rem;
  font-weight: 600;
  min-height: 36px;
  padding: 6px 10px;
  transition: color 160ms ease, border-color 160ms ease;
}

.sv-tab:hover {
  color: var(--lp-ink);
}

.sv-tab.is-active {
  color: var(--lp-primary-dark);
  border-bottom-color: var(--lp-primary-dark);
}

.tour-screen-box {
  aspect-ratio: 16 / 10;
  background-color: #ffffff;
  border: 1px solid var(--lp-border);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.media-fallback {
  padding: 24px;
  text-align: center;
  font-size: 0.9rem;
  color: #505874;
}

.tour-screen-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.tour-step-label {
  display: inline-block;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--lp-primary-dark);
  margin-bottom: 8px;
}

.tour-title {
  color: var(--lp-ink);
  margin-bottom: 10px;
}

.tour-summary {
  margin-bottom: 22px;
}

.highlight-list {
  list-style: none;
  margin: 0 0 26px;
  padding: 0;
  border-top: 1px solid var(--lp-border);
}

.highlight-row {
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 12px;
  align-items: start;
  padding: 14px 0;
  border-bottom: 1px solid var(--lp-border-soft);
}

.hi-num {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--lp-primary-dark);
  padding-top: 1px;
}

.highlight-row h4 {
  font-family: var(--font-display);
  font-size: 0.96rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 2px;
}

.highlight-row p {
  font-size: 0.86rem;
  line-height: 1.5;
  color: var(--lp-ink-muted);
  margin: 0;
}

.tour-pager {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.pager-btn {
  padding: 10px 18px;
  font-size: 0.86rem;
}

.pager-btn:disabled {
  opacity: 0.45;
}

.demo-stack-line {
  margin: 44px 0 0;
  padding-top: 22px;
  border-top: 1px solid var(--lp-border);
  font-size: 0.85rem;
  line-height: 1.55;
  color: var(--lp-ink-muted);
}

.demo-stack-line strong {
  color: var(--lp-ink);
}

@media (max-width: 1040px) {
  .tour-grid {
    grid-template-columns: 1fr;
  }

  .demo-tabs {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .demo-tabs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .sv-tab {
    min-height: 44px;
    padding: 8px 12px;
  }
}
</style>

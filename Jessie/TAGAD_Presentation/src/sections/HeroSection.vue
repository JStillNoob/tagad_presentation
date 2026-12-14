<script setup>
import { computed, onMounted, ref } from 'vue'
import { TEAM_MEMBERS } from '../data/researchData'
import { prefersReducedMotion, splitDisplayWords } from '../composables/useScrollReveal'

const heroReady = ref(false)
const headlineWords = splitDisplayWords(
  'TAGAD: Enhancing Classroom Engagement through Real-Time Monitoring.',
)

const researchers = TEAM_MEMBERS.filter((m) => !m.isAdviser)
const adviser = TEAM_MEMBERS.find((m) => m.isAdviser)

const previewTabs = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    laptop: {
      src: '/assets/screen_03_dashboard.png',
      width: 1800,
      height: 1125,
      alt: 'Actual TAGAD teacher dashboard displayed on a laptop screen',
    },
    tablet: {
      src: '/assets/tablet_live_monitor.png',
      width: 750,
      height: 1000,
      alt: 'Actual TAGAD live classroom session monitor displayed on a tablet screen',
    },
  },
  {
    id: 'live',
    label: 'Live Monitor',
    laptop: {
      src: '/assets/screen_06_live_session.png',
      width: 1800,
      height: 1611,
      alt: 'Actual TAGAD live classroom session stage displayed on a laptop screen',
    },
    tablet: {
      src: '/assets/tablet_dashboard.png',
      width: 750,
      height: 1000,
      alt: 'Actual TAGAD teacher dashboard overview displayed on a tablet screen',
    },
  },
  {
    id: 'analytics',
    label: 'Analytics',
    laptop: {
      src: '/assets/screen_08_analytics_chart_recs.png',
      width: 1800,
      height: 1125,
      alt: 'Actual TAGAD per-slide engagement analytics and recommendations displayed on a laptop screen',
    },
    tablet: {
      src: '/assets/tablet_live_monitor.png',
      width: 750,
      height: 1000,
      alt: 'Actual TAGAD live classroom engagement bars displayed on a tablet screen',
    },
  },
]

const activeIdx = ref(0)
const laptopError = ref(false)
const tabletError = ref(false)
const activeTab = computed(() => previewTabs[activeIdx.value])

function selectTab(idx) {
  activeIdx.value = idx
  laptopError.value = false
  tabletError.value = false
}

function onTabKeydown(e, idx) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    selectTab((idx + 1) % previewTabs.length)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    selectTab((idx - 1 + previewTabs.length) % previewTabs.length)
  } else if (e.key === 'Home') {
    e.preventDefault()
    selectTab(0)
  } else if (e.key === 'End') {
    e.preventDefault()
    selectTab(previewTabs.length - 1)
  }
}

onMounted(() => {
  if (prefersReducedMotion()) {
    heroReady.value = true
    return
  }
  window.requestAnimationFrame(() => {
    heroReady.value = true
  })
})
</script>

<template>
  <section id="top" :class="['hero-section band--white', { 'hero-ready': heroReady }]">
    <div class="lp-container hero-inner">
      <div class="hero-grid">
        <div class="hero-copy">
          <p class="section-kicker">Final Defense · BS Information Technology · University of Mindanao</p>

          <h1 class="display-xl hero-title">
            <template v-for="(word, idx) in headlineWords" :key="`${word}-${idx}`">
              <span class="lp-word-mask">
                <span :class="['lp-word', { 'hero-brand-word': idx === 0 }]" :style="{ '--word-index': idx }">{{ word }}</span>
              </span>{{ idx < headlineWords.length - 1 ? ' ' : '' }}
            </template>
          </h1>

          <p class="hero-full-subtitle">Using YOLO, MediaPipe, and Support Vector Machine</p>

          <p class="lead-copy hero-sub">
            Privacy-first real-time classroom analytics linking three PoE room cameras directly to a teacher’s active slides.
          </p>

          <div class="hero-actions">
            <a href="#demo" class="lp-btn lp-btn-primary">
              <span class="lp-roll">
                <span class="lp-roll-primary">Explore System Demo</span>
                <span class="lp-roll-clone" aria-hidden="true">Explore System Demo</span>
              </span>
            </a>

            <a href="#results" class="hero-link">View verified results →</a>
          </div>

          <div class="hero-authors" aria-label="Researchers and Adviser">
            <p class="author-names">{{ researchers.map((r) => r.name).join(' · ') }}</p>
            <p class="author-adviser">Research Adviser: {{ adviser.name }}</p>
          </div>
        </div>

        <!-- Flat Laptop + Overlapping Portrait Tablet Hardware Mockup (zero gradients, zero shadows) -->
        <div class="hero-visual">
          <div class="hero-toolbar">
            <span class="mat-caption">TAGAD Live Application</span>
            <div class="mat-switcher" role="tablist" aria-label="Device mockup screens">
              <button
                v-for="(tab, idx) in previewTabs"
                :key="tab.id"
                type="button"
                role="tab"
                :aria-selected="String(idx === activeIdx)"
                :class="['mat-tab', { 'is-active': idx === activeIdx }]"
                @click="selectTab(idx)"
                @keydown="onTabKeydown($event, idx)"
              >
                {{ tab.label }}
              </button>
            </div>
          </div>

          <div class="device-stage">
            <!-- Laptop Mockup -->
            <div class="mockup-laptop">
              <div class="laptop-lid">
                <div class="laptop-notch" aria-hidden="true">
                  <span class="camera-dot" />
                </div>
                <div class="laptop-screen">
                  <div v-if="laptopError" class="media-fallback" role="alert">
                    Screen unavailable ({{ activeTab.label }}).
                  </div>
                  <img
                    v-else
                    :key="activeTab.laptop.src"
                    :src="activeTab.laptop.src"
                    :width="activeTab.laptop.width"
                    :height="activeTab.laptop.height"
                    :alt="activeTab.laptop.alt"
                    fetchpriority="high"
                    decoding="async"
                    class="device-screen-img"
                    @error="laptopError = true"
                  />
                </div>
              </div>

              <div class="laptop-hinge" aria-hidden="true" />
              <div class="laptop-base" aria-hidden="true">
                <span class="laptop-thumb" />
              </div>
              <div class="laptop-feet" aria-hidden="true">
                <span />
                <span />
              </div>
            </div>

            <!-- Overlapping Portrait Tablet Mockup -->
            <div class="mockup-tablet">
              <span class="tablet-camera" aria-hidden="true" />
              <div class="tablet-screen">
                <div v-if="tabletError" class="media-fallback" role="alert">
                  Tablet preview unavailable.
                </div>
                <img
                  v-else
                  :key="activeTab.tablet.src"
                  :src="activeTab.tablet.src"
                  :width="activeTab.tablet.width"
                  :height="activeTab.tablet.height"
                  :alt="activeTab.tablet.alt"
                  fetchpriority="high"
                  decoding="async"
                  class="device-screen-img"
                  @error="tabletError = true"
                />
                <span class="tablet-home-bar" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  overflow: clip;
}

.hero-inner {
  padding-top: 64px;
  padding-bottom: 88px;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.04fr);
  gap: 48px;
  align-items: center;
}

.hero-title {
  color: var(--lp-ink);
}

.hero-brand-word {
  color: var(--lp-primary-dark);
}

.hero-full-subtitle {
  font-family: var(--font-display);
  font-size: clamp(1.06rem, 0.96rem + 0.42vw, 1.28rem);
  font-weight: 600;
  color: var(--lp-primary-dark);
  margin: 12px 0 0;
}

.hero-sub {
  margin-top: 16px;
  max-width: 520px;
}

.hero-actions {
  margin-top: 30px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
}

.hero-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--lp-primary-dark);
  text-decoration: none;
  border-bottom: 1.5px solid transparent;
  transition: border-color 160ms ease;
}

.hero-link:hover {
  border-bottom-color: var(--lp-primary-dark);
}

.hero-authors {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid var(--lp-border);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.author-names {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.45;
  color: var(--lp-ink);
}

.author-adviser {
  margin: 0;
  font-size: 0.85rem;
  color: var(--lp-ink-muted);
}

.hero-visual {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.hero-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.mat-caption {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--lp-ink-muted);
}

.mat-switcher {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.mat-tab {
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--lp-ink-muted);
  font-size: 0.84rem;
  font-weight: 600;
  min-height: 40px;
  padding: 6px 8px;
  transition: color 160ms ease, border-color 160ms ease;
}

.mat-tab:hover {
  color: var(--lp-ink);
}

.mat-tab.is-active {
  color: var(--lp-primary-dark);
  border-bottom-color: var(--lp-primary-dark);
}

/* Laptop + Overlapping Portrait Tablet Composition */
.device-stage {
  position: relative;
  width: 100%;
  padding-right: 11%;
  padding-bottom: 4px;
}

.mockup-laptop {
  position: relative;
  z-index: 1;
  width: 100%;
}

.laptop-lid {
  position: relative;
  width: 90%;
  margin-inline: auto;
  background-color: #0b1120;
  border: 2px solid #94a3b8;
  border-bottom: none;
  border-radius: 14px 14px 2px 2px;
  padding: 9px 9px 10px;
}

.laptop-notch {
  position: absolute;
  top: 9px;
  left: 50%;
  transform: translateX(-50%);
  width: 56px;
  height: 9px;
  background-color: #0b1120;
  border-radius: 0 0 6px 6px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
}

.camera-dot {
  width: 3.5px;
  height: 3.5px;
  border-radius: 999px;
  background-color: #334155;
}

.laptop-screen {
  position: relative;
  aspect-ratio: 16 / 10;
  background-color: #ffffff;
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.laptop-hinge {
  width: 90%;
  height: 4px;
  margin-inline: auto;
  background-color: #1e293b;
}

.laptop-base {
  width: 100%;
  height: 14px;
  background-color: #cbd5e1;
  border: 1.5px solid #94a3b8;
  border-radius: 2px 2px 10px 10px;
  display: flex;
  justify-content: center;
}

:global(html.dark) .laptop-base {
  background-color: #334155;
  border-color: #475569;
}

:global(html.dark) .laptop-lid,
:global(html.dark) .mockup-tablet {
  border-color: #475569;
}

.laptop-thumb {
  width: 66px;
  height: 4px;
  background-color: #94a3b8;
  border-radius: 0 0 4px 4px;
}

:global(html.dark) .laptop-thumb {
  background-color: #64748b;
}

.laptop-feet {
  width: 84%;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
}

.laptop-feet span {
  width: 30px;
  height: 3px;
  background-color: #64748b;
  border-radius: 0 0 3px 3px;
}

/* Upright Tablet overlapping the lower-right corner of the laptop */
.mockup-tablet {
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 4;
  width: 34%;
  background-color: #0b1120;
  border: 2px solid #94a3b8;
  border-radius: 16px;
  padding: 7px;
  outline: 3px solid var(--lp-bg);
}

.tablet-camera {
  display: block;
  width: 3px;
  height: 3px;
  border-radius: 999px;
  background-color: #475569;
  margin: 0 auto 4px;
}

.tablet-screen {
  position: relative;
  aspect-ratio: 3 / 4;
  background-color: #ffffff;
  border-radius: 9px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tablet-home-bar {
  position: absolute;
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%);
  width: 34%;
  height: 3px;
  border-radius: 999px;
  background-color: rgba(8, 17, 47, 0.35);
  pointer-events: none;
}

.device-screen-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}

.media-fallback {
  padding: 16px;
  text-align: center;
  font-size: 0.82rem;
  color: #505874;
}

@media (max-width: 1040px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 44px;
  }

  .device-stage {
    max-width: 680px;
    margin-inline: auto;
  }
}

@media (max-width: 640px) {
  .hero-inner {
    padding-top: 32px;
    padding-bottom: 52px;
  }

  .mat-tab {
    min-height: 44px;
    padding: 8px 10px;
  }

  .device-stage {
    padding-right: 9%;
  }

  .laptop-lid {
    padding: 6px 6px 7px;
    border-radius: 10px 10px 2px 2px;
  }

  .laptop-notch {
    top: 6px;
    width: 38px;
    height: 6px;
  }

  .laptop-base {
    height: 10px;
  }

  .mockup-tablet {
    width: 32%;
    padding: 5px;
    border-radius: 12px;
  }

  .tablet-screen {
    border-radius: 7px;
  }
}
</style>

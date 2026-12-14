<script setup>
import { computed, ref } from 'vue'
import AnimatedNumber from '../components/AnimatedNumber.vue'
import ChartCanvas from '../components/ChartCanvas.vue'
import {
  ARCHITECTURE_TIERS,
  CANDIDATE_MODELS,
  ENGAGEMENT_STATES,
  PIPELINE_STAGES,
  RATING_BANDS_TABLE8,
} from '../data/researchData'

const props = defineProps({
  isDark: { type: Boolean, default: false },
})

const activeStageIdx = ref(4)
const vizTab = ref(0)
const diagramError = ref(false)
const activeStage = computed(() => PIPELINE_STAGES[activeStageIdx.value])

const vizTabs = [
  { id: 'overview', label: 'Detection & SVM Evolution' },
  { id: 'perclass', label: 'Per-Class F1 & Attention Matrix' },
  { id: 'tradeoff', label: 'Algorithm Trade-off (Table 51)' },
]

function onStageKeydown(e, idx) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    activeStageIdx.value = (idx + 1) % PIPELINE_STAGES.length
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    activeStageIdx.value = (idx - 1 + PIPELINE_STAGES.length) % PIPELINE_STAGES.length
  } else if (e.key === 'Home') {
    e.preventDefault()
    activeStageIdx.value = 0
  } else if (e.key === 'End') {
    e.preventDefault()
    activeStageIdx.value = PIPELINE_STAGES.length - 1
  }
}

function onVizKeydown(e, idx) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    vizTab.value = (idx + 1) % vizTabs.length
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    vizTab.value = (idx - 1 + vizTabs.length) % vizTabs.length
  } else if (e.key === 'Home') {
    e.preventDefault()
    vizTab.value = 0
  } else if (e.key === 'End') {
    e.preventDefault()
    vizTab.value = vizTabs.length - 1
  }
}

const chartInk = computed(() => (props.isDark ? '#F1F5F9' : '#08112F'))
const chartMuted = computed(() => (props.isDark ? '#9AA7BD' : '#505874'))
const chartGrid = computed(() => (props.isDark ? '#222F4D' : '#DCE3EE'))
const chartBorder = computed(() => (props.isDark ? '#334263' : '#CCD4DE'))

const modelHeroKpis = [
  { value: 91.98, decimals: 2, suffix: '%', label: 'YOLOv11n mAP@50', sub: 'SCUT-HEAD 1,000-image test' },
  { value: 80.0, decimals: 1, suffix: '%', label: 'Deployed Macro F1', sub: '75.50% Acc · 2,945 SC+DIPSER rows' },
  { value: 15, decimals: 0, suffix: 'x', label: 'Engaged Recall Lift', sub: '3.80% to 56.90% in-person' },
  { value: 5.0, decimals: 1, suffix: ' ms', label: 'RBF-SVM Latency', sub: 'vs. 42 ms HistGB, 194 ms ExtraTrees' },
]

const yoloData = computed(() => ({
  labels: ['Precision', 'Recall', 'mAP@50', 'mAP@50-95'],
  datasets: [
    {
      label: 'YOLOv11n V2 (%)',
      data: [91.05, 87.32, 91.98, 45.91],
      backgroundColor: ['#5A77DF', '#3E53A0', props.isDark ? '#92A6FF' : '#08112F', '#94A3B8'],
      borderRadius: 6,
      barPercentage: 0.54,
    },
  ],
}))

const yoloOptions = computed(() => ({
  scales: {
    y: {
      min: 0,
      max: 108,
      ticks: { stepSize: 20, color: chartMuted.value, font: { size: 11.5 }, callback: (v) => (v <= 100 ? `${v}%` : '') },
      grid: { color: chartGrid.value },
      border: { display: false },
    },
    x: {
      ticks: { color: chartInk.value, font: { size: 12, weight: '600' } },
      grid: { display: false },
      border: { color: chartBorder.value },
    },
  },
}))

const svmData = computed(() => ({
  labels: [
    ['C2 · DAiSEE', '5-feat (Rej.)'],
    ['C3 · SC 5-feat', 'pHash <= 1'],
    ['C4 · SC 25-feat', 'Webcam'],
    ['C5 · Deployed', 'SC + DIPSER'],
  ],
  datasets: [
    {
      label: 'Accuracy (%)',
      data: [24.39, 89.53, 95.5, 75.5],
      backgroundColor: '#5A77DF',
      borderRadius: 6,
      barPercentage: 0.72,
      categoryPercentage: 0.68,
    },
    {
      label: 'Macro F1 (%)',
      data: [21.09, 89.41, 95.12, 80.0],
      backgroundColor: props.isDark ? '#92A6FF' : '#08112F',
      borderRadius: 6,
      barPercentage: 0.72,
      categoryPercentage: 0.68,
    },
  ],
}))

const svmOptions = computed(() => ({
  plugins: {
    legend: {
      display: true,
      position: 'top',
      align: 'end',
    },
  },
  scales: {
    y: {
      min: 0,
      max: 110,
      ticks: { stepSize: 20, color: chartMuted.value, font: { size: 11.5 }, callback: (v) => (v <= 100 ? `${v}%` : '') },
      grid: { color: chartGrid.value },
      border: { display: false },
    },
    x: {
      ticks: { color: chartInk.value, font: { size: 11, weight: '600' } },
      grid: { display: false },
      border: { color: chartBorder.value },
    },
  },
}))

const perClassData = computed(() => ({
  labels: ['Confused', 'Drowsy', 'LookingAway', 'Engaged', 'Bored (weakest)'],
  datasets: [
    {
      label: 'Per-Class F1 (%)',
      data: [91.3, 90.3, 86.7, 73.8, 58.1],
      backgroundColor: ['#5A77DF', '#3E53A0', '#323958', props.isDark ? '#92A6FF' : '#08112F', '#C73448'],
      borderRadius: 6,
      barPercentage: 0.58,
    },
  ],
}))

const perClassOptions = computed(() => ({
  indexAxis: 'y',
  scales: {
    x: {
      min: 0,
      max: 110,
      ticks: { stepSize: 20, color: chartMuted.value, font: { size: 11.5 }, callback: (v) => (v <= 100 ? `${v}%` : '') },
      grid: { color: chartGrid.value },
      border: { display: false },
    },
    y: {
      ticks: { color: chartInk.value, font: { size: 12.5, weight: '600' } },
      grid: { display: false },
      border: { color: chartBorder.value },
    },
  },
}))
</script>

<template>
  <!-- Focused Capstone Element: 7-stage pipeline, classroom layout + Table 8, tabbed ML visualizations, and open 3-tier architecture -->
  <section id="capstone" class="band band--white">
    <div class="lp-container">
      <div class="section-head" data-reveal>
        <div class="section-head-copy">
          <p class="section-kicker">06 · Capstone Element · ML / AI, Algorithms &amp; Data Visualization</p>
          <h2 class="display-h2">Hierarchical computer vision, RBF-SVM classification, and slide analytics.</h2>
        </div>
      </div>

      <!-- 1. Interactive 7-Stage Pipeline + Compact State Legend -->
      <div class="pipe-rail" role="tablist" aria-label="ML and computer vision pipeline stages" data-reveal>
        <button
          v-for="(st, idx) in PIPELINE_STAGES"
          :key="st.num"
          type="button"
          role="tab"
          :aria-selected="String(idx === activeStageIdx)"
          :class="['stage-btn', { 'is-active': idx === activeStageIdx }]"
          @click="activeStageIdx = idx"
          @keydown="onStageKeydown($event, idx)"
        >
          <span class="st-num t-num">{{ st.num }}</span>
          <span class="st-name">{{ st.name }}</span>
          <span class="st-sub">{{ st.sub }}</span>
        </button>
      </div>

      <div class="stage-detail" role="tabpanel" data-reveal>
        <div class="sd-left">
          <span class="sd-num t-num">Stage {{ activeStage.num }} · {{ activeStage.sub }}</span>
          <h3 class="display-h3">{{ activeStage.name }}</h3>
        </div>
        <div class="sd-right">
          <p class="sd-role">{{ activeStage.role }}</p>
          <p class="sd-privacy">{{ activeStage.privacy }}</p>
        </div>
      </div>

      <div class="state-legend" data-reveal>
        <span class="legend-title">Classified states:</span>
        <ul class="legend-items">
          <li v-for="s in ENGAGEMENT_STATES" :key="s.name" class="legend-item">
            <span class="state-swatch" :style="{ backgroundColor: s.color }" aria-hidden="true" />
            <span>{{ s.name }}</span>
          </li>
        </ul>
        <span class="legend-fallback">Occluded faces remain <strong>Unclassified</strong></span>
      </div>

      <!-- 2. Classroom Setup + Features, Formulas & Table 8 -->
      <div class="geo-split" data-reveal>
        <figure class="geo-figure">
          <div class="geo-img-frame">
            <div v-if="diagramError" class="media-fallback" role="alert">
              Classroom camera diagram unavailable.
            </div>
            <img
              v-else
              src="/assets/diagram_classroom_layout.png"
              width="1394"
              height="1128"
              loading="lazy"
              decoding="async"
              alt="TAGAD 3-camera smart classroom layout showing Front, Left, and Right TP-Link VIGI C440I cameras"
              class="geo-img"
              @error="diagramError = true"
            />
          </div>
          <figcaption class="geo-cap">
            <strong>Figure 4 · 3-Camera Classroom Setup</strong>
            <span>Front, Left &amp; Right VIGI C440I 1080p PoE · 3.0 FPS/cam · 2 to 5 m optimal range</span>
          </figcaption>
        </figure>

        <div class="geo-specs">
          <div class="spec-group">
            <span class="spec-kicker">35 anonymous numeric features (Table 10)</span>
            <dl class="feat-triad">
              <div class="feat-col">
                <dt>Head pose &amp; gaze</dt>
                <dd class="t-num">5</dd>
              </div>
              <div class="feat-col feat-col--sep">
                <dt>Facial blendshapes</dt>
                <dd class="t-num">20</dd>
              </div>
              <div class="feat-col feat-col--sep">
                <dt>10 s temporal stats</dt>
                <dd class="t-num">10</dd>
              </div>
            </dl>
          </div>

          <div class="spec-group spec-group--sep">
            <span class="spec-kicker">Slide scoring formulas (Eq. 2 to 4)</span>
            <div class="formula-stack">
              <code>DR_slide = (Confused + Bored + Disengaged) / N_total × 100</code>
              <code>ES_slide = 100 - DR_slide   |   Alert triggers when DR_slide &gt; 50%</code>
            </div>
          </div>

          <div class="spec-group spec-group--sep">
            <span class="spec-kicker">Instructional recommendation bands (Table 8)</span>
            <div class="bands-list">
              <div v-for="b in RATING_BANDS_TABLE8" :key="b.rating" class="band-row">
                <span class="band-dot" :style="{ backgroundColor: b.color }" aria-hidden="true" />
                <div class="band-copy">
                  <div class="band-top">
                    <strong>{{ b.rating }}</strong>
                    <span class="band-range t-num">{{ b.range }}</span>
                  </div>
                  <p>{{ b.advice }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Focused Tabbed ML Data Visualizations -->
      <div class="ml-viz-section" data-reveal>
        <div class="viz-head">
          <div>
            <span class="spec-kicker">ML / AI validation &amp; data visualization (Tables 49 to 55)</span>
            <h3 class="display-h3">Leakage-free 5-fold StratifiedGroupKFold benchmarks</h3>
          </div>

          <div class="viz-tabs" role="tablist" aria-label="ML benchmark views">
            <button
              v-for="(t, idx) in vizTabs"
              :key="t.id"
              type="button"
              role="tab"
              :aria-selected="String(idx === vizTab)"
              :class="['viz-tab', { 'is-active': idx === vizTab }]"
              @click="vizTab = idx"
              @keydown="onVizKeydown($event, idx)"
            >
              {{ t.label }}
            </button>
          </div>
        </div>

        <div class="kpi-hairline-strip">
          <div v-for="(m, idx) in modelHeroKpis" :key="m.label" :class="['kpi-col', { 'kpi-col--sep': idx > 0 }]">
            <div :class="['kpi-num', { 'kpi-num--accent': idx === 0 || idx === 2 }]">
              <AnimatedNumber :value="m.value" :decimals="m.decimals" :suffix="m.suffix" />
            </div>
            <h4>{{ m.label }}</h4>
            <p>{{ m.sub }}</p>
          </div>
        </div>

        <!-- Tab 0: Detection & SVM Evolution -->
        <div v-if="vizTab === 0" class="charts-duo" role="tabpanel">
          <div class="chart-col">
            <div class="chart-head">
              <h4>YOLOv11n V2 Head Detector</h4>
              <span>SCUT-HEAD A+B · 1,000-image test split (Table 49)</span>
            </div>
            <div class="chart-box">
              <ChartCanvas
                :data="yoloData"
                :options="yoloOptions"
                :value-decimals="1"
                :label-color="chartInk"
                aria-label="YOLOv11n V2 precision, recall, mAP@50, and mAP@50-95 percentages"
              />
            </div>
          </div>

          <div class="chart-col chart-col--sep">
            <div class="chart-head">
              <h4>State SVM Progression Across Spiral Cycles</h4>
              <span>Deployed C5 achieves 15x in-person Engaged recall (Table 50)</span>
            </div>
            <div class="chart-box">
              <ChartCanvas
                :data="svmData"
                :options="svmOptions"
                :value-decimals="1"
                :label-color="chartInk"
                aria-label="Accuracy and Macro F1 across Spiral Cycles 2 through 5"
              />
            </div>
          </div>
        </div>

        <!-- Tab 1: Per-Class F1 & Attention Matrix -->
        <div v-else-if="vizTab === 1" class="perclass-split" role="tabpanel">
          <div>
            <div class="chart-head">
              <h4>Per-Class F1-Score (Deployed Rich State SVM)</h4>
              <span>2,945 SC + DIPSER rows · 80.00% Macro F1 (Table 52)</span>
            </div>
            <div class="chart-box chart-box--tall">
              <ChartCanvas
                :data="perClassData"
                :options="perClassOptions"
                :value-decimals="1"
                :label-color="chartInk"
                aria-label="Per-class F1 scores for Confused, Drowsy, LookingAway, Engaged, and Bored"
              />
            </div>
            <p class="honest-caveat">
              <strong>Caveat:</strong> Bored (58.1% F1) overlaps with calm listening and is read cautiously rather than as a standalone alert.
            </p>
          </div>

          <div class="perclass-right">
            <div class="sub-block-top">
              <div>
                <span class="spec-kicker">Separate subtask · 20 unseen DIPSER subjects</span>
                <h4>Temporal Attention SVM (10 features)</h4>
              </div>
              <div class="sub-score t-num">
                <strong>77.55%</strong>
                <span>Acc · 66.04% Macro F1</span>
              </div>
            </div>

            <div class="table-scroll">
              <table class="cm-table">
                <thead>
                  <tr>
                    <th scope="col">Actual \ Predicted</th>
                    <th scope="col">HigherAttention</th>
                    <th scope="col">LowerAttention</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">HigherAttention</th>
                    <td class="cm-hit t-num">393 (TP)</td>
                    <td class="t-num">72 (FP)</td>
                  </tr>
                  <tr>
                    <th scope="row">LowerAttention</th>
                    <td class="t-num">58 (FN)</td>
                    <td class="cm-hit t-num">56 (TN)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="sub-note">
              Refines active Engaged (HigherAttention, 85.81% F1) vs. passive Attentive (LowerAttention, 46.28% F1). Reported separately from State SVM (Tables 53 to 55).
            </p>
          </div>
        </div>

        <!-- Tab 2: Candidate Algorithm Trade-off -->
        <div v-else class="table-scroll" role="tabpanel" tabindex="0" aria-label="Candidate ML algorithm comparison">
          <table class="cand-table">
            <thead>
              <tr>
                <th scope="col">Candidate Algorithm</th>
                <th scope="col">Accuracy</th>
                <th scope="col">Macro F1</th>
                <th scope="col">Engaged Recall</th>
                <th scope="col">Bored Recall</th>
                <th scope="col">ms / Face</th>
                <th scope="col">Selection Decision</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in CANDIDATE_MODELS" :key="c.model" :class="{ 'row-deployed': c.deployed }">
                <th scope="row">{{ c.model }}</th>
                <td class="t-num">{{ c.accuracy }}</td>
                <td class="t-num">{{ c.macroF1 }}</td>
                <td class="t-num">{{ c.engagedRecall }}</td>
                <td class="t-num">{{ c.boredRecall }}</td>
                <td class="t-num">{{ c.latency }}</td>
                <td>{{ c.decision }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 4. Open Three-Tier Hybrid Edge-Cloud Architecture -->
      <div class="arch-section" data-reveal>
        <div class="arch-head">
          <h3 class="display-h3">Three-tier hybrid edge-cloud architecture</h3>
          <span class="arch-meta">Figure 9 · Zero port forwarding · 26 PostgreSQL tables</span>
        </div>

        <div class="arch-columns">
          <article
            v-for="(tier, idx) in ARCHITECTURE_TIERS"
            :key="tier.num"
            :class="['arch-col', { 'arch-col--sep': idx > 0 }]"
          >
            <div class="arch-col-top">
              <span class="arch-num t-num">/{{ tier.num }}</span>
              <span class="arch-stack">{{ tier.stack }}</span>
            </div>
            <h4>{{ tier.title }}</h4>
            <p>{{ tier.desc }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pipe-rail {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  border-bottom: 1px solid var(--lp-border);
}

.stage-btn {
  text-align: left;
  background-color: transparent;
  border: none;
  border-bottom: 3px solid transparent;
  margin-bottom: -2px;
  padding: 14px 10px 16px;
  min-height: 44px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: background-color 160ms ease, border-color 160ms ease;
}

.stage-btn:hover {
  background-color: var(--lp-bg-alt);
}

.stage-btn.is-active {
  border-bottom-color: var(--lp-primary-dark);
  background-color: var(--lp-tint-1);
}

.st-num {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.st-name {
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--lp-ink);
}

.st-sub {
  font-size: 0.74rem;
  color: var(--lp-ink-muted);
}

.stage-detail {
  padding: 24px 0 28px;
  border-bottom: 1px solid var(--lp-border);
  display: grid;
  grid-template-columns: minmax(190px, 0.28fr) 1fr;
  gap: 32px;
  align-items: start;
}

.sd-num {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--lp-primary-dark);
  margin-bottom: 4px;
}

.sd-role {
  font-size: 1rem;
  line-height: 1.58;
  color: var(--lp-ink);
  font-weight: 500;
  margin: 0 0 6px;
}

.sd-privacy {
  font-size: 0.88rem;
  line-height: 1.54;
  color: var(--lp-ink-muted);
  margin: 0;
}

.state-legend {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px 22px;
  padding: 18px 0;
  border-bottom: 1px solid var(--lp-border);
  margin-bottom: 56px;
  font-size: 0.86rem;
}

.legend-title {
  font-weight: 700;
  color: var(--lp-ink);
}

.legend-items {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-weight: 500;
  color: var(--lp-ink-secondary);
}

.state-swatch {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  flex-shrink: 0;
}

.legend-fallback {
  margin-left: auto;
  color: var(--lp-ink-muted);
}

.geo-split {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 48px;
  align-items: start;
  margin-bottom: 68px;
}

.geo-figure {
  margin: 0;
}

.geo-img-frame {
  border-radius: 14px;
  border: 1px solid var(--lp-border);
  background-color: #ffffff;
  padding: 12px;
  overflow: hidden;
}

.geo-img {
  width: 100%;
  height: auto;
  object-fit: contain;
}

.media-fallback {
  padding: 28px;
  text-align: center;
  font-size: 0.9rem;
  color: #505874;
}

.geo-cap {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.geo-cap strong {
  font-family: var(--font-display);
  font-size: 0.94rem;
  color: var(--lp-ink);
}

.geo-cap span {
  font-size: 0.82rem;
  color: var(--lp-ink-muted);
}

.geo-specs {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.spec-group--sep {
  padding-top: 20px;
  border-top: 1px solid var(--lp-border);
}

.spec-kicker {
  display: block;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--lp-primary-dark);
  margin-bottom: 10px;
}

.feat-triad {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.feat-col {
  display: flex;
  flex-direction: column-reverse;
  gap: 2px;
}

.feat-col--sep {
  padding-left: 18px;
  border-left: 1px solid var(--lp-border);
}

.feat-col dd {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.85rem;
  font-weight: 700;
  line-height: 1;
  color: var(--lp-primary-dark);
}

.feat-col dt {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--lp-ink-secondary);
}

.formula-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.formula-stack code {
  font-family: var(--font-mono);
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--lp-ink);
  overflow-x: auto;
}

.bands-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.band-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.band-dot {
  width: 9px;
  height: 9px;
  border-radius: 2px;
  flex-shrink: 0;
  transform: translateY(-1px);
}

.band-copy {
  flex: 1;
}

.band-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.band-top strong {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--lp-ink);
}

.band-range {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.band-copy p {
  margin: 2px 0 0;
  font-size: 0.82rem;
  line-height: 1.46;
  color: var(--lp-ink-muted);
}

/* Tabbed ML Benchmark Section */
.ml-viz-section {
  padding-top: 56px;
  border-top: 1px solid var(--lp-border);
  margin-bottom: 64px;
}

.viz-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 28px;
}

.viz-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 6px;
  border-bottom: 1px solid var(--lp-border);
}

.viz-tab {
  border: none;
  border-bottom: 2.5px solid transparent;
  margin-bottom: -1px;
  background: transparent;
  color: var(--lp-ink-muted);
  font-size: 0.85rem;
  font-weight: 600;
  min-height: 44px;
  padding: 8px 14px;
  transition: color 160ms ease, border-color 160ms ease;
}

.viz-tab:hover {
  color: var(--lp-ink);
}

.viz-tab.is-active {
  color: var(--lp-primary-dark);
  border-bottom-color: var(--lp-primary-dark);
}

.kpi-hairline-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--lp-border);
  border-bottom: 1px solid var(--lp-border);
  padding-block: 24px;
  margin-bottom: 36px;
}

.kpi-col {
  padding-right: 20px;
}

.kpi-col--sep {
  padding-left: 22px;
  border-left: 1px solid var(--lp-border);
}

.kpi-num {
  font-family: var(--font-display);
  font-size: 2.15rem;
  font-weight: 700;
  line-height: 1.05;
  color: var(--lp-ink);
  margin-bottom: 6px;
}

.kpi-num--accent {
  color: var(--lp-primary-dark);
}

.kpi-col h4 {
  font-family: var(--font-display);
  font-size: 0.96rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 3px;
}

.kpi-col p {
  font-size: 0.8rem;
  color: var(--lp-ink-muted);
  margin: 0;
}

.charts-duo {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 36px;
}

.chart-col--sep {
  padding-left: 36px;
  border-left: 1px solid var(--lp-border);
}

.chart-head {
  margin-bottom: 16px;
}

.chart-head h4 {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 3px;
}

.chart-head span {
  font-size: 0.82rem;
  color: var(--lp-ink-muted);
}

.chart-box {
  height: 256px;
}

.chart-box--tall {
  height: 270px;
}

.perclass-split {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 44px;
  align-items: start;
}

.honest-caveat {
  margin: 16px 0 0;
  padding-top: 12px;
  border-top: 1px solid var(--lp-border);
  font-size: 0.85rem;
  line-height: 1.54;
  color: var(--lp-ink-secondary);
}

.perclass-right {
  padding-left: 44px;
  border-left: 1px solid var(--lp-border);
}

.sub-block-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.sub-block-top h4 {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0;
}

.sub-score {
  text-align: right;
  flex-shrink: 0;
}

.sub-score strong {
  display: block;
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1;
  color: var(--lp-primary-dark);
}

.sub-score span {
  font-size: 0.78rem;
  color: var(--lp-ink-muted);
}

.table-scroll {
  overflow-x: auto;
}

.cm-table,
.cand-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.89rem;
}

.cand-table {
  min-width: 740px;
}

.cm-table th,
.cm-table td,
.cand-table th,
.cand-table td {
  padding: 12px 14px;
  text-align: left;
  border-bottom: 1px solid var(--lp-border-soft);
}

.cm-table thead th,
.cand-table thead th {
  font-size: 0.79rem;
  font-weight: 700;
  color: var(--lp-ink-muted);
  border-top: 1px solid var(--lp-border);
  border-bottom: 1.5px solid var(--lp-border);
}

.cm-table tbody th,
.cand-table tbody th {
  font-weight: 600;
  color: var(--lp-ink);
}

.cm-table td,
.cand-table td {
  color: var(--lp-ink-secondary);
}

.cm-hit,
.row-deployed th,
.row-deployed td {
  background-color: var(--lp-tint-1);
  color: var(--lp-ink) !important;
  font-weight: 600;
}

.sub-note {
  font-size: 0.83rem;
  line-height: 1.54;
  color: var(--lp-ink-muted);
  margin: 14px 0 0;
}

/* Open 3-tier architecture strip */
.arch-section {
  padding-top: 52px;
  border-top: 1px solid var(--lp-border);
}

.arch-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 22px;
}

.arch-meta {
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--lp-ink-muted);
}

.arch-columns {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--lp-border);
  border-bottom: 1px solid var(--lp-border);
}

.arch-col {
  padding: 26px 28px 26px 0;
}

.arch-col--sep {
  padding-left: 28px;
  border-left: 1px solid var(--lp-border);
}

.arch-col-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.arch-num {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.arch-stack {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--lp-ink-muted);
}

.arch-col h4 {
  font-family: var(--font-display);
  font-size: 1.12rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 8px;
}

.arch-col p {
  font-size: 0.88rem;
  line-height: 1.56;
  color: var(--lp-ink-secondary);
  margin: 0;
}

@media (max-width: 1080px) {
  .pipe-rail {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .kpi-hairline-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 24px;
  }

  .kpi-col--sep {
    border-left: none;
    padding-left: 0;
  }

  .geo-split,
  .charts-duo,
  .perclass-split,
  .arch-columns {
    grid-template-columns: 1fr;
  }

  .chart-col--sep,
  .perclass-right {
    padding-left: 0;
    padding-top: 28px;
    border-left: none;
    border-top: 1px solid var(--lp-border);
  }

  .arch-col {
    padding: 20px 0;
  }

  .arch-col--sep {
    padding-left: 0;
    border-left: none;
    border-top: 1px solid var(--lp-border);
  }
}

@media (max-width: 640px) {
  .pipe-rail {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .stage-detail,
  .feat-triad,
  .kpi-hairline-strip {
    grid-template-columns: 1fr;
  }

  .legend-fallback {
    margin-left: 0;
  }

  .feat-col--sep {
    padding-left: 0;
    padding-top: 12px;
    border-left: none;
    border-top: 1px solid var(--lp-border-soft);
  }
}
</style>

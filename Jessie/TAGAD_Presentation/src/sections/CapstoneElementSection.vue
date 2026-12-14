<script setup>
import { computed } from 'vue'
import ChartCanvas from '../components/ChartCanvas.vue'
import { ENGAGEMENT_STATES } from '../data/researchData'

const props = defineProps({
  isDark: { type: Boolean, default: false },
})

const chartInk = computed(() => (props.isDark ? '#F1F5F9' : '#08112F'))
const chartMuted = computed(() => (props.isDark ? '#9AA7BD' : '#505874'))
const chartGrid = computed(() => (props.isDark ? '#222F4D' : '#DCE3EE'))
const chartBorder = computed(() => (props.isDark ? '#334263' : '#CCD4DE'))

const algorithms = [
  { num: '01', name: 'YOLOv11n', desc: 'finds heads' },
  { num: '02', name: 'MediaPipe', desc: 'takes 25 face measurements (pretrained)' },
  { num: '03', name: 'Rich State SVM', desc: 'classifies the state' },
  { num: '04', name: 'Attention SVM', desc: 'separates Engaged from Attentive' },
]

const improvements = [
  {
    metric: '24.39%',
    text: 'Changed our first dataset (DAiSEE, 24.39% accuracy)',
  },
  {
    metric: '89.53% → 95.50%',
    text: 'Added 20 facial movement features: 89.53% to 95.50%',
  },
  {
    metric: '3.80% → 56.90%',
    text: 'Added in-person data: Engaged recall 3.80% to 56.90%',
  },
]

const resultsChartData = computed(() => ({
  labels: [
    'Head mAP@50',
    'State Macro F1',
    'State Accuracy',
    'Attention Acc.',
    'Attention F1',
  ],
  datasets: [
    {
      label: 'Score (%)',
      data: [91.98, 80.0, 75.5, 77.55, 66.04],
      backgroundColor: [
        '#5A77DF',
        '#3E53A0',
        '#3E53A0',
        props.isDark ? '#92A6FF' : '#08112F',
        props.isDark ? '#7C94F5' : '#323958',
      ],
      borderRadius: 6,
      barPercentage: 0.62,
    },
  ],
}))

const resultsChartOptions = computed(() => ({
  indexAxis: 'y',
  scales: {
    x: {
      min: 0,
      max: 118,
      ticks: {
        stepSize: 25,
        color: chartMuted.value,
        font: { size: 11 },
        callback: (v) => (v <= 100 ? `${v}%` : ''),
      },
      grid: { color: chartGrid.value },
      border: { display: false },
    },
    y: {
      ticks: { color: chartInk.value, font: { size: 11.5, weight: '600' } },
      grid: { display: false },
      border: { color: chartBorder.value },
    },
  },
}))
</script>

<template>
  <section id="capstone" class="band band--white band--tight">
    <div class="lp-container">
      <div class="section-head slide-head" data-reveal>
        <div class="section-head-copy">
          <p class="section-kicker">06 · Capstone Element · Machine Learning</p>
          <h2 class="display-h2">Machine Learning: How TAGAD Works</h2>
        </div>
      </div>

      <!-- Three-Column Slide Body -->
      <div class="ml-grid" data-reveal>
        <!-- Column 1: How We Apply ML -->
        <div class="ml-col">
          <span class="col-num t-num">/01</span>
          <h3 class="col-title">How We Apply ML</h3>
          <ul class="ml-list">
            <li>Detects student heads</li>
            <li>Classifies each student as Engaged, Attentive, Confused, Bored, or Disengaged</li>
          </ul>

          <div class="state-chips" aria-label="Five engagement states">
            <span v-for="s in ENGAGEMENT_STATES" :key="s.name" class="state-chip">
              <span class="state-dot" :style="{ backgroundColor: s.color }" aria-hidden="true" />
              {{ s.name }}
            </span>
          </div>
        </div>

        <!-- Column 2: Algorithms We Use -->
        <div class="ml-col ml-col--sep">
          <span class="col-num t-num">/02</span>
          <h3 class="col-title">Algorithms We Use</h3>
          <ol class="algo-list">
            <li v-for="algo in algorithms" :key="algo.num" class="algo-item">
              <span class="algo-num t-num">{{ algo.num }}</span>
              <p><strong>{{ algo.name }}:</strong> {{ algo.desc }}</p>
            </li>
          </ol>
        </div>

        <!-- Column 3: Results (chart) -->
        <div class="ml-col ml-col--sep">
          <span class="col-num t-num">/03</span>
          <h3 class="col-title">Results</h3>

          <div class="chart-box">
            <ChartCanvas
              :data="resultsChartData"
              :options="resultsChartOptions"
              :value-decimals="2"
              :label-color="chartInk"
              aria-label="Head detection 91.98% mAP@50, State classification 75.50% accuracy and 80.00% macro F1, Attention SVM 77.55% accuracy and 66.04% macro F1"
            />
          </div>

          <ul class="result-lines">
            <li><strong>Head detection:</strong> <span class="t-num">91.98% mAP@50</span></li>
            <li><strong>State classification:</strong> <span class="t-num">75.50% accuracy, 80.00% macro F1</span></li>
            <li><strong>Engaged or Attentive:</strong> <span class="t-num">77.55% accuracy, 66.04% macro F1</span></li>
          </ul>
        </div>
      </div>

      <!-- Bottom Strip: What We Improved -->
      <div class="improve-strip" data-reveal style="--reveal-delay: 60ms">
        <div class="improve-label">
          <span class="spec-kicker">What We Improved</span>
        </div>

        <div class="improve-cols">
          <div
            v-for="(item, idx) in improvements"
            :key="item.metric"
            :class="['improve-col', { 'improve-col--sep': idx > 0 }]"
          >
            <span class="improve-metric t-num">{{ item.metric }}</span>
            <p>{{ item.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.slide-head {
  margin-bottom: 34px;
}

.ml-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1fr) minmax(0, 1.3fr);
  gap: 32px;
  padding-top: 28px;
  padding-bottom: 32px;
  border-top: 1px solid var(--lp-border);
  border-bottom: 1px solid var(--lp-border);
  align-items: start;
}

.ml-col--sep {
  padding-left: 32px;
  border-left: 1px solid var(--lp-border);
}

.col-num {
  display: block;
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
  margin-bottom: 4px;
}

.col-title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 16px;
}

.ml-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ml-list li {
  font-size: 0.95rem;
  line-height: 1.56;
  color: var(--lp-ink-secondary);
}

.state-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--lp-border-soft);
}

.state-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 6px;
  background-color: var(--lp-bg-alt);
  border: 1px solid var(--lp-border-soft);
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--lp-ink-secondary);
}

.state-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  flex-shrink: 0;
}

.algo-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.algo-item {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--lp-border-soft);
}

.algo-item:first-child {
  padding-top: 0;
  border-top: none;
}

.algo-num {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
  flex-shrink: 0;
}

.algo-item p {
  margin: 0;
  font-size: 0.93rem;
  line-height: 1.5;
  color: var(--lp-ink-secondary);
}

.algo-item strong {
  color: var(--lp-ink);
}

.chart-box {
  height: 224px;
  margin-bottom: 14px;
}

.result-lines {
  list-style: none;
  margin: 0;
  padding: 12px 0 0;
  border-top: 1px solid var(--lp-border-soft);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.result-lines li {
  font-size: 0.86rem;
  line-height: 1.48;
  color: var(--lp-ink-secondary);
}

.result-lines strong {
  color: var(--lp-ink);
}

/* Bottom Strip: What We Improved */
.improve-strip {
  margin-top: 24px;
  background-color: var(--lp-tint-1);
  border: 1px solid var(--lp-border);
  border-radius: 14px;
  padding: 20px 26px;
}

.improve-label {
  margin-bottom: 14px;
}

.spec-kicker {
  display: block;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.improve-cols {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.improve-col--sep {
  padding-left: 24px;
  border-left: 1px solid var(--lp-border);
}

.improve-metric {
  display: block;
  font-family: var(--font-display);
  font-size: 1.22rem;
  font-weight: 700;
  line-height: 1.15;
  color: var(--lp-primary-dark);
  margin-bottom: 4px;
}

.improve-col p {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.48;
  color: var(--lp-ink);
}

@media (max-width: 1080px) {
  .ml-grid,
  .improve-cols {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .ml-col--sep,
  .improve-col--sep {
    padding-left: 0;
    padding-top: 22px;
    border-left: none;
    border-top: 1px solid var(--lp-border);
  }
}
</style>

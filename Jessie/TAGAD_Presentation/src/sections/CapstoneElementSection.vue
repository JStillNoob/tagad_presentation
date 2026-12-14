<script setup>
import { computed, ref } from 'vue'
import AnimatedNumber from '../components/AnimatedNumber.vue'
import ChartCanvas from '../components/ChartCanvas.vue'
import {
  ENGAGEMENT_STATES,
  ML_EXPERIMENTS,
  PIPELINE_STAGES,
  RATING_BANDS_RULE_BASED,
  SYSTEM_VIZ_ITEMS,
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
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault()
    vizTab.value = (idx + 1) % vizTabs.length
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
  {
    value: 91.98,
    decimals: 2,
    suffix: '%',
    label: 'Head detection mAP@50',
    sub: 'SCUT-HEAD, 1,000 test images',
  },
  {
    value: 80.0,
    decimals: 1,
    suffix: '%',
    label: 'Final Model Macro F1',
    sub: '75.50% accuracy, 2,945 rows',
  },
  {
    value: 56.9,
    decimals: 2,
    suffix: '%',
    label: 'In-Person Engaged Recall',
    sub: 'Up from 3.80%',
  },
]

const yoloData = computed(() => ({
  labels: ['Precision', 'Recall', 'mAP@50', 'mAP@50-95'],
  datasets: [
    {
      label: 'Head Detector (%)',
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
      max: 112,
      ticks: {
        stepSize: 20,
        color: chartMuted.value,
        font: { size: 11.5 },
        callback: (v) => (v <= 100 ? `${v}%` : ''),
      },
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
    ['DAiSEE, 5 features', '(rejected)'],
    ['Student images,', '5 features'],
    ['Student images,', '25 features'],
    ['Final model,', 'in-person data'],
  ],
  datasets: [
    {
      label: 'Accuracy (%)',
      data: [24.39, 89.53, 95.5, 75.5],
      backgroundColor: '#5A77DF',
      borderRadius: 6,
      barPercentage: 0.86,
      categoryPercentage: 0.86,
    },
    {
      label: 'Macro F1 (%)',
      data: [21.09, 89.41, 95.12, 80.0],
      backgroundColor: props.isDark ? '#92A6FF' : '#08112F',
      borderRadius: 6,
      barPercentage: 0.86,
      categoryPercentage: 0.86,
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
      max: 114,
      ticks: {
        stepSize: 20,
        color: chartMuted.value,
        font: { size: 11.5 },
        callback: (v) => (v <= 100 ? `${v}%` : ''),
      },
      grid: { color: chartGrid.value },
      border: { display: false },
    },
    x: {
      ticks: { color: chartInk.value, font: { size: 10.5, weight: '600' } },
      grid: { display: false },
      border: { color: chartBorder.value },
    },
  },
}))

const perClassData = computed(() => ({
  labels: ['Confused', 'Drowsy', 'LookingAway', 'Engaged', 'Bored'],
  datasets: [
    {
      label: 'Per-State F1 (%)',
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
      max: 116,
      ticks: {
        stepSize: 20,
        color: chartMuted.value,
        font: { size: 11.5 },
        callback: (v) => (v <= 100 ? `${v}%` : ''),
      },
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
  <section id="capstone" class="band band--white">
    <div class="lp-container">
      <!-- Block 1: What ML Does + 8-Step Pipeline -->
      <div class="section-head" data-reveal>
        <div class="section-head-copy">
          <p class="section-kicker">06 · Capstone Element · Machine Learning &amp; Data Visualization</p>
          <h2 class="display-h2">How Our Machine Learning Works</h2>
          <p class="lead-copy">
            TAGAD detects student heads from three classroom cameras and classifies each visible student into five states: Engaged, Attentive, Confused, Bored, or Disengaged.
          </p>
        </div>

        <div class="takeaway-box" aria-label="Key takeaway">
          <span class="takeaway-num">5 States</span>
          <span class="takeaway-copy">Engaged, Attentive, Confused, Bored, or Disengaged — with no student images saved.</span>
        </div>
      </div>

      <!-- 8-Step Pipeline Flow Diagram -->
      <div class="pipe-rail" role="tablist" aria-label="Machine learning pipeline steps" data-reveal>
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
          <span class="st-top">
            <span class="st-num t-num">{{ st.num }}</span>
            <span v-if="idx < PIPELINE_STAGES.length - 1" class="st-arrow" aria-hidden="true">→</span>
          </span>
          <span class="st-name">{{ st.name }}</span>
          <span class="st-sub">{{ st.sub }}</span>
        </button>
      </div>

      <div class="stage-detail" role="tabpanel" data-reveal>
        <div class="sd-left">
          <span class="sd-num t-num">Step {{ activeStage.num }} · {{ activeStage.sub }}</span>
          <h3 class="display-h3">{{ activeStage.name }}</h3>
        </div>
        <div class="sd-right">
          <p class="sd-role">{{ activeStage.role }}</p>
          <p class="sd-detail">{{ activeStage.detail }}</p>
        </div>
      </div>

      <div class="state-legend" data-reveal>
        <span class="legend-title">Five classroom states:</span>
        <ul class="legend-items">
          <li v-for="s in ENGAGEMENT_STATES" :key="s.name" class="legend-item">
            <span class="state-swatch" :style="{ backgroundColor: s.color }" aria-hidden="true" />
            <span>{{ s.name }}</span>
          </li>
        </ul>
        <span class="legend-fallback">Blocked or turned faces stay <strong>Unclassified</strong></span>
      </div>

      <details class="speaker-notes" data-reveal>
        <summary>Speaker notes · Pipeline Overview</summary>
        <p>
          Here is the step-by-step path from the classroom to the dashboard. Three cameras send frames to YOLOv11n to find student heads, each head gets a temporary tracking ID, and MediaPipe measures 25 face features without saving any images. Our Rich State SVM classifies the main state, and only students marked Engaged go to the Attention SVM to split Engaged from Attentive. Finally, counts are grouped per slide and shown on the dashboard.
        </p>
      </details>

      <!-- Block 2: Training vs. Live Use & Why We Chose Each Tool -->
      <div class="ml-block" data-reveal>
        <div class="block-head">
          <div>
            <span class="spec-kicker">Model Setup and Tool Choices</span>
            <h3 class="display-h3">Training vs. Live Use and Why We Chose These Tools</h3>
          </div>
          <div class="takeaway-pill">
            <strong>Trained beforehand</strong> · Only prediction runs during live class
          </div>
        </div>

        <div class="two-col-grid">
          <div class="info-col">
            <h4>Training vs. Live Class Use</h4>
            <ul class="clean-list">
              <li><strong>Trained beforehand:</strong> YOLOv11n and both SVM models are trained before deployment and only run predictions during class.</li>
              <li><strong>Pretrained face tool:</strong> MediaPipe is already pretrained, so we use it directly to measure facial landmarks.</li>
            </ul>
          </div>

          <div class="info-col info-col--sep">
            <h4>Why We Chose These Three Tools</h4>
            <ul class="clean-list">
              <li><strong>YOLOv11n:</strong> Lightweight and fast enough for real-time head detection.</li>
              <li><strong>MediaPipe:</strong> Measures faces using numeric landmarks without storing student images.</li>
              <li><strong>SVM:</strong> The classifier named in our study objectives.</li>
            </ul>
          </div>
        </div>

        <details class="speaker-notes">
          <summary>Speaker notes · Training vs. Live Use</summary>
          <p>
            Nothing trains during a live class—we train YOLOv11n and both SVMs beforehand, and during class the computer only runs fast predictions. MediaPipe is already pretrained by Google. We picked YOLOv11n because it is lightweight for real-time use, MediaPipe because it turns faces into numbers without saving photos, and SVM because it is the classifier stated in our objectives.
          </p>
        </details>
      </div>

      <!-- Block 3: Our Experiments (Problem > Action > Result) -->
      <div class="ml-block" data-reveal>
        <div class="block-head">
          <div>
            <span class="spec-kicker">How We Improved the Classifier</span>
            <h3 class="display-h3">Our Machine Learning Experiments</h3>
          </div>
          <div class="takeaway-pill">
            <strong>3.80% → 56.90%</strong> · In-person Engaged recall after adding DIPSER data
          </div>
        </div>

        <div class="table-scroll" tabindex="0" role="region" aria-label="Machine learning experiments: problem, action, and result">
          <table class="exp-table">
            <thead>
              <tr>
                <th scope="col" class="col-step">#</th>
                <th scope="col">Problem</th>
                <th scope="col">Action</th>
                <th scope="col">Result</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="exp in ML_EXPERIMENTS" :key="exp.step">
                <th scope="row" class="col-step t-num">{{ exp.step }}</th>
                <td class="col-prob">{{ exp.problem }}</td>
                <td>{{ exp.action }}</td>
                <td class="col-res">{{ exp.result }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <details class="speaker-notes">
          <summary>Speaker notes · Our Experiments</summary>
          <p>
            We went through four main experiments to reach our final model. First, DAiSEE scored only 24.39%, so we changed the dataset. Second, a random split scored 94.67% but had near-duplicate images, so we rejected it and used 5-fold grouped cross-validation. Third, adding 20 facial blendshapes lifted accuracy from 89.53% to 95.50%. Fourth, when in-person Engaged recall was only 3.80%, we added DIPSER in-person data and camera-angle augmentation, raising it to 56.90%.
          </p>
        </details>
      </div>

      <!-- Block 4: Machine Learning Results — "How We Tested Our Models" -->
      <div class="ml-block" data-reveal>
        <div class="viz-head">
          <div>
            <span class="spec-kicker">Machine Learning Results</span>
            <h3 class="display-h3">How We Tested Our Models</h3>
          </div>

          <div class="viz-tabs" role="tablist" aria-label="Model test charts">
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

        <!-- Three Highlight Cards Only -->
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
              <h4>Head Detector Performance</h4>
              <span>SCUT-HEAD, 1,000 test images</span>
            </div>
            <div class="chart-box">
              <ChartCanvas
                :data="yoloData"
                :options="yoloOptions"
                :value-decimals="2"
                :label-color="chartInk"
                aria-label="Head detector Precision 91.05%, Recall 87.32%, mAP@50 91.98%, and mAP@50-95 45.91%"
              />
            </div>
          </div>

          <div class="chart-col chart-col--sep">
            <div class="chart-head">
              <h4>Model Progress: Accuracy &amp; Macro F1</h4>
              <span>Comparison across our four classifier stages</span>
            </div>
            <div class="chart-box">
              <ChartCanvas
                :data="svmData"
                :options="svmOptions"
                :value-decimals="2"
                :label-color="chartInk"
                aria-label="Accuracy and Macro F1 across DAiSEE, Student images 5 features, Student images 25 features, and Final model with in-person data"
              />
            </div>
            <p class="honest-note">
              <strong>Note:</strong> The final score is lower because its test is harder (it includes real in-person classroom data, not only webcam images).
            </p>
          </div>
        </div>

        <!-- Tab 1: Per-Class F1 & Attention Matrix -->
        <div v-else class="perclass-split" role="tabpanel">
          <div>
            <div class="chart-head">
              <h4>Per-State F1 Score</h4>
              <span>Final model across 2,945 rows (80.0% Macro F1)</span>
            </div>
            <div class="chart-box chart-box--tall">
              <ChartCanvas
                :data="perClassData"
                :options="perClassOptions"
                :value-decimals="2"
                :label-color="chartInk"
                aria-label="Per-state F1 scores: Confused 91.30%, Drowsy 90.30%, LookingAway 86.70%, Engaged 73.80%, and Bored 58.10%"
              />
            </div>
            <p class="honest-note">
              <strong>Note:</strong> LookingAway and Drowsy are shown as Disengaged in the system.
            </p>
          </div>

          <div class="perclass-right">
            <div class="sub-block-top">
              <div>
                <span class="spec-kicker">Engaged faces only</span>
                <h4>Attention SVM (Engaged or Attentive)</h4>
              </div>
              <div class="sub-score t-num">
                <strong>77.55%</strong>
                <span>Accuracy · 66.04% Macro F1</span>
              </div>
            </div>

            <div class="table-scroll">
              <table class="cm-table">
                <thead>
                  <tr>
                    <th scope="col">Actual \ Predicted</th>
                    <th scope="col">Predicted Higher</th>
                    <th scope="col">Predicted Lower</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Higher attention</th>
                    <td class="cm-hit t-num">393</td>
                    <td class="t-num">72</td>
                  </tr>
                  <tr>
                    <th scope="row">Lower attention</th>
                    <td class="t-num">58</td>
                    <td class="cm-hit t-num">56</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p class="honest-note">
              <strong>Note:</strong> Weak at detecting lower attention (56 predicted lower vs. 58 predicted higher).
            </p>
          </div>
        </div>

        <details class="speaker-notes">
          <summary>Speaker notes · How We Tested Our Models</summary>
          <p>
            Our head detector scored 91.98% mAP@50 on 1,000 SCUT-HEAD test images, with 91.05% precision and 87.32% recall. On the model progress chart, our final model scores 75.50% accuracy and 80.0% macro F1—lower than the 95.50% webcam model only because the final test is harder and includes real in-person classroom data, where Engaged recall rose from 3.80% to 56.90%. In the second tab, Confused, Drowsy, and LookingAway score highest, while LookingAway and Drowsy are shown together as Disengaged. Our Attention SVM gets 77.55% accuracy and 66.04% macro F1, though the matrix shows it is still weak at catching lower attention.
          </p>
        </details>
      </div>

      <!-- Block 5: Data Visualization in the System -->
      <div class="ml-block" data-reveal>
        <div class="block-head">
          <div>
            <span class="spec-kicker">Teacher Dashboard Outputs</span>
            <h3 class="display-h3">Data Visualization in the System</h3>
          </div>
          <div class="takeaway-pill">
            <strong>&gt;50% Disengagement Alert</strong> · Recommendations are rule-based, not ML
          </div>
        </div>

        <div class="geo-split">
          <div class="viz-left">
            <ul class="viz-bullets">
              <li v-for="item in SYSTEM_VIZ_ITEMS" :key="item.title">
                <strong>{{ item.title }}:</strong> {{ item.desc }}
              </li>
            </ul>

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
                  alt="Three-camera classroom setup with Front, Left, and Right VIGI C440I cameras"
                  class="geo-img"
                  @error="diagramError = true"
                />
              </div>
              <figcaption class="geo-cap">
                <strong>3-Camera Classroom Setup</strong>
                <span>Front, Left, and Right VIGI C440I cameras covering the classroom</span>
              </figcaption>
            </figure>
          </div>

          <div class="viz-right">
            <span class="spec-kicker">Rule-based suggestions (not produced by ML)</span>
            <h4 class="bands-heading">Teaching Recommendations by Engagement Score</h4>
            <p class="bands-lead">
              The system matches each slide’s engagement score to four fixed rules so teachers get clear next-step ideas.
            </p>

            <div class="bands-list">
              <div v-for="b in RATING_BANDS_RULE_BASED" :key="b.rating" class="band-row">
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

        <details class="speaker-notes">
          <summary>Speaker notes · Data Visualization in the System</summary>
          <p>
            Inside TAGAD, teachers see a donut chart of the five engagement states, a stacked bar chart and summary table for every slide, and a live alert whenever disengagement goes above 50%. One important detail: the teaching recommendations are rule-based using these four engagement score ranges—they are not generated by machine learning.
          </p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.takeaway-box {
  background-color: var(--lp-tint-1);
  border: 1px solid var(--lp-border);
  border-left: 3px solid var(--lp-primary-dark);
  border-radius: 10px;
  padding: 16px 20px;
  max-width: 340px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.takeaway-num {
  font-family: var(--font-display);
  font-size: 1.45rem;
  font-weight: 700;
  line-height: 1.1;
  color: var(--lp-primary-dark);
}

.takeaway-copy {
  font-size: 0.85rem;
  line-height: 1.48;
  color: var(--lp-ink-secondary);
}

/* 8-step Pipeline Rail */
.pipe-rail {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  border-bottom: 1px solid var(--lp-border);
}

.stage-btn {
  text-align: left;
  background-color: transparent;
  border: none;
  border-bottom: 3px solid transparent;
  margin-bottom: -2px;
  padding: 14px 8px 16px;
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

.st-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}

.st-num {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.st-arrow {
  font-size: 0.78rem;
  color: var(--lp-ink-muted);
}

.st-name {
  font-family: var(--font-display);
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--lp-ink);
  line-height: 1.2;
}

.st-sub {
  font-size: 0.72rem;
  color: var(--lp-ink-muted);
  line-height: 1.3;
}

.stage-detail {
  padding: 22px 0 24px;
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
  font-size: 0.98rem;
  line-height: 1.56;
  color: var(--lp-ink);
  font-weight: 500;
  margin: 0 0 5px;
}

.sd-detail {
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
  padding: 16px 0;
  border-bottom: 1px solid var(--lp-border);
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

/* Shared Section Blocks */
.ml-block {
  margin-top: 56px;
  padding-top: 48px;
  border-top: 1px solid var(--lp-border);
}

.block-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px 20px;
  margin-bottom: 24px;
}

.spec-kicker {
  display: block;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--lp-primary-dark);
  margin-bottom: 6px;
}

.takeaway-pill {
  background-color: var(--lp-tint-1);
  border: 1px solid var(--lp-border);
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 0.84rem;
  color: var(--lp-ink-secondary);
}

.takeaway-pill strong {
  color: var(--lp-primary-dark);
}

/* Training vs. Live Use & Tool Choices */
.two-col-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 36px;
  border-top: 1px solid var(--lp-border);
  border-bottom: 1px solid var(--lp-border);
  padding-block: 24px;
}

.info-col--sep {
  padding-left: 36px;
  border-left: 1px solid var(--lp-border);
}

.info-col h4 {
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 12px;
}

.clean-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.clean-list li {
  font-size: 0.91rem;
  line-height: 1.56;
  color: var(--lp-ink-secondary);
}

.clean-list strong {
  color: var(--lp-ink);
}

/* Experiments Table */
.table-scroll {
  overflow-x: auto;
}

.exp-table {
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.exp-table th,
.exp-table td {
  text-align: left;
  padding: 13px 14px;
  border-bottom: 1px solid var(--lp-border-soft);
  vertical-align: top;
}

.exp-table thead th {
  font-size: 0.79rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
  border-top: 1px solid var(--lp-border);
  border-bottom: 1.5px solid var(--lp-border);
}

.exp-table td {
  color: var(--lp-ink-secondary);
  line-height: 1.52;
}

.col-step {
  width: 48px;
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.col-prob {
  font-weight: 500;
  color: var(--lp-ink) !important;
}

.col-res {
  font-weight: 600;
  color: var(--lp-primary-dark) !important;
}

/* Tabbed ML Benchmark Section */
.viz-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 26px;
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
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--lp-border);
  border-bottom: 1px solid var(--lp-border);
  padding-block: 24px;
  margin-bottom: 34px;
}

.kpi-col {
  padding-right: 20px;
}

.kpi-col--sep {
  padding-left: 24px;
  border-left: 1px solid var(--lp-border);
}

.kpi-num {
  font-family: var(--font-display);
  font-size: 2.25rem;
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
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 3px;
}

.kpi-col p {
  font-size: 0.82rem;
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
  margin-bottom: 14px;
}

.chart-head h4 {
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 3px;
}

.chart-head span {
  font-size: 0.82rem;
  color: var(--lp-ink-muted);
}

.chart-box {
  height: 264px;
}

.chart-box--tall {
  height: 274px;
}

.perclass-split {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 44px;
  align-items: start;
}

.honest-note {
  margin: 14px 0 0;
  padding-top: 12px;
  border-top: 1px solid var(--lp-border-soft);
  font-size: 0.85rem;
  line-height: 1.54;
  color: var(--lp-ink-secondary);
}

.honest-note strong {
  color: var(--lp-ink);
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
  font-size: 1.08rem;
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

.cm-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.89rem;
}

.cm-table th,
.cm-table td {
  padding: 12px 14px;
  text-align: left;
  border-bottom: 1px solid var(--lp-border-soft);
}

.cm-table thead th {
  font-size: 0.79rem;
  font-weight: 700;
  color: var(--lp-ink-muted);
  border-top: 1px solid var(--lp-border);
  border-bottom: 1.5px solid var(--lp-border);
}

.cm-table tbody th {
  font-weight: 600;
  color: var(--lp-ink);
}

.cm-table td {
  color: var(--lp-ink-secondary);
}

.cm-hit {
  background-color: var(--lp-tint-1);
  color: var(--lp-ink) !important;
  font-weight: 700;
}

/* System Data Visualization Block */
.geo-split {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 44px;
  align-items: start;
}

.viz-bullets {
  margin: 0 0 24px;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.viz-bullets li {
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--lp-ink-secondary);
}

.viz-bullets strong {
  color: var(--lp-ink);
}

.geo-figure {
  margin: 0;
}

.geo-img-frame {
  border-radius: 14px;
  border: 1px solid var(--lp-border);
  background-color: #ffffff;
  padding: 10px;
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
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.geo-cap strong {
  font-family: var(--font-display);
  font-size: 0.92rem;
  color: var(--lp-ink);
}

.geo-cap span {
  font-size: 0.82rem;
  color: var(--lp-ink-muted);
}

.viz-right {
  padding-left: 44px;
  border-left: 1px solid var(--lp-border);
}

.bands-heading {
  font-family: var(--font-display);
  font-size: 1.12rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 8px;
}

.bands-lead {
  font-size: 0.88rem;
  line-height: 1.54;
  color: var(--lp-ink-muted);
  margin: 0 0 20px;
}

.bands-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.band-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid var(--lp-border-soft);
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
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--lp-ink);
}

.band-range {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.band-copy p {
  margin: 3px 0 0;
  font-size: 0.84rem;
  line-height: 1.48;
  color: var(--lp-ink-muted);
}

/* Collapsible Speaker Notes */
.speaker-notes {
  margin-top: 20px;
  border: 1px solid var(--lp-border);
  border-radius: 10px;
  background-color: var(--lp-bg-alt);
}

.speaker-notes summary {
  padding: 12px 16px;
  min-height: 44px;
  display: flex;
  align-items: center;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--lp-primary-dark);
  list-style: none;
}

.speaker-notes summary::-webkit-details-marker {
  display: none;
}

.speaker-notes summary::before {
  content: '+';
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-right: 10px;
  border-radius: 4px;
  background-color: var(--lp-tint-1);
  color: var(--lp-primary-dark);
  font-family: var(--font-mono);
  font-size: 0.85rem;
}

.speaker-notes[open] summary::before {
  content: '−';
}

.speaker-notes p {
  margin: 0;
  padding: 0 16px 14px 46px;
  font-size: 0.88rem;
  line-height: 1.62;
  color: var(--lp-ink-secondary);
}

@media (max-width: 1160px) {
  .pipe-rail {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .two-col-grid,
  .charts-duo,
  .perclass-split,
  .geo-split {
    grid-template-columns: 1fr;
  }

  .info-col--sep,
  .chart-col--sep,
  .perclass-right,
  .viz-right {
    padding-left: 0;
    padding-top: 24px;
    border-left: none;
    border-top: 1px solid var(--lp-border);
  }
}

@media (max-width: 760px) {
  .kpi-hairline-strip {
    grid-template-columns: 1fr;
    row-gap: 20px;
  }

  .kpi-col--sep {
    padding-left: 0;
    padding-top: 16px;
    border-left: none;
    border-top: 1px solid var(--lp-border-soft);
  }
}

@media (max-width: 640px) {
  .pipe-rail {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .stage-detail {
    grid-template-columns: 1fr;
  }

  .legend-fallback {
    margin-left: 0;
  }
}
</style>

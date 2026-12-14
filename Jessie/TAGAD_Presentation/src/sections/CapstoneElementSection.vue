<script setup>
import { computed, ref } from 'vue'
import ChartCanvas from '../components/ChartCanvas.vue'
import { ENGAGEMENT_STATES } from '../data/researchData'

const props = defineProps({
  isDark: { type: Boolean, default: false },
})

const activeTab = ref(0)
const dashViewIdx = ref(0)
const imgError = ref(false)

const tabs = [
  { id: 'idea', num: '01', label: 'The Idea' },
  { id: 'how', num: '02', label: 'How It Works' },
  { id: 'training', num: '03', label: 'Training & Experiments' },
  { id: 'results', num: '04', label: 'Results' },
]

function onTabKeydown(e, idx) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    activeTab.value = (idx + 1) % tabs.length
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    activeTab.value = (idx - 1 + tabs.length) % tabs.length
  } else if (e.key === 'Home') {
    e.preventDefault()
    activeTab.value = 0
  } else if (e.key === 'End') {
    e.preventDefault()
    activeTab.value = tabs.length - 1
  }
}

const toolCards = [
  {
    num: '01',
    name: 'YOLOv11n',
    what: 'Finds student heads in the camera feed.',
    why: 'Lightweight and fast enough for real-time detection.',
  },
  {
    num: '02',
    name: 'MediaPipe',
    what: 'Measures head direction, eye gaze, and face movements.',
    why: 'Turns faces into numbers with no face images stored.',
  },
  {
    num: '03',
    name: 'SVM',
    what: 'Classifies each student’s engagement state.',
    why: 'It is the classifier named in our objectives.',
  },
]

const flowSteps = [
  { num: '1', title: 'Camera', sub: 'Captures class' },
  { num: '2', title: 'YOLOv11n', sub: 'Finds heads' },
  { num: '3', title: 'Temporary ID', sub: 'Tracks each head' },
  { num: '4', title: 'MediaPipe', sub: '25 measurements' },
  { num: '5', title: 'Rich State SVM', sub: 'Classifies state' },
  { num: '6', title: 'Attention SVM', sub: 'If Engaged' },
  { num: '7', title: 'Dashboard', sub: 'Slide results' },
]

const datasets = [
  {
    name: 'SCUT-HEAD',
    size: '4,405 images (2,543 train, 862 validation, 1,000 test)',
    purpose: 'Head detection',
  },
  {
    name: 'Student Concentration',
    size: '1,624 usable rows',
    purpose: 'Engagement states',
  },
  {
    name: 'DIPSER',
    size: '20 students (1,321 state rows and 579 attention windows)',
    purpose: 'In-person classroom data',
  },
]

const experiments = [
  {
    step: '01',
    title: 'First dataset test',
    problem: 'DAiSEE scored 24.39%.',
    action: 'Changed the dataset.',
    result: 'Moved to cleaner student engagement images.',
  },
  {
    step: '02',
    title: 'Duplicate image check',
    problem: 'Random split scored 94.67% but had near-duplicates.',
    action: 'Rejected it and grouped similar images.',
    result: 'Prevented near-duplicate data leakage.',
  },
  {
    step: '03',
    title: 'Adding facial movements',
    problem: '5 features scored 89.53%.',
    action: 'Added 20 MediaPipe blendshapes.',
    result: 'Score rose to 95.50%.',
  },
  {
    step: '04',
    title: 'In-person classroom gap',
    problem: 'In-person Engaged recall was 3.80%.',
    action: 'Added DIPSER, mirrored images, and camera-height changes.',
    result: 'Engaged recall rose to 56.90%.',
  },
]

const folds = [1, 2, 3, 4, 5]

const dashboardScreenshots = [
  {
    label: 'Per-Slide Chart',
    src: '/assets/screen_08_analytics_chart_recs.png',
    width: 1800,
    height: 1125,
    alt: 'TAGAD analytics per-slide stacked bar chart and slide summary',
  },
  {
    label: 'Dashboard Donut',
    src: '/assets/screen_03_dashboard.png',
    width: 1800,
    height: 1125,
    alt: 'TAGAD teacher dashboard with five-state engagement donut chart',
  },
]

const activeDashImg = computed(() => dashboardScreenshots[dashViewIdx.value])

const chartInk = computed(() => (props.isDark ? '#F1F5F9' : '#08112F'))
const chartMuted = computed(() => (props.isDark ? '#9AA7BD' : '#505874'))
const chartGrid = computed(() => (props.isDark ? '#222F4D' : '#DCE3EE'))
const chartBorder = computed(() => (props.isDark ? '#334263' : '#CCD4DE'))

// Chart 1: Head detector metrics only
const headDetectorData = computed(() => ({
  labels: ['Precision', 'Recall', 'mAP@50', 'mAP@50-95'],
  datasets: [
    {
      label: 'Head detector (%)',
      data: [91.05, 87.32, 91.98, 45.91],
      backgroundColor: ['#5A77DF', '#3E53A0', props.isDark ? '#92A6FF' : '#08112F', '#94A3B8'],
      borderRadius: 6,
      barPercentage: 0.56,
    },
  ],
}))

const headDetectorOptions = computed(() => ({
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

// Chart 2: Per-state F1 scores only
const perStateF1Data = computed(() => ({
  labels: ['Confused', 'Drowsy', 'LookingAway', 'Engaged', 'Bored'],
  datasets: [
    {
      label: 'F1 Score (%)',
      data: [91.3, 90.3, 86.7, 73.8, 58.1],
      backgroundColor: [
        '#5A77DF',
        '#3E53A0',
        '#323958',
        props.isDark ? '#92A6FF' : '#08112F',
        '#C73448',
      ],
      borderRadius: 6,
      barPercentage: 0.6,
    },
  ],
}))

const perStateF1Options = computed(() => ({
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
      <!-- Slide 6 Header -->
      <div class="section-head slide-head" data-reveal>
        <div class="section-head-copy">
          <p class="section-kicker">06 · Capstone Element · Machine Learning</p>
          <h2 class="display-h2">Machine Learning: How TAGAD Works</h2>
          <p class="lead-copy">
            Follow our machine learning system in four parts: the idea behind it, how each frame is processed, how we trained and fixed the models, and what the tests showed.
          </p>
        </div>
      </div>

      <!-- 4 Clickable Section Tabs -->
      <div class="cap-tabs" role="tablist" aria-label="Slide 6 machine learning sections" data-reveal>
        <button
          v-for="(t, idx) in tabs"
          :key="t.id"
          type="button"
          role="tab"
          :aria-selected="String(idx === activeTab)"
          :class="['cap-tab', { 'is-active': idx === activeTab }]"
          @click="activeTab = idx"
          @keydown="onTabKeydown($event, idx)"
        >
          <span class="tab-num t-num">{{ t.num }}</span>
          <span class="tab-label">{{ t.label }}</span>
        </button>
      </div>

      <!-- TAB 1: THE IDEA -->
      <div v-if="activeTab === 0" class="tab-panel" role="tabpanel">
        <div class="idea-top">
          <div class="idea-problem">
            <span class="panel-kicker">The Problem (from our survey)</span>
            <div class="stat-pair">
              <div class="stat-item">
                <span class="stat-big t-num">60%</span>
                <p>of teachers had difficulty monitoring all students at the same time.</p>
              </div>
              <div class="stat-item stat-item--sep">
                <span class="stat-big t-num">80%</span>
                <p>said disengagement is discovered only after assessment.</p>
              </div>
            </div>
          </div>

          <div class="idea-solution">
            <span class="panel-kicker">Our Idea</span>
            <h3>Show possible drops in engagement during each slide</h3>
            <p>
              Use classroom cameras to spot possible drops in engagement while the teacher is still presenting each slide, instead of waiting until after a quiz or exam.
            </p>
          </div>
        </div>

        <div class="tools-block">
          <div class="sub-head">
            <span class="panel-kicker">Three Core Tools</span>
            <h3>What each tool does and why we chose it</h3>
          </div>

          <div class="tool-grid">
            <article v-for="tool in toolCards" :key="tool.name" class="tool-card">
              <div class="tool-top">
                <span class="tool-num t-num">{{ tool.num }}</span>
                <h4>{{ tool.name }}</h4>
              </div>

              <div class="tool-row">
                <span class="tool-lbl">What it does</span>
                <p>{{ tool.what }}</p>
              </div>

              <div class="tool-row tool-row--sep">
                <span class="tool-lbl">Why we use it</span>
                <p>{{ tool.why }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>

      <!-- TAB 2: HOW IT WORKS -->
      <div v-else-if="activeTab === 1" class="tab-panel" role="tabpanel">
        <div class="how-grid">
          <!-- Left: Large Left-to-Right Flow Diagram -->
          <div class="flow-panel">
            <span class="panel-kicker">Step-by-Step Pipeline</span>
            <h3>From classroom camera to teacher dashboard</h3>

            <div class="flow-diagram" role="list" aria-label="Seven-step machine learning pipeline">
              <template v-for="(step, idx) in flowSteps" :key="step.num">
                <div class="flow-node" role="listitem">
                  <span class="flow-num t-num">{{ step.num }}</span>
                  <strong class="flow-title">{{ step.title }}</strong>
                  <span class="flow-sub">{{ step.sub }}</span>
                </div>
                <span v-if="idx < flowSteps.length - 1" class="flow-arrow" aria-hidden="true">→</span>
              </template>
            </div>

            <p class="figure-explain">
              <strong>How to read this diagram:</strong> Each frame moves left to right. YOLOv11n finds heads, assigns a temporary ID, and MediaPipe takes 25 numeric measurements. Rich State SVM predicts the state, and if a student is Engaged, Attention SVM checks whether they are Engaged or Attentive before counts appear per slide on the dashboard.
            </p>
          </div>

          <!-- Right: Student A Concrete Example -->
          <aside class="example-card" aria-label="Example walkthrough for one student">
            <span class="panel-kicker">Follow One Example · Student A</span>
            <p class="example-quote">
              “Student A is found, measured, and classified as <strong>Engaged</strong>. The system checks <strong>10 seconds</strong> of movement, sees lower attention, and shows <strong>Attentive</strong>.”
            </p>

            <ol class="example-trace">
              <li><span>1. Found:</span> YOLOv11n detects Student A’s head and gives a temporary ID.</li>
              <li><span>2. Measured:</span> MediaPipe extracts 25 face measurements.</li>
              <li><span>3. First SVM:</span> Rich State SVM classifies Student A as Engaged.</li>
              <li><span>4. Second SVM:</span> Checks 10 seconds of movement, finds lower attention, and displays <strong>Attentive</strong>.</li>
            </ol>
          </aside>
        </div>

        <!-- Bottom Notes: 5 Final States + Training vs Live -->
        <div class="how-notes">
          <div class="states-card">
            <span class="panel-kicker">Five Final States Shown to Teachers</span>
            <ul class="states-row">
              <li v-for="s in ENGAGEMENT_STATES" :key="s.name" class="state-pill">
                <span class="state-dot" :style="{ backgroundColor: s.color }" aria-hidden="true" />
                <span>{{ s.name }}</span>
              </li>
            </ul>
            <p class="note-line">
              <strong>Note:</strong> <em>LookingAway</em> and <em>Drowsy</em> are combined and shown as <strong>Disengaged</strong>.
            </p>
          </div>

          <div class="training-note-card">
            <span class="panel-kicker">Training vs. Live Class</span>
            <h4>Training is done before class</h4>
            <p>
              All models are trained ahead of time. During a live class, TAGAD only loads the saved models to make predictions—no training happens during the lesson.
            </p>
          </div>
        </div>
      </div>

      <!-- TAB 3: TRAINING AND EXPERIMENTS -->
      <div v-else-if="activeTab === 2" class="tab-panel" role="tabpanel">
        <!-- Dataset Table -->
        <div class="train-section">
          <div class="sub-head">
            <span class="panel-kicker">Datasets Used</span>
            <h3>Three datasets used to train and test our models</h3>
          </div>

          <div class="table-scroll" tabindex="0" role="region" aria-label="Datasets used for training and testing">
            <table class="data-table">
              <thead>
                <tr>
                  <th scope="col">Dataset</th>
                  <th scope="col">Data Used</th>
                  <th scope="col">Task</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="ds in datasets" :key="ds.name">
                  <th scope="row">{{ ds.name }}</th>
                  <td class="t-num">{{ ds.size }}</td>
                  <td>{{ ds.purpose }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Experiment Timeline -->
        <div class="train-section train-section--sep">
          <div class="sub-head">
            <span class="panel-kicker">Experiment Timeline</span>
            <h3>Four problems we found and how we fixed them</h3>
          </div>

          <div class="exp-timeline">
            <article v-for="exp in experiments" :key="exp.step" class="exp-card">
              <div class="exp-head">
                <span class="exp-step t-num">Step {{ exp.step }}</span>
                <h4>{{ exp.title }}</h4>
              </div>
              <dl class="exp-dl">
                <div>
                  <dt class="lbl-prob">Problem</dt>
                  <dd>{{ exp.problem }}</dd>
                </div>
                <div>
                  <dt class="lbl-act">What we did</dt>
                  <dd>{{ exp.action }}</dd>
                </div>
                <div>
                  <dt class="lbl-res">Result</dt>
                  <dd>{{ exp.result }}</dd>
                </div>
              </dl>
            </article>
          </div>
        </div>

        <!-- 5-Fold Cross-Validation Visual Diagram -->
        <div class="train-section train-section--sep">
          <div class="sub-head">
            <span class="panel-kicker">Fair Model Testing</span>
            <h3>5-Fold Grouped Cross-Validation</h3>
          </div>

          <div class="kfold-box">
            <div class="kfold-legend">
              <span class="kf-key"><span class="kf-swatch kf-swatch--train" aria-hidden="true" /> Train (4 parts)</span>
              <span class="kf-key"><span class="kf-swatch kf-swatch--test" aria-hidden="true" /> Test (1 part)</span>
            </div>

            <div class="kfold-grid" role="img" aria-label="5-fold cross-validation diagram: 5 rounds, each training on 4 parts and testing on 1 different part">
              <div v-for="round in folds" :key="round" class="kfold-row">
                <span class="kfold-lbl t-num">Round {{ round }}</span>
                <div class="kfold-parts">
                  <div
                    v-for="part in folds"
                    :key="part"
                    :class="['kfold-cell', part === round ? 'is-test' : 'is-train']"
                  >
                    {{ part === round ? 'Test' : 'Train' }}
                  </div>
                </div>
              </div>
            </div>

            <p class="figure-explain">
              <strong>How 5-fold testing works:</strong> We split the grouped data into 5 parts. In each round, we train on 4 parts and test on 1 unseen part, repeating 5 times so every part is tested once without similar images leaking across train and test.
            </p>
          </div>
        </div>
      </div>

      <!-- TAB 4: RESULTS -->
      <div v-else class="tab-panel" role="tabpanel">
        <!-- Row 1: Chart 1 (Head Detector) & Chart 2 (Per-State F1) -->
        <div class="results-row">
          <div class="result-card">
            <div class="chart-head">
              <span class="panel-kicker">Chart 1 · Head Detector</span>
              <h4>YOLOv11n on SCUT-HEAD (1,000 test images)</h4>
            </div>
            <div class="chart-box">
              <ChartCanvas
                :data="headDetectorData"
                :options="headDetectorOptions"
                :value-decimals="2"
                :label-color="chartInk"
                aria-label="Head detector: precision 91.05%, recall 87.32%, mAP@50 91.98%, mAP@50-95 45.91%"
              />
            </div>
            <p class="figure-explain">
              <strong>Meaning:</strong> It finds most heads, but its boxes are less exact under stricter checking.
            </p>
          </div>

          <div class="result-card">
            <div class="chart-head">
              <span class="panel-kicker">Chart 2 · F1 Per State</span>
              <h4>Rich State SVM · Overall: 75.50% accuracy, 80.00% macro F1</h4>
            </div>
            <div class="chart-box">
              <ChartCanvas
                :data="perStateF1Data"
                :options="perStateF1Options"
                :value-decimals="2"
                :label-color="chartInk"
                aria-label="F1 per state: Confused 91.30%, Drowsy 90.30%, LookingAway 86.70%, Engaged 73.80%, Bored 58.10%"
              />
            </div>
            <p class="figure-explain">
              <strong>Meaning:</strong> Bored (58.10%) is the hardest state to detect. Overall score: <strong>75.50% accuracy</strong> and <strong>80.00% macro F1</strong>.
            </p>
          </div>
        </div>

        <!-- Row 2: Chart 3 (Attention Confusion Matrix) & Dashboard Screenshot -->
        <div class="results-row results-row--mt">
          <div class="result-card">
            <div class="cm-head">
              <div>
                <span class="panel-kicker">Chart 3 · Attention Confusion Matrix</span>
                <h4>Attention SVM (Engaged vs. Attentive)</h4>
              </div>
              <div class="cm-metrics t-num">
                <strong>77.55%</strong>
                <span>accuracy · 66.04% macro F1</span>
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
                    <th scope="row">Actual Higher</th>
                    <td class="cm-good t-num"><strong>393</strong> <span>correct</span></td>
                    <td class="cm-miss t-num"><strong>72</strong> <span>wrong</span></td>
                  </tr>
                  <tr>
                    <th scope="row">Actual Lower</th>
                    <td class="cm-miss t-num"><strong>58</strong> <span>wrong</span></td>
                    <td class="cm-good t-num"><strong>56</strong> <span>correct</span></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p class="figure-explain">
              <strong>Meaning:</strong> Lower attention is still hard to detect (56 correct vs. 58 wrong).
            </p>
          </div>

          <div class="result-card">
            <div class="shot-head">
              <div>
                <span class="panel-kicker">System Dashboard Output</span>
                <h4>How results appear to teachers</h4>
              </div>
              <div class="shot-switch" role="group" aria-label="Dashboard chart screenshot view">
                <button
                  v-for="(shot, idx) in dashboardScreenshots"
                  :key="shot.label"
                  type="button"
                  :class="['shot-btn', { 'is-active': idx === dashViewIdx }]"
                  @click="dashViewIdx = idx; imgError = false"
                >
                  {{ shot.label }}
                </button>
              </div>
            </div>

            <div class="shot-frame">
              <div v-if="imgError" class="shot-fallback" role="alert">
                Dashboard screenshot unavailable.
              </div>
              <img
                v-else
                :src="activeDashImg.src"
                :width="activeDashImg.width"
                :height="activeDashImg.height"
                loading="lazy"
                decoding="async"
                :alt="activeDashImg.alt"
                class="shot-img"
                @error="imgError = true"
              />
            </div>

            <p class="figure-explain">
              <strong>What teachers see:</strong> Model counts are shown as a per-slide stacked bar chart and an overall 5-state donut chart, so teachers can quickly spot which slides lost focus.
            </p>
          </div>
        </div>

        <!-- Limitations Box -->
        <div class="limits-box" role="note" aria-label="Model limitations">
          <div class="limits-head">
            <span class="limits-badge">Limitations</span>
            <h4>What our tests still do not prove</h4>
          </div>
          <ul class="limits-list">
            <li><strong>Live classroom accuracy is not yet measured</strong> — current accuracy comes from offline test sets and recorded clips.</li>
            <li><strong>In-person accuracy is 53.70%</strong> when tested on harder in-person classroom data.</li>
            <li><strong>Far or side faces are hard to read</strong>, which can lower landmark visibility for students near the edges or back of the room.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.slide-head {
  margin-bottom: 30px;
}

/* 4-Tab Bar */
.cap-tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--lp-border);
  border-bottom: 1px solid var(--lp-border);
  margin-bottom: 34px;
}

.cap-tab {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 14px 16px;
  background-color: transparent;
  border: none;
  border-bottom: 3px solid transparent;
  margin-bottom: -1px;
  text-align: left;
  color: var(--lp-ink-muted);
  transition: background-color 160ms ease, color 160ms ease, border-color 160ms ease;
}

.cap-tab:hover {
  background-color: var(--lp-bg-alt);
  color: var(--lp-ink);
}

.cap-tab.is-active {
  background-color: var(--lp-tint-1);
  border-bottom-color: var(--lp-primary-dark);
  color: var(--lp-ink);
}

.tab-num {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.tab-label {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 600;
}

.panel-kicker {
  display: block;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
  margin-bottom: 6px;
}

.sub-head {
  margin-bottom: 18px;
}

.sub-head h3 {
  font-family: var(--font-display);
  font-size: 1.24rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0;
}

.figure-explain {
  margin: 14px 0 0;
  padding-top: 12px;
  border-top: 1px solid var(--lp-border-soft);
  font-size: 0.87rem;
  line-height: 1.56;
  color: var(--lp-ink-secondary);
}

.figure-explain strong {
  color: var(--lp-ink);
}

/* TAB 1: THE IDEA */
.idea-top {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 28px;
  margin-bottom: 36px;
}

.idea-problem,
.idea-solution {
  border: 1px solid var(--lp-border);
  border-radius: 14px;
  padding: 24px 26px;
}

.idea-problem {
  background-color: var(--lp-bg-alt);
}

.idea-solution {
  background-color: var(--lp-tint-1);
  border-left: 4px solid var(--lp-primary-dark);
}

.stat-pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
  margin-top: 10px;
}

.stat-item--sep {
  padding-left: 22px;
  border-left: 1px solid var(--lp-border);
}

.stat-big {
  display: block;
  font-family: var(--font-display);
  font-size: 2.3rem;
  font-weight: 700;
  line-height: 1.05;
  color: var(--lp-primary-dark);
  margin-bottom: 6px;
}

.stat-item p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--lp-ink-secondary);
}

.idea-solution h3 {
  font-family: var(--font-display);
  font-size: 1.26rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 4px 0 10px;
}

.idea-solution p {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.58;
  color: var(--lp-ink-secondary);
}

.tool-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.tool-card {
  background-color: var(--lp-surface);
  border: 1px solid var(--lp-border);
  border-radius: 14px;
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tool-top {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--lp-border-soft);
}

.tool-num {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.tool-top h4 {
  font-family: var(--font-display);
  font-size: 1.18rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0;
}

.tool-row--sep {
  padding-top: 12px;
  border-top: 1px solid var(--lp-border-soft);
}

.tool-lbl {
  display: block;
  font-size: 0.77rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
  margin-bottom: 4px;
}

.tool-row p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.52;
  color: var(--lp-ink-secondary);
}

/* TAB 2: HOW IT WORKS */
.how-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.95fr);
  gap: 28px;
  align-items: start;
  margin-bottom: 24px;
}

.flow-panel {
  border: 1px solid var(--lp-border);
  border-radius: 14px;
  padding: 24px;
  background-color: var(--lp-surface);
}

.flow-panel h3 {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 18px;
}

.flow-diagram {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border-radius: 10px;
  background-color: var(--lp-bg-alt);
  border: 1px solid var(--lp-border-soft);
}

.flow-node {
  flex: 1 1 92px;
  min-width: 92px;
  background-color: var(--lp-surface);
  border: 1px solid var(--lp-border);
  border-top: 3px solid #5a77df;
  border-radius: 8px;
  padding: 10px 10px 11px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.flow-num {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.flow-title {
  font-family: var(--font-display);
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--lp-ink);
  line-height: 1.2;
}

.flow-sub {
  font-size: 0.74rem;
  color: var(--lp-ink-muted);
  line-height: 1.3;
}

.flow-arrow {
  font-size: 1rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
  flex-shrink: 0;
}

.example-card {
  background-color: var(--lp-tint-1);
  border: 1px solid var(--lp-border);
  border-left: 4px solid var(--lp-primary-dark);
  border-radius: 14px;
  padding: 24px;
}

.example-quote {
  margin: 4px 0 16px;
  font-size: 0.96rem;
  line-height: 1.58;
  color: var(--lp-ink);
}

.example-trace {
  list-style: none;
  margin: 0;
  padding: 14px 0 0;
  border-top: 1px solid var(--lp-border);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.example-trace li {
  font-size: 0.85rem;
  line-height: 1.48;
  color: var(--lp-ink-secondary);
}

.example-trace span {
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.how-notes {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.95fr);
  gap: 24px;
}

.states-card,
.training-note-card {
  border: 1px solid var(--lp-border);
  border-radius: 14px;
  padding: 20px 24px;
  background-color: var(--lp-bg-alt);
}

.states-row {
  list-style: none;
  margin: 10px 0 14px;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.state-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 8px;
  background-color: var(--lp-surface);
  border: 1px solid var(--lp-border);
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--lp-ink);
}

.state-dot {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  flex-shrink: 0;
}

.note-line {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.5;
  color: var(--lp-ink-secondary);
}

.training-note-card h4 {
  font-family: var(--font-display);
  font-size: 1.06rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 2px 0 6px;
}

.training-note-card p {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.54;
  color: var(--lp-ink-secondary);
}

/* TAB 3: TRAINING AND EXPERIMENTS */
.train-section--sep {
  margin-top: 36px;
  padding-top: 32px;
  border-top: 1px solid var(--lp-border);
}

.table-scroll {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  min-width: 620px;
  border-collapse: collapse;
  font-size: 0.91rem;
}

.data-table th,
.data-table td {
  text-align: left;
  padding: 13px 16px;
  border-bottom: 1px solid var(--lp-border-soft);
  vertical-align: top;
}

.data-table thead th {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
  border-top: 1px solid var(--lp-border);
  border-bottom: 1.5px solid var(--lp-border);
  background-color: var(--lp-bg-alt);
}

.data-table tbody th {
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--lp-ink);
}

.data-table td {
  color: var(--lp-ink-secondary);
  line-height: 1.5;
}

.exp-timeline {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.exp-card {
  background-color: var(--lp-surface);
  border: 1px solid var(--lp-border);
  border-top: 3px solid var(--lp-primary-dark);
  border-radius: 12px;
  padding: 18px 18px 20px;
}

.exp-head {
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--lp-border-soft);
}

.exp-step {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
  margin-bottom: 2px;
}

.exp-head h4 {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0;
}

.exp-dl {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.exp-dl dt {
  font-size: 0.75rem;
  font-weight: 700;
  margin-bottom: 2px;
}

.lbl-prob { color: var(--lp-alert); }
.lbl-act  { color: var(--lp-primary-dark); }
.lbl-res  { color: var(--lp-success); }

.exp-dl dd {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.48;
  color: var(--lp-ink-secondary);
}

/* 5-Fold Cross-Validation Visual Diagram */
.kfold-box {
  border: 1px solid var(--lp-border);
  border-radius: 14px;
  padding: 22px 24px;
  background-color: var(--lp-bg-alt);
}

.kfold-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-bottom: 14px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--lp-ink);
}

.kf-key {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.kf-swatch {
  width: 14px;
  height: 14px;
  border-radius: 3px;
}

.kf-swatch--train {
  background-color: #3e53a0;
}

.kf-swatch--test {
  background-color: var(--lp-ink);
}

.kfold-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.kfold-row {
  display: grid;
  grid-template-columns: 78px 1fr;
  gap: 12px;
  align-items: center;
}

.kfold-lbl {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--lp-ink-secondary);
}

.kfold-parts {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}

.kfold-cell {
  text-align: center;
  padding: 7px 6px;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 700;
}

.kfold-cell.is-train {
  background-color: #3e53a0;
  color: #ffffff;
}

.kfold-cell.is-test {
  background-color: var(--lp-ink);
  color: var(--lp-bg);
}

/* TAB 4: RESULTS */
.results-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 26px;
}

.results-row--mt {
  margin-top: 26px;
}

.result-card {
  background-color: var(--lp-surface);
  border: 1px solid var(--lp-border);
  border-radius: 14px;
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
}

.chart-head {
  margin-bottom: 14px;
}

.chart-head h4,
.cm-head h4,
.shot-head h4 {
  font-family: var(--font-display);
  font-size: 1.06rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0;
}

.chart-box {
  height: 248px;
}

.cm-head,
.shot-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}

.cm-metrics {
  text-align: right;
}

.cm-metrics strong {
  display: block;
  font-family: var(--font-display);
  font-size: 1.45rem;
  font-weight: 700;
  line-height: 1;
  color: var(--lp-primary-dark);
}

.cm-metrics span {
  font-size: 0.78rem;
  color: var(--lp-ink-muted);
}

.cm-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.cm-table th,
.cm-table td {
  padding: 14px;
  text-align: left;
  border: 1px solid var(--lp-border);
}

.cm-table thead th {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--lp-ink-muted);
  background-color: var(--lp-bg-alt);
}

.cm-table tbody th {
  font-weight: 600;
  color: var(--lp-ink);
  background-color: var(--lp-bg-alt);
}

.cm-good {
  background-color: var(--lp-tint-1);
  color: var(--lp-ink);
}

.cm-good strong {
  font-size: 1.1rem;
  color: var(--lp-primary-dark);
}

.cm-miss {
  background-color: var(--lp-surface);
  color: var(--lp-ink-secondary);
}

.cm-miss strong {
  font-size: 1.1rem;
  color: var(--lp-alert);
}

.cm-table td span {
  font-size: 0.78rem;
  margin-left: 4px;
  color: var(--lp-ink-muted);
}

.shot-switch {
  display: inline-flex;
  gap: 6px;
}

.shot-btn {
  min-height: 36px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--lp-border);
  background-color: transparent;
  color: var(--lp-ink-secondary);
  font-size: 0.78rem;
  font-weight: 600;
  transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease;
}

.shot-btn.is-active {
  background-color: #3e53a0;
  border-color: #3e53a0;
  color: #ffffff;
}

.shot-frame {
  border-radius: 10px;
  border: 1px solid var(--lp-border);
  background-color: #ffffff;
  overflow: hidden;
}

.shot-img {
  width: 100%;
  height: auto;
  display: block;
}

.shot-fallback {
  padding: 28px;
  text-align: center;
  font-size: 0.88rem;
  color: #505874;
}

/* Limitations Box */
.limits-box {
  margin-top: 26px;
  background-color: var(--lp-warn-tint);
  border: 1px solid var(--lp-border);
  border-left: 4px solid var(--lp-warn);
  border-radius: 14px;
  padding: 20px 24px;
}

.limits-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.limits-badge {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 6px;
  background-color: var(--lp-warn);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 700;
}

:global(html.dark) .limits-badge {
  color: #0b1120;
}

.limits-head h4 {
  font-family: var(--font-display);
  font-size: 1.04rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0;
}

.limits-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.limits-list li {
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--lp-ink);
}

@media (max-width: 1080px) {
  .cap-tabs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .idea-top,
  .tool-grid,
  .how-grid,
  .how-notes,
  .results-row {
    grid-template-columns: 1fr;
  }

  .exp-timeline {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .cap-tabs,
  .stat-pair,
  .exp-timeline {
    grid-template-columns: 1fr;
  }

  .stat-item--sep {
    padding-left: 0;
    padding-top: 16px;
    border-left: none;
    border-top: 1px solid var(--lp-border);
  }

  .kfold-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }

  .cm-metrics {
    text-align: left;
  }
}
</style>

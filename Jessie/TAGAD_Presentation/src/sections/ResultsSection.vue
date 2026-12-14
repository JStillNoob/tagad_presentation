<script setup>
import { computed, ref } from 'vue'
import AnimatedNumber from '../components/AnimatedNumber.vue'
import ChartCanvas from '../components/ChartCanvas.vue'
import { SPECIFIC_OBJECTIVE_TESTS, UAT_INTERVIEW_FINDINGS } from '../data/researchData'

const props = defineProps({
  isDark: { type: Boolean, default: false },
})

const testTab = ref(0)
const photoError = ref(false)

const testTabs = [
  { id: 'so', label: 'Specific Objectives & QA' },
  { id: 'replay', label: 'Classroom Replays & 3-Angle Coverage' },
]

function onTestTabKeydown(e, idx) {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault()
    testTab.value = (idx + 1) % testTabs.length
  } else if (e.key === 'Home') {
    e.preventDefault()
    testTab.value = 0
  } else if (e.key === 'End') {
    e.preventDefault()
    testTab.value = testTabs.length - 1
  }
}

const chartInk = computed(() => (props.isDark ? '#F1F5F9' : '#08112F'))
const chartMuted = computed(() => (props.isDark ? '#9AA7BD' : '#505874'))
const chartGrid = computed(() => (props.isDark ? '#222F4D' : '#DCE3EE'))
const chartBorder = computed(() => (props.isDark ? '#334263' : '#CCD4DE'))

const perfKpis = [
  { value: 16, decimals: 0, prefix: '', suffix: ' / 16', label: 'Specific Objective Tests', sub: '100% pass across SO 1.3.2.1 to 1.3.2.4' },
  { value: 195, decimals: 0, prefix: '', suffix: ' / 195', label: 'Automated Suite', sub: '109 frontend + 86 CV pipeline tests' },
  { value: 37779, decimals: 0, prefix: '', suffix: '', label: '60-Min CUDA Analyses', sub: '275 to 282 ms · 0 crashes · 47 to 52 °C' },
  { value: 90.7, decimals: 1, prefix: '', suffix: '%', label: 'Replay Coverage', sub: 'Session #66 (9 slides, 33 peak students)' },
]

const replayRows = [
  { clip: 'Session #64 (4.3 s)', beforeEng: '0.0%', afterEng: '15.8%', beforeDis: '61.4%', afterDis: '19.5%', conf: '75.6%' },
  { clip: 'Session #58 (30 s)', beforeEng: '0.0%', afterEng: '38.0%', beforeDis: '25.2%', afterDis: '7.4%', conf: '82.1%' },
  { clip: 'Session #60 (30 s)', beforeEng: '0.0%', afterEng: '47.0%', beforeDis: '71.2%', afterDis: '0.0%', conf: '76.2%' },
  { clip: 'Classroom test (18 s)', beforeEng: '11.0%', afterEng: '47.3%', beforeDis: '28.8%', afterDis: '6.2%', conf: '81.6%' },
  { clip: '1080p clip (25 s)', beforeEng: '1.3%', afterEng: '35.8%', beforeDis: '50.2%', afterDis: '14.0%', conf: '77.8%' },
]

const cameraAngles = [
  { name: 'Center Camera (Front)', valid: 77.51, classified: 77.18, latency: '126.4 ms', highlight: true },
  { name: 'Left Side Camera', valid: 40.62, classified: 70.2, latency: '77.1 ms', highlight: false },
  { name: 'Right Side Camera', valid: 41.0, classified: 61.8, latency: '116.5 ms', highlight: false },
]

const qaChecks = [
  { title: 'Cross-browser (Table 41)', desc: 'Chrome, Edge, Firefox, and Brave passed all 10 modules in Light & Dark themes.' },
  { title: 'RTSP & WebSocket failover (Table 42)', desc: 'Dropped cameras reconnect automatically while presentation slides continue.' },
  { title: 'Security & isolation (Table 43)', desc: '5-attempt lockout, SHA-256 station keys, and zero cross-school data access.' },
  { title: 'RA 10173 privacy audit (Table 43)', desc: 'Zero video recordings or stored face images; RAM-only preview clears on tab hide.' },
]

const betaData = computed(() => ({
  labels: ['Functionality', 'Product Rel.', 'Efficiency', 'Portability', 'Usability', 'Overall Beta'],
  datasets: [
    {
      label: 'Normalized Score (%)',
      data: [100.0, 100.0, 95.0, 95.0, 93.0, 93.75],
      backgroundColor: ['#5A77DF', '#5A77DF', '#3E53A0', '#3E53A0', '#323958', props.isDark ? '#92A6FF' : '#08112F'],
      borderRadius: 6,
      barPercentage: 0.56,
    },
  ],
}))

const betaOptions = computed(() => ({
  scales: {
    y: {
      min: 0,
      max: 112,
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
</script>

<template>
  <div id="results">
    <!-- Band 8A (Navy): Unified Functional, Performance & 60-Min CUDA Testing -->
    <section class="band band--navy">
      <div class="lp-container">
        <div class="section-head" data-reveal>
          <div class="section-head-copy">
            <p class="section-kicker section-kicker--on-navy">08 · Results and Evaluation</p>
            <h2 class="display-h2">Verified across functional tests, classroom replays, and 60-minute GPU load.</h2>
            <p class="lead-copy lead-copy--on-navy">
              Benchmarked on an NVIDIA RTX 4050 GPU (CUDA 12.6, 121.2% CPU vs. 842.9% CPU-only saturation) and five recorded classroom sessions.
            </p>
          </div>
        </div>

        <div class="endurance-strip" data-reveal>
          <div v-for="(m, idx) in perfKpis" :key="m.label" :class="['end-cell', { 'end-cell--sep': idx > 0 }]">
            <div :class="['end-num', { 'end-num--accent': idx === 0 || idx === 2 }]">
              <AnimatedNumber :value="m.value" :decimals="m.decimals" :prefix="m.prefix" :suffix="m.suffix" />
            </div>
            <h3>{{ m.label }}</h3>
            <p>{{ m.sub }}</p>
          </div>
        </div>

        <div class="test-bar" data-reveal style="--reveal-delay: 50ms">
          <div class="navy-tabs" role="tablist" aria-label="Technical evaluation evidence">
            <button
              v-for="(t, idx) in testTabs"
              :key="t.id"
              type="button"
              role="tab"
              :aria-selected="String(idx === testTab)"
              :class="['navy-tab', { 'is-active': idx === testTab }]"
              @click="testTab = idx"
              @keydown="onTestTabKeydown($event, idx)"
            >
              {{ t.label }}
            </button>
          </div>
        </div>

        <!-- Tab 0: Specific Objectives & QA -->
        <div v-if="testTab === 0" role="tabpanel" data-reveal style="--reveal-delay: 70ms">
          <div class="table-scroll" tabindex="0" role="region" aria-label="Specific Objective testing results">
            <table class="navy-table">
              <thead>
                <tr>
                  <th scope="col" class="col-code">Objective</th>
                  <th scope="col" class="col-focus">Focus Area</th>
                  <th scope="col" class="col-pass">Result</th>
                  <th scope="col">Verified Evidence</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in SPECIFIC_OBJECTIVE_TESTS" :key="row.code">
                  <th scope="row" class="col-code t-num">{{ row.code }}</th>
                  <td class="col-focus">{{ row.focus }}</td>
                  <td class="col-pass t-num">{{ row.cases }}</td>
                  <td>{{ row.evidence }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="qa-strip">
            <article v-for="(q, idx) in qaChecks" :key="q.title" :class="['qa-item', { 'qa-item--sep': idx > 0 }]">
              <h4>{{ q.title }}</h4>
              <p>{{ q.desc }}</p>
            </article>
          </div>
        </div>

        <!-- Tab 1: Classroom Replays & 3-Angle Coverage -->
        <div v-else class="replay-angle-split" role="tabpanel">
          <div>
            <span class="hw-kicker">Classroom replay upgrade (Table 57)</span>
            <div class="table-scroll" tabindex="0" role="region" aria-label="Classroom replay comparison">
              <table class="navy-table navy-table--compact">
                <thead>
                  <tr>
                    <th scope="col">Clip</th>
                    <th scope="col">Engaged</th>
                    <th scope="col">Disengaged</th>
                    <th scope="col">Conf.</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="r in replayRows" :key="r.clip">
                    <th scope="row" class="col-clip">{{ r.clip }}</th>
                    <td class="t-num">{{ r.beforeEng }} → <strong class="val-mint">{{ r.afterEng }}</strong></td>
                    <td class="t-num">{{ r.beforeDis }} → <strong class="val-mint">{{ r.afterDis }}</strong></td>
                    <td class="t-num">{{ r.conf }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="angle-col">
            <span class="hw-kicker">Three-angle camera coverage (Table 56)</span>
            <div class="angle-stack">
              <div v-for="a in cameraAngles" :key="a.name" class="angle-item">
                <div class="angle-top">
                  <strong>{{ a.name }}</strong>
                  <span class="t-num">{{ a.valid.toFixed(1) }}% valid · {{ a.classified.toFixed(1) }}% classified</span>
                </div>
                <div class="angle-track">
                  <div :class="['angle-fill', { 'is-front': a.highlight }]" :style="{ width: `${a.valid}%` }" />
                </div>
              </div>
            </div>

            <dl class="dist-pair">
              <div class="dist-item">
                <dt>1080p close-range (2 to 5 m)</dt>
                <dd class="dist-good t-num">73.99%</dd>
              </div>
              <div class="dist-item dist-item--sep">
                <dt>Distant wide classroom clip</dt>
                <dd class="dist-low t-num">8.81%</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <!-- Band 8B (White): Usability / User Evaluation, Key Findings & UM-SHS Deployment -->
    <section class="band band--white">
      <div class="lp-container">
        <div class="section-head" data-reveal>
          <div class="section-head-copy">
            <p class="section-kicker">Usability Evaluation &amp; Stakeholder Acceptance</p>
            <h2 class="display-h2">Validated by educators and formally accepted at UM Senior High School.</h2>
          </div>
        </div>

        <div class="val-kpi-strip" data-reveal>
          <div class="vk-col">
            <div class="vk-num vk-num--indigo"><AnimatedNumber :value="95" suffix="%" /></div>
            <h3>Alpha Testing</h3>
            <p>Research Adviser sign-off (Dr. Somerset Elcid R. Siang, DIT)</p>
          </div>

          <div class="vk-col vk-col--sep">
            <div class="vk-num"><AnimatedNumber :value="93.75" :decimals="2" suffix="%" /></div>
            <h3>Beta Testing Average</h3>
            <p>4 evaluators (95%, 95%, 88%, 97% · Table 48)</p>
          </div>

          <div class="vk-col vk-col--sep">
            <div class="vk-num vk-num--indigo"><AnimatedNumber :value="5.0" :decimals="2" suffix=" / 5.00" /></div>
            <h3>Formal User Acceptance</h3>
            <p>17 / 17 functional objectives Fully Met (Dec 9, 2026)</p>
          </div>
        </div>

        <div class="eval-duo" data-reveal style="--reveal-delay: 60ms">
          <div>
            <span class="sub-kicker">Beta criteria breakdown (Table 48)</span>
            <h3 class="eval-title">10.0/10 Functionality · 5.0/5 Reliability · 9.3/10 Usability</h3>
            <div class="chart-box">
              <ChartCanvas
                :data="betaData"
                :options="betaOptions"
                :value-decimals="1"
                :label-color="chartInk"
                aria-label="Normalized Beta testing scores across Functionality, Product Reliability, Efficiency, Portability, Usability, and Overall Beta"
              />
            </div>
          </div>

          <div class="eval-right">
            <span class="sub-kicker">Structured UAT interview (Table 59)</span>
            <h3 class="eval-title">Key findings from UM-SHS Program Coordinator</h3>
            <div class="table-scroll">
              <table class="uat-table">
                <tbody>
                  <tr v-for="item in UAT_INTERVIEW_FINDINGS" :key="item.q">
                    <th scope="row" class="col-q t-num">{{ item.q }}</th>
                    <td>{{ item.focus }}</td>
                    <td class="col-resp">{{ item.response }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="deploy-split" data-reveal style="--reveal-delay: 90ms">
          <blockquote class="uat-quote">
            <span class="sub-kicker">Stakeholder Endorsement · Slide-Specific Recommendations</span>
            <p class="q-text">“Yes, very much.”</p>
            <div class="q-foot">
              <strong>Ms. Shannel Marie R. Ballen</strong>
              <span>Program Coordinator, University of Mindanao Senior High School</span>
              <p>
                Signed the Certificates of Deployment and Acceptance on December 9, 2026 and advised pairing TAGAD with reliable campus internet for uninterrupted live monitoring.
              </p>
            </div>
          </blockquote>

          <figure class="photo-figure">
            <div class="photo-frame">
              <div v-if="photoError" class="media-fallback" role="alert">
                UM-SHS deployment ceremony photo unavailable.
              </div>
              <img
                v-else
                src="/assets/photo_deployment_acceptance.png"
                width="1600"
                height="1200"
                loading="lazy"
                decoding="async"
                alt="University of Mindanao Senior High School Certificates of Deployment and Acceptance ceremony"
                class="deploy-photo"
                @error="photoError = true"
              />
            </div>
            <figcaption class="photo-cap">
              University of Mindanao Senior High School · Certified Deployed &amp; Accepted (Dec 9, 2026)
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Band 8A: Navy Technical Results */
.endurance-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid #2c3e70;
  border-bottom: 1px solid #2c3e70;
  padding-block: 26px;
  margin-bottom: 36px;
}

.end-cell {
  padding-right: 20px;
}

.end-cell--sep {
  padding-left: 22px;
  border-left: 1px solid #2c3e70;
}

.end-num {
  font-family: var(--font-display);
  font-size: 2.15rem;
  font-weight: 700;
  line-height: 1.05;
  color: #ffffff;
  margin-bottom: 6px;
}

.end-num--accent {
  color: #92a6ff;
}

.end-cell h3 {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 3px;
}

.end-cell p {
  font-size: 0.81rem;
  color: #cbd5e8;
  margin: 0;
}

.test-bar {
  margin-bottom: 26px;
}

.navy-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 8px;
  border-bottom: 1px solid #2c3e70;
}

.navy-tab {
  border: none;
  border-bottom: 2.5px solid transparent;
  margin-bottom: -1px;
  background: transparent;
  color: #cbd5e8;
  font-size: 0.88rem;
  font-weight: 600;
  min-height: 44px;
  padding: 8px 14px;
  transition: color 160ms ease, border-color 160ms ease;
}

.navy-tab:hover {
  color: #ffffff;
}

.navy-tab.is-active {
  color: #ffffff;
  border-bottom-color: #92a6ff;
}

.table-scroll {
  overflow-x: auto;
}

.navy-table {
  width: 100%;
  min-width: 700px;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.navy-table--compact {
  min-width: 480px;
}

.navy-table th,
.navy-table td {
  text-align: left;
  padding: 13px 14px;
  border-bottom: 1px solid #1e2d57;
  vertical-align: top;
}

.navy-table thead th {
  font-size: 0.79rem;
  font-weight: 700;
  color: #92a6ff;
  border-top: 1px solid #2c3e70;
  border-bottom: 1.5px solid #2c3e70;
}

.navy-table td {
  color: #cbd5e8;
  line-height: 1.52;
}

.col-code {
  width: 13%;
  font-family: var(--font-mono);
  font-weight: 700;
  color: #92a6ff !important;
}

.col-focus,
.col-clip {
  font-weight: 600;
  color: #ffffff !important;
}

.col-focus {
  width: 24%;
}

.col-pass {
  width: 13%;
  font-weight: 700;
  color: #6ee7b7 !important;
}

.val-mint {
  color: #6ee7b7;
}

.qa-strip {
  margin-top: 32px;
  padding-top: 26px;
  border-top: 1px solid #2c3e70;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

.qa-item--sep {
  padding-left: 20px;
  border-left: 1px solid #2c3e70;
}

.qa-item h4 {
  font-family: var(--font-display);
  font-size: 0.94rem;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 5px;
}

.qa-item p {
  font-size: 0.82rem;
  line-height: 1.5;
  color: #cbd5e8;
  margin: 0;
}

.replay-angle-split {
  display: grid;
  grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr);
  gap: 44px;
  align-items: start;
}

.angle-col {
  padding-left: 44px;
  border-left: 1px solid #2c3e70;
}

.hw-kicker {
  display: block;
  font-size: 0.84rem;
  font-weight: 600;
  color: #92a6ff;
  margin-bottom: 16px;
}

.angle-stack {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-bottom: 28px;
}

.angle-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 7px;
}

.angle-top strong {
  font-size: 0.92rem;
  color: #ffffff;
}

.angle-top span {
  font-size: 0.79rem;
  color: #cbd5e8;
}

.angle-track {
  height: 9px;
  border-radius: 999px;
  background-color: #172347;
  overflow: hidden;
}

.angle-fill {
  height: 100%;
  border-radius: 999px;
  background-color: #5a77df;
}

.angle-fill.is-front {
  background-color: #92a6ff;
}

.dist-pair {
  margin: 0;
  padding-top: 20px;
  border-top: 1px solid #2c3e70;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.dist-item {
  display: flex;
  flex-direction: column-reverse;
  gap: 3px;
}

.dist-item--sep {
  padding-left: 18px;
  border-left: 1px solid #2c3e70;
}

.dist-item dt {
  font-size: 0.8rem;
  color: #cbd5e8;
}

.dist-item dd {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.65rem;
  font-weight: 700;
  line-height: 1.05;
}

.dist-good { color: #6ee7b7; }
.dist-low  { color: #fda4af; }

/* Band 8B: White Usability & Acceptance */
.val-kpi-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--lp-border);
  border-bottom: 1px solid var(--lp-border);
  padding-block: 28px;
  margin-bottom: 52px;
}

.vk-col {
  padding-right: 24px;
}

.vk-col--sep {
  padding-left: 28px;
  border-left: 1px solid var(--lp-border);
}

.vk-num {
  font-family: var(--font-display);
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.05;
  color: var(--lp-ink);
  margin-bottom: 6px;
}

.vk-num--indigo {
  color: var(--lp-primary-dark);
}

.vk-col h3 {
  font-family: var(--font-display);
  font-size: 1.06rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 3px;
}

.vk-col p {
  font-size: 0.84rem;
  color: var(--lp-ink-muted);
  margin: 0;
}

.sub-kicker {
  display: block;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--lp-primary-dark);
  margin-bottom: 6px;
}

.eval-duo {
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
  gap: 48px;
  align-items: start;
  padding-bottom: 52px;
  border-bottom: 1px solid var(--lp-border);
  margin-bottom: 52px;
}

.eval-right {
  padding-left: 48px;
  border-left: 1px solid var(--lp-border);
}

.eval-title {
  font-family: var(--font-display);
  font-size: 1.12rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 18px;
}

.chart-box {
  height: 256px;
}

.uat-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
}

.uat-table th,
.uat-table td {
  text-align: left;
  padding: 12px 10px;
  border-bottom: 1px solid var(--lp-border-soft);
  vertical-align: top;
}

.uat-table tr:first-child th,
.uat-table tr:first-child td {
  border-top: 1px solid var(--lp-border);
}

.uat-table td {
  color: var(--lp-ink-secondary);
}

.col-q {
  width: 42px;
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.col-resp {
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--lp-ink) !important;
  white-space: nowrap;
}

.deploy-split {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 48px;
  align-items: center;
}

.uat-quote {
  margin: 0;
  padding: 4px 0 4px 26px;
  border-left: 3px solid var(--lp-primary-dark);
}

.q-text {
  font-family: var(--font-display);
  font-size: clamp(2rem, 1.65rem + 1.3vw, 2.85rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: var(--lp-ink);
  margin: 4px 0 20px;
}

.q-foot strong {
  display: block;
  font-family: var(--font-display);
  font-size: 1.02rem;
  color: var(--lp-ink);
}

.q-foot span {
  display: block;
  font-size: 0.84rem;
  color: var(--lp-ink-muted);
  margin-bottom: 10px;
}

.q-foot p {
  font-size: 0.9rem;
  line-height: 1.58;
  color: var(--lp-ink-secondary);
  margin: 0;
}

.photo-figure {
  margin: 0;
}

.photo-frame {
  border-radius: 14px;
  border: 1px solid var(--lp-border);
  overflow: hidden;
  background-color: #ffffff;
}

.media-fallback {
  padding: 28px;
  text-align: center;
  font-size: 0.9rem;
  color: #505874;
}

.deploy-photo {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.photo-cap {
  margin-top: 10px;
  font-size: 0.82rem;
  color: var(--lp-ink-muted);
}

@media (max-width: 1040px) {
  .endurance-strip,
  .qa-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 24px;
  }

  .end-cell--sep,
  .qa-item--sep {
    border-left: none;
    padding-left: 0;
  }

  .replay-angle-split,
  .val-kpi-strip,
  .eval-duo,
  .deploy-split {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .angle-col,
  .eval-right {
    padding-left: 0;
    padding-top: 28px;
    border-left: none;
  }

  .angle-col {
    border-top: 1px solid #2c3e70;
  }

  .eval-right {
    border-top: 1px solid var(--lp-border);
  }

  .vk-col--sep {
    padding-left: 0;
    padding-top: 20px;
    border-left: none;
    border-top: 1px solid var(--lp-border);
  }
}

@media (max-width: 640px) {
  .endurance-strip,
  .qa-strip,
  .dist-pair {
    grid-template-columns: 1fr;
  }

  .dist-item--sep {
    padding-left: 0;
    padding-top: 14px;
    border-left: none;
    border-top: 1px solid #2c3e70;
  }

  .col-resp {
    white-space: normal;
  }
}
</style>

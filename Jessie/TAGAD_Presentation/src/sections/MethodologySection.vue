<script setup>
import { computed, ref } from 'vue'
import {
  OTHER_METHODS,
  SPIRAL_CYCLES,
  SPIRAL_PHASES,
  TECH_STACK_GROUPS,
} from '../data/researchData'

const activeIdx = ref(4)
const activeCycle = computed(() => SPIRAL_CYCLES[activeIdx.value])

function onTabKeydown(e, idx) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    activeIdx.value = (idx + 1) % SPIRAL_CYCLES.length
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    activeIdx.value = (idx - 1 + SPIRAL_CYCLES.length) % SPIRAL_CYCLES.length
  } else if (e.key === 'Home') {
    e.preventDefault()
    activeIdx.value = 0
  } else if (e.key === 'End') {
    e.preventDefault()
    activeIdx.value = SPIRAL_CYCLES.length - 1
  }
}
</script>

<template>
  <section id="methods" class="band band--navy">
    <div class="lp-container">
      <!-- Block 1: Spiral Model & Cycles -->
      <div class="section-head" data-reveal>
        <div class="section-head-copy">
          <p class="section-kicker section-kicker--on-navy">05 · Research Methods</p>
          <h2 class="display-h2">How We Built TAGAD: Spiral Model</h2>
          <p class="lead-copy lead-copy--on-navy">
            We built TAGAD in repeated cycles using the Spiral Model: Planning, Risk Analysis, Development, and Evaluation.
          </p>
        </div>

        <div class="takeaway-box takeaway-box--navy" aria-label="Key takeaway">
          <span class="takeaway-num t-num">5 Cycles</span>
          <span class="takeaway-copy">Each cycle fixed a real problem we found during testing.</span>
        </div>
      </div>

      <!-- Four Spiral Phases -->
      <div class="phases-strip" data-reveal>
        <div
          v-for="(phase, idx) in SPIRAL_PHASES"
          :key="phase.num"
          :class="['phase-col', { 'phase-col--sep': idx > 0 }]"
        >
          <span class="phase-num t-num">{{ phase.num }}</span>
          <h3>{{ phase.name }}</h3>
          <p>{{ phase.desc }}</p>
        </div>
      </div>

      <!-- Interactive 5-Cycle Inspector -->
      <div class="timeline-grid" role="tablist" aria-label="Spiral development cycles" data-reveal>
        <button
          v-for="(c, idx) in SPIRAL_CYCLES"
          :key="c.num"
          type="button"
          role="tab"
          :aria-selected="String(idx === activeIdx)"
          :class="['cycle-col', { 'is-active': idx === activeIdx }]"
          @click="activeIdx = idx"
          @keydown="onTabKeydown($event, idx)"
        >
          <span class="cycle-num t-num">Cycle {{ c.num }}</span>
          <span class="cycle-short">{{ c.short }}</span>
          <span class="cycle-metric t-num">{{ c.metric }}</span>
        </button>
      </div>

      <div class="cycle-inspector" role="tabpanel" data-reveal style="--reveal-delay: 60ms">
        <div class="insp-head">
          <h3>{{ activeCycle.title }}</h3>
          <span class="insp-metric t-num">{{ activeCycle.metric }}</span>
        </div>

        <div class="insp-grid">
          <div class="insp-cell">
            <span class="cell-lbl cell-lbl--risk">Problem found</span>
            <p>{{ activeCycle.problem }}</p>
          </div>
          <div class="insp-cell insp-cell--sep">
            <span class="cell-lbl cell-lbl--fix">What we changed</span>
            <p>{{ activeCycle.change }}</p>
          </div>
          <div class="insp-cell insp-cell--sep">
            <span class="cell-lbl cell-lbl--out">Result</span>
            <p>{{ activeCycle.result }}</p>
          </div>
        </div>
      </div>

      <details class="speaker-notes speaker-notes--navy" data-reveal>
        <summary>Speaker notes · Spiral Model</summary>
        <p>
          We chose the Spiral Model because our project combines cameras, machine learning, and a web app, so we had to test and fix risks every round. You can click any cycle to see what changed: we retrained our head detector on SCUT-HEAD A+B, dropped DAiSEE when it scored 24.39%, fixed near-duplicate leakage with 5-fold grouped cross-validation, added 20 facial blendshapes, and finally added DIPSER in-person data so Engaged recall jumped from 3.80% to 56.90%.
        </p>
      </details>

      <!-- Block 2: Tech Stack -->
      <div class="stack-block" data-reveal style="--reveal-delay: 90ms">
        <div class="block-head">
          <div>
            <span class="sub-kicker">Technology Stack</span>
            <h3 class="display-h3 block-title">Tools and Hardware We Used</h3>
          </div>
          <div class="takeaway-pill takeaway-pill--navy">
            <strong>3 VIGI C440I cameras + RTX 4050 GPU</strong> · Open-source web and ML stack
          </div>
        </div>

        <div class="table-scroll" tabindex="0" role="region" aria-label="TAGAD technology stack">
          <table class="stack-table">
            <thead>
              <tr>
                <th scope="col" class="col-cat">Layer</th>
                <th scope="col" class="col-tools">Tools &amp; Hardware</th>
                <th scope="col">What It Does</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in TECH_STACK_GROUPS" :key="row.category">
                <th scope="row" class="col-cat">{{ row.category }}</th>
                <td class="col-tools">{{ row.tools }}</td>
                <td>{{ row.role }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <details class="speaker-notes speaker-notes--navy">
          <summary>Speaker notes · Tech Stack</summary>
          <p>
            The frontend uses Vue 3, Tailwind CSS, and Chart.js so teachers only need a regular browser. The backend runs on Django 5.2, Channels, Redis, and PostgreSQL to sync slides and store numeric counts only. For computer vision, we use YOLOv11n, MediaPipe, and scikit-learn SVM running locally on an RTX 4050 GPU with three VIGI C440I classroom cameras.
          </p>
        </details>
      </div>

      <!-- Block 3: Other Methods -->
      <div class="other-block" data-reveal style="--reveal-delay: 120ms">
        <div class="block-head">
          <div>
            <span class="sub-kicker">Survey, Design, and Testing</span>
            <h3 class="display-h3 block-title">Other Research Methods</h3>
          </div>
          <div class="takeaway-pill takeaway-pill--navy">
            <strong>16/16 objective tests</strong> · 95% Alpha · 93.75% Beta · 5.00/5.00 UAT
          </div>
        </div>

        <div class="other-triad">
          <article
            v-for="(item, idx) in OTHER_METHODS"
            :key="item.num"
            :class="['other-col', { 'other-col--sep': idx > 0 }]"
          >
            <span class="other-num t-num">/{{ item.num }}</span>
            <h4>{{ item.title }}</h4>
            <ul>
              <li v-for="pt in item.points" :key="pt">{{ pt }}</li>
            </ul>
          </article>
        </div>

        <details class="speaker-notes speaker-notes--navy">
          <summary>Speaker notes · Survey, Design, and Testing</summary>
          <p>
            From February to June 2026, we surveyed 20 teachers and 22 students to confirm the classroom problem. We followed our requirements and design diagrams from the paper—including the IPO model, Use Case diagram, database ERD, and 3-tier architecture. For testing, we passed 16 out of 16 objective tests, scored 95% in Alpha, 93.75% in Beta, 5.00 out of 5.00 in User Acceptance, and checked our models with 5-fold grouped cross-validation.
          </p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.takeaway-box--navy {
  background-color: #111b36;
  border: 1px solid #2c3e70;
  border-left: 3px solid #92a6ff;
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
  color: #ffffff;
}

.takeaway-copy {
  font-size: 0.85rem;
  line-height: 1.48;
  color: #cbd5e8;
}

.phases-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid #2c3e70;
  border-bottom: 1px solid #2c3e70;
  padding-block: 20px;
  margin-bottom: 28px;
}

.phase-col {
  padding-right: 18px;
}

.phase-col--sep {
  padding-left: 20px;
  border-left: 1px solid #2c3e70;
}

.phase-num {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  color: #92a6ff;
  margin-bottom: 4px;
}

.phase-col h3 {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 4px;
}

.phase-col p {
  font-size: 0.84rem;
  line-height: 1.5;
  color: #cbd5e8;
  margin: 0;
}

.timeline-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  border-top: 1px solid #2c3e70;
  margin-bottom: 24px;
}

.cycle-col {
  text-align: left;
  background-color: transparent;
  border: none;
  border-top: 3px solid transparent;
  margin-top: -2px;
  padding: 18px 16px;
  min-height: 44px;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: background-color 160ms ease, border-color 160ms ease;
}

.cycle-col:hover {
  background-color: rgba(255, 255, 255, 0.04);
  border-top-color: #92a6ff;
}

.cycle-col.is-active {
  background-color: #3e53a0;
  border-top-color: #ffffff;
  border-radius: 0 0 10px 10px;
}

.cycle-num {
  font-size: 0.78rem;
  font-weight: 700;
  color: #92a6ff;
}

.cycle-col.is-active .cycle-num {
  color: #e7ebfa;
}

.cycle-short {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 600;
  color: #ffffff;
}

.cycle-metric {
  font-size: 0.8rem;
  font-weight: 600;
  color: #cbd5e8;
}

.cycle-col.is-active .cycle-metric {
  color: #ffffff;
}

.cycle-inspector {
  background-color: #111b36;
  border: 1px solid #2c3e70;
  border-radius: 14px;
  padding: 28px 32px;
}

.insp-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding-bottom: 18px;
  border-bottom: 1px solid #2c3e70;
  margin-bottom: 22px;
}

.insp-head h3 {
  font-family: var(--font-display);
  font-size: 1.24rem;
  font-weight: 600;
  color: #ffffff;
  margin: 0;
}

.insp-metric {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 700;
  color: #92a6ff;
}

.insp-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.insp-cell--sep {
  padding-left: 24px;
  border-left: 1px solid #2c3e70;
}

.cell-lbl {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 6px;
}

.cell-lbl--risk { color: #fda4af; }
.cell-lbl--fix  { color: #92a6ff; }
.cell-lbl--out  { color: #6ee7b7; }

.insp-cell p {
  font-size: 0.91rem;
  line-height: 1.58;
  color: #cbd5e8;
  margin: 0;
}

.stack-block,
.other-block {
  margin-top: 60px;
  padding-top: 44px;
  border-top: 1px solid #2c3e70;
}

.block-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px 20px;
  margin-bottom: 22px;
}

.sub-kicker {
  display: block;
  font-size: 0.82rem;
  font-weight: 600;
  color: #92a6ff;
  margin-bottom: 6px;
}

.block-title {
  color: #ffffff;
}

.takeaway-pill--navy {
  background-color: #111b36;
  border: 1px solid #2c3e70;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 0.84rem;
  color: #cbd5e8;
}

.takeaway-pill--navy strong {
  color: #ffffff;
}

.table-scroll {
  overflow-x: auto;
}

.stack-table {
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
  font-size: 0.91rem;
}

.stack-table th,
.stack-table td {
  text-align: left;
  padding: 14px 16px;
  border-bottom: 1px solid #1e2d57;
  vertical-align: top;
}

.stack-table thead th {
  font-size: 0.8rem;
  font-weight: 700;
  color: #92a6ff;
  border-top: 1px solid #2c3e70;
  border-bottom: 1.5px solid #2c3e70;
}

.stack-table td {
  color: #cbd5e8;
  line-height: 1.54;
}

.col-cat {
  width: 18%;
  font-family: var(--font-display);
  font-weight: 600;
  color: #ffffff !important;
}

.col-tools {
  width: 36%;
  font-weight: 600;
  color: #e7ebfa !important;
}

.other-triad {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid #2c3e70;
}

.other-col {
  padding: 24px 28px 0 0;
}

.other-col--sep {
  padding-left: 28px;
  border-left: 1px solid #2c3e70;
}

.other-num {
  display: block;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  color: #92a6ff;
  margin-bottom: 6px;
}

.other-col h4 {
  font-family: var(--font-display);
  font-size: 1.14rem;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 12px;
}

.other-col ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.other-col li {
  font-size: 0.89rem;
  line-height: 1.58;
  color: #cbd5e8;
}

/* Collapsible Speaker Notes */
.speaker-notes--navy {
  margin-top: 20px;
  border: 1px solid #2c3e70;
  border-radius: 10px;
  background-color: #111b36;
}

.speaker-notes--navy summary {
  padding: 12px 16px;
  min-height: 44px;
  display: flex;
  align-items: center;
  font-size: 0.84rem;
  font-weight: 600;
  color: #92a6ff;
  list-style: none;
}

.speaker-notes--navy summary::-webkit-details-marker {
  display: none;
}

.speaker-notes--navy summary::before {
  content: '+';
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-right: 10px;
  border-radius: 4px;
  background-color: #172347;
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 0.85rem;
}

.speaker-notes--navy[open] summary::before {
  content: '−';
}

.speaker-notes--navy p {
  margin: 0;
  padding: 0 16px 14px 46px;
  font-size: 0.88rem;
  line-height: 1.62;
  color: #cbd5e8;
}

@media (max-width: 1080px) {
  .phases-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 20px;
  }

  .phase-col--sep {
    padding-left: 0;
    border-left: none;
  }

  .timeline-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .other-triad {
    grid-template-columns: 1fr;
  }

  .other-col {
    padding: 22px 0;
  }

  .other-col--sep {
    padding-left: 0;
    border-left: none;
    border-top: 1px solid #2c3e70;
  }
}

@media (max-width: 720px) {
  .phases-strip,
  .timeline-grid,
  .insp-grid {
    grid-template-columns: 1fr;
  }

  .cycle-inspector {
    padding: 22px 20px;
  }

  .insp-cell--sep {
    padding-left: 0;
    padding-top: 16px;
    border-left: none;
    border-top: 1px solid #2c3e70;
  }
}
</style>

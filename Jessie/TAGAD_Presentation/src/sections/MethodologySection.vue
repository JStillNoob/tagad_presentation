<script setup>
import { computed, ref } from 'vue'
import { OTHER_METHODS, SPIRAL_CYCLES, TECH_STACK_GROUPS } from '../data/researchData'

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
  <!-- Clean Spiral cycle tabs (no duplicated snippet walls) + Tech Stack table + 3-column Other Methods -->
  <section id="methods" class="band band--navy">
    <div class="lp-container">
      <div class="section-head" data-reveal>
        <div class="section-head-copy">
          <p class="section-kicker section-kicker--on-navy">05 · Research Methods</p>
          <h2 class="display-h2">Spiral engineering, open-source stack, and structured validation.</h2>
          <p class="lead-copy lead-copy--on-navy">
            Built over ~10 months via the Boehm Spiral Model [24] (Planning, Risk Analysis, Development, Evaluation). Select any cycle below to inspect its risk and fix.
          </p>
        </div>
      </div>

      <!-- A. Spiral Methodology -->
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
            <span class="cell-lbl cell-lbl--risk">Risk identified</span>
            <p>{{ activeCycle.risk }}</p>
          </div>
          <div class="insp-cell insp-cell--sep">
            <span class="cell-lbl cell-lbl--fix">Engineering action</span>
            <p>{{ activeCycle.fix }}</p>
          </div>
          <div class="insp-cell insp-cell--sep">
            <span class="cell-lbl cell-lbl--out">Measured result</span>
            <p>{{ activeCycle.outcome }}</p>
          </div>
        </div>
      </div>

      <!-- B. Tech Stack -->
      <div class="stack-block" data-reveal style="--reveal-delay: 90ms">
        <div class="block-head">
          <h3 class="display-h3 block-title">Technology stack &amp; edge hardware</h3>
          <span class="block-meta">Tables 4 &amp; 5 · 100% open-source software</span>
        </div>

        <div class="table-scroll" tabindex="0" role="region" aria-label="TAGAD technology stack">
          <table class="stack-table">
            <thead>
              <tr>
                <th scope="col" class="col-cat">Layer</th>
                <th scope="col" class="col-tools">Tools &amp; Platforms</th>
                <th scope="col">Role in System</th>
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
      </div>

      <!-- C. Other Methods -->
      <div class="other-block" data-reveal style="--reveal-delay: 120ms">
        <div class="block-head">
          <h3 class="display-h3 block-title">Data gathering, design &amp; evaluation methods</h3>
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
      </div>
    </div>
  </section>
</template>

<style scoped>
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
  font-size: 1.28rem;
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
  font-size: 0.9rem;
  line-height: 1.6;
  color: #cbd5e8;
  margin: 0;
}

.stack-block,
.other-block {
  margin-top: 64px;
  padding-top: 44px;
  border-top: 1px solid #2c3e70;
}

.block-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 22px;
}

.block-title {
  color: #ffffff;
}

.block-meta {
  font-size: 0.84rem;
  font-weight: 500;
  color: #cbd5e8;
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
  width: 34%;
  font-weight: 600;
  color: #e7ebfa !important;
}

.other-triad {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid #2c3e70;
}

.other-col {
  padding: 26px 28px 0 0;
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
  font-size: 1.16rem;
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
  font-size: 0.88rem;
  line-height: 1.58;
  color: #cbd5e8;
}

@media (max-width: 1080px) {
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

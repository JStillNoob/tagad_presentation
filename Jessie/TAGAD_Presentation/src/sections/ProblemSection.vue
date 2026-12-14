<script setup>
import AnimatedNumber from '../components/AnimatedNumber.vue'
import {
  OPERATIONAL_GAPS,
  PROBLEM_CONTEXT_KPIS,
  RESEARCH_GAP_ROWS,
} from '../data/researchData'
</script>

<template>
  <!-- Focused Midnight Navy root-cause sidebar, crisp 2-col survey list, concise Table 1, and unified acceptance takeaway -->
  <section id="problem" class="band band--alt">
    <div class="lp-container">
      <div class="section-head" data-reveal>
        <div class="section-head-copy">
          <p class="section-kicker">03 · Problem Statement</p>
          <h2 class="display-h2">One teacher cannot read forty faces while lecturing.</h2>
          <p class="lead-copy">
            Philippine classroom realities and our Davao City SHS survey (n = 20 teachers, n = 22 students, Feb to Jun 2026) highlight five monitoring gaps.
          </p>
        </div>
      </div>

      <div class="problem-split">
        <aside class="root-card" data-reveal>
          <span class="root-kicker">Root cause</span>
          <p class="root-statement">
            Unaided visual observation in crowded 1:40 classrooms leaves silent confusion and distraction hidden until graded assessments arrive.
          </p>

          <dl class="root-kpi-list">
            <div v-for="k in PROBLEM_CONTEXT_KPIS" :key="k.value" class="root-kpi-row">
              <dt>{{ k.label }}</dt>
              <dd class="t-num">{{ k.value }}</dd>
            </div>
          </dl>
        </aside>

        <ol class="gaps-list">
          <li
            v-for="(gap, idx) in OPERATIONAL_GAPS"
            :key="gap.num"
            class="gap-row"
            data-reveal
            :style="{ '--reveal-delay': `${idx * 50}ms` }"
          >
            <span class="gap-num t-num" aria-hidden="true">0{{ gap.num }}</span>
            <div class="gap-body">
              <div class="gap-top">
                <h3>{{ gap.title }}</h3>
                <strong v-if="gap.pct !== null" class="gap-pct t-num">{{ gap.pct.toFixed(1) }}%</strong>
              </div>
              <p>{{ gap.desc }}</p>
              <div v-if="gap.pct !== null" class="gap-track" aria-hidden="true">
                <div class="gap-fill" :style="{ width: `${gap.pct}%` }" />
              </div>
            </div>
          </li>
        </ol>
      </div>

      <div class="gap-matrix-wrap" data-reveal style="--reveal-delay: 80ms">
        <div class="matrix-head">
          <h3 class="display-h3">Existing platforms vs. TAGAD</h3>
          <span class="matrix-caption">Table 1 · Literature gap comparison [15][16][17]</span>
        </div>

        <div class="table-scroll" tabindex="0" role="region" aria-label="Feature comparison table">
          <table class="gap-table">
            <thead>
              <tr>
                <th scope="col" class="col-feat">Capability</th>
                <th scope="col">BeeHonest [17]</th>
                <th scope="col">ClassEngage AI [16]</th>
                <th scope="col">SeenMood [15]</th>
                <th scope="col" class="col-tagad col-tagad--head">TAGAD (Proposed)</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in RESEARCH_GAP_ROWS" :key="row.feature">
                <th scope="row" class="col-feat">{{ row.feature }}</th>
                <td>{{ row.beehonest }}</td>
                <td>{{ row.classengage }}</td>
                <td>{{ row.seenmood }}</td>
                <td class="col-tagad">{{ row.tagad }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="openness-strip" data-reveal style="--reveal-delay: 110ms">
        <div class="open-copy">
          <span class="sub-kicker">Significance of the proposed solution (Table 2)</span>
          <h3>High stakeholder acceptance for supportive, RA 10173 privacy-safe classroom analytics.</h3>
        </div>
        <div class="open-stats">
          <div class="open-stat">
            <strong class="t-num"><AnimatedNumber :value="95.0" :decimals="1" suffix="%" /></strong>
            <span>SHS teachers open to AI support</span>
          </div>
          <div class="open-sep" aria-hidden="true" />
          <div class="open-stat">
            <strong class="t-num"><AnimatedNumber :value="90.9" :decimals="1" suffix="%" /></strong>
            <span>SHS students open to tracking</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.problem-split {
  display: grid;
  grid-template-columns: minmax(0, 0.36fr) minmax(0, 0.64fr);
  gap: 44px;
  align-items: start;
}

.root-card {
  background-color: #08112f;
  color: #ffffff;
  border-radius: 16px;
  padding: 34px 30px;
}

.root-kicker {
  display: block;
  font-size: 0.84rem;
  font-weight: 600;
  color: #92a6ff;
  margin-bottom: 10px;
}

.root-statement {
  font-size: 0.98rem;
  line-height: 1.62;
  color: #e7ebfa;
  margin: 0 0 24px;
}

.root-kpi-list {
  margin: 0;
  padding-top: 20px;
  border-top: 1px solid #2c3e70;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.root-kpi-row {
  display: flex;
  flex-direction: column-reverse;
  gap: 2px;
}

.root-kpi-row dd {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.24rem;
  font-weight: 600;
  color: #92a6ff;
}

.root-kpi-row dt {
  font-size: 0.82rem;
  line-height: 1.44;
  color: #cbd5e8;
}

.gaps-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--lp-border);
}

.gap-row {
  padding: 20px 0;
  border-bottom: 1px solid var(--lp-border);
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: 16px;
  align-items: start;
}

.gap-num {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--lp-primary-dark);
  padding-top: 2px;
}

.gap-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 4px;
}

.gap-top h3 {
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0;
}

.gap-pct {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.gap-body p {
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--lp-ink-secondary);
  margin: 0;
}

.gap-track {
  margin-top: 10px;
  height: 6px;
  border-radius: 999px;
  background-color: var(--lp-tint-1);
  overflow: hidden;
}

.gap-fill {
  height: 100%;
  border-radius: 999px;
  background-color: #3e53a0;
}

.gap-matrix-wrap {
  margin-top: 64px;
  padding-top: 48px;
  border-top: 1px solid var(--lp-border);
}

.matrix-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.matrix-caption {
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--lp-ink-muted);
}

.table-scroll {
  overflow-x: auto;
}

.gap-table {
  width: 100%;
  min-width: 700px;
  border-collapse: collapse;
  font-size: 0.91rem;
}

.gap-table th,
.gap-table td {
  text-align: left;
  padding: 14px 16px;
  border-bottom: 1px solid var(--lp-border-soft);
  vertical-align: top;
}

.gap-table thead th {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--lp-ink-muted);
  border-top: 1px solid var(--lp-border);
  border-bottom: 1.5px solid var(--lp-border);
}

.gap-table td {
  color: var(--lp-ink-secondary);
}

.col-feat {
  font-weight: 600;
  color: var(--lp-ink) !important;
  width: 19%;
}

.col-tagad {
  background-color: var(--lp-tint-1);
  color: var(--lp-ink) !important;
  font-weight: 600;
  width: 28%;
}

.col-tagad--head {
  background-color: #08112f !important;
  color: #ffffff !important;
  border-radius: 8px 8px 0 0;
}

.openness-strip {
  margin-top: 52px;
  padding-top: 34px;
  border-top: 1px solid var(--lp-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.sub-kicker {
  display: block;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--lp-primary-dark);
  margin-bottom: 6px;
}

.open-copy h3 {
  font-family: var(--font-display);
  font-size: 1.32rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0;
  max-width: 560px;
}

.open-stats {
  display: flex;
  align-items: center;
  gap: 32px;
  flex-shrink: 0;
}

.open-stat {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.open-stat strong {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 700;
  line-height: 1.05;
  color: var(--lp-primary-dark);
}

.open-stat span {
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--lp-ink-secondary);
}

.open-sep {
  width: 1px;
  height: 44px;
  background-color: var(--lp-border);
}

@media (max-width: 1040px) {
  .problem-split {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .openness-strip {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 640px) {
  .gap-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }

  .open-stats {
    flex-wrap: wrap;
    gap: 20px;
  }

  .open-sep {
    display: none;
  }
}
</style>

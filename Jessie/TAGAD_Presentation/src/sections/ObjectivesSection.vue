<script setup>
import { EXPECTED_OUTPUTS, SPECIFIC_OBJECTIVES } from '../data/researchData'
</script>

<template>
  <!-- Clean General Objective focal block, uncluttered Specific Objectives list, and open 3-column Expected Outputs -->
  <section id="objectives" class="band band--white">
    <div class="lp-container">
      <div class="section-head" data-reveal>
        <div class="section-head-copy">
          <p class="section-kicker">04 · Project Objectives</p>
          <h2 class="display-h2">General objective, four specific targets, and three system outputs.</h2>
        </div>
      </div>

      <div class="obj-split">
        <aside class="general-card" data-reveal>
          <span class="general-kicker">General Objective · 1.3.1</span>
          <h3 class="general-heading">Real-time classroom monitoring support</h3>
          <p class="general-text">
            To develop TAGAD, a real-time classroom engagement monitoring system that supports K-12 and higher education teachers in Davao City in observing student behavioral engagement during live instruction through an automated computer vision pipeline.
          </p>
        </aside>

        <ol class="specific-list">
          <li
            v-for="(obj, idx) in SPECIFIC_OBJECTIVES"
            :key="obj.code"
            class="specific-row"
            data-reveal
            :style="{ '--reveal-delay': `${idx * 55}ms` }"
          >
            <span class="specific-num t-num" aria-hidden="true">{{ obj.num }}</span>
            <div class="specific-content">
              <div class="specific-head">
                <h3>{{ obj.title }}</h3>
                <span class="specific-code t-num">{{ obj.code }}</span>
              </div>
              <p class="specific-desc">{{ obj.desc }}</p>
              <p class="specific-module">{{ obj.module }}</p>
            </div>
          </li>
        </ol>
      </div>

      <div class="outputs-block" data-reveal style="--reveal-delay: 110ms">
        <div class="outputs-head">
          <h3 class="display-h3">Expected system outputs</h3>
          <span class="outputs-meta">Conceptual Framework · Section 2.3.1.3</span>
        </div>

        <div class="outputs-triad">
          <article
            v-for="(out, idx) in EXPECTED_OUTPUTS"
            :key="out.num"
            :class="['output-col', { 'output-col--sep': idx > 0 }]"
          >
            <span class="output-num t-num">Output {{ out.num }}</span>
            <h4>{{ out.title }}</h4>
            <p>{{ out.desc }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.obj-split {
  display: grid;
  grid-template-columns: minmax(0, 0.36fr) minmax(0, 0.64fr);
  gap: 44px;
  align-items: start;
}

.general-card {
  background-color: #08112f;
  color: #ffffff;
  border-radius: 16px;
  padding: 36px 32px;
}

.general-kicker {
  display: block;
  font-size: 0.84rem;
  font-weight: 600;
  color: #92a6ff;
  margin-bottom: 10px;
}

.general-heading {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.22;
  color: #ffffff;
  margin: 0 0 16px;
}

.general-text {
  font-size: 0.96rem;
  line-height: 1.66;
  color: #cbd5e8;
  margin: 0;
}

.specific-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--lp-border);
}

.specific-row {
  padding: 22px 0;
  border-bottom: 1px solid var(--lp-border);
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: 18px;
  align-items: start;
}

.specific-num {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.2;
  color: var(--lp-primary-dark);
}

.specific-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 5px;
}

.specific-head h3 {
  font-family: var(--font-display);
  font-size: 1.14rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0;
}

.specific-code {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--lp-primary-dark);
}

.specific-desc {
  font-size: 0.92rem;
  line-height: 1.56;
  color: var(--lp-ink-secondary);
  margin: 0 0 6px;
}

.specific-module {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--lp-ink-muted);
  margin: 0;
}

.outputs-block {
  margin-top: 64px;
  padding-top: 48px;
  border-top: 1px solid var(--lp-border);
}

.outputs-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 22px;
}

.outputs-meta {
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--lp-ink-muted);
}

.outputs-triad {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--lp-border);
  border-bottom: 1px solid var(--lp-border);
}

.output-col {
  padding: 26px 28px 26px 0;
}

.output-col--sep {
  padding-left: 28px;
  border-left: 1px solid var(--lp-border);
}

.output-num {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
  margin-bottom: 6px;
}

.output-col h4 {
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0 0 6px;
}

.output-col p {
  font-size: 0.88rem;
  line-height: 1.56;
  color: var(--lp-ink-secondary);
  margin: 0;
}

@media (max-width: 1040px) {
  .obj-split,
  .outputs-triad {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .output-col {
    padding: 20px 0;
  }

  .output-col--sep {
    padding-left: 0;
    border-left: none;
    border-top: 1px solid var(--lp-border);
  }
}

@media (max-width: 560px) {
  .specific-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}
</style>

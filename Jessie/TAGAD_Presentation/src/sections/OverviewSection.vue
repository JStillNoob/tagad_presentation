<script setup>
import { INTENDED_USERS, OVERVIEW_PILLARS } from '../data/researchData'
</script>

<template>
  <!-- Open editorial 3-column context + concise Intended Users table with generous breathing room -->
  <section id="overview" class="band band--white">
    <div class="lp-container">
      <div class="section-head" data-reveal>
        <div class="section-head-copy">
          <p class="section-kicker">02 · Project Overview and Background</p>
          <h2 class="display-h2">Privacy-first attention analytics built for face-to-face classrooms.</h2>
        </div>
      </div>

      <div class="overview-pillars">
        <article
          v-for="(pillar, idx) in OVERVIEW_PILLARS"
          :key="pillar.num"
          :class="['pillar-col', { 'pillar-col--sep': idx > 0 }]"
          data-reveal
          :style="{ '--reveal-delay': `${idx * 55}ms` }"
        >
          <span class="pillar-num t-num">/{{ pillar.num }}</span>
          <h3>{{ pillar.title }}</h3>
          <p>{{ pillar.summary }}</p>
        </article>
      </div>

      <div class="users-block" data-reveal style="--reveal-delay: 100ms">
        <div class="users-head">
          <h3 class="display-h3">Intended users and target audience</h3>
          <span class="users-meta">Table 3 · Four multi-tenant roles</span>
        </div>

        <div class="table-scroll" tabindex="0" role="region" aria-label="Intended users and target audience">
          <table class="users-table">
            <thead>
              <tr>
                <th scope="col" class="col-role">Role</th>
                <th scope="col" class="col-audience">Target Audience</th>
                <th scope="col">Primary Responsibilities</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="u in INTENDED_USERS" :key="u.role">
                <th scope="row" class="col-role">{{ u.role }}</th>
                <td class="col-audience">{{ u.audience }}</td>
                <td>{{ u.needs }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.overview-pillars {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--lp-border);
  border-bottom: 1px solid var(--lp-border);
  margin-bottom: 64px;
}

.pillar-col {
  padding: 30px 32px 30px 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.pillar-col--sep {
  padding-left: 32px;
  border-left: 1px solid var(--lp-border);
}

.pillar-num {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
}

.pillar-col h3 {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--lp-ink);
  margin: 0;
}

.pillar-col p {
  font-size: 0.94rem;
  line-height: 1.62;
  color: var(--lp-ink-secondary);
  margin: 0;
}

.users-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.users-meta {
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--lp-ink-muted);
}

.table-scroll {
  overflow-x: auto;
}

.users-table {
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
  font-size: 0.92rem;
}

.users-table th,
.users-table td {
  text-align: left;
  padding: 15px 16px;
  border-bottom: 1px solid var(--lp-border-soft);
  vertical-align: top;
}

.users-table thead th {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--lp-ink-muted);
  border-top: 1px solid var(--lp-border);
  border-bottom: 1.5px solid var(--lp-border);
}

.users-table td {
  color: var(--lp-ink-secondary);
  line-height: 1.54;
}

.col-role {
  width: 22%;
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--lp-ink) !important;
}

.col-audience {
  width: 26%;
  font-weight: 500;
  color: var(--lp-ink) !important;
}

@media (max-width: 980px) {
  .overview-pillars {
    grid-template-columns: 1fr;
    margin-bottom: 48px;
  }

  .pillar-col {
    padding: 24px 0;
  }

  .pillar-col--sep {
    padding-left: 0;
    border-left: none;
    border-top: 1px solid var(--lp-border);
  }
}
</style>

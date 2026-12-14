<script setup>
import { computed, ref } from 'vue'
import {
  ACHIEVEMENTS,
  PAPER_REFERENCES,
  RESEARCHER_RECS,
  TEAM_MEMBERS,
  USER_RECS,
} from '../data/researchData'
import { useScrollScrub } from '../composables/useScrollReveal'

const closingRef = ref(null)
useScrollScrub(closingRef, '--cta-progress')

const showAllRefs = ref(false)
const coreCount = PAPER_REFERENCES.filter((r) => r.core).length
const visibleRefs = computed(() =>
  showAllRefs.value ? PAPER_REFERENCES : PAPER_REFERENCES.filter((r) => r.core),
)

const researchers = TEAM_MEMBERS.filter((m) => !m.isAdviser)
const adviser = TEAM_MEMBERS.find((m) => m.isAdviser)
</script>

<template>
  <div id="conclusion">
    <!-- Section 09: Conclusions and Recommendations -->
    <section class="band band--navy conc-section">
      <div class="lp-container">
        <div class="section-head" data-reveal>
          <div class="section-head-copy">
            <p class="section-kicker section-kicker--on-navy">09 · Conclusions and Recommendations</p>
            <h2 class="display-h2">All four objectives fulfilled, with a clear next-cycle roadmap.</h2>
          </div>
        </div>

        <div class="conc-grid">
          <div class="conc-col" data-reveal>
            <span class="col-heading col-heading--indigo">Objectives Achieved (Section 4.1)</span>

            <div class="ach-list">
              <article v-for="a in ACHIEVEMENTS" :key="a.code" class="ach-item">
                <span class="ach-check" aria-hidden="true">✓</span>
                <div>
                  <div class="ach-top">
                    <h3>{{ a.title }}</h3>
                    <span class="ach-code t-num">{{ a.code }}</span>
                  </div>
                  <p>{{ a.proof }}</p>
                </div>
              </article>
            </div>

            <p class="ethics-note">
              <strong>Ethical boundary:</strong> TAGAD is strictly a teacher decision-support tool for improving pacing and slides. It never stores raw video, identifies students, grades, or disciplines learners.
            </p>
          </div>

          <div class="conc-col conc-col--sep" data-reveal style="--reveal-delay: 70ms">
            <span class="col-heading col-heading--light">Researchers’ Recommendations (4.2.1)</span>

            <div class="rec-list">
              <article v-for="r in RESEARCHER_RECS" :key="r.num" class="rec-item">
                <span class="rec-num t-num">/{{ r.num }}</span>
                <div>
                  <h3>{{ r.title }}</h3>
                  <p>{{ r.text }}</p>
                </div>
              </article>
            </div>

            <div class="user-rec-block">
              <span class="col-heading col-heading--indigo user-rec-heading">Users’ Recommendation (4.2.2)</span>
              <article v-for="u in USER_RECS" :key="u.num" class="rec-item">
                <span class="rec-num t-num">{{ u.num }}</span>
                <div>
                  <h3>{{ u.title }}</h3>
                  <p>{{ u.text }}</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 10: References and Acknowledgments -->
    <section id="references" class="band band--alt">
      <div class="lp-container">
        <div class="refs-top" data-reveal>
          <div>
            <p class="section-kicker">10 · References and Acknowledgments</p>
            <h2 class="display-h2">Research and technical references.</h2>
          </div>

          <button
            type="button"
            class="lp-btn lp-btn-secondary refs-toggle"
            :aria-expanded="String(showAllRefs)"
            @click="showAllRefs = !showAllRefs"
          >
            {{ showAllRefs ? `Show ${coreCount} Core References` : `Show All ${PAPER_REFERENCES.length} Paper References` }}
          </button>
        </div>

        <ol class="refs-grid" data-reveal style="--reveal-delay: 50ms">
          <li v-for="refItem in visibleRefs" :key="refItem.id" class="ref-row">
            <span class="ref-id t-num">[{{ refItem.id }}]</span>
            <p class="ref-text">{{ refItem.citation }}</p>
          </li>
        </ol>

        <div class="ack-strip" data-reveal style="--reveal-delay: 80ms">
          <span class="ack-kicker">Acknowledgments</span>
          <p class="ack-text">
            We sincerely thank our Research Adviser, <strong>{{ adviser.name }}</strong>, the faculty and panel of the <strong>College of Computing Education, University of Mindanao</strong>, and <strong>Ms. Shannel Marie R. Ballen</strong> with the teachers and students of University of Mindanao Senior High School for their guidance, evaluation, and formal acceptance of TAGAD.
          </p>
        </div>
      </div>
    </section>

    <!-- Closing Thank You / Q&A Band -->
    <section ref="closingRef" class="closing-cta band--navy">
      <div class="lp-container closing-inner" data-reveal>
        <div class="closing-top">
          <div>
            <h2 class="display-xl closing-title">Thank you.</h2>
            <p class="closing-prompt">Questions and feedback from the defense panel?</p>
          </div>

          <a href="#top" class="lp-btn lp-btn-on-navy">
            <span class="lp-roll">
              <span class="lp-roll-primary">Back to Top</span>
              <span class="lp-roll-clone" aria-hidden="true">Back to Top</span>
            </span>
          </a>
        </div>

        <div class="closing-roster">
          <p class="roster-members">
            {{ researchers.map((r) => r.name).join(' · ') }}
          </p>
          <p class="roster-meta">
            Research Adviser: <strong>{{ adviser.name }}</strong> · BS Information Technology, University of Mindanao, Davao City
          </p>
        </div>
      </div>

      <div class="lp-cta-fan" aria-hidden="true">
        <span class="lp-fan-shape lp-fan-shape--l3" />
        <span class="lp-fan-shape lp-fan-shape--l2" />
        <span class="lp-fan-shape lp-fan-shape--l1" />
        <span class="lp-fan-shape lp-fan-shape--center" />
        <span class="lp-fan-shape lp-fan-shape--r1" />
        <span class="lp-fan-shape lp-fan-shape--r2" />
        <span class="lp-fan-shape lp-fan-shape--r3" />
      </div>
    </section>

    <footer class="site-footer">
      <div class="lp-container footer-inner">
        <span>TAGAD · Helpful for teachers. Private for students.</span>
        <span>University of Mindanao · BSIT Final Defense · 2026</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.conc-section {
  border-bottom: 1px solid #1b284d;
}

.conc-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px;
  align-items: start;
  border-top: 1px solid #2c3e70;
  padding-top: 34px;
}

.conc-col--sep {
  padding-left: 48px;
  border-left: 1px solid #2c3e70;
}

.col-heading {
  display: inline-block;
  font-family: var(--font-display);
  font-size: 1.14rem;
  font-weight: 600;
  margin-bottom: 22px;
}

.col-heading--indigo { color: #92a6ff; }
.col-heading--light  { color: #e7ebfa; }

.ach-list,
.rec-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.ach-item,
.rec-item {
  display: grid;
  grid-template-columns: 32px 1fr;
  gap: 14px;
  align-items: start;
  padding-bottom: 18px;
  border-bottom: 1px solid #1d2d57;
}

.ach-item:last-child,
.rec-item:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.ach-check {
  width: 26px;
  height: 26px;
  border-radius: 999px;
  background-color: #3e53a0;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.8rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
}

.rec-num {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  color: #92a6ff;
  margin-top: 2px;
}

.ach-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 4px;
}

.ach-item h3,
.rec-item h3 {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 4px;
}

.ach-code {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  color: #92a6ff;
}

.ach-item p,
.rec-item p {
  font-size: 0.87rem;
  line-height: 1.56;
  color: #cbd5e8;
  margin: 0;
}

.ethics-note {
  margin: 28px 0 0;
  padding-left: 18px;
  border-left: 3px solid #92a6ff;
  font-size: 0.88rem;
  line-height: 1.6;
  color: #e7ebfa;
}

.ethics-note strong {
  color: #92a6ff;
}

.user-rec-block {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid #2c3e70;
}

.user-rec-heading {
  margin-bottom: 14px;
}

/* References & Acknowledgments Band */
.refs-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 32px;
}

.refs-toggle {
  flex-shrink: 0;
}

.refs-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 44px;
  border-top: 1px solid var(--lp-border);
}

.ref-row {
  display: grid;
  grid-template-columns: 38px 1fr;
  gap: 10px;
  align-items: start;
  padding: 13px 0;
  border-bottom: 1px solid var(--lp-border-soft);
}

.ref-id {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
  padding-top: 2px;
}

.ref-text {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.54;
  color: var(--lp-ink-secondary);
  overflow-wrap: anywhere;
}

.ack-strip {
  margin-top: 44px;
  padding-top: 28px;
  border-top: 1px solid var(--lp-border);
}

.ack-kicker {
  display: block;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--lp-primary-dark);
  margin-bottom: 8px;
}

.ack-text {
  margin: 0;
  max-width: 880px;
  font-size: 0.94rem;
  line-height: 1.65;
  color: var(--lp-ink-secondary);
}

.ack-text strong {
  color: var(--lp-ink);
}

/* Closing CTA Band */
.closing-cta {
  position: relative;
  overflow: clip;
  padding-top: 88px;
  padding-bottom: 126px;
}

.closing-inner {
  position: relative;
  z-index: 2;
}

.closing-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 24px;
  margin-bottom: 36px;
}

.closing-title {
  color: #ffffff;
}

.closing-prompt {
  font-family: var(--font-display);
  font-size: clamp(1.2rem, 1.04rem + 0.6vw, 1.56rem);
  font-weight: 500;
  color: #92a6ff;
  margin: 10px 0 0;
}

.closing-roster {
  padding-top: 24px;
  border-top: 1px solid #2c3e70;
}

.roster-members {
  font-family: var(--font-display);
  font-size: 1.06rem;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 6px;
}

.roster-meta {
  font-size: 0.88rem;
  color: #cbd5e8;
  margin: 0;
}

.roster-meta strong {
  color: #ffffff;
}

.site-footer {
  background-color: #050b1f;
  color: #9db0d6;
  border-top: 1px solid #162244;
  padding-block: 20px;
  font-size: 0.82rem;
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 960px) {
  .conc-grid,
  .refs-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .conc-col--sep {
    padding-left: 0;
    border-left: none;
    padding-top: 32px;
    border-top: 1px solid #2c3e70;
  }
}

@media (max-width: 640px) {
  .closing-cta {
    padding-top: 64px;
    padding-bottom: 102px;
  }
}
</style>

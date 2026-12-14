<script setup>
import { reactive } from 'vue'
import { TEAM_MEMBERS } from '../data/researchData'

const failedPhotos = reactive({})

function handlePhotoError(name) {
  failedPhotos[name] = true
}
</script>

<template>
  <!-- Editorial pop-out portrait showcase on flat TAGAD Deep Indigo (#3E53A0), zero gradients -->
  <section id="team" class="band band--indigo team-band">
    <svg class="team-geo-left" width="320" height="320" viewBox="0 0 320 320" fill="none" aria-hidden="true">
      <circle cx="130" cy="150" r="144" fill="#354890" />
    </svg>

    <div class="lp-container team-inner">
      <header class="team-header" data-reveal>
        <p class="section-kicker section-kicker--on-indigo">01 · The Research Team</p>
        <h2 class="display-h2 team-heading">Meet the Research Team</h2>
        <p class="lead-copy lead-copy--on-indigo team-intro">
          BS Information Technology researchers at the College of Computing Education, University of Mindanao.
        </p>
      </header>

      <div class="team-grid">
        <article
          v-for="(member, idx) in TEAM_MEMBERS"
          :key="member.name"
          class="member-card"
          data-reveal
          :style="{ '--reveal-delay': `${idx * 65}ms` }"
        >
          <div :class="['member-frame', { 'member-frame--locked': member.isLocked }]">
            <div :class="['member-stage', { 'member-stage--locked': member.isLocked }]">
              <svg
                class="stage-backdrop"
                viewBox="0 0 280 210"
                preserveAspectRatio="xMidYMid slice"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="140"
                  cy="126"
                  r="112"
                  :fill="member.isLocked ? '#445EC0' : '#4E6BD4'"
                />
                <circle
                  cx="140"
                  cy="126"
                  r="74"
                  :fill="member.isLocked ? '#3A52AD' : '#4662C9'"
                />
              </svg>

              <div class="portrait-clip">
                <template v-if="member.isLocked">
                  <svg
                    class="portrait-silhouette"
                    width="360"
                    height="390"
                    viewBox="0 0 360 390"
                    fill="none"
                    role="img"
                    :aria-label="`Locked character silhouette for ${member.name}, ${member.role}`"
                  >
                    <!-- Flat dark unlockable character bust aligned to researcher head-to-shoulder proportions -->
                    <path
                      d="M180 6C132 6 105 38 103 90C102 108 103 124 106 136C97 137 92 146 94 160C96 174 103 183 111 184C118 207 132 225 148 235L145 264C114 275 68 288 38 304C19 314 11 332 8 356L4 396H356L352 356C349 332 341 314 322 304C292 288 246 275 215 264L212 235C228 225 242 207 249 184C257 183 264 174 266 160C268 146 263 137 254 136C257 124 258 108 257 90C255 38 228 6 180 6Z"
                      fill="#050814"
                      stroke="#CBD5F5"
                      stroke-opacity="0.4"
                      stroke-width="2.5"
                      stroke-linejoin="round"
                    />
                  </svg>
                </template>

                <template v-else-if="member.photo && !failedPhotos[member.name]">
                  <img
                    class="portrait-img"
                    :src="member.photo"
                    :width="member.width"
                    :height="member.height"
                    :alt="`Portrait of ${member.name}, ${member.role}`"
                    loading="lazy"
                    decoding="async"
                    @error="handlePhotoError(member.name)"
                  />
                </template>

                <div v-else class="portrait-fallback" aria-hidden="true">
                  {{ member.initials }}
                </div>
              </div>
            </div>

            <div class="member-caption">
              <h3 class="member-name">
                <span class="member-surname">{{ member.surname }}</span>
                <span class="member-given">{{ member.givenName }}</span>
              </h3>

              <div class="member-meta">
                <p class="member-role">{{ member.role }}</p>
                <p class="member-program">{{ member.program }}</p>
              </div>
            </div>
          </div>
        </article>
      </div>

      <div class="partner-strip" data-reveal style="--reveal-delay: 200ms">
        <div class="partner-copy">
          <span class="partner-label">Deployment Partner</span>
          <h3>University of Mindanao Senior High School · Matina Campus, Davao City</h3>
        </div>
        <span class="partner-meta">SDG 4 · RA 10173</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.team-band {
  position: relative;
}

.team-geo-left {
  position: absolute;
  left: -96px;
  top: -40px;
  pointer-events: none;
  z-index: 1;
}

.team-inner {
  position: relative;
  z-index: 2;
}

.team-header {
  max-width: 740px;
  margin: 0 auto 30px;
  text-align: center;
}

.team-heading {
  color: #ffffff;
  margin-bottom: 12px;
}

.team-intro {
  margin: 0 auto;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 24px;
  row-gap: 28px;
}

/* Reserve top headroom inside each card so popped-out portraits never collide across rows */
.member-card {
  padding-top: 62px;
  display: flex;
  flex-direction: column;
}

.member-frame {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  border-radius: 18px;
  border: 1.5px solid rgba(231, 235, 250, 0.78);
  background-color: #08112f;
}

.member-frame--locked {
  border-color: rgba(180, 196, 252, 0.72);
}

.member-stage {
  position: relative;
  height: clamp(188px, 15.8vw, 212px);
  border-radius: 16.5px 16.5px 0 0;
  background-color: #5a77df;
}

.member-stage--locked {
  background-color: #4f6bd3;
}

.stage-backdrop {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: 16.5px 16.5px 0 0;
  display: block;
  pointer-events: none;
}

/* Clips shoulders neatly inside left, right, and bottom frame edges while letting the head pop out above top border */
.portrait-clip {
  position: absolute;
  inset: 0;
  z-index: 2;
  clip-path: inset(-120px 0px 0px 0px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  pointer-events: none;
}

.portrait-img {
  height: clamp(238px, 19.6vw, 266px);
  width: auto;
  max-width: none;
  flex-shrink: 0;
  display: block;
  object-fit: contain;
  object-position: bottom center;
  user-select: none;
}

.portrait-silhouette {
  height: clamp(238px, 19.6vw, 266px);
  width: auto;
  aspect-ratio: 360 / 390;
  max-width: none;
  display: block;
  overflow: hidden;
  flex-shrink: 0;
}

.portrait-fallback {
  width: 96px;
  height: 96px;
  margin-bottom: 52px;
  border-radius: 999px;
  background-color: #08112f;
  border: 2px solid #e7ebfa;
  color: #ffffff;
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.member-caption {
  position: relative;
  z-index: 3;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: #08112f;
  border-top: 1px solid #2c3e70;
  border-radius: 0 0 16.5px 16.5px;
  padding: 18px 20px 20px;
  text-align: left;
}

.member-name {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.member-surname {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.2rem;
  line-height: 1.1;
  letter-spacing: 0.015em;
  text-transform: uppercase;
  color: #ffffff;
}

.member-given {
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: 0.92rem;
  line-height: 1.3;
  color: #e7ebfa;
}

.member-meta {
  margin-top: 14px;
  padding-top: 11px;
  border-top: 1px solid #1e2d57;
}

.member-role {
  font-size: 0.84rem;
  font-weight: 700;
  line-height: 1.35;
  color: #92a6ff;
  margin: 0 0 2px;
}

.member-program {
  font-size: 0.8rem;
  font-weight: 500;
  line-height: 1.35;
  color: #cbd5e8;
  margin: 0;
}

.partner-strip {
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid rgba(231, 235, 250, 0.35);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}

.partner-label {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #e7ebfa;
  margin-bottom: 4px;
}

.partner-copy h3 {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0 0 4px;
  color: #ffffff;
}

.partner-copy p {
  font-size: 0.9rem;
  color: #edf1fa;
  margin: 0;
}

.partner-meta {
  font-size: 0.84rem;
  font-weight: 700;
  color: #e7ebfa;
  white-space: nowrap;
}

@media (max-width: 1040px) {
  .team-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 24px;
    row-gap: 24px;
    max-width: 680px;
    margin-inline: auto;
  }

  .member-stage {
    height: 204px;
  }

  .portrait-img,
  .portrait-silhouette {
    height: 256px;
  }

  .partner-strip {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}

@media (max-width: 560px) {
  .team-header {
    text-align: left;
    margin-bottom: 24px;
  }

  .team-intro {
    margin: 0;
  }

  .team-grid {
    grid-template-columns: 1fr;
    max-width: 340px;
  }

  .member-stage {
    height: 210px;
  }

  .portrait-img,
  .portrait-silhouette {
    height: 262px;
  }
}
</style>

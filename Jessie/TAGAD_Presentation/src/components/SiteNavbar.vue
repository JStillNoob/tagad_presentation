<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { NAV_SECTIONS } from '../data/researchData'

defineProps({
  activeSection: { type: String, default: 'top' },
  scrollProgress: { type: Number, default: 0 },
  isDark: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle-theme'])

const menuOpen = ref(false)
const triggerRef = ref(null)
const isScrolled = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

async function closeMenu({ restoreFocus = false } = {}) {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (restoreFocus) {
    await nextTick()
    triggerRef.value?.focus()
  }
}

function onScroll() {
  isScrolled.value = window.scrollY > 12
}

function onKeydown(e) {
  if (e.key === 'Escape' && menuOpen.value) {
    closeMenu({ restoreFocus: true })
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header :class="['site-header', { 'is-scrolled': isScrolled }]">
    <div class="lp-container nav-inner">
      <a href="#top" class="brand-link" @click="closeMenu()">
        <img src="/assets/tagad_logo.png" width="46" height="30" alt="TAGAD logo" />
        <span class="brand-name">TAGAD</span>
      </a>

      <nav class="nav-links" aria-label="Section navigation">
        <a
          v-for="item in NAV_SECTIONS"
          :key="item.id"
          :href="`#${item.id}`"
          :aria-current="activeSection === item.id ? 'location' : undefined"
          :class="['lp-nav-link', { 'is-active': activeSection === item.id }]"
        >
          <span class="lp-roll">
            <span class="lp-roll-primary">{{ item.label }}</span>
            <span class="lp-roll-clone" aria-hidden="true">{{ item.label }}</span>
          </span>
        </a>
      </nav>

      <div class="nav-actions">
        <button
          type="button"
          class="theme-btn"
          :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          :aria-pressed="String(isDark)"
          :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="emit('toggle-theme')"
        >
          <svg v-if="isDark" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>

        <button
          ref="triggerRef"
          type="button"
          class="mobile-trigger"
          :aria-expanded="String(menuOpen)"
          aria-controls="site-mobile-drawer"
          @click="toggleMenu"
        >
          <span>{{ menuOpen ? 'Close' : 'Menu' }}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path v-if="menuOpen" d="M6 6l12 12M18 6L6 18" />
            <path v-else d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </div>

    <div class="progress-rail" aria-hidden="true">
      <div class="progress-fill" :style="{ width: `${Math.round(scrollProgress * 100)}%` }" />
    </div>

    <div
      v-if="menuOpen"
      id="site-mobile-drawer"
      class="mobile-drawer"
      role="region"
      aria-label="Mobile section navigation"
    >
      <div class="lp-container mobile-drawer-inner">
        <a
          v-for="item in NAV_SECTIONS"
          :key="item.id"
          :href="`#${item.id}`"
          :class="['mobile-link', { 'is-active': activeSection === item.id }]"
          @click="closeMenu()"
        >
          {{ item.label }}
        </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--lp-bg);
  border-bottom: 1px solid var(--lp-border-soft);
  transition: background-color 180ms ease, border-color 180ms ease;
}

.site-header.is-scrolled {
  border-bottom-color: var(--lp-border);
}

.nav-inner {
  height: var(--lp-nav-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  text-decoration: none;
  flex-shrink: 0;
}

.brand-link img {
  width: 42px;
  height: 27px;
  object-fit: contain;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.08;
}

.brand-name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.15rem;
  letter-spacing: -0.02em;
  color: var(--lp-ink);
}

.brand-tag {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--lp-primary-dark);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.lp-nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 8px 10px;
  border-radius: 999px;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 500;
  white-space: nowrap;
  color: var(--lp-ink-secondary);
  transition: background-color 180ms ease, color 180ms ease;
}

.lp-nav-link:hover {
  color: var(--lp-ink);
  background-color: var(--lp-bg-alt);
}

.lp-nav-link.is-active {
  color: var(--lp-primary-dark);
  background-color: var(--lp-tint-1);
  font-weight: 600;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.theme-btn {
  width: 44px;
  height: 44px;
  border-radius: 999px;
  border: 1.5px solid var(--lp-border);
  background-color: transparent;
  color: var(--lp-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color 180ms ease, background-color 180ms ease;
}

.theme-btn:hover {
  border-color: var(--lp-ink);
  background-color: var(--lp-bg-alt);
}

.theme-btn:active {
  transform: translateY(1px);
}

.nav-cta {
  padding: 10px 20px;
  font-size: 0.86rem;
}

.mobile-trigger {
  display: none;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 9px 16px;
  border-radius: 999px;
  border: 1.5px solid var(--lp-border);
  background: transparent;
  color: var(--lp-ink);
  font-size: 0.88rem;
  font-weight: 600;
}

.mobile-trigger:hover {
  border-color: var(--lp-ink);
  background-color: var(--lp-bg-alt);
}

.progress-rail {
  width: 100%;
  height: 2px;
  background-color: transparent;
}

.progress-fill {
  height: 100%;
  background-color: #5a77df;
  transition: width 80ms linear;
}

.mobile-drawer {
  border-top: 1px solid var(--lp-border);
  background-color: var(--lp-bg);
  padding-block: 14px 18px;
}

.mobile-drawer-inner {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.mobile-link {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 10px 14px;
  border-radius: 10px;
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--lp-ink-secondary);
  background-color: var(--lp-bg-alt);
  border: 1px solid var(--lp-border-soft);
}

.mobile-link.is-active {
  background-color: var(--lp-tint-1);
  color: var(--lp-primary-dark);
  border-color: var(--lp-primary-dark);
  font-weight: 600;
}

@media (max-width: 1060px) {
  .nav-links {
    display: none;
  }

  .mobile-trigger {
    display: inline-flex;
  }
}
</style>

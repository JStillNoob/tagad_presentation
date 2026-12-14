<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SiteNavbar from './components/SiteNavbar.vue'
import HeroSection from './sections/HeroSection.vue'
import TeamSection from './sections/TeamSection.vue'
import OverviewSection from './sections/OverviewSection.vue'
import ProblemSection from './sections/ProblemSection.vue'
import ObjectivesSection from './sections/ObjectivesSection.vue'
import MethodologySection from './sections/MethodologySection.vue'
import CapstoneElementSection from './sections/CapstoneElementSection.vue'
import SystemDemoSection from './sections/SystemDemoSection.vue'
import ResultsSection from './sections/ResultsSection.vue'
import ConclusionFooterSection from './sections/ConclusionFooterSection.vue'
import { NAV_SECTIONS } from './data/researchData'
import { useScrollReveal } from './composables/useScrollReveal'

const pageRef = ref(null)
const activeSection = ref('top')
const scrollProgress = ref(0)
const isDark = ref(false)

useScrollReveal(pageRef)

let scrollRaf = 0

function applyTheme(dark) {
  isDark.value = dark
  document.documentElement.classList.toggle('dark', dark)
  try {
    window.localStorage.setItem('tagad-showcase-theme', dark ? 'dark' : 'light')
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function toggleTheme() {
  applyTheme(!isDark.value)
}

function updateScrollState() {
  scrollRaf = 0
  const doc = document.documentElement
  const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
  scrollProgress.value = Math.min(1, Math.max(0, window.scrollY / maxScroll))

  // Determine active section via scroll-spy
  const offset = window.scrollY + 140
  let current = 'top'
  for (const sec of NAV_SECTIONS) {
    const el = document.getElementById(sec.id)
    if (el && el.offsetTop <= offset) {
      current = sec.id
    }
  }
  activeSection.value = current
}

function onScroll() {
  if (!scrollRaf) {
    scrollRaf = window.requestAnimationFrame(updateScrollState)
  }
}

onMounted(() => {
  try {
    const saved = window.localStorage.getItem('tagad-showcase-theme')
    if (saved === 'dark') {
      applyTheme(true)
    }
  } catch {
    // Default to clean TAGAD light mode
  }

  updateScrollState()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (scrollRaf) window.cancelAnimationFrame(scrollRaf)
})
</script>

<template>
  <div ref="pageRef" class="site-root">
    <a href="#main-content" class="lp-skip-link">Skip to main content</a>

    <SiteNavbar
      :active-section="activeSection"
      :scroll-progress="scrollProgress"
      :is-dark="isDark"
      @toggle-theme="toggleTheme"
    />

    <main id="main-content">
      <HeroSection />
      <TeamSection />
      <OverviewSection />
      <ProblemSection />
      <ObjectivesSection />
      <MethodologySection />
      <CapstoneElementSection :is-dark="isDark" />
      <SystemDemoSection />
      <ResultsSection :is-dark="isDark" />
      <ConclusionFooterSection />
    </main>
  </div>
</template>

<style scoped>
.site-root {
  min-height: 100vh;
  background-color: var(--lp-bg);
  color: var(--lp-ink);
}
</style>

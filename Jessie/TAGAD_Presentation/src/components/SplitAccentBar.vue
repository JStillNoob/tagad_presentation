<script setup>
// Two-tone anchor strip using TAGAD Deep Indigo (#3E53A0, 7.12:1 with white) and Midnight Navy (#08112F).
defineProps({
  leftLabel: { type: String, default: 'TAGAD: Helpful for teachers. Private for students.' },
  rightLabel: { type: String, default: 'BS Information Technology, University of Mindanao' },
})
</script>

<template>
  <div class="split-bar">
    <div class="split-bar-left">
      <span>{{ leftLabel }}</span>
    </div>
    <div class="split-bar-right">
      <span>{{ rightLabel }}</span>
    </div>
  </div>
</template>

<style scoped>
.split-bar {
  display: grid;
  grid-template-columns: minmax(240px, 34%) 1fr;
  width: 100%;
  font-size: 0.82rem;
  font-weight: 600;
  position: relative;
  z-index: 3;
}

.split-bar-left {
  background-color: #3e53a0;
  color: #ffffff;
  padding: 13px 28px;
  display: flex;
  align-items: center;
}

.split-bar-right {
  background-color: #08112f;
  color: #cbd5e8;
  padding: 13px 28px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  text-align: right;
}

@media (max-width: 760px) {
  .split-bar {
    grid-template-columns: 1fr;
  }

  .split-bar-left,
  .split-bar-right {
    padding: 11px 18px;
    justify-content: flex-start;
    text-align: left;
  }
}
</style>

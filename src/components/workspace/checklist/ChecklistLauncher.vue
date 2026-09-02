<template>
  <button
    @click="onExpand"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
    :style="{ bottom: bottom + 'px', ...(position === 'left' ? { left: '24px' } : { right: '24px' }), zIndex: 90, display: 'flex', alignItems: 'center', gap: '12px', background: '#fff', border: '1px solid #e5e5e9', borderRadius: '999px', padding: '8px 16px 8px 8px', boxShadow: hover ? '0 12px 32px rgba(20,20,30,.16)' : '0 6px 20px rgba(20,20,30,.10)', transform: hover ? 'translateY(-1px)' : 'translateY(0)', transition: 'box-shadow .2s, transform .2s', fontFamily: '&quot;Inter&quot;, system-ui, sans-serif' }" class="wx-checklist-launcher-1">
    <span :style="{ width: SIZE + 'px', height: SIZE + 'px' }" class="wx-roster-group-card-6">
      <svg :width="SIZE" :height="SIZE" class="wx-checklist-launcher-2">
        <circle :cx="SIZE / 2" :cy="SIZE / 2" :r="r" fill="none" stroke="#ececf0" :stroke-width="STROKE" />
        <circle :cx="SIZE / 2" :cy="SIZE / 2" :r="r" fill="none" :stroke="accent.base" :stroke-width="STROKE"
          stroke-linecap="round" :stroke-dasharray="c" :stroke-dashoffset="c * (1 - pct / 100)"
          class="wx-checklist-launcher-3" />
      </svg>
      <span class="wx-checklist-launcher-4">
        <IconCheck v-if="allDone" :size="16" :style="{ strokeWidth: 3, color: accent.base }" />
        <span v-else class="wx-checklist-launcher-5">{{ pct }}%</span>
      </span>
    </span>
    <span class="wx-saved-designs-3">
      <span class="wx-checklist-launcher-6">
        {{ allDone ? "Setup complete" : "Setup checklist" }}
      </span>
      <span class="wx-checklist-launcher-7">
        {{ completed }} of {{ total }} steps done
      </span>
    </span>
    <span class="wx-checklist-launcher-8">
      <IconChevron :size="16" :style="{ strokeWidth: 2.4 }" />
    </span>
  </button>
</template>

<script>
// Vue conversion of ChecklistLauncher (workspace asset 27) — collapsed
// launcher (a compact progress pill).
import { IconCheck, IconChevron } from "../icons.js";

const SIZE = 38, STROKE = 4;

export default {
  name: "WxChecklistLauncher",
  components: { IconCheck, IconChevron },
  props: { pct: {}, total: {}, completed: {}, accent: {}, position: {}, onExpand: Function, allDone: {}, bottom: { default: 24 } },
  data() {
    return { hover: false, SIZE, STROKE };
  },
  computed: {
    r() { return (SIZE - STROKE) / 2; },
    c() { return 2 * Math.PI * this.r; },
  },
};
</script>

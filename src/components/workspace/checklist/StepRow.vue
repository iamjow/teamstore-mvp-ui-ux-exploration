<template>
  <div
    :role="clickable ? 'button' : undefined"
    :tabindex="clickable ? 0 : undefined"
    @click="clickable && onClick()"
    @keydown="(e) => { if (clickable && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClick(); } }"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
    :style="{ borderBottom: last ? 'none' : '1px solid #f1f1f3', cursor: clickable ? 'pointer' : 'default', background: clickable && hover ? '#faf9f9' : 'transparent' }" class="wx-step-row-1">
    <StepCircle :done="done" :accent="accent" :hovered="clickable && hover" />
    <div class="wx-manage-store-workspace-4">
      <div :style="{ color: done ? '#9a9aa1' : '#0e0e10', textDecoration: done ? 'line-through' : 'none', textDecorationColor: done ? '#c2c2c8' : 'transparent' }" class="wx-step-row-2">
        {{ step.title }}
      </div>
      <div :style="{ color: done ? '#b6b6bd' : '#6b6b72' }" class="wx-step-row-3">
        {{ step.desc }}
      </div>
      <span v-if="clickable" :style="{ color: accent.base, opacity: hover ? 1 : 0.82, gap: hover ? '6px' : '4px' }" class="wx-step-row-4">
        {{ step.cta }}
        <IconChevronRight :size="13" :style="{ strokeWidth: 2.6 }" />
      </span>
    </div>
  </div>
</template>

<script>
// Vue conversion of StepRow (workspace asset 27). The original's style object
// declares `gap` twice — the later (hover-driven) value wins and is the one
// carried.
import { IconChevronRight } from "../icons.js";
import StepCircle from "./StepCircle.vue";

export default {
  name: "WxStepRow",
  components: { IconChevronRight, StepCircle },
  props: { step: {}, done: {}, accent: {}, last: {}, onClick: Function },
  data() {
    return { hover: false };
  },
  computed: {
    clickable() { return !this.done; },
  },
};
</script>

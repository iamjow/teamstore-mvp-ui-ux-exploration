<template>
  <div :style="{ bottom: bottom + 'px', ...(position === 'left' ? { left: '24px' } : { right: '24px' }), zIndex: 90, width: '380px', maxWidth: 'calc(100vw - 48px)', maxHeight: `calc(100vh - ${bottom + 24}px)`, display: 'flex', flexDirection: 'column', background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 18px 50px rgba(20,20,30,.20), 0 0 0 1px rgba(20,20,30,.06)', fontFamily: '&quot;Inter&quot;, system-ui, sans-serif', animation: 'ckPop .28s cubic-bezier(.2,.9,.3,1.1)' }" class="wx-checklist-launcher-1">
    <!-- Header -->
    <div :style="{ color: '#fff', padding: '16px 20px 32px', position: 'relative', flexShrink: 0, background: 'linear-gradient(rgb(225, 37, 27) 0%, rgb(184, 29, 20) 130%) center center' }">
      <div class="wx-checklist-card-1">
        <div class="wx-store-select-row-3">
          <div class="wx-checklist-card-2">
            Draft store · Setup
          </div>
          <h3 class="wx-checklist-card-3">
            Let's get {{ teamName }} ready for kickoff!
          </h3>
        </div>
        <div class="wx-checklist-card-4">
          <span class="wx-checklist-card-5">{{ pct }}%</span>
          <button @click="onCollapse" aria-label="Collapse checklist" class="wx-checklist-card-6"
            @mouseenter="$event.currentTarget.style.background = 'rgba(255,255,255,.28)'"
            @mouseleave="$event.currentTarget.style.background = 'rgba(255,255,255,.16)'">
            <IconChevron :size="16" :style="{ strokeWidth: 2.6 }" />
          </button>
        </div>
      </div>
    </div>

    <!-- Progress bar — a white pill straddling the header/body seam -->
    <div class="wx-checklist-card-7">
      <div class="wx-checklist-card-8">
        <div :style="{ width: `${pct}%`, minWidth: pct > 0 ? '6px' : '0', background: `linear-gradient(90deg, ${accent.base}, ${accent.deep})` }" class="wx-checklist-card-9" />
      </div>
    </div>

    <!-- Steps -->
    <div class="wx-checklist-card-10">
      <StepRow v-for="(s, i) in CHECKLIST_STEPS"
        :key="s.id"
        :step="s"
        :done="!!done[s.id]"
        :accent="accent"
        :last="i === CHECKLIST_STEPS.length - 1"
        :on-click="() => onStep(s.id)" />
    </div>

    <!-- Done banner -->
    <div v-if="allDone" :style="{ background: accent.soft }" class="wx-checklist-card-11">
      <span :style="{ background: accent.base }" class="wx-checklist-card-12">
        <IconTrophy :size="17" :style="{ strokeWidth: 1.9 }" />
      </span>
      <div :style="{ color: accent.deep }" class="wx-checklist-card-13">
        {{ teamName }} is live and ready for kickoff. Nicely done — you cleared every setup step.
      </div>
    </div>

    <!-- Footer -->
    <div class="wx-checklist-card-14">
      <button @click="onDismiss" class="wx-checklist-card-15"
        @mouseenter="$event.currentTarget.style.color = '#6b6b72'"
        @mouseleave="$event.currentTarget.style.color = '#9a9aa1'">
        {{ allDone ? "Dismiss checklist" : "Dismiss checklist" }}
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of ChecklistCard (workspace asset 27) — the expanded
// checklist card. The header's accent-gradient entry is overridden by the
// hardcoded rgb() gradient in the original spread — the winning value is
// carried.
import { IconChevron, IconTrophy } from "../icons.js";
import StepRow from "./StepRow.vue";
import { CHECKLIST_STEPS } from "./checklist-shared.js";

export default {
  name: "WxChecklistCard",
  components: { IconChevron, IconTrophy, StepRow },
  props: { store: {}, done: {}, accent: {}, position: {}, onStep: Function, onCollapse: Function, onDismiss: Function, bottom: { default: 24 } },
  data() {
    return { CHECKLIST_STEPS };
  },
  computed: {
    total() { return CHECKLIST_STEPS.length; },
    completed() { return CHECKLIST_STEPS.filter((s) => this.done[s.id]).length; },
    pct() { return Math.round(this.completed / this.total * 100); },
    allDone() { return this.completed === this.total; },
    teamName() { return this.store && (this.store.teamName || this.store.storeTitle) || "your team"; },
  },
};
</script>

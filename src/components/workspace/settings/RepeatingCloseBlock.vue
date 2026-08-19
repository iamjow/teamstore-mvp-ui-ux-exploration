<template>
  <div class="wx-owbulk-modal-9">
    <div class="wx-share-roster-template-modal-2">
      <div class="wx-store-select-row-3">
        <div class="wx-branding-panel-2">
          <span class="wx-repeating-close-block-1">REPEATING CLOSE</span>
          <span v-if="isLeague" class="wx-repeating-close-block-2">SUB-OPTION OF THE LEAGUE WINDOW</span>
        </div>
        <p class="wx-repeating-close-block-3">
          {{ isLeague
            ? "The league sets one window; repetition is configured within it. When the window closes, it re-opens on the cadence below and every team follows the same close."
            : "Instead of one fixed close, the store closes and re-opens on a recurring cadence. Orders batch per cycle." }}
        </p>
      </div>
      <SettingsToggle :value="on" :on-change="(v) => { onUpdateStore && onUpdateStore({ repeatClose: v }); onToast && onToast(v ? 'Repeating close enabled' : 'Repeating close turned off'); }" :disabled="!end" />
    </div>
    <div v-if="!end" class="wx-create-bundle-section-16">Set a closing date on the window first — always-open stores have nothing to repeat.</div>
    <div v-if="on && end" class="wx-owbulk-modal-7">
      <div class="wx-repeating-close-block-4">
        <button v-for="c in REPEAT_CADENCES" :key="c.key" type="button" @click="onUpdateStore && onUpdateStore({ repeatCadence: c.key })" :style="{ background: cad === c.key ? '#fff' : 'transparent', color: cad === c.key ? '#0e0e10' : '#6b6b72', boxShadow: cad === c.key ? '0 1px 3px rgba(20,20,30,.12)' : 'none' }" class="wx-repeating-close-block-5">{{ c.label }}</button>
      </div>
      <div class="wx-repeating-close-block-6">
        <IconClock :size="15" :style="{ flexShrink: 0, color: '#6b6b72' }" />
        <span>Next scheduled close: <strong class="wx-step1-basics-46">{{ formatStoreDate(end) }}</strong><span v-if="next1"> · then <strong class="wx-step1-basics-46">{{ formatStoreDate(next1) }}</strong></span><span v-if="next2" class="wx-team-database-modal-12"> · then {{ formatStoreDate(next2) }} …</span>
        </span>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of RepeatingCloseBlock (workspace asset 28 leaf, pulled
// forward for phase 8b) — 3.2 repeating close dates (league stores:
// sub-option of the single window).
import { IconClock } from "../icons.js";
import { formatStoreDate } from "../dashboard/rep-shared.js";
import SettingsToggle from "./SettingsToggle.vue";

export function nextCloseAfter(iso, cadence) {
  const d = new Date(iso + "T12:00:00");
  if (isNaN(d)) return null;
  if (cadence === "weekly") d.setDate(d.getDate() + 7);
  else if (cadence === "biweekly") d.setDate(d.getDate() + 14);
  else if (cadence === "monthly") d.setMonth(d.getMonth() + 1);
  else { // end of season/quarter — next quarter end after the current close
    const q = Math.floor(d.getMonth() / 3) + 1;
    d.setMonth(q * 3, 0); // last day of this quarter
    const base = new Date(iso + "T12:00:00");
    if (d <= base) d.setMonth(d.getMonth() + 3 + 1, 0);
  }
  return d.toISOString().slice(0, 10);
}
const REPEAT_CADENCES = [
  { key: "weekly", label: "Weekly" },
  { key: "biweekly", label: "Every 2 weeks" },
  { key: "monthly", label: "Monthly" },
  { key: "season", label: "End of season" },
];

export default {
  name: "WxRepeatingCloseBlock",
  components: { IconClock, SettingsToggle },
  props: { store: {}, onUpdateStore: {}, onToast: {} },
  data() {
    return { REPEAT_CADENCES };
  },
  computed: {
    on() { return !!this.store.repeatClose; },
    cad() { return this.store.repeatCadence || "monthly"; },
    isLeague() { return this.store.storeType === "league"; },
    end() { return this.store.storeOpenEnd; },
    next1() { return this.end ? nextCloseAfter(this.end, this.cad) : null; },
    next2() { return this.next1 ? nextCloseAfter(this.next1, this.cad) : null; },
  },
  methods: { formatStoreDate },
};
</script>

<template>
  <div ref="root" class="wx-store-switcher-1">
    <button
      v-if="INT"
      @click="open = !open"
      :style="{ background: open ? '#fafafb' : '#fff', border: `1px solid ${open ? '#c9c9d0' : '#d8d8de'}`, borderRadius: '8px' }" class="wx-control-dropdown-4">
      <IconCalendar :size="16" />
      <span :style="{ color: hasRange ? '#0e0e10' : '#71717a' }">{{ label }}</span>
    </button>
    <button
      v-else
      @click="open = !open"
      class="wx-date-range-control-1">
      <span :style="{ color: hasRange ? '#18181b' : '#71717a' }">{{ label }}</span>
      <IconChevron :size="18" :style="{ color: '#52525b' }" />
    </button>
    <div v-if="open" :style="{ ...(alignRight ? { right: '0' } : { left: '0' }), background: '#fff', border: '1px solid #e4e4e7', borderRadius: '10px', boxShadow: '0 10px 30px rgba(0,0,0,.12)', padding: '16px', width: POPOVER_W + 'px' }" class="wx-date-range-control-2">
      <div class="wx-my-logos-modal-14">
        <div class="wx-edit-product-modal-33">
          <div class="wx-manage-store-workspace-4">
            <label class="wx-field-3">
              Start Date
              <input type="date" :value="range.start || ''" @input="onChange({ ...range, start: $event.target.value })"
                class="wx-field-4" />
            </label>
          </div>
          <div class="wx-manage-store-workspace-4">
            <label class="wx-field-3">
              End Date
              <input type="date" :value="range.end || ''" @input="onChange({ ...range, end: $event.target.value })"
                class="wx-field-4" />
            </label>
          </div>
        </div>
        <label class="wx-field-3">
          Due/Ship Date
          <input type="date" :value="range.due || ''" @input="onChange({ ...range, due: $event.target.value })"
            class="wx-field-4" />
        </label>
        <div class="wx-date-range-control-3">
          <button @click="onChange({ start: '', end: '', due: '' })" class="wx-date-range-control-4">Clear Selection</button>
          <button @click="open = false" class="wx-date-range-control-5">Apply</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of DateRangeControl (workspace asset 22) — Start/End/Due-Ship
// date popover with Clear Selection. The popover flips to right-aligned when
// it would spill past the viewport. The inline `field()` helper is expanded
// per call site.
import { IconChevron, IconCalendar } from "../icons.js";
import { INTEGRATION } from "../integration.js";
import { frShortDate } from "../dashboard/rep-shared.js";

const POPOVER_W = 320;

export default {
  name: "WxDateRangeControl",
  components: { IconChevron, IconCalendar },
  props: { range: {}, onChange: Function },
  data() {
    return { open: false, alignRight: false, POPOVER_W, INT: INTEGRATION.on };
  },
  computed: {
    hasRange() { const { start = "", end = "", due = "" } = this.range || {}; return start || end || due; },
    label() {
      const { start = "", end = "", due = "" } = this.range || {};
      return start || end
        ? `${start ? frShortDate(new Date(start)) : "Any"} – ${end ? frShortDate(new Date(end)) : "Any"}`
        : due ? `Due ${frShortDate(new Date(due))}` : "Start/End Date";
    },
  },
  watch: {
    open(v) {
      if (!v) return;
      // Keep the popover on-screen: if left-aligned it would spill past the
      // viewport's right edge, anchor it to the control's right edge instead.
      if (this.$refs.root) {
        const rect = this.$refs.root.getBoundingClientRect();
        this.alignRight = rect.left + POPOVER_W > window.innerWidth - 12;
      }
    },
  },
  mounted() {
    this._onDoc = (e) => { if (this.open && this.$refs.root && !this.$refs.root.contains(e.target)) this.open = false; };
    document.addEventListener("mousedown", this._onDoc);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._onDoc);
  },
};
</script>

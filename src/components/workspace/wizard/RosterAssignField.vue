<template>
  <!-- Variant B — chips: selected teams shown as removable pills inline. -->
  <div v-if="variant === 'chips'" ref="root" class="wx-roster-assign-field-7">
    <div class="wx-roster-assign-field-8">
      <span class="wx-roster-assign-field-1">
        <IconUsers :size="13" /> Assign to Teams
      </span>
      <button type="button" @click="open = !open" :style="{ color: accent }" class="wx-roster-assign-field-9">
        <IconPlus :size="13" :style="{ strokeWidth: 2.6 }" /> {{ count ? "Edit" : "Assign teams" }}
      </button>
    </div>
    <div @click="open = true" :style="{ border: `1px dashed ${count ? '#d4d4d8' : '#cfcfd5'}`, borderRadius: '8px' }" class="wx-roster-assign-field-10">
      <span v-if="count === 0" class="wx-group-store-select-row-4">No teams assigned — tap to choose which teams wear this.</span>
      <template v-for="id in value.slice(0, 6)" :key="id">
        <span v-if="assignRosterLabel(id)" class="wx-roster-assign-field-11">
          <span :style="{ background: assignRosterLabel(id).color }" class="wx-branding-panel-3" />
          {{ assignRosterLabel(id).name }}
          <span @click.stop="onChange(value.filter((x) => x !== id))" class="wx-roster-assign-field-12"><IconX :size="12" /></span>
        </span>
      </template>
      <span v-if="count > 6" class="wx-roster-assign-field-13">+{{ count - 6 }} more</span>
    </div>
    <div v-if="open" :style="popoverStyle" class="wx-tick-1">
      <div class="wx-roster-assign-field-2">
        <span class="wx-roster-assign-field-3">{{ count }} team{{ count === 1 ? "" : "s" }} selected</span>
        <button type="button" @click="selectAll" :style="{ color: accent }" class="wx-roster-assign-field-4">{{ allOn ? "Clear all" : "Select all" }}</button>
      </div>
      <RosterTreePanel :value="value" :on-change="onChange" :accent="accent" :min-one="minOne" />
      <div class="wx-roster-assign-field-5">
        <button type="button" @click="open = false" class="wx-roster-assign-field-6">Done</button>
      </div>
    </div>
  </div>

  <!-- Variant A — dropdown: a select-style field summarizing the selection. -->
  <div v-else ref="root" :style="{ zIndex: open ? 60 : 'auto' }" class="wx-roster-assign-field-7">
    <div class="wx-roster-assign-field-14">
      <span class="wx-roster-assign-field-1">
        <IconUsers :size="13" /> Assign to Teams
      </span>
    </div>
    <button type="button" @click="open = !open" :style="{ border: `1.5px solid ${open ? accent : count ? '#c7c7cd' : '#d4d4d8'}`, borderRadius: '8px', boxShadow: open ? `0 0 0 3px ${hexA(accent, 0.12)}` : 'none' }" class="wx-roster-assign-field-15">
      <span :style="{ fontSize: '13px', fontWeight: count ? 700 : 500, color: count ? '#0e0e10' : '#9a9aa1' }" class="wx-roster-tree-panel-4">{{ summary }}</span>
      <span v-if="count > 0" :style="{ color: accent, background: hexA(accent, 0.1) }" class="wx-roster-assign-field-16">{{ count }}</span>
      <IconChevron :size="18" :style="{ flexShrink: 0, color: '#6b6b72', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .16s' }" />
    </button>
    <div v-if="open" :style="popoverStyle" class="wx-tick-1">
      <div class="wx-roster-assign-field-2">
        <span class="wx-roster-assign-field-3">{{ count }} team{{ count === 1 ? "" : "s" }} selected</span>
        <button type="button" @click="selectAll" :style="{ color: accent }" class="wx-roster-assign-field-4">{{ allOn ? "Clear all" : "Select all" }}</button>
      </div>
      <RosterTreePanel :value="value" :on-change="onChange" :accent="accent" :min-one="minOne" />
      <div class="wx-roster-assign-field-5">
        <button type="button" @click="open = false" class="wx-roster-assign-field-6">Done</button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of RosterAssignField (workspace asset 15) — product-to-roster
// assignment field, dropdown + chips variants. The popover is expanded into
// both branches; the outside-click listener registers only while open.
import { hexA } from "./wizard-shared.js";
import { assignAllRosterIds, assignRosterLabel } from "./assign-helpers.js";
import { IconUsers, IconPlus, IconX, IconChevron } from "../icons.js";
import RosterTreePanel from "./RosterTreePanel.vue";

export default {
  name: "WxRosterAssignField",
  components: { IconUsers, IconPlus, IconX, IconChevron, RosterTreePanel },
  props: {
    variant: { default: "dropdown" },
    value: { type: Array, default: () => [] },
    onChange: Function,
    accent: { default: "#e1251b" },
    direction: { default: "up" },
    minOne: { type: Boolean, default: false },
  },
  data() {
    return { open: false };
  },
  computed: {
    count() {
      return this.value.length;
    },
    allOn() {
      const total = assignAllRosterIds().length;
      return this.count >= total && total > 0;
    },
    summary() {
      if (this.allOn) return "All teams";
      if (this.count === 1) { const l = assignRosterLabel(this.value[0]); return l ? l.name : "1 team"; }
      if (this.count > 1) return `${this.count} teams selected`;
      return "Select teams…";
    },
    popoverStyle() {
      return { ...(this.direction === "down" ? { top: "calc(100% + 8px)" } : { bottom: "calc(100% + 8px)" }), left: 0, right: 0, zIndex: 50, background: "#fff", border: "1px solid #e5e5e9", borderRadius: "12px", overflow: "hidden", boxShadow: "0 18px 44px rgba(20,20,30,.2)" };
    },
  },
  watch: {
    open(v) {
      if (v) {
        this._outside = (e) => { if (this.$refs.root && !this.$refs.root.contains(e.target)) this.open = false; };
        document.addEventListener("mousedown", this._outside);
      } else if (this._outside) {
        document.removeEventListener("mousedown", this._outside);
        this._outside = null;
      }
    },
  },
  beforeUnmount() {
    if (this._outside) document.removeEventListener("mousedown", this._outside);
  },
  methods: {
    hexA,
    assignRosterLabel,
    selectAll() {
      this.onChange(this.allOn ? (this.minOne ? this.value.slice(0, 1) : []) : assignAllRosterIds());
    },
  },
};
</script>

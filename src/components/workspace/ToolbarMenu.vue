<template>
  <div ref="root" :style="{ [align]: 0, width: width + 'px' }" class="wx-toolbar-menu-1">
    <div v-for="(opt, i) in options" :key="labelOf(opt)">
      <div
        role="menuitem"
        @click="rowClick(opt)"
        :style="{ ...rowBase, ...(i > 0 ? { borderTop: '1px solid #f1f1f3' } : {}), background: value === labelOf(opt) && !subOf(opt) ? '#fafafb' : '#fff' }"
        @mouseenter="(e) => (e.currentTarget.style.background = '#f6f6f8')"
        @mouseleave="(e) => (e.currentTarget.style.background = value === labelOf(opt) && !subOf(opt) ? '#fafafb' : '#fff')">
        <span>{{ labelOf(opt) }}</span>
        <IconChevron v-if="subOf(opt)" :size="15" :style="{ color: '#9a9aa1', transform: openSub === labelOf(opt) ? 'rotate(180deg)' : 'none', transition: 'transform .15s' }" />
        <IconCheck v-else-if="value === labelOf(opt)" :size="15" :style="{ color: '#0e0e10' }" />
      </div>
      <div v-if="subOf(opt) && openSub === labelOf(opt)" class="wx-toolbar-menu-2">
        <div v-for="s in subOf(opt)" :key="labelOf(s)"
          @click="onSelect(labelOf(s)); onClose()"
          :style="{ ...rowBase, background: value === labelOf(s) ? '#f1f1f3' : '#fafafb', padding: '12px 16px 12px 32px', fontSize: '13px', fontWeight: 500, color: value === labelOf(s) ? '#0e0e10' : '#4a4a52' }"
          @mouseenter="(e) => (e.currentTarget.style.background = '#eeeef1')"
          @mouseleave="(e) => (e.currentTarget.style.background = value === labelOf(s) ? '#f1f1f3' : '#fafafb')">
          <span>{{ labelOf(s) }}</span>
          <IconCheck v-if="value === labelOf(s)" :size="14" :style="{ color: '#0e0e10' }" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of ToolbarMenu (workspace asset 12) — shared sort/filter
// dropdown menu. Options are strings, or { label, sub:[...] } for an
// inline-expanding sub-list. Closes on outside mousedown and Escape.
import { IconChevron, IconCheck } from "./icons.js";

export default {
  name: "WxToolbarMenu",
  components: { IconChevron, IconCheck },
  props: {
    options: Array, value: {}, onSelect: Function, onClose: Function,
    align: { type: String, default: "left" },
    width: { type: Number, default: 232 },
  },
  data() {
    return {
      openSub: null,
      rowBase: {
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px",
        padding: "16px 16px", fontSize: "13.5px", fontWeight: 600, color: "#0e0e10",
        cursor: "pointer", background: "#fff", transition: "background .1s",
      },
    };
  },
  mounted() {
    this._outside = (e) => { if (this.$refs.root && !this.$refs.root.contains(e.target)) this.onClose(); };
    document.addEventListener("mousedown", this._outside);
    this._esc = (e) => { if (e.key === "Escape") this.onClose(); };
    document.addEventListener("keydown", this._esc);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._outside);
    document.removeEventListener("keydown", this._esc);
  },
  methods: {
    labelOf(opt) {
      return typeof opt === "string" ? opt : opt.label;
    },
    subOf(opt) {
      return typeof opt === "object" ? opt.sub : null;
    },
    rowClick(opt) {
      const sub = this.subOf(opt);
      const label = this.labelOf(opt);
      if (sub) this.openSub = this.openSub === label ? null : label;
      else { this.onSelect(label); this.onClose(); }
    },
  },
};
</script>

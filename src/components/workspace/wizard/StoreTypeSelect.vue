<template>
  <div ref="root" class="wx-store-switcher-1">
    <button type="button" @click="open = !open" :style="{ border: `1.5px solid ${open ? accent : '#d4d4d8'}`, borderRadius: '10px', boxShadow: open ? `0 0 0 3px ${hexA(accent, 0.12)}` : 'none' }" class="wx-store-type-select-1">
      <span :style="{ background: accent }" class="wx-store-type-select-2"><component :is="cur.icon" :size="22" /></span>
      <div class="wx-manage-store-workspace-4">
        <div class="wx-empty-state-7">
          <span class="wx-store-type-select-3">{{ cur.name }}</span>
        </div>
        <div class="wx-store-type-select-4">{{ cur.desc }}</div>
      </div>
      <IconChevron :size="20" :style="{ flexShrink: 0, color: '#6b6b72', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .16s' }" />
    </button>
    <div v-if="open" class="wx-store-type-select-5">
      <button v-for="t in STORE_TYPES" :key="t.key" type="button" @click="onChange(t.key); open = false" :style="{ background: t.key === value ? hexA(accent, 0.05) : '#fff' }" class="wx-option-row-1"
        @mouseenter="(e) => { if (t.key !== value) e.currentTarget.style.background = '#fafafb'; }"
        @mouseleave="(e) => { if (t.key !== value) e.currentTarget.style.background = '#fff'; }">
        <span :style="{ background: t.key === value ? accent : '#f1f1f3', color: t.key === value ? '#fff' : '#0e0e10' }" class="wx-option-row-2"><component :is="t.icon" :size="21" /></span>
        <div class="wx-manage-store-workspace-4">
          <div class="wx-option-row-3">
            <span class="wx-option-row-4">{{ t.name }}</span>
          </div>
          <div class="wx-option-row-5">{{ t.desc }}</div>
          <div class="wx-option-row-6">
            <span v-for="pt in t.points" :key="pt" class="wx-option-row-7">
              <IconCheck :size="12" :style="{ strokeWidth: 3, color: accent }" /> {{ pt }}
            </span>
          </div>
        </div>
        <span class="wx-option-row-8">
          <RadioDot :on="t.key === value" :accent="accent" />
        </span>
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of StoreTypeSelect (workspace asset 15) — rich store-type
// dropdown. The inline OptionRow helper is expanded into the v-for above;
// the outside-click listener registers only while open.
import { STORE_TYPES, hexA } from "./wizard-shared.js";
import { IconChevron, IconCheck } from "../icons.js";
import RadioDot from "./RadioDot.vue";

export default {
  name: "WxStoreTypeSelect",
  components: { IconChevron, IconCheck, RadioDot },
  props: { value: {}, onChange: Function, accent: { default: "#e1251b" } },
  data() {
    return { open: false, STORE_TYPES };
  },
  computed: {
    cur() {
      return STORE_TYPES.find((t) => t.key === this.value) || STORE_TYPES[0];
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
  methods: { hexA },
};
</script>

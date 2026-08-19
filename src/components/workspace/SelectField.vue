<template>
  <div ref="root" class="wx-text-field-1">
    <div
      tabindex="0"
      @focus="focus = true"
      @blur="focus = false"
      @click="open = !open"
      :style="{ border: `1px solid ${error ? '#b81d14' : open || focus ? '#0e0e10' : '#d4d4d8'}`, borderRadius: '4px' }" class="wx-select-field-1">
      <label :style="{ top: float ? '-7px' : '14px', fontSize: float ? '11px' : '13px', color: error ? '#b81d14' : open || focus ? '#0e0e10' : '#6b6b72', padding: float ? '0 4px' : 0, fontWeight: float ? 500 : 400 }" class="wx-select-field-2">{{ label }}</label>
      <div :style="{ color: filled ? '#0e0e10' : 'transparent' }">{{ selectedText }}</div>
      <IconChevron :size="18" :style="{ position: 'absolute', right: '12px', top: '50%', transform: `translateY(-50%) rotate(${open ? 180 : 0}deg)`, transition: 'transform .15s', color: '#6b6b72' }" />
    </div>
    <div v-if="open" class="wx-select-field-3">
      <div v-for="o in options" :key="o.value || o"
        @mousedown.prevent="onChange((o.value || o)); open = false"
        :style="{ background: (o.value || o) === value ? '#f7f7f8' : 'transparent' }" class="wx-select-field-4"
        @mouseenter="(e) => { if ((o.value || o) !== value) e.currentTarget.style.background = '#fafafb'; }"
        @mouseleave="(e) => { if ((o.value || o) !== value) e.currentTarget.style.background = 'transparent'; }">
        <span>{{ o.label || o }}</span>
        <IconCheck v-if="(o.value || o) === value" :size="16" />
      </div>
    </div>
    <div v-if="error" class="wx-text-field-7">{{ error }}</div>
  </div>
</template>

<script>
// Vue conversion of the Select/dropdown primitive (workspace asset 2).
// The outside-click listener on document and the per-row hover handlers that
// mutate currentTarget.style are carried over as-is.
import { IconChevron, IconCheck } from "./icons.js";

export default {
  name: "WxSelectField",
  components: { IconChevron, IconCheck },
  props: {
    label: {}, value: {}, onChange: Function, options: Array, error: {}, placeholder: {},
  },
  data() {
    return { open: false, focus: false };
  },
  computed: {
    filled() {
      return !!this.value;
    },
    float() {
      return this.focus || this.filled || this.open;
    },
    selectedText() {
      const selected = this.options?.find((o) => (o.value || o) === this.value);
      return selected?.label || selected?.toString() || "—";
    },
  },
  mounted() {
    this._outside = (e) => { if (this.$refs.root && !this.$refs.root.contains(e.target)) this.open = false; };
    document.addEventListener("mousedown", this._outside);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._outside);
  },
};
</script>

<template>
  <div ref="root" class="wx-store-switcher-1">
    <button
      v-if="INT"
      @click="open = !open"
      :style="{ background: open ? '#fafafb' : '#fff', border: `1px solid ${open ? '#c9c9d0' : '#d8d8de'}`, borderRadius: '8px' }" class="wx-control-dropdown-4">
      <IconSort v-if="label === 'Sort By'" :size="16" />
      <IconFilter v-else :size="16" />
      <span>{{ label }}: <span :style="{ color: value && value !== 'none' ? '#0e0e10' : '#71717a' }">{{ current.label }}</span></span>
    </button>
    <button
      v-else
      @click="open = !open"
      :style="{ background: filled ? '#f4f4f5' : 'transparent', padding: filled ? '11px 20px' : '11px 8px' }" class="wx-control-dropdown-1">
      <span>{{ label }}: <span :style="{ color: value && value !== 'none' ? '#18181b' : '#71717a' }">{{ current.label }}</span></span>
      <IconChevron :size="18" :style="{ color: '#52525b' }" />
    </button>
    <div v-if="open" class="wx-control-dropdown-2">
      <button v-for="o in options" :key="o.id" @click="onChange(o.id); open = false;" :style="{ background: o.id === value ? '#f4f4f5' : 'transparent', fontSize: '13px', fontWeight: o.id === value ? 600 : 500 }" class="wx-control-dropdown-3"
        @mouseenter="if (o.id !== value) $event.currentTarget.style.background = '#fafafa';"
        @mouseleave="if (o.id !== value) $event.currentTarget.style.background = 'transparent';">
        {{ o.label }}
        <IconCheck v-if="o.id === value" :size="15" :style="{ color: '#18181b' }" />
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of ControlDropdown (workspace asset 22) — text-pill dropdown
// with trailing chevron; `filled` gives the light-gray grouped background.
// Outside-mousedown closes while open, matching the React effect. The
// integrated fork replaces the text pill with an icon-led bordered button.
import { IconChevron, IconCheck, IconSort, IconFilter } from "../icons.js";
import { INTEGRATION } from "../integration.js";

export default {
  name: "WxControlDropdown",
  components: { IconChevron, IconCheck, IconSort, IconFilter },
  props: { label: {}, value: {}, options: {}, onChange: Function, filled: { type: Boolean, default: false } },
  data() {
    return { open: false, INT: INTEGRATION.on };
  },
  computed: {
    current() { return this.options.find((o) => o.id === this.value) || this.options[0]; },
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

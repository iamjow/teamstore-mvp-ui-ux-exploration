<template>
  <div ref="root" class="wx-store-switcher-1">
    <button @click="open = !open" class="wx-inline-dropdown-1">
      <span class="wx-create-group-modal-7">{{ label }}</span>
      <span class="wx-summary-row-2">{{ value }}</span>
      <IconChevron :size="14" :style="{ color: '#6b6b72' }" />
    </button>
    <div v-if="open" class="wx-inline-dropdown-2">
      <div v-for="o in options" :key="o" @click="onChange(o); open = false;" :style="{ background: value === o ? '#fafafb' : 'transparent' }" class="wx-store-card-21"
        @mouseenter="$event.currentTarget.style.background = '#fafafb'"
        @mouseleave="$event.currentTarget.style.background = value === o ? '#fafafb' : 'transparent'">{{ o }}</div>
    </div>
  </div>
</template>

<script>
// Vue conversion of InlineDropdown (workspace asset 25).
import { IconChevron } from "../icons.js";

export default {
  name: "WxInlineDropdown",
  components: { IconChevron },
  props: { label: {}, value: {}, options: {}, onChange: Function },
  data() {
    return { open: false };
  },
  mounted() {
    this._h = (e) => { if (this.$refs.root && !this.$refs.root.contains(e.target)) this.open = false; };
    document.addEventListener("mousedown", this._h);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._h);
  },
};
</script>

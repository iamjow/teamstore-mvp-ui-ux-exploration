<template>
  <div class="wx-color-picker-popup-5">
    <span class="wx-size-row-1">{{ label }} :</span>
    <div ref="root" class="wx-store-switcher-1">
      <button @click="open = !open" class="wx-size-row-2">
        {{ value }}
        <IconChevron :size="12" />
      </button>
      <div v-if="open" class="wx-size-row-3">
        <div v-for="o in options" :key="o" @click="onChange(o); open = false" :style="{ background: value === o ? '#fafafb' : 'transparent' }" class="wx-size-row-4"
          @mouseenter="(e) => e.currentTarget.style.background = '#fafafb'"
          @mouseleave="(e) => e.currentTarget.style.background = value === o ? '#fafafb' : 'transparent'">{{ o }}</div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SizeRow (workspace asset 20; converted early for the
// wizard's ConfirmSizesModal).
import { IconChevron } from "../icons.js";

export default {
  name: "WxSizeRow",
  components: { IconChevron },
  props: { label: {}, value: {}, options: Array, onChange: Function },
  data() {
    return { open: false };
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

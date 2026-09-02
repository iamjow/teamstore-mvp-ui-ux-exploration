<template>
  <div :style="{ gridTemplateColumns: `repeat(${Math.min(c, sizes.length)}, 1fr)` }" class="sfx-size-grid-1">
    <button v-for="s in sizes" :key="s" class="sf-press sfx-size-grid-2" @click="onChange(s)" :style="{ borderRadius: '4px', border: `1px solid ${value === s ? SF.ink : SF.field}`, background: value === s ? SF.ink : '#fff', color: value === s ? '#fff' : SF.ink }">{{ s }}</button>
  </div>
</template>

<script>
// Vue conversion of SFSizeGrid (storefront asset 6).
import { SF } from "./sf-shared.js";

export default {
  name: "SFSizeGrid",
  props: { sizes: {}, value: {}, onChange: Function, cols: {} },
  data() {
    return { SF };
  },
  computed: {
    c() { return this.cols || (this.sizes.length <= 3 ? this.sizes.length : 7); },
  },
};
</script>

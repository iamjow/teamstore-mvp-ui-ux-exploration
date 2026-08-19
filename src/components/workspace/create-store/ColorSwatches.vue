<template>
  <div class="wx-store-switcher-1" ref="root">
    <div class="wx-color-swatches-1">
      <div v-for="(c, i) in colors" :key="i" class="wx-store-switcher-1"
        @mouseenter="(e) => { const x = e.currentTarget.querySelector('.rm'); if (x) x.style.opacity = '1'; }"
        @mouseleave="(e) => { const x = e.currentTarget.querySelector('.rm'); if (x) x.style.opacity = '0'; }">
        <div :style="{ borderRadius: '4px', border: c.toLowerCase() === '#ffffff' ? '1px solid #d4d4d8' : '1px solid transparent', background: c }" class="wx-color-swatches-2" />
        <button
          class="rm wx-color-swatches-3"
          @click="onChange(colors.filter((_, j) => j !== i))"
          title="Remove">
          <IconX :size="10" />
        </button>
      </div>
      <button @click="adding = true" class="wx-color-swatches-4">
        <IconPlus :size="18" />
      </button>
    </div>
    <SelectTeamColorModal
      :open="adding"
      :initial="colors"
      :on-close="() => (adding = false)"
      :on-save="(next) => { onChange(next); adding = false; }" />
  </div>
</template>

<script>
// Vue conversion of ColorSwatches (workspace asset 14). The original's
// outside-mousedown listener (closing an "adding" popover) is carried over.
import { IconX, IconPlus } from "../icons.js";
import SelectTeamColorModal from "./SelectTeamColorModal.vue";

export default {
  name: "WxColorSwatches",
  components: { IconX, IconPlus, SelectTeamColorModal },
  props: { colors: Array, onChange: Function },
  data() {
    return { adding: false };
  },
  mounted() {
    this._outside = (e) => { if (this.$refs.root && !this.$refs.root.contains(e.target)) this.adding = false; };
    document.addEventListener("mousedown", this._outside);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._outside);
  },
};
</script>

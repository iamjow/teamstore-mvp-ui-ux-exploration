<template>
  <div class="wx-canvas-copy-code-1">
    <span class="wx-canvas-copy-code-2">{{ code }}</span>
    <button type="button" :title="copied ? 'Copied' : 'Copy code'" @click="copy"
      :style="{ color: copied ? '#1f7a44' : '#6b6b72' }" class="wx-canvas-copy-code-3">
      <IconCheck v-if="copied" :size="14" :style="{ strokeWidth: 2.4 }" />
      <IconClipboard v-else :size="14" :style="{ strokeWidth: 2 }" />
    </button>
  </div>
</template>

<script>
// Vue conversion of CanvasCopyCode (workspace asset 19) — team/division code
// with clipboard copy + transient confirmation state.
import { IconCheck, IconClipboard } from "../icons.js";

export default {
  name: "WxCanvasCopyCode",
  components: { IconCheck, IconClipboard },
  props: { code: {} },
  data() {
    return { copied: false };
  },
  methods: {
    copy() {
      try { navigator.clipboard?.writeText(this.code); } catch (e) {}
      this.copied = true;
      setTimeout(() => (this.copied = false), 1500);
    },
  },
};
</script>

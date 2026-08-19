<template>
  <div class="wx-color-swatches-1">
    <button v-if="allowInherit" type="button" @click="onInherit" title="Inherit division branding" :style="{ borderRadius: '6px', color: inheritOn ? '#fff' : '#0e0e10', background: inheritOn ? '#0e0e10' : '#fff', border: '1px solid ' + (inheritOn ? '#0e0e10' : '#d4d4d8') }" class="wx-canvas-swatches-1">Inherit</button>
    <button v-for="c in ROSTER_BRAND_COLORS" :key="c" type="button" @click="onPick(c)" :title="c" :style="{ borderRadius: '6px', background: c, border: value === c ? '2px solid #0e0e10' : '2px solid transparent', outline: value === c ? '2px solid #fff' : 'none', outlineOffset: '-4px', boxShadow: value === c ? '0 0 0 1px #0e0e10' : '0 0 0 1px rgba(0,0,0,.06)' }" class="wx-canvas-swatches-2" />
  </div>
</template>

<script>
// Vue conversion of CanvasSwatches (workspace asset 19) — brand color picker
// with optional inherit toggle.
import { ROSTER_BRAND_COLORS } from "./roster-org.js";

export default {
  name: "WxCanvasSwatches",
  props: { value: {}, onPick: Function, allowInherit: {}, onInherit: Function, inheritOn: {} },
  data() {
    return { ROSTER_BRAND_COLORS };
  },
};
</script>

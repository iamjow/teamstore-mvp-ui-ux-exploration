<template>
  <div class="wx-canvas-panel-field-1">
    <div class="wx-canvas-panel-field-2">{{ label }}</div>
    <slot />
  </div>
</template>

<script>
// Vue conversion of CanvasPanelField (workspace asset 19) — labeled field
// wrapper in the canvas side panel.
export default {
  name: "WxCanvasPanelField",
  props: { label: {} },
};
</script>

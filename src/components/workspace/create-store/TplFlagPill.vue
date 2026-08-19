<template>
  <div class="wx-tpl-flag-pill-1">
    <span class="wx-tpl-flag-pill-2"><slot name="icon" /></span>
    <div class="wx-store-select-row-3">
      <div class="wx-tpl-flag-pill-3">{{ label }}</div>
      <div class="wx-tpl-flag-pill-4">{{ value }}</div>
    </div>
  </div>
</template>

<script>
// Vue conversion of TplFlagPill (workspace asset 14) — the icon React-element
// prop is the "icon" slot.
export default {
  name: "WxTplFlagPill",
  props: { label: {}, value: {} },
};
</script>

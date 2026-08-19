<template>
  <button
    type="button"
    @click="onChange(!on)"
    :style="{ background: on ? accent : '#d4d4d8' }" class="wx-toggle-switch-1">
    <span :style="{ left: on ? '25px' : '3px' }" class="wx-toggle-switch-2" />
  </button>
</template>

<script>
// Vue conversion of ToggleSwitch (workspace asset 15) — iOS-style toggle.
export default {
  name: "WxToggleSwitch",
  props: { on: Boolean, onChange: Function, accent: { default: "#e1251b" } },
};
</script>

<template>
  <span role="switch" :aria-checked="!!value" @click="!disabled && onChange(!value)" :style="{ cursor: disabled ? 'default' : 'pointer', background: value ? '#0e0e10' : '#d4d4d8', opacity: disabled ? .5 : 1 }" class="wx-settings-toggle-1">
    <span :style="{ left: value ? '18px' : '2px' }" class="wx-settings-toggle-2" />
  </span>
</template>

<script>
// Vue conversion of SettingsToggle (workspace asset 28 leaf, pulled forward
// for phase 8b) — small iOS-style toggle used across the new settings
// sections.
export default {
  name: "WxSettingsToggle",
  props: { value: {}, onChange: Function, disabled: {} },
};
</script>

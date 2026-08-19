<template>
  <div :style="{ border: `1px solid ${danger ? '#f3c9c5' : '#ececf0'}`, borderRadius: '14px' }" class="wx-settings-card-1"><slot /></div>
</template>

<script>
// Vue conversion of SettingsCard (workspace asset 10) — card shell. The
// original's `style` prop arrives via attr fallthrough (merged after the
// border styles, same as the React spread).
export default {
  name: "WxSettingsCard",
  props: { danger: Boolean },
};
</script>

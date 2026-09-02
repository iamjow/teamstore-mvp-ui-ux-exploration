<template>
  <span :style="{ color: m.color, fontSize: small ? '10px' : '11px', fontWeight: 600 }" class="wx-setting-pill-1">{{ m.label }}</span>
</template>

<script>
// Vue conversion of SettingPill (workspace asset 21) — setting type pill used
// on cards.
const MAP = {
  "team-required": { label: "Team Required", color: "#e8590c" },
  "team-supplied": { label: "Team Supplied", color: "#2944a8" },
  "fan-gear": { label: "Fan Gear", color: "#1f7a44" },
};

export default {
  name: "WxSettingPill",
  props: { teamSetting: {}, small: { type: Boolean, default: false } },
  computed: {
    m() { return MAP[this.teamSetting] || MAP["team-required"]; },
  },
};
</script>

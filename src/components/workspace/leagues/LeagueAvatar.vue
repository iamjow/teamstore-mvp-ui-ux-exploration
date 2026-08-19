<template>
  <img v-if="logo?.url" :src="logo.url" alt="" :style="{ width: size + 'px', height: size + 'px' }" class="wx-league-avatar-1">
  <div v-else :style="{ width: size + 'px', height: size + 'px', background: color, fontWeight: 700, fontSize: size * 0.3 + 'px' }" class="wx-league-avatar-2">{{ initials }}</div>
</template>

<script>
// Vue conversion of LeagueAvatar (workspace asset 10) — avatar disc with
// initials (or uploaded image).
export default {
  name: "WxLeagueAvatar",
  props: {
    logo: {},
    name: {},
    color: { default: "#1d3a8a" },
    size: { type: Number, default: 110 },
  },
  computed: {
    initials() {
      return (this.name || "League").trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase() || "LG";
    },
  },
};
</script>

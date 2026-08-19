<template>
  <img v-if="store?.teamLogo?.url" :src="store.teamLogo.url" alt="" :style="{ width: size + 'px', height: size + 'px' }" class="wx-team-emblem-1">
  <span v-else :style="{ width: size + 'px', height: size + 'px', borderRadius: '50%', background: bg, color: (bg || '').toLowerCase() === '#ffffff' ? '#0e0e10' : '#fff', fontWeight: 800, fontSize: size * 0.36 + 'px', border: (bg || '').toLowerCase() === '#ffffff' ? '1px solid #d4d4d8' : 'none' }" class="wx-team-emblem-2">{{ mono }}</span>
</template>

<script>
// Vue conversion of TeamEmblem (workspace asset 6) — small round team emblem
// reused in the store bar + switcher.
export default {
  name: "WxTeamEmblem",
  props: { store: {}, size: { type: Number, default: 30 } },
  computed: {
    bg() {
      return this.store?.teamLogo?.color || this.store?.teamColors?.[0] || "#1d3a8a";
    },
    mono() {
      return this.store?.teamLogo?.mono || (this.store?.teamName || this.store?.storeTitle || "T").slice(0, 2).toUpperCase();
    },
  },
};
</script>

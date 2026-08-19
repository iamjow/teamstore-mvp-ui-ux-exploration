<template>
  <span :style="{ color: s.color, background: s.bg }" class="wx-mgr-src-badge-1">{{ s.label }}</span>
</template>

<script>
// Vue conversion of MgrSrcBadge (workspace asset 19).
export const MGR_SRC_META = {
  team: { label: "Team manager", color: "#0e0e10", bg: "#eef1f6" },
  teams: { label: "Individual teams", color: "#0e0e10", bg: "#eef1f6" },
  group: { label: "Group manager", color: "#1f7a44", bg: "#e7f5ed" },
  league: { label: "League manager", color: "#6b6b72", bg: "#f1f1f3" },
  unassigned: { label: "Unassigned", color: "#b81d14", bg: "#fdecea" },
};

export default {
  name: "WxMgrSrcBadge",
  props: { src: {} },
  computed: {
    s() {
      return MGR_SRC_META[this.src] || MGR_SRC_META.league;
    },
  },
};
</script>

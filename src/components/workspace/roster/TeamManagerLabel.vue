<template>
  Team manager <a v-if="mgr.src !== 'team'" href="#" @click.prevent.stop="onAssign && onAssign()" class="wx-roster-tab-1">Assign</a><span v-else class="wx-summary-row-2">{{ mgr.name }}</span>
</template>

<script>
// Vue conversion of TeamManagerLabel (workspace asset 19) — secondary label:
// team-manager assignment (Assign jumps to Settings → Team Manager & Freight
// Mapping with this roster's group already open). Fragment root → multi-root.
export default {
  name: "WxTeamManagerLabel",
  props: { mgr: {}, onAssign: {} },
};
</script>

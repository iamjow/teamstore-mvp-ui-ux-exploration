<template>
  <button
    @click="onSort(sortKey)"
    :title="active ? `Sorted ${sort.dir === 'desc' ? 'descending' : 'ascending'}` : 'Sort by ' + label"
    :style="{ justifyContent: align === 'right' ? 'flex-end' : 'flex-start', paddingRight: pad ? pad + 'px' : 0, padding: `0 ${pad || 0}px 0 0`, color: active ? OV_INK : OV_MUTED }" class="wx-top-sort-head-1">
    <span class="wx-store-card-11">{{ label }}</span>
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" :style="{ opacity: active ? 1 : 0.45 }" class="wx-top-sort-head-2">
      <template v-if="active && sort.dir === 'desc'"><path d="M12 5v14" /><path d="M6 13l6 6 6-6" /></template>
      <template v-else-if="active"><path d="M12 19V5" /><path d="M6 11l6-6 6 6" /></template>
      <template v-else><path d="M8 9l4-4 4 4" /><path d="M8 15l4 4 4-4" /></template>
    </svg>
  </button>
</template>

<script>
// Vue conversion of TopSortHead (workspace asset 13) — sortable column header
// for the Top Performing Stores leaderboard.
import { OV_INK, OV_MUTED } from "./ov.js";

export default {
  name: "WxTopSortHead",
  props: { label: {}, sortKey: {}, sort: Object, onSort: Function, align: {}, pad: {} },
  data() {
    return { OV_INK, OV_MUTED };
  },
  computed: {
    active() {
      return this.sort.key === this.sortKey;
    },
  },
};
</script>

<template>
  <button @click="onToggle" :style="{ borderRadius: '8px', border: `1.5px solid ${checked ? LEAGUE_GREEN : '#e5e5e9'}`, background: checked ? LEAGUE_GREEN_SOFT : '#fff' }" class="wx-group-store-select-row-1"
    @mouseenter="(e) => { if (!checked) e.currentTarget.style.borderColor = '#c9c9cf'; }"
    @mouseleave="(e) => { if (!checked) e.currentTarget.style.borderColor = '#e5e5e9'; }">
    <div :style="{ background: color }" class="wx-group-store-select-row-2">{{ initial }}</div>
    <div class="wx-manage-store-workspace-4">
      <div class="wx-group-store-select-row-3">{{ name }}</div>
      <div class="wx-group-store-select-row-4">{{ sport }}</div>
    </div>
    <span :style="{ borderRadius: '50%', border: checked ? 'none' : '1.5px solid #d4d4d8', background: checked ? LEAGUE_GREEN : '#fff' }" class="wx-group-store-select-row-5">
      <IconCheck v-if="checked" :size="13" :style="{ color: '#fff', strokeWidth: 3.5 }" />
    </span>
  </button>
</template>

<script>
// Vue conversion of GroupStoreSelectRow (workspace asset 9).
import { LEAGUE_GREEN, LEAGUE_GREEN_SOFT } from "./constants.js";
import { IconCheck } from "../icons.js";

export default {
  name: "WxGroupStoreSelectRow",
  components: { IconCheck },
  props: { store: Object, checked: Boolean, onToggle: Function },
  data() {
    return { LEAGUE_GREEN, LEAGUE_GREEN_SOFT };
  },
  computed: {
    name() {
      return this.store.storeTitle || this.store.teamName || "Team Store";
    },
    sport() {
      return this.store.sport || "Sport";
    },
    color() {
      return this.store.teamColors?.[0] || "#c9c9cf";
    },
    initial() {
      return (this.store.teamName || this.store.storeTitle || "T").slice(0, 2).toUpperCase();
    },
  },
};
</script>

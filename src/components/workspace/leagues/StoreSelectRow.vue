<template>
  <label :style="{ background: checked ? '#fafafb' : '#fff' }" class="wx-store-select-row-1"
    @mouseenter="(e) => { if (!checked) e.currentTarget.style.background = '#fcfcfd'; }"
    @mouseleave="(e) => { if (!checked) e.currentTarget.style.background = '#fff'; }">
    <Checkbox :checked="checked" :on-change="onToggle" :size="18" />
    <div :style="{ background: color }" class="wx-store-select-row-2">{{ initial }}</div>
    <div class="wx-store-select-row-3">
      <div class="wx-store-select-row-4">{{ name }}</div>
      <div class="wx-store-select-row-5">{{ city }}, {{ stateAbbr }}</div>
    </div>
  </label>
</template>

<script>
// Vue conversion of StoreSelectRow (workspace asset 9) — selectable store row.
import Checkbox from "../Checkbox.vue";

const STATE_ABBR = { California: "CA", Texas: "TX", "New York": "NY", Florida: "FL", Washington: "WA", Oregon: "OR", Nevada: "NV", Arizona: "AZ", Colorado: "CO" };

export default {
  name: "WxStoreSelectRow",
  components: { Checkbox },
  props: { store: Object, checked: Boolean, onToggle: Function },
  computed: {
    city() {
      return this.store.shipCity || "Carlsbad";
    },
    stateAbbr() {
      return STATE_ABBR[this.store.shipState] || (this.store.shipState || "CA").slice(0, 2).toUpperCase();
    },
    name() {
      return this.store.storeTitle || this.store.teamName || "Team Store";
    },
    color() {
      return this.store.teamColors?.[0] || "#1d3a8a";
    },
    initial() {
      return this.name[0]?.toUpperCase() || "T";
    },
  },
};
</script>

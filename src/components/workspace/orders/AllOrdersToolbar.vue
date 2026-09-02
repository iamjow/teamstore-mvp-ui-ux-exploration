<template>
  <div :class="INT ? 'wx-all-orders-toolbar-6' : 'wx-all-orders-toolbar-1'">
    <ControlDropdown label="Sort By" :value="sort" :options="ALL_ORDERS_SORT_OPTIONS" :on-change="onSort" filled />
    <ControlDropdown v-if="showFilter" label="Filter By" :value="filter" :options="ALL_ORDERS_FILTER_OPTIONS" :on-change="onFilter" />
    <DateRangeControl v-if="showDate" :range="range" :on-change="onRange" />
    <div v-if="INT" class="wx-list-toolbar-1">
      <input
        type="text"
        placeholder="Search Keyword"
        :value="search || ''"
        @input="onSearch($event.target.value)"
        class="wx-list-toolbar-2" />
      <IconSearch :size="16" :style="{ position: 'absolute', right: '12px', color: '#9a9aa1', pointerEvents: 'none' }" />
    </div>
    <div v-else class="wx-all-orders-toolbar-2">
      <input
        type="text"
        placeholder="Search Keyword"
        :value="search || ''"
        @input="onSearch($event.target.value)"
        class="wx-all-orders-toolbar-3" />
      <span class="wx-all-orders-toolbar-4">
        <IconSearch :size="17" />
      </span>
    </div>
    <button v-if="showExport" @click="onExport" :class="INT ? 'wx-all-orders-toolbar-7' : 'wx-all-orders-toolbar-5'"
      @mouseenter="$event.currentTarget.style.background = '#fafafb'"
      @mouseleave="$event.currentTarget.style.background = '#fff'">
      Export
    </button>
  </div>
</template>

<script>
// Vue conversion of AllOrdersToolbar (workspace asset 22) — Sort / Filter /
// Date / Search / Export.
import { IconSearch } from "../icons.js";
import ControlDropdown from "./ControlDropdown.vue";
import DateRangeControl from "./DateRangeControl.vue";
import { ALL_ORDERS_SORT_OPTIONS, ALL_ORDERS_FILTER_OPTIONS } from "./orders-shared.js";
import { INTEGRATION } from "../integration.js";

export default {
  name: "WxAllOrdersToolbar",
  components: { IconSearch, ControlDropdown, DateRangeControl },
  props: { sort: {}, onSort: Function, filter: {}, onFilter: {}, range: {}, onRange: {}, search: {}, onSearch: Function, onExport: {}, showFilter: { type: Boolean, default: true }, showDate: { type: Boolean, default: true }, showExport: { type: Boolean, default: true } },
  data() {
    return { ALL_ORDERS_SORT_OPTIONS, ALL_ORDERS_FILTER_OPTIONS, INT: INTEGRATION.on };
  },
};
</script>

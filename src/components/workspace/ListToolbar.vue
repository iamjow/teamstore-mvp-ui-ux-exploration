<template>
  <!-- Legacy static toolbar (no sort/filter config) -->
  <div v-if="legacy" class="wx-empty-state-7">
    <button :style="btn(false)" @mouseenter="(e) => (e.currentTarget.style.background = '#fafafb')" @mouseleave="(e) => (e.currentTarget.style.background = '#fff')">
      <IconFilter :size="16" /> Show Filters
    </button>
    <button :style="btn(false)" @mouseenter="(e) => (e.currentTarget.style.background = '#fafafb')" @mouseleave="(e) => (e.currentTarget.style.background = '#fff')">
      <IconSort :size="16" /> Sort By: Default
    </button>
    <div class="wx-list-toolbar-1">
      <input :placeholder="searchPlaceholder" class="wx-list-toolbar-2">
      <IconSearch :size="16" :style="{ position: 'absolute', right: '12px', color: '#9a9aa1' }" />
    </div>
  </div>

  <div v-else class="wx-empty-state-7">
    <div v-if="filter" class="wx-store-switcher-1">
      <button :style="btn(open === 'filter')" @click="open = open === 'filter' ? null : 'filter'">
        <IconFilter :size="16" /> {{ filterLabel }}
      </button>
      <ToolbarMenu v-if="open === 'filter'" :options="filter.options" :value="filter.value" :width="filter.width || 232"
        :on-select="filter.onChange" :on-close="() => (open = null)" />
    </div>
    <div v-if="sort" class="wx-store-switcher-1">
      <button :style="btn(open === 'sort')" @click="open = open === 'sort' ? null : 'sort'">
        <IconSort :size="16" /> Sort By: {{ sort.value }}
      </button>
      <ToolbarMenu v-if="open === 'sort'" :options="sort.options" :value="sort.value" :width="sort.width || 232"
        align="left" :on-select="sort.onChange" :on-close="() => (open = null)" />
    </div>
    <div v-if="showSearch" class="wx-list-toolbar-1">
      <input :value="searchValue || ''" @input="onSearch && onSearch($event.target.value)" :placeholder="searchPlaceholder" class="wx-list-toolbar-2">
      <IconSearch :size="16" :style="{ position: 'absolute', right: '12px', color: '#9a9aa1' }" />
    </div>
  </div>
</template>

<script>
// Vue conversion of ListToolbar (workspace asset 12) — shared list-page
// toolbar (Filters · Sort By · Search) used by Stores, Leagues, Roster, and
// Products. Pass `sort`/`filter` ({ value, options, onChange }) to make the
// buttons functional dropdowns; omit them for the legacy static toolbar.
import { IconFilter, IconSort, IconSearch } from "./icons.js";
import ToolbarMenu from "./ToolbarMenu.vue";

export default {
  name: "WxListToolbar",
  components: { IconFilter, IconSort, IconSearch, ToolbarMenu },
  props: {
    searchPlaceholder: { default: "Search Team Stores" },
    sort: {}, filter: {},
    showSearch: { type: Boolean, default: true },
    searchValue: {}, onSearch: Function,
  },
  data() {
    return { open: null }; // 'sort' | 'filter' | null
  },
  computed: {
    legacy() {
      return !this.sort && !this.filter;
    },
    filterLabel() {
      return this.filter && this.filter.value && this.filter.value !== "All" ? `Filter: ${this.filter.value}` : "Show Filters";
    },
  },
  methods: {
    btn(active) {
      return {
        display: "inline-flex", alignItems: "center", gap: "8px",
        background: active ? "#fafafb" : "#fff",
        border: `1px solid ${active ? "#c9c9d0" : "#d8d8de"}`, borderRadius: "8px", padding: "12px 16px",
        cursor: "pointer", fontSize: "13.5px", fontWeight: 600, color: "#0e0e10", whiteSpace: "nowrap",
      };
    },
  },
};
</script>

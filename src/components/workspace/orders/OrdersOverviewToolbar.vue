<template>
  <div class="wx-empty-state-7">
    <button class="wx-orders-overview-toolbar-btn" @mouseenter="$event.currentTarget.style.background = '#fafafb'" @mouseleave="$event.currentTarget.style.background = '#fff'">
      <IconFilter :size="16" /> Show Filters
    </button>
    <button class="wx-orders-overview-toolbar-btn" @mouseenter="$event.currentTarget.style.background = '#fafafb'" @mouseleave="$event.currentTarget.style.background = '#fff'">
      <IconSort :size="16" /> Sort By: Default
    </button>
    <div class="wx-orders-overview-toolbar-1">
      <input :value="search" @input="onSearch($event.target.value)" placeholder="Search Orders" class="wx-orders-overview-toolbar-2" />
      <IconSearch :size="16" :style="{ position: 'absolute', right: '12px', color: '#9a9aa1' }" />
    </div>
  </div>
</template>

<script>
// Vue conversion of OrdersOverviewToolbar (workspace asset 13b) — page-level
// toolbar matching the Stores/Leagues toolbar. The original's unused `btn`
// style const is not carried (the wx-orders-overview-toolbar-btn class
// carries it).
import { IconFilter, IconSort, IconSearch } from "../icons.js";

export default {
  name: "WxOrdersOverviewToolbar",
  components: { IconFilter, IconSort, IconSearch },
  props: { search: {}, onSearch: Function },
};
</script>

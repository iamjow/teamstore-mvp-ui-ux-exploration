<template>
  <div class="wx-empty-state-7">
    <div class="wx-orders-search-bar-1">
      <span class="wx-orders-search-bar-2">
        <IconSearch :size="16" />
      </span>
      <input
        type="text"
        placeholder="Search by name, email, or order number"
        :value="value || ''"
        @input="onChange($event.target.value)"
        class="wx-orders-search-bar-3" />
    </div>
    <button title="Filter & sort" class="wx-orders-search-bar-4"
      @mouseenter="$event.currentTarget.style.background = '#fafafb'"
      @mouseleave="$event.currentTarget.style.background = '#fff'">
      <IconSliders :size="18" />
    </button>
  </div>
</template>

<script>
// Vue conversion of OrdersSearchBar (workspace asset 22).
import { IconSearch, IconSliders } from "../icons.js";

export default {
  name: "WxOrdersSearchBar",
  components: { IconSearch, IconSliders },
  props: { value: {}, onChange: Function },
};
</script>

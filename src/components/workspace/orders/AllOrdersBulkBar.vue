<template>
  <div v-if="count" class="wx-all-orders-bulk-bar-1">
    <span class="wx-all-orders-bulk-bar-2">{{ count }} selected</span>
    <div class="wx-all-orders-bulk-bar-3">
      <button @click="onExport" class="wx-all-orders-bulk-bar-4">Export Selected</button>
      <button @click="onClear" class="wx-all-orders-bulk-bar-5">Clear</button>
    </div>
  </div>
</template>

<script>
// Vue conversion of AllOrdersBulkBar (workspace asset 22) — appears when rows
// are selected.
export default {
  name: "WxAllOrdersBulkBar",
  props: { count: {}, onExport: Function, onClear: Function },
};
</script>

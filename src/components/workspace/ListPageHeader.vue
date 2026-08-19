<template>
  <div class="wx-list-page-header-1">
    <div>
      <h1 class="wx-list-page-header-2">{{ title }}</h1>
      <div v-if="subtitle" class="wx-create-group-modal-11">{{ subtitle }}</div>
      <div v-else class="wx-list-page-header-3">
        <span class="wx-empty-state-5">
          <IconStore :size="16" /> {{ storeCount }} {{ storeCount === 1 ? "Store" : "Stores" }}
        </span>
        <span class="wx-empty-state-5">
          <IconDollar :size="16" :style="{ color: '#1f9d55' }" />
          <span class="wx-store-list-8">${{ formatMoney(revenue) }}</span>
        </span>
      </div>
    </div>
    <div class="wx-empty-state-7"><slot /></div>
  </div>
</template>

<script>
// Vue conversion of ListPageHeader (workspace asset 12).
import { IconStore, IconDollar } from "./icons.js";

export default {
  name: "WxListPageHeader",
  components: { IconStore, IconDollar },
  props: { title: {}, storeCount: {}, revenue: {}, subtitle: {} },
  methods: {
    formatMoney(v) {
      return v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
  },
};
</script>

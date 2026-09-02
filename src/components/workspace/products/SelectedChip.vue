<template>
  <div class="wx-selected-chip-1">
    <ProductMiniThumb :product="product" :store="store" :size="40" />
    <div class="wx-manage-store-workspace-4">
      <div class="wx-picker-card-2">{{ product.title || "Untitled" }}</div>
      <div class="wx-roster-group-modal-14">${{ product.pricing?.adult?.retail || "00.00" }}</div>
    </div>
    <button
      @click="onRemove"
      title="Remove from bundle"
      class="wx-selected-chip-2">
      <IconX :size="16" :style="{ strokeWidth: 2.2 }" />
    </button>
  </div>
</template>

<script>
// Vue conversion of SelectedChip (workspace asset 21) — the row of products
// already in the bundle.
import { IconX } from "../icons.js";
import ProductMiniThumb from "./ProductMiniThumb.vue";

export default {
  name: "WxSelectedChip",
  components: { IconX, ProductMiniThumb },
  props: { product: {}, store: {}, onRemove: Function },
};
</script>

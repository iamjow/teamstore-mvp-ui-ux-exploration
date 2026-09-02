<template>
  <div :style="{ width: (big ? 180 : 50) + 'px', height: (big ? 240 : 66) + 'px', borderRadius: (big ? 8 : 6) + 'px', padding: big ? '12px' : '4px' }" class="wx-order-thumb-1">
    <img
      :src="orderPhotoFor(product)"
      :alt="product?.title || 'Uniform'"
      class="wx-catalog-photo-1" />
  </div>
</template>

<script>
// Vue conversion of OrderThumb (workspace asset 22).
import { orderPhotoFor } from "./order-photos.js";

export default {
  name: "WxOrderThumb",
  props: { product: {}, size: { default: "row" } },
  computed: {
    big() { return this.size === "big"; },
  },
  methods: { orderPhotoFor },
};
</script>

<template>
  <img :src="photoForKey(key)" :alt="product?.title || 'Product'" class="wx-catalog-photo-1">
</template>

<script>
// Vue conversion of DefaultProductThumb (workspace asset 20; converted early
// for the wizard's ConfirmSizesModal).
import { photoForKey } from "./product-photos.js";

export default {
  name: "WxDefaultProductThumb",
  props: { store: {}, product: {} },
  computed: {
    key() {
      return this.product?.id || this.product?.__pendingId || this.product?.title || this.store?.id || this.store?.teamName || "team";
    },
  },
  methods: { photoForKey },
};
</script>

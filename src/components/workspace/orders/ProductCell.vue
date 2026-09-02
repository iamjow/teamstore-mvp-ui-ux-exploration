<template>
  <div class="wx-product-card-4">
    <div class="wx-product-cell-1">
      <ProductThumbPair :product="product" :store="store" :kind="product.kind" />
      <div class="wx-product-cell-2">
        {{ product.title?.toUpperCase() }}
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of ProductCell (workspace asset 22).
import ProductThumbPair from "./ProductThumbPair.vue";

export default {
  name: "WxProductCell",
  components: { ProductThumbPair },
  props: { product: {}, store: {} },
};
</script>

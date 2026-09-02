<template>
  <div :style="{ width: size + 'px', height: size + 'px' }" class="wx-product-mini-thumb-1">
    <div :style="{ width: (size - 12) + 'px', height: (size - 8) + 'px' }">
      <CatalogPhoto v-if="product.thumbnail" :photo="product.thumbnail.photo" :alt="product.thumbnail.alt" />
      <DefaultProductThumb v-else :store="store" :product="product" />
    </div>
  </div>
</template>

<script>
// Vue conversion of ProductMiniThumb (workspace asset 21) — small product
// thumbnail used inside picker cards and selected chips.
import CatalogPhoto from "../wizard/CatalogPhoto.vue";
import DefaultProductThumb from "../product-config/DefaultProductThumb.vue";

export default {
  name: "WxProductMiniThumb",
  components: { CatalogPhoto, DefaultProductThumb },
  props: { product: {}, store: {}, size: { default: 44 } },
};
</script>

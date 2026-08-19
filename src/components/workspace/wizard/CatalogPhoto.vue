<template>
  <img :src="`assets/products/${photo}.png`" :alt="alt" class="wx-catalog-photo-1">
</template>

<script>
// Vue conversion of CatalogPhoto (workspace asset 15).
export default {
  name: "WxCatalogPhoto",
  props: { photo: {}, alt: {} },
};
</script>

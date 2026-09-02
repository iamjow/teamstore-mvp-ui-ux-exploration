<template>
  <span v-if="product.photo" :style="{ width: size + 'px', height: size + 'px', borderRadius: radius + 'px', border: '1px solid ' + PTE_C.z100 }" class="wx-pte-thumb-1">
    <CatalogPhoto :photo="product.photo" :alt="product.title" />
  </span>
  <span v-else-if="product.thumbnail" :style="{ width: size + 'px', height: size + 'px' }" class="wx-pte-thumb-2"><CatalogPhoto :photo="product.thumbnail.photo" :alt="product.thumbnail.alt" /></span>
  <span v-else :style="{ width: size + 'px', height: size + 'px', borderRadius: radius + 'px' }" class="wx-pte-thumb-3">
    {{ store && store.__letterThumbs === false ? "" : pteMeta(product).category.slice(0, 1) }}
  </span>
</template>

<script>
// Vue conversion of PteThumb (workspace asset 28, pulled forward for phase 9).
import CatalogPhoto from "../wizard/CatalogPhoto.vue";
import { pteMeta, PTE_C } from "./pte-shared.js";

export default {
  name: "WxPteThumb",
  components: { CatalogPhoto },
  props: { product: {}, store: {}, size: { default: 34 }, radius: { default: 6 } },
  data() {
    return { PTE_C };
  },
  methods: { pteMeta },
};
</script>

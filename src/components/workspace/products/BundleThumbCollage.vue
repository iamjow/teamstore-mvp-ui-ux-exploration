<template>
  <div :style="{ maxWidth: (slotSize * 2 + 10) + 'px' }" class="wx-bundle-thumb-collage-1">
    <div v-for="(it, i) in slots" :key="i" :style="{ background: it ? '#fff' : 'transparent', border: it ? '1px solid #ececf0' : '1px dashed #e5e5e9', borderRadius: '6px' }" class="wx-bundle-thumb-collage-2">
      <div v-if="it" class="wx-bundle-thumb-collage-3">
        <CatalogPhoto v-if="it.thumbnail" :photo="it.thumbnail.photo" :alt="it.thumbnail.alt" />
        <DefaultProductThumb v-else :store="store" :product="it" />
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of BundleThumbCollage (workspace asset 21) — 2x2 mini grid
// shown on bundle cards.
import CatalogPhoto from "../wizard/CatalogPhoto.vue";
import DefaultProductThumb from "../product-config/DefaultProductThumb.vue";

export default {
  name: "WxBundleThumbCollage",
  components: { CatalogPhoto, DefaultProductThumb },
  props: { items: {}, store: {}, slotSize: { default: 90 } },
  computed: {
    slots() {
      const slots = this.items.slice(0, 4);
      while (slots.length < 4) slots.push(null);
      return slots;
    },
  },
};
</script>

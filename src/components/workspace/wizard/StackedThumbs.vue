<template>
  <div class="wx-stacked-thumbs-1">
    <div v-for="(it, i) in shown" :key="it.id" :style="{ left: `calc(50% - 48px + ${(i - (shown.length - 1) / 2) * 42}px)`, transform: `translateY(-50%) rotate(${(i - (shown.length - 1) / 2) * 5}deg)`, zIndex: i }" class="wx-stacked-thumbs-2">
      <CatalogPhoto :photo="it.photo" :alt="it.title" />
    </div>
    <span v-if="extra > 0" class="wx-stacked-thumbs-3">+{{ extra }}</span>
  </div>
</template>

<script>
// Vue conversion of StackedThumbs (workspace asset 15) — overlapping thumbnail
// stack for a Saved Cart card.
import CatalogPhoto from "./CatalogPhoto.vue";

export default {
  name: "WxStackedThumbs",
  components: { CatalogPhoto },
  props: { items: Array },
  computed: {
    shown() {
      return this.items.slice(0, 3);
    },
    extra() {
      return this.items.length - this.shown.length;
    },
  },
};
</script>

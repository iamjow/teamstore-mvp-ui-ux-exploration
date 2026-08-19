<template>
  <div class="wx-store-preview-1">
    <!-- Browser chrome -->
    <div class="wx-store-preview-2">
      <span class="wx-store-preview-3" />
      <span class="wx-store-preview-4" />
      <span class="wx-store-preview-5" />
      <div class="wx-store-preview-6">prolookstores.com/{{ data.storeSlug || "store" }}</div>
    </div>

    <!-- Hero -->
    <div :style="{ background: `linear-gradient(135deg, ${theme.c1}, ${theme.c2})` }" class="wx-store-preview-7">
      <div class="wx-store-preview-8" />
      <div class="wx-store-switcher-1">
        <div class="wx-feature-gate-7">
          <div class="wx-store-preview-9">
            <img v-if="logo && logo.url" :src="logo.url" alt="" class="wx-logo-drop-zone-2">
            <span v-else :style="{ color: (logo && logo.color) || primary }" class="wx-store-preview-10">{{ (logo && logo.mono) || initials }}</span>
          </div>
          <div class="wx-store-select-row-3">
            <div class="wx-store-preview-11">Official Team Store</div>
            <div class="wx-store-preview-12">{{ title }}</div>
          </div>
        </div>
        <p v-if="data.announcement" class="wx-store-preview-13">{{ data.announcement }}</p>
        <button type="button" :style="{ background: primary, color: readableInk(primary) }" class="wx-store-preview-14">Shop the Collection</button>
      </div>
    </div>

    <!-- Product grid -->
    <div class="wx-store-preview-15">
      <div class="wx-store-preview-16">
        <span class="wx-edit-product-modal-9">Featured Gear</span>
        <span class="wx-store-select-row-5">{{ products.length }} item{{ products.length === 1 ? "" : "s" }}</span>
      </div>
      <div class="wx-store-preview-17">
        <div v-for="(p, i) in products" :key="p.id || i" class="wx-store-preview-18">
          <div class="wx-store-preview-19">
            <CatalogPhoto :photo="p.photo" :alt="p.title" />
          </div>
          <div class="wx-store-preview-20">
            <div class="wx-store-preview-21">{{ p.title }}</div>
            <div :style="{ color: primary }" class="wx-store-preview-22">${{ p.adult }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of StorePreview (workspace asset 15) — live storefront
// simulation, re-renders from wizard data.
import { HERO_THEMES, WIZARD_CATALOG } from "./wizard-shared.js";
import { readableInk } from "../create-store/form-shared.js";
import CatalogPhoto from "./CatalogPhoto.vue";

export default {
  name: "WxStorePreview",
  components: { CatalogPhoto },
  props: { data: Object, accent: {} },
  computed: {
    theme() {
      return HERO_THEMES.find((t) => t.key === this.data.heroTheme) || HERO_THEMES[0];
    },
    primary() {
      return this.data.primaryColor || this.accent || "#e1251b";
    },
    products() {
      return ((this.data.curatedProducts && this.data.curatedProducts.length) ? this.data.curatedProducts : WIZARD_CATALOG).slice(0, 4);
    },
    title() {
      return (this.data.storeTitle && this.data.storeTitle.trim()) || "Team Store";
    },
    logo() {
      return this.data.teamLogo;
    },
    initials() {
      return this.title.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    },
  },
  methods: { readableInk },
};
</script>

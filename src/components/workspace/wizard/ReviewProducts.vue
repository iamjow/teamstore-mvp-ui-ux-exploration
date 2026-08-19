<template>
  <WizardPanel v-if="!products || products.length === 0" label="Products Added" :style="{ marginTop: '16px', marginBottom: 0 }">
    <div class="wx-review-products-1">
      No products were added to this store.
    </div>
  </WizardPanel>
  <WizardPanel v-else
    label="Products Added"
    :hint="`${products.length} product${products.length === 1 ? '' : 's'}`"
    :style="{ marginTop: '16px', marginBottom: 0 }">
    <div class="wx-review-products-2">
      <div v-for="(p, i) in products" :key="p.id || i" class="wx-review-products-3">
        <div class="wx-review-products-4">
          <img v-if="p.photo" :src="p.photo" :alt="p.title || 'Product'" class="wx-logo-drop-zone-2">
          <IconShirt v-else :size="34" :style="{ color: '#c7c7cd' }" />
        </div>
        <div class="wx-store-preview-20">
          <div class="wx-review-products-5">
            {{ p.title || "Untitled product" }}
          </div>
          <div class="wx-review-products-6">
            <span class="wx-review-products-7">
              {{ [p.sport, p.category || p.style].filter(Boolean).join(" · ") || "Product" }}
            </span>
            <span v-if="priceOf(p) != null" :style="{ color: accent }" class="wx-review-products-8">
              ${{ Number(priceOf(p)).toFixed(2) }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </WizardPanel>
</template>

<script>
// Vue conversion of ReviewProducts (workspace asset 15) — grid of the
// products the manager curated in Step 2, shown on the review step.
import { IconShirt } from "../icons.js";
import WizardPanel from "./WizardPanel.vue";

export default {
  name: "WxReviewProducts",
  components: { IconShirt, WizardPanel },
  props: { products: {}, accent: {} },
  methods: {
    priceOf(p) {
      return p.adult != null ? p.adult : (p.retail != null ? p.retail : null);
    },
  },
};
</script>

<template>
  <button class="sf-card-hover sf-tap sfx-product-card-1" @click="open">
    <div class="sfx-bottom-nav-3">
      <SFProductImg :src="p.img" :tone="p.tone" :label="p.name" :radius="0" ratio="1 / 1" pad="11%" />
      <div v-if="badgeKind" class="sfx-product-card-2"><SFBadge :kind="badgeKind" /></div>
    </div>
    <div :style="{ padding: compact ? '11px 12px 13px' : '13px 14px 15px' }" class="sfx-product-card-3">
      <div class="sf-display sfx-product-card-4" :style="{ fontSize: compact ? '13.5px' : '14.5px', fontWeight: 700 }">{{ p.name }}</div>
      <div class="sfx-product-card-5">{{ p.sub }}</div>
      <div class="sfx-product-card-6"><SFPrice :value="pr.value" :msrp="pr.msrp" :covered="pr.covered" :size="14.5" /></div>
    </div>
  </button>
</template>

<script>
// Vue conversion of SFProductCard (storefront asset 7) — standard product
// card. Fans see team gear as ordinary products — no required/supplied badge.
import { cardPrice } from "./sf-cards-shared.js";
import SFProductImg from "./SFProductImg.vue";
import SFBadge from "./SFBadge.vue";
import SFPrice from "./SFPrice.vue";

export default {
  name: "SFProductCard",
  components: { SFProductImg, SFBadge, SFPrice },
  inject: { S: "sfStore" },
  props: { p: {}, compact: { type: Boolean, default: false } },
  computed: {
    pr() { return cardPrice(this.p, this.S.viewer); },
    badgeKind() {
      return this.S.viewer === "fan" ? null : (this.p.teamSetting === "required" ? "required" : this.p.teamSetting === "supplied" ? "supplied" : null);
    },
  },
  methods: {
    open() { this.S.go(this.p.type === "bundle" ? "bundle" : "pdp", { id: this.p.id }); },
  },
};
</script>

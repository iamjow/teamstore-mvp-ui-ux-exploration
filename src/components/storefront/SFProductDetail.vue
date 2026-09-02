<template>
  <div class="sf-fade sfx-product-detail-10">
    <SFSheetHeader :title="p.name" :on-close="() => S.back()" />
    <div :class="`sf-pdp-scroll sfx-product-detail-11`">
      <!-- desktop: gallery + config side by side; mobile: stacked (the React
           gallery/config element vars are expanded per call site) -->
      <div v-if="desktop" class="sfx-product-detail-12">
        <div class="sfx-product-detail-13">
          <div class="sfx-bottom-nav-3">
            <SFProductImg :src="p.img" :tone="p.tone" :label="p.name" ratio="1 / 1" :radius="16" pad="10%" />
            <div v-if="badgeKind" class="sfx-product-detail-1"><SFBadge :kind="badgeKind" /></div>
          </div>
        </div>
        <div>
          <div>
            <div class="sf-display sfx-price-2" :style="{ fontSize: '24px', fontWeight: 800 }">{{ p.name }}</div>
            <div class="sfx-product-detail-2">{{ p.sub }}</div>
            <div class="sfx-product-detail-3"><SFPrice :value="pr.value" :msrp="pr.msrp" :covered="pr.covered" :size="22" /></div>
            <div v-if="pr.covered" class="sfx-product-detail-4"><SFBadge kind="covered" /></div>
            <div class="sfx-product-detail-5" />
            <div v-if="p.personalize && isPlayer" class="sfx-product-detail-6"><SFPersonalize :name="name" :number="number" :on-name="(v) => (name = v)" :on-number="(v) => (number = v)" :roster="selfPlayer ? { name: selfPlayer.nameOnJersey, number: selfPlayer.number } : null" :taken="taken" /></div>
            <div>
              <div class="sfx-product-detail-7">
                <span class="sf-label sfx-label-row-2">Select a Size</span>
                <button class="sf-link sf-tap sfx-product-detail-8"><IconList :size="14" /> Size chart</button>
              </div>
              <SFSizeGrid :sizes="p.sizes" :value="size" :on-change="(s) => (size = s)" />
            </div>
            <div v-if="p.sizes.length > 1" class="sfx-product-detail-9">
              <span class="sf-label sfx-label-row-2">Quantity</span>
              <SFQty :value="qty" :on-change="(q) => (qty = q)" />
            </div>
            <div class="sfx-team-gear-card-7"><SFProductInfo :p="p" /></div>
          </div>
        </div>
      </div>
      <div v-else class="sfx-product-detail-14">
        <div class="sfx-bottom-nav-3">
          <SFProductImg :src="p.img" :tone="p.tone" :label="p.name" ratio="1 / 1" :radius="14" pad="10%" />
          <div v-if="badgeKind" class="sfx-product-detail-1"><SFBadge :kind="badgeKind" /></div>
        </div>
        <div class="sfx-product-detail-15">
          <div>
            <div class="sf-display sfx-price-2" :style="{ fontSize: '20px', fontWeight: 800 }">{{ p.name }}</div>
            <div class="sfx-product-detail-2">{{ p.sub }}</div>
            <div class="sfx-product-detail-3"><SFPrice :value="pr.value" :msrp="pr.msrp" :covered="pr.covered" :size="22" /></div>
            <div v-if="pr.covered" class="sfx-product-detail-4"><SFBadge kind="covered" /></div>
            <div class="sfx-product-detail-5" />
            <div v-if="p.personalize && isPlayer" class="sfx-product-detail-6"><SFPersonalize :name="name" :number="number" :on-name="(v) => (name = v)" :on-number="(v) => (number = v)" :roster="selfPlayer ? { name: selfPlayer.nameOnJersey, number: selfPlayer.number } : null" :taken="taken" /></div>
            <div>
              <div class="sfx-product-detail-7">
                <span class="sf-label sfx-label-row-2">Select a Size</span>
                <button class="sf-link sf-tap sfx-product-detail-8"><IconList :size="14" /> Size chart</button>
              </div>
              <SFSizeGrid :sizes="p.sizes" :value="size" :on-change="(s) => (size = s)" />
            </div>
            <div v-if="p.sizes.length > 1" class="sfx-product-detail-9">
              <span class="sf-label sfx-label-row-2">Quantity</span>
              <SFQty :value="qty" :on-change="(q) => (qty = q)" />
            </div>
            <div class="sfx-team-gear-card-7"><SFProductInfo :p="p" /></div>
          </div>
        </div>
      </div>
      <!-- related -->
      <div :style="{ padding: desktop ? '0 40px 50px' : '0 20px 30px', maxWidth: desktop ? '1100px' : 'none' }" class="sfx-pad-1">
        <SFSectionTitle>Related Products</SFSectionTitle>
        <div :style="{ gridTemplateColumns: desktop ? 'repeat(4,1fr)' : '1fr 1fr', gap: desktop ? '18px' : '12px' }" class="sfx-home-12">
          <SFProductCard v-for="x in related" :key="x.id" :p="x" :compact="!desktop" />
        </div>
      </div>
    </div>
    <SFAddBar>
      <SFButton v-if="closed" full size="lg" disabled>Ordering Closed</SFButton>
      <SFButton v-else full size="lg" :on-click="add">Add to Cart{{ !pr.covered && pr.value ? ` · $${(pr.value * qty).toFixed(2)}` : "" }}</SFButton>
    </SFAddBar>
  </div>
</template>

<script>
// Vue conversion of SFProductDetail (storefront asset 11) — single PDP.
// #3/#4/#5: roster identity for the buyer (player viewer = own roster entry),
// collision-checked buyer-entered numbers, and roster write-back on add.
import { getProduct, priceFor, PLAYERS, PRODUCTS, rosterTakenNumbers, numberConflict, rosterWriteBack } from "./sf-data.js";
import { uid } from "./sf-pdp-shared.js";
import { IconList } from "./sf-icons.js";
import SFSheetHeader from "./SFSheetHeader.vue";
import SFProductImg from "./SFProductImg.vue";
import SFBadge from "./SFBadge.vue";
import SFPrice from "./SFPrice.vue";
import SFPersonalize from "./SFPersonalize.vue";
import SFSizeGrid from "./SFSizeGrid.vue";
import SFQty from "./SFQty.vue";
import SFProductInfo from "./SFProductInfo.vue";
import SFSectionTitle from "./SFSectionTitle.vue";
import SFProductCard from "./SFProductCard.vue";
import SFAddBar from "./SFAddBar.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFProductDetail",
  components: { IconList, SFSheetHeader, SFProductImg, SFBadge, SFPrice, SFPersonalize, SFSizeGrid, SFQty, SFProductInfo, SFSectionTitle, SFProductCard, SFAddBar, SFButton },
  inject: { S: "sfStore" },
  data() {
    const p = getProduct(this.S.route.params.id);
    const isPlayer = this.S.viewer !== "fan";
    return {
      size: null,
      name: p.personalize && isPlayer ? PLAYERS[0].nameOnJersey.toUpperCase() : "",
      number: p.personalize && isPlayer ? PLAYERS[0].number : "",
      qty: 1,
    };
  },
  computed: {
    p() { return getProduct(this.S.route.params.id); },
    pr() { return priceFor(this.p, this.S.viewer); },
    isPlayer() { return this.S.viewer !== "fan"; },
    desktop() { return this.S.mode === "desktop"; },
    closed() { return this.S.windowState === "closed"; },
    badgeKind() { return this.p.teamSetting === "required" ? "required" : this.p.teamSetting === "supplied" ? "supplied" : null; },
    selfPlayer() { return this.p.personalize && this.S.viewer === "player" ? PLAYERS[0] : null; },
    taken() { return this.p.personalize && this.isPlayer ? rosterTakenNumbers(this.selfPlayer ? this.selfPlayer.id : null) : []; },
    related() {
      return PRODUCTS.filter((x) => x.id !== this.p.id && x.category === this.p.category && (this.S.viewer !== "fan" || x.teamSetting === "fan")).slice(0, this.desktop ? 4 : 6);
    },
  },
  methods: {
    add() {
      const { p, pr } = this;
      if (!this.size) { this.S.toast("Select a size first"); return; }
      const conflict = !(this.selfPlayer && this.selfPlayer.number) && numberConflict(this.number, this.taken);
      if (conflict) { this.S.toast(`Number ${conflict.number} is taken by ${conflict.who}`); return; }
      if (this.selfPlayer) rosterWriteBack(this.selfPlayer.id, { number: this.number, nameOnJersey: this.name });
      this.S.addToCart([{ uid: uid(), pid: p.id, name: p.name, sub: p.sub, img: p.img, tone: p.tone, size: this.size, qty: this.qty, personalization: { name: this.name, number: this.number }, badge: p.teamSetting, price: pr.value, covered: pr.covered, msrp: pr.msrp }]);
    },
  },
};
</script>

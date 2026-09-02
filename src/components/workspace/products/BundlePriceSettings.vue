<template>
  <div class="wx-bundle-price-settings-1">
    <div class="wx-bundle-price-settings-2">
      <span class="wx-general-info-44">Bundle Price Settings</span>
      <BundleLockChip v-if="locked" />
    </div>
    <div class="wx-bundle-price-settings-3">
      {{ supplied
        ? "Team Supplied — the team has already covered this bundle, so shoppers pay $0 and these inputs don’t apply."
        : "Members’ base cost + dealer profit + team profit, derived exactly the way it is on an individual item. The bundle’s profit replaces the summed per-member profit on the bundle line; per-member profit still applies when an item is sold on its own." }}
    </div>

    <template v-if="supplied"></template>
    <div v-else-if="items.length === 0" class="wx-bundle-price-settings-4">
      Add products to set bundle pricing.
    </div>
    <template v-else>
      <div :style="locked ? { pointerEvents: 'none', opacity: 0.5 } : undefined">
        <div class="wx-bundle-price-settings-5">
          <div v-for="f in fields" :key="f.label">
            <div class="wx-bundle-price-settings-6">{{ f.label }}</div>
            <ProfitInput
              :unit="f.unit"
              :value="f.value"
              :on-unit="(u) => onChange(f.u, u)"
              :on-value="(v) => onChange(f.v, v)" />
          </div>
        </div>
        <div class="wx-bundle-price-settings-7">
          One profit for the bundle — base cost is what varies by size.
        </div>
      </div>

      <div v-if="choice" class="wx-bundle-price-settings-8">
        Choice Bundle — the shopper buys one option, so the same profit produces a different customer price per option.
      </div>

      <div class="wx-bundle-price-settings-9">
        <div :style="{ gridTemplateColumns: readoutCols }" class="wx-bundle-price-settings-10">
          <div>SIZE</div>
          <div>MEMBERS’ BASE COST</div>
          <div>BUNDLE RETAIL</div>
        </div>
        <div v-for="(size, i) in ['youth', 'adult']" :key="size" :style="{ gridTemplateColumns: readoutCols, borderTop: i > 0 ? '1px solid #f1f1f3' : '0' }" class="wx-bundle-price-settings-11">
          <div class="wx-edit-product-modal-23">{{ size.toUpperCase() }}</div>
          <div class="wx-cross-store-pending-18">{{ brange(math[size].base) }}</div>
          <div class="wx-general-info-44">{{ brange(math[size].customer) }}</div>
        </div>
        <div class="wx-bundle-price-settings-12">
          Bundle retail is what customers see.
        </div>
      </div>
    </template>
  </div>
</template>

<script>
// Vue conversion of BundlePriceSettings (workspace asset 21) — per-bundle
// profit, mirrors items.
import ProfitInput from "../product-config/ProfitInput.vue";
import BundleLockChip from "./BundleLockChip.vue";
import { defaultBundleProfit, bundleSizeMath, brange } from "./bundle-shared.js";

export default {
  name: "WxBundlePriceSettings",
  components: { ProfitInput, BundleLockChip },
  props: { items: {}, pricings: {}, profit: {}, onChange: Function, bundleType: {}, supplied: {}, fundOn: {}, locked: {} },
  data() {
    return { readoutCols: "70px minmax(130px,240px) minmax(130px,240px)" };
  },
  computed: {
    choice() { return this.bundleType === "choice"; },
    p() { return this.profit || defaultBundleProfit(); },
    math() {
      return {
        youth: bundleSizeMath(this.items, this.pricings, this.profit, "youth", this.bundleType, this.fundOn),
        adult: bundleSizeMath(this.items, this.pricings, this.profit, "adult", this.bundleType, this.fundOn),
      };
    },
    fields() {
      const p = this.p;
      return [
        { label: "DEALER PROFIT", unit: p.dealerUnit, value: p.dealer, u: "dealerUnit", v: "dealer" },
        { label: "TEAM PROFIT", unit: p.teamUnit, value: p.team, u: "teamUnit", v: "team" },
      ].concat(this.fundOn ? [{ label: "FUNDRAISING", unit: p.fundUnit || "$", value: p.fund ?? "0.00", u: "fundUnit", v: "fund" }] : []);
    },
  },
  methods: { brange },
};
</script>

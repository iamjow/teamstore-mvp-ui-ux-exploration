<template>
  <!-- Bundle Settings -->
  <div class="wx-bundle-price-settings-1">
    <div class="wx-bundle-edit-body-1">
      <span class="wx-edit-product-modal-23">Bundle Settings</span>
      <BundleLockChip v-if="locked" />
    </div>
    <div :style="locked ? { pointerEvents: 'none', opacity: 0.5 } : undefined">
      <div v-for="row in ROWS" :key="row.id" class="wx-modal-config-sections-4">
        <BundleToggle :on="row.id === 'req' ? bundleRequired : bundleSupplied" :on-change="row.id === 'req' ? onBundleRequired : onBundleSupplied" />
        <span class="wx-toggle-3">{{ row.label }}</span>
        <InfoTooltip :title="row.label" :body="row.tip" />
      </div>
    </div>
  </div>

  <BundlePriceSettings
    :items="items"
    :pricings="itemPricings"
    :profit="bundleProfit"
    :on-change="onBundleProfit"
    :bundle-type="bundleType"
    :supplied="bundleSupplied"
    :fund-on="fundOn"
    :locked="locked" />

  <BundleOptions
    :hidden="bundleHidden"
    :on-hidden="onBundleHidden"
    :hide-retail="hideRetail"
    :on-hide-retail="onHideRetail"
    :free-shipping="freeShipping"
    :on-free-shipping="onFreeShipping"
    :locked="locked" />

  <!-- Bundle members (accordion) — per-member pricing for items sold alone -->
  <div class="wx-bundle-edit-body-2">
    <span class="wx-edit-product-modal-23">Bundle Members</span>
    <BundleLockChip v-if="locked" />
  </div>
  <div :style="locked ? { pointerEvents: 'none', opacity: 0.5 } : {}" class="wx-my-logos-modal-14">
    <div v-if="items.length === 0" class="wx-create-bundle-section-23">
      No products in this bundle.
    </div>
    <div v-for="it in items" :key="it.id" class="wx-upload-roster-modal-10">
      <!-- Row header -->
      <button
        @click="onToggleExpanded(it.id)"
        class="wx-bundle-edit-body-3">
        <ProductMiniThumb :product="it" :store="store" :size="40" />
        <div class="wx-manage-store-workspace-4">
          <div class="wx-order-window-scheduler-24">{{ it.title || "[product-name]" }}</div>
          <span :style="{ color: itemSetting(it).color }" class="wx-bundle-edit-body-4">{{ itemSetting(it).label }}</span>
        </div>
        <span :style="{ transform: `rotate(${expandedId === it.id ? 180 : 0}deg)` }" class="wx-bundle-edit-body-5">
          <IconChevron :size="18" />
        </span>
      </button>

      <!-- Expanded pricing -->
      <div v-if="expandedId === it.id" class="wx-bundle-edit-body-6">
        <div v-for="(size, i) in ['youth', 'adult']" :key="size" :style="{
          paddingTop: i > 0 ? '18px' : '0',
          borderTop: i > 0 ? '1px solid #ececf0' : '0',
          marginTop: i > 0 ? '18px' : '0'
        }">
          <div class="wx-bundle-edit-body-7">
            <div>SIZE</div>
            <div>BASE COST</div>
            <div>DEALER PROFIT</div>
            <div>TEAM PROFIT</div>
            <div>RETAIL</div>
          </div>
          <div class="wx-bundle-edit-body-8">
            <div class="wx-edit-product-modal-23">{{ size.toUpperCase() }}</div>
            <div class="wx-cross-store-pending-20">${{ pricingOf(it)[size].base }}</div>
            <ProfitInput
              :unit="pricingOf(it)[size].dealerUnit"
              :value="pricingOf(it)[size].dealer"
              :on-unit="(u) => onUpdateItemPricing(it.id, size, 'dealerUnit', u)"
              :on-value="(v) => onUpdateItemPricing(it.id, size, 'dealer', v)" />
            <ProfitInput
              :unit="pricingOf(it)[size].teamUnit"
              :value="pricingOf(it)[size].team"
              :on-unit="(u) => onUpdateItemPricing(it.id, size, 'teamUnit', u)"
              :on-value="(v) => onUpdateItemPricing(it.id, size, 'team', v)" />
            <div class="wx-bundle-edit-body-9">${{ pricingOf(it)[size].retail }}</div>
          </div>
        </div>
        <div class="wx-bundle-edit-body-10">
          <span class="wx-bundle-edit-body-11">Retail price visible to customers</span>
          <span class="wx-edit-product-drawer-30">
            <span><span class="wx-edit-product-drawer-31">YOUTH</span><span class="wx-create-group-modal-12">${{ pricingOf(it).youth.retail }}</span></span>
            <span><span class="wx-edit-product-drawer-31">ADULT</span><span class="wx-create-group-modal-12">${{ pricingOf(it).adult.retail }}</span></span>
          </span>
        </div>
      </div>
    </div>
  </div>

  <div class="wx-fundraising-report-1">
    <BundlePricingInsights
      :items="items"
      :pricings="itemPricings"
      :profit="bundleProfit"
      :bundle-type="bundleType"
      :supplied="bundleSupplied"
      :free-shipping="freeShipping"
      :fund-on="fundOn" />
  </div>
</template>

<script>
// Vue conversion of BundleEditBody (workspace asset 21) — drawer body for
// editing a bundle. Fragment root → multi-root template.
import { IconChevron } from "../icons.js";
import BundleToggle from "../product-config/BundleToggle.vue";
import InfoTooltip from "../product-config/InfoTooltip.vue";
import ProfitInput from "../product-config/ProfitInput.vue";
import { defaultPricing } from "../product-config/product-photos.js";
import BundleLockChip from "./BundleLockChip.vue";
import ProductMiniThumb from "./ProductMiniThumb.vue";
import BundlePriceSettings from "./BundlePriceSettings.vue";
import BundleOptions from "./BundleOptions.vue";
import BundlePricingInsights from "./BundlePricingInsights.vue";

const ROWS = [
  { id: "req", label: "Team Required",
    tip: "Mandatory gear that rostered players must purchase to participate." },
  { id: "sup", label: "Team Supplied",
    tip: "Mandatory participation gear that has already been paid for collectively (e.g. through sign-up fees or fundraisers). Players pay $0 at checkout." },
];

export default {
  name: "WxBundleEditBody",
  components: { IconChevron, BundleToggle, InfoTooltip, ProfitInput, BundleLockChip, ProductMiniThumb, BundlePriceSettings, BundleOptions, BundlePricingInsights },
  props: {
    items: {}, store: {}, locked: {}, fundOn: {}, bundleType: {},
    bundleRequired: {}, bundleSupplied: {},
    onBundleRequired: Function, onBundleSupplied: Function,
    bundleProfit: {}, onBundleProfit: Function,
    bundleHidden: {}, onBundleHidden: Function,
    hideRetail: {}, onHideRetail: Function,
    freeShipping: {}, onFreeShipping: Function,
    itemPricings: {}, expandedId: {}, onToggleExpanded: Function,
    onUpdateItemPricing: Function,
  },
  data() {
    return { ROWS };
  },
  methods: {
    pricingOf(it) { return this.itemPricings[it.id] || defaultPricing(); },
    itemSetting(it) {
      return {
        "team-required": { label: "TEAM REQUIRED", color: "#e8590c" },
        "team-supplied": { label: "TEAM SUPPLIED", color: "#2944a8" },
        "fan-gear": { label: "FAN GEAR", color: "#1f7a44" },
      }[it.teamSetting] || { label: "TEAM REQUIRED", color: "#e8590c" };
    },
  },
};
</script>

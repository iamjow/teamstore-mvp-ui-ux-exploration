<template>
  <div :style="{ gridTemplateColumns: PRODUCTS_GRID }" class="wx-product-card-1"
    @mouseenter="$event.currentTarget.style.boxShadow = '0 4px 16px rgba(20,20,30,.06)'; $event.currentTarget.style.borderColor = '#dedee3';"
    @mouseleave="$event.currentTarget.style.boxShadow = 'none'; $event.currentTarget.style.borderColor = '#ececf0';">
    <!-- Checkbox -->
    <div class="wx-product-card-2">
      <span
        @click.stop="onCheck(!checked)"
        :style="{ borderRadius: '4px', border: `1.5px solid ${checked ? '#0e0e10' : '#c4c4ca'}`, background: checked ? '#0e0e10' : '#fff' }" class="wx-product-card-3">
        <IconCheck v-if="checked" :size="13" :style="{ color: '#fff', strokeWidth: 3 }" />
      </span>
    </div>

    <!-- ZONE 1 — Product: 56px thumbnail + name + setting pill -->
    <div class="wx-product-card-4">
      <div class="wx-product-card-5">
        <BundleThumbCollage v-if="isBundle" :items="bundleItems" :store="store" />
        <div v-else class="wx-product-card-6">
          <CatalogPhoto v-if="product.thumbnail" :photo="product.thumbnail.photo" :alt="product.thumbnail.alt" />
          <DefaultProductThumb v-else :store="store" :product="product" />
        </div>
      </div>
      <div class="wx-store-select-row-3">
        <div class="wx-product-card-7">
          {{ product.title || (isBundle ? "[bundle-name]" : "[product-name]") }}
        </div>
      </div>
    </div>

    <!-- ZONE 2 — design id (plain text) -->
    <div class="wx-product-card-8">
      <span class="wx-product-card-9">
        {{ isBundle ? `${bundleItems.length} Items` : (product.subtitle || "—") }}
      </span>
    </div>

    <!-- ZONE 3 — Product Setting (plain text) -->
    <div class="wx-product-card-8">
      <span class="wx-product-card-10">
        {{ settingLabel }}
      </span>
    </div>

    <!-- ZONE 4 — Teams -->
    <div class="wx-product-card-8">
      <TeamsCell :names="teamNames" :league-wide="leagueWide" />
    </div>

    <!-- ZONE 5 — Price (independent right-hand zone, set off by a full-height hairline) -->
    <div class="wx-product-card-11">
      <span :style="{ color: isTeamSupplied ? '#b0b0b6' : '#0e0e10' }" class="wx-product-card-12">
        {{ isTeamSupplied ? "Covered" : priceText("youth") }}
      </span>
      <span :style="{ color: isTeamSupplied ? '#b0b0b6' : '#0e0e10' }" class="wx-product-card-12">
        {{ isTeamSupplied ? "Covered" : priceText("adult") }}
      </span>
    </div>

    <!-- Kebab -->
    <div class="wx-product-card-13">
      <KebabMenu
        :status="product.status"
        :on-edit="onEdit"
        :on-unpublish="onUnpublish"
        :on-send-for-approval="onSendForApproval" />
    </div>
  </div>
</template>

<script>
// Vue conversion of ProductCard (workspace asset 20) — a row in the products
// list. `settingColor` is computed but unused in the original render — not
// carried.
import { IconCheck } from "../icons.js";
import CatalogPhoto from "../wizard/CatalogPhoto.vue";
import DefaultProductThumb from "../product-config/DefaultProductThumb.vue";
import { defaultPricing } from "../product-config/product-photos.js";
import { assignAllRosterIds, assignRosterLabel } from "../wizard/assign-helpers.js";
import { PRODUCTS_GRID } from "./products-shared.js";
import TeamsCell from "./TeamsCell.vue";
import KebabMenu from "./KebabMenu.vue";
import BundleThumbCollage from "./BundleThumbCollage.vue";

export default {
  name: "WxProductCard",
  components: { IconCheck, CatalogPhoto, DefaultProductThumb, TeamsCell, KebabMenu, BundleThumbCollage },
  props: { product: {}, checked: {}, onCheck: Function, onEdit: {}, onUnpublish: {}, onSendForApproval: {}, onRemove: {}, onPublish: {}, store: {} },
  data() {
    return { PRODUCTS_GRID };
  },
  computed: {
    settingLabel() {
      return {
        "team-required": "Team Required",
        "team-supplied": "Team Supplied",
        "fan-gear": "Fan Gear",
      }[this.product.teamSetting] || "Team Required";
    },
    isBundle() { return !!this.product.isBundle; },
    isTeamSupplied() { return this.product.teamSetting === "team-supplied"; },
    // Resolve bundle constituent items by id, falling back gracefully.
    bundleItems() {
      const allProducts = this.store?.products || [];
      return this.isBundle
        ? (this.product.bundleItemIds || []).map((id) => allProducts.find((p) => p.id === id)).filter(Boolean)
        : [];
    },
    // Teams / rosters — assigned team names for the teams column.
    leagueWide() {
      const rosterIds = this.product.rosters || [];
      const allRosters = assignAllRosterIds();
      return this.store?.storeType === "league" && (rosterIds.length === 0 || rosterIds.length >= allRosters.length);
    },
    teamNames() { return (this.product.rosters || []).map((id) => (assignRosterLabel(id) || {}).name).filter(Boolean); },
  },
  methods: {
    priceText(tier) {
      const dp = defaultPricing();
      const v = this.product.pricing?.[tier]?.retail ?? this.product[tier] ?? dp[tier]?.retail;
      return v != null && v !== "" ? `$${v}` : "—";
    },
  },
};
</script>

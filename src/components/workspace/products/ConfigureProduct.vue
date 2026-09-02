<template>
  <div>
    <div class="wx-configure-product-1">
      <!-- Top row: product name + actions -->
      <div class="wx-roster-home-1">
        <div class="wx-manage-store-workspace-4">
          <input v-if="editingName"
            ref="nameInput"
            :value="product.title || ''"
            placeholder="[product name]"
            @input="onProductChange && onProductChange({ ...product, title: $event.target.value })"
            @blur="editingName = false"
            @keydown="(e) => { if (e.key === 'Enter' || e.key === 'Escape') editingName = false; }"
            class="wx-configure-product-2" />
          <button v-else
            @click="editingName = true"
            title="Edit product name"
            class="wx-configure-product-3">
            <h2 class="wx-configure-product-4">
              {{ product.title || "[product name]" }}
            </h2>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b6b72" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="wx-top-sort-head-2">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
            </svg>
          </button>
          <div class="wx-general-info-26">
            {{ product.styleName || "Set-in Faux, Full button Jersey" }}
          </div>
          <div class="wx-roster-group-modal-12">
            <ProductStatusBadge :ready="sizesConfirmed" />
          </div>
          <div v-if="total > 1" class="wx-configure-product-5">
            ITEM {{ index + 1 }} OF {{ total }}
          </div>
        </div>

        <div class="wx-configure-product-6">
          <button
            @click="onDelete"
            class="wx-configure-product-7">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
            Delete Product
          </button>
          <button :data-tour="sizesConfirmed ? undefined : 'confirm-sizes'" @click="patch({ showSizesModal: true })" :style="{ background: sizesConfirmed ? '#1f9d55' : '#0e0e10' }" class="wx-configure-product-8">
            <IconCheck v-if="sizesConfirmed" :size="14" :style="{ strokeWidth: 3 }" />
            {{ sizesConfirmed ? "Application Sizes Confirmed" : "Confirm Application Sizes" }}
          </button>
        </div>
      </div>

      <!-- Made-to-order notice — restricted sources only (integrated fork
           skips it for Vault / catalog items) -->
      <div v-if="!INT || pteRestricted(product)" class="wx-configure-product-9">
        <span class="wx-configure-product-10"><IconAlert :size="15" /></span>
        <span class="wx-edit-product-modal-15"><strong class="wx-step1-basics-46">This item is made to order.</strong> Its design cannot be changed after it is added to the store, and no changes can be made after its first order.</span>
      </div>

      <!-- Main three-column row -->
      <div class="wx-configure-product-11">
        <!-- Image -->
        <div class="wx-configure-product-12">
          <div class="wx-configure-product-13">
            <CatalogPhoto v-if="product.thumbnail" :photo="product.thumbnail.photo" :alt="product.thumbnail.alt" />
            <DefaultProductThumb v-else :store="store" :product="product" />
          </div>
        </div>

        <!-- Product Options -->
        <div class="wx-configure-product-14">
          <div class="wx-configure-product-15">
            Product Options
          </div>
          <div class="wx-step1-basics-15">
            <div v-for="opt in OPTS" :key="opt.key" class="wx-configure-product-16">
              <BundleToggle :on="!!config[opt.key]" :on-change="(v) => patch(
                v
                  ? { optRequired: opt.key === 'optRequired', optSupplied: opt.key === 'optSupplied', storeCategory: 'Team Gear', storeSubcategory: '', catError: false }
                  : { [opt.key]: false, storeCategory: '', storeSubcategory: '' }
              )" />
              <span class="wx-toggle-3">{{ opt.label }}</span>
              <InfoTooltip :title="opt.tipTitle" :body="opt.tipBody" />
            </div>
            <div class="wx-configure-product-17">
              <div v-if="teamGearOn" class="wx-configure-product-18">Team Gear<span class="wx-configure-product-19"><IconLock :size="12" /></span></div>
              <select v-else @change="patch({ storeCategory: $event.target.value, storeSubcategory: '', catError: false })" :style="{ border: '1px solid ' + (config.catError ? '#e1251b' : '#d4d4d8'), borderRadius: '6px' }" class="wx-configure-product-20">
                <option value="" :selected="(config.storeCategory || '') === ''">Select a category *</option>
                <option v-for="c in prodCats" :key="c.id" :value="c.name" :selected="c.name === (config.storeCategory || '')">{{ c.name }}</option>
              </select>
              <select @change="patch({ storeSubcategory: $event.target.value })" :disabled="catSubs.length === 0" class="wx-configure-product-21">
                <option value="" :selected="(config.storeSubcategory || '') === ''">{{ catSubs.length === 0 ? "No subcategories" : "No subcategory" }}</option>
                <option v-for="s in catSubs" :key="s" :value="s" :selected="s === (config.storeSubcategory || '')">{{ s }}</option>
              </select>
              <div v-if="config.catError" class="wx-configure-product-22">Category is required — items no longer default to Fan Gear.</div>
              <RosterAssignField v-if="store?.storeType === 'league'" variant="dropdown" direction="down" :value="config.rosters || []" :on-change="(ids) => patch({ rosters: ids })" accent="#e1251b" :min-one="teamGearOn" />
            </div>
          </div>
          <div class="wx-configure-product-23">
            <button class="wx-configure-product-24">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M4 14L14 4l3 3-10 10H4z" fill="#3acc7a" />
                <path d="M14 4l3 3 3-3-3-3z" fill="#e1251b" />
                <path d="M17 7l3-3" stroke="#2563eb" stroke-width="1.5" />
              </svg>
              Customize
            </button>
          </div>
        </div>

        <!-- Price Settings -->
        <div class="wx-configure-product-25">
          <div class="wx-configure-product-15">
            Price Settings
          </div>
          <div v-for="(size, i) in ['youth', 'adult']" :key="size" :style="{
            paddingTop: i > 0 ? '18px' : '0',
            borderTop: i > 0 ? '1px solid #ececf0' : '0',
            marginTop: i > 0 ? '18px' : '0'
          }">
            <div :style="{ gridTemplateColumns: priceGridCols }" class="wx-configure-product-26">
              <div>SIZE</div>
              <div>BASE COST</div>
              <div>DEALER PROFIT</div>
              <div>TEAM PROFIT</div>
              <div v-if="fundOn">FUNDRAISING</div>
              <div>RETAIL</div>
            </div>
            <div :style="{ gridTemplateColumns: priceGridCols }" class="wx-configure-product-27">
              <div class="wx-general-info-44">{{ size.toUpperCase() }}</div>
              <div class="wx-cross-store-pending-18">${{ pricing[size].base }}</div>
              <ProfitInput
                :unit="pricing[size].dealerUnit"
                :value="pricing[size].dealer"
                :on-unit="(u) => updatePricing(size, 'dealerUnit', u)"
                :on-value="(v) => updatePricing(size, 'dealer', v)" />
              <ProfitInput
                :unit="pricing[size].teamUnit"
                :value="pricing[size].team"
                :on-unit="(u) => updatePricing(size, 'teamUnit', u)"
                :on-value="(v) => updatePricing(size, 'team', v)" />
              <ProfitInput v-if="fundOn"
                :unit="pricing[size].fundUnit || '$'"
                :value="pricing[size].fund ?? '0.00'"
                :on-unit="(u) => updatePricing(size, 'fundUnit', u)"
                :on-value="(v) => updatePricing(size, 'fund', v)" />
              <div class="wx-general-info-44">${{ pricing[size].retail }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sizes confirmation modal -->
    <ConfirmSizesModal
      :open="showSizesModal"
      :product="product"
      :store="store"
      :rows="applicationSizes"
      :on-change="(v) => patch({ applicationSizes: v })"
      :on-close="() => patch({ showSizesModal: false })"
      :on-confirm="() => patch({ sizesConfirmed: true, showSizesModal: false })" />
  </div>
</template>

<script>
// Vue conversion of ConfigureProduct (workspace asset 20) — configure a
// pending product (the "pre-add" page). Fully controlled — parent owns config
// so multiple items can be configured in parallel. React-element
// `product.thumbnail` arrives as a plain {photo, alt} descriptor and renders
// CatalogPhoto here (element-prop → descriptor convention).
import { IconCheck, IconAlert, IconLock } from "../icons.js";
import { INTEGRATION } from "../integration.js";
import { pteRestricted } from "./pte-shared.js";
import ProductStatusBadge from "./ProductStatusBadge.vue";
import CatalogPhoto from "../wizard/CatalogPhoto.vue";
import RosterAssignField from "../wizard/RosterAssignField.vue";
import DefaultProductThumb from "../product-config/DefaultProductThumb.vue";
import BundleToggle from "../product-config/BundleToggle.vue";
import InfoTooltip from "../product-config/InfoTooltip.vue";
import ProfitInput from "../product-config/ProfitInput.vue";
import ConfirmSizesModal from "../product-config/ConfirmSizesModal.vue";

const OPTS = [
  { key: "optRequired", label: "Team Required", tipTitle: "Team Required", tipBody: "Mandatory gear that rostered players must purchase to participate (e.g., home/away uniforms, warm-ups). The player is responsible for covering the full cost of these items at checkout." },
  { key: "optSupplied", label: "Team Supplied", tipTitle: "Team Supplied", tipBody: "Mandatory participation gear that has already been paid for collectively (e.g., through team sign-up fees or fundraisers). Players must still select their sizes, but they will pay $0 for these items at checkout." },
];

export default {
  name: "WxConfigureProduct",
  components: { IconCheck, IconAlert, IconLock, ProductStatusBadge, CatalogPhoto, RosterAssignField, DefaultProductThumb, BundleToggle, InfoTooltip, ProfitInput, ConfirmSizesModal },
  props: { product: {}, store: {}, config: {}, onConfigChange: Function, onProductChange: {}, onDelete: Function, index: {}, total: {} },
  data() {
    return { editingName: false, OPTS, INT: INTEGRATION.on };
  },
  computed: {
    teamSetting() { return this.config.teamSetting; },
    pricing() { return this.config.pricing; },
    sizesConfirmed() { return this.config.sizesConfirmed; },
    showSizesModal() { return this.config.showSizesModal; },
    applicationSizes() { return this.config.applicationSizes; },
    fundOn() { return this.store?.fundraisingEnabled !== false; },
    priceGridCols() { return this.fundOn ? "60px 80px 1fr 1fr 1fr 80px" : "60px 80px 1fr 1fr 80px"; },
    // A product is Team Required OR Team Supplied — never both. Toggling
    // on locks Category to Team Gear; both off clears it (selection required).
    teamGearOn() { return !!(this.config.optRequired || this.config.optSupplied); },
    prodCats() { return typeof window === "undefined" ? [] : (window.__prodCats || []); },
    catSubs() { return ((this.prodCats.find((c) => c.name === (this.teamGearOn ? "Team Gear" : this.config.storeCategory))) || {}).subs || []; },
  },
  watch: {
    editingName(v) {
      if (v) this.$nextTick(() => {
        if (this.$refs.nameInput) { this.$refs.nameInput.focus(); this.$refs.nameInput.select(); }
      });
    },
  },
  methods: {
    pteRestricted,
    patch(p) { this.onConfigChange({ ...this.config, ...p }); },
    updatePricing(size, field, value) {
      const pricing = this.pricing;
      const next = { ...pricing, [size]: { ...pricing[size], [field]: value } };
      const baseNum = parseFloat(next[size].base) || 0;
      const dealerNum = parseFloat(next[size].dealer) || 0;
      const teamNum = parseFloat(next[size].team) || 0;
      const fundNum = parseFloat(next[size].fund) || 0;
      const dealerAmt = next[size].dealerUnit === "$" ? dealerNum : baseNum * dealerNum / 100;
      const teamAmt = next[size].teamUnit === "$" ? teamNum : baseNum * teamNum / 100;
      const fundAmt = next[size].fundUnit === "$" ? fundNum : baseNum * fundNum / 100;
      next[size].retail = (baseNum + dealerAmt + teamAmt + fundAmt).toFixed(2);
      this.patch({ pricing: next });
    },
  },
};
</script>

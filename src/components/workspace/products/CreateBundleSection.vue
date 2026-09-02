<template>
  <div class="wx-products-tab-1">
    <div class="wx-configure-product-1">
      <!-- Header -->
      <div class="wx-roster-home-1">
        <div class="wx-edit-shipping-tax-modal-2">
          <div class="wx-create-bundle-section-1">
            <BundleStackIcon :size="22" />
          </div>
          <div>
            <h2 class="wx-create-bundle-section-2">
              Create Bundle
            </h2>
            <div class="wx-general-info-17">
              Add products to create a team bundle
            </div>
          </div>
        </div>

        <div class="wx-configure-product-6">
          <button @click="onCancel" class="wx-confirm-sizes-modal-22">Cancel</button>
          <button
            @click="handleCreate"
            :disabled="!canCreate"
            :title="!canCreate ? 'Pick a bundle type, name the bundle, set a distinction or category, and add at least 2 products' : ''"
            :style="{ background: canCreate ? '#0e0e10' : '#ececf0', color: canCreate ? '#fff' : '#9a9aa1', cursor: canCreate ? 'pointer' : 'not-allowed' }" class="wx-create-bundle-section-3">Create Bundle</button>
        </div>
      </div>

      <!-- Bundle Type — set once, immutable after creation -->
      <div class="wx-step1-basics-27">
        <div class="wx-create-bundle-section-4">Bundle Type</div>
        <div class="wx-create-bundle-section-5">Set once — the type can’t be changed after the bundle is created.</div>
        <div class="wx-general-info-34">
          <button v-for="t in BTYPES" :key="t.id" type="button" @click="btype = t.id" :style="{ background: btype === t.id ? '#fafafb' : '#fff', border: `1.5px solid ${btype === t.id ? '#0e0e10' : '#ececf0'}`, borderRadius: '8px' }" class="wx-create-bundle-section-6">
            <span :style="{ borderRadius: '50%', border: `1.5px solid ${btype === t.id ? '#0e0e10' : '#c4c4ca'}` }" class="wx-create-bundle-section-7"><span v-if="btype === t.id" class="wx-create-bundle-section-8" /></span>
            <span><span class="wx-mgr-radio-4">{{ t.label }}</span><span class="wx-create-bundle-section-9">{{ t.desc }}</span></span>
          </button>
        </div>
      </div>

      <!-- Bundle Name + setting checkboxes -->
      <div class="wx-step1-basics-27">
        <div class="wx-step1-basics-8">
          Bundle Name
        </div>
        <div class="wx-feature-gate-7">
          <input
            :value="name"
            @input="name = $event.target.value"
            placeholder="Name this bundle"
            class="wx-create-bundle-section-10" />
          <div class="wx-create-bundle-section-11">
            <label v-for="opt in SETTING_OPTS" :key="opt.id" class="wx-create-bundle-section-12">
              <span
                @click="setting = setting === opt.id ? null : opt.id"
                :style="{ borderRadius: '4px', border: `1.5px solid ${setting === opt.id ? '#0e0e10' : '#9a9aa1'}`, background: setting === opt.id ? '#0e0e10' : '#fff' }" class="wx-create-bundle-section-13">
                <IconCheck v-if="setting === opt.id" :size="12" :style="{ color: '#fff', strokeWidth: 3 }" />
              </span>
              <span class="wx-toggle-3">{{ opt.label }}</span>
            </label>
          </div>
        </div>
        <div v-if="setting == null" class="wx-create-bundle-section-14">
          <select @change="cat = $event.target.value" :style="{ border: '1px solid ' + (cat ? '#d4d4d8' : '#e1251b'), borderRadius: '6px' }" class="wx-create-bundle-section-15">
            <option value="" :selected="cat === ''">Select a category *</option>
            <option v-for="c in prodCats" :key="c.id" :value="c.name" :selected="c.name === cat">{{ c.name }}</option>
          </select>
          <span class="wx-store-select-row-5">Non-team bundles need a category; Team Required / Team Supplied bundles are categorized as Team Gear automatically.</span>
        </div>
        <div v-if="setting != null" class="wx-create-bundle-section-16">Categorized as <strong class="wx-step1-basics-46">Team Gear</strong> automatically.</div>
      </div>

      <!-- MOQ warning — choice bundles splitting made-to-order demand -->
      <div v-if="btype === 'choice' && selectedProducts.length > 0 && selectedProducts.some((p) => pteRestricted(p))" class="wx-create-bundle-section-17">
        <span class="wx-configure-product-10"><IconAlert :size="15" /></span>
        <span class="wx-edit-product-modal-15">Splitting a required purchase across options may prevent individual options from reaching minimum order quantity.</span>
      </div>

      <!-- Selected products row (only when items selected) -->
      <div v-if="selectedIds.length > 0" class="wx-step1-basics-27">
        <div class="wx-create-bundle-section-18">
          <span class="wx-step-basic-6">
            Selected Products
          </span>
          <span class="wx-cross-store-pending-18">
            ({{ selectedIds.length }})
          </span>
        </div>
        <div class="wx-create-bundle-section-19">
          <SelectedChip v-for="p in selectedProducts"
            :key="p.id"
            :product="p"
            :store="store"
            :on-remove="() => removeProduct(p.id)" />
        </div>
      </div>

      <!-- Add Products -->
      <div class="wx-create-bundle-section-20">
        Add Products
      </div>
      <div class="wx-my-logos-modal-12">
        <span class="wx-create-bundle-section-21">
          <IconSearch :size="16" />
        </span>
        <input
          :value="search"
          @input="search = $event.target.value"
          placeholder="Find products"
          class="wx-create-bundle-section-22" />
      </div>

      <div v-if="visibleQuick.length === 0" class="wx-create-bundle-section-23">
        {{ draftProducts.length === 0
          ? "Add draft products to your store before bundling."
          : "No products match your search." }}
      </div>
      <div v-else class="wx-create-bundle-section-24">
        <PickerCard v-for="p in visibleQuick"
          :key="p.id"
          :product="p"
          :store="store"
          :selected="selectedIds.includes(p.id)"
          :disabled="selectedIds.includes(p.id)"
          :on-add="() => addProduct(p.id)" />
      </div>

      <button v-if="availableAll.length > 0"
        @click="showModal = true"
        class="wx-create-bundle-section-25">
        See All Products <IconChevronRight :size="14" />
      </button>

      <div class="wx-create-bundle-section-26">
        <BundlePriceSettings
          :items="selectedProducts"
          :pricings="null"
          :profit="bundleProfit"
          :on-change="updateBundleProfit"
          :bundle-type="btype || 'all'"
          :supplied="setting === 'team-supplied'"
          :fund-on="fundOn"
          :locked="false" />
        <BundleOptions
          :hidden="hiddenFlag"
          :on-hidden="(v) => (hiddenFlag = v)"
          :hide-retail="hideRetail"
          :on-hide-retail="(v) => (hideRetail = v)"
          :free-shipping="freeShipping"
          :on-free-shipping="(v) => (freeShipping = v)"
          :locked="false" />
        <BundlePricingInsights
          :items="selectedProducts"
          :pricings="null"
          :profit="bundleProfit"
          :bundle-type="btype || 'all'"
          :supplied="setting === 'team-supplied'"
          :free-shipping="freeShipping"
          :fund-on="fundOn" />
      </div>
    </div>

    <SelectProductsModal
      :open="showModal"
      :store="store"
      :products="draftProducts"
      :initial-selected-ids="selectedIds"
      :on-close="() => (showModal = false)"
      :on-confirm="(ids) => { selectedIds = ids; showModal = false; }" />
  </div>
</template>

<script>
// Vue conversion of CreateBundleSection (workspace asset 21) — inline card in
// the Products tab for building a bundle: type (immutable), name, TR/TS
// distinction or category, member picker, pricing + options + insights.
import { IconCheck, IconAlert, IconSearch, IconChevronRight } from "../icons.js";
import { pteRestricted } from "./pte-shared.js";
import { defaultBundleProfit } from "./bundle-shared.js";
import BundleStackIcon from "./BundleStackIcon.vue";
import SelectedChip from "./SelectedChip.vue";
import PickerCard from "./PickerCard.vue";
import BundlePriceSettings from "./BundlePriceSettings.vue";
import BundleOptions from "./BundleOptions.vue";
import BundlePricingInsights from "./BundlePricingInsights.vue";
import SelectProductsModal from "./SelectProductsModal.vue";

const BTYPES = [
  { id: "all", label: "All-Items Bundle", desc: "Shoppers buy every item in the bundle at one combined price." },
  { id: "choice", label: "Choice Bundle", desc: "Shoppers must pick exactly one item — e.g. required pants: full-length or cuffed." },
];
const SETTING_OPTS = [
  { id: "team-required", label: "Team Required" },
  { id: "team-supplied", label: "Team Supplied" },
];

export default {
  name: "WxCreateBundleSection",
  components: { IconCheck, IconAlert, IconSearch, IconChevronRight, BundleStackIcon, SelectedChip, PickerCard, BundlePriceSettings, BundleOptions, BundlePricingInsights, SelectProductsModal },
  props: { store: {}, draftProducts: {}, onCancel: Function, onCreate: Function },
  data() {
    return {
      name: "",
      btype: null, // "all" | "choice" — immutable after creation
      setting: null, // "team-required" | "team-supplied" | null
      cat: "",
      selectedIds: [],
      search: "",
      showModal: false,
      bundleProfit: defaultBundleProfit(),
      hiddenFlag: false,
      hideRetail: false,
      freeShipping: false,
      BTYPES, SETTING_OPTS,
    };
  },
  computed: {
    fundOn() { return this.store?.fundraisingEnabled !== false; },
    selectedProducts() {
      return this.selectedIds
        .map((id) => this.draftProducts.find((p) => p.id === id))
        .filter(Boolean);
    },
    // Available products = drafts NOT already selected, filtered by search.
    availableAll() {
      const q = this.search.trim().toLowerCase();
      return this.draftProducts.filter((p) => !q || (p.title || "").toLowerCase().includes(q));
    },
    // First 8 shown in the inline grid (selected products are shown disabled / faded
    // so users get a sense of "what's in vs. what's available" at a glance).
    visibleQuick() { return this.availableAll.slice(0, 8); },
    canCreate() { return this.name.trim().length > 0 && this.selectedIds.length >= 2 && !!this.btype && (this.setting != null || this.cat !== ""); },
    prodCats() { return typeof window === "undefined" ? [] : (window.__prodCats || []); },
  },
  methods: {
    pteRestricted,
    updateBundleProfit(field, value) { this.bundleProfit = { ...this.bundleProfit, [field]: value }; },
    addProduct(id) { if (!this.selectedIds.includes(id)) this.selectedIds = [...this.selectedIds, id]; },
    removeProduct(id) { this.selectedIds = this.selectedIds.filter((x) => x !== id); },
    handleCreate() {
      if (!this.canCreate) return;
      this.onCreate({
        name: this.name.trim(),
        teamSetting: this.setting,
        bundleType: this.btype,
        category: this.setting ? "Team Gear" : this.cat,
        productIds: this.selectedIds,
        bundleProfit: this.bundleProfit,
        hidden: this.hiddenFlag,
        hideRetail: this.hideRetail,
        freeShipping: this.freeShipping,
      });
    },
  },
};
</script>

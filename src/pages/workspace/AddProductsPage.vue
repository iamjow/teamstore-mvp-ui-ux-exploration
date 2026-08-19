<template>
  <div class="wx-add-products-page-4">
    <!-- Header context -->
    <div class="wx-step1-basics-27">
      <h2 class="wx-add-products-page-5">Add Products</h2>
      <p class="wx-add-products-page-6">
        Pull products from your saved designs and carts, or customize a new one. Each item confirms its application sizes before it's added to the store.
      </p>
      <div v-if="customizer" class="wx-add-products-page-7">
        <span class="wx-add-products-page-8">Source</span>
        <img v-if="customizer.logoBlack || customizer.logoInk" :src="customizer.logoBlack || customizer.logoInk" :alt="customizer.name" class="wx-add-products-page-9">
        <span v-else class="wx-add-products-page-10">{{ customizer.wordmark || customizer.name }}</span>
        <button @click="(onChangeCustomizer || onCancel)()" title="Change customizer" class="wx-add-products-page-11">Change</button>
      </div>
    </div>

    <WizardPanel label="Product catalog" :hint="`${inStoreCount} product${inStoreCount === 1 ? '' : 's'} in store`">
      <!-- Segmented sub-tab controller -->
      <div class="wx-step3-products-2">
        <button v-for="t in TABS" :key="t.k" type="button" @click="subtab = t.k" :style="{ background: subtab === t.k ? '#fff' : 'transparent', color: subtab === t.k ? '#0e0e10' : '#6b6b72', boxShadow: subtab === t.k ? '0 1px 3px rgba(20,20,30,.12)' : 'none' }" class="wx-step3-products-3">{{ t.l }}<span v-if="t.isNew" class="wx-step3-products-4">NEW</span></button>
      </div>

      <div v-if="subtab === 'designs'" class="wx-add-products-page-12">
        <SavedAssetCard v-for="d in WIZARD_SAVED_DESIGNS" :key="d.id" kind="design" accent="#e1251b"
          :title="d.title" :subtitle="d.block || `${d.sport} · ${d.category}`" :photo="d.photo"
          :committed="committedIds.has(d.id)" :on-add="() => addDesign(d)"
          :on-edit="() => {}" :on-remove="() => {}" />
      </div>
      <div v-if="subtab === 'carts'" class="wx-add-products-page-12">
        <SavedAssetCard v-for="c in WIZARD_SAVED_CARTS" :key="c.id" kind="cart" accent="#e1251b"
          :title="c.name" :subtitle="`${c.items.length} items · $${c.total.toFixed(2)}`" :items="c.items"
          :committed="committedIds.has(c.id)" :on-add="() => addCart(c)"
          :on-edit="() => {}" :on-remove="() => {}" />
      </div>
      <div v-if="subtab === 'custom'" class="wx-add-products-page-12">
        <template v-if="customStaged.length > 0">
          <SavedAssetCard v-for="p in customStaged" :key="p.id" kind="design" accent="#e1251b"
            :title="p.title" :subtitle="p.style || 'Custom product'" :photo="p.photo"
            :committed="true" :on-add="() => {}" :on-edit="() => {}" :on-remove="() => {}" />
        </template>
        <div
          @click="openCustomizer"
          class="wx-add-products-page-1"
          @mouseenter="(e) => { e.currentTarget.style.borderColor = '#0e0e10'; e.currentTarget.style.background = '#f1f1f3'; }"
          @mouseleave="(e) => { e.currentTarget.style.borderColor = '#b4b4bb'; e.currentTarget.style.background = '#fafafa'; }">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="18.5" stroke="#0e0e10" stroke-width="1.5" />
            <path d="M20 11v18M11 20h18" stroke="#0e0e10" stroke-width="2" stroke-linecap="round" />
          </svg>
          <span class="wx-add-products-page-2">Customize New Product</span>
          <span class="wx-add-products-page-3">Build a product from scratch in the customizer.</span>
        </div>
      </div>
    </WizardPanel>

    <!-- Per-item application-size confirmation -->
    <ConfirmSizesModal
      v-if="cfgItems"
      :open="!!cfgItems"
      :product="cfgItems[cfgActive]"
      :store="store"
      :rows="cfgState[cfgActive].applicationSizes"
      :on-change="updateActiveRows"
      :product-config="cfgState[cfgActive]"
      :on-config-change="updateActiveConfig"
      :items="cfgItems"
      :active-index="cfgActive"
      :on-active-index-change="(i) => (cfgActive = i)"
      :confirm-label="cfgItems.length > 1 ? `Add ${cfgItems.length} Products to Store` : 'Add to Store'"
      :allow-roster-assign="true"
      :on-close="() => (cfgItems = null)"
      :on-confirm="confirmConfig" />

    <!-- Customize New Product — XL 4-step workflow modal -->
    <Modal :open="customizerOpen" :on-close="() => (customizerOpen = false)" width="min(1280px, 92vw)">
      <div class="wx-step3-products-11">
        <div class="wx-step3-products-12">
          <h3 class="wx-edit-product-modal-3">Customize New Product</h3>
          <button @click="customizerOpen = false" class="wx-step3-products-13">
            <IconX :size="20" />
          </button>
        </div>
        <div class="wx-step3-products-14">
          <CustSportPickerStep v-if="custWizStep === 0"
            :store-sport="(store.sports && store.sports[0]) || 'Basketball'"
            :on-pick="(item) => { custSport = item; custWizStep = 1; }" />
          <CustProductPickerStep v-if="custWizStep === 1" :sport="custSport" :on-back="() => (custWizStep = 0)"
            :on-pick="(product) => { custProduct = product; custWizStep = 2; }" />
          <CustBuilderStep v-if="custWizStep === 2" :sport="custSport" :product="custProduct"
            :on-back="() => (custWizStep = 1)" :on-add-to-store="() => (custWizStep = 3)" />
          <CustReviewStep v-if="custWizStep === 3" :sport="custSport" :product="custProduct"
            :on-back="() => (custWizStep = 2)" :on-cancel="() => (customizerOpen = false)"
            :on-add-to-store="(finalProduct) => { stageItems([finalProduct]); customizerOpen = false; toast = 'Added 1 custom product'; }" />
        </div>
      </div>
    </Modal>

    <!-- Sticky footer control ribbon -->
    <FloatingActionBar>
      <template #leftChildren>
        <button type="button" @click="onCancel" class="wx-add-products-page-13"
          @mouseenter="(e) => { e.currentTarget.style.borderColor = '#0e0e10'; e.currentTarget.style.background = '#f7f7f8'; }"
          @mouseleave="(e) => { e.currentTarget.style.borderColor = '#d4d4d8'; e.currentTarget.style.background = '#fff'; }">
          Cancel
        </button>
      </template>
      <button type="button" :disabled="staged.length === 0" @click="onCommit(staged)" :style="{ background: staged.length === 0 ? '#e4e4e7' : '#0e0e10', color: staged.length === 0 ? '#a1a1aa' : '#fff', cursor: staged.length === 0 ? 'not-allowed' : 'pointer' }" class="wx-add-products-page-14">
        Confirm Selection{{ staged.length > 0 ? ` (${staged.length})` : "" }}
      </button>
    </FloatingActionBar>

    <Toast :message="toast" :on-done="() => (toast = null)" />
  </div>
</template>

<script>
// Vue conversion of AddProductsPage (workspace asset 19) — the centralized
// Add Products repository page (mirrors Step 2 of the store-creation wizard).
// The inline dashedAddCard element is expanded per call site.
import { WIZARD_SAVED_DESIGNS, WIZARD_SAVED_CARTS } from "../../components/workspace/wizard/wizard-shared.js";
import { defaultPricing } from "../../components/workspace/product-config/product-photos.js";
import { defaultApplicationSizes } from "../../components/workspace/product-config/application-sizes.js";
import { IconX } from "../../components/workspace/icons.js";
import WizardPanel from "../../components/workspace/wizard/WizardPanel.vue";
import SavedAssetCard from "../../components/workspace/wizard/SavedAssetCard.vue";
import ConfirmSizesModal from "../../components/workspace/product-config/ConfirmSizesModal.vue";
import Modal from "../../components/workspace/Modal.vue";
import Toast from "../../components/workspace/Toast.vue";
import FloatingActionBar from "../../components/workspace/dashboard/FloatingActionBar.vue";
import CustSportPickerStep from "../../components/workspace/customizer/CustSportPickerStep.vue";
import CustProductPickerStep from "../../components/workspace/customizer/CustProductPickerStep.vue";
import CustBuilderStep from "../../components/workspace/customizer/CustBuilderStep.vue";
import CustReviewStep from "../../components/workspace/customizer/CustReviewStep.vue";

export default {
  name: "WxAddProductsPage",
  components: {
    IconX, WizardPanel, SavedAssetCard, ConfirmSizesModal, Modal, Toast, FloatingActionBar,
    CustSportPickerStep, CustProductPickerStep, CustBuilderStep, CustReviewStep,
  },
  props: { store: {}, onCancel: Function, onCommit: Function, customizer: {}, onChangeCustomizer: Function },
  data() {
    return {
      subtab: "designs",
      staged: [],            // items added this session
      cfgItems: null,        // items being size-confirmed
      cfgState: [],          // parallel per-item config
      cfgActive: 0,
      toast: null,
      // Customize New Product — XL 4-step workflow (sport → product → builder → review)
      customizerOpen: false,
      custWizStep: 0,
      custSport: null,
      custProduct: null,
      WIZARD_SAVED_DESIGNS, WIZARD_SAVED_CARTS,
      TABS: [
        { k: "designs", l: "Saved Designs" },
        { k: "carts", l: "Saved Carts" },
        { k: "custom", l: "Customize" },
      ],
    };
  },
  computed: {
    committedIds() {
      return new Set(this.staged.map((s) => s.srcId).filter(Boolean));
    },
    customStaged() {
      return this.staged.filter((s) => !s.srcId);
    },
    inStoreCount() {
      return (this.store.products || []).length + this.staged.length;
    },
  },
  methods: {
    beginAdd(items) {
      this.cfgItems = items;
      this.cfgState = items.map(() => ({
        applicationSizes: defaultApplicationSizes(),
        teamSetting: "team-required",
        pricing: defaultPricing(),
        sizesConfirmed: false,
      }));
      this.cfgActive = 0;
    },
    updateActiveConfig(next) {
      this.cfgState = this.cfgState.map((c, i) => i === this.cfgActive ? next : c);
    },
    updateActiveRows(rows) {
      this.cfgState = this.cfgState.map((c, i) => i === this.cfgActive ? { ...c, applicationSizes: rows } : c);
    },
    stageItems(arr) {
      const existing = new Set(this.staged.map((c) => c.id));
      this.staged = [...this.staged, ...arr.filter((s) => !existing.has(s.id))];
    },
    confirmConfig() {
      if (!this.cfgItems) return;
      const stamped = this.cfgItems.map((it, i) => {
        const cfg = this.cfgState[i];
        return {
          ...it,
          teamSetting: cfg.teamSetting,
          applicationSizes: cfg.applicationSizes,
          pricing: cfg.pricing,
          adult: cfg.pricing.adult.retail,
          youth: cfg.pricing.youth.retail,
          sizesConfirmed: true,
        };
      });
      this.stageItems(stamped);
      this.cfgItems = null;
      this.toast = stamped.length > 1 ? `Added ${stamped.length} products` : `Added "${stamped[0].title}"`;
    },
    addDesign(d) {
      this.beginAdd([{ id: `wd-${d.id}`, srcId: d.id, title: d.title, style: `${d.sport} · ${d.category}`, photo: d.photo, adult: d.adult, youth: d.youth, teamProfit: d.teamProfit }]);
    },
    addCart(c) {
      this.beginAdd(c.items.map((it) => ({ id: `wc-${it.id}`, srcId: c.id, title: it.title, style: "From " + c.name, photo: it.photo, adult: it.adult, youth: it.youth, teamProfit: it.teamProfit })));
    },
    openCustomizer() {
      this.customizerOpen = true; this.custWizStep = 0; this.custSport = null; this.custProduct = null;
    },
  },
};
</script>

<template>
  <Modal :open="open" :on-close="onClose" :width="wide ? 940 : 560">
    <div class="wx-select-application-size-modal-1">
      <!-- Header -->
      <div class="wx-empty-state-2">
        <h2 class="wx-bulk-pricing-modal-1">Bulk Pricing</h2>
        <button @click="onClose" aria-label="Close" class="wx-launch-success-modal-2">
          <IconX :size="22" :style="{ strokeWidth: 2 }" />
        </button>
      </div>

      <!-- Toggles -->
      <div class="wx-bulk-pricing-modal-2">
        <div class="wx-feature-gate-7">
          <BundleToggle :on="mode === 'all'" :on-change="() => setModeExclusive('all')" />
          <span class="wx-bulk-pricing-modal-3">Apply pricing to all products</span>
          <BulkInfoDot :text="INT ? 'Sets the entered Dealer and Team profit on every eligible product — items with orders are locked and excluded. Vault items are always eligible.' : 'Sets the entered Dealer and Team profit on every eligible product — items with orders are locked and excluded.'" />
        </div>
        <div class="wx-feature-gate-7">
          <BundleToggle :on="mode === 'selected'" :on-change="() => setModeExclusive('selected')" />
          <span class="wx-bulk-pricing-modal-3">Apply pricing to selected products</span>
          <BulkInfoDot text="Choose specific products to re-price below. Locked items (with orders) can't be selected." />
        </div>
        <div v-if="lockedCount > 0" class="wx-bulk-pricing-modal-4">
          <IconLock :size="13" />
          {{ lockedCount }} product{{ lockedCount === 1 ? "" : "s" }} with orders {{ lockedCount === 1 ? "is" : "are" }} locked and excluded from bulk pricing.
        </div>
      </div>

      <!-- Profit fields -->
      <div class="wx-bulk-pricing-modal-2">
        <BulkProfitField placeholder="Dealer Profit" :value="dealer" :on-change="(v) => (dealer = v)" />
        <BulkProfitField placeholder="Team Profit" :value="team" :on-change="(v) => (team = v)" />
      </div>

      <!-- Selected-products picker (only in "selected" mode) -->
      <div v-if="mode === 'selected'" class="wx-bulk-pricing-modal-5">
        <div v-if="selectedProducts.length > 0" class="wx-step1-basics-27">
          <div class="wx-bulk-pricing-modal-6">
            Selected Products <span class="wx-bulk-pricing-modal-7">({{ selectedProducts.length }})</span>
          </div>
          <div class="wx-create-bundle-section-19">
            <SelectedChip v-for="p in selectedProducts" :key="p.id" :product="p" :store="store" :on-remove="() => removeProduct(p.id)" />
          </div>
        </div>

        <div class="wx-bulk-pricing-modal-6">Add Products</div>
        <div class="wx-my-logos-modal-12">
          <span class="wx-create-bundle-section-21">
            <IconSearch :size="16" />
          </span>
          <input
            :value="search"
            @input="search = $event.target.value"
            placeholder="Find products"
            class="wx-bulk-pricing-modal-8" />
        </div>

        <div v-if="visibleQuick.length === 0" class="wx-create-bundle-section-23">
          {{ pool.length === 0 ? "Add draft products before bulk pricing." : "No products match your search." }}
        </div>
        <div v-else class="wx-create-bundle-section-24">
          <PickerCard v-for="p in visibleQuick"
            :key="p.id"
            :product="p"
            :store="store"
            :selected="selectedIds.includes(p.id)"
            :disabled="selectedIds.includes(p.id) || pteLockState(p, store) === 'full'"
            :lock-note="pteLockState(p, store) === 'full' ? PTE_LOCK_TIPS.full : null"
            :on-add="() => addProduct(p.id)" />
        </div>

        <button v-if="availableAll.length > QUICK" @click="showPicker = true" class="wx-create-bundle-section-25">
          See All Products <IconChevronRight :size="14" />
        </button>
      </div>

      <!-- Set Pricing -->
      <button @click="handleApply" :disabled="!canApply" :style="{ background: canApply ? '#0e0e10' : '#cfcfd4', cursor: canApply ? 'pointer' : 'not-allowed' }" class="wx-bulk-pricing-modal-9">
        Set Pricing{{ mode === "selected" && selectedIds.length > 0 ? ` (${selectedIds.length})` : "" }}
      </button>
    </div>

    <SelectProductsModal
      :open="showPicker"
      :store="store"
      :products="eligible"
      :initial-selected-ids="selectedIds"
      :on-close="() => (showPicker = false)"
      :on-confirm="(ids) => { selectedIds = ids; showPicker = false; }" />
  </Modal>
</template>

<script>
// Vue conversion of BulkPricingModal (workspace asset 21) — eligibility: zero
// non-cancelled orders. Two mutually-exclusive modes: "all" applies the
// entered Dealer/Team profit to every draft product; "selected" reveals a
// product picker. onApply(targetIds, { dealer, team }).
import Modal from "../Modal.vue";
import { IconX, IconLock, IconSearch, IconChevronRight } from "../icons.js";
import BundleToggle from "../product-config/BundleToggle.vue";
import { pteLockState, PTE_LOCK_TIPS } from "./pte-shared.js";
import BulkInfoDot from "./BulkInfoDot.vue";
import BulkProfitField from "./BulkProfitField.vue";
import SelectedChip from "./SelectedChip.vue";
import PickerCard from "./PickerCard.vue";
import SelectProductsModal from "./SelectProductsModal.vue";
import { INTEGRATION } from "../integration.js";

const QUICK = 8;

export default {
  name: "WxBulkPricingModal",
  components: { Modal, IconX, IconLock, IconSearch, IconChevronRight, BundleToggle, BulkInfoDot, BulkProfitField, SelectedChip, PickerCard, SelectProductsModal },
  props: { open: {}, store: {}, draftProducts: {}, onClose: Function, onApply: Function },
  data() {
    return {
      INT: INTEGRATION.on, mode: "all", dealer: "", team: "", selectedIds: [], search: "", showPicker: false, QUICK, PTE_LOCK_TIPS };
  },
  computed: {
    pool() { return (this.draftProducts || []).filter((p) => !p.isBundle); },
    // Eligible = zero non-cancelled orders; locked products are excluded from
    // "apply to all" and render disabled in the picker.
    eligible() { return this.pool.filter((p) => pteLockState(p, this.store) !== "full"); },
    lockedCount() { return this.pool.length - this.eligible.length; },
    selectedProducts() { return this.selectedIds.map((id) => this.eligible.find((p) => p.id === id)).filter(Boolean); },
    availableAll() {
      const q = this.search.trim().toLowerCase();
      return this.pool.filter((p) => !q || (p.title || "").toLowerCase().includes(q));
    },
    visibleQuick() { return this.availableAll.slice(0, QUICK); },
    hasProfit() { return this.dealer.trim() !== "" || this.team.trim() !== ""; },
    targetIds() { return this.mode === "all" ? this.eligible.map((p) => p.id) : this.selectedIds.filter((id) => this.eligible.some((p) => p.id === id)); },
    canApply() { return this.hasProfit && this.targetIds.length > 0; },
    wide() { return this.mode === "selected"; },
  },
  watch: {
    open() { this.seed(); },
  },
  mounted() {
    this.seed();
  },
  methods: {
    pteLockState,
    seed() {
      if (this.open) {
        this.mode = "all"; this.dealer = ""; this.team = ""; this.selectedIds = []; this.search = ""; this.showPicker = false;
      }
    },
    addProduct(id) { if (!this.selectedIds.includes(id)) this.selectedIds = [...this.selectedIds, id]; },
    removeProduct(id) { this.selectedIds = this.selectedIds.filter((x) => x !== id); },
    setModeExclusive(m) { this.mode = this.mode === m ? (m === "all" ? "selected" : "all") : m; },
    handleApply() {
      if (!this.canApply) return;
      this.onApply(this.targetIds, { dealer: this.dealer.trim(), team: this.team.trim() });
    },
  },
};
</script>

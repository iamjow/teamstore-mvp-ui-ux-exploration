<template>
  <div>
    <StepHeader num="2" :accent="accent" title="Add Products"
      desc="Pull products from your saved designs and carts. Each item confirms its application sizes before it's added to the store.">
      <template #action>
        <button type="button" @click="openCustomizer" class="wx-step3-products-1"
          @mouseenter="(e) => { e.currentTarget.style.background = '#0e0e10'; e.currentTarget.style.color = '#fff'; }"
          @mouseleave="(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#0e0e10'; }">
          <IconPlus :size="15" :style="{ strokeWidth: 2.6 }" /> Customize New Product
        </button>
      </template>
    </StepHeader>

    <div v-if="INT && data._fromVault && curated.length > 0" class="wx-step3-products-18">
      <span class="wx-step3-products-19"><IconCheck :size="16" :style="{ strokeWidth: 3 }" /></span>
      <div>
        <div class="wx-step3-products-20">This step is already complete — {{ curated.length }} Vault item{{ curated.length === 1 ? "" : "s" }} staged as drafts</div>
        <div class="wx-step3-products-21">Review is optional. Each item still confirms pricing, team setting, sizes and roster assignment before deploy, and entitlement is checked against this store's seller.</div>
      </div>
    </div>

    <WizardPanel label="Product Catalog" :hint="`${curated.length} product${curated.length === 1 ? '' : 's'} in store`">
      <!-- Segmented sub-tab controller -->
      <div class="wx-step3-products-2">
        <button v-for="t in TABS" :key="t.k" type="button" @click="subtab = t.k" :style="{ background: subtab === t.k ? '#fff' : 'transparent', color: subtab === t.k ? '#0e0e10' : '#6b6b72', boxShadow: subtab === t.k ? '0 1px 3px rgba(20,20,30,.12)' : 'none' }" class="wx-step3-products-3">{{ t.l }}<span v-if="t.isNew" class="wx-step3-products-4">NEW</span></button>
      </div>

      <div v-if="subtab === 'mcatalog'" class="wx-add-products-page-12">
        <SavedAssetCard v-for="c in MARUCCI_CATALOG" :key="c.id" kind="design" :accent="accent"
          :title="c.title" :subtitle="c.sku + ' · ' + c.cat + ' · Cost ' + c.cost" :photo="c.photo" :letter="c.letter"
          :badge="c.oos ? 'Out of stock' : null"
          :committed="committedIds.has(c.id)" :on-add="() => addCatalogItem(c)"
          :on-edit="() => {}" :on-remove="() => {}" />
      </div>
      <template v-if="subtab === 'vault'">
        <div v-if="vaultItems.length === 0" class="wx-step3-products-22">Nothing vaulted yet — save a decorated product to the Vault from any store to reuse it here.</div>
        <div v-else>
          <input :value="vaultQ" @input="vaultQ = $event.target.value" placeholder="Search by name or SKU" class="wx-step3-products-23" />
          <div v-if="vaultShown.length === 0" class="wx-tmaccess-section-7">No Vault items match “{{ vaultQ }}” — try a product name or exact SKU.</div>
          <div class="wx-add-products-page-12">
            <SavedAssetCard v-for="v in vaultShown" :key="v.id" kind="design" :accent="accent"
              :title="v.title" :subtitle="(v.refPrice != null ? 'ref. $' + v.refPrice.toFixed(2) + ' · ' : '') + v.deco" :photo="v.photo" :letter="v.letter"
              :badge="vaultReason(v)" :disabled-reason="vaultReason(v)"
              :committed="committedIds.has(v.id)" :on-add="() => addVaultItem(v)"
              :on-edit="() => {}" :on-remove="() => {}" />
          </div>
        </div>
      </template>
      <div v-if="subtab === 'designs'" class="wx-step3-products-5">
        <SavedAssetCard v-for="d in WIZARD_SAVED_DESIGNS" :key="d.id" kind="design" :accent="accent"
          :title="d.title" :subtitle="d.block || `${d.sport} · ${d.category}`" :photo="d.photo"
          :committed="committedIds.has(d.id)" :on-add="() => addDesign(d)"
          :assign-enabled="false" :assign-variant="assignVariant" :assigned="assignments[d.id]" :on-assign="(ids) => setAssign(d.id, ids)"
          :committed-setting="(curated.find((c) => c.srcId === d.id) || {}).teamSetting"
          :on-edit="() => (editTarget = { id: d.id, title: d.title, photo: d.photo, sport: d.sport, category: d.category, curated: curated.find((c) => c.srcId === d.id) })"
          :on-remove="() => (removeTarget = { id: d.id, title: d.title })" />
      </div>
      <div v-if="subtab === 'carts'" class="wx-step3-products-5">
        <SavedAssetCard v-for="c in WIZARD_SAVED_CARTS" :key="c.id" kind="cart" :accent="accent"
          :title="c.name" :subtitle="`${c.items.length} items · $${c.total.toFixed(2)}`" :items="c.items"
          :committed="committedIds.has(c.id)" :on-add="() => addCart(c)"
          :assign-enabled="false" :assign-variant="assignVariant" :assigned="assignments[c.id]" :on-assign="(ids) => setAssign(c.id, ids)"
          :committed-setting="(curated.find((cc) => cc.srcId === c.id) || {}).teamSetting"
          :on-edit="() => (editTarget = { id: c.id, title: c.name, photo: c.items[0] ? c.items[0].photo : null, curated: curated.find((cc) => cc.srcId === c.id) })"
          :on-remove="() => (removeTarget = { id: c.id, title: c.name })" />
      </div>
      <template v-if="subtab === 'custom'">
        <div v-if="customProducts.length === 0" class="wx-step3-products-9">
          <div class="wx-step3-products-10">
            <div
              @click="openCustomizer"
              class="wx-step3-products-6"
              @mouseenter="(e) => { e.currentTarget.style.borderColor = '#0e0e10'; e.currentTarget.style.background = '#f1f1f3'; }"
              @mouseleave="(e) => { e.currentTarget.style.borderColor = '#c7c7cd'; e.currentTarget.style.background = '#fafafa'; }">
              <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="17" cy="17" r="16" stroke="#9a9aa1" stroke-width="1.5" />
                <path d="M17 9v16M9 17h16" stroke="#9a9aa1" stroke-width="2" stroke-linecap="round" />
              </svg>
              <span class="wx-step3-products-7">Customize New Product</span>
              <span class="wx-step3-products-8">Build a product from scratch in the customizer</span>
            </div>
          </div>
        </div>
        <div v-else class="wx-step3-products-5">
          <SavedAssetCard v-for="p in customProducts" :key="p.id" kind="design" :accent="accent"
            :title="p.title" :subtitle="p.style || 'Custom product'" :photo="p.photo"
            :committed="true"
            :on-add="() => {}"
            :assign-enabled="false" :assigned="assignments[p.id]" :committed-setting="p.teamSetting"
            :on-edit="() => (editTarget = { id: p.id, title: p.title, photo: p.photo, curated: p })"
            :on-remove="() => (removeTarget = { id: p.id, title: p.title })" />
          <div
            @click="openCustomizer"
            class="wx-step3-products-6"
            @mouseenter="(e) => { e.currentTarget.style.borderColor = '#0e0e10'; e.currentTarget.style.background = '#f1f1f3'; }"
            @mouseleave="(e) => { e.currentTarget.style.borderColor = '#c7c7cd'; e.currentTarget.style.background = '#fafafa'; }">
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="17" cy="17" r="16" stroke="#9a9aa1" stroke-width="1.5" />
              <path d="M17 9v16M9 17h16" stroke="#9a9aa1" stroke-width="2" stroke-linecap="round" />
            </svg>
            <span class="wx-step3-products-7">Customize New Product</span>
            <span class="wx-step3-products-8">Build a product from scratch in the customizer</span>
          </div>
        </div>
      </template>
    </WizardPanel>

    <!-- Interaction A — per-item config modal (application sizes + product & price settings) -->
    <ConfirmSizesModal
      v-if="cfgItems"
      :open="!!cfgItems"
      :product="cfgItems[cfgActive]"
      :store="storeProxy"
      :rows="cfgState[cfgActive].applicationSizes"
      :on-change="updateActiveRows"
      :product-config="cfgState[cfgActive]"
      :on-config-change="updateActiveConfig"
      :items="cfgItems"
      :active-index="cfgActive"
      :on-active-index-change="(i) => (cfgActive = i)"
      :confirm-label="cfgItems.length > 1 ? `Add ${cfgItems.length} Products to Store` : 'Add to Store'"
      :on-close="() => (cfgItems = null)"
      :on-confirm="confirmConfig" />

    <!-- Interaction B — Customize New Product — XL 4-step workflow modal -->
    <Modal :open="customizerOpen" :on-close="() => (customizerOpen = false)" width="min(1280px, 92vw)">
      <div class="wx-step3-products-11">
        <!-- Persistent header -->
        <div class="wx-step3-products-12">
          <h3 class="wx-edit-product-modal-3">Customize New Product</h3>
          <button @click="customizerOpen = false" class="wx-step3-products-13">
            <IconX :size="20" />
          </button>
        </div>
        <!-- Step content -->
        <div class="wx-step3-products-14">
          <CustSportPickerStep v-if="custWizStep === 0"
            :store-sport="(data.sports && data.sports[0]) || 'Basketball'"
            :on-pick="(item) => { custSport = item; custWizStep = 1; }"
          />
          <CustProductPickerStep v-if="custWizStep === 1"
            :sport="custSport"
            :on-back="() => (custWizStep = 0)"
            :on-pick="(product) => { custProduct = product; custWizStep = 2; }"
          />
          <CustBuilderStep v-if="custWizStep === 2"
            :sport="custSport"
            :product="custProduct"
            :on-back="() => (custWizStep = 1)"
            :on-add-to-store="() => (custWizStep = 3)"
          />
          <CustReviewStep v-if="custWizStep === 3"
            :sport="custSport"
            :product="custProduct"
            :on-back="() => (custWizStep = 2)"
            :on-cancel="() => (customizerOpen = false)"
            :on-add-to-store="finishCustomProduct"
          />
        </div>
      </div>
    </Modal>

    <!-- Remove-from-store confirmation -->
    <Modal :open="!!removeTarget" :on-close="() => (removeTarget = null)" :width="460">
      <div class="wx-step1-basics-42">
        <div class="wx-ordering-window-row-2">
          <span class="wx-step3-products-15"><IconTrash :size="20" /></span>
          <h3 class="wx-edit-product-modal-3">Remove from store?</h3>
        </div>
        <p class="wx-step3-products-16">
          Are you sure you want to remove <strong class="wx-create-group-modal-12">{{ removeTarget?.title }}</strong> from this store? Its confirmed application sizes will be discarded — you can add it again later.
        </p>
        <div class="wx-step1-basics-50">
          <button @click="removeTarget = null" class="wx-edit-product-modal-34">Cancel</button>
          <button @click="confirmRemove" class="wx-step3-products-17">
            <IconTrash :size="15" :style="{ strokeWidth: 2.2 }" /> Remove from Store
          </button>
        </div>
      </div>
    </Modal>

    <EditProductModal
      :open="!!editTarget"
      :target="editTarget"
      :accent="accent"
      :is-league="false"
      :assigned="editTarget ? (assignments[editTarget.id] || []) : []"
      :on-close="() => (editTarget = null)"
      :on-save="saveEditProduct"
      :on-remove="() => { removeTarget = { id: editTarget.id, title: editTarget.title }; editTarget = null; }"
    />

    <Toast :message="toast" :on-done="() => (toast = null)" />
  </div>
</template>

<script>
// Vue conversion of Step3Products (workspace asset 15) — product curation
// with the shared per-item config modal, the 4-step Customize-New-Product
// modal (asset-23 steps), edit/remove flows, and toasts.
import { WIZARD_SAVED_DESIGNS, WIZARD_SAVED_CARTS } from "./wizard-shared.js";
import { defaultPricing } from "../product-config/product-photos.js";
import { defaultApplicationSizes } from "../product-config/application-sizes.js";
import { IconPlus, IconX, IconTrash, IconCheck } from "../icons.js";
import { INTEGRATION } from "../integration.js";
import { MARUCCI_CATALOG } from "../products/marucci-catalog.js";
import { vaultSearch } from "../vault/vault-shared.js";
import StepHeader from "./StepHeader.vue";
import WizardPanel from "./WizardPanel.vue";
import SavedAssetCard from "./SavedAssetCard.vue";
import EditProductModal from "./EditProductModal.vue";
import ConfirmSizesModal from "../product-config/ConfirmSizesModal.vue";
import Modal from "../Modal.vue";
import Toast from "../Toast.vue";
import CustSportPickerStep from "../customizer/CustSportPickerStep.vue";
import CustProductPickerStep from "../customizer/CustProductPickerStep.vue";
import CustBuilderStep from "../customizer/CustBuilderStep.vue";
import CustReviewStep from "../customizer/CustReviewStep.vue";

export default {
  name: "WxStep3Products",
  components: {
    IconPlus, IconX, IconTrash, IconCheck, StepHeader, WizardPanel, SavedAssetCard, EditProductModal,
    ConfirmSizesModal, Modal, Toast, CustSportPickerStep, CustProductPickerStep, CustBuilderStep, CustReviewStep,
  },
  props: { data: Object, set: Function, accent: {} },
  data() {
    return {
      subtab: "designs",
      customizerOpen: false,
      cfgItems: null,   // product objects currently being configured
      cfgState: [],     // parallel per-item config (sizes/settings/pricing)
      cfgActive: 0,
      removeTarget: null, // { id, title }
      editTarget: null,
      toast: null,
      assignVariant: "dropdown",
      // Customize New Product — XL 4-step wizard
      custWizStep: 0,   // 0=sport 1=products 2=builder 3=review
      custSport: null,
      custProduct: null,
      vaultQ: "",
      WIZARD_SAVED_DESIGNS, WIZARD_SAVED_CARTS, MARUCCI_CATALOG,
      INT: INTEGRATION.on,
      TABS: INTEGRATION.on
        ? [
          { k: "mcatalog", l: "Marucci Catalog", isNew: true },
          { k: "vault", l: "Product Vault", isNew: true },
          { k: "designs", l: "Saved Designs" },
          { k: "carts", l: "Saved Carts" },
          { k: "custom", l: "Customize" },
        ]
        : [
          { k: "designs", l: "Saved Designs" },
          { k: "carts", l: "Saved Carts" },
          { k: "custom", l: "Customize" },
        ],
    };
  },
  computed: {
    isLeague() {
      return this.data.storeType === "league";
    },
    assignments() {
      return this.data.rosterAssignments || {};
    },
    curated() {
      return this.data.curatedProducts || [];
    },
    vaultItems() { return (typeof window !== "undefined" && window.__vaultItems) || []; },
    vaultShown() { return vaultSearch(this.vaultItems, this.vaultQ); },
    committedIds() {
      return new Set(this.curated.map((c) => c.srcId).filter(Boolean));
    },
    customProducts() {
      return this.curated.filter((c) => !c.srcId);
    },
    storeProxy() {
      return { id: "wizard-store", teamName: this.data.storeTitle || "Team Store", teamColors: this.data.teamColors, storeType: this.data.storeType, fundraisingEnabled: this.data.fundraisingEnabled ?? true };
    },
  },
  methods: {
    setAssign(cardId, ids) {
      this.set({ rosterAssignments: { ...this.assignments, [cardId]: ids } });
    },
    addVaultItem(v) {
      this.beginAdd([{ id: "wv-" + v.id, srcId: v.id, title: v.title, style: v.source + " · from Product Vault", srcKind: "vault", photo: v.photo, letter: v.letter, brand: v.brand, source: v.source, category: v.category, stock: "in", deco: "approved", decoratable: true }]);
    },
    addCatalogItem(c) {
      this.beginAdd([{ id: "wm-" + c.id, srcId: c.id, title: c.title, sku: c.sku, style: c.sku + " · blank — supplier cost " + c.cost, photo: c.photo, letter: c.letter, brand: c.sku.startsWith("V") ? "Victus" : "Marucci", source: "Marucci stock", category: c.cat, stock: c.oos ? "out" : "in", deco: "none", decoratable: c.dec }]);
    },
    vaultReason(v) {
      // `store`/`storeProxy` are not in scope here in the original either —
      // the typeof guards always fall through to the default entitlement list.
      const entitled = ((typeof store !== "undefined" && store) || (typeof storeProxy !== "undefined" && storeProxy) || {}).entitledBrands || ["Marucci", "Victus", "Prolook"];
      return v.discontinued ? "SKU discontinued" : !entitled.includes(v.brand) ? "Not entitled to " + v.brand : null;
    },
    openCustomizer() {
      this.customizerOpen = true; this.custWizStep = 0; this.custSport = null; this.custProduct = null;
    },
    // Open the per-item config modal (application sizes + product settings +
    // price settings) before anything is committed to the store.
    beginAdd(items) {
      this.cfgItems = items;
      this.cfgState = items.map((it) => ({
        applicationSizes: defaultApplicationSizes(),
        teamSetting: "team-required",
        pricing: defaultPricing(),
        rosters: this.assignments[it.srcId] || this.assignments[it.id] || [],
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
    // Confirm config → commit every configured item into the store's product list.
    confirmConfig() {
      if (!this.cfgItems) return;
      const stamped = this.cfgItems.map((it, i) => {
        const cfg = this.cfgState[i];
        const p = cfg.pricing.adult;
        const baseNum = parseFloat(p.base) || 0, teamNum = parseFloat(p.team) || 0;
        const teamAmt = p.teamUnit === "$" ? teamNum : baseNum * teamNum / 100;
        return {
          ...it,
          teamSetting: cfg.teamSetting,
          applicationSizes: cfg.applicationSizes,
          pricing: cfg.pricing,
          rosters: cfg.rosters || [],
          adult: cfg.pricing.adult.retail,
          youth: cfg.pricing.youth.retail,
          teamProfit: teamAmt,
          sizesConfirmed: true,
        };
      });
      const existing = new Set(this.curated.map((c) => c.id));
      const merged = [...this.curated, ...stamped.filter((s) => !existing.has(s.id))];
      const nextAssignments = { ...(this.data.rosterAssignments || {}) };
      stamped.forEach((s) => { if (!existing.has(s.id)) nextAssignments[s.id] = s.rosters || []; });
      this.set({ curatedProducts: merged, rosterAssignments: nextAssignments });
      this.cfgItems = null;
      this.toast = `Added ${stamped.length} product${stamped.length === 1 ? "" : "s"} to the store`;
    },
    addDesign(d) {
      this.beginAdd(
        [{ id: `wd-${d.id}`, srcId: d.id, title: d.title, style: d.category, photo: d.photo, adult: d.adult, youth: d.youth, teamProfit: d.teamProfit }],
      );
    },
    addCart(c) {
      this.beginAdd(
        c.items.map((it) => ({ id: `wc-${it.id}`, srcId: c.id, title: it.title, style: "From " + c.name, photo: it.photo, adult: it.adult, youth: it.youth, teamProfit: it.teamProfit })),
      );
    },
    finishCustomProduct(finalProduct) {
      const existing = new Set(this.curated.map((c) => c.id));
      if (!existing.has(finalProduct.id)) this.set({ curatedProducts: [...this.curated, finalProduct] });
      this.customizerOpen = false;
      this.toast = "Added 1 product to the store";
    },
    // Remove every committed product that originated from this saved asset.
    confirmRemove() {
      if (!this.removeTarget) return;
      const next = this.curated.filter((c) => c.srcId !== this.removeTarget.id && c.id !== this.removeTarget.id);
      this.set({ curatedProducts: next });
      const removedCount = this.curated.length - next.length;
      this.removeTarget = null;
      this.toast = `Removed ${removedCount} product${removedCount === 1 ? "" : "s"} from the store`;
    },
    saveEditProduct(updates) {
      if (!this.editTarget) return;
      const next = this.curated.map((c) => (c.srcId === this.editTarget.id || c.id === this.editTarget.id) ? { ...c, ...updates } : c);
      const patch = { curatedProducts: next };
      if (updates.rosters) {
        patch.rosterAssignments = { ...(this.data.rosterAssignments || {}), [this.editTarget.id]: updates.rosters };
      }
      this.set(patch);
      this.editTarget = null;
      this.toast = "Product updated";
    },
  },
};
</script>

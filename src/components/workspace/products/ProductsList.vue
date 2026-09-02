<template>
  <div class="wx-products-tab-1">
    <div class="wx-products-list-1">
      <SubNavChips
        :tabs="[
          { id: 'drafts', label: 'Drafts', Icon: DraftDocIcon, count: drafts.length },
          { id: 'published', label: 'Published', Icon: GlobeIcon, count: published.length }]"
        :value="tab" :on-change="(v) => (tab = v)" />
      <ListToolbar
        :show-search="false"
        :filter="{ value: filter, options: filterOptions, onChange: (v) => (filter = v), width: 232 }"
        :sort="{ value: sort, options: sortOptions, onChange: (v) => (sort = v), width: 220 }" />
    </div>

    <div v-if="tab === 'drafts' && drafts.length > 0" class="wx-roster-player-table-2">
      <label class="wx-products-list-2">
        <input
          type="checkbox"
          :checked="allDraftsChecked"
          :ref="(el) => { if (el) el.indeterminate = someDraftsChecked; }"
          @change="toggleSelectAll"
          class="wx-products-list-3" />
        <span class="wx-step-basic-6">
          {{ allDraftsChecked ? "Deselect all" : "Select all" }}
          <span class="wx-step1-basics-35"> ({{ selectedDraftIds.length }}/{{ drafts.length }})</span>
        </span>
      </label>
      <button v-if="canPublishSelected"
        @click="publishSelected"
        class="wx-products-list-4">
        Publish Selected ({{ selectedDraftIds.length }})
      </button>
      <span v-else class="wx-products-list-5">
        <IconCheck :size="14" :style="{ strokeWidth: 2.4 }" />
        Select products to publish
      </span>
    </div>

    <div v-if="visible.length === 0" class="wx-products-list-6">
      {{ tab === "drafts" ? "No drafts yet — added products will appear here." : "No published products yet." }}
    </div>
    <div v-else>
      <!-- Column header row — aligned to the product rows below -->
      <div :style="{ gridTemplateColumns: PRODUCTS_GRID }" class="wx-products-list-7">
        <span />
        <span>Product</span>
        <span>design id</span>
        <span>Product Setting</span>
        <span>teams</span>
        <div class="wx-products-list-8">
          <span class="wx-league-settings-20">youth</span>
          <span class="wx-league-settings-20">adult</span>
        </div>
        <span />
      </div>
      <div class="wx-my-logos-modal-14">
        <ProductCard v-for="p in visible"
          :key="p.id"
          :product="p"
          :checked="!!checked[p.id]"
          :on-check="(v) => (checked = { ...checked, [p.id]: v })"
          :on-edit="() => (editingId = p.id)"
          :on-unpublish="() => onUnpublish && onUnpublish(p.id)"
          :on-send-for-approval="() => onSendForApproval && onSendForApproval(p.id)"
          :on-remove="() => onRemove(p.id)"
          :on-publish="tab === 'drafts' ? () => onPublish([p.id]) : undefined"
          :store="store" />
      </div>
    </div>

    <FloatingActionBar>
      <template #leftChildren>
        <Button v-if="tab === 'drafts' && drafts.length > 0" variant="secondary" @click="bulkOpen = true" :style="{ display: 'inline-flex', alignItems: 'center', gap: '8px' }">
          <span class="wx-products-list-9">$</span>
          BULK PRICING
        </Button>
      </template>
      <Button v-if="tab === 'drafts'" variant="secondary" @click="onCreateBundle">
        <IconPlus :size="14" :style="{ strokeWidth: 2.4 }" /> Create Bundle
      </Button>
      <Button variant="primary" @click="onAddProducts">
        <IconPlus :size="14" :style="{ strokeWidth: 2.4 }" /> Add Products
      </Button>
    </FloatingActionBar>

    <EditProductDrawer
      :open="!!editingProduct"
      :product="editingProduct"
      :store="store"
      :on-close="() => (editingId = null)"
      :on-save="(updated) => { onUpdateProduct && onUpdateProduct(updated); editingId = null; }"
      :on-delete="() => { if (editingProduct) { onRemove(editingProduct.id); editingId = null; } }"
      :on-unpublish="() => { if (editingProduct) onUnpublish && onUnpublish(editingProduct.id); }" />

    <BulkPricingModal
      :open="bulkOpen"
      :store="store"
      :draft-products="drafts"
      :on-close="() => (bulkOpen = false)"
      :on-apply="(ids, profit) => {
        onBulkPrice && onBulkPrice(ids, profit);
        bulkOpen = false;
      }" />
  </div>
</template>

<script>
// Vue conversion of ProductsList (workspace asset 20) — products list with
// DRAFTS / PUBLISHED tabs, filter/sort toolbar, batch publish, bulk pricing,
// and the edit drawer. React's FloatingActionBar `leftChildren` element prop
// becomes the "leftChildren" slot.
import Button from "../Button.vue";
import ListToolbar from "../ListToolbar.vue";
import SubNavChips from "../SubNavChips.vue";
import { IconCheck, IconPlus } from "../icons.js";
import FloatingActionBar from "../dashboard/FloatingActionBar.vue";
import { PRODUCTS_GRID } from "./products-shared.js";
import DraftDocIcon from "./DraftDocIcon.vue";
import GlobeIcon from "./GlobeIcon.vue";
import ProductCard from "./ProductCard.vue";
import EditProductDrawer from "./EditProductDrawer.vue";
import BulkPricingModal from "./BulkPricingModal.vue";
import { markRaw } from "vue";

// Derive a product category from `kind` when present, else infer from the title
// (created products carry only title + teamSetting, no `kind`).
function categoryOf(p) {
  if (p.kind === "jersey") return "Jerseys";
  if (p.kind === "shorts" || p.kind === "pants") return "Pants & Shorts";
  if (p.kind) return "Accessories";
  const t = (p.title || "").toLowerCase();
  if (/(pant|short|legging|tight)/.test(t)) return "Pants & Shorts";
  if (/(jersey|jacket|hoodie|tee|shirt|crew|top|uniform|pullover|fleece)/.test(t)) return "Jerseys";
  if (/(bag|backpack|sock|hat|cap|beanie|glove|headband|accessor)/.test(t)) return "Accessories";
  return "Jerseys";
}
const CATEGORY_ORDER = ["Jerseys", "Pants & Shorts", "Accessories"];

export default {
  name: "WxProductsList",
  components: { Button, ListToolbar, SubNavChips, IconCheck, IconPlus, FloatingActionBar, ProductCard, EditProductDrawer, BulkPricingModal },
  props: { products: {}, store: {}, onPublish: Function, onPublishAll: {}, onRemove: Function, onUnpublish: {}, onSendForApproval: {}, onAddProducts: Function, onCreateBundle: Function, onUpdateProduct: {}, onBulkPrice: {} },
  data() {
    return {
      tab: "drafts", checked: {}, editingId: null, bulkOpen: false,
      sort: "Alphabetical", filter: "All",
      DraftDocIcon: markRaw(DraftDocIcon), GlobeIcon: markRaw(GlobeIcon),
      PRODUCTS_GRID,
    };
  },
  computed: {
    // Only offer Category sub-options that actually exist in this product list, so
    // picking a category never empties the list unexpectedly.
    presentCategories() { return CATEGORY_ORDER.filter((c) => this.products.some((p) => categoryOf(p) === c)); },
    // Filter options — Sport/Category expand inline into sub-choices.
    filterOptions() {
      return [
        "All", "Team Required", "Team Supplied",
        { label: "Sport", sub: [this.store?.sport || "Team Sport"] },
        ...(this.presentCategories.length ? [{ label: "Category", sub: this.presentCategories }] : []),
      ];
    },
    sortOptions() { return ["Price", "Alphabetical", "Published", "Not Published"]; },
    filteredProducts() { return this.products.filter((p) => this.matchesFilter(p)); },
    drafts() { return this.filteredProducts.filter((p) => p.status === "draft"); },
    published() { return this.filteredProducts.filter((p) => p.status === "published"); },
    visible() { return this.applySort(this.tab === "drafts" ? this.drafts : this.published); },
    editingProduct() { return this.products.find((p) => p.id === this.editingId) || null; },
    // Only count selected DRAFTS for the batch publish button (shown when ≥2 selected).
    selectedDraftIds() { return this.drafts.filter((p) => this.checked[p.id]).map((p) => p.id); },
    canPublishSelected() { return this.tab === "drafts" && this.selectedDraftIds.length >= 1; },
    // Select-all for the drafts tab.
    allDraftsChecked() { return this.drafts.length > 0 && this.drafts.every((p) => this.checked[p.id]); },
    someDraftsChecked() { return this.drafts.some((p) => this.checked[p.id]) && !this.allDraftsChecked; },
  },
  methods: {
    priceOf(p) {
      const pr = p?.pricing || {};
      for (const k of Object.keys(pr)) {
        const v = parseFloat(String(pr[k]?.retail).replace(/[^0-9.]/g, ""));
        if (!isNaN(v)) return v;
      }
      return 0;
    },
    matchesFilter(p) {
      switch (this.filter) {
        case "All": return true;
        case "Team Required": return p.teamSetting === "team-required";
        case "Team Supplied": return p.teamSetting === "team-supplied";
        case "Jerseys":
        case "Pants & Shorts":
        case "Accessories": return categoryOf(p) === this.filter;
        default: return true; // Sport leaf — products inherit the store's sport
      }
    },
    applySort(arr) {
      const a = [...arr];
      const sort = this.sort;
      if (sort === "Price") a.sort((x, y) => this.priceOf(x) - this.priceOf(y));
      else if (sort === "Alphabetical") a.sort((x, y) => (x.title || "").localeCompare(y.title || ""));
      else if (sort === "Published") a.sort((x, y) => Number(y.status === "published") - Number(x.status === "published"));
      else if (sort === "Not Published") a.sort((x, y) => Number(x.status === "published") - Number(y.status === "published"));
      return a;
    },
    publishSelected() {
      this.onPublish(this.selectedDraftIds);
      this.checked = {};
    },
    toggleSelectAll() {
      const next = { ...this.checked };
      if (this.allDraftsChecked) {
        this.drafts.forEach((p) => { delete next[p.id]; });
      } else {
        this.drafts.forEach((p) => { next[p.id] = true; });
      }
      this.checked = next;
    },
  },
};
</script>

<template>
  <!-- ── Products Tab Evolution views ── -->
  <template v-if="pteView === 'batch' && batchItems">
    <BatchDecorateView
      :store="store"
      :items="batchItems"
      :on-cancel="() => { batchItems = null; pteView = 'list'; }"
      :on-save="saveBatch" />
    <Toast :message="toast" :on-done="() => (toast = null)" />
  </template>
  <!-- Image Editor overlay — opened from the products table's decorate action or
       from the Images view. Saving placement pulls art back to Draft for approval. -->
  <template v-else-if="pteView === 'images' && imagesProduct">
    <ProductImagesView
      :product="imagesProduct"
      :store="store"
      :on-back="() => (pteView = 'list')"
      :on-open-editor="() => (editorId = imagesProduct.id)"
      :on-update-product="(u) => onProductsChange({ pendingProducts: pending, products: products.map((p) => p.id === u.id ? u : p) })"
      :on-toast="(m) => (toast = m)" />
    <ProductImageEditor v-if="editorProduct"
      :product="editorProduct"
      :store="store"
      :on-back="() => (editorId = null)"
      :on-save="saveEditor" />
    <Toast :message="toast" :on-done="() => (toast = null)" />
  </template>
  <!-- 0) Add Products page — centralized repository (replaces the fork modal). -->
  <template v-else-if="addMode">
    <AddProductsPage :store="store" :customizer="sourceCustomizer" :on-cancel="() => (addMode = false)" :on-change-customizer="() => { addMode = false; chooseCustomizer = true; }" :on-commit="commitStaged" />
    <Toast :message="toast" :on-done="() => (toast = null)" />
  </template>
  <!-- 1) If there are pending products to configure, show the configure cards -->
  <div v-else-if="pending.length > 0" class="wx-products-tab-1">
    <h2 class="wx-products-tab-2">
      {{ pending.length > 1 ? "Add Products" : "Add Product" }}
    </h2>
    <div class="wx-access-apply-form-10">
      <template v-for="(p, i) in pending" :key="p.__pendingId">
        <ConfigureProduct v-if="configs[p.__pendingId]"
          :product="p"
          :store="store"
          :index="i"
          :total="pending.length"
          :config="configs[p.__pendingId]"
          :on-config-change="(next) => (configs = { ...configs, [p.__pendingId]: next })"
          :on-product-change="(updated) => {
            onProductsChange({
              pendingProducts: pending.map((pp) => pp.__pendingId === p.__pendingId ? updated : pp),
              products,
            });
          }"
          :on-delete="() => deletePending(p)" />
      </template>
    </div>

    <!-- Single shared footer -->
    <FloatingActionBar>
      <button
        :data-tour="allConfirmed ? 'add-to-store' : undefined"
        @click="allConfirmed ? commitAllPending() : (showSizesPrompt = true)"
        class="wx-products-tab-3">Add to Team Store</button>
    </FloatingActionBar>
    <SelectApplicationSizeModal
      :open="showSizesPrompt"
      :on-close="() => (showSizesPrompt = false)"
      :on-specify="() => (showSizesPrompt = false)"
      :on-as-shown="() => { showSizesPrompt = false; commitAllPending(true); }" />
    <Toast :message="toast" :on-done="() => (toast = null)" />
  </div>
  <!-- 2a) Bundle creation mode — inline panel that replaces the products list. -->
  <div v-else-if="bundleMode && products.length > 0">
    <CreateBundleSection
      :store="store"
      :draft-products="draftPool"
      :on-cancel="() => (bundleMode = false)"
      :on-create="createBundle" />
    <Toast :message="toast" :on-done="() => (toast = null)" />
  </div>
  <!-- 2) Drafts / Published list — rendered even with an empty catalog (empty
       tabs carry the Add Products call-to-action). -->
  <div v-else>
    <ProductImageEditor v-if="editorProduct"
      :product="editorProduct"
      :store="store"
      :on-back="() => (editorId = null)"
      :on-save="saveEditor" />
    <ProductsListV2
      :products="products"
      :store="store"
      :multi-source="multiSource"
      :on-open-images="(id) => { imagesId = id; pteView = 'images'; }"
      :on-open-editor="(id) => (editorId = id)"
      :on-decorate-batch="(items) => { batchItems = items; pteView = 'batch'; }"
      :on-patch-store="(patch) => onProductsChange({ pendingProducts: pending, products, ...patch })"
      :on-toast="(m) => (toast = m)"
      :on-send-for-approval="(id) => { toast = 'Sent for approval'; }"
      :on-remove="(id) => {
        onProductsChange({
          pendingProducts: pending,
          products: products.filter((p) => p.id !== id),
        });
      }"
      :on-add-products="openAddProducts"
      :on-create-bundle="() => (bundleMode = true)"
      :on-update-product="(updated) => {
        onProductsChange({
          pendingProducts: pending,
          products: products.map((p) => p.id === updated.id ? updated : p),
        });
        toast = 'Product updated';
      }"
      :on-bulk-price="bulkPrice" />
    <Toast :message="toast" :on-done="() => (toast = null)" />
    <ChooseCustomizerModal :open="chooseCustomizer" :on-close="() => (chooseCustomizer = false)" :on-select="beginAddFromCustomizer" />
  </div>
</template>

<script>
// Vue conversion of ProductsTab (workspace asset 19) — view routing +
// canonical-record intake for the Products tab (spec 4231856129). React-element
// `thumbnail` fields become plain {photo, alt} descriptors (rendered via
// CatalogPhoto at consumer sites). Dead code not carried: the unreachable
// final empty-state block (the list branch always returns first), and the
// unused `showAdd`/`handleChoice`/`pteStagePending` leftovers from the
// pre-centralized intake flow.
import Toast from "../Toast.vue";
import { CUSTOMIZER_BRANDS } from "../icons.js";
import FloatingActionBar from "../dashboard/FloatingActionBar.vue";
import SelectApplicationSizeModal from "../dashboard/SelectApplicationSizeModal.vue";
import ChooseCustomizerModal from "../dashboard/ChooseCustomizerModal.vue";
import AddProductsPage from "../../../pages/workspace/AddProductsPage.vue";
import { defaultApplicationSizes } from "../product-config/application-sizes.js";
import { defaultPricing } from "../product-config/product-photos.js";
import { isMultiSourceStore } from "./pte-shared.js";
import { INTEGRATION } from "../integration.js";
import { bundleCardPricing } from "./bundle-shared.js";
import ConfigureProduct from "./ConfigureProduct.vue";
import CreateBundleSection from "./CreateBundleSection.vue";
import ProductsListV2 from "./ProductsListV2.vue";
import BatchDecorateView from "./BatchDecorateView.vue";
import ProductImagesView from "./ProductImagesView.vue";
import ProductImageEditor from "./ProductImageEditor.vue";

export default {
  name: "WxProductsTab",
  components: { Toast, FloatingActionBar, SelectApplicationSizeModal, ChooseCustomizerModal, AddProductsPage, ConfigureProduct, CreateBundleSection, ProductsListV2, BatchDecorateView, ProductImagesView, ProductImageEditor },
  props: { store: {}, onCustomize: {}, onProductsChange: Function, simulateOrders: {} },
  data() {
    return {
      addMode: false,
      chooseCustomizer: false,
      sourceCustomizer: null,
      toast: null,
      bundleMode: false,
      showSizesPrompt: false,
      pteView: "list",
      batchItems: null,
      imagesId: null,
      editorId: null,
      // Per-pending-item config state (sizesConfirmed, modal open, pricing, settings, sizes).
      configs: {},
    };
  },
  computed: {
    pending() { return this.store.pendingProducts || []; },
    products() { return this.store.products || []; },
    // Catalog items available to bundle (un-bundled, non-bundle items only).
    draftPool() {
      const bundledIds = new Set(this.products.flatMap((p) => p.isBundle ? p.bundleItemIds || [] : []));
      return this.products.filter((p) => !p.isBundle && !bundledIds.has(p.id));
    },
    multiSource() { return isMultiSourceStore(this.store); },
    allConfirmed() { return this.pending.length > 0 && this.pending.every((p) => this.configs[p.__pendingId]?.sizesConfirmed); },
    imagesProduct() { return this.products.find((p) => p.id === this.imagesId); },
    editorProduct() { return this.editorId ? this.products.find((x) => x.id === this.editorId) : null; },
    pendingCount() { return this.pending.length; },
  },
  watch: {
    // Tell the onboarding tour when products are being configured (drives the
    // m1-choose → m1-sizes step deterministically, no DOM polling).
    pendingCount() { this.notifyConfiguring(); },
    // Initialize a config slot for any new pending items
    pending() { this.syncConfigs(); },
  },
  mounted() {
    this.notifyConfiguring();
    this.syncConfigs();
    this.registerVaultTarget();
  },
  updated() {
    // Integrated fork: re-assigned each render so closures stay fresh.
    this.registerVaultTarget();
  },
  beforeUnmount() {
    if (INTEGRATION.on) delete window.__vaultDeployTarget;
  },
  methods: {
    // Register this store as the Product Vault's deploy target while its
    // Products tab is open (integrated fork only).
    registerVaultTarget() {
      if (!INTEGRATION.on) return;
      window.__vaultDeployTarget = {
        label: this.store.storeTitle || this.store.teamName,
        entitled: this.store.entitledBrands || ["Marucci", "Victus", "Prolook"],
        deploy: (item) => {
          this.onProductsChange({ pendingProducts: this.pending, products: [...this.products, {
            id: "dep-" + item.id + "-" + Date.now(), title: item.title, brand: item.brand, source: item.source,
            category: item.category || "Fleece", stock: "in", deco: "approved", decoratable: true, photo: item.photo,
            status: "live", srcKind: "vault", teamSetting: "fan-gear", subtitle: "From Vault · confirm pricing, setting & sizes",
          }] });
          this.pteView = "list";
          this.toast = "Deployed from Vault — pricing, team setting & sizes need confirmation";
        },
      };
    },
    notifyConfiguring() {
      if (this.pending.length > 0) window.dispatchEvent(new CustomEvent("tour:configuring"));
    },
    syncConfigs() {
      const next = { ...this.configs };
      let changed = false;
      this.pending.forEach((p) => {
        const key = p.__pendingId;
        if (key && !next[key]) {
          next[key] = {
            teamSetting: p.teamSetting || "team-required",
            optRequired: p.teamSetting !== "team-supplied",
            optSupplied: p.teamSetting === "team-supplied",
            pricing: p.pricing || defaultPricing(),
            applicationSizes: defaultApplicationSizes(),
            // Category pre-fills from source metadata when it matches a workspace category.
            storeCategory: (window.__prodCats || []).some((cc) => cc.name === p.category) ? p.category : "",
            storeSubcategory: "",
            rosters: p.rosters || [],
            sizesConfirmed: false,
            showSizesModal: false,
          };
          changed = true;
        }
      });
      // Garbage-collect configs for items no longer pending
      const pendingIds = new Set(this.pending.map((p) => p.__pendingId));
      Object.keys(next).forEach((k) => {
        if (!pendingIds.has(k)) { delete next[k]; changed = true; }
      });
      if (changed) this.configs = next;
    },
    deletePending(p) {
      const n = { ...this.configs }; delete n[p.__pendingId]; this.configs = n;
      this.onProductsChange({
        pendingProducts: this.pending.filter((pp) => pp.__pendingId !== p.__pendingId),
        products: this.products,
      });
    },
    commitAllPending(forceAsShown = false) {
      // 2.4 / 3.1 — a category (or a team setting) is required per item before commit.
      const missing = this.pending.filter((p) => { const c = this.configs[p.__pendingId] || {}; return !(c.optRequired || c.optSupplied) && !c.storeCategory; });
      if (missing.length) {
        const ids = new Set(missing.map((p) => p.__pendingId));
        const n = { ...this.configs };
        ids.forEach((k) => { if (n[k]) n[k] = { ...n[k], catError: true }; });
        this.configs = n;
        this.toast = "Select a category for every item — items no longer default to Fan Gear";
        return;
      }
      const asShownRows = (rows) => (rows || []).map((r) => ({ ...r, adultSize: "AS SHOWN", youthSize: "AS SHOWN" }));
      const newDrafts = this.pending.map((p) => {
        const c = this.configs[p.__pendingId] || {};
        // Derive the legacy single-value teamSetting from the two toggles for the
        // product card badge. Required wins if both are on.
        const ts = c.optRequired ? "team-required" : c.optSupplied ? "team-supplied" : "fan-gear";
        return {
          ...p,
          teamSetting: ts,
          optRequired: !!c.optRequired,
          optSupplied: !!c.optSupplied,
          pricing: c.pricing,
          applicationSizes: forceAsShown ? asShownRows(c.applicationSizes) : c.applicationSizes,
          storeCategory: (c.optRequired || c.optSupplied) ? "Team Gear" : (c.storeCategory || ""),
          storeSubcategory: c.storeSubcategory || "",
          rosters: c.rosters || [],
          id: "prod-" + p.__pendingId,
          status: "live",
          ready: true,
        };
      });
      this.onProductsChange({
        pendingProducts: [],
        products: [...this.products, ...newDrafts],
      });
      this.configs = {};
      // Sizes are confirmed at this point, so the product is Ready — let the tour advance.
      window.dispatchEvent(new CustomEvent("tour:product-ready"));
      this.toast = newDrafts.length > 1 ? `Added ${newDrafts.length} items to the store` : `Added "${newDrafts[0].title}" to the store`;
    },
    // Open the Add Products flow, seeded with the chosen source customizer.
    beginAddFromCustomizer(c) {
      this.sourceCustomizer = c;
      this.chooseCustomizer = false;
      this.addMode = true;
      this.toast = `Pulling products from ${c.name}`;
    },
    openAddProducts() {
      this.sourceCustomizer = { id: "prolook", ...CUSTOMIZER_BRANDS.prolook };
      this.addMode = true;
    },
    // Commit items staged on the Add Products page into the store as ready drafts.
    commitStaged(staged) {
      if (!staged || staged.length === 0) { this.addMode = false; return; }
      const newDrafts = staged.map((s) => {
        const ts = s.teamSetting || "team-required";
        return {
          ...s,
          id: s.id && String(s.id).startsWith("prod-") ? s.id : "prod-" + (s.id || Date.now()) + "-" + Math.random().toString(36).slice(2, 6),
          title: s.title,
          thumbnail: s.photo ? { photo: s.photo, alt: s.title } : undefined,
          status: "live",
          ready: true,
          teamSetting: ts,
          optRequired: ts === "team-required",
          optSupplied: ts === "team-supplied",
          pricing: s.pricing || defaultPricing(),
          applicationSizes: s.applicationSizes,
          isBundle: false,
        };
      });
      this.onProductsChange({ pendingProducts: this.pending, products: [...this.products, ...newDrafts] });
      this.addMode = false;
      window.dispatchEvent(new CustomEvent("tour:product-ready"));
      this.toast = newDrafts.length > 1 ? `Added ${newDrafts.length} items to the store` : `Added "${newDrafts[0].title}" to the store`;
    },
    saveBatch(included) {
      const fromStoreIds = new Set(included.filter((b) => b.fromStore).map((b) => b.id));
      const updated = this.products.map((p) => fromStoreIds.has(p.id)
        ? { ...p, deco: "render", source: "Decorated stock", subtitle: ((p.subtitle || p.sku || "").replace(/ · blank.*$/, "") + " · decorated — render queued") }
        : p);
      const added = included.filter((b) => !b.fromStore).map((c) => ({
        id: "bd-" + c.id + "-" + Date.now(), title: c.title + " — " + ((this.store.teamName || "Team").split(" ")[0]),
        brand: c.brand || (INTEGRATION.on ? "Marucci" : "Prolook"), source: "Decorated stock", category: c.category, stock: "in", deco: "render",
        decoratable: true, photo: c.photo, status: "live", teamSetting: "fan-gear",
        subtitle: "Batch decorated · render queued · art: Draft",
      }));
      this.onProductsChange({ pendingProducts: this.pending, products: [...updated, ...added] });
      this.batchItems = null;
      this.pteView = "list";
      this.toast = included.length + " decorated items created — renders queued, art enters approval as Draft";
    },
    saveEditor({ dirty, zone }) {
      if (!dirty) return;
      const editorProduct = this.editorProduct;
      this.onProductsChange({ pendingProducts: this.pending, products: this.products.map((x) => x.id === editorProduct.id
        ? { ...x, deco: "draft", subtitle: (x.sku ? x.sku + " · " : "") + "Placement saved · " + zone + " · art: Draft" }
        : x) });
    },
    createBundle({ name, teamSetting, productIds, bundleType, category, bundleProfit, hidden, hideRetail, freeShipping }) {
      const items = productIds
        .map((id) => this.products.find((p) => p.id === id))
        .filter(Boolean);
      const newBundle = {
        id: "bundle-" + Date.now(),
        title: name,
        isBundle: true,
        bundleType: bundleType || "all",
        storeCategory: teamSetting ? "Team Gear" : (category || ""),
        status: "live",
        teamSetting: teamSetting || "fan-gear",
        bundleItemIds: productIds,
        bundleProfit, hidden: !!hidden, hideRetail: !!hideRetail, freeShipping: !!freeShipping,
        // Snapshot the bundle-derived customer price — the card’s "from $X".
        pricing: bundleCardPricing(
          items, null, bundleProfit, bundleType || "all",
          teamSetting === "team-supplied", this.store?.fundraisingEnabled !== false
        ),
      };
      this.onProductsChange({
        pendingProducts: this.pending,
        products: [newBundle, ...this.products],
      });
      this.bundleMode = false;
      this.toast = `Created bundle "${name}"`;
    },
    bulkPrice(ids, profit) {
      const idSet = new Set(ids);
      const applyTier = (tier) => {
        const t = tier || {};
        const base = parseFloat(t.base) || 0;
        const dealer = profit.dealer !== "" ? profit.dealer : t.dealer ?? "0";
        const team = profit.team !== "" ? profit.team : t.team ?? "0";
        const retail = (base + (parseFloat(dealer) || 0) + (parseFloat(team) || 0)).toFixed(2);
        return { ...t, dealerUnit: "$", dealer: String(dealer), teamUnit: "$", team: String(team), retail };
      };
      this.onProductsChange({
        pendingProducts: this.pending,
        products: this.products.map((p) => {
          if (!idSet.has(p.id)) return p;
          const pricing = p.pricing || defaultPricing();
          return { ...p, pricing: { ...pricing, youth: applyTier(pricing.youth), adult: applyTier(pricing.adult) } };
        }),
      });
      this.toast = ids.length > 1 ? `Pricing updated for ${ids.length} products` : "Pricing updated";
    },
  },
};
</script>

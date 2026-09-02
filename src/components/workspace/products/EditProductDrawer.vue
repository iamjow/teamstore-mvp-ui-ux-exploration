<template>
  <!-- Backdrop -->
  <div
    @click="onClose"
    :style="{ opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none' }" class="wx-edit-product-drawer-1" />
  <!-- Drawer -->
  <aside
    :style="{ transform: open ? 'translateX(0)' : 'translateX(100%)' }" class="wx-edit-product-drawer-2">
    <template v-if="product">
      <!-- Header -->
      <div class="wx-edit-product-drawer-3">
        <div class="wx-edit-product-drawer-4">
          <div class="wx-edit-product-drawer-5">
            <CatalogPhoto v-if="product.thumbnail" :photo="product.thumbnail.photo" :alt="product.thumbnail.alt" />
            <DefaultProductThumb v-else :store="store" :product="product" />
          </div>
        </div>
        <div class="wx-manage-store-workspace-4">
          <div class="wx-edit-product-drawer-6">
            <input v-if="titleEditing && !fullLock"
              ref="titleInput"
              :value="title"
              @input="title = $event.target.value"
              @blur="titleEditing = false"
              @keydown="(e) => { if (e.key === 'Enter') { e.preventDefault(); titleEditing = false; } if (e.key === 'Escape') { title = product.title || ''; titleEditing = false; } }"
              :placeholder="isBundle ? 'Bundle name' : 'Product name'"
              class="wx-edit-product-drawer-7" />
            <h3 v-else
              @click="fullLock ? undefined : (titleEditing = true)"
              :title="fullLock ? undefined : 'Click to rename'"
              :style="{ cursor: fullLock ? 'default' : 'text' }" class="wx-edit-product-drawer-8">
              {{ title || product.title || (isBundle ? "[bundle]" : "[product name]") }}
              <span v-if="!fullLock" class="wx-edit-product-drawer-9">
                <IconEdit :size="14" :style="{ strokeWidth: 2 }" />
              </span>
            </h3>
            <span v-if="isBundle" class="wx-edit-product-drawer-10">
              <BundleStackIcon :size="12" color="#2563eb" />
              Bundle
            </span>
            <span v-else :style="{ color: settingBadge.color }" class="wx-edit-product-drawer-11">{{ settingBadge.label }}</span>
          </div>
          <div class="wx-cross-store-pending-18">
            {{ product.subtitle || "Adjust settings, placement and profit margins." }}
          </div>
        </div>
        <button @click="onClose" class="wx-edit-product-drawer-12">
          <IconX :size="22" />
        </button>
      </div>

      <!-- Body (scrollable) -->
      <div class="wx-edit-product-drawer-13">
        <div v-if="fullLock" class="wx-edit-product-drawer-14">
          <span class="wx-edit-product-drawer-15">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
          <div class="wx-manage-store-workspace-4">
            <div class="wx-edit-product-drawer-16">This item has orders — changes are locked because it is made to order.</div>
            <div class="wx-choice-card-8">
              Team assignment, Category and Subcategory stay editable. If every order is cancelled, the remaining fields re-enable automatically.
            </div>
          </div>
        </div>
        <div v-if="!isBundle && designLock" :style="{ opacity: fullLock ? 0.5 : 1 }" class="wx-edit-product-drawer-17">
          <span class="wx-edit-product-drawer-18"><IconLock :size="15" /></span>
          <div class="wx-manage-store-workspace-4">
            <div class="wx-edit-product-drawer-19">Design &amp; customizations</div>
            <div class="wx-edit-product-drawer-20">Design is locked once an item is added to the store.</div>
          </div>
          <span class="wx-edit-product-drawer-21">LOCKED</span>
        </div>
        <div>
          <BundleEditBody v-if="isBundle"
            :items="bundleItems"
            :store="store"
            :locked="fullLock"
            :fund-on="drawerFundOn"
            :bundle-type="product.bundleType || 'all'"
            :bundle-required="bundleRequired"
            :bundle-supplied="bundleSupplied"
            :on-bundle-required="(v) => (bundleRequired = v)"
            :on-bundle-supplied="(v) => (bundleSupplied = v)"
            :bundle-profit="bundleProfit"
            :on-bundle-profit="updateBundleProfit"
            :bundle-hidden="bundleHidden"
            :on-bundle-hidden="(v) => (bundleHidden = v)"
            :hide-retail="bundleHideRetail"
            :on-hide-retail="(v) => (bundleHideRetail = v)"
            :free-shipping="bundleFreeShip"
            :on-free-shipping="(v) => (bundleFreeShip = v)"
            :item-pricings="itemPricings"
            :expanded-id="expandedItemId"
            :on-toggle-expanded="(id) => (expandedItemId = expandedItemId === id ? null : id)"
            :on-update-item-pricing="updateItemPricing" />
          <template v-else>
            <!-- Category & team behavior — TR/TS are behavioral controls beside the Category fields -->
            <div :style="{ border: '1px solid ' + (fullLock ? '#0e0e10' : '#ececf0'), borderRadius: '8px' }" class="wx-edit-product-drawer-22">
              <span v-if="fullLock" class="wx-edit-product-drawer-23">STILL EDITABLE</span>
              <div class="wx-edit-product-drawer-16">Category</div>
              <div class="wx-edit-product-drawer-24">How this product is grouped on the storefront. Manage the list in Workspace Settings → Product Categories.</div>
              <div :style="fullLock ? { pointerEvents: 'none', opacity: 0.5 } : undefined">
                <div v-for="row in TOGGLE_ROWS" :key="row.key" class="wx-edit-product-drawer-25">
                  <BundleToggle :on="row.key === 'req' ? optRequired : optSupplied" :on-change="(v) => onToggleRow(row.key, v)" />
                  <span class="wx-toggle-3">{{ row.label }}</span>
                  <InfoTooltip :title="row.label" :body="row.tip" />
                </div>
              </div>
              <div class="wx-edit-product-drawer-26">
                <div>
                  <label class="wx-modal-config-sections-6">Category<span v-if="!teamOn" class="wx-modal-config-sections-7"> *</span></label>
                  <div v-if="teamOn" class="wx-modal-config-sections-8">
                    Team Gear
                    <span class="wx-configure-product-19"><IconLock :size="13" /></span>
                  </div>
                  <select v-else @change="prodCat = $event.target.value; prodSubcat = ''; catError = false;" :style="{ border: '1px solid ' + (catError ? '#e1251b' : '#d4d4d8'), borderRadius: '6px' }" class="wx-modal-config-sections-9">
                    <option value="" :selected="prodCat === ''">Select a category</option>
                    <option v-for="c in prodCats" :key="c.id" :value="c.name" :selected="c.name === prodCat">{{ c.name }}</option>
                  </select>
                </div>
                <div>
                  <label class="wx-modal-config-sections-6">Subcategory</label>
                  <select @change="prodSubcat = $event.target.value" :disabled="!prodCat || catSubs.length === 0" class="wx-modal-config-sections-10">
                    <option value="" :selected="prodSubcat === ''">{{ !prodCat ? "Pick a category first" : catSubs.length === 0 ? "No subcategories" : "No subcategory" }}</option>
                    <option v-for="s in catSubs" :key="s" :value="s" :selected="s === prodSubcat">{{ s }}</option>
                  </select>
                </div>
              </div>
              <div v-if="catError" class="wx-modal-config-sections-11">Select a category before saving — items no longer default to Fan Gear.</div>
              <div v-if="teamOn && !fullLock" class="wx-team-assign-prompt-13">Category is locked to Team Gear while Team Required or Team Supplied is on. Subcategory stays selectable.</div>
            </div>
            <!-- Price Settings -->
            <div :style="fullLock ? { pointerEvents: 'none', opacity: 0.5 } : {}" class="wx-configure-product-25">
              <div class="wx-configure-product-15">
                Price Settings
              </div>
              <div v-for="(size, i) in ['youth', 'adult']" :key="size" :style="{
                paddingTop: i > 0 ? '18px' : '0',
                borderTop: i > 0 ? '1px solid #ececf0' : '0',
                marginTop: i > 0 ? '18px' : '0'
              }">
                <div :style="{ gridTemplateColumns: drawerPriceGridCols }" class="wx-edit-product-drawer-27">
                  <div>SIZE</div>
                  <div>BASE COST</div>
                  <div>DEALER PROFIT</div>
                  <div>TEAM PROFIT</div>
                  <div v-if="drawerFundOn">FUNDRAISING</div>
                  <div>RETAIL</div>
                </div>
                <div :style="{ gridTemplateColumns: drawerPriceGridCols }" class="wx-edit-product-drawer-28">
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
                  <ProfitInput v-if="drawerFundOn"
                    :unit="pricing[size].fundUnit || '$'"
                    :value="pricing[size].fund ?? '0.00'"
                    :on-unit="(u) => updatePricing(size, 'fundUnit', u)"
                    :on-value="(v) => updatePricing(size, 'fund', v)" />
                  <div class="wx-general-info-44">${{ pricing[size].retail }}</div>
                </div>
              </div>
              <div class="wx-edit-product-drawer-29">
                <span>Retail price visible to customers</span>
                <span class="wx-edit-product-drawer-30">
                  <span><span class="wx-edit-product-drawer-31">YOUTH</span><span class="wx-create-group-modal-12">${{ pricing.youth.retail }}</span></span>
                  <span><span class="wx-edit-product-drawer-31">ADULT</span><span class="wx-create-group-modal-12">${{ pricing.adult.retail }}</span></span>
                </span>
              </div>
            </div>
          </template>
          <div v-if="store?.storeType === 'league'" :style="{ border: '1px solid ' + (fullLock ? '#0e0e10' : '#ececf0'), borderRadius: '8px' }" class="wx-edit-product-drawer-32">
            <span v-if="fullLock" class="wx-edit-product-drawer-23">STILL EDITABLE</span>
            <div class="wx-roster-assign-field-14">
              <span class="wx-general-info-44">Assign to Teams</span>
            </div>
            <div class="wx-edit-product-drawer-33">
              <span v-if="teamOn">Team Required and Team Supplied items must stay assigned to at least one Team.</span>
              <span v-else>Choose which Teams wear this product. Leave empty to make it <strong class="wx-create-group-modal-12">available league-wide</strong>.</span>
            </div>
            <RosterAssignField variant="dropdown" direction="down" :value="rosters" :on-change="(v) => (rosters = v)" accent="#e1251b" :min-one="teamOn" />
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="wx-create-league-modal-8">
        <button v-if="isBundle" @click="fullLock ? undefined : onDelete()" :title="fullLock ? 'This bundle has orders — its structure is locked' : undefined" :style="{ color: fullLock ? '#c4a29f' : '#e1251b', border: '1px solid ' + (fullLock ? '#f0dedd' : '#f1c4c2'), borderRadius: '6px', cursor: fullLock ? 'not-allowed' : 'pointer' }" class="wx-edit-product-drawer-34">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
          Delete Bundle
        </button>
        <button v-else @click="onDelete" class="wx-edit-product-drawer-35">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
          Delete Product
        </button>
        <button @click="handleSave" class="wx-edit-product-drawer-36">Save Changes</button>
      </div>
    </template>
  </aside>
  <TeamAssignPrompt
    :open="!!teamPrompt"
    :initial="rosters"
    :setting-label="optSupplied ? 'Team Supplied' : 'Team Required'"
    :on-close="() => (teamPrompt = null)"
    :on-confirm="(ids) => {
      rosters = ids;
      const a = teamPrompt && teamPrompt.apply;
      teamPrompt = null;
      if (a) a();
    }" />
</template>

<script>
// Vue conversion of EditProductDrawer (workspace asset 20) — right-side
// slide-out drawer for editing a product's team setting + pricing. Local
// state re-syncs when a new product opens (watch on product id). Source +
// order-state gating (July 2026): restricted sources lock design at add; any
// non-cancelled order locks everything except placement.
import { IconEdit, IconX, IconLock } from "../icons.js";
import CatalogPhoto from "../wizard/CatalogPhoto.vue";
import RosterAssignField from "../wizard/RosterAssignField.vue";
import TeamAssignPrompt from "../wizard/TeamAssignPrompt.vue";
import DefaultProductThumb from "../product-config/DefaultProductThumb.vue";
import BundleToggle from "../product-config/BundleToggle.vue";
import InfoTooltip from "../product-config/InfoTooltip.vue";
import ProfitInput from "../product-config/ProfitInput.vue";
import { defaultPricing } from "../product-config/product-photos.js";
import { pteLockState } from "./pte-shared.js";
import BundleStackIcon from "./BundleStackIcon.vue";
import BundleEditBody from "./BundleEditBody.vue";
import { defaultBundleProfit, bundleCardPricing } from "./bundle-shared.js";

const TOGGLE_ROWS = [
  { key: "req", label: "Team Required",
    tip: "Mandatory gear that rostered players must purchase to participate (e.g., home/away uniforms, warm-ups). The player is responsible for covering the full cost of these items at checkout." },
  { key: "sup", label: "Team Supplied",
    tip: "Mandatory participation gear that has already been paid for collectively (e.g., through team sign-up fees or fundraisers). Players must still select their sizes, but they will pay $0 for these items at checkout." },
];

export default {
  name: "WxEditProductDrawer",
  components: { IconEdit, IconX, IconLock, CatalogPhoto, RosterAssignField, TeamAssignPrompt, DefaultProductThumb, BundleToggle, InfoTooltip, ProfitInput, BundleStackIcon, BundleEditBody },
  props: { open: {}, product: {}, store: {}, onClose: Function, onSave: Function, onDelete: {}, onUnpublish: {} },
  data() {
    return {
      teamSetting: "team-required",
      title: "",
      titleEditing: false,
      optRequired: true,
      optSupplied: false,
      pricing: defaultPricing(),
      rosters: [],
      // 3.3 — store-item category assignment (Vault items are not categorized)
      prodCat: "",
      prodSubcat: "",
      // Bundle-specific state
      bundleRequired: true,
      bundleSupplied: false,
      itemPricings: {},
      expandedItemId: null,
      bundleProfit: defaultBundleProfit(),
      bundleHidden: false,
      bundleHideRetail: false,
      bundleFreeShip: false,
      catError: false,
      teamPrompt: null, // { apply } | null
      TOGGLE_ROWS,
    };
  },
  computed: {
    isBundle() { return !!this.product?.isBundle; },
    lock() { return this.product ? pteLockState(this.product, this.store) : "design"; },
    fullLock() { return this.lock === "full"; },
    designLock() { return this.lock !== "none"; },
    allProducts() { return this.store?.products || []; },
    bundleItems() {
      return this.isBundle
        ? (this.product.bundleItemIds || []).map((id) => this.allProducts.find((p) => p.id === id)).filter(Boolean)
        : [];
    },
    settingBadge() {
      return {
        "team-required": { label: "TEAM REQUIRED", color: "#e8590c" },
        "team-supplied": { label: "TEAM SUPPLIED", color: "#2944a8" },
        "fan-gear": { label: "FAN GEAR", color: "#1f7a44" },
      }[this.teamSetting] || { label: "TEAM REQUIRED", color: "#e8590c" };
    },
    drawerFundOn() { return this.store?.fundraisingEnabled !== false; },
    teamOn() { return this.optRequired || this.optSupplied; },
    prodCats() { return typeof window === "undefined" ? [] : (window.__prodCats || []); },
    catSubs() { return ((this.prodCats.find((c) => c.name === this.prodCat)) || {}).subs || []; },
    drawerPriceGridCols() { return this.drawerFundOn ? "60px 80px 1fr 1fr 1fr 80px" : "60px 80px 1fr 1fr 80px"; },
    productId() { return this.product?.id; },
  },
  watch: {
    // Sync local state when a new product opens
    productId() { this.syncFromProduct(); },
    titleEditing(v) {
      if (v) this.$nextTick(() => { if (this.$refs.titleInput) this.$refs.titleInput.focus(); });
    },
  },
  mounted() {
    this.syncFromProduct();
  },
  methods: {
    syncFromProduct() {
      const product = this.product;
      if (!product) return;
      const ts = product.teamSetting || "team-required";
      this.teamSetting = ts;
      this.title = product.title || "";
      this.titleEditing = false;
      this.optRequired = product.optRequired ?? ts === "team-required";
      this.optSupplied = product.optSupplied ?? ts === "team-supplied";
      this.pricing = product.pricing || defaultPricing();
      this.rosters = product.rosters || [];
      const tOn = (product.optRequired ?? ts === "team-required") || (product.optSupplied ?? ts === "team-supplied");
      this.prodCat = tOn ? "Team Gear" : (product.storeCategory || "");
      this.prodSubcat = product.storeSubcategory || "";
      this.catError = false;
      if (product.isBundle) {
        // Default toggles based on the bundle's own teamSetting; a bundle can be
        // both Required AND Supplied (independent switches).
        const bts = product.teamSetting || "team-required";
        this.bundleRequired = product.bundleRequired ?? bts === "team-required";
        this.bundleSupplied = product.bundleSupplied ?? bts === "team-supplied";
        // Initialize per-item pricing from each item's saved pricing.
        const init = {};
        (product.bundleItemIds || []).forEach((id) => {
          const it = this.allProducts.find((p) => p.id === id);
          if (it) init[id] = it.pricing || defaultPricing();
        });
        // Allow per-bundle overrides if previously saved.
        Object.assign(init, product.itemPricings || {});
        this.itemPricings = init;
        this.bundleProfit = product.bundleProfit || defaultBundleProfit();
        this.bundleHidden = !!product.hidden;
        this.bundleHideRetail = !!product.hideRetail;
        this.bundleFreeShip = !!product.freeShipping;
        const firstId = (product.bundleItemIds || [])[0];
        this.expandedItemId = firstId || null;
      }
    },
    updateBundleProfit(field, value) {
      this.bundleProfit = { ...this.bundleProfit, [field]: value };
    },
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
      this.pricing = next;
    },
    onToggleRow(key, v) {
      const apply = () => {
        // A product is Team Required OR Team Supplied — never both.
        if (key === "req") { this.optRequired = v; if (v) this.optSupplied = false; }
        else { this.optSupplied = v; if (v) this.optRequired = false; }
        // Toggling on locks Category to Team Gear (prior value discarded);
        // toggling both off unlocks it and requires a selection before save.
        if (v) { this.prodCat = "Team Gear"; this.prodSubcat = ""; this.catError = false; }
        else if (!(key === "req" ? this.optSupplied : this.optRequired)) { this.prodCat = ""; this.prodSubcat = ""; }
      };
      // League stores: TR/TS can't save without ≥1 assigned Team.
      if (v && this.store?.storeType === "league" && this.rosters.length === 0) { this.teamPrompt = { apply }; return; }
      apply();
    },
    handleSave() {
      const product = this.product;
      if (!product) return;
      if (this.isBundle) {
        // Persist bundle toggles + per-item pricing snapshots.
        // Also recompute the bundle card's price range.
        this.onSave({
          ...product,
          title: this.title.trim() || product.title,
          bundleRequired: this.bundleRequired, bundleSupplied: this.bundleSupplied,
          teamSetting: this.bundleRequired ? "team-required" : this.bundleSupplied ? "team-supplied" : "fan-gear",
          itemPricings: this.itemPricings,
          bundleProfit: this.bundleProfit,
          hidden: this.bundleHidden,
          hideRetail: this.bundleHideRetail,
          freeShipping: this.bundleFreeShip,
          rosters: this.rosters,
          // Card range comes off the bundle-derived customer price, so a Choice
          // bundle’s "from $X" is the cheapest option a shopper can actually buy.
          pricing: bundleCardPricing(
            this.bundleItems, this.itemPricings, this.bundleProfit, product.bundleType || "all",
            this.bundleSupplied, this.drawerFundOn
          ),
        });
        return;
      }
      // 2.4 — no invisible "blank = Fan Gear" fallback: category is required when
      // neither team setting is on.
      if (!this.teamOn && !this.prodCat) { this.catError = true; return; }
      // 4.2 — a TR/TS item in a League store can never be unassigned.
      if (this.teamOn && this.store?.storeType === "league" && this.rosters.length === 0) { this.teamPrompt = { apply: null }; return; }
      this.onSave({
        ...product,
        title: this.title.trim() || product.title,
        teamSetting: this.optRequired ? "team-required" : this.optSupplied ? "team-supplied" : "fan-gear",
        optRequired: this.optRequired, optSupplied: this.optSupplied,
        storeCategory: this.teamOn ? "Team Gear" : this.prodCat, storeSubcategory: this.prodSubcat,
        rosters: this.rosters,
        pricing: this.pricing,
      });
    },
    // Per-bundle-item pricing updater (mirrors the non-bundle updatePricing logic).
    updateItemPricing(itemId, size, field, value) {
      const cur = this.itemPricings[itemId] || defaultPricing();
      const next = { ...cur, [size]: { ...cur[size], [field]: value } };
      const baseNum = parseFloat(next[size].base) || 0;
      const dealerNum = parseFloat(next[size].dealer) || 0;
      const teamNum = parseFloat(next[size].team) || 0;
      const dealerAmt = next[size].dealerUnit === "$" ? dealerNum : baseNum * dealerNum / 100;
      const teamAmt = next[size].teamUnit === "$" ? teamNum : baseNum * teamNum / 100;
      next[size].retail = (baseNum + dealerAmt + teamAmt).toFixed(2);
      this.itemPricings = { ...this.itemPricings, [itemId]: next };
    },
  },
};
</script>

<template>
  <!-- ── Embedded workspace layout: icon side-rail + content, no header/tab strip ── -->
  <div v-if="embedded" class="wx-dashboard-1">
    <StoreSideNav :tab="tab" :on-change="(t) => (tab = t)" :badges="badges" :store="store" />
    <div :ref="setInertRef" :style="{ opacity: readOnly ? 0.72 : 1 }" class="wx-dashboard-2">
      <!-- Page header (24/800) + Settings sub-nav pills -->
      <div :style="INT ? { marginBottom: (tab === 'products' || tab === 'orders') ? '12px' : '24px' } : undefined" :class="INT ? 'wx-my-logos-modal-14' : 'wx-dashboard-3'">
        <h1 :data-screen-label="tab" class="wx-dashboard-4">
          {{ tab === "general" ? "Settings"
            : tab === "payouts" ? "Reports"
            : tab === "roster" ? ((store && store.storeType === "league") ? "My Teams" : "My Team")
            : tab === "products" ? "Products"
            : "Orders" }}
        </h1>
      </div>
      <div v-if="tab === 'general'" class="wx-dashboard-5">
        <StoreSettingsNav :store="store" :value="settingsSection" :on-change="(v) => (settingsSection = v)" />
        <div class="wx-manage-store-workspace-4">
          <GeneralInfo :store="store" :on-update-store="onUpdateStore" :org="org" :set-org="setOrgFn" :manager-focus="managerFocus" :on-create-template="onCreateTemplate" :section="settingsSection" />
          <CatalogPolicySection v-if="settingsSection === 'catalog'" :store="store" :on-update="onUpdateStore" />
        </div>
      </div>
      <template v-else>
        <OrdersTabV2 v-if="tab === 'orders'" :store="store" :org="org" :set-org="setOrgFn" :pending-jump="pendingJump" :all-orders-jump="allOrdersJump" :pending-tab-jump="pendingTabJump" :on-sub-view="(s) => markViewed({ ['sub_' + s]: true })" />
        <PayoutsTab v-if="tab === 'payouts'" :store="store" :on-view-all-orders="() => { tab = 'orders'; allOrdersJump = allOrdersJump + 1; }" :on-view-pending-orders="() => { tab = 'orders'; pendingTabJump = pendingTabJump + 1; }" />
        <ProductsTab v-if="tab === 'products'" :store="store" :on-customize="onCustomize" :on-products-change="onProductsChange" :simulate-orders="simulateOrders" />
        <RosterTab v-if="tab === 'roster'" :start-empty="!!store.__fresh" :store="store" :org="org" :set-org="setOrgFn" :manager-gated="managerGated" :on-manage-managers="jumpToManagers" />
      </template>
    </div>
    <LaunchStoreModal
      :open="showLaunchModal"
      :on-close="() => (showLaunchModal = false)"
      :on-confirm="confirmLaunch" />
    <LaunchSuccessModal
      :open="showSuccessModal"
      :store="store"
      :on-close="() => (showSuccessModal = false)"
      :on-view-store="() => { showSuccessModal = false; onViewStore && onViewStore(store); }"
      :on-stay-in-editor="() => (showSuccessModal = false)" />
  </div>

  <div v-else class="wx-dashboard-6">
    <!-- Header -->
    <div class="wx-roster-assign-field-8">
      <div class="wx-feature-gate-7">
        <img v-if="store.teamLogo?.url" :src="store.teamLogo.url" alt="" class="wx-dashboard-7" />
        <div v-else :style="{ background: store.teamLogo?.color || '#e1e2dd', color: store.teamLogo?.color ? '#fff' : '#6b6b72' }" class="wx-dashboard-8">
          {{ store.teamLogo?.mono || store.teamName?.[0]?.toUpperCase() || "T" }}
        </div>
        <h1 class="wx-dashboard-9">
          {{ store.teamName || "[TEAM NAME]" }}
        </h1>
      </div>
      <LiveStoreControls v-if="isLive"
        :store="store"
        :live-stores="liveStores || []"
        :on-view-store="() => onViewStore && onViewStore(store)"
        :on-switch-store="(id) => onSwitchStore && onSwitchStore(id)"
        :on-set-status="(status) => onSetStatus && onSetStatus(store.id, status)" />
      <button v-else data-tour="launch-btn" :disabled="!canLaunch" @click="canLaunch && (showLaunchModal = true)" :style="{ background: canLaunch ? '#0e0e10' : '#ececf0', color: canLaunch ? '#fff' : '#9a9aa1', border: `1px solid ${canLaunch ? '#0e0e10' : '#ececf0'}`, borderRadius: '4px', cursor: canLaunch ? 'pointer' : 'not-allowed' }" class="wx-dashboard-10" :title="canLaunch ? 'Launch this team store' : 'Add at least one product to launch your store'">LAUNCH STORE</button>
    </div>

    <!-- Tabs -->
    <div class="wx-dashboard-11">
      <span aria-hidden="true" :style="{ left: pxOrZero(tabIndicator.left), width: pxOrZero(tabIndicator.width) }" class="wx-dashboard-12" />
      <button v-for="t in tabs" :key="t.id" @click="tab = t.id"
        :ref="(el) => { tabBtnRefs[t.id] = el; }"
        :data-tour="t.id === 'products' ? 'tab-products' : t.id === 'roster' ? 'tab-roster' : undefined"
        :style="{ fontSize: '13px', fontWeight: tab === t.id ? 700 : 500, color: tab === t.id ? '#0e0e10' : '#6b6b72' }" class="wx-dashboard-13">
        {{ t.label }}
        <TabDot :show="t.dot" />
      </button>
    </div>

    <template v-if="tab === 'general'">
      <GeneralInfo :store="store" :on-update-store="onUpdateStore" :org="org" :set-org="setOrgFn" :manager-focus="managerFocus" :on-create-template="onCreateTemplate" section="all" />
      <CatalogPolicySection :store="store" :on-update="onUpdateStore" />
    </template>
    <OrdersTabV2 v-if="tab === 'orders'" :store="store" :org="org" :set-org="setOrgFn" :pending-jump="pendingJump" :all-orders-jump="allOrdersJump" :pending-tab-jump="pendingTabJump" :on-sub-view="(s) => markViewed({ ['sub_' + s]: true })" />
    <PayoutsTab v-if="tab === 'payouts'" :store="store" :on-view-all-orders="() => { tab = 'orders'; allOrdersJump = allOrdersJump + 1; }" :on-view-pending-orders="() => { tab = 'orders'; pendingTabJump = pendingTabJump + 1; }" />
    <ProductsTab v-if="tab === 'products'" :store="store" :on-customize="onCustomize" :on-products-change="onProductsChange" :simulate-orders="simulateOrders" />
    <RosterTab v-if="tab === 'roster'" :start-empty="!!store.__fresh" :store="store" :org="org" :set-org="setOrgFn" :manager-gated="managerGated" :on-manage-managers="jumpToManagers" />

    <LaunchStoreModal
      :open="showLaunchModal"
      :on-close="() => (showLaunchModal = false)"
      :on-confirm="confirmLaunch" />
    <LaunchSuccessModal
      :open="showSuccessModal"
      :store="store"
      :on-close="() => (showSuccessModal = false)"
      :on-view-store="() => { showSuccessModal = false; onViewStore && onViewStore(store); }"
      :on-stay-in-editor="() => (showSuccessModal = false)" />
  </div>
</template>

<script>
// Vue conversion of Dashboard (workspace asset 19) — the per-store dashboard
// shell. Shared roster structure + manager mapping is lifted here so the
// Settings tab's "Team Manager & Freight Mapping" and the Rosters tab mirror
// each other live (both read/write the same org object). The inline
// `tabContent`/`launchModals` fragments are expanded per layout branch.
import StoreSideNav from "../../components/workspace/store-workspace/StoreSideNav.vue";
import TabDot from "../../components/workspace/dashboard/TabDot.vue";
import PayoutsTab from "../../components/workspace/dashboard/PayoutsTab.vue";
import { loadBadgeState, saveBadgeState } from "../../components/workspace/dashboard/badges.js";
import LaunchStoreModal from "../../components/workspace/launch/LaunchStoreModal.vue";
import LaunchSuccessModal from "../../components/workspace/launch/LaunchSuccessModal.vue";
import LiveStoreControls from "../../components/workspace/launch/LiveStoreControls.vue";
import GeneralInfo from "../../components/workspace/settings/GeneralInfo.vue";
import StoreSettingsNav from "../../components/workspace/settings/StoreSettingsNav.vue";
import CatalogPolicySection from "../../components/workspace/settings/CatalogPolicySection.vue";
import OrdersTabV2 from "../../components/workspace/orders/OrdersTabV2.vue";
import ProductsTab from "../../components/workspace/products/ProductsTab.vue";
import RosterTab from "../../components/workspace/roster/RosterTab.vue";
import { makeRosterOrg } from "../../components/workspace/roster/roster-org.js";
import { INTEGRATION } from "../../components/workspace/integration.js";

export default {
  name: "WxDashboard",
  components: { StoreSideNav, TabDot, PayoutsTab, LaunchStoreModal, LaunchSuccessModal, LiveStoreControls, GeneralInfo, StoreSettingsNav, CatalogPolicySection, OrdersTabV2, ProductsTab, RosterTab },
  props: { store: {}, onBack: {}, onCustomize: {}, initialTab: {}, onProductsChange: {}, simulateOrders: {}, liveStores: {}, onLaunch: {}, onSwitchStore: {}, onSetStatus: {}, onViewStore: {}, onUpdateStore: {}, onCreateTemplate: {}, embedded: { type: Boolean, default: false }, readOnly: { type: Boolean, default: false } },
  data() {
    return {
      INT: INTEGRATION.on,
      tab: this.initialTab || "general",
      org: makeRosterOrg(this.store, !!this.store.__fresh),
      managerFocus: null, // {groupId, rosterId, n}
      // Settings page sub-nav (embedded workspace): Store Settings | Distribution & Fulfillment
      settingsSection: "store",
      showLaunchModal: false,
      showSuccessModal: false,
      // Bumped whenever something requests a jump to a specific pending order, so
      // OrdersTabV2 can react and open that order's drawer.
      pendingJump: 0,
      // Bumped to request a jump to the Orders tab's "All Orders" sub-tab.
      allOrdersJump: 0,
      // Bumped to request a jump to the Orders tab's "Pending Orders" sub-tab (no drawer).
      pendingTabJump: 0,
      // ─── Tab badges (Cody's matrix) ───
      viewed: loadBadgeState(this.store.id),
      tabBtnRefs: {},
      tabIndicator: { left: 0, width: 0 },
    };
  },
  computed: {
    managerGated() { return this.store.storeType === "league" && (this.store.distributionModel || "coach") === "coach"; },
    canLaunch() { return (this.store.products || []).length > 0; },
    isLive() { return !!this.store.live; },
    ordersCleared() { return this.viewed.ordersTab && this.viewed.sub_pending && this.viewed.sub_all; },
    productsCleared() { return (this.store.products?.length || 0) >= 1; },
    tabs() {
      return [
        { id: "general", label: "Settings", dot: !this.viewed.general },
        { id: "orders", label: "Orders", dot: !this.ordersCleared },
        { id: "products", label: "Products", dot: !this.productsCleared },
        { id: "roster", label: (this.store && this.store.storeType === "league") ? "My Teams" : "My Team", dot: !this.viewed.roster },
        { id: "payouts", label: "Reports", dot: !this.viewed.payouts }];
    },
    badges() {
      return {
        general: !this.viewed.general,
        orders: !this.ordersCleared,
        products: !this.productsCleared,
        roster: !this.viewed.roster,
        payouts: !this.viewed.payouts,
      };
    },
    storeId() { return this.store.id; },
    storeLive() { return this.store.live; },
  },
  watch: {
    initialTab() { if (this.initialTab) this.tab = this.initialTab; },
    tab() {
      // Notify the onboarding tour which dashboard tab is active so it can advance.
      window.dispatchEvent(new CustomEvent("tour:dashboard-tab", { detail: this.tab }));
      this.markTabViewed();
      this.$nextTick(() => this.syncTabIndicator());
    },
    storeId() { this.viewed = loadBadgeState(this.store.id); },
    storeLive() { this.installLaunchHooks(); },
  },
  mounted() {
    window.dispatchEvent(new CustomEvent("tour:dashboard-tab", { detail: this.tab }));
    window.__goToPendingOrder = () => { this.tab = "orders"; this.pendingJump = this.pendingJump + 1; };
    this.installLaunchHooks();
    this.markTabViewed();
    this.syncTabIndicator();
  },
  beforeUnmount() {
    delete window.__goToPendingOrder;
    delete window.__goToDashTab;
    delete window.__openLaunchModal;
  },
  methods: {
    // React renders numeric 0 style values unitless.
    pxOrZero(n) { return n === 0 ? "0" : n + "px"; },
    // Prop-typed as {} upstream; keep the dual-form updater contract.
    setOrgFn(v) { this.org = typeof v === "function" ? v(this.org) : v; },
    // Hooks for the onboarding checklist to drive navigation / launch.
    installLaunchHooks() {
      window.__goToDashTab = (t) => (this.tab = t);
      window.__openLaunchModal = () => { if (!this.store.live) this.showLaunchModal = true; };
    },
    jumpToManagers(groupId, rosterId) {
      this.managerFocus = { groupId, rosterId, n: Date.now() };
      this.settingsSection = "distribution";
      this.tab = "general";
    },
    markViewed(patch) {
      const prev = this.viewed;
      const changed = Object.keys(patch).some((k) => prev[k] !== patch[k]);
      if (!changed) return;
      const next = { ...prev, ...patch };
      saveBadgeState(this.store.id, next);
      this.viewed = next;
    },
    // Clear-on-view for General / Payouts / Roster; Orders marks its main tab
    // (sub-tabs report separately via onSubView).
    markTabViewed() {
      const tab = this.tab;
      if (tab === "general") this.markViewed({ general: true });
      else if (tab === "payouts") this.markViewed({ payouts: true });
      else if (tab === "roster") this.markViewed({ roster: true });
      else if (tab === "orders") this.markViewed({ ordersTab: true });
    },
    syncTabIndicator() {
      const btn = this.tabBtnRefs[this.tab];
      if (btn) this.tabIndicator = { left: btn.offsetLeft, width: btn.offsetWidth };
    },
    setInertRef(el) {
      if (el) { if (this.readOnly) el.setAttribute("inert", ""); else el.removeAttribute("inert"); }
    },
    confirmLaunch() {
      this.showLaunchModal = false;
      this.onLaunch && this.onLaunch(this.store.id);
      this.showSuccessModal = true;
    },
  },
};
</script>

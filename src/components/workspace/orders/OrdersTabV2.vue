<template>
  <div class="wx-products-tab-4">
    <div class="wx-dashboard-5">
      <SectionSideNav :items="orderNav" :value="sub" :on-change="(v) => (sub = v)" />
      <div class="wx-manage-store-workspace-4">
        <div v-if="sub !== 'all'" class="wx-all-orders-experience-1">
          <AllOrdersToolbar
            :sort="sort" :on-sort="(v) => (sort = v)"
            :filter="filter" :on-filter="(v) => (filter = v)"
            :search="search" :on-search="(v) => (search = v)"
            :show-filter="false" :show-date="false" :show-export="false" />
        </div>

        <AllOrdersExperience v-if="sub === 'all'"
          :orders="allOrders"
          :columns="allOrdersCols"
          :store="store"
          :on-open="(o) => (openOrder = { ...o, kind: o.orderType })" />
        <template v-if="sub === 'pending'">
          <OrdersEmpty v-if="pendingGroups.length === 0" sub="pending" :search="search" />
          <PendingOrdersList v-else
            :groups="pendingGroups"
            :store="store"
            :org="org"
            :on-open="(o) => (openOrder = { ...o, kind: 'pending' })"
            :on-submit="(grps) => { if (grps && grps.length) requestSubmit(grps); }" />
        </template>
      </div>
    </div>

    <OrderDetailDrawer v-if="openOrder" :order="openOrder" :store="store" :on-close="() => (openOrder = null)" />
    <AssignManagersModal v-if="assignGate"
      :gate="assignGate.gate"
      :org="org"
      :store="store"
      :on-close="() => (assignGate = null)"
      :on-complete="completeAssign" />
    <SubmitOrderModal
      :open="!!submitGroups"
      :groups="submitGroups || []"
      :store="store"
      :on-close="() => (submitGroups = null)"
      :on-confirm="({ itemCount }) => {
        submitGroups = null;
        toast = itemCount === 1 ? 'Order submitted' : `${itemCount} orders submitted`;
      }" />

    <Toast :message="toast" :on-done="() => (toast = null)" />
  </div>
</template>

<script>
// Vue conversion of OrdersTabV2 (workspace asset 22) — top-level Orders tab.
// Freight gate: submitting pending orders from a group whose fulfillment
// routing is unresolved opens the assign-managers modal instead.
import Toast from "../Toast.vue";
import SectionSideNav from "../settings/SectionSideNav.vue";
import AssignManagersModal from "../roster/AssignManagersModal.vue";
import { freightGateFor } from "../roster/roster-org.js";
import AllOrdersToolbar from "./AllOrdersToolbar.vue";
import AllOrdersExperience from "./AllOrdersExperience.vue";
import OrdersEmpty from "./OrdersEmpty.vue";
import PendingOrdersList from "./PendingOrdersList.vue";
import OrderDetailDrawer from "./OrderDetailDrawer.vue";
import SubmitOrderModal from "./SubmitOrderModal.vue";
import { makeOrdersDataset } from "./orders-dataset.js";
import { makeAllOrdersColumns } from "./orders-columns.js";
import { orderSortValue } from "./orders-shared.js";

export default {
  name: "WxOrdersTabV2",
  components: { Toast, SectionSideNav, AssignManagersModal, AllOrdersToolbar, AllOrdersExperience, OrdersEmpty, PendingOrdersList, OrderDetailDrawer, SubmitOrderModal },
  props: { store: {}, org: {}, setOrg: {}, pendingJump: {}, allOrdersJump: {}, pendingTabJump: {}, onSubView: {} },
  data() {
    return {
      sub: "all",
      assignGate: null, // { gate, grps }
      search: "", sort: "none", filter: "none",
      openOrder: null, toast: null, submitGroups: null,
    };
  },
  computed: {
    data() {
      return this.store?.seeded
        ? makeOrdersDataset(this.store)
        : { myOrders: [], fanOrders: [], pending: [] };
    },
    // All Orders = rep-placed (My) + fan-placed (Fan), tagged so the table can
    // badge each row's origin.
    allOrders() {
      return [
        ...(this.data.myOrders || []).map((o) => ({ ...o, orderType: "my" })),
        ...(this.data.fanOrders || []).map((o) => ({ ...o, orderType: "fan" }))];
    },
    allOrdersCols() { return makeAllOrdersColumns(); },
    // Pending groups: search-filter rows, then sort within each group.
    pendingGroups() {
      return (this.data.pending || [])
        .map((g) => {
          let rows = (g.rows || []).filter((o) => this.filterFn(o));
          if (this.sort !== "none") {
            const sort = this.sort;
            rows = [...rows].sort((a, b) => {
              const va = orderSortValue(a, sort), vb = orderSortValue(b, sort);
              if (typeof va === "number" && typeof vb === "number") return va - vb;
              return String(va).localeCompare(String(vb));
            });
          }
          return { ...g, rows };
        })
        .filter((g) => g.rows.length > 0);
    },
    // Pending count for the sub-tab badge (all rows across shipping groups, unfiltered).
    pendingCount() { return (this.data.pending || []).reduce((n, g) => n + ((g.rows || []).length), 0); },
    orderNav() {
      return [
        { id: "all", label: "All Orders", desc: "Every rep and fan order" },
        { id: "pending", label: "Pending Orders", desc: "Awaiting MOQ & submission", count: this.pendingCount }];
    },
  },
  watch: {
    // Report each viewed sub-tab up so the Orders badge can clear once all
    // have been seen. Fires on mount with the default sub and on changes.
    sub() { this.onSubView && this.onSubView(this.sub); },
    // When the Products tab asks us to jump to a pending order (e.g. after the
    // user clicks "Go to Pending Orders" in the active-orders warning), switch to
    // the Pending sub-tab and open the first pending order's drawer.
    pendingJump() { this.applyPendingJump(); },
    // Jump to the All Orders sub-tab when requested (e.g. from the Reports KPI).
    allOrdersJump() { if (this.allOrdersJump) this.sub = "all"; },
    // Jump to the Pending Orders sub-tab when requested (e.g. from the Reports KPI).
    pendingTabJump() { if (this.pendingTabJump) this.sub = "pending"; },
  },
  mounted() {
    this.onSubView && this.onSubView(this.sub);
    this.applyPendingJump();
    if (this.allOrdersJump) this.sub = "all";
    if (this.pendingTabJump) this.sub = "pending";
  },
  methods: {
    applyPendingJump() {
      if (!this.pendingJump) return;
      this.sub = "pending";
      const firstGroup = this.data.pending?.[0];
      const firstRow = firstGroup?.rows?.[0];
      if (firstRow) {
        this.openOrder = { ...firstRow, shippingGroup: firstGroup.shippingGroup, kind: "pending" };
      }
    },
    requestSubmit(grps, orgOverride) {
      const o = orgOverride || this.org;
      for (const g of grps) {
        const gate = freightGateFor(o, this.store, g.shippingGroup);
        if (gate) { this.assignGate = { gate, grps }; return; }
      }
      this.submitGroups = grps;
    },
    completeAssign(entries) {
      const org = this.org;
      const merged = { ...org, managers: { ...((org && org.managers) || {}), ...entries } };
      this.setOrg && this.setOrg((o) => ({ ...o, managers: { ...(o.managers || {}), ...entries } }));
      const grps = this.assignGate.grps;
      this.assignGate = null;
      this.requestSubmit(grps, merged); // auto-continue — next gate or the review modal
    },
    filterFn(o) {
      if (!this.search) return true;
      const s = this.search.toLowerCase();
      return [o.organization, o.customer, o.playerName, o.rep, o.webOrderNum, o.factoryOrderNum, o.cartName, o.product?.title]
        .filter(Boolean).some((v) => String(v).toLowerCase().includes(s));
    },
  },
};
</script>

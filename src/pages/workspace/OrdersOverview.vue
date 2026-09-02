<template>
  <div class="wx-orders-overview-2">
    <!-- heading row -->
    <div class="wx-orders-overview-3">
      <div>
        <button @click="onBack" class="wx-orders-overview-4"
          @mouseenter="$event.currentTarget.style.color = '#0e0e10'"
          @mouseleave="$event.currentTarget.style.color = '#6b6b72'">
          <IconChevronLeft :size="16" /> Back to overview
        </button>
        <h1 class="wx-orders-overview-5">Orders</h1>
        <div class="wx-orders-overview-6">
          Orders across all {{ stores.filter((s) => s.seeded).length || stores.length }} stores
        </div>
      </div>
    </div>

    <AllOrdersExperience
      :orders="all"
      :columns="cols"
      :store-for="(o) => o.__store"
      :on-open="(ord) => (openOrder = { ...ord, kind: ord.orderType })" />

    <OrderDetailDrawer v-if="openOrder" :order="openOrder" :store="openOrder.__store" :on-close="() => (openOrder = null)" />
    <Toast :message="toast" :on-done="() => (toast = null)" />
  </div>
</template>

<script>
// Vue conversion of OrdersOverview (workspace asset 13b) — cross-store Orders
// drill-down off the Overview Orders KPI. The original's unused
// `matches`/`filteredAll`/`noData` locals are not carried (the experience
// owns its own search); the unused `search` state is kept declared.
import { h } from "vue";
import Toast from "../../components/workspace/Toast.vue";
import { IconChevronLeft } from "../../components/workspace/icons.js";
import AllOrdersExperience from "../../components/workspace/orders/AllOrdersExperience.vue";
import OrderDetailDrawer from "../../components/workspace/orders/OrderDetailDrawer.vue";
import ProductCell from "../../components/workspace/orders/ProductCell.vue";
import StoreTag from "../../components/workspace/orders/StoreTag.vue";
import BlueLink from "../../components/workspace/orders/BlueLink.vue";
import DueDateCell from "../../components/workspace/orders/DueDateCell.vue";
import StatusBadge from "../../components/workspace/orders/StatusBadge.vue";
import { buildCrossStoreOrders } from "../../components/workspace/orders/cross-store.js";

export default {
  name: "WxOrdersOverview",
  components: { Toast, IconChevronLeft, AllOrdersExperience, OrderDetailDrawer },
  props: { stores: { default: () => [] }, onBack: Function },
  data() {
    return { search: "", openOrder: null, toast: null };
  },
  computed: {
    all() { return buildCrossStoreOrders(this.stores).all; },
    // All Orders columns — Store tag is inserted right after the product.
    cols() {
      return [
        { key: "product", label: "Product", w: "1.4fr", alwaysOn: true, render: (o) => h(ProductCell, { product: o.product, store: o.__store }), csv: (o) => o.product?.title || "" },
        { key: "store", label: "Store", w: "1.1fr", noClip: true, render: (o) => h(StoreTag, { store: o.__store }), csv: (o) => o.__store?.teamName || o.__store?.storeTitle || "" },
        { key: "organization", label: "Organization", w: "1fr", render: (o) =>
          h("div", { class: "wx-overview-dashboard-35" }, [h("span", null, o.organization)]),
        },
        { key: "factoryOrderNum", label: "Factory Order #", w: "1fr", render: (o) => h(BlueLink, null, () => o.factoryOrderNum) },
        { key: "webOrderNum", label: "Web Order #", w: "1fr", render: (o) => h(BlueLink, null, () => o.webOrderNum) },
        { key: "cartName", label: "Cart Name", w: "1fr" },
        { key: "customer", label: "Customer", w: ".9fr", render: (o) => o.customer || o.rep || "—" },
        { key: "sport", label: "Sport", w: ".8fr" },
        { key: "quantity", label: "Qty", w: ".5fr", align: "left", render: (o) => h("span", { class: "wx-orders-overview-1" }, o.quantity) },
        { key: "shippingGroup", label: "Shipping Group", w: ".9fr" },
        { key: "dueDate", label: "Due/Ship Date", w: "1.1fr", render: (o) => h(DueDateCell, { date: o.dueDate, status: o.status }) },
        { key: "status", label: "Status", w: "1.2fr", render: (o) => h(StatusBadge, { status: o.status, tracking: o.tracking }) },
      ];
    },
  },
};
</script>

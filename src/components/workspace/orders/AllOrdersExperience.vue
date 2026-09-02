<template>
  <div>
    <div class="wx-all-orders-experience-1">
      <slot name="toolbarLeft" />
      <AllOrdersToolbar
        :sort="sort" :on-sort="(v) => (sort = v)"
        :filter="filter" :on-filter="(v) => (filter = v)"
        :range="range" :on-range="(v) => (range = v)"
        :search="search" :on-search="(v) => (search = v)"
        :on-export="() => download(view, 'all-orders.csv')" />
    </div>

    <AllOrdersBulkBar
      :count="selCount"
      :on-export="() => download(selectedRows, 'selected-orders.csv')"
      :on-clear="() => (selected = {})" />

    <OrdersEmpty v-if="view.length === 0" sub="all" :search="search" />
    <template v-else>
      <AllOrdersRichTable
        :columns="visibleCols" :rows="paged" :key-for="keyFor"
        :store="store" :on-open="(o) => openWith(o, 'item')" :on-open-order-view="(o) => openWith(o, 'order')"
        :all-columns="columns" :hidden="hidden"
        :on-toggle-col="(k) => (hidden = { ...hidden, [k]: !hidden[k] })"
        :on-restore-cols="() => (hidden = {})"
        :selected="selected"
        :on-toggle-row="(k) => (selected = { ...selected, [k]: !selected[k] })"
        :on-toggle-all="toggleAll" />
      <AllOrdersPager
        :total="view.length" :page="page" :page-size="pageSize"
        :on-page="(n) => (page = n)" :on-page-size="(n) => { pageSize = n; page = 0; }" />
    </template>

    <Toast :message="toast" :on-done="() => (toast = null)" />
  </div>
</template>

<script>
// Vue conversion of AllOrdersExperience (workspace asset 22) — shared All
// Orders experience: owns search / sort / filter / date / column-visibility /
// selection / pagination. Used by both the workspace Orders → All Orders tab
// and the cross-store Overview All Orders page. React's `toolbarLeft` element
// prop becomes the "toolbarLeft" slot.
import Toast from "../Toast.vue";
import AllOrdersToolbar from "./AllOrdersToolbar.vue";
import AllOrdersBulkBar from "./AllOrdersBulkBar.vue";
import AllOrdersRichTable from "./AllOrdersRichTable.vue";
import AllOrdersPager from "./AllOrdersPager.vue";
import OrdersEmpty from "./OrdersEmpty.vue";
import { STATUS_STYLES } from "./status-styles.js";
import { orderMatchesFilter, orderSortValue, parseOrderDate } from "./orders-shared.js";

export default {
  name: "WxAllOrdersExperience",
  components: { Toast, AllOrdersToolbar, AllOrdersBulkBar, AllOrdersRichTable, AllOrdersPager, OrdersEmpty },
  props: { orders: {}, columns: {}, store: {}, onOpen: Function, storeFor: {} },
  data() {
    return {
      search: "", sort: "none", filter: "none",
      range: { start: "", end: "", due: "" },
      hidden: {}, selected: {}, page: 0, pageSize: 25, toast: null,
    };
  },
  computed: {
    view() {
      let out = this.orders.filter((o) => this.matches(o) && orderMatchesFilter(o, this.filter));
      const range = this.range;
      if (range.start) out = out.filter((o) => parseOrderDate(o.dueDate) >= new Date(range.start).getTime());
      if (range.end) out = out.filter((o) => parseOrderDate(o.dueDate) <= new Date(range.end).getTime());
      if (range.due) out = out.filter((o) => parseOrderDate(o.dueDate) === new Date(range.due).getTime());
      if (this.sort !== "none") {
        const sort = this.sort;
        out = [...out].sort((a, b) => {
          const va = orderSortValue(a, sort), bv = orderSortValue(b, sort);
          if (typeof va === "number" && typeof bv === "number") return va - bv;
          return String(va).localeCompare(String(bv));
        });
      }
      return out;
    },
    // Keep the page in range when the result set shrinks.
    pageCount() { return Math.max(1, Math.ceil(this.view.length / this.pageSize)); },
    paged() { return this.view.slice(this.page * this.pageSize, this.page * this.pageSize + this.pageSize); },
    visibleCols() { return this.columns.filter((c) => !this.hidden[c.key]); },
    selCount() { return Object.values(this.selected).filter(Boolean).length; },
    selectedRows() { return this.view.filter((o) => this.selected[this.keyFor(o)]); },
  },
  watch: {
    pageCount() { this.clampPage(); },
    page() { this.clampPage(); },
  },
  mounted() {
    this.clampPage();
  },
  methods: {
    clampPage() { if (this.page > this.pageCount - 1) this.page = 0; },
    keyFor(o) { return (o.__store?.id ? o.__store.id + "-" : "") + o.id; },
    matches(o) {
      if (!this.search) return true;
      const q = this.search.toLowerCase();
      return [o.__store?.teamName, o.__store?.storeTitle, o.organization, o.customer, o.rep,
        o.webOrderNum, o.factoryOrderNum, o.cartName, o.orderNum, o.sport, o.shippingGroup, o.product?.title]
        .filter(Boolean).some((v) => String(v).toLowerCase().includes(q));
    },
    toCSV(rows) {
      const head = this.visibleCols.map((c) => '"' + c.label + '"').join(",");
      const cell = (o, c) => {
        let v;
        if (c.csv) v = c.csv(o, this.storeFor ? this.storeFor(o) : this.store);
        else if (c.key === "status") v = STATUS_STYLES[o.status]?.label || o.status;
        else if (c.key === "store") v = o.__store?.teamName || o.__store?.storeTitle || "";
        else if (c.key === "product") v = o.product?.title || "";
        else v = o[c.key] ?? "";
        return '"' + String(v).replace(/"/g, '""') + '"';
      };
      const body = rows.map((o) => this.visibleCols.map((c) => cell(o, c)).join(",")).join("\n");
      return head + "\n" + body;
    },
    download(rows, name) {
      try {
        const blob = new Blob([this.toCSV(rows)], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        this.toast = `Exported ${rows.length} order${rows.length === 1 ? "" : "s"}`;
      } catch (e) { this.toast = "Export failed"; }
    },
    // All line items that belong to the same web order (used by the Order View).
    siblingsOf(o) {
      const sib = this.orders.filter((x) => x.webOrderNum === o.webOrderNum && (x.__store?.id || "") === (o.__store?.id || ""));
      return sib.length ? sib : [o];
    },
    openWith(o, initialView) { this.onOpen({ ...o, __initialView: initialView, __siblings: this.siblingsOf(o) }); },
    toggleAll() {
      const allOn = this.paged.length > 0 && this.paged.every((r) => this.selected[this.keyFor(r)]);
      const next = { ...this.selected };
      this.paged.forEach((r) => { next[this.keyFor(r)] = !allOn; });
      this.selected = next;
    },
  },
};
</script>

<template>
  <div class="wx-cross-store-pending-1">
    <div v-for="(g, gi) in groups" :key="(g.__store?.id || gi) + '-' + g.shippingGroup" class="wx-cross-store-pending-2">
      <!-- group header — Store tag is the cross-store identifier -->
      <div class="wx-cross-store-pending-3">
        <div class="wx-cross-store-pending-4">
          <div class="wx-cross-store-pending-5">
            <StoreTag :store="g.__store" size="lg" />
            <span class="wx-cross-store-pending-6">
              SHIPPING GROUP: {{ g.shippingGroup }}
            </span>
          </div>
          <div class="wx-feature-gate-7">
            <MinQuantityRing :pct="g.pct" />
            <div class="wx-cross-store-pending-7">
              <div class="wx-cross-store-pending-8">
                Minimum Quantity
                <span title="Below the factory minimum — a fee applies." class="wx-cross-store-pending-9">i</span>
              </div>
              <div class="wx-cross-store-pending-10">{{ g.pct }}%</div>
            </div>
          </div>
        </div>
        <div class="wx-cross-store-pending-11">
          <div class="wx-league-settings-20">
            <div class="wx-cross-store-pending-12">Minimum Quantity Fee</div>
            <div class="wx-cross-store-pending-13">${{ (g.fee || 0).toFixed(2) }}</div>
          </div>
          <button @click="submitGroup(g)" class="wx-cross-store-pending-14"
            @mouseenter="$event.currentTarget.style.background = '#e1251b'"
            @mouseleave="$event.currentTarget.style.background = '#0e0e10'">Submit Group</button>
        </div>
      </div>

      <!-- column headers -->
      <div :style="{ gridTemplateColumns: gridTemplate }" class="wx-cross-store-pending-15">
        <Checkbox :checked="g.rows.every((r) => checked[r.id])" :on-change="(v) => checkGroup(g, v)" />
        <div v-for="c in cols.slice(1)" :key="c.key" :style="{ textAlign: c.align || 'left' }">{{ c.label }}</div>
      </div>

      <!-- rows -->
      <div class="wx-tsp-gateway-1">
        <div v-for="(r, i) in g.rows" :key="r.id"
          @click="onOpen && onOpen({ ...r, __store: g.__store })"
          :style="{ gridTemplateColumns: gridTemplate, borderTop: i === 0 ? 'none' : '1px solid #f1f1f3' }" class="wx-cross-store-pending-16"
          @mouseenter="$event.currentTarget.style.background = '#fafafb'"
          @mouseleave="$event.currentTarget.style.background = '#fff'">
          <div @click.stop>
            <Checkbox :checked="!!checked[r.id]" :on-change="(v) => (checked = { ...checked, [r.id]: v })" />
          </div>
          <div class="wx-empty-state-7">
            <ProductThumbPair :product="r.product" :store="g.__store" :kind="r.product?.kind || 'jersey'" />
            <div class="wx-cross-store-pending-17">
              {{ (r.product?.title || "").toUpperCase() }}
            </div>
          </div>
          <div class="wx-cross-store-pending-18">{{ r.orderDate }}</div>
          <div class="wx-cross-store-pending-19">
            <div class="wx-summary-row-2">{{ r.customer }}</div>
            <div class="wx-cross-store-pending-20">{{ r.customerEmail }}</div>
          </div>
          <div class="wx-cross-store-pending-19">{{ r.size }}</div>
          <div class="wx-cross-store-pending-19">{{ r.factory }}</div>
          <div @click.stop><BlueLink>{{ r.orderNum }}</BlueLink></div>
        </div>
      </div>
    </div>

    <FloatingActionBar>
      <button v-if="selectedCount > 0" @click="submitSelected" class="wx-cross-store-pending-21">Submit Selected ({{ selectedCount }})</button>
      <button @click="submitAll" class="wx-cross-store-pending-22">Submit All</button>
    </FloatingActionBar>
  </div>
</template>

<script>
// Vue conversion of CrossStorePending (workspace asset 13b) — cross-store
// "Pending Orders": same construction as the per-store PendingOrdersList, but
// each shipping group is headed by a Store tag.
import Checkbox from "../Checkbox.vue";
import FloatingActionBar from "../dashboard/FloatingActionBar.vue";
import StoreTag from "./StoreTag.vue";
import MinQuantityRing from "./MinQuantityRing.vue";
import ProductThumbPair from "./ProductThumbPair.vue";
import BlueLink from "./BlueLink.vue";

const COLS = [
  { key: "check", label: "", w: "24px" },
  { key: "item", label: "Item", w: "1.5fr" },
  { key: "orderDate", label: "Order Date", w: "1fr" },
  { key: "customer", label: "Customer", w: "1.3fr" },
  { key: "size", label: "Size", w: ".6fr" },
  { key: "factory", label: "Factory", w: ".8fr" },
  { key: "orderNum", label: "Order #", w: "1fr" },
];

export default {
  name: "WxCrossStorePending",
  components: { Checkbox, FloatingActionBar, StoreTag, MinQuantityRing, ProductThumbPair, BlueLink },
  props: { groups: {}, onOpen: {}, onSubmit: {} },
  data() {
    return { checked: {}, cols: COLS };
  },
  computed: {
    gridTemplate() { return COLS.map((c) => c.w || "1fr").join(" "); },
    selectedCount() { return Object.values(this.checked).filter(Boolean).length; },
  },
  methods: {
    toLine(r) { return { id: r.id, product: r.product, size: r.size, qty: r.quantity || 1, customer: r.customer }; },
    checkGroup(g, v) {
      const n = { ...this.checked };
      g.rows.forEach((r) => { n[r.id] = v; });
      this.checked = n;
    },
    submitGroup(g) {
      this.onSubmit && this.onSubmit([{ shippingGroup: g.shippingGroup, fee: g.fee, pct: g.pct, store: g.__store, rows: g.rows.map(this.toLine) }]);
    },
    submitSelected() {
      const grps = this.groups.map((g) => ({ shippingGroup: g.shippingGroup, fee: g.fee, pct: g.pct, store: g.__store, rows: g.rows.filter((r) => this.checked[r.id]).map(this.toLine) })).filter((g) => g.rows.length);
      if (grps.length) this.onSubmit && this.onSubmit(grps);
    },
    submitAll() {
      const grps = this.groups.map((g) => ({ shippingGroup: g.shippingGroup, fee: g.fee, pct: g.pct, store: g.__store, rows: g.rows.map(this.toLine) }));
      this.onSubmit && this.onSubmit(grps);
    },
  },
};
</script>

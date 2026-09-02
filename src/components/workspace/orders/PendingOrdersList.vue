<template>
  <div class="wx-cross-store-pending-1">
    <div class="wx-pending-orders-list-1">
      <span class="wx-team-canvas-view-37"><IconBankInbox :size="15" /></span>
      <span class="wx-edit-product-modal-15">Containers are keyed to a division or team. Team-gear orders here also create <strong class="wx-step1-basics-46">bank-zone captures</strong> — review and commit proposed players in the My Teams tab.</span>
    </div>
    <div v-for="g in groups" :key="g.shippingGroup" class="wx-pending-orders-list-2">
      <!-- group header — team code + rosters -->
      <div class="wx-cross-store-pending-3">
        <div class="wx-pending-orders-list-3">
          <div class="wx-pending-orders-list-4">
            {{ g.title || `SHIPPING GROUP: ${g.shippingGroup}` }}
          </div>
          <div v-if="g.subtitle && g.subtitle !== 'Unassigned team'" class="wx-pending-orders-list-5">{{ g.subtitle }}</div>
          <div class="wx-pending-orders-list-6">
            <IconVan :size="15" :style="{ flexShrink: 0, color: '#71717a' }" />
            {{ shipLabel(g) }}
          </div>
        </div>
        <div class="wx-pending-orders-list-7">
          <div v-if="g.pct < 100" class="wx-pending-orders-list-8">
            <div class="wx-color-picker-popup-5">
              <MinQuantityRing :pct="g.pct" :size="16" :stroke-width="4" track="#e5e7eb" color="#f87171" />
              <div class="wx-tpl-product-card-1">
                <span class="wx-pending-orders-list-9">Minimum Quantity</span>
                <span class="wx-pending-orders-list-10">{{ g.pct }}%</span>
              </div>
            </div>
            <span :title="`Below the factory minimum — a $${(g.fee || 0).toFixed(2)} fee applies.`" class="wx-pending-orders-list-11">i</span>
          </div>
          <button @click="submitGroup(g)" class="wx-pending-orders-list-12"
            @mouseenter="$event.currentTarget.style.background = '#e1251b'"
            @mouseleave="$event.currentTarget.style.background = '#0e0e10'">Submit Group</button>
        </div>
      </div>

      <!-- column headers -->
      <div :style="{ gridTemplateColumns: gridTemplate }" class="wx-pending-orders-list-13">
        <Checkbox
          :checked="g.rows.every((r) => checked[r.id])"
          :on-change="(v) => checkGroup(g, v)" />
        <div v-for="c in cols.slice(1)" :key="c.key" :style="{ textAlign: c.align || 'left' }">{{ c.label }}</div>
      </div>

      <!-- rows -->
      <div class="wx-tsp-gateway-1">
        <div v-for="(r, i) in g.rows" :key="r.id"
          @click="onOpen && onOpen(r)"
          :style="{ gridTemplateColumns: gridTemplate, borderTop: i === 0 ? 'none' : '1px solid #f4f4f5' }" class="wx-cross-store-pending-16"
          @mouseenter="$event.currentTarget.style.background = '#fafafb'"
          @mouseleave="$event.currentTarget.style.background = '#fff'">
          <div @click.stop>
            <Checkbox :checked="!!checked[r.id]" :on-change="(v) => (checked = { ...checked, [r.id]: v })" />
          </div>
          <div class="wx-pending-orders-list-14">
            <ProductThumbPair :product="r.product" :store="store" :kind="r.product?.kind || 'jersey'" />
            <div class="wx-overview-dashboard-29">
              <div class="wx-pending-orders-list-15">{{ r.itemName || r.product?.title }}</div>
              <div v-if="r.itemName" class="wx-pending-orders-list-16">{{ r.product?.title }}</div>
            </div>
          </div>
          <div class="wx-pending-orders-list-17">{{ r.orderDate }}</div>
          <div class="wx-pending-orders-list-18">
            <div class="wx-pending-orders-list-19">{{ r.customer }}</div>
            <div class="wx-pending-orders-list-20">{{ r.customerEmail }}</div>
          </div>
          <div class="wx-pending-orders-list-18">
            <div class="wx-pending-orders-list-19">{{ r.teamInfo || store?.teamName }}</div>
            <div v-if="r.teamRoster" class="wx-pending-orders-list-20">{{ r.teamRoster }}</div>
          </div>
          <div class="wx-pending-orders-list-17">{{ r.player || "—" }}</div>
          <div v-if="INT"><span :style="pteChip(typeMeta(r)[1], typeMeta(r)[2], typeMeta(r)[3])">{{ typeMeta(r)[0] }}</span></div>
          <div v-else class="wx-pending-orders-list-17">{{ r.type || "Team Gear" }}</div>
          <div class="wx-pending-orders-list-17">{{ r.size }}</div>
          <div class="wx-pending-orders-list-17">{{ r.factory }}</div>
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
// Vue conversion of PendingOrdersList (workspace asset 22) — pending-order
// containers keyed to parent-or-team: league stores get one container per
// division plus one per unassigned team; single-team stores get one container.
import Checkbox from "../Checkbox.vue";
import { IconBankInbox } from "../icons.js";
import FloatingActionBar from "../dashboard/FloatingActionBar.vue";
import IconVan from "../roster/IconVan.vue";
import MinQuantityRing from "./MinQuantityRing.vue";
import ProductThumbPair from "./ProductThumbPair.vue";
import { INTEGRATION } from "../integration.js";
import { PTE_C, pteChip } from "../products/pte-shared.js";

const COLS = [
  { key: "check", label: "", w: "24px" },
  { key: "item", label: "Item", w: "1.4fr" },
  { key: "orderDate", label: "Order Date", w: "1fr" },
  { key: "customer", label: "Customer", w: "1.4fr" },
  { key: "teamInfo", label: "Team Info", w: "1.2fr" },
  { key: "player", label: "Player", w: "1fr" },
  { key: "type", label: "Type", w: ".8fr" },
  { key: "size", label: "Size", w: ".6fr" },
  { key: "factory", label: "Factory", w: ".7fr" }];

export default {
  name: "WxPendingOrdersList",
  components: { Checkbox, IconBankInbox, FloatingActionBar, IconVan, MinQuantityRing, ProductThumbPair },
  props: { groups: {}, store: {}, org: {}, onOpen: {}, onSubmit: {} },
  data() {
    return {
      INT: INTEGRATION.on, checked: {}, cols: COLS };
  },
  computed: {
    gridTemplate() { return COLS.map((c) => c.w || "1fr").join(" "); },
    selectedCount() { return Object.values(this.checked).filter(Boolean).length; },
  },
  methods: {
    pteChip,
    typeMeta(r) {
      const t = r.type || "Team Gear";
      return { "Team Required": ["REQUIRED", PTE_C.ink, "#fff"], "Team Supplied": ["SUPPLIED", PTE_C.z100, PTE_C.z700], "Fan Gear": ["FAN GEAR", "#fff", PTE_C.z500, { border: "1px solid " + PTE_C.z200 }] }[t] || ["TEAM GEAR", PTE_C.z100, PTE_C.z700];
    },
    // Normalize a pending row into a submission line item.
    toLine(r) { return { id: r.id, product: r.product, size: r.size, qty: r.quantity || 1, customer: r.customer }; },
    // Where this container's orders ship, from the group's fulfillment mode.
    shipLabel(g) {
      const key = String(g.shippingGroup || "").toLowerCase();
      const grp = ((this.org && this.org.groups) || []).find((x) => x.id.toLowerCase() === key);
      if (!grp) return "Shipping to league manager"; // unassigned teams
      const mode = ((this.org && this.org.modes) || {})[grp.id] || "league";
      return mode === "teams" ? "Shipping to team managers" : "Shipping to league manager";
    },
    // Build submission groups (dropping empty groups) from a row-predicate.
    buildGroups(keep) {
      return this.groups
        .map((g) => ({ shippingGroup: g.shippingGroup, title: g.title, fee: g.fee, pct: g.pct, rows: g.rows.filter(keep).map(this.toLine) }))
        .filter((g) => g.rows.length > 0);
    },
    checkGroup(g, v) {
      const n = { ...this.checked };
      g.rows.forEach((r) => { n[r.id] = v; });
      this.checked = n;
    },
    submitRow(r) { this.onSubmit && this.onSubmit(this.buildGroups((x) => x.id === r.id)); },
    submitGroup(g) { this.onSubmit && this.onSubmit([{ shippingGroup: g.shippingGroup, title: g.title, fee: g.fee, pct: g.pct, rows: g.rows.map(this.toLine) }]); },
    submitSelected() { this.onSubmit && this.onSubmit(this.buildGroups((x) => this.checked[x.id])); },
    submitAll() { this.onSubmit && this.onSubmit(this.buildGroups(() => true)); },
  },
};
</script>

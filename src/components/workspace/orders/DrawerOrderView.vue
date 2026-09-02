<template>
  <div class="wx-drawer-order-view-1">
    <!-- Summary card -->
    <div class="wx-drawer-order-view-2">
      <div class="wx-drawer-order-view-3">
        <OrderSummaryCell label="Order Submitted" :value="order.submitDate" />
        <OrderSummaryCell label="Order Subtotal" :value="order.pricing?.subtotal != null ? `$${order.pricing.subtotal.toFixed(2)}` : '—'" info />
        <OrderSummaryCell label="PO #" :value="order.poNumber" />
      </div>
      <div class="wx-drawer-order-view-4">
        <OrderSummaryCell label="Payment Terms" :value="order.paymentTerms || 'Net 30'" />
      </div>
      <div class="wx-drawer-order-view-5">
        <RepBlock :rep="order.repInfo" />
      </div>
      <div class="wx-drawer-order-view-6">
        <DeliveryBlock :delivery="order.delivery" />
      </div>
    </div>

    <!-- Line items grouped by shipping group -->
    <div class="wx-drawer-order-view-7">
      <div v-for="g in groupedItems" :key="g.group">
        <div class="wx--unused-tab-placeholder-2">Shipping Group: {{ g.group }}</div>
        <template v-for="(it, i) in g.rows" :key="it.id || i">
          <div v-if="i > 0" class="wx-kebab-menu-2" />
          <OrderViewItemRow :item="it" :store="store" :on-open="() => onOpenItem(it)" />
        </template>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of DrawerOrderView (workspace asset 22) — whole web order:
// summary + grouped line items.
import OrderSummaryCell from "./OrderSummaryCell.vue";
import RepBlock from "./RepBlock.vue";
import DeliveryBlock from "./DeliveryBlock.vue";
import OrderViewItemRow from "./OrderViewItemRow.vue";

export default {
  name: "WxDrawerOrderView",
  components: { OrderSummaryCell, RepBlock, DeliveryBlock, OrderViewItemRow },
  props: { order: {}, items: {}, store: {}, onOpenItem: Function },
  computed: {
    // Group the web order's line items by shipping group, in first-seen order.
    groupedItems() {
      const groups = [];
      const byKey = {};
      (this.items || []).forEach((it) => {
        const k = it.shippingGroup || "—";
        if (!byKey[k]) { byKey[k] = { group: k, rows: [] }; groups.push(byKey[k]); }
        byKey[k].rows.push(it);
      });
      return groups;
    },
  },
};
</script>

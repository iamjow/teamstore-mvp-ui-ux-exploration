<template>
  <div class="wx-order-view-item-status-2">
    <StatusBadge :status="item.status" />
    <template v-if="item.status === 'shipped' || item.status === 'delivered'">
      <div class="wx-overview-dashboard-66">
        <span class="wx-create-group-modal-12">{{ item.status === "delivered" ? "Delivered" : "Shipped" }}</span>{{ " " }}
        <span :style="{ color: '#1f7a3d' }">{{ item.shipDate || item.dueDate }}</span>
      </div>
      <a v-if="item.tracking" href="#" @click.prevent.stop class="wx-order-view-item-status-1">{{ item.tracking }}<IconExternal :size="13" /></a>
    </template>
    <template v-else-if="item.status === 'artwork-production'">
      <div class="wx-overview-dashboard-66">
        <span class="wx-create-group-modal-12">Ship Date</span>{{ " " }}
        <span :style="{ color: '#0e0e10' }">{{ item.shipDate || item.tempShipDate || item.dueDate }}</span>
      </div>
      <div class="wx-overview-dashboard-66">
        <span class="wx-create-group-modal-12">Now Estimated</span>{{ " " }}
        <span :style="{ color: '#b91c1c' }">{{ item.dueDate }}</span>
      </div>
      <a v-if="item.tracking" href="#" @click.prevent.stop class="wx-order-view-item-status-1">{{ item.tracking }}<IconExternal :size="13" /></a>
    </template>
    <div v-else-if="item.status === 'on-hold'" class="wx-overview-dashboard-66">
      <span class="wx-create-group-modal-12">Ship Date</span>{{ " " }}
      <span :style="{ color: '#0e0e10' }">{{ item.shipDate || item.tempShipDate || item.dueDate }}</span>
    </div>
    <template v-else>
      <div class="wx-overview-dashboard-66">
        <span class="wx-create-group-modal-12">Ship Date</span>{{ " " }}
        <span :style="{ color: '#0e0e10' }">{{ item.shipDate || item.tempShipDate || item.dueDate }}</span>
      </div>
      <a v-if="item.tracking" href="#" @click.prevent.stop class="wx-order-view-item-status-1">{{ item.tracking }}<IconExternal :size="13" /></a>
    </template>
  </div>
</template>

<script>
// Vue conversion of OrderViewItemStatus (workspace asset 22) — right-hand
// status/date column varies by the item's lifecycle stage. The inline
// `row()`/`tracking` helpers are expanded per branch.
import { IconExternal } from "../icons.js";
import StatusBadge from "./StatusBadge.vue";

export default {
  name: "WxOrderViewItemStatus",
  components: { IconExternal, StatusBadge },
  props: { item: {} },
};
</script>

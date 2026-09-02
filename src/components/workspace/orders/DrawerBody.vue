<template>
  <div class="wx-drawer-order-view-1">
    <div class="wx-drawer-body-1">
      <!-- left: art + stepper -->
      <div>
        <div class="wx-drawer-body-2">
          <OrderThumb :product="order.product || {}" size="big" />
        </div>
        <button class="wx-drawer-body-3"
          @mouseenter="$event.currentTarget.style.background = '#fafafb'"
          @mouseleave="$event.currentTarget.style.background = '#fff'">
          View PDF
        </button>
      </div>

      <!-- right: title + meta -->
      <div>
        <div class="wx-drawer-body-4">{{ order.product?.title }}</div>
        <div class="wx-drawer-body-5">{{ order.product?.colorway || "Navy Jerseys" }}</div>
        <div class="wx-drawer-body-6">
          <span class="wx-roster-player-table-16">Order Part ID#:</span>{{ " " }}
          <span class="wx-create-group-modal-7">{{ order.partId }}</span>
        </div>
        <StatusBadge :status="order.status" />

        <div class="wx-drawer-body-7">
          <MetaRow label="Quantity" :value="order.quantity" />
          <MetaRow label="Sport" :value="order.sport" />
          <MetaRow label="PO Number" :value="order.poNumber" />
          <MetaRow label="Tracking Number(s)"><BlueLink v-if="order.tracking">{{ order.tracking }}</BlueLink><template v-else>—</template></MetaRow>
          <MetaRow label="Temporary Ship Date" :value="order.tempShipDate" />
        </div>
      </div>
    </div>

    <!-- stepper full width -->
    <div class="wx-general-info-49">
      <ProgressStepper :order="order" />
    </div>

    <!-- delivery / rep / pricing -->
    <div class="wx-drawer-body-8">
      <DeliveryBlock :delivery="order.delivery" />
      <RepBlock :rep="order.repInfo" />
      <PricingBlock :pricing="order.pricing" />
    </div>
  </div>
</template>

<script>
// Vue conversion of DrawerBody (workspace asset 22) — item view.
import OrderThumb from "./OrderThumb.vue";
import StatusBadge from "./StatusBadge.vue";
import MetaRow from "./MetaRow.vue";
import BlueLink from "./BlueLink.vue";
import ProgressStepper from "./ProgressStepper.vue";
import DeliveryBlock from "./DeliveryBlock.vue";
import RepBlock from "./RepBlock.vue";
import PricingBlock from "./PricingBlock.vue";

export default {
  name: "WxDrawerBody",
  components: { OrderThumb, StatusBadge, MetaRow, BlueLink, ProgressStepper, DeliveryBlock, RepBlock, PricingBlock },
  props: { order: {}, store: {} },
};
</script>

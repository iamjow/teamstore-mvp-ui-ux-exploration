<template>
  <div :style="{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }" class="wx-progress-stepper-1">
    <!-- connecting line -->
    <div :style="{ left: `${100 / steps.length / 2}%`, right: `${100 / steps.length / 2}%` }" class="wx-progress-stepper-2" />
    <div :style="{ left: `${100 / steps.length / 2}%`, width: `calc((100% - ${100 / steps.length}%) * ${stageIndex / (steps.length - 1)})` }" class="wx-progress-stepper-3" />
    <div v-for="(s, i) in steps" :key="s.id" class="wx-progress-stepper-4">
      <div :style="{ background: i <= stageIndex ? '#0e0e10' : '#ececf0', color: i <= stageIndex ? '#fff' : '#6b6b72' }" class="wx-progress-stepper-5"><IconCheck v-if="i < stageIndex" :size="14" :style="{ strokeWidth: 3 }" /><template v-else>{{ i + 1 }}</template></div>
      <div :style="{ fontSize: '12px', fontWeight: i === stageIndex ? 700 : 500, color: i === stageIndex ? '#0e0e10' : '#6b6b72' }" class="wx-overview-dashboard-29">{{ s.label }}</div>
      <div v-if="s.sub" class="wx-progress-stepper-6">{{ s.sub }}</div>
    </div>
  </div>
</template>

<script>
// Vue conversion of ProgressStepper (workspace asset 22).
import { IconCheck } from "../icons.js";

export default {
  name: "WxProgressStepper",
  components: { IconCheck },
  props: { order: {} },
  computed: {
    steps() {
      const order = this.order;
      return [
        { id: "submit", label: "Submit Date", sub: order.submitDate },
        { id: "confirm", label: "Order Confirmed", sub: order.confirmedDate },
        { id: "artwork", label: "Artwork Production", sub: order.artworkDate },
        { id: "factory", label: "Factory Production", sub: order.factoryDate },
        { id: "ship", label: "Ship Date", sub: order.shipDate || `Temporary: ${order.tempShipDate || ""}` },
        { id: "delivery", label: "Delivery", sub: order.deliveryDate }];
    },
    stageIndex() {
      return {
        "submitted": 0,
        "order-confirmed": 1,
        "artwork-production": 2,
        "factory-production": 3,
        "shipped": 4,
        "delivered": 5,
        "on-hold": 2,
      }[this.order.status] ?? 0;
    },
  },
};
</script>

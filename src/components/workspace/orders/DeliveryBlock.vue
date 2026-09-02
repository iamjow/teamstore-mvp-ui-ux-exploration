<template>
  <div v-if="!delivery" />
  <div v-else>
    <div class="wx-delivery-block-1">
      <span class="wx-delivery-block-2">Delivery Information</span>
      <button title="Edit" class="wx-delivery-block-3">
        <IconEdit :size="14" />
      </button>
    </div>
    <div class="wx-delivery-block-4">
      <div class="wx-roster-player-table-16">{{ delivery.name }}</div>
      <div>{{ delivery.street }}</div>
      <div>{{ delivery.cityLine }}</div>
      <div class="wx-roster-group-modal-12">
        <a href="#" @click.prevent class="wx-drawer-header-4">{{ delivery.email }}</a>
      </div>
      <div>{{ delivery.phone }}</div>
    </div>
  </div>
</template>

<script>
// Vue conversion of DeliveryBlock (workspace asset 22).
import { IconEdit } from "../icons.js";

export default {
  name: "WxDeliveryBlock",
  components: { IconEdit },
  props: { delivery: {} },
};
</script>

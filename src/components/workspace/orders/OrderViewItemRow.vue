<template>
  <div @click="onOpen" class="wx-order-view-item-row-1">
    <div class="wx-my-logos-modal-14">
      <div v-if="item.isReorder" class="wx-loading-overlay-2"><span class="wx-pill-2">Reorder</span><span class="wx-pill-2">Legacy</span></div>
      <div class="wx-order-view-item-row-2">
        <img :src="orderPhotoFor(item.product)" :alt="item.product?.title || 'Uniform'" class="wx-edit-product-modal-7" />
      </div>
      <div class="wx-order-view-item-row-3">{{ item.product?.title }}</div>
      <button v-if="item.status === 'on-hold'" @click.stop class="wx-order-view-item-row-4">Fix Issue</button>
    </div>

    <div class="wx-order-view-item-row-5">
      <div><span class="wx-access-apply-form-8">Order Part ID #</span> <span>{{ item.partId }}</span></div>
      <div><span class="wx-access-apply-form-8">Description</span> <span>{{ item.product?.colorway || "—" }}</span></div>
      <div><span class="wx-access-apply-form-8">Sport</span> <span>{{ item.sport }}</span></div>
    </div>

    <div class="wx-order-view-item-row-5">
      <div><span class="wx-access-apply-form-8">Quantity</span> <span>{{ item.quantity }}</span></div>
      <div><span class="wx-access-apply-form-8">Item Price</span> <span>{{ item.pricing?.subtotal != null ? `$${item.pricing.subtotal.toFixed(2)}` : "—" }}</span></div>
      <div v-if="item.originalOrderId"><span class="wx-access-apply-form-8">Original Order ID</span> <span>{{ item.originalOrderId }}</span></div>
      <div v-if="item.originalPartId"><span class="wx-access-apply-form-8">Original Order Part ID</span> <span>{{ item.originalPartId }}</span></div>
    </div>

    <OrderViewItemStatus :item="item" />
  </div>
</template>

<script>
// Vue conversion of OrderViewItemRow (workspace asset 22). The inline
// `pill()` helper is expanded per call site.
import { orderPhotoFor } from "./order-photos.js";
import OrderViewItemStatus from "./OrderViewItemStatus.vue";

export default {
  name: "WxOrderViewItemRow",
  components: { OrderViewItemStatus },
  props: { item: {}, store: {}, onOpen: Function },
  methods: { orderPhotoFor },
};
</script>

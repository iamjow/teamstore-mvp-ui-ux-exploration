<template>
  <div v-if="product" @click="onClose" class="wx-product-delete-modal-1">
    <div @click.stop class="wx-product-delete-modal-2">
      <div class="wx-product-delete-modal-3">
        <span :style="{ background: locked ? PTE_C.rejBg : PTE_C.z100, color: locked ? PTE_C.redInk : PTE_C.ink }" class="wx-product-delete-modal-4">
          <IconAlert v-if="locked" :size="18" />
          <IconTrash v-else :size="18" />
        </span>
        <div>
          <div class="wx-product-delete-modal-5">
            {{ locked ? "This item has orders" : "Delete this product?" }}
          </div>
          <div class="wx-store-template-interstitial-9">
            {{ locked
              ? `“${product.title}” is made to order and can’t be deleted while it has open orders. Cancel the blocking orders from the Orders tab first — once every order is cancelled, delete is permitted.`
              : `“${product.title}” will be removed from this store’s catalog. This can’t be undone.` }}
          </div>
        </div>
      </div>
      <div class="wx-product-delete-modal-6">
        <template v-if="locked">
          <button @click="onClose" :style="btn('secondary')">Keep in Store</button>
          <button @click="onGoToOrders" :style="btn('primary')">Go to Orders</button>
        </template>
        <template v-else>
          <button @click="onClose" :style="btn('secondary')">Cancel</button>
          <button @click="onConfirm" :style="btn('danger')">Delete</button>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of ProductDeleteModal (workspace asset 28, pulled forward
// for phase 9) — delete / removal keyed to source + order state.
import { IconAlert, IconTrash } from "../icons.js";
import { pteLockState, PTE_C } from "./pte-shared.js";

export default {
  name: "WxProductDeleteModal",
  components: { IconAlert, IconTrash },
  props: { product: {}, store: {}, onClose: Function, onConfirm: Function, onGoToOrders: Function },
  data() {
    return { PTE_C };
  },
  computed: {
    locked() { return pteLockState(this.product, this.store) === "full"; },
  },
  methods: {
    btn(kind) {
      return {
        border: kind === "secondary" ? "1px solid " + PTE_C.z300 : "0", borderRadius: "6px", padding: "11px 20px", fontSize: "13px", fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
        background: kind === "danger" ? PTE_C.red : kind === "primary" ? PTE_C.ink : "#fff",
        color: kind === "secondary" ? PTE_C.ink : "#fff",
      };
    },
  },
};
</script>

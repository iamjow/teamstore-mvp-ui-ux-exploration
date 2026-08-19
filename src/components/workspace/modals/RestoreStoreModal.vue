<template>
  <Modal v-if="store" :open="open" :on-close="onClose" :width="480">
    <div class="wx-archive-store-modal-1">
      <div class="wx-archive-store-modal-2">
        <span class="wx-restore-store-modal-1">
          <IconCheck :size="19" :style="{ strokeWidth: 2.4 }" />
        </span>
        <h2 class="wx-archive-store-modal-4">Restore {{ store.teamName || store.storeTitle }}?</h2>
      </div>
      <p class="wx-archive-store-modal-5">Restoring this store will:</p>
      <ul class="wx-archive-store-modal-6">
        <li>Move it back into your active stores list</li>
        <li>Return it as a draft so you can review before re-opening</li>
        <li>Keep all retained order history and reports intact</li>
      </ul>
      <p class="wx-archive-store-modal-7">The storefront stays closed to buyers until you re-open it.</p>
    </div>
    <div class="wx-archive-store-modal-8">
      <Button variant="secondary" @click="onClose">Cancel</Button>
      <button @click="onConfirm" class="wx-restore-store-modal-2">
        <IconCheck :size="15" :style="{ strokeWidth: 2.4 }" /> Restore Store
      </button>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of RestoreStoreModal (workspace asset 11). Renders nothing
// without a store, like the original's early return.
import Modal from "../Modal.vue";
import Button from "../Button.vue";
import { IconCheck } from "../icons.js";

export default {
  name: "WxRestoreStoreModal",
  components: { Modal, Button, IconCheck },
  props: { open: Boolean, store: {}, onClose: Function, onConfirm: Function },
};
</script>

<template>
  <Modal v-if="store" :open="open" :on-close="onClose" :width="480">
    <div class="wx-archive-store-modal-1">
      <div class="wx-archive-store-modal-2">
        <span class="wx-archive-store-modal-3">
          <IconAlert :size="19" :style="{ strokeWidth: 2.2 }" />
        </span>
        <h2 class="wx-archive-store-modal-4">Archive {{ store.teamName || store.storeTitle }}?</h2>
      </div>
      <p class="wx-archive-store-modal-5">Archiving a store will:</p>
      <ul class="wx-archive-store-modal-6">
        <li>Hide the storefront from all buyers immediately</li>
        <li>Stop all new orders and close any active ordering window</li>
        <li>Remove it from your active stores list</li>
      </ul>
      <p class="wx-archive-store-modal-7">Order history and reports are retained. This can be undone by support.</p>
    </div>
    <div class="wx-archive-store-modal-8">
      <Button variant="secondary" @click="onClose">Cancel</Button>
      <button @click="onConfirm" class="wx-archive-store-modal-9">
        <IconTrash :size="14" :style="{ strokeWidth: 2.2 }" /> Archive Store
      </button>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of ArchiveStoreModal (workspace asset 11). Renders nothing
// without a store, like the original's early return.
import Modal from "../Modal.vue";
import Button from "../Button.vue";
import { IconAlert, IconTrash } from "../icons.js";

export default {
  name: "WxArchiveStoreModal",
  components: { Modal, Button, IconAlert, IconTrash },
  props: { open: Boolean, store: {}, onClose: Function, onConfirm: Function },
};
</script>

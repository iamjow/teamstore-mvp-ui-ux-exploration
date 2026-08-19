<template>
  <Modal :open="open" :on-close="onClose" :width="420">
    <div class="wx-cancel-confirm-modal-1">
      <div class="wx-step1-basics-43">
        <IconAlert :size="20" />
      </div>
      <h3 class="wx-cancel-confirm-modal-2">Discard this store?</h3>
      <p class="wx-cancel-confirm-modal-3">
        You'll lose any details you've entered. This can't be undone.
      </p>
      <div class="wx-step1-basics-50">
        <Button variant="ghost" @click="onClose">Keep Editing</Button>
        <Button variant="danger" @click="onConfirm">Discard</Button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of CancelConfirmModal (workspace asset 16).
import Modal from "../Modal.vue";
import Button from "../Button.vue";
import { IconAlert } from "../icons.js";

export default {
  name: "WxCancelConfirmModal",
  components: { Modal, Button, IconAlert },
  props: { open: Boolean, onClose: Function, onConfirm: Function },
};
</script>

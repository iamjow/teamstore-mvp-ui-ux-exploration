<template>
  <Modal :open="open" :on-close="onClose" :width="440">
    <div class="wx-step1-basics-42">
      <div class="wx-edit-shipping-tax-modal-2">
        <div class="wx-roster-confirm-delete-modal-1">
          <IconTrash :size="20" :style="{ strokeWidth: 2 }" />
        </div>
        <div>
          <h2 class="wx-archive-store-modal-4">
            Delete {{ count === 1 ? "player" : `${count} players` }}?
          </h2>
          <p class="wx-assign-managers-modal-2">
            Are you sure you want to delete {{ noun }} from the roster? This action can't be undone.
          </p>
        </div>
      </div>
      <div class="wx-add-manager-modal-6">
        <button @click="onClose" class="wx-bank-conflict-modal-5">
          Cancel
        </button>
        <button @click="onConfirm" class="wx-roster-confirm-delete-modal-2">
          Delete
        </button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of ConfirmDeleteModal (workspace asset 19) — confirm delete
// selected players.
import Modal from "../Modal.vue";
import { IconTrash } from "../icons.js";

export default {
  name: "WxConfirmDeleteModal",
  components: { Modal, IconTrash },
  props: { open: {}, count: {}, onClose: Function, onConfirm: Function },
  computed: {
    noun() { return this.count === 1 ? "this player" : `these ${this.count} players`; },
  },
};
</script>

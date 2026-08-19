<template>
  <Modal :open="!!confirm" :on-close="onClose" :width="460">
    <div class="wx-step1-basics-42">
      <div class="wx-edit-shipping-tax-modal-2">
        <div class="wx-roster-confirm-delete-modal-1">
          <IconTrash :size="20" :style="{ strokeWidth: 2 }" />
        </div>
        <div>
          <h2 class="wx-archive-store-modal-4">{{ title }}</h2>
          <p class="wx-assign-managers-modal-2">{{ body }}</p>
        </div>
      </div>
      <div class="wx-add-manager-modal-6">
        <button @click="onClose" class="wx-bank-conflict-modal-5">Cancel</button>
        <button @click="onConfirm" class="wx-roster-confirm-delete-modal-2">Delete</button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of RosterConfirmDeleteModal (workspace asset 19) —
// confirm-delete dialog for roster groups and in-group rosters.
import Modal from "../Modal.vue";
import { IconTrash } from "../icons.js";

export default {
  name: "WxRosterConfirmDeleteModal",
  components: { Modal, IconTrash },
  props: { confirm: {}, onClose: Function, onConfirm: Function },
  computed: {
    isGroup() { return this.confirm?.kind === "group"; },
    n() { return this.confirm?.rosterCount || 0; },
    title() { return this.isGroup ? "Delete roster group?" : "Delete roster?"; },
    body() {
      const { confirm, isGroup, n } = this;
      return isGroup
        ? (n > 0
            ? `Deleting "${confirm?.name}" will not delete its ${n} ${n === 1 ? "roster" : "rosters"} — ${n === 1 ? "it" : "they"} will be kept as standalone ${n === 1 ? "roster" : "rosters"}. This can't be undone.`
            : `Delete the empty group "${confirm?.name}"? This can't be undone.`)
        : `Are you sure you want to delete "${confirm?.name}"? This action can't be undone.`;
    },
  },
};
</script>

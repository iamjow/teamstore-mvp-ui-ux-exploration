<template>
  <Modal v-if="confirm" open :on-close="onClose" :width="460">
    <div class="wx-step1-basics-42">
      <div class="wx-edit-shipping-tax-modal-2">
        <div :style="{ background: danger ? '#fdecec' : '#f1f1f3', color: danger ? '#b81d14' : '#0e0e10' }" class="wx-canvas-confirm-modal-1">
          <IconTrash v-if="danger" :size="20" :style="{ strokeWidth: 2 }" />
          <IconUsers v-else :size="20" />
        </div>
        <div>
          <h2 class="wx-archive-store-modal-4">{{ title }}</h2>
          <p class="wx-assign-managers-modal-2">{{ body }}</p>
        </div>
      </div>
      <div class="wx-add-manager-modal-6">
        <button v-if="!blocked" @click="onClose" class="wx-bank-conflict-modal-5">Cancel</button>
        <button @click="blocked ? onClose() : onConfirm()" :style="{ background: danger ? '#b81d14' : '#0e0e10' }" class="wx-canvas-confirm-modal-2">{{ blocked ? "Got it" : confirm.type === "reparent" ? "Move Team" : "Delete" }}</button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of CanvasConfirmModal (workspace asset 19) — reparent /
// delete-team / delete-parent / blocked-parent confirmations.
import Modal from "../Modal.vue";
import { IconTrash, IconUsers } from "../icons.js";

export default {
  name: "WxCanvasConfirmModal",
  components: { Modal, IconTrash, IconUsers },
  props: { confirm: {}, onClose: Function, onConfirm: Function },
  computed: {
    danger() { return this.confirm.type === "delete-team" || this.confirm.type === "delete-parent"; },
    blocked() { return this.confirm.type === "blocked-parent"; },
    title() {
      return this.confirm.type === "reparent" ? `Move ${this.confirm.teamName}?`
        : this.confirm.type === "delete-team" ? "Delete team?"
        : this.confirm.type === "delete-parent" ? "Delete division?"
        : "Remove its teams first";
    },
    body() {
      const confirm = this.confirm;
      return confirm.type === "reparent"
        ? `${confirm.teamName} will leave ${confirm.fromName} and connect to ${confirm.toName}, inheriting its branding. Players, orders, and freight routing move with it.`
        : confirm.type === "delete-team"
        ? `Are you sure you want to delete "${confirm.name}"? Its roster and edge are removed. This can't be undone.`
        : confirm.type === "delete-parent"
        ? `Delete the empty division "${confirm.name}"? This can't be undone.`
        : `"${confirm.name}" still has ${confirm.count} ${confirm.count === 1 ? "team" : "teams"} connected. Delete or move its teams to another division first.`;
    },
  },
};
</script>

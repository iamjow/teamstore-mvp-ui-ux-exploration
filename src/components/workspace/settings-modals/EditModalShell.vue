<template>
  <Modal :open="open" :on-close="onClose" :width="width">
    <div class="wx-create-league-modal-1">
      <div class="wx-edit-modal-shell-1">
        <h2 class="wx-edit-modal-shell-2">{{ title }}</h2>
        <button @click="onClose" aria-label="Close" class="wx-edit-modal-shell-3">
          <IconX :size="20" :style="{ strokeWidth: 2 }" />
        </button>
      </div>
      <div class="wx-edit-modal-shell-4">
        <slot />
      </div>
      <div class="wx-edit-modal-shell-5">
        <Button variant="ghost" @click="onClose">Cancel</Button>
        <Button variant="primary" @click="onSave">{{ saveLabel }}</Button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of EditModalShell (workspace asset 18) — shared modal chrome.
import Modal from "../Modal.vue";
import Button from "../Button.vue";
import { IconX } from "../icons.js";

export default {
  name: "WxEditModalShell",
  components: { Modal, Button, IconX },
  props: {
    open: Boolean, onClose: Function, title: {}, onSave: Function,
    saveLabel: { default: "Save Changes" },
    width: { default: 620 },
  },
};
</script>

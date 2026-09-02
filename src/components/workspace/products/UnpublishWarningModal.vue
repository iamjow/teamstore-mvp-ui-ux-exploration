<template>
  <Modal :open="open" :on-close="onClose" :width="480">
    <div class="wx-unpublish-warning-modal-1">
      <button @click="onClose" aria-label="Close" class="wx-unpublish-warning-modal-2">
        <IconX :size="20" />
      </button>

      <div class="wx-unpublish-warning-modal-3">
        <div :style="{ background: isLocked ? '#fdecec' : '#f4f4f6', color: isLocked ? '#e1251b' : '#6b6b72' }" class="wx-unpublish-warning-modal-4">
          <svg v-if="isLocked" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          <svg v-else width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </div>

        <h3 class="wx-unpublish-warning-modal-5">
          {{ isLocked ? "Active Orders Exist for This Item" : "Unpublish Required Product?" }}
        </h3>
        <p class="wx-unpublish-warning-modal-6">
          {{ isLocked
            ? "This item has already been ordered by at least one rostered player. To prevent uniform mismatch issues with the manufacturer, you must cancel the existing pending orders before unpublishing or changing this product."
            : "This is a Team Required item, but since no rostered players have ordered it yet, it can be safely hidden. Your configurations will be saved, but you must republish it to make it available again." }}
        </p>
      </div>

      <div class="wx-unpublish-warning-modal-7">
        <template v-if="isLocked">
          <button @click="onClose" class="wx-unpublish-warning-modal-8">Keep Published for Now</button>
          <button @click="onGoToPending" class="wx-unpublish-warning-modal-9">Go to Pending Orders</button>
        </template>
        <template v-else>
          <button @click="onClose" class="wx-unpublish-warning-modal-8">Cancel</button>
          <button @click="onConfirm" class="wx-unpublish-warning-modal-9">Unpublish</button>
        </template>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of UnpublishWarningModal (workspace asset 20) — two
// variants: "locked" (a rostered player already ordered) and "confirm".
import Modal from "../Modal.vue";
import { IconX } from "../icons.js";

export default {
  name: "WxUnpublishWarningModal",
  components: { Modal, IconX },
  props: { open: {}, variant: { default: "confirm" }, onClose: Function, onConfirm: {}, onGoToPending: {} },
  computed: {
    isLocked() { return this.variant === "locked"; },
  },
};
</script>

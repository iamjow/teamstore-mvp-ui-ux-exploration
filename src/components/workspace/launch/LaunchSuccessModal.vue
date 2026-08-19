<template>
  <Modal :open="open" :on-close="onClose" :width="560">
    <div class="wx-launch-success-modal-1">
      <div class="wx-overview-dashboard-38">
        <button @click="onClose" aria-label="Close" class="wx-launch-success-modal-2">
          <IconX :size="22" :style="{ strokeWidth: 2 }" />
        </button>
      </div>

      <div class="wx-launch-success-modal-3">
        <div class="wx-launch-success-modal-4">
          <IconCircleCheck :size="34" :style="{ strokeWidth: 1.8 }" />
        </div>
        <h2 class="wx-launch-success-modal-5">
          Your store is now live!
        </h2>
        <p class="wx-launch-success-modal-6">
          Congratulations! Your store is live at its public link. Share the link and team codes with your teams — no roster needed, team-gear orders can build it for you.
        </p>

        <ShareLinkRow :slug="store?.storeSlug" />
        <p class="wx-launch-success-modal-7">
          Team codes live on each team's node in My Teams — buyers enter one at checkout for team gear, and player emails send as their orders arrive.
        </p>

        <div class="wx-launch-success-modal-8">
          <button @click="onViewStore" class="wx-launch-success-modal-9">
            <IconExternal :size="18" :style="{ strokeWidth: 1.9 }" /> View Store
          </button>
          <button @click="onStayInEditor" class="wx-launch-success-modal-10">
            <IconClipboard :size="18" :style="{ strokeWidth: 1.9 }" /> Stay In Editor
          </button>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of LaunchSuccessModal (workspace asset 17).
import Modal from "../Modal.vue";
import { IconX, IconCircleCheck, IconExternal, IconClipboard } from "../icons.js";
import ShareLinkRow from "./ShareLinkRow.vue";

export default {
  name: "WxLaunchSuccessModal",
  components: { Modal, IconX, IconCircleCheck, IconExternal, IconClipboard, ShareLinkRow },
  props: { open: Boolean, store: {}, onClose: Function, onViewStore: Function, onStayInEditor: Function },
};
</script>

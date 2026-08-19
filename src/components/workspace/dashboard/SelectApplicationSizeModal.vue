<template>
  <Modal :open="open" :on-close="onClose" :width="760">
    <div class="wx-select-application-size-modal-1">
      <div class="wx-select-application-size-modal-2">
        <h2 class="wx-select-application-size-modal-3">SELECT APPLICATION SIZE</h2>
        <button @click="onClose" aria-label="Close" class="wx-launch-success-modal-2">
          <IconX :size="22" :style="{ strokeWidth: 2 }" />
        </button>
      </div>

      <div class="wx-select-application-size-modal-4">
        <p class="wx-select-application-size-modal-5">
          Application sizes have not been specified for all products. Would you like to set all applications to <strong class="wx-create-group-modal-12">&ldquo;As Shown&rdquo;</strong>?
        </p>
        <p class="wx-select-application-size-modal-5">
          We will match applications as close as possible to what is shown on the design.
        </p>
        <p class="wx-select-application-size-modal-6">
          Choose &ldquo;<strong class="wx-create-group-modal-12">Specify Sizing</strong>&rdquo; if you have specific sizing requirements<br>
          (Example: Need to follow NFHS rules)
        </p>
      </div>

      <div class="wx-select-application-size-modal-7">
        <button @click="onSpecify" class="wx-select-application-size-modal-8">Specify Sizing</button>
        <button @click="onAsShown" class="wx-select-application-size-modal-9">Label &ldquo;As Shown&rdquo;</button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of SelectApplicationSizeModal (workspace asset 19).
import Modal from "../Modal.vue";
import { IconX } from "../icons.js";

export default {
  name: "WxSelectApplicationSizeModal",
  components: { Modal, IconX },
  props: { open: Boolean, onClose: Function, onSpecify: Function, onAsShown: Function },
};
</script>

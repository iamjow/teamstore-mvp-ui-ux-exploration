<template>
  <Modal :open="open" :on-close="onClose" :width="460">
    <div class="wx-sales-tax-modal-1">
      <div class="wx-panel-2">
        <h3 class="wx-sales-tax-modal-2">SALES TAX COLLECTION</h3>
        <button @click="onClose" class="wx-step3-products-13">
          <IconX :size="18" />
        </button>
      </div>
      <p class="wx-sales-tax-modal-3">
        To help you manage your business, you can enable automated sales tax collection at checkout. Please note that by enabling this feature, you acknowledge that PROLOOK provides the tools for collection but does not provide tax advice.
      </p>
      <div class="wx-step1-basics-8">Terms of Responsibility:</div>
      <ul class="wx-sales-tax-modal-4">
        <li><b>Accuracy:</b> You are responsible for ensuring the tax rate entered is accurate for your jurisdiction.</li>
        <li><b>Remittance:</b> You are solely responsible for filing and remitting all collected taxes to the appropriate state and local authorities.</li>
        <li><b>Liability:</b> PROLOOK is not liable for any under-collection, over-collection, or failure to file taxes on your behalf.</li>
      </ul>
      <div class="wx-sales-tax-modal-5">
        <Checkbox
          :checked="agreed"
          :on-change="(v) => (agreed = v)"
          label="I have read the terms and acknowledge my responsibility as the taxing entity for collecting and remitting sales tax."
        />
      </div>
      <Button
        variant="primary"
        :disabled="!agreed"
        @click="onConfirm"
        :style="{ width: '100%', padding: '16px', fontSize: '13px' }">
        I Agree &amp; Create Store
      </Button>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of SalesTaxModal (workspace asset 16). The agreement
// checkbox resets whenever the modal closes, exactly like the original
// effect on `open`.
import Modal from "../Modal.vue";
import Checkbox from "../Checkbox.vue";
import Button from "../Button.vue";
import { IconX } from "../icons.js";

export default {
  name: "WxSalesTaxModal",
  components: { Modal, Checkbox, Button, IconX },
  props: { open: Boolean, onClose: Function, onConfirm: Function },
  data() {
    return { agreed: false };
  },
  watch: {
    open(v) {
      if (!v) this.agreed = false;
    },
  },
};
</script>

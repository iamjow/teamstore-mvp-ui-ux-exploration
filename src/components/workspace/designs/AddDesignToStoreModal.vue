<template>
  <Modal :open="open" :on-close="onClose" :width="520">
    <div class="wx-add-cart-to-store-modal-1">
      <div class="wx-empty-state-2">
        <h3 class="wx-select-products-modal-2">Add Product to Team Store</h3>
        <button @click="onClose" class="wx-step3-products-13">
          <IconX :size="20" />
        </button>
      </div>
      <div class="wx-step-header-1">
        <TeamStoreSelect
          :value="selectedStoreId"
          :options="storeOptions"
          :on-change="(v) => (selectedStoreId = v)" />
      </div>
      <div class="wx-template-workspace-26">
        <Button
          variant="primary"
          :disabled="!selectedStoreId"
          @click="onConfirm({ design, store: selectedStore })"
          :style="{ padding: '16px 28px', textTransform: 'none', letterSpacing: '0', fontSize: '14px', borderRadius: '6px' }">
          Add to Selected Store
        </Button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of AddDesignToStoreModal (workspace asset 25).
import Modal from "../Modal.vue";
import Button from "../Button.vue";
import { IconX } from "../icons.js";
import TeamStoreSelect from "../carts/TeamStoreSelect.vue";

export default {
  name: "WxAddDesignToStoreModal",
  components: { Modal, Button, IconX, TeamStoreSelect },
  props: { open: {}, design: {}, stores: {}, defaultStoreId: {}, onClose: Function, onConfirm: Function },
  data() {
    return { selectedStoreId: null };
  },
  computed: {
    storeOptions() {
      return this.stores.map((s) => ({
        value: s.id,
        label: s.teamName || s.storeTitle || "Team Store",
        color: s.teamColors?.[0] || "#e1251b",
        logo: s.teamLogo?.url,
      }));
    },
    selectedStore() { return this.stores.find((s) => s.id === this.selectedStoreId); },
  },
  watch: {
    open() { this.seed(); },
    defaultStoreId() { this.seed(); },
  },
  mounted() {
    this.seed();
  },
  methods: {
    seed() {
      if (this.open) this.selectedStoreId = this.defaultStoreId || this.stores[0]?.id;
    },
  },
};
</script>

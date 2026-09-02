<template>
  <Modal :open="open" :on-close="onClose" :width="560">
    <div class="wx-add-cart-to-store-modal-1">
      <div class="wx-empty-state-2">
        <h3 class="wx-select-products-modal-2">Add Saved Cart to Team Store</h3>
        <button @click="onClose" class="wx-step3-products-13">
          <IconX :size="20" />
        </button>
      </div>

      <div class="wx-section-head-1">
        <SelectField
          label="Saved Cart"
          :value="selectedCartId"
          :options="cartOptions"
          :on-change="(v) => (selectedCartId = v)" />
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
          :disabled="!selectedCartId || !selectedStoreId"
          @click="onConfirm({ cart: selectedCart, store: selectedStore })"
          :style="{ padding: '16px 28px', textTransform: 'none', letterSpacing: '0', fontSize: '14px', borderRadius: '6px' }">
          Add to Selected Store
        </Button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of AddCartToStoreModal (workspace asset 24). Selection
// re-seeds whenever the modal (re)opens or its cart/defaultStoreId change.
import Modal from "../Modal.vue";
import Button from "../Button.vue";
import SelectField from "../SelectField.vue";
import { IconX } from "../icons.js";
import TeamStoreSelect from "./TeamStoreSelect.vue";

export default {
  name: "WxAddCartToStoreModal",
  components: { Modal, Button, SelectField, IconX, TeamStoreSelect },
  props: { open: {}, cart: {}, carts: {}, stores: {}, defaultStoreId: {}, onClose: Function, onConfirm: Function },
  data() {
    return { selectedCartId: null, selectedStoreId: null };
  },
  computed: {
    cartOptions() { return this.carts.map((c) => ({ value: c.id, label: c.name })); },
    storeOptions() {
      return this.stores.map((s) => ({
        value: s.id,
        label: s.teamName || s.storeTitle || "Team Store",
        color: s.teamColors?.[0] || "#e1251b",
        logo: s.teamLogo?.url,
      }));
    },
    selectedCart() { return this.carts.find((c) => c.id === this.selectedCartId); },
    selectedStore() { return this.stores.find((s) => s.id === this.selectedStoreId); },
  },
  watch: {
    open() { this.seed(); },
    cart() { this.seed(); },
    defaultStoreId() { this.seed(); },
  },
  mounted() {
    this.seed();
  },
  methods: {
    seed() {
      if (this.open) {
        this.selectedCartId = this.cart?.id || this.carts[0]?.id;
        this.selectedStoreId = this.defaultStoreId || this.stores[0]?.id;
      }
    },
  },
};
</script>

<template>
  <Modal :open="open" :on-close="onClose" :width="560">
    <div class="wx-choose-customizer-modal-1">
      <button @click="onClose" title="Close" class="wx-choose-customizer-modal-2">
        <IconX :size="20" />
      </button>
      <h3 class="wx-choose-customizer-modal-3">Choose a Customizer</h3>
      <p class="wx-choose-customizer-modal-4">We use your Customizer sign-in.</p>
      <div class="wx-step3-products-5">
        <button v-for="c in items" :key="c.id" @click="onSelect(c)" :title="c.name" class="wx-choose-customizer-modal-5"
          @mouseenter="(e) => { e.currentTarget.style.borderColor = '#dc2626'; e.currentTarget.style.background = '#fff'; }"
          @mouseleave="(e) => { e.currentTarget.style.borderColor = '#f4f4f5'; e.currentTarget.style.background = '#f4f4f5'; }">
          <img v-if="c.logoBlack || c.logoInk" :src="c.logoBlack || c.logoInk" :alt="c.name" class="wx-choose-customizer-modal-6">
          <span v-else class="wx-choose-customizer-modal-7">{{ c.wordmark || c.name }}</span>
        </button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of ChooseCustomizerModal (workspace asset 19) — the reused
// "Choose a Customizer" picker shown before the Add Products flow.
import Modal from "../Modal.vue";
import { IconX, CUSTOMIZER_BRANDS } from "../icons.js";

// MVP showcase: ProLook is the only connected Customizer. Add ids back here
// ("alli", "riddell", "game-one", "varsity", "squadlocker", "bsn-sports",
// "augusta") to demo the multi-brand experience.
export const ACCESSIBLE_CUSTOMIZERS = ["prolook"];

export default {
  name: "WxChooseCustomizerModal",
  components: { Modal, IconX },
  props: { open: Boolean, onClose: Function, onSelect: Function, ids: { type: Array, default: () => ACCESSIBLE_CUSTOMIZERS } },
  computed: {
    items() {
      return this.ids.map((id) => ({ id, ...CUSTOMIZER_BRANDS[id] })).filter((b) => b.name);
    },
  },
};
</script>

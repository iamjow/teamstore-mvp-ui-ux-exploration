<template>
  <Modal :open="open" :on-close="onClose" :width="640">
    <div class="wx-launch-store-modal-1">
      <div class="wx-choice-card-2">
        <h2 class="wx-launch-store-modal-2">
          Launch Team Store
        </h2>
        <button @click="onClose" aria-label="Close" class="wx-launch-store-modal-3">
          <IconX :size="22" :style="{ strokeWidth: 2 }" />
        </button>
      </div>

      <p class="wx-launch-store-modal-4">
        Ready to launch your new store?
      </p>

      <div class="wx-launch-store-modal-5">
        By confirming to launch the team store:
      </div>
      <ul class="wx-launch-store-modal-6">
        <li v-for="(t, i) in bullets" :key="i" class="wx-launch-store-modal-7">
          <span class="wx-launch-store-modal-8" />
          <span>{{ t }}</span>
        </li>
      </ul>

      <div class="wx-launch-store-modal-9">
        <button @click="onClose" class="wx-launch-store-modal-10">CANCEL</button>
        <button @click="onConfirm" class="wx-launch-store-modal-11">Launch Team Store</button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of LaunchStoreModal (workspace asset 17).
import Modal from "../Modal.vue";
import { IconX } from "../icons.js";

export default {
  name: "WxLaunchStoreModal",
  components: { Modal, IconX },
  props: { open: Boolean, onClose: Function, onConfirm: Function },
  data() {
    return {
      bullets: [
        "Your storefront goes live at its public link — share the link and team codes so players, parents, and fans can shop. No roster is required; rosters can fill in from team-gear orders.",
        "You can put the store on hold at any time in the Team Stores menu, preventing users to access to the site."],
    };
  },
};
</script>

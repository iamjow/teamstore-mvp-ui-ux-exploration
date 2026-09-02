<template>
  <div class="sfx-modal-shell-1">
    <div @click="onClose" class="sfx-cart-modal-2" />
    <div class="sfx-modal-shell-2">
      <div class="sfx-cart-modal-4" />
      <div v-if="title" class="sfx-section-title-1">
        <span class="sf-display sf-up sfx-modal-shell-3">{{ title }}</span>
        <button class="sf-tap sfx-filter-drawer-5" @click="onClose"><IconX :size="21" /></button>
      </div>
      <slot />
    </div>
  </div>
</template>

<script>
// Vue conversion of SFModalShell (storefront asset 14) — generic centered
// modal shell.
import { IconX } from "./sf-icons.js";

export default {
  name: "SFModalShell",
  components: { IconX },
  props: { title: {}, onClose: Function },
};
</script>

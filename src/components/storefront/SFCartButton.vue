<template>
  <button class="sf-tap sfx-cart-button-1" @click="onClick" aria-label="Cart" :style="{ color: dark ? '#fff' : SF.ink }">
    <IconCart :size="22" :stroke="1.8" />
    <span v-if="S.cartCount > 0" class="sf-mono sfx-cart-button-2">{{ S.cartCount }}</span>
  </button>
</template>

<script>
// Vue conversion of SFCartButton (storefront asset 6).
import { SF } from "./sf-shared.js";
import { IconCart } from "./sf-icons.js";

export default {
  name: "SFCartButton",
  components: { IconCart },
  inject: { S: "sfStore" },
  props: { dark: { type: Boolean, default: false }, onClick: Function },
  data() {
    return { SF };
  },
};
</script>

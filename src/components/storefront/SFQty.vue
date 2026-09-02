<template>
  <div class="sfx-menu-drawer-5">
    <button class="sf-press" :style="{ ...btn, opacity: value <= 1 ? 0.4 : 1 }" @click="onChange(Math.max(1, value - 1))" aria-label="Decrease"><IconMinus :size="16" /></button>
    <span class="sf-display sfx-qty-1">{{ value }}</span>
    <button class="sf-press sfx-qty-btn" :style="{ width: size + 'px', height: size + 'px' }" @click="onChange(value + 1)" aria-label="Increase"><IconPlus :size="16" /></button>
  </div>
</template>

<script>
// Vue conversion of SFQty (storefront asset 6) — quantity stepper.
import { SF } from "./sf-shared.js";
import { IconMinus, IconPlus } from "./sf-icons.js";

export default {
  name: "SFQty",
  components: { IconMinus, IconPlus },
  props: { value: {}, onChange: Function, size: { default: 34 } },
  computed: {
    btn() {
      return { width: this.size + "px", height: this.size + "px", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${SF.field}`, background: "#fff", borderRadius: "4px", color: SF.ink };
    },
  },
};
</script>

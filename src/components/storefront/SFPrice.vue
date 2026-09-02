<template>
  <div :style="{ justifyContent: align === 'right' ? 'flex-end' : 'flex-start' }" class="sfx-price-1">
    <span class="sf-display sfx-price-2" :style="{ fontSize: size + 'px', fontWeight: 800, color: free ? SF.covered : SF.ink }">
      {{ free ? "$0.00" : "$" + Number(value).toFixed(2) }}
    </span>
    <span v-if="msrp != null" class="sfx-price-3">
      <span :style="{ fontSize: size * 0.72 + 'px' }" class="sfx-price-4">${{ Number(msrp).toFixed(2) }}</span>
      <span v-if="free" class="sf-mono sfx-price-5">WAIVED</span>
    </span>
  </div>
</template>

<script>
// Vue conversion of SFPrice (storefront asset 3) — handles waived / covered.
import { SF } from "./sf-shared.js";

export default {
  name: "SFPrice",
  props: { value: {}, msrp: {}, covered: {}, size: { default: 16 }, align: { default: "left" } },
  data() {
    return { SF };
  },
  computed: {
    free() { return this.covered || this.value === 0; },
  },
};
</script>

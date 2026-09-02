<template>
  <div :style="{ padding: strong ? '13px 0 0' : '7px 0' }" class="sfx-summary-row-1">
    <span :style="{ fontSize: strong ? '15px' : '13.5px', fontWeight: strong ? 800 : 500, color: strong ? SF.ink : SF.muted, fontFamily: strong ? SF.display : SF.body }">{{ label }}</span>
    <span :class="strong ? 'sf-display' : ''" :style="{ fontSize: strong ? '18px' : '13.5px', fontWeight: strong ? 800 : 600, color: accent ? SF.covered : SF.ink }">{{ value }}</span>
  </div>
</template>

<script>
// Vue conversion of SFSummaryRow (storefront asset 12).
import { SF } from "./sf-shared.js";

export default {
  name: "SFSummaryRow",
  props: { label: {}, value: {}, strong: { type: Boolean, default: false }, accent: { type: Boolean, default: false } },
  data() {
    return { SF };
  },
};
</script>

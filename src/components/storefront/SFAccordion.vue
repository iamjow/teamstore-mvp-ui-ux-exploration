<template>
  <div class="sfx-accordion-1">
    <button class="sf-tap sfx-filter-drawer-8" @click="open = !open">
      <span class="sf-mono sf-up sfx-accordion-2">{{ label }}</span>
      <IconChevron :size="18" :style="{ color: SF.muted, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .15s' }" />
    </button>
    <div v-if="open" class="sfx-accordion-3"><slot /></div>
  </div>
</template>

<script>
// Vue conversion of SFAccordion (storefront asset 11) — collapsible
// product-info row.
import { SF } from "./sf-shared.js";
import { IconChevron } from "./sf-icons.js";

export default {
  name: "SFAccordion",
  components: { IconChevron },
  props: { label: {}, defaultOpen: { type: Boolean, default: false } },
  data() {
    return { SF, open: !!this.defaultOpen };
  },
};
</script>

<template>
  <div class="sfx-sheet-header-1">
    <span class="sf-display sfx-sheet-header-2">{{ title }}</span>
    <button class="sf-tap sfx-sheet-header-3" @click="onClose" aria-label="Close"><IconX :size="20" /></button>
  </div>
</template>

<script>
// Vue conversion of SFSheetHeader (storefront asset 11) — sheet-style header
// used by PDP / bundle (title + close).
import { IconX } from "./sf-icons.js";

export default {
  name: "SFSheetHeader",
  components: { IconX },
  props: { title: {}, onClose: Function },
};
</script>

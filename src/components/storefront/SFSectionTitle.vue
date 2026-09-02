<template>
  <div class="sfx-section-title-1">
    <h2 class="sf-display sf-up sfx-section-title-2"><slot /></h2>
    <span v-if="count != null" class="sf-mono sfx-section-title-3">{{ count }} ITEMS</span>
    <button v-if="action" class="sf-link sf-tap sfx-section-title-4" @click="onAction">
      {{ action }} <IconChevronRight :size="15" />
    </button>
  </div>
</template>

<script>
// Vue conversion of SFSectionTitle (storefront asset 3). The caller's style
// prop arrives via attr fallthrough (React spread the style object onto the
// root before the class).
import { IconChevronRight } from "./sf-icons.js";

export default {
  name: "SFSectionTitle",
  components: { IconChevronRight },
  props: { count: {}, action: {}, onAction: Function },
};
</script>

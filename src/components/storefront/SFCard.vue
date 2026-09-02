<template>
  <div class="sfx-card-1">
    <div v-if="title" class="sfx-section-title-1">
      <span class="sf-display sf-up sfx-card-2">{{ title }}</span>
      <button v-if="onEdit" class="sf-tap sfx-home-7" @click="onEdit"><IconEdit :size="17" /></button>
    </div>
    <slot />
  </div>
</template>

<script>
// Vue conversion of SFCard (storefront asset 14). The caller's style prop
// arrives via attr fallthrough (React spread it onto the root).
import { IconEdit } from "./sf-icons.js";

export default {
  name: "SFCard",
  components: { IconEdit },
  props: { title: {}, onEdit: Function },
};
</script>

<template>
  <div class="sfx-review-block-1">
    <div class="sfx-review-block-2">
      <span class="sf-mono sf-up sfx-review-block-3">{{ title }}</span>
      <button class="sf-link sf-tap sfx-review-block-4" @click="onEdit"><IconEdit :size="13" /> Edit</button>
    </div>
    <div class="sfx-review-block-5"><slot /></div>
  </div>
</template>

<script>
// Vue conversion of SFReviewBlock (storefront asset 13).
import { IconEdit } from "./sf-icons.js";

export default {
  name: "SFReviewBlock",
  components: { IconEdit },
  props: { title: {}, onEdit: Function },
};
</script>

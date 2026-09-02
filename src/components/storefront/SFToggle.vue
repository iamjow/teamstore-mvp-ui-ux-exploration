<template>
  <button class="sf-tap sfx-toggle-1" @click="onChange(!on)" :style="{ background: on ? SF.ink : SF.line, justifyContent: on ? 'flex-end' : 'flex-start' }">
    <span class="sfx-toggle-2" />
  </button>
</template>

<script>
// Vue conversion of SFToggle (storefront asset 14).
import { SF } from "./sf-shared.js";

export default {
  name: "SFToggle",
  props: { on: {}, onChange: Function },
  data() {
    return { SF };
  },
};
</script>

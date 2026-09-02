<template>
  <button class="sf-tap sfx-check-circle-1" @click="onClick" :aria-label="on ? 'Included' : 'Excluded'" :style="{ borderRadius: '999px', border: `2px solid ${on ? SF.navy : SF.field}`, background: on ? SF.navy : '#fff' }"><IconCheck v-if="on" :size="14" :stroke="3" /></button>
</template>

<script>
// Vue conversion of SFCheckCircle (storefront asset 11) — circular include
// checkbox.
import { SF } from "./sf-shared.js";
import { IconCheck } from "./sf-icons.js";

export default {
  name: "SFCheckCircle",
  components: { IconCheck },
  props: { on: {}, onClick: Function },
  data() {
    return { SF };
  },
};
</script>

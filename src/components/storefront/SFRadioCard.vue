<template>
  <button class="sf-tap sfx-radio-card-1" @click="onClick" :style="{ border: `1.6px solid ${on ? SF.ink : SF.line}`, borderRadius: '13px' }">
    <span :style="{ borderRadius: '999px', border: `1.6px solid ${on ? SF.ink : SF.muted2}` }" class="sfx-radio-card-2"><span v-if="on" class="sfx-radio-card-3" /></span>
    <span class="sfx-team-gear-card-11"><slot /></span>
  </button>
</template>

<script>
// Vue conversion of SFRadioCard (storefront asset 13).
import { SF } from "./sf-shared.js";

export default {
  name: "SFRadioCard",
  props: { on: {}, onClick: Function },
  data() {
    return { SF };
  },
};
</script>

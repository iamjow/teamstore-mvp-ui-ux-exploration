<template>
  <div class="sfx-onb-header-1">
    <button class="sf-tap sfx-onb-header-2" @click="onBack"><IconChevronLeft :size="24" /></button>
    <span class="sf-display sf-up sfx-onb-header-3">{{ title }}</span>
  </div>
</template>

<script>
// Vue conversion of SFOnbHeader (storefront asset 8) — onboarding header
// (light, with back).
import { IconChevronLeft } from "./sf-icons.js";

export default {
  name: "SFOnbHeader",
  components: { IconChevronLeft },
  props: { title: {}, onBack: Function },
};
</script>

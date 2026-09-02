<template>
  <header class="sfx-mobile-header-1">
    <div class="sfx-mobile-header-2">
      <button v-if="leading === 'menu'" class="sf-tap sfx-mobile-header-icon-btn" @click="S.setMenuOpen(true)" aria-label="Menu"><IconMenu :size="23" /></button>
      <button v-else class="sf-tap sfx-mobile-header-icon-btn" @click="S.back()" aria-label="Back"><IconChevronLeft :size="24" /></button>
      <span v-if="title" class="sf-display sf-up sfx-mobile-header-3">{{ title }}</span>
      <button v-else class="sf-tap sfx-mobile-header-4" @click="S.resetTo('home')">
        <SFCrest :size="30" color="#fff" :ink="SF.navy" />
        <span class="sf-display sf-up sfx-mobile-header-5">{{ TEAM.short }}</span>
      </button>
      <SFCartButton v-if="trailing === 'cart'" dark :on-click="() => S.go('cart')" />
      <span v-else class="sfx-mobile-header-6" />
    </div>
  </header>
</template>

<script>
// Vue conversion of SFMobileHeader (storefront asset 6) — mobile store header
// (black bar). The original's unused iconBtn style const is not carried (the
// sfx-mobile-header-icon-btn class carries it).
import { SF } from "./sf-shared.js";
import { TEAM } from "./sf-data.js";
import { IconMenu, IconChevronLeft } from "./sf-icons.js";
import SFCrest from "./SFCrest.vue";
import SFCartButton from "./SFCartButton.vue";

export default {
  name: "SFMobileHeader",
  components: { IconMenu, IconChevronLeft, SFCrest, SFCartButton },
  inject: { S: "sfStore" },
  props: { title: {}, leading: { default: "menu" }, trailing: { default: "cart" } },
  data() {
    return { SF, TEAM };
  },
};
</script>

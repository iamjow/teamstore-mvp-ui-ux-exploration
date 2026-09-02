<template>
  <header class="sfx-desktop-header-1">
    <button class="sf-tap sfx-desktop-header-2" @click="S.resetTo('home')">
      <SFCrest :size="34" color="#fff" :ink="SF.navy" />
      <span class="sfx-desktop-header-3">
        <span class="sf-display sf-up sfx-desktop-header-4">{{ TEAM.short }} Team Store</span>
        <span class="sf-mono sfx-desktop-header-5">{{ TEAM.season }}</span>
      </span>
    </button>
    <nav class="sfx-desktop-header-6">
      <button v-for="l in links" :key="l.id" class="sf-tap sfx-desktop-header-7" @click="l.to" :style="{ color: isOn(l) ? '#fff' : 'rgba(255,255,255,.62)' }">
        {{ l.label }}
        <span v-if="isOn(l)" class="sfx-desktop-header-8" />
      </button>
    </nav>
    <div class="sfx-desktop-header-9">
      <button class="sf-tap sfx-desktop-header-10" @click="S.go('profile')">
        <IconUser :size="20" :stroke="1.7" />
        <span class="sfx-desktop-header-11">{{ S.viewer === "fan" ? "Account" : "Jalen" }}</span>
      </button>
      <SFCartButton dark :on-click="() => S.go('cart')" />
    </div>
  </header>
</template>

<script>
// Vue conversion of SFDesktopHeader (storefront asset 6).
import { SF } from "./sf-shared.js";
import { TEAM } from "./sf-data.js";
import { IconUser } from "./sf-icons.js";
import SFCrest from "./SFCrest.vue";
import SFCartButton from "./SFCartButton.vue";

export default {
  name: "SFDesktopHeader",
  components: { IconUser, SFCrest, SFCartButton },
  inject: { S: "sfStore" },
  data() {
    return {
      SF, TEAM,
      links: [
        { id: "home", label: "Home", to: () => this.S.resetTo("home") },
        { id: "orders", label: "Orders", to: () => this.S.go("orders") },
      ],
    };
  },
  methods: {
    isOn(l) {
      const tab = this.S.route.screen;
      return (l.id === "collection" && tab === "collection") || tab === l.id;
    },
  },
};
</script>

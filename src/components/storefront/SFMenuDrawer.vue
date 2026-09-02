<template>
  <div v-if="S.menuOpen" class="sfx-menu-drawer-1">
    <div @click="S.setMenuOpen(false)" class="sfx-menu-drawer-2" />
    <div class="sfx-menu-drawer-3">
      <div class="sfx-menu-drawer-4">
        <div class="sfx-menu-drawer-5">
          <SFCrest :size="42" color="#fff" :ink="SF.navy" />
          <div>
            <div class="sf-display sfx-menu-drawer-6">{{ TEAM.name }}</div>
            <div class="sf-mono sfx-menu-drawer-7">{{ TEAM.season }}</div>
          </div>
        </div>
      </div>
      <div class="sfx-menu-drawer-8">
        <button v-for="it in navItems" :key="it.label" class="sf-tap sfx-item-1" @click="pick(it.fn)">
          <component :is="it.icon" :size="21" :stroke="1.7" :style="{ color: SF.muted }" /> {{ it.label }}
        </button>
        <button class="sf-tap sfx-menu-drawer-9" @click="pick(() => S.resetTo('invite'))">
          <IconLogout :size="21" :stroke="1.7" /> Log Out
        </button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFMenuDrawer (storefront asset 6) — the inline `item`
// render helper becomes a v-for over the same five entries.
import { SF } from "./sf-shared.js";
import { TEAM } from "./sf-data.js";
import { IconHomeNav, IconBagNav, IconHeadset, IconLogout } from "./sf-icons.js";
import { IconUser, IconReceipt } from "./sf-icons.js";
import SFCrest from "./SFCrest.vue";

export default {
  name: "SFMenuDrawer",
  components: { IconLogout, SFCrest },
  inject: { S: "sfStore" },
  data() {
    return {
      SF, TEAM,
      navItems: [
        { icon: IconHomeNav, label: "Home", fn: () => this.S.resetTo("home") },
        { icon: IconBagNav, label: "Shop All", fn: () => this.S.go("collection", { category: null }) },
        { icon: IconUser, label: "Profile", fn: () => this.S.go("profile") },
        { icon: IconReceipt, label: "Order History", fn: () => this.S.go("orders") },
        { icon: IconHeadset, label: "Support", fn: () => {} },
      ],
    };
  },
  methods: {
    pick(fn) { this.S.setMenuOpen(false); fn(); },
  },
};
</script>

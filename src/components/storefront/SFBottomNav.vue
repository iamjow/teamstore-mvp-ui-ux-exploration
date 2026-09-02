<template>
  <nav class="sfx-bottom-nav-1">
    <button v-for="it in items" :key="it.id" class="sf-tap sfx-bottom-nav-2" @click="it.act" :style="{ color: it.on.includes(S.route.screen) ? SF.ink : SF.muted2 }">
      <span class="sfx-bottom-nav-3">
        <component :is="it.icon" :size="23" :stroke="it.on.includes(S.route.screen) ? 2 : 1.7" />
        <span v-if="it.id === 'cart' && S.cartCount > 0" class="sf-mono sfx-bottom-nav-4">{{ S.cartCount }}</span>
      </span>
      <span class="sf-mono sfx-bottom-nav-5">{{ it.label }}</span>
      <span v-if="it.on.includes(S.route.screen)" class="sfx-bottom-nav-6" />
    </button>
  </nav>
</template>

<script>
// Vue conversion of SFBottomNav (storefront asset 6) — mobile bottom nav.
// The cart badge reads the live cartCount (the original captured it into the
// items array each render).
import { SF } from "./sf-shared.js";
import { IconHomeNav, IconBagNav } from "./sf-icons.js";
import { IconCart, IconUser } from "./sf-icons.js";

export default {
  name: "SFBottomNav",
  inject: { S: "sfStore" },
  data() {
    return {
      SF,
      items: [
        { id: "home", label: "Home", icon: IconHomeNav, on: ["home"], act: () => this.S.resetTo("home") },
        { id: "shop", label: "Shop", icon: IconBagNav, on: ["collection", "pdp", "bundle"], act: () => this.S.go("collection", { category: null }) },
        { id: "cart", label: "Cart", icon: IconCart, on: ["cart", "checkout"], act: () => this.S.go("cart") },
        { id: "profile", label: "Profile", icon: IconUser, on: ["profile", "orders", "orderDetail"], act: () => this.S.go("profile") },
      ],
    };
  },
};
</script>

<template>
  <header class="wx-global-header-1">
    <div class="wx-global-header-2">
      <a href="#" @click.prevent="onNavigate && onNavigate('discover')"
        title="PROLOOK home"
        class="wx-global-header-3">
        <BrandMark variant="black" :height="34" />
      </a>
      <nav class="wx-global-header-4">
        <a v-for="t in tabs" :key="t.id" href="#" @click.prevent="onNavigate && onNavigate(t.id)"
          :style="{ color: active === t.id ? '#0e0e10' : '#1a1a1d' }" class="wx-global-header-5"
          @mouseenter="(e) => { if (active !== t.id) e.currentTarget.style.opacity = '.6'; }"
          @mouseleave="(e) => { if (active !== t.id) e.currentTarget.style.opacity = '1'; }">
          <span>{{ t.label }}</span>
          <span v-if="active === t.id" aria-hidden="true" class="wx-global-header-6" />
        </a>
      </nav>
    </div>


  </header>
</template>

<script>
// Vue conversion of the prolook.com primary header (workspace asset 3).
// Persistent across the whole platform EXCEPT inside the store editor.
// `active` is one of "discover" | "build-mens" | "build-womens" | "team-stores" | "none".
// cartCount / hideAccountCart are carried over from the original signature;
// the original render doesn't use them either.
import { BrandMark } from "./icons.js";

export default {
  name: "WxGlobalHeader",
  components: { BrandMark },
  props: {
    active: { type: String, default: "none" },
    onNavigate: Function,
    cartCount: { type: Number, default: 3 },
    hideAccountCart: { type: Boolean, default: false },
  },
  data() {
    return {
      tabs: [
        { id: "discover", label: "DISCOVER" },
        { id: "build-mens", label: "BUILD MEN'S" },
        { id: "build-womens", label: "BUILD WOMEN'S" },
        { id: "team-stores", label: "TEAM STORES" },
      ],
    };
  },
};
</script>

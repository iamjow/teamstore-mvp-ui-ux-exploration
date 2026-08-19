<template>
  <div ref="root" class="wx-store-switcher-1">
    <button @click="open = !open" class="wx-store-switcher-2">
      <span class="wx-store-switcher-3">
        <TeamEmblem :store="store" :size="24" />
        <span class="wx-store-switcher-4">
          {{ store?.teamName || store?.storeTitle || "[Team Name]" }}
        </span>
      </span>
      <IconChevron :size="16" :style="{ color: '#6b6b72', flexShrink: 0, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .15s' }" />
    </button>
    <div v-if="open" class="wx-store-switcher-5">
      <div class="wx-store-switcher-6">SWITCH STORE</div>
      <div v-for="s in list" :key="s.id" @click="open = false; s.id !== store?.id && onSwitchStore && onSwitchStore(s.id)"
        :style="{ background: s.id === store?.id ? '#f7f7f8' : 'transparent' }" class="wx-store-switcher-7"
        @mouseenter="(e) => { if (s.id !== store?.id) e.currentTarget.style.background = '#fafafb'; }"
        @mouseleave="(e) => { if (s.id !== store?.id) e.currentTarget.style.background = 'transparent'; }">
        <TeamEmblem :store="s" :size="24" />
        <span :style="{ fontWeight: s.id === store?.id ? 700 : 500 }" class="wx-store-switcher-8">{{ s.teamName || s.storeTitle }}</span>
        <IconCheck v-if="s.id === store?.id" :size="15" />
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of StoreSwitcher (workspace asset 6).
import { IconChevron, IconCheck } from "../icons.js";
import TeamEmblem from "./TeamEmblem.vue";

export default {
  name: "WxStoreSwitcher",
  components: { IconChevron, IconCheck, TeamEmblem },
  props: { store: {}, stores: { type: Array, default: () => [] }, onSwitchStore: Function },
  data() {
    return { open: false };
  },
  computed: {
    list() {
      return this.stores.length ? this.stores : [this.store];
    },
  },
  mounted() {
    this._outside = (e) => { if (this.$refs.root && !this.$refs.root.contains(e.target)) this.open = false; };
    document.addEventListener("mousedown", this._outside);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._outside);
  },
};
</script>

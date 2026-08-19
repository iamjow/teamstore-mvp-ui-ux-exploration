<template>
  <div class="wx-feature-gate-7">
    <!-- VIEW STORE link -->
    <button @click="onViewStore" class="wx-live-store-controls-1">
      <IconExternal :size="17" :style="{ strokeWidth: 1.9 }" /> View Store
    </button>

    <!-- Status pill (read-only label) -->
    <span :style="{ background: onHold ? '#fdf2d6' : '#d6f5e3', color: onHold ? '#9a6a05' : '#1f8a55' }" class="wx-live-store-controls-2">
      <span :style="{ background: onHold ? '#d4a017' : '#1f8a55' }" class="wx-status-dropdown-2" />
      {{ onHold ? "ON HOLD" : "Active" }}
    </span>

    <!-- Store switcher -->
    <div ref="switcher" class="wx-store-switcher-1">
      <button @click="toggleSwitcher" class="wx-live-store-controls-3">
        <StoreLogoChip :store="store" :size="22" />
        <span class="wx-live-store-controls-4">
          {{ store.teamName || store.storeTitle || "[TEAM NAME]" }}
        </span>
        <IconChevron :size="16" :style="{ transform: `rotate(${switchOpen ? 180 : 0}deg)`, transition: 'transform .15s', color: '#6b6b72' }" />
      </button>
      <div v-if="switchOpen" class="wx-live-store-controls-5">
        <div class="wx-live-store-controls-6">
          LIVE STORES
        </div>
        <button v-for="s in liveStores" :key="s.id" @click="onSwitchStore(s.id); switchOpen = false" :style="{ background: s.id === store.id ? '#f7f7f8' : 'transparent' }" class="wx-live-store-controls-7"
          @mouseenter="(e) => { if (s.id !== store.id) e.currentTarget.style.background = '#fafafb'; }"
          @mouseleave="(e) => { if (s.id !== store.id) e.currentTarget.style.background = 'transparent'; }">
          <StoreLogoChip :store="s" :size="22" />
          <span class="wx-live-store-controls-8">
            {{ s.teamName || s.storeTitle }}
          </span>
          <span :style="{ color: s.status === 'hold' ? '#9a6a05' : '#1f8a55', background: s.status === 'hold' ? '#fdf2d6' : '#d6f5e3' }" class="wx-live-store-controls-9">{{ s.status === "hold" ? "ON HOLD" : "ACTIVE" }}</span>
          <IconCheck v-if="s.id === store.id" :size="15" :style="{ color: '#0e0e10' }" />
        </button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of LiveStoreControls (workspace asset 17) — VIEW STORE link
// + status pill + store switcher. The onSetStatus prop is carried over from
// the original signature (its render didn't use it either).
import { IconExternal, IconChevron, IconCheck } from "../icons.js";
import StoreLogoChip from "./StoreLogoChip.vue";

export default {
  name: "WxLiveStoreControls",
  components: { IconExternal, IconChevron, IconCheck, StoreLogoChip },
  props: { store: Object, liveStores: { type: Array, default: () => [] }, onViewStore: Function, onSwitchStore: Function, onSetStatus: Function },
  data() {
    return { switchOpen: false };
  },
  computed: {
    onHold() {
      return this.store.status === "hold";
    },
  },
  mounted() {
    this._outside = (e) => { if (this.$refs.switcher && !this.$refs.switcher.contains(e.target)) this.switchOpen = false; };
    document.addEventListener("mousedown", this._outside);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._outside);
  },
  methods: {
    toggleSwitcher() {
      this.switchOpen = !this.switchOpen;
      // Preserved from the original: it called setStatusOpen(false) here, but
      // no such state exists in the component — the call throws after the
      // toggle applies. Kept verbatim (behavior preservation over cleanup).
      setStatusOpen(false); // eslint-disable-line no-undef
    },
  },
};
</script>

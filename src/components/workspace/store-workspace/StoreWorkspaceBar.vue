<template>
  <div class="wx-store-workspace-bar-1">
    <!-- Left — back to stores -->
    <div class="wx-store-workspace-bar-2">
      <button @click="onBack && onBack()" class="wx-store-workspace-bar-3"
        @mouseenter="(e) => (e.currentTarget.style.opacity = '.62')"
        @mouseleave="(e) => (e.currentTarget.style.opacity = '1')">
        <IconChevronLeft :size="20" /> Back to Stores
      </button>
    </div>

    <!-- Center — team identity, emblem stacked above the name -->
    <div class="wx-store-workspace-bar-4">
      <TeamEmblem :store="store" :size="34" />
      <h1 class="wx-store-workspace-bar-5">
        {{ store.teamName || store.storeTitle || "[TEAM NAME]" }}
      </h1>
    </div>

    <!-- Right — preview store + actions menu -->
    <div class="wx-store-workspace-bar-6">
      <button @click="!readOnly && previewStore()" :disabled="readOnly" :title="readOnly ? 'Storefront is closed for archived stores' : 'Preview the customer storefront'" :style="{ cursor: readOnly ? 'not-allowed' : 'pointer', opacity: readOnly ? 0.4 : 1 }" class="wx-store-workspace-bar-7"
        @mouseenter="(e) => { if (readOnly) return; e.currentTarget.style.background = 'rgba(255,255,255,.1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.7)'; }"
        @mouseleave="(e) => { if (readOnly) return; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.4)'; }">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.8" />
          <path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor" />
        </svg>
        {{ readOnly ? "Storefront Closed" : "Preview Store" }}
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of StoreWorkspaceBar (workspace asset 6). The unused
// menuOpen/menuRef state from the original is not carried (its menu markup
// was never rendered); liveStores/onViewStore/onSetStatus/onSwitchStore/
// onCreateTemplate props stay declared like the original signature.
import { IconChevronLeft } from "../icons.js";
import TeamEmblem from "./TeamEmblem.vue";

export default {
  name: "WxStoreWorkspaceBar",
  components: { IconChevronLeft, TeamEmblem },
  props: { store: {}, liveStores: { type: Array, default: () => [] }, onViewStore: Function, onSetStatus: Function, onSwitchStore: Function, onBack: Function, onCreateTemplate: Function, readOnly: Boolean },
  methods: {
    previewStore() {
      window.location.href = encodeURI("Team Store Storefront.dc.html");
    },
  },
};
</script>

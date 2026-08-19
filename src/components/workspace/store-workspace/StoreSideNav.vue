<template>
  <nav class="wx-store-side-nav-1">
    <button v-for="it in WORKSPACE_NAV" :key="it.id" @click="onChange && onChange(it.id)" :title="labelFor(it)" :style="{ background: tab === it.id ? '#ececf0' : 'transparent' }" class="wx-store-side-nav-2"
      @mouseenter="(e) => { if (tab !== it.id) e.currentTarget.style.background = '#f6f6f8'; }"
      @mouseleave="(e) => { if (tab !== it.id) e.currentTarget.style.background = 'transparent'; }">
      <span :style="{ background: tab === it.id ? '#0e0e10' : 'transparent', color: tab === it.id ? '#fff' : '#0e0e10' }" class="wx-store-side-nav-3">
        <component :is="it.icon" :size="tab === it.id ? 22 : 24" :stroke="tab === it.id ? 2 : 1.7" />
        <span v-if="badges[it.id]" class="wx-store-side-nav-4" />
      </span>
      <span :style="{ fontSize: '13px', fontWeight: tab === it.id ? 700 : 600, color: tab === it.id ? '#0e0e10' : '#52525a' }" class="wx-store-side-nav-5">
        {{ labelFor(it) }}
      </span>
    </button>
  </nav>
</template>

<script>
// Vue conversion of StoreSideNav (workspace asset 6) — the workspace icon
// side-rail rendered by the embedded Dashboard.
import { IconBarGraphBox, IconUsers, IconShirt, IconReceipt, IconSettings } from "../icons.js";

export const WORKSPACE_NAV = [
  { id: "payouts", label: "Reports", icon: IconBarGraphBox },
  { id: "roster", label: "Roster", icon: IconUsers },
  { id: "products", label: "Products", icon: IconShirt },
  { id: "orders", label: "Orders", icon: IconReceipt },
  { id: "general", label: "Settings", icon: IconSettings },
];

export default {
  name: "WxStoreSideNav",
  props: { tab: {}, onChange: Function, badges: { type: Object, default: () => ({}) }, store: {} },
  data() {
    return { WORKSPACE_NAV };
  },
  methods: {
    labelFor(it) {
      return it.id === "roster" ? ((this.store && this.store.storeType === "league") ? "My Teams" : "My Team") : it.label;
    },
  },
};
</script>

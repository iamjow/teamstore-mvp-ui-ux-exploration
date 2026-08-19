<template>
  <img v-if="store?.teamLogo?.url" :src="store.teamLogo.url" alt="" :style="{ width: size + 'px', height: size + 'px' }" class="wx-store-logo-chip-1">
  <span v-else :style="{ width: size + 'px', height: size + 'px', background: store?.teamLogo?.color || store?.teamColors?.[0] || '#e1e2dd', fontWeight: 800, fontSize: size * 0.5 + 'px' }" class="wx-store-logo-chip-2">
    {{ store?.teamLogo?.mono || (store?.teamName || store?.storeTitle || "T")[0]?.toUpperCase() }}
  </span>
</template>

<script>
// Vue conversion of StoreLogoChip (workspace asset 17).
export default {
  name: "WxStoreLogoChip",
  props: { store: {}, size: { type: Number, default: 22 } },
};
</script>

<template>
  <span :style="{ gap: big ? '9px' : '7px', padding: big ? '5px 14px 5px 5px' : '3px 11px 3px 4px' }" class="wx-store-tag-1">
    <span :style="{ width: big ? '24px' : '20px', height: big ? '24px' : '20px', background: color, fontWeight: 800, fontSize: big ? '10px' : '9px' }" class="wx-league-avatar-2">{{ initials }}</span>
    <span :style="{ fontSize: big ? '13px' : '12px', fontWeight: 700 }" class="wx-store-tag-2">{{ name }}</span>
  </span>
</template>

<script>
// Vue conversion of StoreTag (workspace asset 13, cross-store orders section)
// — store identity pill: colored initials avatar + store name.
export default {
  name: "WxStoreTag",
  props: { store: {}, size: { default: "sm" } },
  computed: {
    color() {
      return this.store?.teamColors?.[0] || "#1d3a8a";
    },
    name() {
      return this.store?.teamName || this.store?.storeTitle || "Store";
    },
    initials() {
      const name = this.name;
      return name.replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || name.slice(0, 2).toUpperCase();
    },
    big() {
      return this.size === "lg";
    },
  },
};
</script>

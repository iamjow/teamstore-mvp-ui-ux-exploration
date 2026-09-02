<template>
  <SectionSideNav :items="items" :value="value" :on-change="onChange" />
</template>

<script>
// Vue conversion of StoreSettingsNav (workspace asset 28, pulled forward for
// phase 10).
import SectionSideNav from "./SectionSideNav.vue";
import { isMultiSourceStore } from "../products/pte-shared.js";

export default {
  name: "WxStoreSettingsNav",
  components: { SectionSideNav },
  props: { store: {}, value: {}, onChange: Function },
  computed: {
    items() {
      const items = [
        { id: "store", label: "General", desc: "Details, branding & contact" },
        { id: "schedule", label: "Schedule & Status", desc: "Order window & close dates" },
        { id: "team", label: "Team & Roster", desc: "Roster rules & jersey numbers" },
        { id: "distribution", label: "Distribution & Fulfillment", desc: "Shipping, managers & access" },
      ];
      if (typeof isMultiSourceStore === "function" && isMultiSourceStore(this.store)) items.push({ id: "catalog", label: "Catalog & Decoration", desc: "Seller scope & art policy" });
      return items;
    },
  },
};
</script>

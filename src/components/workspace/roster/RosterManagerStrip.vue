<template>
  <div class="wx-roster-manager-strip-1">
    <span class="wx-roster-manager-strip-2"><IconVan :size="20" /></span>
    <div class="wx-manage-store-workspace-4">
      <div class="wx-roster-manager-strip-3">Order Fulfillment</div>
      <div class="wx-roster-manager-strip-4">
        {{ main || "Orders shipping to team managers" }}
        <span v-if="accent" :style="{ color: accentColor || '#c2410c' }" class="wx-roster-manager-strip-5">{{ accent }}</span>
      </div>
      <div v-if="note" class="wx-roster-manager-strip-6">{{ note }}</div>
    </div>
    <button v-if="onManage" type="button" @click="onManage" class="wx-roster-manager-strip-7">
      <IconEdit :size="13" :style="{ strokeWidth: 2 }" /> {{ manageLabel || "Manage in Settings" }}
    </button>
  </div>
</template>

<script>
// Vue conversion of RosterManagerStrip (workspace asset 19) — read-only
// manager strip for Rosters-tab detail views.
import { IconEdit } from "../icons.js";
import IconVan from "./IconVan.vue";

export default {
  name: "WxRosterManagerStrip",
  components: { IconEdit, IconVan },
  props: { main: {}, accent: {}, accentColor: {}, note: {}, onManage: {}, manageLabel: {} },
};
</script>

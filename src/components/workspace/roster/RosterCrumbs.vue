<template>
  <div class="wx-roster-crumbs-1">
    <template v-for="(it, i) in items" :key="i">
      <button v-if="it.onClick && !(i === items.length - 1)" @click="it.onClick" class="wx-roster-crumbs-2">{{ it.label }}</button>
      <span v-else class="wx-create-group-modal-12">{{ it.label }}</span>
      <IconChevronRight v-if="!(i === items.length - 1)" :size="14" :style="{ color: '#c0c0c6', strokeWidth: 2 }" />
    </template>
  </div>
</template>

<script>
// Vue conversion of RosterCrumbs (workspace asset 19) — breadcrumb trail
// shared by the roster detail views.
import { IconChevronRight } from "../icons.js";

export default {
  name: "WxRosterCrumbs",
  components: { IconChevronRight },
  props: { items: {} },
};
</script>

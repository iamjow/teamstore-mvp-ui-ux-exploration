<template>
  <div class="wx-drawer-crumbs-1">
    <template v-if="view === 'item'">
      <a href="#" @click.prevent="onView('order')" class="wx-drawer-crumbs-2">Order View</a>
      <IconChevronRight :size="14" :style="{ color: '#9a9aa1' }" />
      <span class="wx-create-group-modal-12">Item View</span>
    </template>
    <span v-else class="wx-create-group-modal-12">Order View</span>
  </div>
</template>

<script>
// Vue conversion of DrawerCrumbs (workspace asset 22).
import { IconChevronRight } from "../icons.js";

export default {
  name: "WxDrawerCrumbs",
  components: { IconChevronRight },
  props: { view: {}, onView: Function },
};
</script>

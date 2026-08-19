<template>
  <div @click.stop class="wx-row-menu-1">
    <MenuItem :on-click="onEdit"><template #icon><IconEdit :size="14" /></template>Edit Player</MenuItem>
    <MenuItem :on-click="onShare"><template #icon><ShareLinkIcon :size="14" /></template>Share Store Link</MenuItem>
    <MenuItem :on-click="onDelete" danger><template #icon><IconTrash :size="14" /></template>Delete Player</MenuItem>
  </div>
</template>

<script>
// Vue conversion of RowMenu (workspace asset 19) — player row actions menu
// with deferred outside-click close.
import MenuItem from "./MenuItem.vue";
import ShareLinkIcon from "./ShareLinkIcon.vue";
import { IconEdit, IconTrash } from "../icons.js";

export default {
  name: "WxRowMenu",
  components: { MenuItem, ShareLinkIcon, IconEdit, IconTrash },
  props: { onEdit: Function, onShare: Function, onDelete: Function, onClose: Function },
  mounted() {
    this._handler = () => this.onClose();
    this._t = setTimeout(() => document.addEventListener("click", this._handler), 0);
  },
  beforeUnmount() {
    clearTimeout(this._t);
    document.removeEventListener("click", this._handler);
  },
};
</script>

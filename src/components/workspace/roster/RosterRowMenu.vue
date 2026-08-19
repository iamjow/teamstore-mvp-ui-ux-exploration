<template>
  <div @click.stop class="wx-roster-row-menu-1">
    <MenuItem :on-click="onEdit"><template #icon><IconEdit :size="14" /></template>Rename</MenuItem>
    <MenuItem :on-click="onDelete" danger><template #icon><IconTrash :size="14" /></template>Delete Roster</MenuItem>
  </div>
</template>

<script>
// Vue conversion of RosterRowMenu (workspace asset 19) — outside-click closes
// via a deferred document listener, matching the React effect.
import MenuItem from "./MenuItem.vue";
import { IconEdit, IconTrash } from "../icons.js";

export default {
  name: "WxRosterRowMenu",
  components: { MenuItem, IconEdit, IconTrash },
  props: { onEdit: Function, onDelete: Function, onClose: Function },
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

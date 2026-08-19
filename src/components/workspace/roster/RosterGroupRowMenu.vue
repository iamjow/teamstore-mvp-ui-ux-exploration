<template>
  <div @click.stop class="wx-roster-group-row-menu-1">
    <MenuItem v-if="onEdit" :on-click="onEdit"><template #icon><IconEdit :size="14" /></template>Edit Group</MenuItem>
    <MenuItem :on-click="onDelete" danger><template #icon><IconTrash :size="14" /></template>{{ deleteLabel || "Delete Group" }}</MenuItem>
  </div>
</template>

<script>
// Vue conversion of RosterGroupRowMenu (workspace asset 19) — menu for
// roster-group cards (Rename + Delete) and in-group roster rows (Delete only).
import MenuItem from "./MenuItem.vue";
import { IconEdit, IconTrash } from "../icons.js";

export default {
  name: "WxRosterGroupRowMenu",
  components: { MenuItem, IconEdit, IconTrash },
  props: { onEdit: Function, onDelete: Function, onClose: Function, deleteLabel: {} },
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

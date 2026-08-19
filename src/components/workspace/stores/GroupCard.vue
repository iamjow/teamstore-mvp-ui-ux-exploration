<template>
  <div class="wx-group-card-1"
    @mouseenter="(e) => { e.currentTarget.style.boxShadow = '0 8px 22px rgba(20,20,30,.09)'; e.currentTarget.style.borderColor = '#d4d4d8'; }"
    @mouseleave="(e) => { e.currentTarget.style.boxShadow = '0 1px 2px rgba(20,20,30,.03)'; e.currentTarget.style.borderColor = '#ececf0'; }">
    <div class="wx-group-card-2">
      <div class="wx-group-card-3">Group</div>
      <div class="wx-group-card-4">
        <IconGrid :size="32" :stroke="1.7" />
      </div>
    </div>
    <div class="wx-group-card-5">
      <div class="wx-group-card-6">{{ group.name }}</div>
      <div class="wx-group-store-select-row-4">{{ count }} {{ count === 1 ? "team" : "teams" }}</div>
    </div>
    <div class="wx-group-card-7">
      <button @click="onOpen" class="wx-group-card-8"
        @mouseenter="(e) => { e.currentTarget.style.background = '#0e0e10'; e.currentTarget.style.color = '#fff'; }"
        @mouseleave="(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#0e0e10'; }">
        Open Group
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of GroupCard (workspace asset 11) — sits at the front of a
// league grid; opens the group's stores.
import { IconGrid } from "../icons.js";

export default {
  name: "WxGroupCard",
  components: { IconGrid },
  props: { group: Object, onOpen: Function },
  computed: {
    count() {
      return (this.group.storeIds || []).length;
    },
  },
};
</script>

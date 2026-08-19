<template>
  <div @click="onOpen" @mouseenter="hover = true" @mouseleave="hover = false; menu = false"
    :style="{ borderTop: first ? 'none' : '1px solid #f3f3f4', background: hover ? '#fafafb' : '#fff' }" class="wx-loose-roster-row-1">
    <div :style="{ background: group.color, fontWeight: 800, fontSize: (roster.division || '').length > 2 ? '12px' : '13px' }" class="wx-group-roster-row-1">{{ roster.division || rInitials(roster.name) }}</div>
    <div class="wx-manage-store-workspace-4">
      <div class="wx-section-head-2">{{ roster.name }}</div>
      <div class="wx-group-roster-row-2">
        <TeamManagerLabel v-if="mgr" :mgr="mgr" :on-assign="onAssign" />
        <template v-else>{{ group.name }} · {{ group.sport }}</template>
      </div>
    </div>
    <span class="wx-team-canvas-view-16">{{ roster.players }} players</span>
    <div class="wx-store-switcher-1">
      <button @click.stop="menu = !menu" title="Roster actions" class="wx-loose-roster-row-5">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.7" /><circle cx="12" cy="12" r="1.7" /><circle cx="19" cy="12" r="1.7" /></svg>
      </button>
      <RosterGroupRowMenu v-if="menu"
        delete-label="Delete Roster"
        :on-delete="() => { menu = false; onDelete && onDelete(); }"
        :on-close="() => (menu = false)" />
    </div>
    <IconChevronRight :size="16" :style="{ color: '#c0c0c6', strokeWidth: 2 }" />
  </div>
</template>

<script>
// Vue conversion of GroupRosterRow (workspace asset 19) — roster row inside
// the group detail list.
import { IconChevronRight } from "../icons.js";
import { rInitials } from "../roster-seeds.js";
import TeamManagerLabel from "./TeamManagerLabel.vue";
import RosterGroupRowMenu from "./RosterGroupRowMenu.vue";

export default {
  name: "WxGroupRosterRow",
  components: { IconChevronRight, TeamManagerLabel, RosterGroupRowMenu },
  props: { roster: {}, group: {}, first: {}, onOpen: Function, onDelete: Function, mgr: {}, onAssign: {} },
  data() {
    return { hover: false, menu: false };
  },
  methods: { rInitials },
};
</script>

<template>
  <div @mouseenter="hover = true" @mouseleave="hover = false; menu = false"
    :style="{ borderTop: first ? 'none' : '1px solid #f3f3f4', background: hover ? '#fafafb' : '#fff' }" class="wx-loose-roster-row-1" @click="onOpen">
    <div class="wx-loose-roster-row-2">{{ rInitials(roster.name) }}</div>
    <div class="wx-manage-store-workspace-4">
      <div class="wx-section-head-2">{{ roster.name }}</div>
      <div class="wx-loose-roster-row-3">
        Team Code {{ rTeamCode(roster.id) }}
        <span v-if="mgr" class="wx-loose-roster-row-4">{{ " · " }}<template v-if="mgr.src === 'league'">No team manager assigned</template><template v-else>Team manager <span class="wx-summary-row-2">{{ mgr.name }}</span></template></span>
      </div>
    </div>
    <span class="wx-team-canvas-view-16">{{ roster.players }} players</span>
    <div class="wx-store-switcher-1">
      <button @click.stop="menu = !menu" title="Roster actions" class="wx-loose-roster-row-5">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.7" /><circle cx="12" cy="12" r="1.7" /><circle cx="19" cy="12" r="1.7" /></svg>
      </button>
      <RosterRowMenu v-if="menu"
        :on-edit="() => { menu = false; onEdit(); }"
        :on-delete="() => { menu = false; onDelete(); }"
        :on-close="() => (menu = false)" />
    </div>
    <IconChevronRight :size="16" :style="{ color: '#c0c0c6', strokeWidth: 2 }" />
  </div>
</template>

<script>
// Vue conversion of LooseRosterRow (workspace asset 19) — standalone roster
// row on the roster home view. `onAssign` is declared but unused in the
// original — kept declared.
import { IconChevronRight } from "../icons.js";
import { rInitials } from "../roster-seeds.js";
import { rTeamCode } from "./roster-org.js";
import RosterRowMenu from "./RosterRowMenu.vue";

export default {
  name: "WxLooseRosterRow",
  components: { IconChevronRight, RosterRowMenu },
  props: { roster: {}, first: {}, mgr: {}, onAssign: {}, onOpen: Function, onEdit: Function, onDelete: Function },
  data() {
    return { hover: false, menu: false };
  },
  methods: { rInitials, rTeamCode },
};
</script>

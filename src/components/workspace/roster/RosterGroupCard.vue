<template>
  <div @click="onOpen"
    @mouseenter="hover = true" @mouseleave="hover = false; menu = false"
    :style="{ boxShadow: hover ? '0 10px 26px rgba(20,20,30,.12)' : '0 1px 2px rgba(20,20,30,.04)', transform: hover ? 'translateY(-2px)' : 'translateY(0)' }" class="wx-roster-group-card-1">
    <!-- Colored header -->
    <div :style="{ background: group.color }" class="wx-roster-group-card-2">
      <div class="wx-roster-group-card-3">{{ rInitials(group.name) }}</div>
      <div class="wx-manage-store-workspace-4">
        <div class="wx-roster-group-card-4">{{ group.name }}</div>
        <div class="wx-roster-group-card-5">TEAM CODE {{ rTeamCode(group.id) }}</div>
      </div>
      <div class="wx-roster-group-card-6">
        <div role="button" title="Group actions" @click.stop="menu = !menu"
          :style="{ background: menu ? 'rgba(255,255,255,.2)' : 'transparent' }" class="wx-roster-group-card-7">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.7" /><circle cx="12" cy="12" r="1.7" /><circle cx="19" cy="12" r="1.7" /></svg>
        </div>
        <RosterGroupRowMenu v-if="menu"
          :on-edit="() => { menu = false; onEdit && onEdit(); }"
          :on-delete="() => { menu = false; onDelete && onDelete(); }"
          :on-close="() => (menu = false)" />
      </div>
    </div>
    <!-- Division tags -->
    <div class="wx-roster-group-card-8">
      <span v-if="group.rosters.length === 0" class="wx-roster-group-card-9">No rosters yet</span>
      <template v-else>
        <span v-for="r in group.rosters" :key="r.id" :style="{ color: group.color, background: rTint(group.color, 0.1) }" class="wx-roster-group-card-10">{{ r.name }}</span>
      </template>
    </div>
    <!-- Footer -->
    <div class="wx-roster-group-card-11">
      <span class="wx-roster-group-card-12">
        {{ group.rosters.length }} {{ group.rosters.length === 1 ? "roster" : "rosters" }} · {{ players }} players
      </span>
      <IconChevronRight :size="16" :style="{ color: '#c0c0c6', strokeWidth: 2 }" />
    </div>
  </div>
</template>

<script>
// Vue conversion of RosterGroupCard (workspace asset 19) — group tile on the
// roster home grid with hover lift + actions menu.
import { IconChevronRight } from "../icons.js";
import { rInitials } from "../roster-seeds.js";
import { rTint, rTeamCode, groupPlayerCount } from "./roster-org.js";
import RosterGroupRowMenu from "./RosterGroupRowMenu.vue";

export default {
  name: "WxRosterGroupCard",
  components: { IconChevronRight, RosterGroupRowMenu },
  props: { group: {}, onOpen: Function, onEdit: Function, onDelete: Function },
  data() {
    return { hover: false, menu: false };
  },
  computed: {
    players() { return groupPlayerCount(this.group); },
  },
  methods: { rInitials, rTint, rTeamCode },
};
</script>

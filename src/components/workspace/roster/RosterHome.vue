<template>
  <div class="wx-products-tab-1">
    <!-- Page header -->
    <div class="wx-roster-home-1">
      <div>
        <div class="wx-team-canvas-view-21">{{ singleMode ? "My Team" : "My Teams" }}</div>
        <div class="wx-roster-home-2">
          {{ singleMode
            ? `Single-team store · ${stats.totalPlayers} players`
            : `${stats.totalGroups} ${stats.totalGroups === 1 ? "group" : "groups"} · ${stats.totalRosters} ${stats.totalRosters === 1 ? "roster" : "rosters"} · ${stats.totalPlayers} players` }}
        </div>
      </div>
      <span v-if="singleMode" class="wx-roster-home-3">
        <IconUsers :size="14" /> Single-Team Locker — one roster
      </span>
    </div>

    <div v-if="empty" class="wx-roster-home-4">
      <div class="wx-section-head-2">No rosters yet</div>
      <div class="wx-roster-home-5">
        Add divisions and teams on the canvas — or launch without a roster and let teams fill in from orders.
      </div>
    </div>

    <!-- Groups grid -->
    <div v-if="groups.length > 0" class="wx-roster-home-6">
      <RosterGroupCard v-for="g in groups" :key="g.id" :group="g" :on-open="() => onOpenGroup(g)" :on-edit="() => onEditGroup && onEditGroup(g)" :on-delete="() => onDeleteGroup && onDeleteGroup(g)" />
    </div>

    <!-- Standalone rosters -->
    <div v-if="loose.length > 0" :style="{ marginTop: groups.length > 0 ? '40px' : '0' }">
      <div v-if="!singleMode" class="wx-roster-home-7">
        <div class="wx-team-canvas-view-21">Rosters</div>
        <div class="wx-group-store-select-row-4">Not in a group</div>
      </div>
      <div class="wx-review-products-3">
        <LooseRosterRow v-for="(r, i) in loose" :key="r.id" :roster="r" :first="i === 0"
          :mgr="managerGated ? effectiveManagerFor(org, store, null, r.id) : null"
          :on-assign="onManageManagers ? () => onManageManagers(null, r.id) : null"
          :on-open="() => onOpenRoster(r)"
          :on-edit="() => onEditRoster(r)"
          :on-delete="() => onDeleteRoster(r.id)" />
      </div>
    </div>
    <FloatingActionBar v-if="!singleMode">
      <Button variant="secondary" @click="onNewRoster">
        <IconPlus :size="14" :style="{ strokeWidth: 2.4 }" /> New Roster
      </Button>
      <Button variant="primary" @click="onNewGroup">
        <IconPlus :size="14" :style="{ strokeWidth: 2.4 }" /> New Roster Group
      </Button>
    </FloatingActionBar>
  </div>
</template>

<script>
// Vue conversion of RosterHome (workspace asset 19) — groups grid +
// standalone rosters.
import Button from "../Button.vue";
import { IconUsers, IconPlus } from "../icons.js";
import FloatingActionBar from "../dashboard/FloatingActionBar.vue";
import RosterGroupCard from "./RosterGroupCard.vue";
import LooseRosterRow from "./LooseRosterRow.vue";
import { effectiveManagerFor } from "./roster-org.js";

export default {
  name: "WxRosterHome",
  components: { Button, IconUsers, IconPlus, FloatingActionBar, RosterGroupCard, LooseRosterRow },
  props: { groups: {}, loose: {}, stats: {}, singleMode: {}, org: {}, store: {}, managerGated: {}, onManageManagers: {}, onOpenGroup: Function, onOpenRoster: Function, onNewGroup: Function, onNewRoster: Function, onEditRoster: Function, onDeleteRoster: Function, onEditGroup: Function, onDeleteGroup: Function },
  computed: {
    empty() { return this.groups.length === 0 && this.loose.length === 0; },
  },
  methods: { effectiveManagerFor },
};
</script>

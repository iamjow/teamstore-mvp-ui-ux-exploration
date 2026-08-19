<template>
  <div class="wx-products-tab-1">
    <RosterCrumbs :items="[{ label: 'Roster Groups', onClick: onHome }, { label: group.name }]" />

    <template v-if="managerGated">
      <RosterManagerStrip v-if="mgrMode === 'teams'"
        :accent="`${teamsSet} of ${group.rosters.length} assigned`"
        :accent-color="teamsSet >= group.rosters.length && group.rosters.length > 0 ? '#1f7a44' : '#c2410c'"
        note="Every roster needs its own team manager before pending orders for this group can be submitted."
        :on-manage="onManageManagers ? () => onManageManagers(group.id, null) : null" />
      <RosterManagerStrip v-else-if="mgrMode === 'league'" main="Orders shipping to league manager"
        :accent="leagueManagerName(store)"
        accent-color="#1f7a44"
        note="Set in Settings → Team Manager & Freight Mapping — bulk freight for this group routes to the league manager." />
      <RosterManagerStrip v-else-if="groupEff.src !== 'group'" main="Orders shipping to group manager"
        accent="Not assigned"
        accent-color="#c2410c"
        note="A group manager is required before pending orders for this group can be submitted."
        :on-manage="onManageManagers ? () => onManageManagers(group.id, null) : null" />
      <RosterManagerStrip v-else main="Orders shipping to group manager"
        :accent="groupEff.name"
        accent-color="#1f7a44"
        :note="`Applies to all ${group.rosters.length} teams in this group.`"
        :on-manage="onManageManagers ? () => onManageManagers(group.id, null) : null" />
    </template>
    <RosterBanner
      :color="group.color" :avatar="rInitials(group.name)" :title="group.name" :on-edit="onEdit">
      <template #subtitle>
        <template v-if="managerGated && mgrMode === 'group' && groupEff.src === 'group'">Team Code {{ rTeamCode(group.id) }}{{ " · " }}Group manager{{ " " }}<span class="wx-summary-row-2">{{ groupEff.name }}</span></template>
        <template v-else>{{ `Team Code ${rTeamCode(group.id)}` }}</template>
      </template>
      <template #right>{{ `${players} players` }}</template>
    </RosterBanner>

    <div class="wx-panel-2">
      <div class="wx-section-head-2">
        {{ group.rosters.length }} {{ group.rosters.length === 1 ? "Roster" : "Rosters" }}
      </div>
      <Button variant="secondary" @click="onAddRoster">
        <IconPlus :size="14" :style="{ strokeWidth: 2.4 }" /> Add Roster
      </Button>
    </div>

    <div v-if="group.rosters.length === 0" class="wx-roster-group-detail-1">
      <div class="wx-roster-group-detail-2">No rosters in this group yet</div>
      <div class="wx-roster-group-detail-3">Add a roster and it will inherit {{ group.name }}'s branding.</div>
    </div>
    <div v-else class="wx-review-products-3">
      <GroupRosterRow v-for="(r, i) in group.rosters" :key="r.id" :roster="r" :group="group" :first="i === 0" :on-open="() => onOpenRoster(r)" :on-delete="() => onDeleteRoster && onDeleteRoster(r)"
        :mgr="managerGated && mgrMode === 'teams' ? effectiveManagerFor(org, store, group.id, r.id) : null"
        :on-assign="onManageManagers ? () => onManageManagers(group.id, r.id) : null" />
    </div>
  </div>
</template>

<script>
// Vue conversion of RosterGroupDetail (workspace asset 19) — group detail:
// banner + roster list + add roster. Freight-mapping mode from Settings →
// Team Manager & Freight Mapping: "group" shows the group-manager
// label/Assign; "teams" shows per-roster team-manager labels instead.
import Button from "../Button.vue";
import { IconPlus } from "../icons.js";
import { rInitials } from "../roster-seeds.js";
import { rTeamCode, groupPlayerCount, managerComplete, effectiveManagerFor, leagueManagerName } from "./roster-org.js";
import RosterCrumbs from "./RosterCrumbs.vue";
import RosterBanner from "./RosterBanner.vue";
import RosterManagerStrip from "./RosterManagerStrip.vue";
import GroupRosterRow from "./GroupRosterRow.vue";

export default {
  name: "WxRosterGroupDetail",
  components: { Button, IconPlus, RosterCrumbs, RosterBanner, RosterManagerStrip, GroupRosterRow },
  props: { group: {}, onHome: Function, onOpenRoster: Function, onAddRoster: Function, onEdit: Function, onDelete: Function, onDeleteRoster: Function, org: {}, store: {}, managerGated: {}, onManageManagers: {} },
  computed: {
    players() { return groupPlayerCount(this.group); },
    mgrMode() { return this.managerGated ? (((this.org && this.org.modes) || {})[this.group.id] || "league") : null; },
    teamsSet() { return this.group.rosters.filter((r) => managerComplete(((this.org && this.org.managers) || {})[r.id])).length; },
    groupEff() { return effectiveManagerFor(this.org, this.store, this.group.id, null); },
  },
  methods: { rInitials, rTeamCode, effectiveManagerFor, leagueManagerName },
};
</script>

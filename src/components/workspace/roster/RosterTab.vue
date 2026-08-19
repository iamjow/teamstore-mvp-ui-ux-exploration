<template>
  <!-- Single-Team Locker: no groups, no naming, no breadcrumbs/banner —
       clicking the Roster tab drops straight into the one roster's player table. -->
  <RosterPlayerTable v-if="singleMode" :store="store" :start-empty="(single?.players || 0) === 0"
    :roster-name="single ? single.name : 'your team'"
    :injected="injected[sid]" :on-numbers="handleNumbers">
    <template #header>
      <BankZone :team-id="sid" :team-name="single ? single.name : 'your team'" :org="org" :set-org="setOrg" :roster-numbers="rosterNums" :on-commit="(p) => commitFromBank(sid, p)" />
    </template>
  </RosterPlayerTable>
  <!-- Per-roster fulfillment only applies when the group is set to individual
       team managers in Settings; in group/league-manager modes freight is handled
       at the group level, so no strip or manager label shows here. -->
  <RosterPlayerTable v-else-if="nav.view === 'roster'" :store="store" :start-empty="nav.fresh" :injected="injected[nav.rosterId]" :on-numbers="handleNumbers"
    :roster-name="nav.title"
    :on-delete-roster="deleteCurrentRoster">
    <template #header>
      <div>
        <RosterCrumbs :items="crumbs" />
        <RosterManagerStripEditable v-if="eff" :org="org" :set-org="setOrg" :roster-id="nav.rosterId" :eff="eff" :on-toast="(m) => (toast = m)" />
        <RosterBanner :color="nav.color" :avatar="nav.avatar" :title="nav.title">
          <template #subtitle>
            <template v-if="eff && nav.groupId">
              <a v-if="eff.src !== 'team'" href="#" @click.prevent="onManageManagers && onManageManagers(nav.groupId, nav.rosterId)"
                class="wx-roster-tab-1">Add team manager</a>
              <template v-else>Team Manager <span class="wx-summary-row-2">{{ eff.name }}</span></template>
            </template>
            <template v-else>{{ nav.subtitle }}</template>
          </template>
        </RosterBanner>
        <BankZone :team-id="nav.rosterId" :team-name="nav.title" :org="org" :set-org="setOrg" :roster-numbers="rosterNums" :on-commit="(p) => commitFromBank(nav.rosterId, p)" />
      </div>
    </template>
  </RosterPlayerTable>
  <!-- Flattened structure: the division → team canvas replaces the old
       roster-group card grid entirely (My Teams). -->
  <TeamCanvasView v-else
    :groups="groups" :loose="loose" :org="org" :set-org="setOrg" :store="store"
    :manager-gated="managerGated" :on-manage-managers="onManageManagers"
    :stats="{ totalGroups, totalRosters, totalPlayers }"
    :on-open-roster="openRoster"
    :set-toast="(m) => (toast = m)" />
  <RosterGroupModal
    :open="!!groupModal"
    :mode="groupModal?.mode"
    :initial="groupModal?.group"
    :org="org" :store="store" :manager-gated="managerGated"
    :on-close="() => (groupModal = null)"
    :on-save="saveGroup"
    :on-delete="() => {
      const g = groupModal?.group; groupModal = null;
      if (g) confirm = { kind: 'group', id: g.id, name: g.name, rosterCount: g.rosters.length };
    }" />
  <NewRosterModal
    :open="!!looseModal"
    :mode="looseModal?.mode"
    :initial="looseModal?.roster"
    :groups="groups"
    :on-close="() => (looseModal = null)"
    :on-save="saveLoose" />
  <AddRosterModal
    :open="!!addRosterFor"
    :group="addRosterFor"
    :on-close="() => (addRosterFor = null)"
    :on-add="(payload) => addRoster(addRosterFor.id, payload)" />
  <RosterConfirmDeleteModal
    :confirm="confirm"
    :on-close="() => (confirm = null)"
    :on-confirm="() => {
      if (!confirm) return;
      if (confirm.kind === 'group') deleteGroup(confirm.id);
      else if (confirm.kind === 'groupRoster') deleteGroupRoster(confirm.groupId, confirm.id);
      confirm = null;
    }" />
  <Toast :message="toast" :on-done="() => (toast = '')" />
</template>

<script>
// Vue conversion of RosterTab (workspace asset 19) — My Team(s) tab.
// Single-Team Locker enforces one roster: no groups, no grouping UI. Roster
// structure lives in the shared org (lifted to Dashboard) so the Settings
// tab's manager mapping mirrors it live. Bank-zone plumbing: committed
// captures flow into the player table (per team), and the table reports
// claimed numbers back for conflict flagging.
import Toast from "../Toast.vue";
import RosterPlayerTable from "./RosterPlayerTable.vue";
import BankZone from "./BankZone.vue";
import RosterCrumbs from "./RosterCrumbs.vue";
import RosterBanner from "./RosterBanner.vue";
import RosterManagerStripEditable from "./RosterManagerStripEditable.vue";
import TeamCanvasView from "./TeamCanvasView.vue";
import RosterGroupModal from "./RosterGroupModal.vue";
import NewRosterModal from "./NewRosterModal.vue";
import AddRosterModal from "./AddRosterModal.vue";
import RosterConfirmDeleteModal from "./RosterConfirmDeleteModal.vue";
import { rInitials } from "../roster-seeds.js";
import { rTeamCode, groupPlayerCount, effectiveManagerFor } from "./roster-org.js";

export default {
  name: "WxRosterTab",
  components: { Toast, RosterPlayerTable, BankZone, RosterCrumbs, RosterBanner, RosterManagerStripEditable, TeamCanvasView, RosterGroupModal, NewRosterModal, AddRosterModal, RosterConfirmDeleteModal },
  props: { startEmpty: {}, store: {}, org: {}, setOrg: Function, managerGated: {}, onManageManagers: {} },
  data() {
    return {
      nav: { view: "home" },
      toast: "",
      injected: {},
      rosterNums: [],
      // Modal state
      groupModal: null, // {mode:'create'|'edit', group?}
      confirm: null, // {kind, id, groupId, name, rosterCount}
      looseModal: null, // {mode:'create'|'edit', roster?}
      addRosterFor: null, // group object
    };
  },
  computed: {
    singleMode() { return (this.store && this.store.storeType) === "single"; },
    groups() { return this.org.groups; },
    loose() { return this.org.loose; },
    totalGroups() { return this.groups.length; },
    totalRosters() { return this.groups.reduce((n, g) => n + g.rosters.length, 0) + this.loose.length; },
    totalPlayers() { return this.groups.reduce((n, g) => n + groupPlayerCount(g), 0) + this.loose.reduce((n, r) => n + (r.players || 0), 0); },
    single() { return this.loose[0]; },
    sid() { return this.single ? this.single.id : "single-roster"; },
    crumbs() {
      return this.nav.groupId
        ? [{ label: "My Teams", onClick: () => (this.nav = { view: "home" }) },
           { label: this.nav.groupName, onClick: () => (this.nav = { view: "home" }) },
           { label: this.nav.title }]
        : [{ label: "My Teams", onClick: () => (this.nav = { view: "home" }) }, { label: this.nav.title }];
    },
    teamsMode() { return this.managerGated && this.nav.groupId && (((this.org && this.org.modes) || {})[this.nav.groupId] || "league") === "teams"; },
    eff() { return this.teamsMode ? effectiveManagerFor(this.org, this.store, this.nav.groupId, this.nav.rosterId) : null; },
  },
  methods: {
    setGroups(fn) { this.setOrg((o) => ({ ...o, groups: typeof fn === "function" ? fn(o.groups) : fn })); },
    setLoose(fn) { this.setOrg((o) => ({ ...o, loose: typeof fn === "function" ? fn(o.loose) : fn })); },
    handleNumbers(nums) { this.rosterNums = nums; },
    commitFromBank(teamId, player) {
      this.injected = { ...this.injected, [teamId]: [...(this.injected[teamId] || []), player] };
      this.setOrg((o) => ({ ...o,
        groups: o.groups.map((g) => ({ ...g, rosters: g.rosters.map((r) => r.id === teamId ? { ...r, players: (r.players || 0) + 1 } : r) })),
        loose: o.loose.map((r) => r.id === teamId ? { ...r, players: (r.players || 0) + 1 } : r) }));
      this.toast = `${player.first} ${player.last} committed to the roster`;
    },
    saveGroup({ mode, id, name, color, manager }) {
      if (mode === "edit") {
        this.setOrg((o) => {
          const gs = o.groups.map((g) => g.id === id ? { ...g, name, color: color || g.color } : g);
          let managers = o.managers, modes = o.modes;
          if (manager) {
            modes = { ...o.modes, [id]: manager.mode };
            managers = { ...o.managers };
            if (manager.mode === "group" && manager.entry) managers[id] = { ...(managers[id] || {}), ...manager.entry };
            else if (manager.mode === "league") managers[id] = { name: "", email: "", phone: "" };
          }
          return { ...o, groups: gs, managers, modes };
        });
        this.toast = "Roster group updated";
      } else {
        const g = { id: "grp-" + Date.now(), name, sport: "Boys Basketball", color, rosters: [] };
        this.setGroups((cur) => [...cur, g]);
        this.toast = `Roster group "${name}" created`;
      }
      this.groupModal = null;
    },
    saveLoose({ mode, id, name, groupId }) {
      if (mode === "edit") {
        this.setLoose((cur) => cur.map((r) => r.id === id ? { ...r, name } : r));
        this.toast = "Roster renamed";
      } else if (groupId) {
        const roster = { id: "ros-" + Date.now(), name, players: 0 };
        const grp = this.groups.find((g) => g.id === groupId);
        this.setGroups((cur) => cur.map((g) => g.id === groupId ? { ...g, rosters: [...g.rosters, roster] } : g));
        this.toast = `Roster "${name}" added to ${grp ? grp.name : "group"}`;
      } else {
        this.setLoose((cur) => [...cur, { id: "ros-" + Date.now(), name, players: 0 }]);
        this.toast = `Roster "${name}" created`;
      }
      this.looseModal = null;
    },
    addRoster(groupId, { name, division }) {
      const roster = { id: "ros-" + Date.now(), name, division, players: 0 };
      this.setGroups((cur) => cur.map((g) => g.id === groupId ? { ...g, rosters: [...g.rosters, roster] } : g));
      this.addRosterFor = null;
      this.toast = `Roster "${name}" added`;
    },
    deleteLoose(id) {
      this.setLoose((cur) => cur.filter((r) => r.id !== id));
      this.toast = "Roster removed";
    },
    // Deleting a group keeps its rosters — they become standalone rosters,
    // dropping the group's branding/division tag.
    deleteGroup(groupId) {
      const g = this.groups.find((x) => x.id === groupId);
      if (!g) return;
      const freed = g.rosters.map((r) => ({ id: r.id, name: r.name, players: r.players || 0 }));
      this.setLoose((cur) => [...cur, ...freed]);
      this.setGroups((cur) => cur.filter((x) => x.id !== groupId));
      if (this.nav.view === "group" && this.nav.groupId === groupId) this.nav = { view: "home" };
      this.toast = freed.length
        ? `Group deleted — ${freed.length} ${freed.length === 1 ? "roster" : "rosters"} kept as standalone`
        : "Roster group deleted";
    },
    deleteGroupRoster(groupId, rosterId) {
      this.setGroups((cur) => cur.map((g) => g.id === groupId ? { ...g, rosters: g.rosters.filter((r) => r.id !== rosterId) } : g));
      this.toast = "Roster removed";
    },
    // React's inline handler closes over the pre-reset nav — capture it first.
    deleteCurrentRoster() {
      const n = this.nav;
      if (n.groupId) this.deleteGroupRoster(n.groupId, n.rosterId); else this.deleteLoose(n.rosterId);
      this.nav = { view: "home" };
      this.toast = 'Roster "' + n.title + '" deleted';
    },
    openGroup(g) { this.nav = { view: "group", groupId: g.id }; },
    openRoster(group, roster) {
      this.nav = {
        view: "roster", groupId: group ? group.id : null, rosterId: roster.id,
        title: roster.name,
        subtitle: group ? `${group.sport} · Uses ${group.name} branding` : `Team Code ${rTeamCode(roster.id)}`,
        color: group ? group.color : "#3f3f46",
        avatar: roster.division || rInitials(roster.name),
        fresh: (roster.players || 0) === 0,
        groupName: group ? group.name : null };
    },
  },
};
</script>

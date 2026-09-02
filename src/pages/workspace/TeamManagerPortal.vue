<template>
  <div class="wx-team-manager-portal-1">
    <!-- Rep-preview strip — this is the in-file view switch, not part of the manager's UI -->
    <div class="wx-team-manager-portal-2">
      <span class="wx-access-apply-form-8">Rep preview</span>
      <span>You're viewing the portal as {{ invite.email }}. Team managers see only Reporting and Rosters for {{ store.storeTitle || store.teamName }}.</span>
      <button type="button" @click="onExit" class="wx-team-manager-portal-3">Exit preview</button>
    </div>
    <!-- Portal shell — visibly reduced workspace: two nav items, no create/catalog affordances -->
    <header class="wx-team-manager-portal-4">
      <span class="wx-team-manager-portal-5">
        <BrandMark variant="ink" :height="30" />
        <span class="wx-team-manager-portal-6" />
        <span class="wx-team-manager-portal-7">TEAM MANAGER PORTAL</span>
      </span>
      <nav class="wx-team-manager-portal-8">
        <button v-for="n in NAV" :key="n.id" type="button" @click="tab = n.id" :style="{ border: '0', borderRadius: '0', color: tab === n.id ? '#e1251b' : '#3f3f46', borderBottom: tab === n.id ? '3px solid #e1251b' : '3px solid transparent' }" class="wx-team-manager-portal-9">{{ n.label }}</button>
      </nav>
      <span class="wx-team-manager-portal-10">
        <span class="wx-team-manager-portal-11">{{ invite.email[0].toUpperCase() }}</span>
        <span class="wx-team-manager-portal-12">
          <span class="wx-roster-group-modal-5">{{ invite.email }}</span>
          <span class="wx-team-manager-portal-13">SIGNED IN AS TEAM MANAGER</span>
        </span>
      </span>
    </header>
    <div class="wx-team-manager-portal-14">
      <div class="wx-team-manager-portal-15">
        <h1 :data-screen-label="'TM Portal — ' + (tab === 'payouts' ? 'Reporting' : 'Rosters')" class="wx-team-manager-portal-16">{{ tab === "payouts" ? "Reporting" : (store.storeType === "league" ? "My Teams" : "My Team") }}</h1>
        <span class="wx-pending-orders-list-17">{{ store.storeTitle || store.teamName }}</span>
      </div>
      <PayoutsTab v-if="tab === 'payouts'" :store="store" :on-view-all-orders="() => {}" :on-view-pending-orders="() => {}" />
      <RosterTab v-if="tab === 'roster'" :start-empty="false" :store="store" :org="org" :set-org="setOrgFn" :manager-gated="false" :on-manage-managers="() => {}" />
    </div>
  </div>
</template>

<script>
// Vue conversion of TeamManagerPortal (workspace asset 28) — 2.1 Team Manager
// Portal, the slimmed workspace for invited team managers.
import { BrandMark } from "../../components/workspace/icons.js";
import PayoutsTab from "../../components/workspace/dashboard/PayoutsTab.vue";
import RosterTab from "../../components/workspace/roster/RosterTab.vue";
import { makeRosterOrg } from "../../components/workspace/roster/roster-org.js";

const NAV = [{ id: "payouts", label: "REPORTING" }, { id: "roster", label: "ROSTERS" }];

export default {
  name: "WxTeamManagerPortal",
  components: { BrandMark, PayoutsTab, RosterTab },
  props: { invite: {}, store: {}, onExit: Function },
  data() {
    return { tab: "payouts", org: makeRosterOrg(this.store, false), NAV };
  },
  methods: {
    setOrgFn(v) { this.org = typeof v === "function" ? v(this.org) : v; },
  },
};
</script>

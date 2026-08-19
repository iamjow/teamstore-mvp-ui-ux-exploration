<template>
  <div v-if="open" @click="onClose" class="wx-team-assign-prompt-1">
    <div @click.stop class="wx-team-assign-prompt-2">
      <div class="wx-team-assign-prompt-3">
        <div class="wx-team-assign-prompt-4">Assign to Teams</div>
        <div class="wx-option-row-5">{{ settingLabel }} items must be assigned to at least one Team before the setting can save.</div>
      </div>
      <div class="wx-team-assign-prompt-5">
        <div v-if="hasTeams" class="wx-team-assign-prompt-6"><RosterTreePanel :value="ids" :on-change="(v) => (ids = v)" accent="#e1251b" /></div>
        <div v-else class="wx-team-assign-prompt-7">This store has no Teams yet — create one below to continue.</div>
        <div v-if="creating" class="wx-team-assign-prompt-8">
          <input v-autofocus :value="newName" @input="newName = $event.target.value" @keydown="(e) => { if (e.key === 'Enter') createTeam(); }" placeholder="Team name"
            class="wx-team-assign-prompt-9">
          <span class="wx-team-assign-prompt-10">Team code auto-generates</span>
          <button type="button" @click="createTeam" :disabled="!newName.trim()" :style="{ background: newName.trim() ? '#0e0e10' : '#ececf0', color: newName.trim() ? '#fff' : '#9a9aa1', cursor: newName.trim() ? 'pointer' : 'default' }" class="wx-team-assign-prompt-11">Create Team</button>
        </div>
        <button v-else type="button" @click="creating = true" class="wx-team-assign-prompt-12">+ New Team</button>
        <div class="wx-team-assign-prompt-13">Manage Teams, codes and rosters in <span class="wx-team-assign-prompt-14">My Team(s)</span>.</div>
      </div>
      <div class="wx-team-assign-prompt-15">
        <button type="button" @click="onClose" class="wx-team-assign-prompt-16">Cancel</button>
        <button type="button" @click="ids.length && onConfirm(ids)" :disabled="!ids.length" :style="{ background: ids.length ? '#0e0e10' : '#ececf0', color: ids.length ? '#fff' : '#9a9aa1', cursor: ids.length ? 'pointer' : 'default' }" class="wx-team-assign-prompt-17">Assign &amp; Save</button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of TeamAssignPrompt (workspace asset 15) — required team
// assignment prompt for League stores. Offers inline Team creation (pushed
// into the shared STANDALONE_ROSTER_SEED, exactly like the original).
import { STANDALONE_ROSTER_SEED } from "../roster-seeds.js";
import { assignAllRosterIds } from "./assign-helpers.js";
import RosterTreePanel from "./RosterTreePanel.vue";

export default {
  name: "WxTeamAssignPrompt",
  components: { RosterTreePanel },
  directives: {
    autofocus: { mounted(el) { el.focus(); } },
  },
  props: {
    open: Boolean,
    initial: { type: Array, default: () => [] },
    settingLabel: { default: "Team Required" },
    onClose: Function, onConfirm: Function,
  },
  data() {
    return { ids: this.initial || [], creating: false, newName: "" };
  },
  computed: {
    hasTeams() {
      return assignAllRosterIds().length > 0;
    },
  },
  watch: {
    open(v) {
      if (v) { this.ids = this.initial || []; this.creating = false; this.newName = ""; }
    },
  },
  methods: {
    createTeam() {
      const name = this.newName.trim();
      if (!name) return;
      const teamCode = (n) => ((n || "TEAM").replace(/[^A-Za-z]/g, "").slice(0, 4).toUpperCase() || "TEAM") + "-" + String(Math.floor(1000 + Math.random() * 9000));
      const id = "tm-new-" + Date.now();
      STANDALONE_ROSTER_SEED.push({ id, name, players: 0, code: teamCode(name) });
      this.ids = [...this.ids, id];
      this.newName = ""; this.creating = false;
    },
  },
};
</script>

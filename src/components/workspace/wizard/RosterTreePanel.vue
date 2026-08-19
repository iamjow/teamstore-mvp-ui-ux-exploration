<template>
  <div class="wx-roster-tree-panel-1">
    <button v-for="r in flatTeams" :key="r.id" type="button" :disabled="lockLast(r.id)" :title="lockLast(r.id) ? 'Team Required / Team Supplied items must stay assigned to at least one Team' : undefined"
      @click="toggle(r.id)" :style="{ cursor: lockLast(r.id) ? 'not-allowed' : 'pointer', opacity: lockLast(r.id) ? 0.55 : 1 }" class="wx-roster-tree-panel-2"
      @mouseenter="(e) => e.currentTarget.style.background = '#fafafb'"
      @mouseleave="(e) => e.currentTarget.style.background = 'transparent'">
      <span :style="{ borderRadius: '5px', border: `1.6px solid ${sel.has(r.id) ? (r.color || accent) : '#c7c7cd'}`, background: sel.has(r.id) ? (r.color || accent) : '#fff' }" class="wx-box-1">
        <IconCheck v-if="sel.has(r.id)" :size="12" :style="{ color: '#fff', strokeWidth: 3.2 }" />
      </span>
      <span :style="{ background: r.color }" class="wx-roster-tree-panel-3">{{ rInitials(r.name) }}</span>
      <span :style="{ fontSize: '13px', color: sel.has(r.id) ? '#0e0e10' : '#4b4b52', fontWeight: sel.has(r.id) ? 700 : 500 }" class="wx-roster-tree-panel-4">{{ r.name }}</span>
      <span class="wx-roster-tree-panel-5">{{ r.group }}</span>
    </button>
    <div v-if="flatTeams.length === 0" class="wx-roster-tree-panel-6">No Teams yet.</div>
  </div>
</template>

<script>
// Vue conversion of RosterTreePanel (workspace asset 15) — the shared nested
// checkbox tree (flattened parent → Team structure). The original's inline
// Box helper is expanded above; its `mixed` state was never reachable in the
// flattened list (the checked/unchecked branches are carried).
import { ROSTER_GROUP_SEED, STANDALONE_ROSTER_SEED, rInitials } from "../roster-seeds.js";
import { IconCheck } from "../icons.js";

export default {
  name: "WxRosterTreePanel",
  components: { IconCheck },
  props: { value: {}, onChange: Function, accent: {}, minOne: { type: Boolean, default: false } },
  computed: {
    sel() {
      return new Set(this.value || []);
    },
    flatTeams() {
      const flatTeams = [];
      ROSTER_GROUP_SEED.forEach((g) => g.rosters.forEach((r) => flatTeams.push({ ...r, group: g.name, color: g.color })));
      STANDALONE_ROSTER_SEED.forEach((r) => flatTeams.push({ ...r, group: "Standalone", color: "#6b6b72" }));
      return flatTeams;
    },
  },
  methods: {
    rInitials,
    lockLast(id) {
      return this.minOne && this.sel.has(id) && this.sel.size === 1;
    },
    toggle(id) {
      if (this.minOne && this.sel.has(id) && this.sel.size === 1) return; // TR/TS items keep ≥1 Team
      const n = new Set(this.sel); n.has(id) ? n.delete(id) : n.add(id); this.onChange([...n]);
    },
  },
};
</script>

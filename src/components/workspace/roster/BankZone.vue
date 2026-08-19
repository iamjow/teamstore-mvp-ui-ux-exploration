<template>
  <div class="wx-bank-zone-1">
    <button type="button" @click="open = !open" class="wx-bank-zone-2">
      <span :style="{ background: outstanding.length ? '#fdf6e7' : '#f1f1f3', color: outstanding.length ? '#8a5f10' : '#6b6b72' }" class="wx-bank-zone-3"><IconBankInbox :size="18" /></span>
      <div class="wx-manage-store-workspace-4">
        <div class="wx-bank-zone-placeholder-3">
          <span class="wx-bank-zone-placeholder-4">Bank Zone</span>
          <span v-if="outstanding.length > 0" class="wx-bank-zone-4">{{ outstanding.length }} proposed {{ outstanding.length === 1 ? "player" : "players" }}</span>
          <span v-if="conflictCount > 0" class="wx-bank-zone-5">{{ conflictCount }} number {{ conflictCount === 1 ? "conflict" : "conflicts" }}</span>
        </div>
        <div class="wx-bank-zone-6">Team-gear checkout captures awaiting review for {{ teamName || "this roster" }}</div>
      </div>
      <span class="wx-bank-zone-7">{{ issued }} issued · {{ committedCaptures }} committed · {{ issued - committedCaptures }} outstanding</span>
      <IconChevron :size="18" :style="{ flexShrink: 0, color: '#9a9aa1', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .16s' }" />
    </button>
    <div v-if="open" class="wx-bank-zone-8">
      <div v-if="outstanding.length > 0" class="wx-bank-zone-9">
        <span class="wx-bank-zone-10">Captures sharing an email, phone, address, or similar name are pre-grouped into proposed players — a suggestion, not a decision. Select captures to split or merge; you make the final call.</span>
        <button type="button" @click="filter = 'all'" :style="{ background: filter === 'all' ? '#0e0e10' : '#f1f1f3', color: filter === 'all' ? '#fff' : '#6b6b72' }" class="wx-chip-1">All</button>
        <button type="button" @click="filter = 'conflicts'" :style="{ background: filter === 'conflicts' ? '#0e0e10' : '#f1f1f3', color: filter === 'conflicts' ? '#fff' : '#6b6b72' }" class="wx-chip-1">Conflicts · {{ conflictCount }}</button>
      </div>
      <div v-if="shown.length === 0" class="wx-bank-zone-11">
        {{ outstanding.length === 0 ? "Bank zone clear — new team-gear captures will land here as orders come in." : "No conflicts — switch back to All to keep reviewing." }}
      </div>
      <div v-for="row in shownRows" :key="row.cl.id" :style="{ maxHeight: row.hiding ? '0' : '600px', opacity: row.hiding ? 0 : 1, transform: row.hiding ? 'translateX(32px)' : 'none' }" class="wx-bank-zone-12">
        <div class="wx-bank-zone-13">
          <div class="wx-empty-state-7">
            <span class="wx-bank-zone-14">#{{ row.jersey || "—" }}</span>
            <div class="wx-manage-store-workspace-4">
              <div class="wx-color-swatches-1">
                <span class="wx-bank-zone-15">{{ bzClusterName(row.cl) }}</span>
                <span class="wx-bank-zone-16">Proposed</span>
                <span v-if="row.sig" class="wx-bank-zone-17">Grouped — {{ row.sig }}</span>
                <span v-if="row.conf" :title="`#${row.conf.n} is claimed ${row.conf.label}`" class="wx-bank-zone-18">⚠ #{{ row.conf.n }} taken</span>
              </div>
              <div class="wx-bank-zone-19">{{ row.cl.captures.length }} {{ row.cl.captures.length === 1 ? "capture" : "captures" }} · {{ row.cl.captures[0].email }}</div>
            </div>
            <button type="button" :title="commitDisabledReason || undefined" @click="!commitDisabledReason && requestCommit(row.cl)" :style="{ background: commitDisabledReason ? '#d4d4d8' : '#0e0e10', cursor: commitDisabledReason ? 'not-allowed' : 'pointer' }" class="wx-bank-zone-20">
              <IconPlus :size="13" :style="{ strokeWidth: 2.6 }" /> Add to Roster
            </button>
          </div>
          <div class="wx-bank-zone-21">
            <label v-for="c in row.cl.captures" :key="c.id" :style="{ background: selected.has(c.id) ? '#f5f7ff' : 'transparent' }" class="wx-bank-zone-22">
              <input type="checkbox" :checked="selected.has(c.id)" @change="toggleCapture(c.id)" class="wx-bank-zone-23" />
              <span class="wx-bank-zone-24">{{ c.item }}</span>
              <span :style="{ color: bzTierBadge(c.tier).color, background: bzTierBadge(c.tier).bg }" class="wx-bank-zone-25">{{ bzTierBadge(c.tier).label }}</span>
              <span class="wx-bank-zone-26">{{ c.size }}</span>
              <span class="wx-bank-zone-27">{{ c.player }} · {{ c.email }}</span>
              <span class="wx-bank-zone-28">{{ c.order }} · {{ c.date }}</span>
            </label>
          </div>
        </div>
      </div>
      <button v-if="shown.length > limit" type="button" @click="limit = limit + 50" class="wx-bank-zone-29">Show 50 more · {{ shown.length - limit }} more proposed players in the backlog</button>
      <div v-if="selected.size > 0" class="wx-bank-zone-30">
        <span class="wx-bank-zone-31">{{ selected.size }} {{ selected.size === 1 ? "capture" : "captures" }} selected</span>
        <button type="button" :disabled="!canSplit" @click="splitSel" :title="canSplit ? 'Move the selected captures into their own proposed player' : 'Select part of one multi-capture group to split it'"
          :style="{ color: canSplit ? '#0e0e10' : '#b0b0b6', cursor: canSplit ? 'pointer' : 'not-allowed' }" class="wx-bank-zone-32">Split into new player</button>
        <button type="button" :disabled="!canMerge" @click="mergeSel" :title="canMerge ? 'Combine the selected proposed players into one' : 'Select captures from two or more groups to merge them'"
          :style="{ color: canMerge ? '#0e0e10' : '#b0b0b6', cursor: canMerge ? 'pointer' : 'not-allowed' }" class="wx-bank-zone-32">Merge into one player</button>
        <button type="button" @click="selected = new Set()" class="wx-bank-zone-33">Clear</button>
      </div>
    </div>
    <BankConflictModal v-if="resolve" :cluster="resolve.cluster" :conflict-label="(conflictFor(resolve.cluster) || {}).label || ''" :is-taken="isTaken"
      :on-close="() => (resolve = null)"
      :on-commit="(n) => { const cl = resolve.cluster; resolve = null; commitCluster(cl, n); }" />
  </div>
</template>

<script>
// Vue conversion of BankZone (workspace asset 19 — Epic C): capture →
// pre-group → commit. Uncommitted captures still claim jersey numbers.
import { IconBankInbox, IconChevron, IconPlus } from "../icons.js";
import BankConflictModal from "./BankConflictModal.vue";
import { bzTierBadge, bzClusterJersey, bzClusterName, bzSignals, bzToPlayer } from "./roster-org.js";

export default {
  name: "WxBankZone",
  components: { IconBankInbox, IconChevron, IconPlus, BankConflictModal },
  props: { teamId: {}, teamName: {}, org: {}, setOrg: Function, rosterNumbers: {}, onCommit: Function, commitDisabledReason: {} },
  data() {
    return { selected: new Set(), filter: "all", committing: {}, resolve: null, open: true, limit: 25 };
  },
  computed: {
    clusters() { return ((this.org && this.org.bank) || {})[this.teamId] || []; },
    outstanding() { return this.clusters.filter((c) => !c.committed); },
    issued() { return this.clusters.reduce((n, c) => n + c.captures.length, 0); },
    committedCaptures() { return this.clusters.filter((c) => c.committed).reduce((n, c) => n + c.captures.length, 0); },
    conflictCount() { return this.outstanding.filter((c) => this.conflictFor(c)).length; },
    shown() { return this.filter === "conflicts" ? this.outstanding.filter((c) => this.conflictFor(c)) : this.outstanding; },
    shownRows() {
      return this.shown.slice(0, this.limit).map((cl) => ({
        cl, conf: this.conflictFor(cl), hiding: !!this.committing[cl.id], sig: bzSignals(cl), jersey: bzClusterJersey(cl),
      }));
    },
    selClusterIds() { return [...new Set([...this.selected].map((cid) => { const c = this.clusterOf(cid); return c && c.id; }).filter(Boolean))]; },
    splitSrc() { return this.selClusterIds.length === 1 ? this.outstanding.find((c) => c.id === this.selClusterIds[0]) : null; },
    canSplit() { return !!(this.splitSrc && this.selected.size > 0 && this.selected.size < this.splitSrc.captures.length); },
    canMerge() { return this.selClusterIds.length >= 2; },
  },
  methods: {
    bzTierBadge, bzClusterName,
    setBank(fn) { this.setOrg((o) => ({ ...o, bank: { ...(o.bank || {}), [this.teamId]: fn(((o.bank || {})[this.teamId]) || []) } })); },
    // Jersey claims — other uncommitted clusters count, plus the committed roster.
    isTaken(n, exceptId) { return !!this.outstanding.find((c) => c.id !== exceptId && bzClusterJersey(c) === n) || (this.rosterNumbers || []).includes(n); },
    conflictFor(cl) {
      const n = bzClusterJersey(cl);
      if (!n) return null;
      const other = this.outstanding.find((c) => c.id !== cl.id && bzClusterJersey(c) === n);
      if (other) return { n, label: `by ${bzClusterName(other)} — an uncommitted capture in the bank zone` };
      if ((this.rosterNumbers || []).includes(n)) return { n, label: "by a player already on the roster" };
      return null;
    },
    clusterOf(cid) { return this.outstanding.find((c) => c.captures.some((x) => x.id === cid)); },
    toggleCapture(cid) { const n = new Set(this.selected); if (n.has(cid)) n.delete(cid); else n.add(cid); this.selected = n; },
    splitSel() {
      if (!this.canSplit) return;
      const srcId = this.splitSrc.id;
      const selected = this.selected;
      this.setBank((cur) => {
        const src = cur.find((c) => c.id === srcId);
        if (!src) return cur;
        const moved = src.captures.filter((x) => selected.has(x.id));
        const kept = src.captures.filter((x) => !selected.has(x.id));
        return [...cur.map((c) => c.id === srcId ? { ...c, captures: kept } : c), { id: "bz-" + Date.now(), committed: false, captures: moved }];
      });
      this.selected = new Set();
    },
    mergeSel() {
      if (!this.canMerge) return;
      const ids = this.selClusterIds;
      this.setBank((cur) => {
        const merging = cur.filter((c) => !c.committed && ids.includes(c.id));
        const rest = cur.filter((c) => c.committed || !ids.includes(c.id));
        return [...rest, { id: "bz-" + Date.now(), committed: false, captures: merging.flatMap((c) => c.captures) }];
      });
      this.selected = new Set();
    },
    commitCluster(cl, jerseyOverride) {
      const jersey = jerseyOverride || bzClusterJersey(cl);
      this.committing = { ...this.committing, [cl.id]: true };
      setTimeout(() => {
        this.setBank((cur) => cur.map((c) => c.id === cl.id ? { ...c, committed: true } : c));
        const n = { ...this.committing }; delete n[cl.id]; this.committing = n;
        this.onCommit && this.onCommit(bzToPlayer(cl, jersey));
      }, 340);
    },
    requestCommit(cl) {
      if (this.conflictFor(cl)) this.resolve = { cluster: cl };
      else this.commitCluster(cl);
    },
  },
};
</script>

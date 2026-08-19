<template>
  <div v-if="hasWindow" class="wx-order-window-scheduler-1">
    <!-- Scheduling scope — the store-wide range or independent per-team-code windows -->
    <div class="wx-order-window-scheduler-2">Order Window Scope</div>
    <p class="wx-order-window-scheduler-3">
      {{ mode === "team"
        ? "Each team code follows its own schedule — a team's storefront opens and closes on its own dates."
        : "One start / end range governs every product and team code in this store." }}
    </p>
    <OWSegmented :value="mode" :on-change="(v) => { mode = v; sel = {}; }" :options="[
      { value: 'store', label: 'Store-wide Window', desc: 'One start / end range for every product and team.' },
      { value: 'team', label: 'Per Team Code Windows', desc: 'Independent schedules mapped to each team code.' },
    ]" />

    <!-- Store-wide (default) — a single global range -->
    <div v-if="!perTeam" class="wx-order-window-scheduler-4">
      <div class="wx-order-window-scheduler-5">
        <label>
          <span class="wx-order-window-scheduler-6">Store opens</span>
          <OWDateTimeInput :value="gStart" :on-change="(v) => (gStart = v)" />
        </label>
        <label>
          <span class="wx-order-window-scheduler-6">Store closes</span>
          <OWDateTimeInput :value="gEnd" :on-change="(v) => (gEnd = v)" :invalid="!!(gStart && gEnd && new Date(gEnd) <= new Date(gStart))" />
        </label>
        <label>
          <span class="wx-order-window-scheduler-6">Timezone</span>
          <OWTzSelect :value="gTz" :on-change="(v) => (gTz = v)" />
        </label>
      </div>
      <div class="wx-order-window-scheduler-7">
        <IconUsers :size="14" :style="{ flexShrink: 0, color: '#9a9aa1' }" />
        <span>Applies to all {{ teams.length }} team {{ teams.length === 1 ? "code" : "codes" }} in this store. Any per-team dates you have set are kept and restored if you switch back.</span>
      </div>
    </div>

    <!-- Per Team Code — sequential scheduling workspace -->
    <div v-if="perTeam" class="wx-fundraising-report-1">
      <div v-if="storeClosed" class="wx-order-window-scheduler-8">
        <IconLock :size="14" :style="{ flexShrink: 0, marginTop: '1px', color: '#6b6b72' }" />
        <span class="wx-edit-product-modal-15"><strong class="wx-step1-basics-46">The store itself is closed.</strong> Every team code reads as Closed regardless of its window — re-open the store to let these schedules take effect.</span>
      </div>

      <!-- Toolbar: bulk utility + editor style + search -->
      <div class="wx-order-window-scheduler-9">
        <button @click="if (!selIds.length) { sel = Object.fromEntries(rows.map((r) => [r.t.id, true])); } bulkOpen = true;"
          class="wx-order-window-scheduler-10">
          <IconCalendar :size="14" /> Apply Bulk Dates
        </button>
        <div class="wx-order-window-scheduler-11">
          <div v-if="teams.length > 6" class="wx-store-switcher-1">
            <IconSearch :size="14" :style="{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#9a9aa1' }" />
            <input :value="query" @input="query = $event.target.value" placeholder="Search team or code"
              class="wx-order-window-scheduler-12" />
          </div>
        </div>
      </div>

      <!-- Validation + coverage summary -->
      <div v-if="unsetCount > 0 || gap" class="wx-order-window-scheduler-13">
        <div v-if="unsetCount > 0" class="wx-order-window-scheduler-14">
          <IconAlert :size="14" :style="{ flexShrink: 0, marginTop: '1px', color: '#8a5f10' }" />
          <span class="wx-order-window-scheduler-15"><strong class="wx-order-window-scheduler-16">{{ unsetCount }} team {{ unsetCount === 1 ? "code has" : "codes have" }} no valid order window.</strong> Their storefront stays hidden until dates are set — the rest of the store is unaffected.</span>
        </div>
        <div v-if="gap" class="wx-order-window-scheduler-17">
          <IconClock :size="14" :style="{ flexShrink: 0, marginTop: '1px', color: '#9a9aa1' }" />
          <span class="wx-edit-product-modal-15"><strong class="wx-step1-basics-46">{{ gap.days }}-day coverage gap</strong> between {{ owFmtDate(owToLocal(gap.from)) }} and {{ owFmtDate(owToLocal(gap.to)) }} — no team code is accepting orders in that span.</span>
        </div>
      </div>

      <!-- Matrix -->
      <div class="wx-order-window-scheduler-18">
        <div :style="{ gridTemplateColumns: cols }" class="wx-order-window-scheduler-19">
          <Checkbox :checked="allSel" :on-change="(v) => (sel = v ? Object.fromEntries(rows.map((r) => [r.t.id, true])) : {})" :size="15" />
          <span v-for="(h, i) in ['Team code', 'Team / roster', 'Start date & time', 'End date & time', 'TZ', 'Window status', '']" :key="i" class="wx-order-window-scheduler-20">{{ h }}</span>
        </div>

        <div v-if="rows.length === 0" class="wx-order-window-scheduler-21">No team codes match “{{ query }}”.</div>

        <template v-for="r in rowsView" :key="r.t.id">
          <OWGroupHeader v-if="r.showHead" :label="r.headLabel" :count="r.groupCount" :tone="r.headTone" />
          <div :style="{ gridTemplateColumns: cols, borderTop: r.showHead ? '1px solid #ececf0' : '1px solid #f4f4f6', background: sel[r.t.id] ? '#fafafb' : '#fff' }" class="wx-order-window-scheduler-22"
            @mouseenter="if (!sel[r.t.id]) $event.currentTarget.style.background = '#fcfcfd';"
            @mouseleave="if (!sel[r.t.id]) $event.currentTarget.style.background = '#fff';">
            <Checkbox :checked="!!sel[r.t.id]" :on-change="(v) => (sel = { ...sel, [r.t.id]: v })" :size="15" />
            <span class="wx-order-window-scheduler-23">{{ r.t.code }}</span>
            <div class="wx-store-select-row-3">
              <div class="wx-order-window-scheduler-24">{{ r.t.name }}</div>
              <div class="wx-order-window-scheduler-25">{{ r.t.division ? r.t.division + " · " : "" }}{{ r.t.players }} players</div>
            </div>
            <OWReadCell :value="r.w.start" placeholder="Not set" />
            <OWReadCell :value="r.w.end" placeholder="Not set" />
            <span class="wx-order-window-scheduler-26">{{ OW_TZ_SHORT[r.w.tz] || "PT" }}</span>
            <span class="wx-store-workspace-bar-2"><OWPill :st="r.st" /></span>
            <button @click="openRow = openRow === r.t.id ? null : r.t.id" :title="openRow === r.t.id ? 'Close editor' : 'Edit window'" :style="{ color: openRow === r.t.id ? '#0e0e10' : '#9a9aa1', transform: openRow === r.t.id ? 'rotate(180deg)' : 'none' }" class="wx-order-window-scheduler-27">
              <IconChevron :size="15" />
            </button>
          </div>

          <!-- Validation flag row -->
          <div v-if="r.st.key === 'unset' || r.st.key === 'error'" :style="{ background: sel[r.t.id] ? '#fafafb' : '#fff' }" class="wx-order-window-scheduler-28">
            <IconAlert :size="13" :style="{ flexShrink: 0, color: '#b81d14' }" />
            <span class="wx-order-window-scheduler-29">
              {{ r.st.key === "error" ? "End date is on or before the start date — window ignored." : "No order window set — storefront hidden for this team code." }}
            </span>
          </div>

          <!-- Row editor drawer -->
          <div v-if="openRow === r.t.id" class="wx-order-window-scheduler-30">
            <div class="wx-order-window-scheduler-31">
              <label>
                <span class="wx-order-window-scheduler-32">Opens</span>
                <OWDateTimeInput :value="r.w.start" :on-change="(v) => setWin(r.t.id, { start: v })" />
              </label>
              <label>
                <span class="wx-order-window-scheduler-32">Closes</span>
                <OWDateTimeInput :value="r.w.end" :on-change="(v) => setWin(r.t.id, { end: v })" :invalid="r.invalidEnd" />
              </label>
              <label>
                <span class="wx-order-window-scheduler-32">Timezone</span>
                <OWTzSelect :value="r.w.tz || 'America/Los_Angeles'" :on-change="(v) => setWin(r.t.id, { tz: v })" />
              </label>
            </div>
            <div class="wx-order-window-scheduler-33">
              <button @click="setWin(r.t.id, { start: gStart, end: gEnd })" class="wx-order-window-scheduler-34">Copy store-wide window</button>
              <button @click="setWin(r.t.id, { start: '', end: '' })" class="wx-order-window-scheduler-35">Clear dates</button>
            </div>
          </div>
        </template>

        <!-- Sticky bulk action bar -->
        <div v-if="selIds.length > 0" class="wx-order-window-scheduler-36">
          <span class="wx-order-window-scheduler-37">{{ selIds.length }} team {{ selIds.length === 1 ? "code" : "codes" }} selected</span>
          <span class="wx-step1-basics-15" />
          <button @click="clearSelectedDates" class="wx-order-window-scheduler-38">Clear dates</button>
          <button @click="sel = {}" class="wx-order-window-scheduler-39">Deselect</button>
          <button @click="bulkOpen = true" class="wx-order-window-scheduler-40">
            <IconCalendar :size="14" /> Apply Bulk Dates
          </button>
        </div>
      </div>

      <!-- Rollup -->
      <div class="wx-order-window-scheduler-41">
        <span><strong class="wx-step1-basics-46">{{ counts.active || 0 }}</strong> active</span>
        <span><strong class="wx-step1-basics-46">{{ counts.pending || 0 }}</strong> upcoming</span>
        <span><strong class="wx-step1-basics-46">{{ counts.closed || 0 }}</strong> closed</span>
        <span><strong :style="{ color: unsetCount ? '#b81d14' : '#0e0e10' }">{{ unsetCount }}</strong> needs dates</span>
        <span class="wx-order-window-scheduler-42">Sorted by upcoming start date · times shown in each team's timezone</span>
      </div>
    </div>

    <OWBulkModal :open="bulkOpen" :count="selIds.length" :on-close="() => (bulkOpen = false)" :on-apply="applyBulk"
      :store-start="store.storeOpenStart" :store-end="store.storeOpenEnd" />
  </div>
</template>

<script>
// Vue conversion of OrderWindowScheduler (workspace asset 19, Epic E+) —
// Active Order Window · per-team-code scheduling: store-wide range or
// independent windows per team code, with bulk apply, sequential grouping,
// validation flags and coverage-gap detection.
import Checkbox from "../Checkbox.vue";
import { IconUsers, IconLock, IconCalendar, IconSearch, IconAlert, IconClock, IconChevron } from "../icons.js";
import OWSegmented from "./OWSegmented.vue";
import OWDateTimeInput from "./OWDateTimeInput.vue";
import OWTzSelect from "./OWTzSelect.vue";
import OWReadCell from "./OWReadCell.vue";
import OWPill from "./OWPill.vue";
import OWGroupHeader from "./OWGroupHeader.vue";
import OWBulkModal from "./OWBulkModal.vue";
import { OW_TZ_SHORT, owTeams, owSeed, owStatus, owParse, owToLocal, owFmtDate, owDayDiff } from "./ow-shared.js";

export default {
  name: "WxOrderWindowScheduler",
  components: { Checkbox, IconUsers, IconLock, IconCalendar, IconSearch, IconAlert, IconClock, IconChevron, OWSegmented, OWDateTimeInput, OWTzSelect, OWReadCell, OWPill, OWGroupHeader, OWBulkModal },
  props: { store: {}, org: {}, today: {}, storeClosed: {}, hasWindow: {}, onToast: {} },
  data() {
    return {
      mode: this.store.orderWindowMode === "team" ? "team" : "store",
      wins: owSeed(owTeams(this.org, this.store)),
      sel: {},
      bulkOpen: false,
      openRow: null,
      query: "",
      gStart: (this.store.storeOpenStart || "2026-05-01") + "T09:00",
      gEnd: (this.store.storeOpenEnd || "2026-06-30") + "T21:00",
      gTz: "America/Los_Angeles",
      cols: "34px 108px minmax(140px,1fr) 150px 150px 62px 128px 32px",
      OW_TZ_SHORT,
    };
  },
  computed: {
    teams() { return owTeams(this.org, this.store); },
    perTeam() { return this.mode === "team"; },
    rows() {
      const q = this.query.trim().toLowerCase();
      return this.teams
        .filter((t) => !q || t.name.toLowerCase().includes(q) || t.code.toLowerCase().includes(q) || (t.division || "").toLowerCase().includes(q))
        .map((t) => ({ t, w: this.wins[t.id] || { start: "", end: "", tz: "America/Los_Angeles" }, st: owStatus(this.wins[t.id], this.today, this.storeClosed) }))
        .sort((a, b) => {
          if (a.st.sort !== b.st.sort) return a.st.sort - b.st.sort;
          const as = owParse(a.w.start), bs = owParse(b.w.start);
          if (as && bs) return as - bs;
          if (as) return -1;
          if (bs) return 1;
          return a.t.name.localeCompare(b.t.name);
        });
    },
    rowsView() {
      return this.rows.map((r, i) => {
        const prev = this.rows[i - 1];
        const showHead = !prev || prev.st.sort !== r.st.sort;
        const headLabel = r.st.sort === 0 ? "Needs dates" : r.st.sort === 1 ? "Active windows" : r.st.sort === 2 ? "Upcoming windows" : "Closed windows";
        const headTone = r.st.sort === 0 ? "#e1251b" : r.st.sort === 1 ? "#1f9d55" : r.st.sort === 2 ? "#d19f24" : "#a1a1aa";
        const groupCount = this.rows.filter((x) => x.st.sort === r.st.sort).length;
        const invalidEnd = !!(r.w.start && r.w.end && owParse(r.w.end) <= owParse(r.w.start));
        return { ...r, showHead, headLabel, headTone, groupCount, invalidEnd };
      });
    },
    counts() { return this.rows.reduce((acc, r) => { acc[r.st.key] = (acc[r.st.key] || 0) + 1; return acc; }, {}); },
    unsetCount() { return (this.counts.unset || 0) + (this.counts.error || 0); },
    selIds() { return Object.keys(this.sel).filter((k) => this.sel[k]); },
    allSel() { return this.rows.length > 0 && this.rows.every((r) => this.sel[r.t.id]); },
    // Coverage gap detection across the sequential windows.
    gap() {
      const set = this.rows.filter((r) => r.w.start && r.w.end && owParse(r.w.end) > owParse(r.w.start))
        .map((r) => ({ s: owParse(r.w.start), e: owParse(r.w.end) })).sort((a, b) => a.s - b.s);
      let reach = null;
      for (const w of set) {
        if (reach && w.s > reach) { const d = owDayDiff(reach, w.s); if (d >= 1) return { from: reach, to: w.s, days: d }; }
        if (!reach || w.e > reach) reach = w.e;
      }
      return null;
    },
  },
  watch: {
    // Teams can be added on My Teams while this panel is mounted — back-fill.
    teams() { this.backfillWins(); },
  },
  mounted() {
    this.backfillWins();
  },
  methods: {
    owFmtDate, owToLocal,
    backfillWins() {
      const w = this.wins;
      let next = w, dirty = false;
      this.teams.forEach((t) => { if (!next[t.id]) { if (!dirty) { next = { ...w }; dirty = true; } next[t.id] = { start: "", end: "", tz: "America/Los_Angeles" }; } });
      if (dirty) this.wins = next;
    },
    setWin(id, patch) { this.wins = { ...this.wins, [id]: { ...(this.wins[id] || { tz: "America/Los_Angeles" }), ...patch } }; },
    applyBulk({ start, end, tz, onlyUnset }) {
      const next = { ...this.wins };
      this.selIds.forEach((id) => {
        const cur = next[id] || {};
        if (onlyUnset && cur.start && cur.end) return;
        next[id] = { start, end, tz };
      });
      const n = this.selIds.length;
      this.wins = next;
      this.bulkOpen = false;
      this.sel = {};
      this.onToast && this.onToast("Window applied to " + n + " team " + (n === 1 ? "code" : "codes"));
    },
    clearSelectedDates() {
      const n = { ...this.wins };
      this.selIds.forEach((id) => { n[id] = { ...(n[id] || {}), start: "", end: "" }; });
      this.wins = n;
      this.onToast && this.onToast("Dates cleared");
    },
  },
};
</script>

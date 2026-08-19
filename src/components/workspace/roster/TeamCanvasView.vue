<template>
  <div class="wx-products-tab-1">
    <div class="wx-team-canvas-view-20">
      <div class="wx-step1-basics-15">
        <div class="wx-team-canvas-view-21">My Teams</div>
        <div class="wx-team-canvas-view-22">
          {{ stats.totalGroups }} {{ stats.totalGroups === 1 ? "division" : "divisions" }} · {{ stats.totalRosters }} {{ stats.totalRosters === 1 ? "team" : "teams" }} · {{ stats.totalPlayers }} players
        </div>
      </div>
      <Button variant="secondary" @click="addTeam(null)"><IconPlus :size="14" :style="{ strokeWidth: 2.4 }" /> New Team</Button>
      <Button variant="primary" @click="addParent"><IconPlus :size="14" :style="{ strokeWidth: 2.4 }" /> New Division</Button>
    </div>
    <div class="wx-team-canvas-view-23">
      <div class="wx-manage-store-workspace-4">
      <div ref="wrap" @click="sel = null" class="wx-team-canvas-view-24">
        <div v-if="empty" class="wx-team-canvas-view-25">
          <div class="wx-team-canvas-view-26">Lay out your league</div>
          <div class="wx-team-canvas-view-27">
            Add a division, hang teams beneath it, and connect them by dragging. Rosters are optional — teams can fill in from orders after launch.
          </div>
          <Button variant="primary" @click="addParent"><IconPlus :size="14" :style="{ strokeWidth: 2.4 }" /> New Division</Button>
        </div>
        <div v-else class="wx-team-canvas-view-28">
          <div v-for="g in groups" :key="g.id" class="wx-team-canvas-view-29">
            <CanvasParentNode :g="g" :sel="sel" :drag="drag" :node-refs="nodeRefs"
              :on-select="() => (sel = { kind: 'parent', id: g.id })"
              :on-add-team="() => addTeam(g.id)"
              :on-handle-down="(e) => startDrag({ kind: 'parent', id: g.id }, e)" />
            <div class="wx-team-canvas-view-30">
              <CanvasTeamNode v-for="t in g.rosters" :key="t.id" :t="t" :parent="g" rail :sel="sel" :drag="drag" :node-refs="nodeRefs" :bank-count="bankCount(t.id)"
                :on-select="() => (sel = { kind: 'team', id: t.id })"
                :on-handle-down="(e) => startDrag({ kind: 'team', id: t.id }, e)" />
              <CanvasAddTeamTile :rail="true" :on-add="() => addTeam(g.id)" />
            </div>
          </div>
          <div v-if="loose.length > 0" class="wx-team-canvas-view-29">
            <div class="wx-team-canvas-view-31">
              <div class="wx-team-canvas-view-32">Unassigned Teams</div>
              <CanvasTeamNode v-for="t in loose" :key="t.id" :t="t" :parent="null" :rail="false" :sel="sel" :drag="drag" :node-refs="nodeRefs" :bank-count="bankCount(t.id)"
                :on-select="() => (sel = { kind: 'team', id: t.id })"
                :on-handle-down="(e) => startDrag({ kind: 'team', id: t.id }, e)" />
              <div class="wx-team-canvas-view-33">Drag a team's handle onto a division to connect it.</div>
            </div>
          </div>
        </div>
        <svg v-if="drag" :style="{ width: svgW() + 'px', height: svgH() + 'px' }" class="wx-team-canvas-view-34">
          <line :x1="drag.x1" :y1="drag.y1" :x2="drag.x2" :y2="drag.y2" stroke="#0e0e10" stroke-width="2" stroke-dasharray="7 5" stroke-linecap="round" />
          <circle :cx="drag.x2" :cy="drag.y2" r="5" :fill="drag.over ? '#1f9d55' : '#0e0e10'" />
        </svg>
      </div>
      <div v-if="bankRows.length > 0" class="wx-team-canvas-view-35">
        <div class="wx-team-canvas-view-36">
          <span class="wx-team-canvas-view-37"><IconBankInbox :size="15" /></span>
          <span class="wx-bank-zone-placeholder-4">Bank Zone · Store-wide</span>
          <span class="wx-store-select-row-5">Team-gear checkout captures awaiting roster review</span>
        </div>
        <div v-for="(row, i) in bankRows" :key="row.team.id" :style="{ borderTop: i === 0 ? 'none' : '1px solid #f3f3f4' }" class="wx-team-canvas-view-38">
          <span :style="{ background: rTint(row.team.colorOverride || (row.parent && row.parent.color) || '#3f3f46', 0.12), color: row.team.colorOverride || (row.parent && row.parent.color) || '#3f3f46' }" class="wx-canvas-team-node-6">{{ row.team.division || rInitials(row.team.name) }}</span>
          <div class="wx-manage-store-workspace-4">
            <div class="wx-edit-product-modal-23">{{ row.team.name }}</div>
            <div class="wx-team-canvas-view-39">{{ row.parent ? row.parent.name : "Unassigned" }} · {{ rTeamCode(row.team.id) }}</div>
          </div>
          <span class="wx-team-canvas-view-40">{{ row.n }} proposed {{ row.n === 1 ? "player" : "players" }}</span>
          <button type="button" @click="onOpenRoster(row.parent, row.team)" class="wx-team-canvas-view-7">Review</button>
        </div>
      </div>
      <div v-if="storeWideOutstanding" class="wx-fundraising-report-1">
        <div class="wx-team-canvas-view-41">
          <span class="wx-team-canvas-view-42"><IconBankInbox :size="16" /></span>
          <div class="wx-team-canvas-view-43"><strong class="wx-team-canvas-view-44">These captures have no team on file.</strong> Buyers checked out without a team code, so their orders wait store-wide. Fulfillment keeps working — add teams above whenever you want to start assigning them.</div>
        </div>
        <BankZone team-id="__store" team-name="this store — store-wide, no team on file" :org="org" :set-org="setOrg" :roster-numbers="[]"
          commit-disabled-reason="Add a team on the canvas first — captures commit onto a team roster" />
      </div>
      </div>
      <div class="wx-team-canvas-view-45">
        <template v-if="selParent">
          <div class="wx-team-canvas-view-1">
            <span :style="{ background: selParent.color }" class="wx-team-canvas-view-2">{{ rInitials(selParent.name) }}</span>
            <div class="wx-store-select-row-3">
              <div class="wx-team-canvas-view-3">Division</div>
              <div class="wx-team-canvas-view-4">{{ selParent.name }}</div>
            </div>
          </div>
          <CanvasPanelField label="Division / Region Name">
            <input :value="selParent.name" @input="patchParent(selParent.id, { name: $event.target.value })" class="wx-team-canvas-view-input-style" />
          </CanvasPanelField>
          <CanvasPanelField label="Sport">
            <input :value="selParent.sport || ''" @input="patchParent(selParent.id, { sport: $event.target.value })" class="wx-team-canvas-view-input-style" />
          </CanvasPanelField>
          <CanvasPanelField label="Brand Color">
            <CanvasSwatches :value="selParent.color" :on-pick="(c) => patchParent(selParent.id, { color: c })" />
            <div class="wx-team-canvas-view-5">Teams inherit this branding — override per team if needed.</div>
          </CanvasPanelField>
          <CanvasPanelField label="Division Code · optional">
            <CanvasCopyCode :code="rTeamCode(selParent.id)" />
          </CanvasPanelField>
          <CanvasPanelField v-if="managerGated" label="Order Fulfillment">
            <div class="wx-team-canvas-view-6">
              <template v-if="selParentMode === 'teams'"><strong class="wx-step1-basics-46">Individual teams</strong> — {{ selParentMgrsSet }}/{{ selParent.rosters.length }} team managers set.</template>
              <template v-else><strong class="wx-step1-basics-46">League-level</strong> — orders route to {{ leagueManagerName(store) }}.</template>
            </div>
            <button v-if="onManageManagers" type="button" @click="onManageManagers(selParent.id, null)" class="wx-team-canvas-view-7">
              <IconEdit :size="13" :style="{ strokeWidth: 2 }" /> Manage in Settings
            </button>
          </CanvasPanelField>
          <CanvasPanelField :label="`Teams · ${selParent.rosters.length}`">
            <Button variant="secondary" @click="addTeam(selParent.id)"><IconPlus :size="13" :style="{ strokeWidth: 2.4 }" /> Add Team</Button>
          </CanvasPanelField>
          <div class="wx-team-canvas-view-8">
            <button type="button" class="wx-team-canvas-view-danger-btn"
              @click="selParent.rosters.length > 0
                ? (confirm = { type: 'blocked-parent', name: selParent.name, count: selParent.rosters.length })
                : (confirm = { type: 'delete-parent', gid: selParent.id, name: selParent.name })">
              <IconTrash :size="13" :style="{ strokeWidth: 2 }" /> Delete Division
            </button>
            <div v-if="selParent.rosters.length > 0" class="wx-team-canvas-view-5">Blocked while teams are connected — delete or move them first.</div>
          </div>
        </template>
        <template v-else-if="selTeam">
          <div class="wx-team-canvas-view-1">
            <span :style="{ background: rTint(selTeamColor, 0.14), color: selTeamColor }" class="wx-team-canvas-view-9">{{ selTeam.team.division || rInitials(selTeam.team.name) }}</span>
            <div class="wx-store-select-row-3">
              <div class="wx-team-canvas-view-3">Team</div>
              <div class="wx-team-canvas-view-4">{{ selTeam.team.name }}</div>
            </div>
          </div>
          <CanvasPanelField label="Team Name">
            <input :value="selTeam.team.name" @input="patchTeam(selTeam.team.id, { name: $event.target.value })" class="wx-team-canvas-view-input-style" />
          </CanvasPanelField>
          <CanvasPanelField label="Division">
            <div :style="{ color: selTeam.parent ? '#0e0e10' : '#c2410c' }" class="wx-team-canvas-view-10">{{ selTeam.parent ? selTeam.parent.name : "Unassigned" }}</div>
            <div class="wx-team-canvas-view-11">{{ selTeam.parent ? "Drag this team's handle to another division to move it." : "Drag this team's handle to a division node to connect it." }}</div>
          </CanvasPanelField>
          <CanvasPanelField label="Branding">
            <CanvasSwatches :value="selTeam.team.colorOverride || null" :on-pick="(c) => patchTeam(selTeam.team.id, { colorOverride: c })"
              :allow-inherit="!!selTeam.parent" :inherit-on="!selTeam.team.colorOverride" :on-inherit="() => patchTeam(selTeam.team.id, { colorOverride: null })" />
            <div v-if="selTeam.parent" class="wx-team-canvas-view-5">{{ selTeam.team.colorOverride ? "Overriding " + selTeam.parent.name + "'s branding." : "Inheriting " + selTeam.parent.name + "'s branding." }}</div>
          </CanvasPanelField>
          <CanvasPanelField label="Team Code">
            <CanvasCopyCode :code="rTeamCode(selTeam.team.id)" />
            <div class="wx-team-canvas-view-5">Buyers enter this code on the storefront to unlock this team's gear.</div>
          </CanvasPanelField>
          <CanvasPanelField v-if="managerGated && selTeamMode === 'teams'" label="Team Manager">
            <div :style="{ color: selTeamEff && selTeamEff.src === 'team' ? '#0e0e10' : '#c2410c' }" class="wx-team-canvas-view-12">
              {{ selTeamEff && selTeamEff.src === "team" ? selTeamEff.name : "Not assigned" }}
            </div>
            <button v-if="onManageManagers" type="button" @click="onManageManagers(selTeam.parent && selTeam.parent.id, selTeam.team.id)" class="wx-team-canvas-view-13">
              <IconEdit :size="13" :style="{ strokeWidth: 2 }" /> Manage in Settings
            </button>
          </CanvasPanelField>
          <CanvasPanelField :label="`Roster · ${selTeam.team.players || 0} players`">
            <Button variant="primary" @click="onOpenRoster(selTeam.parent, selTeam.team)">Open Roster</Button>
            <div class="wx-team-canvas-view-5">Empty is normal — the roster can back-fill from team-gear orders.</div>
          </CanvasPanelField>
          <div class="wx-team-canvas-view-8">
            <button type="button" class="wx-team-canvas-view-danger-btn" @click="confirm = { type: 'delete-team', tid: selTeam.team.id, name: selTeam.team.name }">
              <IconTrash :size="13" :style="{ strokeWidth: 2 }" /> Delete Team
            </button>
          </div>
        </template>
        <template v-else>
          <div class="wx-team-canvas-view-14">League Structure</div>
          <div v-for="[l, v] in [['Divisions', stats.totalGroups], ['Teams', stats.totalRosters], ['Players', stats.totalPlayers]]" :key="l" class="wx-team-canvas-view-15">
            <span class="wx-team-canvas-view-16">{{ l }}</span>
            <span class="wx-bank-zone-15">{{ v }}</span>
          </div>
          <div class="wx-team-canvas-view-17">
            Select a node to edit its settings. Drag a connection handle — the dot on a node's edge — to connect a team to a division.
          </div>
          <div class="wx-team-canvas-view-18">
            <Button variant="primary" @click="addParent"><IconPlus :size="13" :style="{ strokeWidth: 2.4 }" /> New Division</Button>
            <Button variant="secondary" @click="addTeam(null)"><IconPlus :size="13" :style="{ strokeWidth: 2.4 }" /> New Team</Button>
          </div>
          <div class="wx-team-canvas-view-19">
            Rosters are optional. Launch with empty teams and let them fill in from team-gear orders — the bank zone collects checkout captures for review.
          </div>
        </template>
      </div>
    </div>
    <CanvasConfirmModal :confirm="confirm" :on-close="() => (confirm = null)" :on-confirm="doConfirm" />
  </div>
</template>

<script>
// Vue conversion of TeamCanvasView (workspace asset 19) — My Teams canvas:
// division lanes with team nodes, drag-to-connect handles, side panel editor,
// store-wide bank rollup. Auto-layout — nodes snap into the grid.
// The original's `inputStyle`/`dangerBtn` consts are dead (the styles live on
// the wx-team-canvas-view-input-style / -danger-btn classes) — not carried.
import Button from "../Button.vue";
import { IconPlus, IconBankInbox, IconEdit, IconTrash } from "../icons.js";
import { rInitials } from "../roster-seeds.js";
import { rTint, rTeamCode, ROSTER_BRAND_COLORS, managerComplete, effectiveManagerFor, leagueManagerName } from "./roster-org.js";
import CanvasParentNode from "./CanvasParentNode.vue";
import CanvasTeamNode from "./CanvasTeamNode.vue";
import CanvasAddTeamTile from "./CanvasAddTeamTile.vue";
import CanvasPanelField from "./CanvasPanelField.vue";
import CanvasSwatches from "./CanvasSwatches.vue";
import CanvasCopyCode from "./CanvasCopyCode.vue";
import CanvasConfirmModal from "./CanvasConfirmModal.vue";
import BankZone from "./BankZone.vue";

export default {
  name: "WxTeamCanvasView",
  components: { Button, IconPlus, IconBankInbox, IconEdit, IconTrash, CanvasParentNode, CanvasTeamNode, CanvasAddTeamTile, CanvasPanelField, CanvasSwatches, CanvasCopyCode, CanvasConfirmModal, BankZone },
  props: { groups: {}, loose: {}, org: {}, setOrg: Function, store: {}, managerGated: {}, onManageManagers: Function, stats: {}, onOpenRoster: Function, setToast: Function },
  data() {
    return { sel: null, drag: null, confirm: null, nodeRefs: { current: {} } };
  },
  computed: {
    selParent() { return this.sel && this.sel.kind === "parent" ? this.groups.find((g) => g.id === this.sel.id) : null; },
    selTeam() { return this.sel && this.sel.kind === "team" ? this.findTeam(this.sel.id) : null; },
    selParentMode() { return ((this.org && this.org.modes) || {})[this.selParent.id] || "league"; },
    selParentMgrsSet() { return this.selParent.rosters.filter((r) => managerComplete(((this.org && this.org.managers) || {})[r.id])).length; },
    selTeamColor() { return this.selTeam.team.colorOverride || (this.selTeam.parent && this.selTeam.parent.color) || "#3f3f46"; },
    selTeamMode() { return this.selTeam.parent ? (((this.org && this.org.modes) || {})[this.selTeam.parent.id] || "league") : "league"; },
    selTeamEff() { return this.managerGated ? effectiveManagerFor(this.org, this.store, this.selTeam.parent && this.selTeam.parent.id, this.selTeam.team.id) : null; },
    // Store-wide bank-zone rollup: badge team nodes and list teams needing review.
    bank() { return (this.org && this.org.bank) || {}; },
    bankRows() {
      const rows = [];
      this.groups.forEach((g) => g.rosters.forEach((r) => { const n = this.bankCount(r.id); if (n) rows.push({ team: r, parent: g, n }); }));
      this.loose.forEach((r) => { const n = this.bankCount(r.id); if (n) rows.push({ team: r, parent: null, n }); });
      return rows;
    },
    storeWideOutstanding() { return (this.bank["__store"] || []).some((c) => !c.committed); },
    empty() { return this.groups.length === 0 && this.loose.length === 0; },
  },
  watch: {
    drag(d, prev) {
      if (!!d === !!prev) return;
      if (d) {
        window.addEventListener("pointermove", this.onWinMove);
        window.addEventListener("pointerup", this.onWinUp);
      } else {
        window.removeEventListener("pointermove", this.onWinMove);
        window.removeEventListener("pointerup", this.onWinUp);
      }
    },
  },
  beforeUnmount() {
    window.removeEventListener("pointermove", this.onWinMove);
    window.removeEventListener("pointerup", this.onWinUp);
  },
  methods: {
    rInitials, rTint, rTeamCode, leagueManagerName,
    setGroups(fn) { this.setOrg((o) => ({ ...o, groups: typeof fn === "function" ? fn(o.groups) : fn })); },
    setLoose(fn) { this.setOrg((o) => ({ ...o, loose: typeof fn === "function" ? fn(o.loose) : fn })); },
    findTeam(tid) {
      for (const g of this.groups) { const r = g.rosters.find((x) => x.id === tid); if (r) return { team: r, parent: g }; }
      const r = this.loose.find((x) => x.id === tid); return r ? { team: r, parent: null } : null;
    },
    bankCount(tid) { return (this.bank[tid] || []).filter((c) => !c.committed).length; },
    addParent() {
      const used = this.groups.map((g) => g.color);
      const color = ROSTER_BRAND_COLORS.find((c) => !used.includes(c)) || ROSTER_BRAND_COLORS[this.groups.length % ROSTER_BRAND_COLORS.length];
      const g = { id: "grp-" + Date.now(), name: "New Division", sport: "Boys Basketball", color, rosters: [] };
      this.setGroups((cur) => [...cur, g]);
      this.sel = { kind: "parent", id: g.id };
    },
    addTeam(gid) {
      const t = { id: "ros-" + Date.now(), name: "New Team", players: 0 };
      if (gid) this.setGroups((cur) => cur.map((g) => g.id === gid ? { ...g, rosters: [...g.rosters, t] } : g));
      else this.setLoose((cur) => [...cur, t]);
      this.sel = { kind: "team", id: t.id };
    },
    patchParent(gid, patch) { this.setGroups((cur) => cur.map((g) => g.id === gid ? { ...g, ...patch } : g)); },
    patchTeam(tid, patch) {
      this.setGroups((cur) => cur.map((g) => ({ ...g, rosters: g.rosters.map((r) => r.id === tid ? { ...r, ...patch } : r) })));
      this.setLoose((cur) => cur.map((r) => r.id === tid ? { ...r, ...patch } : r));
    },
    moveTeam(tid, toGid) {
      this.setOrg((o) => {
        let team = o.loose.find((r) => r.id === tid) || null;
        const gs = o.groups.map((g) => {
          const hit = g.rosters.find((r) => r.id === tid);
          if (hit) team = hit;
          return { ...g, rosters: g.rosters.filter((r) => r.id !== tid) };
        });
        const ls = o.loose.filter((r) => r.id !== tid);
        if (!team) return o;
        const clean = { ...team };
        if (toGid) return { ...o, groups: gs.map((g) => g.id === toGid ? { ...g, rosters: [...g.rosters, clean] } : g), loose: ls };
        return { ...o, groups: gs, loose: [...ls, clean] };
      });
    },
    deleteTeam(tid) {
      this.setOrg((o) => ({ ...o,
        groups: o.groups.map((g) => ({ ...g, rosters: g.rosters.filter((r) => r.id !== tid) })),
        loose: o.loose.filter((r) => r.id !== tid) }));
      this.sel = this.sel && this.sel.kind === "team" && this.sel.id === tid ? null : this.sel;
      this.setToast("Team deleted");
    },
    deleteParent(gid) {
      this.setGroups((cur) => cur.filter((g) => g.id !== gid));
      this.sel = this.sel && this.sel.kind === "parent" && this.sel.id === gid ? null : this.sel;
      this.setToast("Division deleted");
    },
    doConfirm() {
      const c = this.confirm; this.confirm = null;
      if (!c) return;
      if (c.type === "reparent") { this.moveTeam(c.tid, c.toGid); this.setToast(`Moved to ${c.toName}`); }
      else if (c.type === "delete-team") this.deleteTeam(c.tid);
      else if (c.type === "delete-parent") this.deleteParent(c.gid);
    },
    // ── drag-to-connect ──
    relPoint(e) {
      const el = this.$refs.wrap; if (!el) return { x: 0, y: 0 };
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left + el.scrollLeft, y: e.clientY - r.top + el.scrollTop };
    },
    startDrag(from, e) {
      e.preventDefault(); e.stopPropagation();
      const p = this.relPoint(e);
      this.drag = { from, x1: p.x, y1: p.y, x2: p.x, y2: p.y, over: null };
    },
    onWinMove(e) {
      const d = this.drag; if (!d) return;
      const p = this.relPoint(e);
      let over = null;
      const wrap = this.$refs.wrap;
      Object.entries(this.nodeRefs.current).forEach(([key, el]) => {
        if (!el || !wrap) return;
        const from = d.from;
        let valid;
        if (from.kind === "parent") {
          const g = this.groups.find((x) => x.id === from.id);
          valid = key.startsWith("t:") && !(g && g.rosters.some((r) => "t:" + r.id === key));
        } else {
          const cur = this.findTeam(from.id);
          valid = key.startsWith("p:") && key !== "p:" + ((cur && cur.parent && cur.parent.id) || "");
        }
        if (!valid) return;
        const a = el.getBoundingClientRect(), b = wrap.getBoundingClientRect();
        const x = a.left - b.left + wrap.scrollLeft, y = a.top - b.top + wrap.scrollTop;
        if (p.x >= x && p.x <= x + a.width && p.y >= y && p.y <= y + a.height) over = key;
      });
      this.drag = this.drag ? { ...this.drag, x2: p.x, y2: p.y, over } : this.drag;
    },
    onWinUp() {
      const d = this.drag;
      if (d && d.over) {
        let tid, toGid;
        if (d.from.kind === "parent") { tid = d.over.slice(2); toGid = d.from.id; }
        else { tid = d.from.id; toGid = d.over.slice(2); }
        const cur = this.findTeam(tid);
        const target = this.groups.find((g) => g.id === toGid) || {};
        if (cur && cur.parent && cur.parent.id !== toGid) {
          this.confirm = { type: "reparent", tid, teamName: cur.team.name, fromName: cur.parent.name, toGid, toName: target.name };
        } else if (cur && !cur.parent) {
          this.moveTeam(tid, toGid);
          this.setToast(`Connected to ${target.name}`);
        }
      }
      this.drag = null;
    },
    svgW() { return this.$refs.wrap ? this.$refs.wrap.scrollWidth : 0; },
    svgH() { return this.$refs.wrap ? this.$refs.wrap.scrollHeight : 0; },
  },
};
</script>

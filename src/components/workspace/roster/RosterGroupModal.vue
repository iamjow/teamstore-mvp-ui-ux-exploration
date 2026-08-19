<template>
  <Modal :open="open" :on-close="onClose" :width="editing ? 520 : 480">
    <div class="wx-roster-group-modal-1">
      <h2 class="wx-roster-group-modal-2">{{ editing ? "Edit Roster Group" : "New Roster Group" }}</h2>
      <p class="wx-roster-group-modal-3">
        {{ editing ? "Rename the group, change its brand color, or update who manages it." : "Groups collect related rosters — like a city or club — under one set of branding." }}
      </p>
      <div v-if="editing" class="wx-roster-group-modal-4">
        <span class="wx-roster-group-modal-5">Team Code</span>
        <span class="wx-empty-state-5">
          <span class="wx-roster-group-modal-6">{{ rTeamCode(initial?.id) }}</span>
          <button type="button" :title="copied ? 'Copied' : 'Copy team code'" @click="copyCode" :style="{ color: copied ? '#1f7a44' : '#6b6b72' }" class="wx-canvas-copy-code-3"><IconCheck v-if="copied" :size="14" :style="{ strokeWidth: 2.4 }" /><IconClipboard v-else :size="14" :style="{ strokeWidth: 2 }" /></button>
        </span>
      </div>
      <label class="wx-bank-conflict-modal-2">Group Name</label>
      <RModalInput :value="name" :on-change="(v) => (name = v)" placeholder="e.g. Spanish Fork" :auto-focus="!editing" :on-enter="confirm" />
      <div class="wx-step1-basics-7">
        <label class="wx-roster-group-modal-7">Brand Color</label>
        <div class="wx-cross-store-pending-5">
          <button v-for="c in ROSTER_BRAND_COLORS" :key="c" @click="color = c" :title="c" :style="{ borderRadius: '8px', background: c, border: color === c ? '2px solid #0e0e10' : '2px solid transparent', outline: color === c ? '2px solid #fff' : 'none', outlineOffset: '-4px', boxShadow: color === c ? '0 0 0 1px #0e0e10' : '0 0 0 1px rgba(0,0,0,.06)' }" class="wx-roster-group-modal-8" />
          <div class="wx-roster-group-modal-9">
            <span class="wx-roster-group-modal-10">Preview</span>
            <div :style="{ background: color }" class="wx-roster-group-modal-11">{{ rInitials(name) === "?" ? "AB" : rInitials(name) }}</div>
          </div>
        </div>
      </div>
      <div v-if="showManager" class="wx-step1-basics-7">
        <label class="wx-roster-group-modal-7">Group Manager</label>
        <div class="wx-step-stores-11">
          <button type="button" @click="mgrMode = 'league'" :style="{ background: mgrMode === 'league' ? '#fafafb' : '#fff', border: `1px solid ${mgrMode === 'league' ? '#0e0e10' : '#e4e4e7'}`, borderRadius: '8px' }" class="wx-mgr-radio-1">
            <span :style="{ borderRadius: '999px', border: `2px solid ${mgrMode === 'league' ? '#0e0e10' : '#c0c0c6'}` }" class="wx-mgr-radio-2"><span v-if="mgrMode === 'league'" class="wx-mgr-radio-3" /></span>
            <span class="wx-store-select-row-3">
              <span class="wx-mgr-radio-4">{{ `League manager — ${leagueManagerName(store)}` }}</span>
              <span class="wx-mgr-radio-5">Bulk freight and roster questions route to the league manager.</span>
            </span>
          </button>
          <button type="button" @click="mgrMode = 'group'" :style="{ background: mgrMode === 'group' ? '#fafafb' : '#fff', border: `1px solid ${mgrMode === 'group' ? '#0e0e10' : '#e4e4e7'}`, borderRadius: '8px' }" class="wx-mgr-radio-1">
            <span :style="{ borderRadius: '999px', border: `2px solid ${mgrMode === 'group' ? '#0e0e10' : '#c0c0c6'}` }" class="wx-mgr-radio-2"><span v-if="mgrMode === 'group'" class="wx-mgr-radio-3" /></span>
            <span class="wx-store-select-row-3">
              <span class="wx-mgr-radio-4">Group manager</span>
              <span class="wx-mgr-radio-5">{{ `One person manages all ${teamCount || ""} teams in this group. Required before pending orders can be submitted.` }}</span>
            </span>
          </button>
          <button type="button" @click="mgrMode = 'teams'" :style="{ background: mgrMode === 'teams' ? '#fafafb' : '#fff', border: `1px solid ${mgrMode === 'teams' ? '#0e0e10' : '#e4e4e7'}`, borderRadius: '8px' }" class="wx-mgr-radio-1">
            <span :style="{ borderRadius: '999px', border: `2px solid ${mgrMode === 'teams' ? '#0e0e10' : '#c0c0c6'}` }" class="wx-mgr-radio-2"><span v-if="mgrMode === 'teams'" class="wx-mgr-radio-3" /></span>
            <span class="wx-store-select-row-3">
              <span class="wx-mgr-radio-4">Individual teams</span>
              <span class="wx-mgr-radio-5">Each roster has its own manager — every one must be assigned before pending orders can be submitted.</span>
            </span>
          </button>
        </div>
        <div v-if="mgrMode === 'group'" class="wx-roster-group-modal-12">
          <ManagerFieldsGrid :value="mgrDraft" :errors="mgrTouched ? mgrErrs : {}" :on-change="(v) => (mgrDraft = v)" />
        </div>
      </div>
      <div v-if="editing && onDelete" class="wx-roster-group-modal-13">
        <div class="wx-store-select-row-3">
          <div class="wx-edit-product-modal-23">Delete this group</div>
          <div class="wx-roster-group-modal-14">Its rosters are kept as standalone rosters.</div>
        </div>
        <button type="button" @click="onDelete" class="wx-roster-group-modal-15"><IconTrash :size="13" :style="{ strokeWidth: 2 }" /> Delete Group</button>
      </div>
      <RModalFooter :on-cancel="onClose" :on-confirm="confirm" :confirm-label="editing ? 'Save Changes' : 'Create Group'" :disabled="!canSave" />
    </div>
  </Modal>
</template>

<script>
// Vue conversion of RosterGroupModal (workspace asset 19) — create/edit
// roster group: name, brand color, and (editing + manager-gated) the group's
// freight-mapping mode + group-manager entry. The inline MgrRadio helper is
// expanded per call site.
import Modal from "../Modal.vue";
import { IconCheck, IconClipboard, IconTrash } from "../icons.js";
import { rInitials } from "../roster-seeds.js";
import { ROSTER_BRAND_COLORS, rTeamCode, leagueManagerName } from "./roster-org.js";
import { managerFieldErrors } from "./manager-fields.js";
import ManagerFieldsGrid from "./ManagerFieldsGrid.vue";
import RModalInput from "./RModalInput.vue";
import RModalFooter from "./RModalFooter.vue";

export default {
  name: "WxRosterGroupModal",
  components: { Modal, IconCheck, IconClipboard, IconTrash, ManagerFieldsGrid, RModalInput, RModalFooter },
  props: { open: {}, mode: {}, initial: {}, org: {}, store: {}, managerGated: {}, onClose: Function, onSave: Function, onDelete: {} },
  data() {
    return { name: "", color: ROSTER_BRAND_COLORS[0], mgrMode: "league", mgrDraft: {}, copied: false, ROSTER_BRAND_COLORS };
  },
  computed: {
    editing() { return this.mode === "edit"; },
    showManager() { return this.editing && this.managerGated && this.org; },
    mgrErrs() { return this.showManager && this.mgrMode === "group" ? managerFieldErrors(this.mgrDraft) : {}; },
    // A group-manager entry may be left blank (submission is gated later), but a
    // partial entry must be completed — all five fields, valid email/phone.
    mgrTouched() { return ["firstName", "lastName", "email", "phone", "address"].some((k) => String(this.mgrDraft[k] || "").trim()); },
    canSave() { return this.name.trim().length > 0 && !(this.showManager && this.mgrMode === "group" && this.mgrTouched && Object.keys(this.mgrErrs).length > 0); },
    teamCount() { return (this.initial?.rosters || []).length; },
  },
  watch: {
    open() { this.seed(); },
  },
  mounted() {
    this.seed();
  },
  methods: {
    rInitials, rTeamCode, leagueManagerName,
    seed() {
      if (!this.open) this.copied = false;
      if (!this.open) return;
      this.name = this.initial?.name || ""; this.color = this.initial?.color || ROSTER_BRAND_COLORS[0];
      const gm = ((this.org && this.org.managers) || {})[this.initial?.id] || {};
      const m = ((this.org && this.org.modes) || {})[this.initial?.id] || "league";
      this.mgrMode = m;
      this.mgrDraft = { ...gm };
    },
    copyCode() {
      try { navigator.clipboard?.writeText(rTeamCode(this.initial?.id)); } catch (e) {}
      this.copied = true; setTimeout(() => (this.copied = false), 1600);
    },
    confirm() {
      if (!this.canSave) return;
      this.onSave({
        mode: this.editing ? "edit" : "create", id: this.initial?.id, name: this.name.trim(), color: this.color,
        manager: this.showManager ? { mode: this.mgrMode, entry: this.mgrMode === "group" && this.mgrTouched ? this.mgrDraft : null } : null,
      });
    },
  },
};
</script>

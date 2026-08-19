<template>
  <Modal v-if="open" :open="open" :on-close="onClose" :width="720">
    <div class="wx-create-league-modal-1">
      <!-- Header -->
      <div class="wx-create-league-modal-2">
        <button @click="onClose" class="wx-create-league-modal-3"
          @mouseenter="(e) => e.currentTarget.style.background = '#f1f1f3'"
          @mouseleave="(e) => e.currentTarget.style.background = 'transparent'">
          <IconX :size="18" />
        </button>
        <h2 class="wx-create-league-modal-4">Create New League</h2>
        <p class="wx-create-league-modal-5">
          Set up an organizational container to manage multiple team stores together.
        </p>
      </div>

      <LeagueStepper :step="step" />

      <div class="wx-create-league-modal-6" />

      <!-- Body (scrollable) -->
      <div class="wx-create-league-modal-7">
        <StepBasic v-if="step === 1"
          :name="name" :set-name="(v) => (name = v)"
          :logo="logo" :on-file="onFile" :set-logo="(v) => (logo = v)" />
        <StepStores v-if="step === 2"
          :query="query" :set-query="(v) => (query = v)"
          :filtered-stores="filteredStores" :selected="selected"
          :on-toggle="(id) => (selected = { ...selected, [id]: !selected[id] })"
          :selected-count="selectedCount"
          :groups="groups" :set-groups="applyGroups"
          :group-draft="groupDraft" :set-group-draft="(v) => (groupDraft = v)" :add-group="addGroup" />
        <StepAccess v-if="step === 3"
          :invites="invites" :set-invites="(v) => (invites = v)"
          :role="role" :set-role="(v) => (role = v)" :role-label="ROLE_LABEL"
          :summary="{ name: name.trim() || 'Untitled League', stores: selectedCount, groups: groups.length }" />
      </div>

      <!-- Footer -->
      <div class="wx-create-league-modal-8">
        <div>
          <button v-if="step > 1" @click="step = step - 1" class="wx-create-league-modal-9">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
            Back
          </button>
        </div>
        <div class="wx-empty-state-7">
          <button @click="onClose" class="wx-create-league-modal-10">Cancel</button>
          <GreenButton v-if="step < 3"
            :disabled="step === 1 ? !canContinue1 : !canContinue2"
            :on-click="() => (step = step + 1)">
            Continue
          </GreenButton>
          <GreenButton v-else :on-click="submit">Create League</GreenButton>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of CreateLeagueModal (workspace asset 9) — the 3-step
// Create New League modal. All state resets when (re)opened. Like the
// original (which returned null when closed), the whole Modal unmounts
// instantly on close — no exit animation.
import Modal from "../Modal.vue";
import { IconX } from "../icons.js";
import LeagueStepper from "./LeagueStepper.vue";
import GreenButton from "./GreenButton.vue";
import StepBasic from "./StepBasic.vue";
import StepStores from "./StepStores.vue";
import StepAccess from "./StepAccess.vue";

const ROLE_LABEL = {
  manager: "Manager — manage stores & groups",
  admin: "Admin — full league control",
  viewer: "Viewer — read-only access",
};

export default {
  name: "WxCreateLeagueModal",
  components: { Modal, IconX, LeagueStepper, GreenButton, StepBasic, StepStores, StepAccess },
  props: { open: Boolean, stores: Array, onClose: Function, onCreate: Function },
  data() {
    return {
      step: 1,
      // step 1
      name: "",
      logo: null, // {url}
      // step 2
      query: "",
      selected: {}, // id -> true
      groups: [],
      groupDraft: "",
      // step 3
      invites: "",
      role: "manager",
      ROLE_LABEL,
    };
  },
  watch: {
    // Reset everything when (re)opened
    open(v) {
      if (v) {
        this.step = 1; this.name = ""; this.logo = null; this.query = ""; this.selected = {};
        this.groups = []; this.groupDraft = ""; this.invites = ""; this.role = "manager";
      }
    },
  },
  computed: {
    selectedIds() {
      return Object.keys(this.selected).filter((id) => this.selected[id]);
    },
    selectedCount() {
      return this.selectedIds.length;
    },
    filteredStores() {
      return this.stores.filter((s) => {
        const n = (s.storeTitle || s.teamName || "").toLowerCase();
        return n.includes(this.query.toLowerCase());
      });
    },
    canContinue1() {
      return this.name.trim().length > 0;
    },
    canContinue2() {
      return this.selectedCount > 0;
    },
  },
  methods: {
    onFile(file) {
      if (!file) return;
      this.logo = { url: URL.createObjectURL(file), name: file.name };
    },
    applyGroups(v) {
      this.groups = typeof v === "function" ? v(this.groups) : v;
    },
    addGroup() {
      const v = this.groupDraft.trim();
      if (!v) return;
      this.groups = [...this.groups, v];
      this.groupDraft = "";
    },
    submit() {
      const managerEmails = this.invites.split(",").map((e) => e.trim()).filter(Boolean);
      this.onCreate({
        id: "league-" + Date.now(),
        name: this.name.trim(),
        logo: this.logo,
        storeIds: this.selectedIds,
        groups: this.groups,
        managers: managerEmails,
        role: this.role,
      });
    },
  },
};
</script>

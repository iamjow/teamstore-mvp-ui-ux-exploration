<template>
  <Modal :open="open" :on-close="onClose" :width="460">
    <div class="wx-step1-basics-42">
      <h2 class="wx-roster-group-modal-2">{{ editing ? "Rename Roster" : "New Roster" }}</h2>
      <p class="wx-roster-group-modal-3">
        {{ editing ? "Give this roster a new name." : "Give it a name to get started. Optionally add it to a roster group to inherit that group's branding." }}
      </p>
      <label class="wx-bank-conflict-modal-2">Roster Name</label>
      <RModalInput :value="name" :on-change="(v) => (name = v)" placeholder="e.g. Varsity, Coaches & Staff, 12U Boys" auto-focus :on-enter="confirm" />
      <div v-if="hasGroups" class="wx-fundraising-report-1">
        <label class="wx-bank-conflict-modal-2">
          Roster Group <span class="wx-new-roster-modal-1">· optional</span>
        </label>
        <RModalSelect
          :value="groupId"
          :on-change="(v) => (groupId = v)"
          placeholder="No group — standalone roster"
          :options="groups.map((g) => ({ value: g.id, label: g.name }))" />
        <p class="wx-new-roster-modal-2">
          {{ groupId ? "This roster joins the selected group and inherits its branding." : "Leave blank to create a standalone roster that isn't tied to any group." }}
        </p>
      </div>
      <RModalFooter :on-cancel="onClose" :on-confirm="confirm" :confirm-label="editing ? 'Save' : 'Create Roster'" :disabled="!canSave" />
    </div>
  </Modal>
</template>

<script>
// Vue conversion of NewRosterModal (workspace asset 19) — create/rename a
// roster, optionally into a group.
import Modal from "../Modal.vue";
import RModalInput from "./RModalInput.vue";
import RModalSelect from "./RModalSelect.vue";
import RModalFooter from "./RModalFooter.vue";

export default {
  name: "WxNewRosterModal",
  components: { Modal, RModalInput, RModalSelect, RModalFooter },
  props: { open: {}, mode: {}, initial: {}, groups: {}, onClose: Function, onSave: Function },
  data() {
    return { name: "", groupId: "" };
  },
  computed: {
    editing() { return this.mode === "edit"; },
    canSave() { return this.name.trim().length > 0; },
    hasGroups() { return !this.editing && Array.isArray(this.groups) && this.groups.length > 0; },
  },
  watch: {
    open() { this.seed(); },
  },
  mounted() {
    this.seed();
  },
  methods: {
    seed() { if (this.open) { this.name = this.initial?.name || ""; this.groupId = ""; } },
    confirm() { if (this.canSave) this.onSave({ mode: this.editing ? "edit" : "create", id: this.initial?.id, name: this.name.trim(), groupId: this.groupId || null }); },
  },
};
</script>

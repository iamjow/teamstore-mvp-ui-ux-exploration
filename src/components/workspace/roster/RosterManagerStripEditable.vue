<template>
  <div>
    <RosterManagerStrip main="Orders shipping to team manager"
      :accent="eff.src !== 'team' ? 'Not assigned' : eff.name"
      :accent-color="eff.src !== 'team' ? '#c2410c' : '#1f7a44'"
      :note="eff.src !== 'team' ? 'A team manager is required before pending orders for this roster can be submitted.' : null"
      :on-manage="open ? null : start"
      :manage-label="eff.src !== 'team' ? 'Assign Manager' : 'Edit Manager'" />
    <div v-if="open" class="wx-roster-manager-strip-editable-1">
      <div class="wx-roster-manager-strip-editable-2">Team Manager <span class="wx-roster-manager-strip-editable-3">· receives this roster's bulk freight</span></div>
      <ManagerFieldsGrid :value="draft" :errors="errors" :on-change="(v) => (draft = v)" />
      <div class="wx-roster-manager-strip-editable-4">
        <Button variant="secondary" @click="open = false">Cancel</Button>
        <Button variant="primary" @click="save">Save Manager</Button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of RosterManagerStripEditable (workspace asset 19) — inline
// team-manager editing on the roster view.
import Button from "../Button.vue";
import RosterManagerStrip from "./RosterManagerStrip.vue";
import ManagerFieldsGrid from "./ManagerFieldsGrid.vue";
import { managerFieldErrors } from "./manager-fields.js";

export default {
  name: "WxRosterManagerStripEditable",
  components: { Button, RosterManagerStrip, ManagerFieldsGrid },
  props: { org: {}, setOrg: Function, rosterId: {}, eff: {}, onToast: Function },
  data() {
    return { open: false, draft: {}, errors: {} };
  },
  methods: {
    start() {
      this.draft = { ...(((this.org && this.org.managers) || {})[this.rosterId] || {}) };
      this.errors = {};
      this.open = true;
    },
    save() {
      const e = managerFieldErrors(this.draft);
      this.errors = e;
      if (Object.keys(e).length) return;
      this.setOrg((o) => ({ ...o, managers: { ...(o.managers || {}), [this.rosterId]: { ...this.draft } } }));
      this.open = false;
      this.onToast && this.onToast(`Team manager ${this.draft.name ? this.draft.name + " " : ""}saved — freight for this roster routes to them`);
    },
  },
};
</script>

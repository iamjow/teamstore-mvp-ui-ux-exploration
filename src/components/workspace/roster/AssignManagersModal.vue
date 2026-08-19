<template>
  <Modal v-if="gate" open :on-close="validating ? undefined : onClose" :width="640">
    <div class="wx-assign-managers-modal-1">
      <h2 class="wx-archive-store-modal-4">
        {{ gate.kind === "group" ? "Assign a group manager" : "Assign team managers" }}
      </h2>
      <p class="wx-assign-managers-modal-2">
        <template v-if="gate.kind === 'group'"><strong class="wx-step1-basics-46">{{ gate.group.name }}</strong> ships to a group manager, but none is assigned. Add one so we know where to send these orders.</template>
        <template v-else><strong class="wx-step1-basics-46">{{ gate.group.name }}</strong> ships to individual team managers. {{ gate.missing.length === 1 ? "1 roster is" : `${gate.missing.length} rosters are` }} missing a manager — add them so we know where to send these orders.</template>
      </p>
    </div>
    <div class="wx-assign-managers-modal-3">
      <div v-for="t in targets" :key="t.id" class="wx-assign-managers-modal-4">
        <div class="wx-assign-managers-modal-5">
          <span class="wx-edit-product-modal-20">{{ t.label }}</span>
          <span class="wx-frequently-visited-shelf-5">{{ t.sub }}</span>
        </div>
        <ManagerFieldsGrid :value="drafts[t.id]" :errors="errors[t.id] || {}" :on-change="(v) => (drafts = { ...drafts, [t.id]: v })" />
      </div>
    </div>
    <div class="wx-assign-managers-modal-6">
      <Button variant="secondary" @click="onClose" :disabled="validating">Cancel</Button>
      <Button variant="primary" @click="submit" :disabled="validating">
        {{ validating ? "Verifying addresses…" : "Save & Continue" }}
      </Button>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of AssignManagersModal (workspace asset 19) — blocking modal
// when pending orders are submitted for a group with unresolved freight
// routing. Drafts re-seed whenever the gate changes.
import Modal from "../Modal.vue";
import Button from "../Button.vue";
import ManagerFieldsGrid from "./ManagerFieldsGrid.vue";
import { managerFieldErrors, validateAddressService } from "./manager-fields.js";

export default {
  name: "WxAssignManagersModal",
  components: { Modal, Button, ManagerFieldsGrid },
  props: { gate: {}, org: {}, store: {}, onClose: Function, onComplete: Function },
  data() {
    return { drafts: {}, errors: {}, validating: false };
  },
  computed: {
    targets() {
      if (!this.gate) return [];
      return this.gate.kind === "group"
        ? [{ id: this.gate.group.id, label: "Group Manager", sub: `Receives every ${this.gate.group.name} order` }]
        : this.gate.missing.map((r) => ({ id: r.id, label: r.name, sub: "Team manager" }));
    },
  },
  watch: {
    gate() { this.seed(); },
  },
  // Seed post-mount (mounted + non-immediate watch) to match React's
  // render-then-effect order.
  mounted() {
    this.seed();
  },
  methods: {
    seed() {
      const gate = this.gate;
      if (!gate) return;
      const managers = (this.org && this.org.managers) || {}; const d = {};
      if (gate.kind === "group") d[gate.group.id] = { ...(managers[gate.group.id] || {}) };
      else gate.missing.forEach((r) => { d[r.id] = { ...(managers[r.id] || {}) }; });
      this.drafts = d; this.errors = {};
    },
    async submit() {
      const errs = {};
      this.targets.forEach((t) => { const e = managerFieldErrors(this.drafts[t.id]); if (Object.keys(e).length) errs[t.id] = e; });
      this.errors = errs;
      if (Object.keys(errs).length) return;
      this.validating = true;
      const next = { ...this.drafts };
      for (const t of this.targets) {
        const res = await validateAddressService(next[t.id].address);
        if (!res.ok) {
          this.validating = false;
          this.errors = { [t.id]: { address: "We couldn’t verify this address — check it and try again." } };
          return;
        }
        next[t.id] = { ...next[t.id], address: res.normalized };
      }
      this.validating = false;
      this.onComplete(next);
    },
  },
};
</script>

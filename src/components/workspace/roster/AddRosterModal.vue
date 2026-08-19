<template>
  <Modal :open="open" :on-close="onClose" :width="480">
    <div class="wx-step1-basics-42">
      <h2 class="wx-roster-group-modal-2">Add Roster</h2>
      <p class="wx-roster-group-modal-3">
        This roster joins <strong class="wx-step1-basics-46">{{ group?.name }}</strong> and inherits its branding.
      </p>
      <label class="wx-bank-conflict-modal-2">Roster Name</label>
      <RModalInput :value="name" :on-change="(v) => (name = v)" placeholder="e.g. 8U Boys Basketball" auto-focus :on-enter="confirm" />
      <div class="wx-option-row-6">
        <button v-for="d in ['8U', '10U', '12U', '14U']" :key="d" @click="pick(d)" :style="{ borderRadius: '6px', border: `1px solid ${division === d ? '#0e0e10' : '#d4d4d8'}`, background: division === d ? '#0e0e10' : '#fff', color: division === d ? '#fff' : '#0e0e10' }" class="wx-add-roster-modal-1">{{ d }}</button>
      </div>
      <RModalFooter :on-cancel="onClose" :on-confirm="confirm" confirm-label="Add Roster" :disabled="!canSave" />
    </div>
  </Modal>
</template>

<script>
// Vue conversion of AddRosterModal (workspace asset 19) — add a roster into a
// group with quick division picks.
import Modal from "../Modal.vue";
import RModalInput from "./RModalInput.vue";
import RModalFooter from "./RModalFooter.vue";

export default {
  name: "WxAddRosterModal",
  components: { Modal, RModalInput, RModalFooter },
  props: { open: {}, group: {}, onClose: Function, onAdd: Function },
  data() {
    return { name: "", division: "" };
  },
  computed: {
    canSave() { return this.name.trim().length > 0; },
  },
  watch: {
    open() { this.seed(); },
  },
  mounted() {
    this.seed();
  },
  methods: {
    seed() { if (this.open) { this.name = ""; this.division = ""; } },
    pick(d) { this.division = d; this.name = `${d} Boys Basketball`; },
    confirm() { if (this.canSave) this.onAdd({ name: this.name.trim(), division: this.division || null }); },
  },
};
</script>

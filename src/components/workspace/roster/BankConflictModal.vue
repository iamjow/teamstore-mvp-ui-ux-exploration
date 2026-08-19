<template>
  <Modal open :on-close="onClose" :width="460">
    <div class="wx-step1-basics-42">
      <h2 class="wx-archive-store-modal-4">Resolve jersey number</h2>
      <p class="wx-bank-conflict-modal-1">
        <strong class="wx-step1-basics-46">#{{ orig }}</strong> is already claimed {{ conflictLabel }}. Pick a different number to commit <strong class="wx-step1-basics-46">{{ clusterName }}</strong> to the roster.
      </p>
      <label class="wx-bank-conflict-modal-2">Jersey Number</label>
      <input ref="numInput" :value="num" inputmode="numeric" maxlength="2"
        @input="num = $event.target.value.replace(/[^0-9]/g, '').slice(0, 2)"
        :style="{ border: `1px solid ${stillTaken ? '#e1251b' : '#d4d4d8'}`, borderRadius: '8px' }" class="wx-bank-conflict-modal-3" />
      <div v-if="stillTaken" class="wx-bank-conflict-modal-4">#{{ clean }} is also taken — uncommitted captures count too.</div>
      <div class="wx-add-manager-modal-6">
        <button @click="onClose" class="wx-bank-conflict-modal-5">Cancel</button>
        <button :disabled="!canCommit" @click="canCommit && onCommit(clean)" :style="{ background: canCommit ? '#0e0e10' : '#d4d4d8', cursor: canCommit ? 'pointer' : 'not-allowed' }" class="wx-bank-conflict-modal-6">Add to Roster{{ clean ? ` · #${clean}` : "" }}</button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of BankConflictModal (workspace asset 19) — jersey-number
// resolution before committing a bank-zone cluster to the roster.
import Modal from "../Modal.vue";
import { bzClusterJersey, bzClusterName } from "./roster-org.js";

export default {
  name: "WxBankConflictModal",
  components: { Modal },
  props: { cluster: {}, conflictLabel: {}, isTaken: Function, onClose: Function, onCommit: Function },
  data() {
    return { num: bzClusterJersey(this.cluster) };
  },
  computed: {
    orig() { return bzClusterJersey(this.cluster); },
    clusterName() { return bzClusterName(this.cluster); },
    clean() { return String(this.num).replace(/[^0-9]/g, "").slice(0, 2); },
    stillTaken() { return this.clean !== "" && this.isTaken(this.clean, this.cluster.id); },
    canCommit() { return this.clean !== "" && !this.stillTaken; },
  },
  mounted() {
    if (this.$refs.numInput) this.$refs.numInput.focus();
  },
};
</script>

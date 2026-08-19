<template>
  <Modal :open="open" :on-close="onClose" :width="520">
    <div class="wx-owbulk-modal-1">
      <div class="wx-owbulk-modal-2">Bulk schedule</div>
      <h3 class="wx-owbulk-modal-3">Apply dates to {{ count }} team {{ count === 1 ? "code" : "codes" }}</h3>
      <p class="wx-owbulk-modal-4">Sets one identical window across the selection. Adjust outliers row by row afterwards.</p>
      <div class="wx-owbulk-modal-5">
        <label>
          <span class="wx-owbulk-modal-6">Opens</span>
          <OWDateTimeInput :value="start" :on-change="(v) => (start = v)" />
        </label>
        <label>
          <span class="wx-owbulk-modal-6">Closes</span>
          <OWDateTimeInput :value="end" :on-change="(v) => (end = v)" :invalid="!!bad" />
        </label>
      </div>
      <div class="wx-owbulk-modal-7">
        <span class="wx-owbulk-modal-6">Timezone</span>
        <OWTzSelect :value="tz" :on-change="(v) => (tz = v)" />
      </div>
      <button v-if="storeStart || storeEnd" @click="matchStoreWindow"
        class="wx-owbulk-modal-8">
        Match the store-wide window
      </button>
      <div class="wx-owbulk-modal-9">
        <Checkbox :checked="onlyUnset" :on-change="(v) => (onlyUnset = v)">
          <template #label><span class="wx-phone-field-6">Only fill team codes that have no dates yet</span></template>
        </Checkbox>
      </div>
      <div v-if="bad" class="wx-owbulk-modal-10">The closing date must come after the opening date.</div>
    </div>
    <div class="wx-owbulk-modal-11">
      <Button variant="secondary" @click="onClose">Cancel</Button>
      <Button variant="primary" :disabled="!start || !end || !!bad" @click="onApply({ start, end, tz, onlyUnset })">Apply Bulk Dates</Button>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of OWBulkModal (workspace asset 19) — bulk scheduling
// utility: one range across every selected team code.
import Modal from "../Modal.vue";
import Button from "../Button.vue";
import Checkbox from "../Checkbox.vue";
import OWDateTimeInput from "./OWDateTimeInput.vue";
import OWTzSelect from "./OWTzSelect.vue";

export default {
  name: "WxOWBulkModal",
  components: { Modal, Button, Checkbox, OWDateTimeInput, OWTzSelect },
  props: { open: {}, count: {}, onClose: Function, onApply: Function, storeStart: {}, storeEnd: {} },
  data() {
    return { start: "", end: "", tz: "America/Los_Angeles", onlyUnset: false };
  },
  computed: {
    bad() { return this.start && this.end && new Date(this.end) <= new Date(this.start); },
  },
  watch: {
    open() { this.seed(); },
  },
  mounted() {
    this.seed();
  },
  methods: {
    seed() { if (this.open) { this.start = ""; this.end = ""; this.onlyUnset = false; } },
    matchStoreWindow() {
      if (this.storeStart) this.start = this.storeStart.length > 10 ? this.storeStart : this.storeStart + "T09:00";
      if (this.storeEnd) this.end = this.storeEnd.length > 10 ? this.storeEnd : this.storeEnd + "T21:00";
    },
  },
};
</script>

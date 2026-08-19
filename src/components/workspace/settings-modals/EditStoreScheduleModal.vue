<template>
  <EditModalShell :open="open" :on-close="onClose" title="EDIT STORE SCHEDULE" :on-save="() => onSave(f)">
    <div>
      <FieldLabelEG>Store Schedule</FieldLabelEG>
      <div class="wx-edit-store-schedule-modal-1">
        <button v-for="o in [{ id: 'set-window', label: 'Set window' }, { id: 'stay-open', label: 'Always open' }]" :key="o.id" @click="set('storeOpenMode', o.id)" :style="{ borderRadius: '6px', border: `1px solid ${f.storeOpenMode === o.id ? '#0e0e10' : '#d4d4d8'}`, background: f.storeOpenMode === o.id ? '#0e0e10' : '#fff', color: f.storeOpenMode === o.id ? '#fff' : '#0e0e10' }" class="wx-edit-store-schedule-modal-2">{{ o.label }}</button>
      </div>
      <div class="wx-edit-store-schedule-modal-3">
        {{ f.storeOpenMode === "stay-open"
          ? "The store stays open indefinitely. Buyers can order at any time until you close it manually."
          : "Set the date range during which the store accepts orders." }}
      </div>
      <div v-if="f.storeOpenMode === 'set-window'" class="wx-edit-store-details-modal-1">
        <div class="wx-step1-basics-15">
          <FieldLabelEG>Opens</FieldLabelEG>
          <DateInput :value="f.storeOpenStart" :on-change="(v) => set('storeOpenStart', v)" />
        </div>
        <div class="wx-step1-basics-15">
          <FieldLabelEG>Closes</FieldLabelEG>
          <DateInput :value="f.storeOpenEnd" :on-change="(v) => set('storeOpenEnd', v)" />
        </div>
      </div>
    </div>
  </EditModalShell>
</template>

<script>
// Vue conversion of EditStoreScheduleModal (workspace asset 18). Form state
// seeds after mount / when (re)opened, matching the original effect order
// (first render sees the empty form).
import EditModalShell from "./EditModalShell.vue";
import FieldLabelEG from "./FieldLabelEG.vue";
import DateInput from "./DateInput.vue";

export default {
  name: "WxEditStoreScheduleModal",
  components: { EditModalShell, FieldLabelEG, DateInput },
  props: { open: Boolean, store: {}, onClose: Function, onSave: Function },
  data() {
    return { f: {} };
  },
  computed: {
    seedKey() {
      return [this.open, this.store];
    },
  },
  watch: {
    seedKey() {
      this.seed();
    },
  },
  mounted() {
    this.seed();
  },
  methods: {
    seed() {
      if (!this.open) return;
      this.f = {
        storeOpenMode: this.store.storeOpenMode || "set-window",
        storeOpenStart: this.store.storeOpenStart || "",
        storeOpenEnd: this.store.storeOpenEnd || "",
      };
    },
    set(k, v) {
      this.f = { ...this.f, [k]: v };
    },
  },
};
</script>

<template>
  <Modal :open="open" :on-close="onClose" :width="720">
    <div class="wx-create-league-modal-1">
      <!-- header -->
      <div :style="{ borderBottom: `1px solid ${REP_LINE}` }" class="wx-fundraising-report-settings-modal-1">
        <h2 :style="{ color: REP_INK }" class="wx-fundraising-report-settings-modal-2">Fundraising Report Settings</h2>
        <button @click="onClose" aria-label="Close" class="wx-step-stores-14">
          <IconX :size="24" />
        </button>
      </div>

      <!-- body -->
      <div class="wx-fundraising-report-settings-modal-3">
        <div class="wx-league-settings-12">
          <FrRadio :selected="summary === 'net'" :on-select="() => (summary = 'net')"
            title="Net Fundraising Summary (Default)"
            sub="Displays the final fundraising amount after deducting all associated fees for the selected date range." />
          <FrRadio :selected="summary === 'gross'" :on-select="() => (summary = 'gross')"
            title="Gross Total Summary"
            sub="Shows only the total fundraising collected before any fees are deducted." />
        </div>

        <div :style="{ background: REP_LINE }" class="wx-fundraising-report-settings-modal-4" />

        <div :style="{ color: REP_INK }" class="wx-fundraising-report-settings-modal-5">Report Details:</div>
        <div class="wx-league-settings-12">
          <FrCheckbox :checked="opts.breakdown" :on-toggle="() => toggle('breakdown')"
            title="Detailed Breakdown (Full Report)"
            sub="Includes the full line-item breakdown of collected funds, fees, and the final net amount." />
          <FrCheckbox :checked="opts.dateRange" :on-toggle="() => toggle('dateRange')"
            title="Selected Date Range"
            :sub="`Adds the selected date range (${rangeStr}) to the top of the report PDF.`" />
          <FrCheckbox :checked="opts.notes" :on-toggle="() => toggle('notes')"
            title="Include PDF Report Notes"
            sub='Adds the notes from the "PDF Report Notes" section to the printed report output.' />
        </div>
      </div>

      <!-- footer -->
      <div :style="{ borderTop: `1px solid ${REP_LINE}` }" class="wx-fundraising-report-settings-modal-6">
        <button @click="onClose" :style="{ color: REP_INK }" class="wx-fundraising-report-settings-modal-7">Cancel</button>
        <button @click="onClose" class="wx-fundraising-report-settings-modal-8"
          @mouseenter="(e) => (e.currentTarget.style.background = '#2a2a2e')"
          @mouseleave="(e) => (e.currentTarget.style.background = '#0e0e10')">
          <IconDownload :size="17" /> Download PDF
        </button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of FundraisingReportSettingsModal (workspace asset 19).
// Options reset when (re)opened.
import { REP_INK, REP_LINE, frLongDate } from "./rep-shared.js";
import Modal from "../Modal.vue";
import { IconX, IconDownload } from "../icons.js";
import FrRadio from "./FrRadio.vue";
import FrCheckbox from "./FrCheckbox.vue";

export default {
  name: "WxFundraisingReportSettingsModal",
  components: { Modal, IconX, IconDownload, FrRadio, FrCheckbox },
  props: { open: Boolean, onClose: Function, range: {} },
  data() {
    return { summary: "net", opts: { breakdown: false, dateRange: false, notes: false }, REP_INK, REP_LINE };
  },
  computed: {
    rangeStr() {
      return this.range ? `${frLongDate(this.range.start)} - ${frLongDate(this.range.end)}` : "";
    },
  },
  watch: {
    open(v) {
      if (v) { this.summary = "net"; this.opts = { breakdown: false, dateRange: false, notes: false }; }
    },
  },
  methods: {
    toggle(k) {
      this.opts = { ...this.opts, [k]: !this.opts[k] };
    },
  },
};
</script>

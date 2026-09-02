<template>
  <div class="wx-fundraising-report-1">
    <!-- Report card -->
    <div :style="{ border: `1px solid ${REP_LINE}`, borderRadius: '12px' }" class="wx-fundraising-report-2">
      <!-- internal header block -->
      <div class="wx-fundraising-report-3">
        <div :style="{ color: REP_INK }" :class="INT ? 'wx-fundraising-report-15' : 'wx-fundraising-report-4'">Fundraising Report</div>
        <div class="wx-cross-store-pending-5">
          <div ref="picker" class="wx-store-switcher-1">
            <button @click="pickerOpen = !pickerOpen" :style="{ border: `1.5px solid ${pickerOpen ? FR_GREEN : '#d4d4d8'}`, borderRadius: '8px', color: REP_INK }" class="wx-fundraising-report-5">
              <IconCalendar :size="17" :style="{ color: REP_MUTED }" />
              <span>{{ frShortDate(range.start) }} - {{ frShortDate(range.end) }}</span>
              <IconChevron :size="16" :style="{ color: REP_MUTED }" />
            </button>
            <div v-if="pickerOpen" :style="{ border: `1px solid ${REP_LINE}`, borderRadius: '10px' }" class="wx-fundraising-report-6">
              <button v-for="p in presets" :key="p.label" @click="range = { start: p.start, end: p.end }; pickerOpen = false" :style="{ background: presetActive(p) ? '#f2faec' : 'transparent', color: REP_INK }" class="wx-fundraising-report-7"
                @mouseenter="(e) => { if (!presetActive(p)) e.currentTarget.style.background = '#fafafb'; }"
                @mouseleave="(e) => { if (!presetActive(p)) e.currentTarget.style.background = 'transparent'; }">
                <span>{{ p.label }}</span>
                <span :style="{ color: REP_MUTED }" class="wx-fundraising-report-8">{{ frShortDate(p.start) }}–{{ frShortDate(p.end) }}</span>
              </button>
            </div>
          </div>
          <button @click="settingsOpen = true" class="wx-fundraising-report-9"
            @mouseenter="(e) => (e.currentTarget.style.background = '#2a2a2e')"
            @mouseleave="(e) => (e.currentTarget.style.background = '#0e0e10')">
            <IconDownload :size="17" /> Download PDF
          </button>
        </div>
      </div>

      <!-- Detailed breakdown matrix -->
      <div :style="{ border: `1px solid ${REP_LINE}`, borderRadius: '10px' }" class="wx-fundraising-report-10">
        <div :style="{ borderBottom: `1px solid ${REP_LINE}`, color: REP_INK }" class="wx-fundraising-report-11">Detailed breakdown</div>
        <div v-for="(r, i) in rows" :key="r.label" :style="{ borderBottom: i < rows.length - 1 ? `1px solid ${REP_LINE}` : 'none' }" class="wx-fundraising-report-12">
          <span :style="{ fontSize: '14.5px', fontWeight: r.bold ? 800 : 500, color: REP_INK }">{{ r.label }}</span>
          <span :style="{ fontSize: '14.5px', fontWeight: r.bold ? 800 : 500, color: REP_INK, fontFamily: 'JetBrains Mono, monospace' }">{{ frMoney(r.val) }}</span>
        </div>
      </div>

      <!-- Analytical subtext -->
      <p :style="{ color: REP_MUTED }" class="wx-fundraising-report-13">
        You&apos;ve currently collected a total fundraising amount of <strong :style="{ color: REP_INK }">{{ frMoney(collected) }}</strong> from all <strong :style="{ color: REP_INK }">{{ orders }}</strong> order(s) to-date. After fees of <strong :style="{ color: REP_INK }">{{ frMoney(platformFees + cardFees) }}</strong>, your net fundraising is <strong :style="{ color: REP_INK }">{{ frMoney(net) }}</strong>.
      </p>

      <!-- Sticky note banner -->
      <div class="wx-fundraising-report-14">
        <strong :style="{ color: REP_INK }" class="wx-access-apply-form-8">NOTE:</strong> This report only includes price additions that are marked as &quot;Fundraising&quot; on the product edit page.
      </div>
    </div>

    <FundraisingReportSettingsModal :open="settingsOpen" :on-close="() => (settingsOpen = false)" :range="range" />
  </div>
</template>

<script>
// Vue conversion of FundraisingReport (workspace asset 19) — Reports-tab
// fundraising card with the preset date-range picker.
import { REP_INK, REP_MUTED, REP_LINE, FR_GREEN, frMoney, frShortDate } from "./rep-shared.js";
import { IconCalendar, IconChevron, IconDownload } from "../icons.js";
import FundraisingReportSettingsModal from "./FundraisingReportSettingsModal.vue";
import { INTEGRATION } from "../integration.js";

export default {
  name: "WxFundraisingReport",
  components: { IconCalendar, IconChevron, IconDownload, FundraisingReportSettingsModal },
  props: { store: {} },
  data() {
    const defStart = new Date(this.store?.storeOpenStart || "2026-02-03");
    const defEnd = new Date(this.store?.storeOpenEnd || "2026-07-06");
    return {
      INT: INTEGRATION.on,
      range: { start: defStart, end: defEnd },
      pickerOpen: false,
      settingsOpen: false,
      defStart, defEnd,
      REP_INK, REP_MUTED, REP_LINE, FR_GREEN,
    };
  },
  computed: {
    revenue() {
      return this.store?.revenue || 3810;
    },
    orders() {
      return Math.max(Math.round(this.revenue / 46), 1);
    },
    // Fundraising is a subset of collected revenue (price additions flagged as
    // "Fundraising" on products). Modeled off store revenue for the prototype.
    collected() {
      return Math.round(this.revenue * 0.18 * 100) / 100;
    },
    platformFees() {
      return Math.round(this.collected * 0.05 * 100) / 100;
    },
    cardFees() {
      return Math.round((this.collected * 0.029 + this.orders * 0.3) * 100) / 100;
    },
    net() {
      return Math.round((this.collected - this.platformFees - this.cardFees) * 100) / 100;
    },
    presets() {
      return [
        { label: "This season", start: this.defStart, end: this.defEnd },
        { label: "Last 7 days", start: new Date("2026-07-06"), end: new Date("2026-07-13") },
        { label: "Last 30 days", start: new Date("2026-06-13"), end: new Date("2026-07-13") },
        { label: "Year to date", start: new Date("2026-01-01"), end: new Date("2026-07-13") },
      ];
    },
    rows() {
      return [
        { label: "Fundraising Collected", val: this.collected },
        { label: this.store?.platformFeeLabel || "Platform Fees", val: this.platformFees },
        { label: "Card Processing Fees", val: this.cardFees },
        { label: "Net Fundraising", val: this.net, bold: true },
      ];
    },
  },
  mounted() {
    this._outside = (e) => { if (this.$refs.picker && !this.$refs.picker.contains(e.target)) this.pickerOpen = false; };
    document.addEventListener("mousedown", this._outside);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._outside);
  },
  methods: {
    frMoney, frShortDate,
    presetActive(p) {
      return frShortDate(p.start) === frShortDate(this.range.start) && frShortDate(p.end) === frShortDate(this.range.end);
    },
  },
};
</script>
